"use client"
import InputComponent from '@/app/Component/InputComponent'
import { PaymentInputBox } from '@/app/Component/paymentComponent/PaymentInputBox'
import Image from 'next/image'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '@/app/features/cartStore/cartSlice'
import { useRouter } from 'next/navigation'
import Notify from '@/app/Component/alert'

const Page = () => {
    const dispatch = useDispatch();
    const router = useRouter();

    // get cart items using store 
    const orderItem = useSelector((state) => state.items?.items || state.items?.value || []);
    const user = useSelector((state) => state.auth?.user);
    const userAddress = user?.address;

    const subtotal = orderItem.reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
    const total = subtotal;

    // form datas
    const {
        register,
        handleSubmit,
        formState: { errors, isValid }
    } = useForm({
        mode: "onChange"
    });

    const onSubmit = (data) => {
        if (orderItem.length === 0) {
            Notify("Your cart is empty!", "error");
            return;
        }
        Notify("Order placed successfully!", "success");
        dispatch(clearCart());
        router.push("/");
    };

    return (
        <section className='bg-black min-h-screen text-white'>
            {/* Split layout into 2 columns */}
            <div className='grid grid-cols-1 lg:grid-cols-2 mx-auto p-8 gap-8'>

                {/* Column 1: Client Details Form */}
                <div className='justify-items-center'>
                    <form onSubmit={handleSubmit(onSubmit)} className='gap-4 flex flex-col w-full max-w-md'>

                        {/* User Info Header */}
                        <div>
                            <h1 className='flex items-center gap-3 text-white'>
                                <span className='w-8 h-8 font-semibold font-caveat bg-white text-black rounded-full flex justify-center items-center'>
                                    {(user?.username?.[0] || user?.email?.[0] || 'G').toUpperCase()}
                                </span>
                                {user?.email || "guest@menswear.com"}
                            </h1>
                        </div>

                        {/* First Name & Last Name Wrapper */}
                        <div className='flex items-center justify-between gap-4'>
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={'firstName'} 
                                placeholder="First Name"
                                registerOptions={{ required: "First name is required" }}
                            />
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={"lastName"} 
                                placeholder="Last Name"
                                registerOptions={{ required: "Last name is required" }}
                            />
                        </div>

                        {/* Address Input */}
                        <div>
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={"address"} 
                                placeholder="Street Address"
                                registerOptions={{ required: "Address is required" }}
                            />
                        </div>
                        {/* City , state & postal code  */}
                        <div className='flex gap-5'>
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={"city"} 
                                placeholder="City"
                                registerOptions={{ required: "City is required" }}
                            />
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={"state"} 
                                placeholder="State"
                                registerOptions={{ required: "State is required" }}
                            />
                            <InputComponent 
                                style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                                register={register} 
                                errors={errors} 
                                inputName={"postalCode"} 
                                placeholder="Postal Code"
                                registerOptions={{ required: "Postal code is required" }}
                            />
                        </div>
                        <InputComponent 
                            style={'p-2 w-full outline-none border-b-2 border-gray-600 bg-transparent text-white'} 
                            register={register} 
                            errors={errors} 
                            inputName={"phoneNumber"} 
                            placeholder="Phone Number"
                            registerOptions={{ required: "Phone number is required" }}
                        />

                        {/* Address already have */}
                        {userAddress && userAddress !== "undefined" ? (
                            <label className='flex items-center text-white gap-2 text-sm'>
                                <input type='radio' name='saved_address' defaultChecked />
                                {userAddress?.streetAddress} {userAddress?.area}, {userAddress?.city}, {userAddress?.state}, {userAddress?.pincode}
                            </label>
                        ) : null}

                        {/* Payment method */}
                        <PaymentInputBox register={register} errors={errors} />

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={!isValid || orderItem.length === 0}
                            className='mt-4 bg-white hover:bg-gray-200 text-black font-semibold font-bricolage py-2 px-4 rounded-md disabled:bg-gray-500 disabled:text-gray-300 disabled:cursor-not-allowed transition-all cursor-pointer'
                        >
                            Pay ₹{total}
                        </button>
                    </form>
                </div>

                {/* Column 2: Items Preview */}
                <div className='border-l border-gray-800 p-6'>
                    <div className='text-gray-950 overflow-y-scroll overflow-x-hidden scrollbar-thumb-black h-100 bg-white w-full rounded-t-2xl'>
                        <ul>
                            {
                                orderItem.length > 0 ? (orderItem.map((h, idx) => (
                                    <li key={h.productId || idx} className='flex items-center cursor-pointer hover:bg-gray-100 justify-between gap-2 border-b border-gray-200 w-full p-4'>
                                        <div className='leading-5 flex items-center gap-5'>
                                            <div className='w-20 h-20 rounded-md relative overflow-hidden bg-gray-100'>
                                                {h.image ? (
                                                    <Image src={h.image} alt='img' fill sizes='(max-width: 768px) 100vw, 33vw' className='object-cover' />
                                                ) : (
                                                    <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>No img</div>
                                                )}
                                            </div>
                                            <div>
                                                <p className='text-lg font-bricolage font-semibold'>{h.title}</p>
                                                <span className='text-sm font-caveat text-gray-500'>
                                                    {h.color || "Color"} / {h.size || "Size"} (Qty: {h.quantity || 1})
                                                </span>
                                            </div>
                                        </div>
                                        <p className='text-lg font-semibold font-bricolage'>₹{(Number(h.price) || 0) * (Number(h.quantity) || 1)}</p>
                                    </li>
                                ))) : (
                                    <p className='text-lg font-semibold flex items-center justify-center font-bricolage text-center p-10'>No items in cart</p>
                                )
                            }
                        </ul>
                    </div>
                    <div className='p-10 sticky top-10 flex bg-gray-900 rounded-b-xl w-full'>
                        <ul className='w-full text-lg font-semibold font-bricolage'>
                            <li className='flex gap-5 justify-between'>
                                <p>Subtotal - <span>{orderItem.length} items</span></p> 
                                <p>₹{subtotal}</p>
                            </li>
                            <li className='flex gap-5 justify-between'>
                                <p>Shipping fee</p> 
                                <p className='text-emerald-400'>Free</p>
                            </li>
                            <li className='flex gap-5 justify-between border-t border-gray-700 pt-3 mt-2'>
                                <p>Total</p> 
                                <span className='text-xl text-pink-400'>₹{total}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Page;
