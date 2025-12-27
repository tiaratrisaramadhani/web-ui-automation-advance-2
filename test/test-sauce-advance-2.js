const { Builder, until } = require('selenium-webdriver');
const { expect } = require('chai');
const fs = require('fs');
const LoginPage = require('../pages/loginPage');
const InventoryPage = require('../pages/inventoryPage');

describe('Tugas Sesi 11 - Web UI Automation Advance 2', function() {
    this.timeout(60000);
    let driver;
    let loginPage;
    let inventoryPage;

    before(async function() {
        driver = await new Builder().forBrowser('chrome').build();
        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);
    });

    after(async function() {
        await driver.quit();
    });

    it('Skenario 1: Login Sukses menggunakan POM', async function() {
        await driver.get('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');

        const title = await inventoryPage.getTitle();
        expect(title).to.equal('Products');
    });

    it('Skenario 2: Visual Testing - Ambil Screenshot Halaman Utama', async function() {
        const screenshot = await driver.takeScreenshot();
        fs.writeFileSync('./screenshots/baseline_inventory.png', screenshot, 'base64'); 
        console.log("Visual Testing Berhasil: Screenshot tersimpan di folder screenshots/");
    });
});