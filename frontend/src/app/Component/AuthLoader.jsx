"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { useGetMeQuery } from "@/app/features/baseAPi";
import { setCredentials, logOut, setAuthLoading } from "@/app/features/authStore/authServices";

const PUBLIC_AUTH_ROUTES = ["/sign-in", "/sign-up", "/login", "/forgot-password"];

export default function AuthLoader({ children }) {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const isAuthRoute = PUBLIC_AUTH_ROUTES.includes(pathname);

    const { data, error, isLoading, isFetching } = useGetMeQuery(undefined, {
        skip: isAuthRoute,
    });

    useEffect(() => {
        dispatch(setAuthLoading(isLoading || isFetching));
    }, [isLoading, isFetching, dispatch]);

    useEffect(() => {
        if (data) {
            const user = data?.user || data?.data || data;
            dispatch(setCredentials({ user }));
        } else if (error) {
            dispatch(logOut());
        }
    }, [data, error, dispatch]);

    return children;
}
