"use strict";

/**
 * 22-Country NFT Orchestrator
 * Run: node index.js
 *
 * For each country (in folder order), this script:
 *   1. Copies the country's Assets/ into the layers/ folder
 *   2. Writes a country-specific src/config.js
 *   3. Spawns a child Node process (_generate_single.js) to generate 1000 NFTs
 *   4. Moves the build/ output to 2026_All_Generated_NFTS/<CountryName>/
 *
 * Safe to re-run: countries whose output folder already exists are skipped,
 * so a crashed run can be resumed by simply re-running node index.js.
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const basePath = process.cwd();
const outputDir = path.join(basePath, "2026_All_Generated_NFTS");
const assetsBaseDir = path.join(basePath, "2026_Country_NFT_Assets_NEW");
const layersDir = path.join(basePath, "layers");
const configPath = path.join(basePath, "src", "config.js");
const buildDir = path.join(basePath, "build");

// ---------------------------------------------------------------------------
// 22 Countries — in folder alphabetical order (A2 → L4)
// jersey arrays come directly from each country's *Avatar Generation.txt
// ---------------------------------------------------------------------------
const COUNTRIES = [
  {
    name: "South Africa",
    folder: "A2 South Africa Player",
    n20: [1, 10, 12, 13, 18],
    n30: [2, 3, 4, 5, 6, 7, 8, 9, 11, 14],
    n40: [15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Czechia",
    folder: "A4 Czechia Player",
    n20: [5, 9, 10, 15, 20],
    n30: [1, 2, 3, 4, 6, 7, 8, 11, 12, 13],
    n40: [14, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Bosnia",
    folder: "B2 Bosnia Player",
    n20: [8, 9, 10, 17, 20],
    n30: [1, 2, 3, 4, 5, 6, 7, 11, 12, 13],
    n40: [14, 15, 16, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Haiti",
    folder: "C3 Haiti Player",
    n20: [6, 7, 8, 9, 10],
    n30: [1, 2, 3, 4, 5, 11, 12, 13, 14, 15],
    n40: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Scotland",
    folder: "C4 Scotland Player",
    n20: [4, 6, 8, 9, 10],
    n30: [1, 2, 3, 5, 7, 11, 12, 13, 14, 15],
    n40: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Paraguay",
    folder: "D2 Paraguay Player",
    n20: [7, 9, 11, 15, 18],
    n30: [1, 2, 3, 4, 5, 6, 8, 10, 12, 13],
    n40: [14, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Turkiye",
    folder: "D4 Turkiye Player",
    n20: [6, 7, 10, 21, 23],
    n30: [1, 2, 3, 4, 5, 8, 9, 11, 12, 13],
    n40: [14, 15, 16, 17, 18, 19, 20, 22, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Curacao",
    folder: "E2 Curacao Player",
    n20: [7, 11, 13, 23, 30],
    n30: [1, 2, 3, 4, 5, 6, 8, 9, 10, 12],
    n40: [14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29],
  },
  {
    name: "Ivory Coast",
    folder: "E3 Ivory Coast Player",
    n20: [9, 10, 13, 18, 20],
    n30: [1, 2, 3, 4, 5, 6, 7, 8, 11, 12],
    n40: [14, 15, 16, 17, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Sweden",
    folder: "F3 Sweden Player",
    n20: [4, 6, 8, 10, 23],
    n30: [1, 2, 3, 5, 7, 9, 11, 12, 13, 14],
    n40: [15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Egypt",
    folder: "G2 Egypt Player",
    n20: [4, 9, 10, 12, 17],
    n30: [1, 2, 3, 5, 6, 7, 8, 11, 13, 14],
    n40: [15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "New Zealand",
    folder: "G4 New Zealand Player",
    n20: [1, 7, 13, 16, 19],
    n30: [2, 3, 4, 5, 6, 8, 9, 10, 11, 12],
    n40: [14, 15, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Cape Verde",
    folder: "H2 Cape Verde Player",
    n20: [6, 7, 8, 9, 10],
    n30: [1, 2, 3, 4, 5, 11, 12, 13, 14, 15],
    n40: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Iraq",
    folder: "I3 Iraq Player",
    n20: [4, 9, 10, 12, 17],
    n30: [1, 2, 3, 5, 6, 7, 8, 11, 13, 14],
    n40: [15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Norway",
    folder: "I4 Norway Player",
    n20: [4, 6, 8, 10, 23],
    n30: [1, 2, 3, 5, 7, 9, 11, 12, 13, 14],
    n40: [15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Algeria",
    folder: "J2 Algeria Player",
    n20: [2, 5, 8, 9, 21],
    n30: [1, 3, 4, 6, 7, 10, 11, 12, 13, 14],
    n40: [15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Austria",
    folder: "J3 Austria Player",
    n20: [7, 9, 10, 11, 20],
    n30: [1, 2, 3, 4, 5, 6, 8, 12, 13, 14],
    n40: [15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Jordan",
    folder: "J4 Jordan Player",
    n20: [4, 9, 10, 12, 17],
    n30: [1, 2, 3, 5, 6, 7, 8, 11, 13, 14],
    n40: [15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Congo DR",
    folder: "K2 Congo DR Player",
    n20: [9, 10, 13, 18, 20],
    n30: [1, 2, 3, 4, 5, 6, 7, 8, 11, 12],
    n40: [14, 15, 16, 17, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Uzbekistan",
    folder: "K3 Uzbekistan Player",
    n20: [2, 8, 10, 22, 23],
    n30: [1, 3, 4, 5, 6, 7, 9, 11, 12, 13],
    n40: [14, 15, 16, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Colombia",
    folder: "K4 Colombia Player",
    n20: [7, 9, 11, 15, 18],
    n30: [1, 2, 3, 4, 5, 6, 8, 10, 12, 13],
    n40: [14, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
  {
    name: "Panama",
    folder: "L4 Panama Player",
    n20: [7, 11, 13, 23, 30],
    n30: [1, 2, 3, 4, 5, 6, 8, 9, 10, 12],
    n40: [14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29],
  },
];

// ---------------------------------------------------------------------------
// Generates the full src/config.js content for a given country
// ---------------------------------------------------------------------------
function generateConfigContent(country) {
  const description =
    "A Mixed Reality Gaming company with a multi-sport scorekeeping app, sports equipment product line and a collection of player and team NfTs that unlock special features within the app.";

  // Build each layerConfigurations block
  const blocks = [];

  // Validate sizes
  if (country.n20.length !== 5)
    throw new Error(`${country.name}: n20 must have 5 items`);
  if (country.n30.length !== 10)
    throw new Error(`${country.name}: n30 must have 10 items`);
  if (country.n40.length !== 15)
    throw new Error(`${country.name}: n40 must have 15 items`);

  let cumulative = 0;

  // 20x each — 5 blocks, +20 per block (100 total)
  for (let i = 0; i < country.n20.length; i++) {
    cumulative += 20;
    blocks.push(makeBlock(cumulative, country.n20[i]));
  }

  // 30x each — 10 blocks, +30 per block (300 total → cumulative 400)
  for (let i = 0; i < country.n30.length; i++) {
    cumulative += 30;
    blocks.push(makeBlock(cumulative, country.n30[i]));
  }

  // 40x each — 15 blocks, +40 per block (600 total → cumulative 1000)
  for (let i = 0; i < country.n40.length; i++) {
    cumulative += 40;
    blocks.push(makeBlock(cumulative, country.n40[i]));
  }

  if (cumulative !== 1000)
    throw new Error(
      `${country.name}: total editions = ${cumulative}, expected 1000`,
    );

  return `const basePath = process.cwd();
const { MODE } = require(\`\${basePath}/constants/blend_Mode.js\`);
const { NETWORK } = require(\`\${basePath}/constants/network.js\`);

const network = NETWORK.eth;

// General metadata for Ethereum
const namePrefix = "${country.name} - Player";
const description =
  "${description}";
const baseUri = "######";

const layerConfigurations = [
${blocks.join(",\n")}
];

const shuffleLayerConfigurations = false;

const format = {
  width: 1000,
  height: 1000,
  smoothing: true,
};

const text = {
  only: false,
  color: "#ffffff",
  size: 20,
  xGap: 40,
  yGap: 40,
  align: "left",
  baseline: "top",
  weight: "regular",
  family: "Courier",
  spacer: " => ",
};

const pixelFormat = {
  ratio: 2 / 128,
};

const background = {
  generate: false,
  brightness: "80%",
  static: false,
  default: "#000000",
};

const extraMetadata = {};

const rarityDelimiter = "#";

const uniqueDnaTorrance = 10000;

const preview = {
  thumbPerRow: 5,
  thumbWidth: 50,
  imageRatio: format.height / format.width,
  imageName: "preview.png",
};

module.exports = {
  format,
  baseUri,
  description,
  background,
  uniqueDnaTorrance,
  layerConfigurations,
  rarityDelimiter,
  preview,
  shuffleLayerConfigurations,
  extraMetadata,
  pixelFormat,
  text,
  namePrefix,
  network,
};
`;
}

function makeBlock(growTo, jerseyNum) {
  return `  {
    growEditionSizeTo: ${growTo},
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey" },
      { name: "Hair" },
      {
        name: "Dominant Leg",
        options: {
          bypassDNA: true,
        },
      },
      {
        name: "Position",
        options: {
          bypassDNA: true,
        },
      },
      {
        name: "JerseyNumber_${jerseyNum}",
        options: {
          displayName: "Jersey Number",
          bypassDNA: true,
        },
      },
    ],
  }`;
}

// ---------------------------------------------------------------------------
// Helper: copy directory contents recursively (cp -r equivalent)
// ---------------------------------------------------------------------------
function copyDirContents(src, dest) {
  execSync(`cp -r "${src}/." "${dest}/"`, { stdio: "pipe" });
}

// ---------------------------------------------------------------------------
// Helper: remove a directory tree if it exists
// ---------------------------------------------------------------------------
function rmrf(dirPath) {
  if (fs.existsSync(dirPath)) {
    execSync(`rm -rf "${dirPath}"`, { stdio: "pipe" });
  }
}

// ---------------------------------------------------------------------------
// Main orchestration loop
// ---------------------------------------------------------------------------
function separator(label) {
  const line = "=".repeat(64);
  console.log(`\n${line}`);
  console.log(`  ${label}`);
  console.log(`${line}\n`);
}

// Ensure top-level output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

let generated = 0;
let skipped = 0;

for (const country of COUNTRIES) {
  const countryOutputDir = path.join(outputDir, country.name);

  // --- Resume safety: skip if this country is already fully done ---
  if (fs.existsSync(countryOutputDir)) {
    console.log(
      `[SKIP] ${country.name} — already exists in 2026_All_Generated_NFTS/`,
    );
    skipped++;
    continue;
  }

  separator(
    `Generating: ${country.name}  (${COUNTRIES.indexOf(country) + 1} / ${COUNTRIES.length})`,
  );

  // 1. Prepare the layers/ directory: wipe then copy this country's Assets
  rmrf(layersDir);
  fs.mkdirSync(layersDir);
  const assetsDir = path.join(assetsBaseDir, country.folder, "Assets");
  if (!fs.existsSync(assetsDir)) {
    throw new Error(`Assets not found for ${country.name} at: ${assetsDir}`);
  }
  copyDirContents(assetsDir, layersDir);
  console.log(`  [1/4] Layers copied from ${country.folder}/Assets`);

  // 2. Write src/config.js for this country
  const configContent = generateConfigContent(country);
  fs.writeFileSync(configPath, configContent, "utf8");
  console.log(`  [2/4] config.js written for ${country.name}`);

  // 3. Run generation in a fresh child process (avoids require() cache issues)
  console.log(`  [3/4] Running generator...`);
  execSync(`node "${path.join(basePath, "_generate_single.js")}"`, {
    stdio: "inherit",
    cwd: basePath,
  });

  // 4. Move build/ → 2026_All_Generated_NFTS/<CountryName>/
  if (!fs.existsSync(buildDir)) {
    throw new Error(
      `build/ directory missing after generation for ${country.name}`,
    );
  }
  fs.renameSync(buildDir, countryOutputDir);
  console.log(
    `  [4/4] Output moved to 2026_All_Generated_NFTS/${country.name}/`,
  );

  generated++;
  separator(`DONE: ${country.name} — 1000 NFTs + metadata saved`);
}

// ---------------------------------------------------------------------------
// Final summary
// ---------------------------------------------------------------------------
const totalLine = "=".repeat(64);
console.log(`\n${totalLine}`);
console.log(`  ALL DONE`);
console.log(`  Generated : ${generated} countries`);
console.log(`  Skipped   : ${skipped} countries (already existed)`);
console.log(`  Output    : ${outputDir}`);
console.log(`${totalLine}\n`);
