/*
Task 2: Cart total.

Write the types and a function, getCartSummary(items, coupon?),
that returns itemCount, subtotal, discount and total.

Prices are in paise, so ₹45.50 is 4550.
Items that are out of stock don't count.

A percent coupon takes a percentage off, rounded down to a whole paisa.
It may have a maximum discount.

A flat coupon takes a fixed amount off, but only from a minimum order.
The total never goes below 0.

Your types should refuse a flat coupon that has a maximum discount.

Expected totals for the items below:

No coupon: 10950, with an item count of 3
15 percent: 9308
50 percent, at most 2000 off: 8950
5000 off, minimum order 20000: 10950
15000 off, no minimum: 0

*/
const ITMS = [
    { id: 'milk', name: 'Milk', price: 3200, qty: 2, inStock: true },
    { id: 'bread', name: 'Bread', price: 4550, qty: 1, inStock: true },
    { id: 'mango', name: 'Mango', price: 12000, qty: 1, inStock: false },
];

// exp res: {itemCount: 3, subtotal: 8750, discount: 0, total: 10950} its default case 

type Item = {
    id: string;
    name: string;
    price: number;
    qty: number;
    inStock: boolean;
};

type PercentCoupon = {
    type: 'percent';
    value: number;
    maxDiscount?: number;
};

type FlatCoupon = {
    type: 'flat';
    value: number;
    minOrder?: number;
};

type Coupon = PercentCoupon | FlatCoupon;

const getCartSummary = (items: Item[], coupon?: Coupon): { itemCount: number; subtotal: number; discount: number; total: number } => {
    const inStockItems = items.filter(item => item.inStock);
    const itemCount = inStockItems.reduce((count, item) => count + item.qty, 0);
    const subtotal = inStockItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    let discount = 0;

    if (coupon) {
        if (coupon.type === 'percent') {
            discount = Math.floor(subtotal * (coupon.value / 100));
            if (coupon.maxDiscount !== undefined) {
                discount = Math.min(discount, coupon.maxDiscount);
            }
        } else if (coupon.type === 'flat') {
            if (coupon.minOrder === undefined || subtotal >= coupon.minOrder) {
                discount = coupon.value;
            }
        }
    }

    // last case 
    const total = Math.max(subtotal - discount, 0);

    return { itemCount, subtotal, discount, total };
};

console.log(getCartSummary(ITMS));
console.log(getCartSummary(ITMS, { type: 'percent', value: 15 }));
console.log(getCartSummary(ITMS, { type: 'percent', value: 50, maxDiscount: 2000 }));
console.log(getCartSummary(ITMS, { type: 'flat', value: 5000, minOrder: 20000 }));
console.log(getCartSummary(ITMS, { type: 'flat', value: 15000 }));                           