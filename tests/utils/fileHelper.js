const fs = require("fs");

exports.readFile = (path) => {
  return fs.readFileSync(path, "utf-8");
};

exports.writeFile = (path, content) => {
  fs.writeFileSync(path, content, "utf-8");
};
