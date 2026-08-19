const sharp = require("sharp");
const path = require("path");

/**
 * Exact-original transparency: remove only the light plate.
 * Do not recolor logo ink (keeps truck / type exactly as sourced).
 */
async function main() {
  const input = path.join(__dirname, "..", "public", "logos", "rio-truck.jpeg");
  const output = path.join(__dirname, "..", "public", "logos", "rio-truck.png");

  // Upscale before matte for cleaner edges, then knock out light bg.
  const base = sharp(input).resize({
    width: 2400,
    height: 2400,
    fit: "inside",
    kernel: sharp.kernel.lanczos3,
  });

  const { data, info } = await base
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;
    const avg = (r + g + b) / 3;

    // Light gray / off-white plate only (high luminance, low chroma)
    if (avg >= 232 && chroma <= 18) {
      data[i + 3] = 0;
      continue;
    }

    // Soft fringe near plate
    if (avg >= 205 && chroma <= 22) {
      const t = (avg - 205) / (232 - 205);
      data[i + 3] = Math.max(0, Math.min(255, Math.round(255 * (1 - t))));
    }
  }

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 4 })
    .png({ compressionLevel: 9 })
    .toFile(output);

  const meta = await sharp(output).metadata();
  console.log(`wrote ${output} ${meta.width}x${meta.height}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
