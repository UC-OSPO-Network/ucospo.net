import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const productionUrl = "https://ucospo.net";
export const educationSitemapUrl =
  "https://ucospo.net/education/sitemap-index.xml";

export function normalizeSitemapXml(contents) {
  return contents.replace(/http:\/\/localhost:[0-9]+/g, productionUrl);
}

export function normalizeRobotsTxt(contents) {
  const lines = contents
    .split(/\r?\n/)
    .filter((line) => !/^Sitemap:\s*/i.test(line.trim()));
  const body = lines.join("\n").trimEnd();
  return `${body}\nSitemap: ${productionUrl}/sitemap.xml\nSitemap: ${educationSitemapUrl}\n`;
}

export function normalizeBuildOutput(buildDir) {
  const robotsPath = path.join(buildDir, "robots.txt");
  const sitemapPath = path.join(buildDir, "sitemap.xml");

  if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, "utf8");
    fs.writeFileSync(robotsPath, normalizeRobotsTxt(robots));
  }

  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs.readFileSync(sitemapPath, "utf8");
    fs.writeFileSync(sitemapPath, normalizeSitemapXml(sitemap));
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  normalizeBuildOutput(path.resolve("_build/html"));
}
