import fs from "fs";
const fileName = fs.readdirSync("/input")[0];
const inputText = fs.readFileSync("/input/" + fileName, "utf8");
const inputLines = inputText.split("\n");
const outputLines = inputLines.map((line) => {
  const characters = [...line];
  for (let i = 0; i + 1 < characters.length; i += 2) {
    const first = characters[i];
    const second = characters[i + 1];
    characters[i] = second;
    characters[i + 1] = first;
  }
  return characters.join("");
});
const outputText = outputLines.join("\n");
const outputName = fileName.replace(".in", ".out");
fs.writeFileSync("/output/" + outputName, outputText);
