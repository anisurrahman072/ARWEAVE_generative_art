const basePath = process.cwd();
const { MODE } = require(`${basePath}/constants/blend_Mode.js`);
const { NETWORK } = require(`${basePath}/constants/network.js`);

const network = NETWORK.sol; // change to .sol if use solana

// General metadata for Ethereum
const namePrefix = "Fang, The Shark";
const description =
  "This is a collection of 1,000 unique, evolving NFTs across 12 core characters - Billy and his friends, and adversaries - where players unleash mystical power in a strategy NFT card game.";
const baseUri = "######";

const layerConfigurations = [
  //  +++++++++++++ 30 NFT With White Wolf + Tiara + Stone +++++++++++++
  {
    growEditionSizeTo: 30,
    layersOrder: [
      {
        name: "Earth Background",
        options: {
          displayName: "Background", // 3
        },
      },
      { name: "Character" }, // 6
      { name: "Archetypes" }, // 12
      { name: "Aura Stones" }, // 12
      { name: "Elements" }, // 5
      {
        name: "Sigils", // 5
      },
    ],
  },

  //  +++++++++++++ 50 NFT With White Wolf + Without Tiara + Stone +++++++++++++
  {
    growEditionSizeTo: 50,
    layersOrder: [
      {
        name: "Fire Background",
        options: {
          displayName: "Background",
        },
      },
      { name: "Character" },
      { name: "Archetypes" },
      { name: "Aura Stones" },
      { name: "Elements" },
      {
        name: "Sigils",
      },
    ],
  },

  //  +++++++++++++ 70 NFT With White Wolf + Without Tiara + Stone +++++++++++++
  {
    growEditionSizeTo: 70,
    layersOrder: [
      {
        name: "Water Background",
        options: {
          displayName: "Background",
        },
      },
      { name: "Character" },
      { name: "Archetypes" },
      { name: "Aura Stones" },
      { name: "Elements" },
      {
        name: "Sigils",
      },
    ],
  },

  // +++++++++++++++++ to 90
  {
    growEditionSizeTo: 90,
    layersOrder: [
      {
        name: "Cosmic Background",
        options: {
          displayName: "Background",
        },
      },
      { name: "Character" },
      { name: "Archetypes" },
      { name: "Aura Stones" },
      { name: "Elements" },
      {
        name: "Sigils",
      },
    ],
  },

  // +++++++++++++++++ to 100
  {
    growEditionSizeTo: 100,
    layersOrder: [
      {
        name: "Air Background",
        options: {
          displayName: "Background",
        },
      },
      { name: "Character" },
      { name: "Archetypes" },
      { name: "Aura Stones" },
      { name: "Elements" },
      {
        name: "Sigils",
      },
    ],
  },
];

const shuffleLayerConfigurations = false;

// Image Format
const format = {
  width: 1000,
  height: 1000,
  smoothing: true,
  resizeMode: "crop",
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

const uniqueDnaTorrance = 10000; // change this value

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
