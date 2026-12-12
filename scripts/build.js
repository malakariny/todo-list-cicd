import { cp, mkdir, rm } from "node:fs/promises";

const outputDirectory = new URL("../dist/", import.meta.url);
const projectDirectory = new URL("../", import.meta.url);

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const file of ["index.html", "style.css", "app.js"]) {
  await cp(new URL(file, projectDirectory), new URL(file, outputDirectory));
}
await cp(new URL("src/", projectDirectory), new URL("src/", outputDirectory), { recursive: true });
await cp(new URL(".nojekyll", projectDirectory), new URL(".nojekyll", outputDirectory));

console.log("Build completed: static website is ready in dist/.");
