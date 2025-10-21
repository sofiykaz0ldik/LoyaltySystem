import type { User } from '../users/user';
import type { Cart } from '../users/Cart';
export interface DiscountStrategy {
    name: string;
    treatment(user: User, cart: Cart): Cart;
}
//# sourceMappingURL=discont.d.ts.map