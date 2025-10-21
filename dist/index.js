"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = require("./use/service");
const userIds = ['1', '2', '3', '4', '5'];
userIds.forEach(userId => {
    const user = (0, service_1.getUserById)(userId);
    const cart = {
        items: [
            { id: 'p1', name: 'Клава', price: 1000 * (Math.floor(Math.random() * 5) + 1), quantity: 1 },
            { id: 'p2', name: 'Мышь', price: 500 * (Math.floor(Math.random() * 10) + 1), quantity: 2 },
        ],
        total: 0
    };
    cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const result = (0, service_1.treatmentLoyaltyDiscountForUser)(userId, cart);
    console.log(`Юзер: ${user?.name}`);
    console.log(`Уровень лояльности: ${user?.loyalty}`);
    console.log(`Корзина: ${cart.total} рублей`);
    console.log(`Скидка: ${result.discountAm} рублей`);
    console.log(`Итог к оплате: ${result.finalTotal} рублей`);
    console.log('____________');
});
//# sourceMappingURL=index.js.map