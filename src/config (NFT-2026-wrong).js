const basePath = process.cwd();
const { MODE } = require(`${basePath}/constants/blend_Mode.js`);
const { NETWORK } = require(`${basePath}/constants/network.js`);

const network = NETWORK.eth; // change to .sol if use solana

// General metadata for Ethereum
const namePrefix = "South Africa - Player";
const description =
  "A Mixed Reality Gaming company with a multi-sport scorekeeping app, sports equipment product line and a collection of player and team NfTs that unlock special features within the app.";
const baseUri = "######";

// If you have selected Solana then the collection starts from 0 automatically

const JERSY_NUMBERS_FOR_20_EACH = [1, 10, 12, 13, 18];
const JERSY_NUMBERS_FOR_30_EACH = [2, 3, 4, 5, 6, 7, 8, 9, 11, 14];
const JERSY_NUMBERS_FOR_40_EACH = [
  15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
];

const layerConfigurations = [
  //  +++++++++++++ 20 Each Start +++++++++++++
  //  +++++++++++++ 20 Each Start +++++++++++++
  //  +++++++++++++ 20 Each Start +++++++++++++
  //  Jersey #1 — 20 NFTs: 14 Home (70%) + 6 Away (30%)
  {
    growEditionSizeTo: 14,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 20,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #10 — 20 NFTs: 14 Home (70%) + 6 Away (30%)
  {
    growEditionSizeTo: 34,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 40,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #12 — 20 NFTs: 14 Home (70%) + 6 Away (30%)
  {
    growEditionSizeTo: 54,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 60,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #13 — 20 NFTs: 14 Home (70%) + 6 Away (30%)
  {
    growEditionSizeTo: 74,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 80,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #18 — 20 NFTs: 14 Home (70%) + 6 Away (30%)
  {
    growEditionSizeTo: 94,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 100,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_20_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },

  //  +++++++++++++ 30 Each Start +++++++++++++
  //  +++++++++++++ 30 Each Start +++++++++++++
  //  +++++++++++++ 30 Each Start +++++++++++++
  //  Jersey #2 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 121,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 130,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #3 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 151,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 160,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #4 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 181,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 190,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #5 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 211,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 220,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #6 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 241,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 250,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #7 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 271,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[5]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 280,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[5]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #8 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 301,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[6]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 310,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[6]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #9 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 331,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[7]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 340,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[7]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #11 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 361,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[8]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 370,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[8]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #14 — 30 NFTs: 21 Home (70%) + 9 Away (30%)
  {
    growEditionSizeTo: 391,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[9]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 400,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_30_EACH[9]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },

  //  +++++++++++++ 40 Each Start +++++++++++++
  //  +++++++++++++ 40 Each Start +++++++++++++
  //  +++++++++++++ 40 Each Start +++++++++++++
  //  Jersey #15 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 428,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 440,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[0]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #16 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 468,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 480,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[1]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #17 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 508,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 520,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[2]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #19 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 548,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 560,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[3]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #20 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 588,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 600,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[4]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #21 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 628,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[5]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 640,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[5]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #22 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 668,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[6]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 680,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[6]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #23 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 708,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[7]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 720,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[7]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #24 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 748,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[8]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 760,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[8]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #25 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 788,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[9]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 800,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[9]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #26 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 828,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[10]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 840,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[10]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #27 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 868,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[11]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 880,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[11]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #28 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 908,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[12]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 920,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[12]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #29 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 948,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[13]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 960,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[13]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  //  Jersey #30 — 40 NFTs: 28 Home (70%) + 12 Away (30%)
  {
    growEditionSizeTo: 988,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Home", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[14]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
      },
    ],
  },
  {
    growEditionSizeTo: 1000,
    layersOrder: [
      { name: "Flag" },
      { name: "Skin" },
      { name: "Hair" },
      { name: "Mouth" },
      { name: "Eyebrows" },
      { name: "Jersey Away", options: { displayName: "Jersey" } },
      { name: "Dominant Leg", options: { bypassDNA: true } },
      { name: "Position", options: { bypassDNA: true } },
      {
        name: `JerseyNumber_${JERSY_NUMBERS_FOR_40_EACH[14]}`,
        options: { displayName: "Jersey Number", bypassDNA: true },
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
