import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "public", "images", "og");

fs.mkdirSync(outDir, { recursive: true });

function dataUri(relPath) {
  const abs = path.join(rootDir, "public", relPath.replace(/^\//, ""));
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).toLowerCase();
  const mime =
    ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : ext === ".svg" ? "image/svg+xml" : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const logo = dataUri("images/logo.png");
const team = [
  { name: "Kavin", tag: "Day-One Builder", src: dataUri("images/team/kavin.png") },
  { name: "Aravind", tag: "Drafted at 2 AM", src: dataUri("images/team/aravind.png") },
  { name: "Dino", tag: "Started It All", src: dataUri("images/team/dino.png") },
  { name: "Mohan", tag: "Layer Perfectionist", src: dataUri("images/team/mohan-kumar.png") },
  { name: "Monisha", tag: "Creative Eye", src: dataUri("images/team/monisha.png") },
];

const imgs = {
  wavyClock: dataUri("images/products/wavy-clock.webp"),
  swirlLamp: dataUri("images/products/swirl-lamp.webp"),
  gopuramGlow: dataUri("images/products/gopuram-glow.webp"),
  onePiece: dataUri("images/products/one-piece-coasters.webp"),
  nameSign: dataUri("images/products/name-sign.webp"),
  christmasTree: dataUri("images/products/led-christmas-tree.webp"),
  sculpture: dataUri("images/products/einstein-rosen-bridge-sculpture.webp"),
  resinClock: dataUri("images/resin-art/clocks/ocean-blue-gold-wave-wall-clock-1.jpg"),
  resinRose: dataUri("images/resin-art/covers/rose-preservation.jpg"),
  resinBulk: dataUri("images/resin-art/bulk-orders/white-floral-initial-name-keychains-bulk-1.jpg"),
};

const baseCss = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #f5ece5;
    color: #1c120c;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative;
    width: 1200px;
    height: 630px;
    background-color: #f5ece5;
    background-image:
      radial-gradient(circle at 86% 18%, rgba(254, 90, 53, 0.14), transparent 44%),
      radial-gradient(circle at 12% 92%, rgba(254, 90, 53, 0.09), transparent 42%),
      repeating-linear-gradient(0deg, rgba(28, 18, 12, 0.032) 0 1px, transparent 1px 11px);
    overflow: hidden;
  }
  .top-accent {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 6px;
    background: linear-gradient(90deg, #fe5a35 0%, #ff8c66 65%, #f5ece5 100%);
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .brand-logo {
    width: 48px;
    height: 48px;
    border-radius: 13px;
    object-fit: cover;
    border: 1.5px solid rgba(28, 18, 12, 0.1);
    box-shadow: 0 6px 18px rgba(28, 18, 12, 0.08);
  }
  .brand-name {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #1c120c;
  }
  .brand-dot {
    width: 5px;
    height: 5px;
    border-radius: 999px;
    background: #fe5a35;
  }
  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 14px;
    border-radius: 999px;
    background: rgba(255, 250, 247, 0.92);
    border: 1px solid rgba(28, 18, 12, 0.12);
    font-size: 14px;
    font-weight: 600;
    color: #705a4b;
  }
  .brand-pill strong {
    color: #c93a18;
  }
  .headline {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.03;
    color: #1c120c;
  }
  .accent-text {
    background: linear-gradient(135deg, #fe5a35 0%, #e04724 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .sub {
    font-size: 20px;
    line-height: 1.45;
    color: #5c493d;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 16px;
    border-radius: 999px;
    background: #fffaf7;
    border: 1px solid #dcccc0;
    font-size: 14px;
    font-weight: 600;
    color: #1c120c;
    box-shadow: 0 4px 12px rgba(28, 18, 12, 0.04);
  }
  .chip-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #fe5a35;
  }
  .url-badge {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 15px;
    font-weight: 600;
    color: #705a4b;
    letter-spacing: 0.01em;
  }
  .photo-card {
    overflow: hidden;
    border-radius: 24px;
    border: 3px solid #fffaf7;
    box-shadow: 0 20px 44px rgba(28, 18, 12, 0.16);
    background: #ede1d8;
  }
  .photo-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

function wrapHtml(bodyHtml, extraCss = "") {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>${baseCss}${extraCss}</style>
  </head>
  <body>${bodyHtml}</body>
</html>`;
}

function splitLayout({
  pill,
  headlineHtml,
  subtitle,
  chips,
  rightHtml,
  footerText = "thelayerup.in · Chennai, India",
  bgExtra = "",
}) {
  return wrapHtml(
    `<div class="canvas" style="display:flex;padding:52px 58px;gap:44px;align-items:stretch;">
      <div class="top-accent"></div>
      <div style="flex:0 0 600px;display:flex;flex-direction:column;justify-content:space-between;z-index:2;">
        <div class="brand-row">
          <img class="brand-logo" src="${logo}" alt="TheLayerUp" />
          <span class="brand-name">TheLayerUp</span>
          <span class="brand-dot"></span>
          <span class="brand-pill">${pill}</span>
        </div>

        <div style="margin-top:8px;">
          <h1 class="headline" style="font-size:60px;">${headlineHtml}</h1>
          <p class="sub" style="margin-top:18px;max-width:540px;">${subtitle}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:18px;">
          <div class="chips">
            ${chips.map((c) => `<span class="chip"><span class="chip-dot"></span>${c}</span>`).join("")}
          </div>
          <div class="url-badge">${footerText}</div>
        </div>
      </div>

      <div style="flex:1;position:relative;z-index:2;">
        ${rightHtml}
      </div>
    </div>`,
    bgExtra
  );
}

const banners = [
  {
    name: "home.jpg",
    html: splitLayout({
      pill: "<strong>3D Printing Studio</strong> · Chennai",
      headlineHtml: `Crafted layer by layer,<br/><span class="accent-text">designed for you.</span>`,
      subtitle:
        "3D printed lamps, desk decor, handcrafted resin art & custom prints made to order and shipped across India.",
      chips: ["3D Printed Decor", "Handcrafted Resin Art", "Custom 3D Prints"],
      rightHtml: `
        <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px;height:100%;">
          <div class="photo-card"><img src="${imgs.wavyClock}" alt="Wavy Clock" /></div>
          <div class="photo-card"><img src="${imgs.swirlLamp}" alt="Swirl Lamp" /></div>
          <div class="photo-card"><img src="${imgs.onePiece}" alt="One Piece Coasters" /></div>
          <div class="photo-card"><img src="${imgs.gopuramGlow}" alt="Gopuram Glow" /></div>
        </div>
      `,
    }),
  },
  {
    name: "about.jpg",
    html: wrapHtml(
      `<div class="canvas" style="display:flex;flex-direction:column;justify-content:space-between;padding:40px 52px 34px;">
        <div class="top-accent"></div>

        <!-- Header row -->
        <div style="display:flex;align-items:center;justify-content:space-between;z-index:2;">
          <div class="brand-row">
            <img class="brand-logo" src="${logo}" alt="TheLayerUp" />
            <span class="brand-name">TheLayerUp</span>
            <span class="brand-dot"></span>
            <span class="brand-pill"><strong>Est. 2:00 AM</strong> · Chennai, India</span>
          </div>
          <span class="url-badge">thelayerup.in/about</span>
        </div>

        <!-- Title + Story line -->
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:28px;margin-top:8px;z-index:2;">
          <div>
            <h1 class="headline" style="font-size:56px;line-height:1.02;">
              Born at 2 AM. <span class="accent-text">Printed with Heart.</span>
            </h1>
            <p class="sub" style="margin-top:10px;font-size:19px;">
              Five friends, one Bambu Lab A1 — built on human emotions over money.
            </p>
          </div>
          <div style="flex-shrink:0;text-align:right;font-family:'Caveat',cursive;font-size:28px;font-weight:700;color:#c93a18;line-height:1.05;padding-bottom:4px;">
            Meet the five<br/>behind every print ↓
          </div>
        </div>

        <!-- 5 Clay Figurine Crew Strip -->
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:18px;z-index:2;">
          ${team
            .map(
              (m, i) => `
            <div style="display:flex;flex-direction:column;overflow:hidden;border-radius:22px;border:2px solid #fffaf7;background:#f6e6d7;box-shadow:0 16px 32px rgba(28,18,12,0.13);transform:translateY(${i % 2 === 1 ? "8px" : "0px"});">
              <div style="height:262px;width:100%;overflow:hidden;background:#f6e6d7;">
                <img src="${m.src}" alt="${m.name}" style="width:100%;height:100%;object-fit:cover;object-position:center bottom;display:block;" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 13px;background:#fffaf7;border-top:1px solid rgba(28,18,12,0.06);">
                <span style="font-family:'Caveat',cursive;font-size:24px;font-weight:700;line-height:1;color:#1c120c;">${m.name}</span>
                <span style="font-size:11px;font-weight:600;color:#705a4b;">${m.tag}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>`
    ),
  },
  {
    name: "shop.jpg",
    html: splitLayout({
      pill: "<strong>Shop Collection</strong> · Made to Order",
      headlineHtml: `3D Printed Lamps,<br/><span class="accent-text">Decor &amp; Gifts.</span>`,
      subtitle:
        "Explore desk clocks, ambient lamps, anime coasters, organisers & unique gifts — printed cleanly in PLA+ & PETG.",
      chips: ["Printed in Chennai", "Hand-Checked Finish", "Pan-India Shipping"],
      footerText: "thelayerup.in/products",
      rightHtml: `
        <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px;height:100%;">
          <div class="photo-card"><img src="${imgs.christmasTree}" alt="LED Christmas Tree" /></div>
          <div class="photo-card"><img src="${imgs.wavyClock}" alt="Wavy Clock" /></div>
          <div class="photo-card"><img src="${imgs.swirlLamp}" alt="Swirl Lamp" /></div>
          <div class="photo-card"><img src="${imgs.onePiece}" alt="One Piece Coasters" /></div>
        </div>
      `,
    }),
  },
  {
    name: "resin-art.jpg",
    html: splitLayout({
      pill: "<strong>Handmade Collection</strong> · Resin Art",
      headlineHtml: `Resin Art &amp;<br/><span class="accent-text">Memory Keepsakes.</span>`,
      subtitle:
        "Hand-poured ocean clocks, preserved floral gifts, photo frames & personalised name keychains crafted with love.",
      chips: ["Custom Names", "Floral Preservation", "Pan-India Delivery"],
      footerText: "thelayerup.in/resin-art",
      bgExtra: `
        .canvas {
          background-color: #faf3ee;
          background-image:
            radial-gradient(circle at 85% 20%, rgba(196, 134, 65, 0.16), transparent 46%),
            radial-gradient(circle at 15% 88%, rgba(254, 90, 53, 0.08), transparent 42%),
            repeating-linear-gradient(0deg, rgba(28, 18, 12, 0.025) 0 1px, transparent 1px 12px);
        }
      `,
      rightHtml: `
        <div style="display:grid;grid-template-columns:0.95fr 1.05fr;grid-template-rows:1fr 1fr;gap:16px;height:100%;">
          <div class="photo-card" style="grid-row:1 / span 2;"><img src="${imgs.resinBulk}" alt="Floral Name Keychains" /></div>
          <div class="photo-card"><img src="${imgs.resinClock}" alt="Ocean Resin Clock" /></div>
          <div class="photo-card"><img src="${imgs.resinRose}" alt="Rose Preservation" /></div>
        </div>
      `,
    }),
  },
  {
    name: "customize.jpg",
    html: splitLayout({
      pill: "<strong>Custom 3D Studio</strong> · No Minimum",
      headlineHtml: `Bring your idea.<br/><span class="accent-text">We’ll print it.</span>`,
      subtitle:
        "Design a personalised name keychain or desk stand with live 3D preview, or share an STL file for a 24-hour quote.",
      chips: ["Live 3D Preview", "10 PLA+ Colours", "Upload STL / 3MF"],
      footerText: "thelayerup.in/customize",
      rightHtml: `
        <div style="display:grid;grid-template-columns:1fr;grid-template-rows:1.15fr 0.85fr;gap:16px;height:100%;">
          <div class="photo-card"><img src="${imgs.sculpture}" alt="Custom 3D Print Sculpture" /></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div class="photo-card"><img src="${imgs.nameSign}" alt="Custom Name Sign" /></div>
            <div class="photo-card"><img src="${imgs.wavyClock}" alt="Custom Desk Decor" /></div>
          </div>
        </div>
      `,
    }),
  },
  {
    name: "bulk-orders.jpg",
    html: splitLayout({
      pill: "<strong>Bulk &amp; Corporate</strong> · 25+ Pieces",
      headlineHtml: `Printed gifts for your<br/><span class="accent-text">team or event.</span>`,
      subtitle:
        "Branded desk organisers, event giveaways, wedding return gifts & custom keychains with volume pricing across India.",
      chips: ["From 25 Pieces", "Logo & Custom Names", "24h Quote"],
      footerText: "thelayerup.in/bulk-orders",
      rightHtml: `
        <div style="display:grid;grid-template-columns:1.1fr 0.9fr;grid-template-rows:1fr 1fr;gap:16px;height:100%;">
          <div class="photo-card" style="grid-row:1 / span 2;"><img src="${imgs.resinBulk}" alt="Bulk Keychains" /></div>
          <div class="photo-card"><img src="${imgs.onePiece}" alt="Custom Coasters" /></div>
          <div class="photo-card"><img src="${imgs.wavyClock}" alt="Corporate Desk Clock" /></div>
        </div>
      `,
    }),
  },
];

function findChromiumExecutable() {
  const defaultExe = chromium.executablePath();
  if (fs.existsSync(defaultExe)) return defaultExe;
  const cacheDir = path.join(process.env.HOME || "", ".cache", "ms-playwright");
  if (!fs.existsSync(cacheDir)) return undefined;
  const dirs = fs
    .readdirSync(cacheDir)
    .filter((d) => d.startsWith("chromium-"))
    .sort()
    .reverse();
  for (const dir of dirs) {
    for (const rel of ["chrome-linux64/chrome", "chrome-linux/chrome"]) {
      const candidate = path.join(cacheDir, dir, rel);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

async function main() {
  const exe = findChromiumExecutable();
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  for (const banner of banners) {
    await page.setContent(banner.html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const outPath = path.join(outDir, banner.name);
    await page.screenshot({
      path: outPath,
      type: "jpeg",
      quality: 92,
    });
    const stat = fs.statSync(outPath);
    console.log(`Generated ${banner.name} (${Math.round(stat.size / 1024)} KB)`);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
