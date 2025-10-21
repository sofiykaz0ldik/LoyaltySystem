"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = getUserById;
exports.treatmentLoyaltyDiscountForUser = treatmentLoyaltyDiscountForUser;
const loyalty_1 = require("../discounts/loyalty");
const users = [
    { id: '1', name: 'Иван', loyalty: 'ordinary', totalSpent: 500 },
    { id: '2', name: 'Мария', loyalty: 'silver', totalSpent: 2500 },
    { id: '3', name: 'Петр', loyalty: 'gold', totalSpent: 8000 },
    { id: '4', name: 'Анна', loyalty: 'platinum', totalSpent: 20000 },
];
function getUserById(userId) {
    return users.find(us => us.id === userId);
}
function treatmentLoyaltyDiscountForUser(userId, cart) {
    const user = getUserById(userId);
    if (!user)
        throw new Error(`Юзер ${userId} не найден`);
    const loyaltyDiscount = new loyalty_1.DiscountLoyalty();
    return loyaltyDiscount.treatment(user, cart);
}
//# sourceMappingURL=service.js.map