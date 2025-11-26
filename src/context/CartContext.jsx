import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'orbit-specs-cart';

const CartContext = createContext();

const initialState = {
  items: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': {
      return { items: action.payload ?? [] };
    }
    case 'ADD_ITEM': {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.product.id === product.id);
      const items = existing
        ? state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...state.items, { product, quantity }];
      return { items };
    }
    case 'UPDATE_QTY': {
      const { productId, quantity } = action.payload;
      const items = state.items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
        )
        .filter((item) => item.quantity > 0);
      return { items };
    }
    case 'REMOVE_ITEM': {
      const items = state.items.filter((item) => item.product.id !== action.payload);
      return { items };
    }
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      dispatch({ type: 'HYDRATE', payload: JSON.parse(cached) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const value = useMemo(() => {
    const cartCount = state.items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = state.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );

    const addToCart = (product, quantity = 1) =>
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });

    const updateQuantity = (productId, quantity) =>
      dispatch({ type: 'UPDATE_QTY', payload: { productId, quantity } });

    const removeFromCart = (productId) => dispatch({ type: 'REMOVE_ITEM', payload: productId });

    const clearCart = () => dispatch({ type: 'CLEAR' });

    return {
      items: state.items,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

