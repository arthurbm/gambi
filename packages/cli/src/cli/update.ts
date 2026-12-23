/**
 * Carries out an update plan (`update-plan.ts`). The network is
 * `HttpClient`, the subprocess is `ChildProcessSpawner` and the disk is
 * `FileSystem`: the entrypoint provides the real ones, a test its own.
 */
import { Effect, FileSystem, Path, Schema, Stream } from "effect";
import { HttpClient, type HttpClientError } from "effect/http";
import { ChildProcess, ChildProcessSpawner } from "effect/process";
import { Installation } from "./installation.ts";
import {
  PACKAGE_MANAGERS,
  type PackageManagerUpdatePlan,
  type StandaloneUpdatePlan,
} from "./update-plan.ts";

/** The package manager could not be started: not installed, or not on PATH. */
export class PackageManagerUnavailable extends Schema.TaggedError<PackageManagerUnavailable>()(
  "PackageManagerUnavailable",
  { manager: Schema.Literals(PACKAGE_MANAGERS), cause: Schema.Defect() }
) {
  override get message(): string {
    return `Could not run ${this.manager}.`;
  }

  get hint(): string {
    return `Check that ${this.manager} is installed and on PATH, or choose another with --manager.`;
  }
}

/** The package manager ran and reported a failure. */
export class PackageManagerFailed extends Schema.TaggedError<PackageManagerFailed>()(
  "PackageManagerFailed",
  {
    manager: Schema.Literals(PACKAGE_MANAGERS),
    /** The exit code of the package manager. */
    code: Schema.Int,
    /** What it printed, when gambi captured it instead of showing it. */
    stdout: Schema.optionalKey(Schema.String),
    stderr: Schema.optionalKey(Schema.String),
  }
) {
  override get message(): string {
    return `${this.manager} exited with code ${this.code}.`;
  }
}

export interface PackageManagerResult {
  readonly code: number;
  readonly stderr: string;
  readonly stdout: string;
}

/** How long a package manager gets to stop after it is told to. */
const PACKAGE_MANAGER_KILL_GRACE = "3 seconds";

/**
 * Runs the package manager of `plan` to the end.
 *
 * With `capture` its output is collected and returned, so that stdout stays
 * a JSON document. Without it the package manager writes straight to the
 * terminal, as if the person had run it.
 */
export const runPackageManager = Effect.fn("update.runPackageManager")(
  function* (plan: PackageManagerUpdatePlan, options: { capture: boolean }) {
    const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
    const output = options.capture ? "pipe" : "inherit";
    const unavailable = (cause: unknown) =>
      new PackageManagerUnavailable({ manager: plan.manager, cause });

    const handle = yield* spawner
      .spawn(
        ChildProcess.make(plan.manager, plan.args, {
          stdin: options.capture ? "ignore" : "inherit",
          stdout: output,
          stderr: output,
          // In the group of gambi, so that it reads the terminal and a
          // Ctrl+C reaches it too.
          detached: false,
          forceKillAfter: PACKAGE_MANAGER_KILL_GRACE,
        })
      )
      .pipe(Effect.mapError(unavailable));

    const [stdout, stderr, code] = yield* Effect.all(
      [
        Stream.mkString(Stream.decodeText(handle.stdout)),
        Stream.mkString(Stream.decodeText(handle.stderr)),
        handle.exitCode,
      ],
      { concurrency: "unbounded" }
    ).pipe(Effect.mapError(unavailable));

    if (code !== 0) {
      return yield* new PackageManagerFailed({
        manager: plan.manager,
        code,
        ...(options.capture ? { stdout, stderr } : {}),
      });
    }
    return { code, stdout, stderr } satisfies PackageManagerResult;
  },
  Effect.scoped
);

/** The new binary did not arrive: no network, or the release has no such file. */
export class UpdateDownloadFailed extends Schema.TaggedError<UpdateDownloadFailed>()(
  "UpdateDownloadFailed",
  {
    url: Schema.String,
    /** The HTTP status of the answer, when there was one. */
    status: Schema.optionalKey(Schema.Int),
    cause: Schema.Defect(),
  }
) {
  override get message(): string {
    const status = this.status === undefined ? "" : ` (HTTP ${this.status})`;
    return `Could not download ${this.url}${status}.`;
  }

  get hint(): string {
    return "Check the network and try again.";
  }
}

