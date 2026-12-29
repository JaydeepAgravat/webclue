// AHM | Jaydeep Agravat | React Native Developer | 1st Rouns

// Harshit Padalia
// 3:31 PM

/*
Task 1: Fix a search screen.
Replace App.tsx with this file and run it. Testers sent four reports:
Typing "mil" quickly shows Milk, Mango and Mint. It should show only
Milk.
2. Type "f" and wait. The spinner never goes away.
// error handling
3. Tapping a product should turn its star on at once. Nothing happens until
the next letter is typed. // mutate error
4. The server team sees one request for every letter and wants fewer. 
// debounce

Find the cause of each one and fix it. Explain your thinking as you go.
You can change anything except searchApi.
*/

import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
type Product = { id: string; name: string };
const PRODUCTS: Product[] = [
  { id: '1', name: 'Milk' },
  { id: '2', name: 'Mango' },
  { id: '3', name: 'Mint' },
  { id: '4', name: 'Bread' },
];

// Pretend server. Please leave it as it is.
function searchApi(query: string): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const text = query.toLowerCase();
      if (text.startsWith('f')) return reject(new Error('Server error'));
      resolve(PRODUCTS.filter(p => p.name.toLowerCase().includes(text)));
    }, Math.max(200, 1600 - query.length * 400));
  });
}

const debounce = (func: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    const debouncedSearch = debounce(async () => {
      try {
        setLoading(true);
        const items = await searchApi(query);
        setResults(items);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    }, 100);
    debouncedSearch();
  }, [query]);

  function toggleSaved(id: string) {
    if (saved.includes(id)) {
      setSaved(saved.filter(x => x !== id));
    } else {
      setSaved([...saved, id]);
    }
  }
  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 64 }}>
      <TextInput
        placeholder="Search products"
        value={query}
        onChangeText={setQuery}
      />
      {loading && <ActivityIndicator testID="spinner" />}
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={results}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => toggleSaved(item.id)}
            style={{ padding: 12 }}
          >
            <Text>
              {item.name} {saved.includes(item.id) ? '★' : '☆'}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
