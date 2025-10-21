import { getUserById, treatmentLoyaltyDiscountForUser } from './use/service';
import type { Cart } from './users/Cart';

const userIds = ['1', '2', '3', '4', '5'];

userIds.forEach(userId => {
  const user = getUserById(userId);

  const cart: Cart = {
    items: [
      { id: 'p1', name: 'Клава', price: 1000 * (Math.floor(Math.random() * 5) + 1), quantity: 1 },
      { id: 'p2', name: 'Мышь', price: 500 * (Math.floor(Math.random() * 10) + 1), quantity: 2 },
    ],
    total: 0
  };

  cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const result = treatmentLoyaltyDiscountForUser(userId, cart);

  console.log(`Юзер: ${user?.name}`);
  console.log(`Уровень лояльности: ${user?.loyalty}`);
  console.log(`Корзина: ${cart.total} рублей`);
  console.log(`Скидка: ${result.discountAm} рублей`);
  console.log(`Итог к оплате: ${result.finalTotal} рублей`);
  console.log('____________')
})


