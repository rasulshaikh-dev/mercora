import { createContext, useContext, useEffect, useReducer } from 'react';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/storage.js';

const CartContext = createContext(null);

function loadInitialCart() {
  const stored = getStorageItem(STORAGE_KEYS.CART, []);
  if (!Array.isArray(stored)) {
    return [];
  }
  return stored.filter(
    (item) => item && item.id !== undefined && Number(item.quantity) > 0
  );
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity = 1 } = action.payload;
      if (!product || product.id === undefined) {
        return state;
      }
      const addQty = Math.max(1, Number(quantity) || 1);
      const maxStock = Number(product.stock) > 0 ? Number(product.stock) : 99;
      const existing = state.find((item) => String(item.id) === String(product.id));

      if (existing) {
        return state.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: Math.min(maxStock, item.quantity + addQty) }
            : item
        );
      }

      return [
        ...state,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price) || 0,
          discountPercentage: Number(product.discountPercentage) || 0,
          thumbnail: product.thumbnail || product.images?.[0] || '',
          brand: product.brand || '',
          category: product.category || '',
          stock: maxStock,
          quantity: Math.min(maxStock, addQty),
        },
      ];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => String(item.id) !== String(action.payload.id));

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;
      const parsed = Math.floor(Number(quantity));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return state.filter((item) => String(item.id) !== String(id));
      }
      return state.map((item) => {
        if (String(item.id) !== String(id)) {
          return item;
        }
        const maxStock = Number(item.stock) > 0 ? Number(item.stock) : 99;
        return { ...item, quantity: Math.min(maxStock, parsed) };
      });
    }

    case 'INCREMENT_ITEM':
      return state.map((item) => {
        if (String(item.id) !== String(action.payload.id)) {
          return item;
        }
        const maxStock = Number(item.stock) > 0 ? Number(item.stock) : 99;
        return { ...item, quantity: Math.min(maxStock, item.quantity + 1) };
      });

    case 'DECREMENT_ITEM':
      return state
        .map((item) =>
          String(item.id) === String(action.payload.id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.CART, items);
  }, [items]);

  function addItem(product, quantity = 1) {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
  }

  function removeItem(id) {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  }

  function updateQuantity(id, quantity) {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  }

  function incrementItem(id) {
    dispatch({ type: 'INCREMENT_ITEM', payload: { id } });
  }

  function decrementItem(id) {
    dispatch({ type: 'DECREMENT_ITEM', payload: { id } });
  }

  function clearCart() {
    dispatch({ type: 'CLEAR_CART' });
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        shipping,
        total,
        addItem,
        removeItem,
        updateQuantity,
        incrementItem,
        decrementItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
