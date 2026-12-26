import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { render } from "../src/reels/page.mjs";

const html = render();
const asset = file => new URL("../public/" + file, import.meta.url);

test("both static /reels entry points match the current template and asset versions", () => {
  for (const path of ["reels.html", "reels/index.html"]) {
    assert.equal(readFileSync(asset(path), "utf8").replaceAll("\r\n", "\n"), html);
  }
  assert.match(html, /rel="canonical" href="https:\/\/egordigital\.site\/reels\/"/);
});

test("header and footer use the main site's Egor Digital logo", () => {
  const logo = "assets/images/egor-digital-e.webp";
  assert.ok(existsSync(asset(logo)));
  assert.equal(html.split(`src="/${logo}"`).length - 1, 2);
});

test("each guide has a direct Telegram link and the general buttons open the bot menu", () => {
  const bot = "https://t.me/Egordigital_video_bot?start=";
  const links = [...html.matchAll(/data-bot="([^"]+)" href="([^"]+)"/g)];
  assert.deepEqual(Object.fromEntries(links.map(([, placement, url]) => [placement, url])), {
    header: bot + "site",
    hero: bot + "site",
    site: bot + "guide_site",
    twin: bot + "guide_twin",
    footer: bot + "site",
  });
  assert.doesNotMatch(html, /site_ideas|site_full|30 идей|<video/);
});

test("the guide previews and share image are available alongside the page", () => {
  for (const key of ["site", "twin"]) {
    for (let i = 1; i <= 3; i++) {
      const page = `reels/media/${key}-${i}.webp`;
      assert.ok(existsSync(asset(page)), page);
    }
  }
  for (const [, file] of html.matchAll(/(?:href|src|srcset|content)="(?:https:\/\/egordigital\.site)?\/(reels\/[^"?]+|[^"/]+\.png)/g)) {
    assert.ok(existsSync(asset(file)), file);
  }
});