/** The new binary arrived, and could not be put in the place of the old one. */
export class BinaryReplaceFailed extends Schema.TaggedError<BinaryReplaceFailed>()(
  "BinaryReplaceFailed",
  { binaryPath: Schema.String, cause: Schema.Defect() }
) {
  override get message(): string {
    return `Could not replace ${this.binaryPath}.`;
  }

  get hint(): string {
    return "Check that you may write to its folder.";
  }
}

const DOWNLOAD_USER_AGENT = "gambi-cli-update";

/** The files an update makes on Windows, after `.gambi.exe`; the number is its pid. */
const LEFTOVER = /^\.(?:old-\d+|update-\d+\.ps1)$/;
const ABANDONED_DOWNLOAD = /^\.tmp-(\d+)$/;

/**
 * Updates a standalone binary: downloads the binary of `plan` to a file
 * beside the installed one, then puts it in its place.
 *
 * Elsewhere than Windows that is one rename, which is atomic. Windows refuses
 * to delete or overwrite a running executable but lets it be renamed, so
 * there the old binary first moves aside. It stays beside the new one until
 * the next update, because this process still runs from it.
 *
 * A failure, or a Ctrl+C, leaves a working binary and no temporary file.
 */
export const applyStandaloneUpdate = Effect.fn("update.applyStandaloneUpdate")(
  function* (plan: StandaloneUpdatePlan) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const { pid } = yield* Installation;
    const client = (yield* HttpClient.HttpClient).pipe(
      HttpClient.filterStatusOk
    );

    const downloadFailed = (cause: HttpClientError.HttpClientError) =>
      new UpdateDownloadFailed({
        url: plan.downloadUrl,
        cause,
        ...(cause.response === undefined
          ? {}
          : { status: cause.response.status }),
      });
    const replaceFailed = (cause: unknown) =>
      new BinaryReplaceFailed({ binaryPath: plan.binaryPath, cause });

    const directory = path.dirname(plan.binaryPath);
    const prefix = `.${path.basename(plan.binaryPath)}`;
    const downloadedPath = path.join(directory, `${prefix}.tmp-${pid}`);
    const oldPath = path.join(directory, `${prefix}.old-${pid}`);

    /**
     * What earlier updates left on Windows: the binaries they moved aside,
     * and the script of 0.8.0 and older, which never ran, with its download.
     * A download without a script may belong to an update running now.
     */
    const removeLeftovers = Effect.gen(function* () {
      const names = yield* fs.readDirectory(directory);
      for (const name of names) {
        const suffix = name.startsWith(prefix) ? name.slice(prefix.length) : "";
        const download = ABANDONED_DOWNLOAD.exec(suffix);
        if (
          LEFTOVER.test(suffix) ||
          (download && names.includes(`${prefix}.update-${download[1]}.ps1`))
        ) {
          // Windows refuses while a process still runs from the file.
          yield* Effect.ignore(fs.remove(path.join(directory, name)));
        }
      }
    }).pipe(Effect.ignore);

    const download = Effect.gen(function* () {
      const response = yield* client
        .get(plan.downloadUrl, {
          headers: { "user-agent": DOWNLOAD_USER_AGENT },
        })
        .pipe(Effect.mapError(downloadFailed));
      yield* response.stream.pipe(
        Stream.mapError(downloadFailed),
        Stream.run(fs.sink(downloadedPath)),
        Effect.catchTag("PlatformError", (cause) =>
          Effect.fail(replaceFailed(cause))
        )
      );
    });

    const moveIntoPlace = fs.rename(downloadedPath, plan.binaryPath);
    const swap = Effect.gen(function* () {
      yield* fs.rename(plan.binaryPath, oldPath);
      yield* moveIntoPlace.pipe(
        Effect.onError(() => Effect.ignore(fs.rename(oldPath, plan.binaryPath)))
      );
    }).pipe(Effect.uninterruptible);

    const replace = Effect.gen(function* () {
      yield* fs.chmod(downloadedPath, 0o755);
      yield* plan.platform === "win32" ? swap : moveIntoPlace;
      return { kind: "updated" } as const;
    }).pipe(Effect.mapError(replaceFailed));

    if (plan.platform === "win32") {
      yield* removeLeftovers;
    }
    return yield* download.pipe(
      Effect.andThen(replace),
      Effect.onError(() =>
        Effect.ignore(fs.remove(downloadedPath, { force: true }))
      )
    );
  }
);
