import type { DiscountStrategy } from '../discounts/discont';
import type { User } from '../users/user';
import type { Cart } from '../users/Cart';
export declare class DiscountLoyalty implements DiscountStrategy {
    name: string;
    treatment(user: User, cart: Cart): Cart;
}
//# sourceMappingURL=loyalty.d.ts.map