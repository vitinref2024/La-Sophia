import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MENU_PRODUCTS,
  getFlavorPriceForSize,
  calculateMultiFlavorPizzaPrice,
} from './menuData';

test("M&M's sweet pizza has updated Pizza (85.50) and Broto (50.00) prices", () => {
  const memsPizza = MENU_PRODUCTS.find((p) => p.id === 'pizza-doce-70');
  assert.ok(memsPizza, "pizza-doce-70 should exist");
  assert.equal(memsPizza.price, 85.5);
  assert.equal(getFlavorPriceForSize(memsPizza, 'pizza'), 85.5);
  assert.equal(getFlavorPriceForSize(memsPizza, 'broto'), 50.0);
});

test('Sensação sweet pizza has updated Pizza (85.50) and Broto (50.00) prices', () => {
  const sensacaoPizza = MENU_PRODUCTS.find((p) => p.id === 'pizza-doce-74');
  assert.ok(sensacaoPizza, 'pizza-doce-74 should exist');
  assert.equal(sensacaoPizza.price, 85.5);
  assert.equal(getFlavorPriceForSize(sensacaoPizza, 'pizza'), 85.5);
  assert.equal(getFlavorPriceForSize(sensacaoPizza, 'broto'), 50.0);
});

test("M&M's and Sensação sweet esfihas exist with price 15.00", () => {
  const memsEsfiha = MENU_PRODUCTS.find((p) => p.id === 'esfiha-doce-mems');
  assert.ok(memsEsfiha, 'esfiha-doce-mems should exist');
  assert.equal(memsEsfiha.category, 'esfihas-doces');
  assert.equal(memsEsfiha.isEsfiha, true);
  assert.equal(memsEsfiha.price, 15.0);
  assert.equal(
    memsEsfiha.image,
    '/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.56.02__1__5f9eba11.jpeg'
  );

  const sensacaoEsfiha = MENU_PRODUCTS.find((p) => p.id === 'esfiha-doce-sensacao');
  assert.ok(sensacaoEsfiha, 'esfiha-doce-sensacao should exist');
  assert.equal(sensacaoEsfiha.category, 'esfihas-doces');
  assert.equal(sensacaoEsfiha.isEsfiha, true);
  assert.equal(sensacaoEsfiha.price, 15.0);
  assert.equal(
    sensacaoEsfiha.image,
    '/assets/aistudio/WhatsApp_Image_2026-12-01_at_14.56.02_7fd9f635.jpeg'
  );
});

test('multi-flavor calculation uses highest flavor price for both sizes', () => {
  const memsPizza = MENU_PRODUCTS.find((p) => p.id === 'pizza-doce-70')!;
  const bananaPizza = MENU_PRODUCTS.find((p) => p.id === 'pizza-doce-69')!;
  assert.equal(calculateMultiFlavorPizzaPrice([memsPizza, bananaPizza], 'pizza'), 85.5);
  assert.equal(calculateMultiFlavorPizzaPrice([memsPizza, bananaPizza], 'broto'), 50.0);
});
