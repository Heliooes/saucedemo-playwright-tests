import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Отображается заголовок "Products" после успешного логина', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('Отображается 6 товаров в каталоге', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('Сортировка "Name (Z to A)"', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.productsSort.selectOption('za');
    await expect(inventoryPage.inventoryItems.first()).toContainText(
      'Test.allTheThings() T-Shirt (Red)'
    );
  });

  test('Товар добавляется в корзину, счётчик корзины увеличивается', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCartByIndex(1);
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });
});
