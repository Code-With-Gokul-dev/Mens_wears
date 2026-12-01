"use client"
import store from "@/app/features/store"
import { CartProvider } from "@/context/cartContext"
import { Provider, useDispatch } from "react-redux"
import AuthLoader from "@/app/Component/AuthLoader"
import { useEffect } from "react"
import { initializeCart } from "@/app/features/cartStore/cartSlice"

const CartInitializer = ({ children }) => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(initializeCart());
    }, [dispatch]);
    return children;
};

const ReduxProvider = ({ children }) => {
    return (
        <Provider store={store} >
            <CartProvider >
                <CartInitializer>
                    <AuthLoader>
                        {children}
                    </AuthLoader>
                </CartInitializer>
            </CartProvider>
        </Provider>
    )
}

export default ReduxProvider