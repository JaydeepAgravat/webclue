/*
Task 6: Build a product list.
Build one screen with the products below.
Each row shows the name, the price in rupees, and minus and plus buttons
with the quantity between them.
The quantity can't go below 0 or above the stock.
A product with no stock shows "Out of stock" and no buttons.
The total stays visible at the bottom while the list scrolls.
*/

import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Product = {
  id: string;
  name: string;
  price: number; // in paise
  stock: number;
};

const PRODUCTS: Product[] = [
  { id: '1', name: 'Milk', price: 3200, stock: 5 },
  { id: '2', name: 'Bread', price: 4550, stock: 2 },
  { id: '3', name: 'Mango', price: 12000, stock: 0 },
];

function formatRupees(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

type ButtonProps = {
  symbol: string;
  label: string;
  disabled: boolean;
  onPress: () => void;
};

function QuantityButton({ symbol, label, disabled, onPress }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.buttonDisabled]}
    >
      <Text style={styles.buttonText}>{symbol}</Text>
    </Pressable>
  );
}

type RowProps = {
  product: Product;
  quantity: number;
  onChange: (product: Product, change: number) => void;
};

function ProductRow({ product, quantity, onChange }: RowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatRupees(product.price)}</Text>
      </View>

      {product.stock === 0 ? (
        <Text style={styles.outOfStock}>Out of stock</Text>
      ) : (
        <View style={styles.controls}>
          <QuantityButton
            symbol="−"
            label={`Remove one ${product.name}`}
            disabled={quantity === 0}
            onPress={() => onChange(product, -1)}
          />
          <Text style={styles.quantity}>{quantity}</Text>
          <QuantityButton
            symbol="+"
            label={`Add one ${product.name}`}
            disabled={quantity >= product.stock}
            onPress={() => onChange(product, 1)}
          />
        </View>
      )}
    </View>
  );
}

function ProductScreen() {
  // Product id -> quantity, for example { '1': 2 }
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  function changeQuantity(product: Product, change: number) {
    setQuantities(prev => {
      const wanted = (prev[product.id] ?? 0) + change;
      const allowed = Math.max(0, Math.min(product.stock, wanted));
      return { ...prev, [product.id]: allowed };
    });
  }

  const total = PRODUCTS.reduce(
    (sum, product) => sum + product.price * (quantities[product.id] ?? 0),
    0,
  );

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        style={styles.list}
        data={PRODUCTS}
        extraData={quantities}
        keyExtractor={product => product.id}
        renderItem={({ item }) => (
          <ProductRow
            product={item}
            quantity={quantities[item.id] ?? 0}
            onChange={changeQuantity}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalText}>{formatRupees(total)}</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ProductScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  list: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  info: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600', color: '#111' },
  price: { marginTop: 4, fontSize: 15, color: '#555' },
  outOfStock: { fontSize: 15, color: '#b00020' },
  controls: { flexDirection: 'row', alignItems: 'center' },
  button: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a7f37',
  },
  buttonDisabled: { backgroundColor: '#bbb' },
  buttonText: { fontSize: 22, color: '#fff' },
  quantity: { minWidth: 44, textAlign: 'center', fontSize: 17, color: '#111' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  totalText: { fontSize: 20, fontWeight: '700', color: '#111' },
});
