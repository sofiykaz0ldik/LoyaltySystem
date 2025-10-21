export type Loyalty = 'ordinary' | 'silver' | 'gold' | 'platinum';
export interface User {
    id: string;
    name: string;
    loyalty: Loyalty;
    totalSpent: number;
}
//# sourceMappingURL=user.d.ts.map