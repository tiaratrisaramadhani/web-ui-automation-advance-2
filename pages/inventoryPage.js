const { By } = require('selenium-webdriver');

class InventoryPage {
    constructor(driver) {
        this.driver = driver;
        this.titleText = By.className('title');
    }
    
    async getTitle() {
        return await this.driver.findElement(this.titleText).getText();
    }
}
module.exports = InventoryPage;