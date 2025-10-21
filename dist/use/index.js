"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const service_js_1 = require("./service.js");
const myCart = {
    items: [
        { id: '1', name: 'Book', price: 100, quantity: 2 },
        { id: '2', name: 'Pen', price: 50, quantity: 1 },
    ],
    total: 250,
};
const result = (0, service_js_1.applyLoyaltyDiscountForUser)('u1', myCart);
console.log('--- Корзина после скидки ---');
console.log('Товары:', result.items);
console.log('Итоговая сумма:', result.total);
//# sourceMappingURL=index.js.map