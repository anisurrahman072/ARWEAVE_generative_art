const basePath = process.cwd();
const { NETWORK } = require(`${basePath}/constants/network.js`);
const fs = require("fs");
const sha1 = require(`${basePath}/node_modules/sha1`);
const { createCanvas, loadImage } = require(`${basePath}/node_modules/canvas`);
const buildDir = `${basePath}/build`;
const layersDir = `${basePath}/layers`;
const {
  format,
  baseUri,
  description,
  background,
  uniqueDnaTorrance,
  layerConfigurations,
  rarityDelimiter,
  shuffleLayerConfigurations,
  debugLogs,
  extraMetadata,
  text,
  namePrefix,
  network,
} = require(`${basePath}/src/config.js`);

const canvas = createCanvas(format.width, format.height);
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = format.smoothing;
var metadataList = [];
var attributesList = [];
var dnaList = new Set();
const DNA_DELIMITER = "-";

const buildSetup = () => {
  if (fs.existsSync(buildDir)) {
    fs.rmdirSync(buildDir, { recursive: true });
  }
  fs.mkdirSync(buildDir);
  fs.mkdirSync(`${buildDir}/json`);
  fs.mkdirSync(`${buildDir}/images`);
};

const getRarityWeight = (_str) => {
  let nameWithoutExtension = _str.slice(0, -4);
  var nameWithoutWeight = Number(
    nameWithoutExtension.split(rarityDelimiter).pop(),
  );
  if (isNaN(nameWithoutWeight)) {
    nameWithoutWeight = 1;
  }
  return nameWithoutWeight;
};

const cleanDna = (_str) => {
  const withoutOptions = removeQueryStrings(_str);
  var dna = Number(withoutOptions.split(":").shift());
  return dna;
};

const cleanName = (_str) => {
  let nameWithoutExtension = _str.slice(0, -4);
  var nameWithoutWeight = nameWithoutExtension.split(rarityDelimiter).shift();
  return nameWithoutWeight;
};

const getElements = (path) => {
  return fs
    .readdirSync(path)
    .filter((item) => !/(^|\/)\.[^\/\.]/g.test(item))
    .map((i, index) => {
      return {
        id: index,
        name: cleanName(i),
        filename: i,
        path: `${path}${i}`,
        weight: getRarityWeight(i),
      };
    });
};

const layersSetup = (layersOrder) => {
  const layers = layersOrder.map((layerObj, index) => ({
    id: index,
    elements: getElements(`${layersDir}/${layerObj.name}/`),
    name:
      layerObj.options?.["displayName"] != undefined
        ? layerObj.options?.["displayName"]
        : layerObj.name,
    blend:
      layerObj.options?.["blend"] != undefined
        ? layerObj.options?.["blend"]
        : "source-over",
    opacity:
      layerObj.options?.["opacity"] != undefined
        ? layerObj.options?.["opacity"]
        : 1,
    bypassDNA:
      layerObj.options?.["bypassDNA"] !== undefined
        ? layerObj.options?.["bypassDNA"]
        : false,
  }));
  return layers;
};

const saveImage = (_editionCount) => {
  fs.writeFileSync(
    `${buildDir}/images/${_editionCount}.png`,
    canvas.toBuffer("image/png"),
  );
};

const genColor = () => {
  let hue = Math.floor(Math.random() * 360);
  let pastel = `hsl(${hue}, 100%, ${background.brightness})`;
  return pastel;
};

const drawBackground = () => {
  ctx.fillStyle = background.static ? background.default : genColor();
  ctx.fillRect(0, 0, format.width, format.height);
};

