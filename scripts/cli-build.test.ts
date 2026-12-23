import { afterAll, describe, expect, test } from "bun:test";
import { exists, mkdir, mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { assemble, TARGETS } from "../packages/cli/build";
import { CLI_DIR } from "./cli-tarballs";

const VERSION = "0.8.1";
const LINUX = "gambi-linux-x64";
const WINDOWS = "gambi-windows-x64";
const roots: string[] = [];

afterAll(async () => {
  for (const root of roots) {
    await rm(root, { recursive: true, force: true });
  }
});

const sha256 = (content: string) =>
  new Bun.CryptoHasher("sha256").update(content).digest("hex");

/** The `dist/` of every platform, as `cli-binaries.yml` downloads them. */
async function builds() {
  const root = await mkdtemp(join(tmpdir(), "gambi-builds-"));
  roots.push(root);
  const buildsDir = join(root, "builds");
  for (const { assetName, packageName } of TARGETS) {
    const releases = join(buildsDir, packageName, "releases");
    await mkdir(releases, { recursive: true });
    // A workflow artifact drops the executable bit.
    await writeFile(join(releases, assetName), packageName, { mode: 0o644 });
    await writeManifest(buildsDir, packageName, VERSION);
  }
  return { buildsDir, distDir: join(root, "dist"), version: VERSION };
}

async function writeManifest(
  buildsDir: string,
  packageName: string,
  version: string
) {
  const assetName = TARGETS.find(
    (target) => target.packageName === packageName
  )?.assetName;
  await writeFile(
    join(buildsDir, packageName, "manifest.json"),
    JSON.stringify({
      version,
      releaseAssets: [{ assetName, sha256: sha256(packageName) }],
    })
  );
}

describe("assemble", () => {
  test("ships the bytes of every build to npm and to the GitHub Release", async () => {
    const options = await builds();

    const manifest = await assemble(options);

    expect(manifest.version).toBe(VERSION);
    expect(manifest.releaseAssets.map((asset) => asset.assetName)).toEqual([
      "gambi-linux-x64",
      "gambi-linux-arm64",
      "gambi-darwin-arm64",
      "gambi-darwin-x64",
      "gambi-windows-x64.exe",
    ]);
    for (const pkg of manifest.binaryPackages) {
      const { packageName } = pkg;
      const asset = resolve(CLI_DIR, pkg.releaseAssetPath);
      const packed = join(
        resolve(CLI_DIR, pkg.packageDir),
        "bin",
        packageName === WINDOWS ? "gambi.exe" : "gambi"
      );
      expect(await Bun.file(asset).text()).toBe(packageName);
      expect(await Bun.file(packed).text()).toBe(packageName);
      expect(pkg.sha256).toBe(sha256(packageName));
      expect(pkg.sizeBytes).toBe(packageName.length);
      // Windows, as a target or as the host, has no executable bit.
      if (packageName !== WINDOWS && process.platform !== "win32") {
        expect((await stat(packed)).mode % 0o1000).toBe(0o755);
      }
    }
    const wrapper = await Bun.file(
      resolve(CLI_DIR, manifest.wrapperPackageDir, "package.json")
    ).json();
    expect(wrapper.optionalDependencies).toEqual(
      Object.fromEntries(
        TARGETS.map(({ packageName }) => [packageName, VERSION])
      )
    );
  });

  test("refuses a missing platform, a changed binary, and another version", async () => {
    const options = await builds();
    const { buildsDir, distDir } = options;
    await rm(join(buildsDir, "gambi-darwin-x64"), { recursive: true });
    await writeFile(join(buildsDir, LINUX, "releases", LINUX), "changed");
    await writeManifest(buildsDir, WINDOWS, "0.8.0");

    const message = await assemble(options).then(
      () => "assembled",
      (error: Error) => error.message
    );

    expect(message).toContain("gambi-darwin-x64: missing build");
    expect(message).toContain(
      `${LINUX}: sha256 is ${sha256("changed")}, but its build recorded ${sha256(LINUX)}`
    );
    expect(message).toContain(
      `${WINDOWS}: built for 0.8.0, expected ${VERSION}`
    );
    expect(await exists(distDir)).toBe(false);
  });
});
