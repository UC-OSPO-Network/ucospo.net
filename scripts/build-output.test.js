import assert from "node:assert/strict";
import test from "node:test";

import {
  educationSitemapUrl,
  normalizeRobotsTxt,
  normalizeSitemapXml,
  productionUrl,
} from "./normalize-build-output.js";

test("replaces MyST localhost URLs in sitemap XML", () => {
  const input =
    '<?xml-stylesheet href="http://localhost:3000/sitemap_style.xsl" ?>\n' +
    "<loc>http://localhost:3000/about/about</loc>";

  const output = normalizeSitemapXml(input);

  assert.equal(output.includes("localhost"), false);
  assert.equal(output.includes(`${productionUrl}/sitemap_style.xsl`), true);
  assert.equal(output.includes(`${productionUrl}/about/about`), true);
});

test("adds root and education sitemaps to robots.txt", () => {
  const input =
    "User-agent: *\n" +
    "Allow: /\n" +
    "Sitemap: http://localhost:3000/sitemap.xml\n";

  const output = normalizeRobotsTxt(input);

  assert.equal(output.includes("localhost"), false);
  assert.equal(output.includes(`Sitemap: ${productionUrl}/sitemap.xml`), true);
  assert.equal(output.includes(`Sitemap: ${educationSitemapUrl}`), true);
});

test("does not duplicate sitemap entries", () => {
  const input =
    "User-agent: *\nAllow: /\n" +
    `Sitemap: ${productionUrl}/sitemap.xml\n` +
    `Sitemap: ${educationSitemapUrl}\n`;

  const output = normalizeRobotsTxt(input);

  assert.equal(output.match(/Sitemap:/g)?.length, 2);
});
