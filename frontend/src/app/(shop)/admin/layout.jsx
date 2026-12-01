"use client"
import AdminSideBar from '@/app/Component/admin-Component/AdminSideBar'
import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import ReduxProvider from '@/app/(shop)/(pages)/ReduxProvider'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { useGetMeQuery } from '@/app/features/baseAPi'
import { Loader2 } from 'lucide-react'

const toastOption = {
    style: {
        background: 'white',
        color: 'black',
        borderRadius: '20px',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    },
    success: { iconTheme: { primary: '#10b981', secondary: '#18181b' } },
    error: { iconTheme: { primary: '#ef4444', secondary: '#18181b' } },
}

// Guard component (must be inside ReduxProvider)
const AdminGuard = ({ children }) => {
    const router = useRouter()
    const { isLoading, isFetching } = useGetMeQuery()
    const user = useSelector((state) => state.auth.user)
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)
    const authLoading = useSelector((state) => state.auth.isLoading)

    const loading = isLoading || isFetching || (authLoading && !user)

    useEffect(() => {
        if (!loading && (!isAuthenticated || user?.role !== 'admin')) {
            router.replace('/')
        }
    }, [loading, isAuthenticated, user, router])

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-950">
                <Loader2 className="animate-spin size-10 text-white" />
            </div>
        )
    }

    if (!isAuthenticated || user?.role !== 'admin') {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-950">
                <Loader2 className="animate-spin size-10 text-white" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white">
            <AdminSideBar />
            <Toaster toastOptions={toastOption} />
            <main className="ml-60 min-h-screen">
                {children}
            </main>
        </div>
    )
}

const layout = ({ children }) => {
    return (
        <ReduxProvider>
            <AdminGuard>
                {children}
            </AdminGuard>
        </ReduxProvider>
    )
}

export default layout
