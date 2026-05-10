const fs = require("fs");
const path = require("path");

let fileNumber = 100; //////   ❤️❤️❤️❤️❤️❤️❤️

console.log("HHHH");

// Directory containing the images
const directoryPath = path.join(__dirname, "./build/images");

// Read the directory to get all the files
fs.readdir(directoryPath, (err, files) => {
  if (err) {
    return console.log("Unable to scan directory: " + err);
  }

  // Process each file
  files.forEach((file) => {
    const ext = path.extname(file); // Get the file extension
    const baseName = path.basename(file, ext); // Get the file name without extension

    // Check if the base name is a number
    if (!isNaN(baseName)) {
      const newBaseName = parseInt(baseName) + fileNumber; // Add 100 to the number
      const newFileName = `${newBaseName}${ext}`; // Construct the new file name

      const oldFilePath = path.join(directoryPath, file);
      const newFilePath = path.join(directoryPath, newFileName);

      // Rename the file
      fs.rename(oldFilePath, newFilePath, (err) => {
        if (err) {
          console.log("Error renaming file:", err);
        } else {
          console.log(`Renamed ${file} to ${newFileName}`);
        }
      });
    }
  });
});

// Directory containing the images
const directoryPathJson = path.join(__dirname, "./build/json");

// Read the directory to get all the files
fs.readdir(directoryPathJson, (err, files) => {
  if (err) {
    return console.log("Unable to scan directory: " + err);
  }

  // Process each file
  files.forEach((file) => {
    const ext = path.extname(file); // Get the file extension
    const baseName = path.basename(file, ext); // Get the file name without extension

    // Check if the base name is a number
    if (!isNaN(baseName)) {
      const newBaseName = parseInt(baseName) + fileNumber; // Add 100 to the number
      const newFileName = `${newBaseName}${ext}`; // Construct the new file name

      const oldFilePath = path.join(directoryPathJson, file);
      const newFilePath = path.join(directoryPathJson, newFileName);

      // Rename the file
      fs.rename(oldFilePath, newFilePath, (err) => {
        if (err) {
          console.log("Error renaming file:", err);
        } else {
          console.log(`Renamed ${file} to ${newFileName}`);
        }
      });
    }
  });
});
