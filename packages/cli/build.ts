#!/usr/bin/env bun
/**
 * Builds the CLI distribution (`dist/`): the platform binaries, their npm
 * packages, the `gambi` wrapper package and `manifest.json`.
 *
 * Usage:
 *   bun run build.ts                 # the platform it runs on
 *   bun run build.ts <package>       # one platform, such as gambi-linux-x64
 *   bun run build.ts assemble <dir>  # all platforms, from prebuilt binaries
 *
 * `--aot` cannot cross-compile, so a release builds each platform on its own
 * runner and then assembles the five builds (`cli-binaries.yml`). `<dir>`
 * holds the `dist/` of each build in a folder named after its package.
 *
 * `GAMBI_RELEASE_VERSION` sets the version; the default is the one in
 * `package.json`.
 */
import { createHash } from "node:crypto";
import { chmod, copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { $ } from "bun";

export interface PlatformTarget {
  /**
   * Compile ahead of time. It is experimental in Bun: `false` puts this
   * platform back on `bun build --compile` with the JIT.
   */
  aot: boolean;
  arch: "arm64" | "x64";
  assetName: string;
  binaryName: string;
  compileTarget: string;
  npmCpu: "arm64" | "x64";
  npmOs: "darwin" | "linux" | "win32";
  packageName: string;
  platform: "darwin" | "linux" | "windows";
}

export interface BuildManifest {
  binaryPackages: Array<{
    assetName: string;
    packageDir: string;
    packageName: string;
    platform: PlatformTarget["platform"];
    releaseAssetPath: string;
    sha256: string;
    sizeBytes: number;
  }>;
  releaseAssetPaths: string[];
  releaseAssets: Array<{
    assetName: string;
    releaseAssetPath: string;
    sha256: string;
    sizeBytes: number;
  }>;
  version: string;
  wrapperPackageDir: string;
}

interface SourcePackage {
  author: string;
  bugs: string;
  description: string;
  homepage: string;
  keywords: string[];
  license: string;
  repository: {
    directory?: string;
    type: string;
    url: string;
  };
  version: string;
}

export const TARGETS: PlatformTarget[] = [
  {
    platform: "linux",
    aot: true,
    arch: "x64",
    compileTarget: "bun-linux-x64",
    packageName: "gambi-linux-x64",
    assetName: "gambi-linux-x64",
    binaryName: "gambi",
    npmOs: "linux",
    npmCpu: "x64",
  },
  {
    platform: "linux",
    aot: true,
    arch: "arm64",
    compileTarget: "bun-linux-arm64",
    packageName: "gambi-linux-arm64",
    assetName: "gambi-linux-arm64",
    binaryName: "gambi",
    npmOs: "linux",
    npmCpu: "arm64",
  },
  {
    platform: "darwin",
    aot: true,
    arch: "arm64",
    compileTarget: "bun-darwin-arm64",
    packageName: "gambi-darwin-arm64",
    assetName: "gambi-darwin-arm64",
    binaryName: "gambi",
    npmOs: "darwin",
    npmCpu: "arm64",
  },
  {
    platform: "darwin",
    aot: true,
    arch: "x64",
    compileTarget: "bun-darwin-x64",
    packageName: "gambi-darwin-x64",
    assetName: "gambi-darwin-x64",
    binaryName: "gambi",
    npmOs: "darwin",
    npmCpu: "x64",
  },
  {
    platform: "windows",
    aot: true,
    arch: "x64",
    compileTarget: "bun-windows-x64",
    packageName: "gambi-windows-x64",
    assetName: "gambi-windows-x64.exe",
    binaryName: "gambi.exe",
    npmOs: "win32",
    npmCpu: "x64",
  },
];

const CLI_DIR = import.meta.dir;
const DIST_DIR = join(CLI_DIR, "dist");
const ENTRYPOINT = join(CLI_DIR, "src/cli/main.ts");
const LICENSE_PATH = join(CLI_DIR, "../../LICENSE");

/** A path as the manifest writes it: from `packages/cli`, with `/`. */
function manifestPath(pathname: string) {
  return relative(CLI_DIR, pathname).replaceAll("\\", "/");
}

async function writeJson(pathname: string, value: unknown) {
  await writeFile(pathname, `${JSON.stringify(value, null, 2)}\n`);
}

async function hashFileSha256(pathname: string) {
  const content = await Bun.file(pathname).arrayBuffer();
  return createHash("sha256").update(Buffer.from(content)).digest("hex");
}

async function copyIfExists(source: string, target: string) {
  if (!(await Bun.file(source).exists())) {
    return;
  }

  await copyFile(source, target);
}

async function readSourcePackage() {
  return (await Bun.file(
    join(CLI_DIR, "package.json")
  ).json()) as SourcePackage;
}

/** The version this build is for. */
export async function releaseVersion() {
  return (
    process.env.GAMBI_RELEASE_VERSION?.trim() ||
    (await readSourcePackage()).version
  );
}

/** The target of the machine this runs on. */
export function hostTarget() {
  const host = TARGETS.find(
    (target) =>
      target.npmOs === process.platform && target.npmCpu === process.arch
  );
  if (!host) {
    throw new Error(
      `No CLI target for ${process.platform}/${process.arch}. Name one of: ${TARGETS.map((target) => target.packageName).join(", ")}`
    );
  }
  return host;
}

/** Compiles the CLI for `target` into `outfile`. */
export async function compileCli(options: {
  outfile: string;
  target: PlatformTarget;
  version: string;
}) {
  const { outfile, target, version } = options;
  const mode = target.aot ? ["--aot"] : [];
  // Without --aot, Bun loads `.env` and `bunfig.toml` from the folder the
  // binary runs in. Off for both, so every platform reads the same settings.
  const autoload = [
    "--no-compile-autoload-dotenv",
    "--no-compile-autoload-bunfig",
  ];
  const define = `process.env.GAMBI_CLI_VERSION=${JSON.stringify(version)}`;
  await $`${process.execPath} build ${ENTRYPOINT} --compile ${mode} ${autoload} --target=${target.compileTarget} --define ${define} --outfile=${outfile}`;
}

/**
 * Writes the npm packages and the manifest of `targets` around the binaries
 * already in `<distDir>/releases`.
 */
async function packageDistribution(options: {
  distDir: string;
  targets: PlatformTarget[];
  version: string;
}) {
  const { distDir, targets, version } = options;
  const sourcePackage = await readSourcePackage();
  const npmDir = join(distDir, "npm");
  const wrapperPackageDir = join(npmDir, "gambi");
  const binaryPackages: BuildManifest["binaryPackages"] = [];

  for (const target of targets) {
    const releaseAssetPath = join(distDir, "releases", target.assetName);
    const packageDir = join(npmDir, target.packageName);
    const packageBinaryPath = join(packageDir, "bin", target.binaryName);

    await mkdir(join(packageDir, "bin"), { recursive: true });
    await copyFile(releaseAssetPath, packageBinaryPath);

    if (target.platform !== "windows") {
      await chmod(releaseAssetPath, 0o755);
      await chmod(packageBinaryPath, 0o755);
    }

    await copyIfExists(LICENSE_PATH, join(packageDir, "LICENSE"));
    await writeJson(join(packageDir, "package.json"), {
      name: target.packageName,
      version,
      description: `${sourcePackage.description} (${target.platform} ${target.arch} binary)`,
      license: sourcePackage.license,
      repository: sourcePackage.repository,
      homepage: sourcePackage.homepage,
      bugs: sourcePackage.bugs,
      os: [target.npmOs],
      cpu: [target.npmCpu],
      publishConfig: {
        access: "public",
      },
    });

    binaryPackages.push({
      packageName: target.packageName,
      packageDir: manifestPath(packageDir),
      releaseAssetPath: manifestPath(releaseAssetPath),
      assetName: target.assetName,
      platform: target.platform,
      sha256: await hashFileSha256(releaseAssetPath),
      sizeBytes: Bun.file(releaseAssetPath).size,
    });
  }

  console.log("  Preparing wrapper package...");
  await mkdir(join(wrapperPackageDir, "bin"), { recursive: true });
  await copyFile(
    join(CLI_DIR, "bin/gambi"),
    join(wrapperPackageDir, "bin", "gambi")
  );
  await copyFile(
    join(CLI_DIR, "scripts/postinstall.mjs"),
    join(wrapperPackageDir, "postinstall.mjs")
  );
  await copyIfExists(LICENSE_PATH, join(wrapperPackageDir, "LICENSE"));
  await copyFile(
    join(CLI_DIR, "README.md"),
    join(wrapperPackageDir, "README.md")
  );
  await chmod(join(wrapperPackageDir, "bin", "gambi"), 0o755);

  await writeJson(join(wrapperPackageDir, "package.json"), {
    name: "gambi",
    version,
    description: sourcePackage.description,
    keywords: sourcePackage.keywords,
    author: sourcePackage.author,
    license: sourcePackage.license,
    repository: sourcePackage.repository,
    homepage: sourcePackage.homepage,
    bugs: sourcePackage.bugs,
    bin: {
      gambi: "./bin/gambi",
    },
    scripts: {
      postinstall: "bun ./postinstall.mjs || node ./postinstall.mjs",
    },
    // All the platforms, even when this build has only one of them.
    optionalDependencies: Object.fromEntries(
      TARGETS.map((target) => [target.packageName, version])
    ),
    publishConfig: {
      access: "public",
    },
  });
  console.log("✓ Prepared wrapper package");

  const releaseAssets = binaryPackages.map(
    ({ assetName, releaseAssetPath, sha256, sizeBytes }) => ({
      assetName,
      releaseAssetPath,
      sha256,
      sizeBytes,
    })
  );
  const manifest: BuildManifest = {
    version,
    wrapperPackageDir: manifestPath(wrapperPackageDir),
    binaryPackages,
    releaseAssetPaths: releaseAssets.map((asset) => asset.releaseAssetPath),
    releaseAssets,
  };
  await writeJson(join(distDir, "manifest.json"), manifest);

  console.log(
    `\n✓ dist/ is ready: wrapper + ${binaryPackages.length} binary packages`
  );
  return manifest;
}

async function cleanDist(distDir: string) {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(join(distDir, "releases"), { recursive: true });
}

/** Compiles one platform into `dist/`. */
async function build(target: PlatformTarget) {
  const version = await releaseVersion();
  await cleanDist(DIST_DIR);
  console.log(`  Building ${target.assetName}...`);
  await compileCli({
    outfile: join(DIST_DIR, "releases", target.assetName),
    target,
    version,
  });
  await packageDistribution({ distDir: DIST_DIR, targets: [target], version });
}

/** What is wrong with the build of `target` in `buildDir`; empty when it is fine. */
async function checkBuild(
  target: PlatformTarget,
  buildDir: string,
  version: string
): Promise<string[]> {
  const manifestFile = Bun.file(join(buildDir, "manifest.json"));
  const binary = join(buildDir, "releases", target.assetName);
  if (!((await manifestFile.exists()) && (await Bun.file(binary).exists()))) {
    return [`missing build in ${buildDir}`];
  }
  const built = (await manifestFile.json()) as BuildManifest;
  if (built.version !== version) {
    return [`built for ${built.version}, expected ${version}`];
  }
  const expected = built.releaseAssets.find(
    (asset) => asset.assetName === target.assetName
  )?.sha256;
  const actual = await hashFileSha256(binary);
  return actual === expected
    ? []
    : [`sha256 is ${actual}, but its build recorded ${expected}`];
}

/**
 * Makes the full distribution from the build of every platform. Checks each
 * binary against the version and the sha256 its build recorded, and throws
 * with every problem before it touches `distDir`.
 */
export async function assemble(options: {
  buildsDir: string;
  distDir?: string;
  version: string;
}) {
  const { buildsDir, distDir = DIST_DIR, version } = options;
  const problems: string[] = [];
  for (const target of TARGETS) {
    const buildDir = join(buildsDir, target.packageName);
    problems.push(
      ...(await checkBuild(target, buildDir, version)).map(
        (problem) => `${target.packageName}: ${problem}`
      )
    );
  }
  if (problems.length > 0) {
    throw new Error(`Cannot assemble the CLI:\n  ${problems.join("\n  ")}`);
  }

  await cleanDist(distDir);
  for (const { assetName, packageName } of TARGETS) {
    await copyFile(
      join(buildsDir, packageName, "releases", assetName),
      join(distDir, "releases", assetName)
    );
  }
  return await packageDistribution({ distDir, targets: TARGETS, version });
}

if (import.meta.main) {
  const [command, buildsDir] = Bun.argv.slice(2);
  const target = command
    ? TARGETS.find(({ packageName }) => packageName === command)
    : hostTarget();
  if (command === "assemble" && buildsDir) {
    await assemble({
      buildsDir: resolve(buildsDir),
      version: await releaseVersion(),
    });
  } else if (target) {
    await build(target);
  } else {
    console.error(
      `Usage: bun run build.ts [${TARGETS.map(({ packageName }) => packageName).join("|")}]\n       bun run build.ts assemble <dir>`
    );
    process.exit(2);
  }
}
