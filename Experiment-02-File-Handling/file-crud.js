const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {
    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    const originalContent = await fs.readFile(filePath, "utf8");
    console.log("Original content:");
    console.log(originalContent);

    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf8");

    const updatedContent = await fs.readFile(filePath, "utf8");
    console.log("Updated content:");
    console.log(updatedContent);

    await fs.unlink(filePath);
    console.log("File deleted.\n");

    try {
      await fs.access(filePath);
    } catch {
      console.log("Verification: notes.txt is no longer present after the program completes.");
    }
  } catch (error) {
    console.error("File operation error:", error.message);
  }
};

runFileCrud();
