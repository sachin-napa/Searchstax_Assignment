class HomePage {
  constructor(page) {
    this.page = page;
    this.filterBtn = `[data-test="product-sort-container"]`;
    this.product = "#item_4_title_link";
    this.addToCartBtn = "#add-to-cart";
    this.cartCheckoutBtn =  `[data-test="shopping-cart-link"]`;
    this.itemsQuantity = `[data-test="item-quantity"]`;
    this.menuBtn = `[data-test="open-menu"]`;
     this.priceItems = page.locator(`[data-test="inventory-item-price"]`);
  }

  async openFilter() {
   // await this.page.click(this.filterBtn);
    await this.page.selectOption('.product_sort_container', 'Price (low to high)');

  }
  async openProduct() {
    await this.page.click(this.product);
  }

  async addToCart() {
    await this.page.click(this.addToCartBtn);
  }


  async goToCart() {
     await this.page.click(this.cartCheckoutBtn);
  }
  async itemCount() {
     await this.page.click(this.itemsQuantity);
  }
    async openMenu() {
     await this.page.click(this.menuBtn, { force: true });
  }
  async getAllPrices() {
    const priceTexts = await this.priceItems.allInnerTexts();
    return priceTexts.map(p => parseFloat(p.replace("$", "")));
  }
}

module.exports = HomePage;
