export interface LoyaltyCart {
  getDiscount(): number;
}

export class OrdinaryCard implements LoyaltyCart {
  getDiscount() { return 0; }
}

export class SilverCard implements LoyaltyCart {
  getDiscount() { return 5; }
}

export class GoldCard implements LoyaltyCart {
  getDiscount() { return 10; }
}

export class PlatinumCard implements LoyaltyCart {
  getDiscount() { return 15; }
}