import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { findProduct, type ProductRecord } from '../data/products';
import {
  calculateShipping,
  calculateTax,
  createOrderNumber,
} from '../lib/storefront';

const CART_STORAGE_KEY = 'honeyton-cart';
const CHECKOUT_STORAGE_KEY = 'honeyton-checkout';
const PAYMENT_STORAGE_KEY = 'honeyton-payment-method';
const ORDER_STORAGE_KEY = 'honeyton-latest-order';
const LEGACY_ORDER_HISTORY_STORAGE_KEY = 'honeyton-order-history';
const ACCOUNT_ORDER_HISTORY_STORAGE_KEY = 'honeyton-account-order-history';
const GUEST_ORDER_HISTORY_STORAGE_KEY = 'honeyton-guest-order-history';

export interface CartEntry {
  collectionId: string;
  productId: string;
  quantity: number;
}

export interface CheckoutDetails {
  fullName: string;
  whatsappNumber: string;
  callNumber: string;
  city: string;
  areaName: string;
  otherDetails: string;
}

export type PaymentMethod = 'apple-pay' | 'google-pay' | 'cash-on-delivery';
export type CheckoutMode = 'guest' | 'account';

export interface CartItem extends ProductRecord {
  quantity: number;
  lineTotal: number;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  estimatedDelivery: string;
  status: 'Processing' | 'Delivered';
  checkoutMode: CheckoutMode;
  items: CartItem[];
  customer: CheckoutDetails;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

interface ShopContextValue {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  checkoutDetails: CheckoutDetails;
  paymentMethod: PaymentMethod;
  latestOrder: OrderRecord | null;
  orderHistory: OrderRecord[];
  guestOrderHistory: OrderRecord[];
  addToCart: (collectionId: string, productId: string, quantity?: number) => void;
  updateQuantity: (collectionId: string, productId: string, quantity: number) => void;
  removeFromCart: (collectionId: string, productId: string) => void;
  clearCart: () => void;
  updateCheckoutDetails: (details: CheckoutDetails) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  placeOrder: (checkoutMode: CheckoutMode) => OrderRecord | null;
}

const initialCheckoutDetails: CheckoutDetails = {
  fullName: '',
  whatsappNumber: '',
  callNumber: '',
  city: '',
  areaName: '',
  otherDetails: '',
};

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

function readStoredValue<T>(storageKey: string, fallback: T) {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const rawValue = window.localStorage.getItem(storageKey);

    if (!rawValue) {
      return fallback;
    }

    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

function buildCartItems(entries: CartEntry[]) {
  return entries
    .map((entry) => {
      const product = findProduct(entry.collectionId, entry.productId);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: entry.quantity,
        lineTotal: Number((product.unitPrice * entry.quantity).toFixed(2)),
      };
    })
    .filter((item): item is CartItem => item !== null);
}

function hasCompleteCheckoutDetails(details: CheckoutDetails) {
  return Boolean(
    details.fullName.trim() &&
      details.whatsappNumber.trim() &&
      details.city.trim() &&
      details.areaName.trim() &&
      details.otherDetails.trim(),
  );
}

function readStoredOrderHistory(checkoutMode: CheckoutMode) {
  const storageKey =
    checkoutMode === 'account'
      ? ACCOUNT_ORDER_HISTORY_STORAGE_KEY
      : GUEST_ORDER_HISTORY_STORAGE_KEY;
  const storedOrders = readStoredValue<OrderRecord[] | null>(storageKey, null);

  if (storedOrders) {
    return storedOrders;
  }

  const legacyOrders = readStoredValue<OrderRecord[]>(
    LEGACY_ORDER_HISTORY_STORAGE_KEY,
    [],
  );

  return legacyOrders.filter((order) => order.checkoutMode === checkoutMode);
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cartEntries, setCartEntries] = useState<CartEntry[]>(() =>
    readStoredValue<CartEntry[]>(CART_STORAGE_KEY, []),
  );
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails>(() =>
    readStoredValue<CheckoutDetails>(CHECKOUT_STORAGE_KEY, initialCheckoutDetails),
  );
  const [paymentMethod, setPaymentMethodState] = useState<PaymentMethod>(() =>
    readStoredValue<PaymentMethod>(PAYMENT_STORAGE_KEY, 'apple-pay'),
  );
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(() =>
    readStoredValue<OrderRecord | null>(ORDER_STORAGE_KEY, null),
  );
  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() =>
    readStoredOrderHistory('account'),
  );
  const [guestOrderHistory, setGuestOrderHistory] = useState<OrderRecord[]>(() =>
    readStoredOrderHistory('guest'),
  );

  const cartItems = buildCartItems(cartEntries);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const subtotal = Number(
    cartItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
  );
  const shipping = calculateShipping(subtotal);
  const tax = calculateTax(subtotal);
  const total = Number((subtotal + shipping + tax).toFixed(2));

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartEntries));
  }, [cartEntries]);

  useEffect(() => {
    window.localStorage.setItem(
      CHECKOUT_STORAGE_KEY,
      JSON.stringify(checkoutDetails),
    );
  }, [checkoutDetails]);

  useEffect(() => {
    window.localStorage.setItem(PAYMENT_STORAGE_KEY, JSON.stringify(paymentMethod));
  }, [paymentMethod]);

  useEffect(() => {
    window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(latestOrder));
  }, [latestOrder]);

  useEffect(() => {
    window.localStorage.setItem(
      ACCOUNT_ORDER_HISTORY_STORAGE_KEY,
      JSON.stringify(orderHistory),
    );
  }, [orderHistory]);

  useEffect(() => {
    window.localStorage.setItem(
      GUEST_ORDER_HISTORY_STORAGE_KEY,
      JSON.stringify(guestOrderHistory),
    );
  }, [guestOrderHistory]);

  useEffect(() => {
    window.localStorage.removeItem(LEGACY_ORDER_HISTORY_STORAGE_KEY);
  }, []);

  const addToCart = (collectionId: string, productId: string, quantity = 1) => {
    const normalizedQuantity = Math.max(1, quantity);

    setCartEntries((currentEntries) => {
      const existingItem = currentEntries.find(
        (entry) =>
          entry.collectionId === collectionId && entry.productId === productId,
      );

      if (!existingItem) {
        return [
          ...currentEntries,
          { collectionId, productId, quantity: normalizedQuantity },
        ];
      }

      return currentEntries.map((entry) =>
        entry.collectionId === collectionId && entry.productId === productId
          ? { ...entry, quantity: entry.quantity + normalizedQuantity }
          : entry,
      );
    });
  };

  const updateQuantity = (
    collectionId: string,
    productId: string,
    quantity: number,
  ) => {
    if (quantity <= 0) {
      setCartEntries((currentEntries) =>
        currentEntries.filter(
          (entry) =>
            !(
              entry.collectionId === collectionId &&
              entry.productId === productId
            ),
        ),
      );
      return;
    }

    setCartEntries((currentEntries) =>
      currentEntries.map((entry) =>
        entry.collectionId === collectionId && entry.productId === productId
          ? { ...entry, quantity }
          : entry,
      ),
    );
  };

  const removeFromCart = (collectionId: string, productId: string) => {
    setCartEntries((currentEntries) =>
      currentEntries.filter(
        (entry) =>
          !(
            entry.collectionId === collectionId && entry.productId === productId
          ),
      ),
    );
  };

  const clearCart = () => {
    setCartEntries([]);
  };

  const updateCheckoutDetails = (details: CheckoutDetails) => {
    setCheckoutDetails(details);
  };

  const setPaymentMethod = (method: PaymentMethod) => {
    setPaymentMethodState(method);
  };

  const placeOrder = (checkoutMode: CheckoutMode) => {
    if (!cartItems.length || !hasCompleteCheckoutDetails(checkoutDetails)) {
      return null;
    }

    const placedAt = new Date();
    const estimatedDelivery = new Date(
      placedAt.getTime() + 2 * 24 * 60 * 60 * 1000,
    );

    const order: OrderRecord = {
      orderNumber: createOrderNumber(),
      placedAt: placedAt.toISOString(),
      estimatedDelivery: estimatedDelivery.toISOString(),
      status: 'Processing',
      checkoutMode,
      items: cartItems,
      customer: checkoutDetails,
      paymentMethod,
      subtotal,
      shipping,
      tax,
      total,
    };

    setLatestOrder(order);
    if (checkoutMode === 'guest') {
      setGuestOrderHistory((currentOrders) => [order, ...currentOrders]);
    } else {
      setOrderHistory((currentOrders) => [order, ...currentOrders]);
    }
    setCartEntries([]);
    setCheckoutDetails(initialCheckoutDetails);
    setPaymentMethodState('apple-pay');

    return order;
  };

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        shipping,
        tax,
        total,
        checkoutDetails,
        paymentMethod,
        latestOrder,
        orderHistory,
        guestOrderHistory,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        updateCheckoutDetails,
        setPaymentMethod,
        placeOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error('useShop must be used inside ShopProvider.');
  }

  return context;
}
