const { test, expect } = require("@playwright/test");
const ApiPage = require("../pages/APIPage");
const { readFile } = require("../utils/fileHelper");
const fs = require("fs");

test("API Test 1 - Download file and write to disk", async () => {
  const api = new ApiPage();

  const savePath = "tests/fixtures/downloaded.txt";
  await api.downloadFile(savePath);

  expect(fs.existsSync(savePath)).toBeTruthy();

  const content = readFile(savePath);
  console.log("Downloaded File Content:\n", content.substring(0, 200));
});

test("API Test 2 - Upload downloaded file using ConvertAPI + token", async () => {
  const api = new ApiPage();

  const filePath = "tests/fixtures/downloaded.txt";
  expect(fs.existsSync(filePath)).toBeTruthy();

  const response = await api.uploadFile(filePath);

  console.log("Uploaded File Response:", response);

  fs.writeFileSync("tests/fixtures/uploaded.json", JSON.stringify(response, null, 2));

  expect(response.FileId).toBeTruthy();       // Validate ConvertAPI response
});

test("API Test 3 - Validate token with ConvertAPI", async () => {
  const api = new ApiPage();

  const response = await api.fetchInfoWithToken();

  console.log("Token Info Response:", response);

});
