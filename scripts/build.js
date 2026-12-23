const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const sourceDirectory = path.join(projectRoot, "site");
const outputDirectory = path.join(projectRoot, "dist");

if (!fs.existsSync(path.join(sourceDirectory, "index.html"))) {
  throw new Error(`Build source is missing an index.html: ${sourceDirectory}`);
}

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.cpSync(sourceDirectory, outputDirectory, { recursive: true });

console.log(`Built static site: ${outputDirectory}`);
