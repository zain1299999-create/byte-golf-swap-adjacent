import fs from "fs";
const n = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + n.replace(/in$/, "out"), fs.readFileSync("/input/" + n, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