const addMetadata = (_dna, _edition) => {
  let dateTime = Date.now();
  let tempMetadata = {
    name: `${namePrefix} #${_edition}`,
    description: description,
    image: `${baseUri}/${_edition}.png`,
    edition: _edition,
    date: dateTime,
    ...extraMetadata,
    attributes: attributesList,
  };
  if (network == NETWORK.sol) {
    ////// ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️
    let customEditionName = _edition + 1000;
    let customEditionForImage = _edition + 0; // For 2nd Candy Machine of 200 NFTs
    tempMetadata = {
      //Added metadata for solana
      name: `${namePrefix} #${customEditionName}`,
      description: description,
      image: `${customEditionForImage}.png`,
      external_url: `https://superbase.camp/`,
      edition: _edition,
      ...extraMetadata,
      attributes: tempMetadata.attributes,
      properties: {
        files: [
          {
            uri: `${customEditionForImage}.png`,
            type: "image/png",
          },
        ],
        category: "image",
        // creators: solanaMetadata.creators,
      },
    };
  }
  metadataList.push(tempMetadata);
  attributesList = [];
};

const addAttributes = (_element) => {
  let selectedElement = _element.layer.selectedElement;
  attributesList.push({
    trait_type: _element.layer.name,
    value: selectedElement.name,
  });
};

const loadLayerImg = async (_layer) => {
  return new Promise(async (resolve) => {
    const image = await loadImage(`${_layer.selectedElement.path}`);
    resolve({ layer: _layer, loadedImage: image });
  });
};

const addText = (_sig, x, y, size) => {
  ctx.fillStyle = text.color;
  ctx.font = `${text.weight} ${size}pt ${text.family}`;
  ctx.textBaseline = text.baseline;
  ctx.textAlign = text.align;
  ctx.fillText(_sig, x, y);
};

const drawElement = (_renderObject, _index, _layersLen) => {
  ctx.globalAlpha = _renderObject.layer.opacity;
  ctx.globalCompositeOperation = _renderObject.layer.blend;
  text.only
    ? addText(
        `${_renderObject.layer.name}${text.spacer}${_renderObject.layer.selectedElement.name}`,
        text.xGap,
        text.yGap * (_index + 1),
        text.size,
      )
    : ctx.drawImage(
        _renderObject.loadedImage,
        0,
        0,
        format.width,
        format.height,
      );

  addAttributes(_renderObject);
};

const constructLayerToDna = (_dna = "", _layers = []) => {
  let mappedDnaToLayers = _layers.map((layer, index) => {
    let selectedElement = layer.elements.find(
      (e) => e.id == cleanDna(_dna.split(DNA_DELIMITER)[index]),
    );
    return {
      name: layer.name,
      blend: layer.blend,
      opacity: layer.opacity,
      selectedElement: selectedElement,
    };
  });
  return mappedDnaToLayers;
};

/**
 * In some cases a DNA string may contain optional query parameters for options
 * such as bypassing the DNA isUnique check, this function filters out those
 * items without modifying the stored DNA.
 *
 * @param {String} _dna New DNA string
 * @returns new DNA string with any items that should be filtered, removed.
 */
const filterDNAOptions = (_dna) => {
  const dnaItems = _dna.split(DNA_DELIMITER);
  const filteredDNA = dnaItems.filter((element) => {
    const query = /(\?.*$)/;
    const querystring = query.exec(element);
    if (!querystring) {
      return true;
    }
    const options = querystring[1].split("&").reduce((r, setting) => {
      const keyPairs = setting.split("=");
      return { ...r, [keyPairs[0]]: keyPairs[1] };
    }, []);

    return options.bypassDNA;
  });

  return filteredDNA.join(DNA_DELIMITER);
};

/**
 * Cleaning function for DNA strings. When DNA strings include an option, it
 * is added to the filename with a ?setting=value query string. It needs to be
 * removed to properly access the file name before Drawing.
 *
 * @param {String} _dna The entire newDNA string
 * @returns Cleaned DNA string without querystring parameters.
 */
const removeQueryStrings = (_dna) => {
  const query = /(\?.*$)/;
  return _dna.replace(query, "");
};

const isDnaUnique = (_DnaList = new Set(), _dna = "") => {
  const _filteredDNA = filterDNAOptions(_dna);
  return !_DnaList.has(_filteredDNA);
};

