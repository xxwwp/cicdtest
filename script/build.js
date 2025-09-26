const fs = require("node:fs/promises");
const path = require("path");

const DIR_DIST = path.join(process.cwd(), "dist");
const DIR_SRC = path.join(process.cwd(), "src");

build();

async function build() {
  const distStat = await fs.stat(DIR_DIST);
  if (distStat.isDirectory()) {
    await fs.rm(DIR_DIST, { recursive: true });
  }

  await fs.mkdir(DIR_DIST);

  fs.copyFile(path.join(DIR_SRC, "index.js"), path.join(DIR_DIST, "index.js"));
}
