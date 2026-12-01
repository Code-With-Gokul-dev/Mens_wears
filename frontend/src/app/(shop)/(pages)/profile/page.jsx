"use client"
import Notify from '@/app/Component/alert';
import { logOut } from '@/app/features/authStore/authServices';
import { useLogoutMutation, baseApi } from '@/app/features/baseAPi'
import { MoveLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';

const Page = () => {
    const [logout, { isLoading, error }] = useLogoutMutation();
    const navigate = useRouter();
    const dispatch = useDispatch();
    const userData = useSelector((state) => state?.auth?.user);


    const handleLogout = async () => {
        try {
            const logoutUser = await logout().unwrap();
            if (logoutUser) {
                dispatch(logOut());
                dispatch(baseApi.util.resetApiState());
                navigate.replace("/");
                Notify("Logged out successfully", "success");
            }
        } catch (err) {
            dispatch(logOut());
            dispatch(baseApi.util.resetApiState());
            navigate.replace("/");
            Notify("Logged out", "success");
        }
    };

    // Format address field
    const addressField = [
        userData?.address?.streetAddress,
        userData?.address?.area,
        userData?.address?.state,
        userData?.address?.pincode,
    ];

    const formatedAddress = addressField.filter(Boolean).join(", ");

    return (
        <section className='min-h-[calc(100vh-5rem)] p-10'>
            {/* Back button */}
            <div className='flex w-fit h-fit'>
                <Link href={"/"} className='text-white px-3'>
                    <MoveLeft className='hover:-translate-x-2 transition-all duration-200 ease-in-out' />
                </Link>
            </div>

            <div className='text-white max-w-5xl mx-auto h-150 w-full'>
                {/* Name */}
                <div className='text-lg font-caveat font-medium space-y-2'>
                    <label className='block'>Username: <span>{userData?.profile?.firstName || userData?.username || "N/A"} <span>{userData?.profile?.lastName || ""}</span></span></label>
                    <div>Email: <span>{userData?.email || "N/A"}</span></div>
                    <div>Role: <span className='capitalize font-bold text-pink-400'>{userData?.role || "user"}</span></div>
                </div>

                <div className='flex gap-2 items-center mt-4'>
                    <h1>Address:</h1> 
                    <address className='font-caveat not-italic bg-white text-black px-3 py-1 rounded-full'>
                        {formatedAddress || "No address provided yet"}
                    </address>
                </div>

                <div className='mt-8'>
                    <button 
                        type="button"
                        onClick={handleLogout} 
                        disabled={isLoading}
                        className='bg-red-500 hover:bg-red-600 text-white font-bricolage px-6 py-2 rounded-xl cursor-pointer transition-colors disabled:opacity-50'
                    >
                        {isLoading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Page