const createDna = (_layers) => {
  let randNum = [];
  _layers.forEach((layer) => {
    var totalWeight = 0;
    layer.elements.forEach((element) => {
      totalWeight += element.weight;
    });
    // number between 0 - totalWeight
    let random = Math.floor(Math.random() * totalWeight);
    for (var i = 0; i < layer.elements.length; i++) {
      // subtract the current weight from the random weight until we reach a sub zero value.
      random -= layer.elements[i].weight;
      if (random < 0) {
        return randNum.push(
          `${layer.elements[i].id}:${layer.elements[i].filename}${
            layer.bypassDNA ? "?bypassDNA=true" : ""
          }`,
        );
      }
    }
  });
  return randNum.join(DNA_DELIMITER);
};

const writeMetaData = (_data) => {
  fs.writeFileSync(`${buildDir}/json/_metadata.json`, _data);
};

const saveMetaDataSingleFile = (_editionCount) => {
  let metadata = metadataList.find((meta) => meta.edition == _editionCount);
  debugLogs
    ? console.log(
        `Writing metadata for ${_editionCount}: ${JSON.stringify(metadata)}`,
      )
    : null;
  fs.writeFileSync(
    `${buildDir}/json/${_editionCount}.json`,
    JSON.stringify(metadata, null, 2),
  );
};

function shuffle(array) {
  let currentIndex = array.length,
    randomIndex;
  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
  return array;
}

const startCreating = async () => {
  let layerConfigIndex = 0;
  let editionCount = 1;
  let failedCount = 0;
  let abstractedIndexes = [];
  for (
    let i = network == NETWORK.sol ? 0 : 1;
    i <= layerConfigurations[layerConfigurations.length - 1].growEditionSizeTo;
    i++
  ) {
    abstractedIndexes.push(i);
  }
  if (shuffleLayerConfigurations) {
    abstractedIndexes = shuffle(abstractedIndexes);
  }
  debugLogs
    ? console.log("Editions left to create: ", abstractedIndexes)
    : null;
  while (layerConfigIndex < layerConfigurations.length) {
    const layers = layersSetup(
      layerConfigurations[layerConfigIndex].layersOrder,
    );
    while (
      editionCount <= layerConfigurations[layerConfigIndex].growEditionSizeTo
    ) {
      let newDna = createDna(layers);
      if (isDnaUnique(dnaList, newDna)) {
        let results = constructLayerToDna(newDna, layers);
        let loadedElements = [];

        results.forEach((layer) => {
          loadedElements.push(loadLayerImg(layer));
        });

        await Promise.all(loadedElements).then((renderObjectArray) => {
          debugLogs ? console.log("Clearing canvas") : null;
          ctx.clearRect(0, 0, format.width, format.height);
          if (background.generate) {
            drawBackground();
          }
          renderObjectArray.forEach((renderObject, index) => {
            drawElement(
              renderObject,
              index,
              layerConfigurations[layerConfigIndex].layersOrder.length,
            );
          });

          debugLogs
            ? console.log("Editions left to create: ", abstractedIndexes)
            : null;
          saveImage(abstractedIndexes[0]);
          addMetadata(newDna, abstractedIndexes[0]);
          saveMetaDataSingleFile(abstractedIndexes[0]);
          console.log(
            `Created edition: ${abstractedIndexes[0]}, with DNA: ${sha1(
              newDna,
            )}`,
          );
        });
        dnaList.add(filterDNAOptions(newDna));
        editionCount++;
        abstractedIndexes.shift();
      } else {
        console.log("DNA exists!");
        failedCount++;
        if (failedCount >= uniqueDnaTorrance) {
          console.log(
            `You need more layers or elements to grow your edition to ${layerConfigurations[layerConfigIndex].growEditionSizeTo} artworks!`,
          );
          process.exit();
        }
      }
    }
    layerConfigIndex++;
  }
  writeMetaData(JSON.stringify(metadataList, null, 2));
};

