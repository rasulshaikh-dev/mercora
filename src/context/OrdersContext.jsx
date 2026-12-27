import { createContext, useContext, useEffect, useState } from 'react';
import { generateOrderNumber } from '../utils/formatPrice.js';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/storage.js';

const OrdersContext = createContext(null);

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const stored = getStorageItem(STORAGE_KEYS.ORDERS, []);
    return Array.isArray(stored) ? stored : [];
  });

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  function placeOrder({ customer, items, subtotal, total, paymentMethod }) {
    const orderNumber = generateOrderNumber();
    const newOrder = {
      orderNumber,
      date: new Date().toISOString(),
      status: 'Confirmed',
      paymentMethod:
        paymentMethod === 'card' ? 'Card Payment (No Charge Processed)' : 'Cash on Delivery',
      customer: {
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        state: customer.state.trim(),
        pincode: customer.pincode.trim(),
      },
      items: items.map((item) => ({
        id: item.id,
        title: item.title,
        thumbnail: item.thumbnail || '',
        brand: item.brand || '',
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
      })),
      subtotal: Number(subtotal) || 0,
      total: Number(total) || 0,
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }

  function getOrderByNumber(orderNumber) {
    return (
      orders.find(
        (order) =>
          String(order.orderNumber).toLowerCase() === String(orderNumber).toLowerCase()
      ) ?? null
    );
  }

  return (
    <OrdersContext.Provider value={{ orders, placeOrder, getOrderByNumber }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}
