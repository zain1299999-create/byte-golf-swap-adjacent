import fs from "fs";
const fileName = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + fileName, "utf8");
const result = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + fileName.replace(".in", ".out"), result);
