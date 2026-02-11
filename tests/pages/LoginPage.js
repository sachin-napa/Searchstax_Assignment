class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = `[data-test="username"]`;
    this.password = "#password";
    this.loginBtn = "#login-button";
  }

  async navigate() {
    await this.page.goto(process.env.BASE_URL);
  }

  async login(user, pass) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }
}

module.exports = LoginPage;