// ---------------------------------------------------------------------------
// RESUME ENGINE
// Reconstructs DNA and metadata from an interrupted build/ directory so that
// generation can continue exactly where it left off — no duplicate editions.
// ---------------------------------------------------------------------------

/**
 * Rebuild the filtered DNA string for one NFT from its saved JSON attributes.
 * Only the six non-bypassDNA layers (Flag, Skin, Hair, Mouth, Eyebrows, Jersey)
 * participate in the uniqueness check, so those are the only ones we reconstruct.
 */
const rebuildDnaFromMetadata = (attributes) => {
  const nonBypassTraits = ["Flag", "Skin", "Hair", "Mouth", "Eyebrows", "Jersey"];
  const fragments = [];

  for (const traitType of nonBypassTraits) {
    const attr = attributes.find((a) => a.trait_type === traitType);
    if (!attr) continue;

    const layerPath = `${layersDir}/${traitType}/`;
    if (!fs.existsSync(layerPath)) return null;

    const files = fs
      .readdirSync(layerPath)
      .filter((item) => !/(^|\/)\.[^\/\.]/g.test(item));

    let found = false;
    for (let i = 0; i < files.length; i++) {
      if (cleanName(files[i]) === attr.value) {
        fragments.push(`${i}:${files[i]}`);
        found = true;
        break;
      }
    }
    if (!found) return null;
  }

  return fragments.join(DNA_DELIMITER);
};

/**
 * Scans build/ to find all safely completed editions (both image AND JSON
 * exist). Orphaned files (one present without the other) are deleted so the
 * partial edition is re-generated cleanly.
 *
 * Returns:
 *   startFrom        — next edition number to generate
 *   dnaSet           — Set of filtered-DNA strings already used
 *   existingMetadata — Array of metadata objects already saved
 */
const getResumeState = () => {
  const jsonDir = `${buildDir}/json`;
  const imgDir  = `${buildDir}/images`;

  if (!fs.existsSync(jsonDir) || !fs.existsSync(imgDir)) {
    return { startFrom: 1, dnaSet: new Set(), existingMetadata: [] };
  }

  // Collect all numbered JSON editions, sorted ascending
  const jsonEditions = fs
    .readdirSync(jsonDir)
    .filter((f) => /^\d+\.json$/.test(f))
    .map((f) => parseInt(f, 10))
    .sort((a, b) => a - b);

  const dnaSet = new Set();
  const existingMetadata = [];
  let lastGoodEdition = 0;

  for (const edition of jsonEditions) {
    const jsonPath = `${jsonDir}/${edition}.json`;
    const imgPath  = `${imgDir}/${edition}.png`;

    // JSON exists but image missing → orphan JSON, delete and stop scanning
    if (!fs.existsSync(imgPath)) {
      console.log(`  [RESUME] Edition ${edition}: JSON without image — removing orphan JSON`);
      fs.unlinkSync(jsonPath);
      break;
    }

    // Try to parse JSON
    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    } catch (_) {
      console.log(`  [RESUME] Edition ${edition}: corrupt JSON — removing and stopping`);
      fs.unlinkSync(jsonPath);
      fs.unlinkSync(imgPath);
      break;
    }

    // Reconstruct DNA and register it so future generations don't duplicate
    const dna = rebuildDnaFromMetadata(meta.attributes || []);
    if (dna) dnaSet.add(dna);

    existingMetadata.push(meta);
    lastGoodEdition = edition;
  }

  // Also remove any orphan images (image without JSON) beyond lastGoodEdition
  const imgFiles = fs
    .readdirSync(imgDir)
    .filter((f) => /^\d+\.png$/.test(f))
    .map((f) => parseInt(f, 10));

  for (const edition of imgFiles) {
    if (edition > lastGoodEdition) {
      const imgPath  = `${imgDir}/${edition}.png`;
      const jsonPath = `${jsonDir}/${edition}.json`;
      if (!fs.existsSync(jsonPath)) {
        console.log(`  [RESUME] Edition ${edition}: image without JSON — removing orphan image`);
        fs.unlinkSync(imgPath);
      }
    }
  }

  return { startFrom: lastGoodEdition + 1, dnaSet, existingMetadata };
};

