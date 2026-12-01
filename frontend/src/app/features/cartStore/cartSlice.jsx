import { createSlice } from "@reduxjs/toolkit";

const CART_STORAGE_KEY = "menswear_cart_items";

const loadCartFromStorage = () => {
    if (typeof window === "undefined") return [];
    try {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const saveCartToStorage = (items) => {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
        // ignore storage errors
    }
};

const cartSlice = createSlice({
    name: "items",
    initialState: { 
        items: [],
        value: [] 
    },
    reducers: {
        initializeCart(state) {
            const stored = loadCartFromStorage();
            state.items = stored;
            state.value = stored;
        },
        addToCart(state, action) {
            const newItem = action.payload;
            const pid = newItem.productId || newItem._id;
            const existingIndex = state.items.findIndex(
                (item) => (item.productId || item._id) === pid &&
                          String(item.size || '') === String(newItem.size || '') &&
                          String(item.color || '') === String(newItem.color || '')
            );
            if (existingIndex > -1) {
                state.items[existingIndex].quantity = (state.items[existingIndex].quantity || 1) + (newItem.quantity || 1);
            } else {
                state.items.push({
                    ...newItem,
                    productId: pid,
                    quantity: newItem.quantity || 1
                });
            }
            state.value = state.items;
            saveCartToStorage(state.items);
        },
        updateQuantity(state, action) {
            const { productId, quantity } = action.payload;
            const index = state.items.findIndex(
                (item) => (item.productId || item._id) === productId
            );
            if (index > -1) {
                state.items[index].quantity = Math.min(10, Math.max(1, quantity));
            }
            state.value = state.items;
            saveCartToStorage(state.items);
        },
        handleDelete(state, action) {
            state.items = state.items.filter((item) => (item.productId || item._id) !== action.payload);
            state.value = state.items;
            saveCartToStorage(state.items);
        },
        clearCart(state) {
            state.items = [];
            state.value = [];
            saveCartToStorage([]);
        }
    }
});

export const { addToCart, updateQuantity, handleDelete, clearCart, initializeCart } = cartSlice.actions;
export default cartSlice.reducer;
