import type { DiscountStrategy } from '../discounts/discont';
import type { User } from '../users/user';
import type { Cart, CartItem } from '../users/Cart';
import {
    OrdinaryCard,
    SilverCard,
    GoldCard,
    PlatinumCard,
    type LoyaltyCart
} from './loyaltyCart'

export class DiscountLoyalty implements DiscountStrategy {
    name = 'DiscountLoyalty';

    treatment(user: User, cart: Cart): Cart {
        const map = new Map<string, LoyaltyCart>([
            ['ordinary', new OrdinaryCard()],
            ['silver', new SilverCard()],
            ['gold', new GoldCard()],
            ['platinum', new PlatinumCard()],
        ]);

        const card = map.get(user.loyalty) ?? new OrdinaryCard();
        const discontPrecent = card.getDiscount();
        const discountAm = (cart.total * discontPrecent) / 100;
        const finalTotal = cart.total - discountAm;
        return { ...cart, discountAm, finalTotal };
    };
}
