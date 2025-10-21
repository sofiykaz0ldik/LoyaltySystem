import type { Cart } from '../users/Cart';
import type { User } from '../users/user';
import { DiscountLoyalty } from '../discounts/loyalty';

const users: User[] = [
  { id: '1', name: 'Иван', loyalty: 'ordinary', totalSpent: 500 },
  { id: '2', name: 'Мария', loyalty: 'silver', totalSpent: 2500 },
  { id: '3', name: 'Петр', loyalty: 'gold', totalSpent: 8000 },
  { id: '4', name: 'Анна', loyalty: 'platinum', totalSpent: 20000 },];

export function getUserById(userId: string): User | undefined 
{
    return users.find(us => us.id === userId);
}

export function treatmentLoyaltyDiscountForUser(userId: string, cart: Cart): Cart {
    const user = getUserById(userId);
    if (!user) throw new Error(`Юзер ${userId} не найден`);
    const loyaltyDiscount  = new DiscountLoyalty();
    return loyaltyDiscount.treatment(user, cart);
}

