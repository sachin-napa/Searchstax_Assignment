const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

class ApiPage {
  constructor() {
    this.downloadUrl =
      "https://raw.githubusercontent.com/convertapi/convertapi-js/master/README.md";

    this.uploadUrl = "https://v2.convertapi.com/upload";
    this.apiInfoUrl = "https://v2.convertapi.com/info";

    this.token = process.env.CONVERT_API_TOKEN; // <-- TOKEN HERE
  }

  async downloadFile(path) {
    const response = await axios.get(this.downloadUrl);
    fs.writeFileSync(path, response.data, "utf-8");
    return response.data;
  }

  async uploadFile(filePath) {
    const file = fs.readFileSync(filePath);

    const form = new FormData();
    form.append("File", file, "uploaded.txt");

    const response = await axios.post(
      `${this.uploadUrl}?Secret=${this.token}`, // <-- TOKEN USED
      form,
      { headers: form.getHeaders() }
    );

    return response.data;
  }

  async fetchInfoWithToken() {
    const url = `${this.apiInfoUrl}?Secret=${this.token}`;
    const response = await axios.get(url);
    return response.data;
  }
}

module.exports = ApiPage;
