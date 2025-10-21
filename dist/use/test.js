"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const service_js_1 = require("./service.js");
const myCart = {
    items: [
        { id: 'p1', name: 'Book', price: 100, quantity: 2 },
        { id: 'p2', name: 'Pen', price: 50, quantity: 1 },
    ],
    total: 250,
    couponCode: '20', // фиксированная сумма купона
};
const result = (0, service_js_1.applyDiscountsForUser)('u1', myCart);
console.log('Итоговая сумма:', result.total);
//# sourceMappingURL=test.js.map