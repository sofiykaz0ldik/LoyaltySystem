"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscountLoyalty = void 0;
const loyaltyCart_1 = require("./loyaltyCart");
class DiscountLoyalty {
    name = 'DiscountLoyalty';
    treatment(user, cart) {
        const map = new Map([
            ['ordinary', new loyaltyCart_1.OrdinaryCard()],
            ['silver', new loyaltyCart_1.SilverCard()],
            ['gold', new loyaltyCart_1.GoldCard()],
            ['platinum', new loyaltyCart_1.PlatinumCard()],
        ]);
        const card = map.get(user.loyalty) ?? new loyaltyCart_1.OrdinaryCard();
        const discontPrecent = card.getDiscount();
        const discountAm = (cart.total * discontPrecent) / 100;
        const finalTotal = cart.total - discountAm;
        return { ...cart, discountAm, finalTotal };
    }
    ;
}
exports.DiscountLoyalty = DiscountLoyalty;
//# sourceMappingURL=loyalty.js.map