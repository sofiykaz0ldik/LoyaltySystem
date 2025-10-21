"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatinumCard = exports.GoldCard = exports.SilverCard = exports.OrdinaryCard = void 0;
class OrdinaryCard {
    getDiscount() { return 0; }
}
exports.OrdinaryCard = OrdinaryCard;
class SilverCard {
    getDiscount() { return 5; }
}
exports.SilverCard = SilverCard;
class GoldCard {
    getDiscount() { return 10; }
}
exports.GoldCard = GoldCard;
class PlatinumCard {
    getDiscount() { return 15; }
}
exports.PlatinumCard = PlatinumCard;
//# sourceMappingURL=loyaltyCart.js.map