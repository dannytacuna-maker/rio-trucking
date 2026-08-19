const sharp = require("sharp");
const path = require("path");

async function processTruck(input, output) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const avg = (r + g + b) / 3;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);

    // Knock out light gray / white plate
    if (avg > 228 && chroma < 28) {
      data[i + 3] = 0;
      continue;
    }
    if (avg > 200 && chroma < 24) {
      data[i + 3] = Math.max(0, Math.min(255, Math.round((228 - avg) * 9)));
    }

    // Lift pure black logo strokes to white so they read on dark video
    if (data[i + 3] > 0 && avg < 55 && chroma < 30) {
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    }
  }

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 8 })
    .png()
    .toFile(output);

  console.log("wrote", output);
}

async function processTl(input, output) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    // Knock out navy / charcoal plate
    if (lum < 58 && max - min < 45) {
      data[i + 3] = 0;
      continue;
    }
    if (lum < 85 && max - min < 55) {
      data[i + 3] = Math.max(0, Math.min(255, Math.round((lum - 45) * 6.5)));
    }
  }

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 8 })
    .png()
    .toFile(output);

  console.log("wrote", output);
}

(async () => {
  const dir = path.join(__dirname, "..", "public", "logos");
  await processTruck(
    path.join(dir, "rio-truck.jpeg"),
    path.join(dir, "rio-truck.png"),
  );
  await processTl(path.join(dir, "rio-tl.jpeg"), path.join(dir, "rio-tl.png"));
})();