/**
 * Like buildSetup() but does NOT wipe existing content.
 * Creates the directories if they are absent, leaves them alone if present.
 */
const buildSetupKeepExisting = () => {
  if (!fs.existsSync(buildDir))             fs.mkdirSync(buildDir);
  if (!fs.existsSync(`${buildDir}/json`))   fs.mkdirSync(`${buildDir}/json`);
  if (!fs.existsSync(`${buildDir}/images`)) fs.mkdirSync(`${buildDir}/images`);
};

/**
 * Resume-aware counterpart to startCreating().
 * Pre-loads already-known DNAs and metadata, then continues from startFrom.
 */
const startCreatingResume = async (startFrom, preloadedDna, existingMetadata) => {
  // Pre-load known DNA so we never duplicate an existing edition
  preloadedDna.forEach((dna) => dnaList.add(dna));

  // Pre-load existing metadata so the final _metadata.json is complete
  existingMetadata.forEach((meta) => metadataList.push(meta));

  const totalEditions =
    layerConfigurations[layerConfigurations.length - 1].growEditionSizeTo;

  if (startFrom > totalEditions) {
    console.log("  [RESUME] All editions already complete — writing final metadata file.");
    writeMetaData(JSON.stringify(metadataList, null, 2));
    return;
  }

  console.log(`  [RESUME] Resuming from edition ${startFrom} of ${totalEditions}`);

  // Find the layerConfigurations index that covers startFrom
  let layerConfigIndex = 0;
  while (
    layerConfigIndex < layerConfigurations.length - 1 &&
    startFrom > layerConfigurations[layerConfigIndex].growEditionSizeTo
  ) {
    layerConfigIndex++;
  }

  // Build the remaining edition numbers
  let abstractedIndexes = [];
  for (let i = startFrom; i <= totalEditions; i++) {
    abstractedIndexes.push(i);
  }

  let editionCount = startFrom;
  let failedCount  = 0;

  while (layerConfigIndex < layerConfigurations.length) {
    const layers = layersSetup(
      layerConfigurations[layerConfigIndex].layersOrder
    );

    while (editionCount <= layerConfigurations[layerConfigIndex].growEditionSizeTo) {
      let newDna = createDna(layers);

      if (isDnaUnique(dnaList, newDna)) {
        let results = constructLayerToDna(newDna, layers);
        let loadedElements = [];

        results.forEach((layer) => {
          loadedElements.push(loadLayerImg(layer));
        });

        await Promise.all(loadedElements).then((renderObjectArray) => {
          ctx.clearRect(0, 0, format.width, format.height);
          if (background.generate) drawBackground();

          renderObjectArray.forEach((renderObject, index) => {
            drawElement(
              renderObject,
              index,
              layerConfigurations[layerConfigIndex].layersOrder.length
            );
          });

          saveImage(abstractedIndexes[0]);
          addMetadata(newDna, abstractedIndexes[0]);
          saveMetaDataSingleFile(abstractedIndexes[0]);
          console.log(
            `Created edition: ${abstractedIndexes[0]}, with DNA: ${sha1(newDna)}`
          );
        });

        dnaList.add(filterDNAOptions(newDna));
        editionCount++;
        abstractedIndexes.shift();
      } else {
        console.log("DNA exists!");
        failedCount++;
        if (failedCount >= uniqueDnaTorrance) {
          console.log(
            `You need more layers or elements to grow your edition to ${layerConfigurations[layerConfigIndex].growEditionSizeTo} artworks!`
          );
          process.exit();
        }
      }
    }
    layerConfigIndex++;
  }

  writeMetaData(JSON.stringify(metadataList, null, 2));
};

module.exports = {
  startCreating,
  buildSetup,
  getElements,
  getResumeState,
  buildSetupKeepExisting,
  startCreatingResume,
};
