"use client"
import { ShoppingBag, Trash2Icon, X, MinusIcon, PlusIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import { useCart } from '@/context/cartContext'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { handleDelete, updateQuantity } from '@/app/features/cartStore/cartSlice'

const SidebarCart = () => {
    const { isOpen, closeCart } = useCart()
    const router = useRouter()
    const cartData = useSelector((state) => state.items?.items || [])
    const dispatch = useDispatch()

    const total = cartData.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 1)), 0)

    const checkout = () => {
        closeCart()
        router.push('/checkout/order')
    }

    const changeQty = (item, delta) => {
        const newQty = Math.min(10, Math.max(1, (item.quantity || 1) + delta))
        dispatch(updateQuantity({ productId: item.productId || item._id, quantity: newQty }))
    }

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-[998] backdrop-blur-sm"
                    onClick={closeCart}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'} 
                transform-gpu transition-all duration-300 ease-in-out 
                fixed top-0 right-0 h-full w-96 bg-white z-[999] 
                flex flex-col shadow-2xl`}
            >
                {/* Header */}
                <div className='flex items-center justify-between px-5 py-4 border-b border-gray-100'>
                    <div>
                        <h1 className='text-xl font-bricolage font-semibold text-gray-900'>Cart</h1>
                        <p className='text-xs text-gray-400 font-bricolage'>
                            {cartData.length} item{cartData.length !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <button
                        onClick={closeCart}
                        className='hover:bg-gray-100 rounded-full p-2 group/x cursor-pointer transition-colors'
                    >
                        <X className='group-hover/x:stroke-red-400 size-5 transition-colors' />
                    </button>
                </div>

                {/* Cart items */}
                <div className='flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200'>
                    {cartData.length === 0 ? (
                        <div className='flex flex-col items-center justify-center h-full gap-3 text-gray-400'>
                            <ShoppingBag className='size-14 stroke-gray-200' />
                            <p className='text-base font-bricolage font-medium'>Your cart is empty</p>
                            <p className='text-sm text-gray-300'>Add items to get started</p>
                        </div>
                    ) : (
                        <ul className='divide-y divide-gray-100'>
                            {cartData.map((item) => {
                                const pid = item.productId || item._id
                                const qty = item.quantity || 1
                                const lineTotal = (item.price || 0) * qty
                                return (
                                    <li key={pid} className='p-4 flex gap-3'>
                                        {/* Image */}
                                        <div className='w-20 h-24 relative overflow-hidden rounded-lg shrink-0 bg-gray-50'>
                                            {item.image && (
                                                <Image
                                                    src={item.image}
                                                    alt={item.title || 'Product'}
                                                    fill
                                                    className='object-cover object-center'
                                                />
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className='flex-1 min-w-0'>
                                            <h2 className='text-sm font-semibold font-bricolage text-gray-900 truncate'>
                                                {item.title}
                                            </h2>
                                            <p className='text-xs text-gray-400 mt-0.5'>
                                                {item.color || '—'} / {item.size || '—'}
                                            </p>
                                            <div className='mt-1'>
                                                <span className='text-sm font-semibold text-gray-900'>
                                                    ₹{(item.price || 0).toLocaleString('en-IN')}
                                                </span>
                                                {item.mrp && item.mrp > item.price && (
                                                    <span className='text-xs text-gray-400 line-through ml-2'>
                                                        ₹{item.mrp.toLocaleString('en-IN')}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Qty + Delete */}
                                            <div className='flex items-center justify-between mt-2'>
                                                <div className='flex items-center border border-gray-200 rounded-lg overflow-hidden text-sm select-none'>
                                                    <button
                                                        onClick={() => changeQty(item, -1)}
                                                        disabled={qty <= 1}
                                                        className='px-2 py-1 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer'
                                                    >
                                                        <MinusIcon size={12} />
                                                    </button>
                                                    <span className='w-7 text-center font-medium text-gray-800'>{qty}</span>
                                                    <button
                                                        onClick={() => changeQty(item, 1)}
                                                        disabled={qty >= 10}
                                                        className='px-2 py-1 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer'
                                                    >
                                                        <PlusIcon size={12} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => dispatch(handleDelete(pid))}
                                                    className='group/bin cursor-pointer p-1.5 rounded-md hover:bg-red-50 transition-colors'
                                                >
                                                    <Trash2Icon className='size-4 stroke-gray-400 group-hover/bin:stroke-red-500 transition-colors' />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Line total */}
                                        <div className='shrink-0 text-right'>
                                            <p className='text-sm font-bold text-gray-900'>
                                                ₹{lineTotal.toLocaleString('en-IN')}
                                            </p>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    )}
                </div>

                {/* Footer */}
                {cartData.length > 0 && (
                    <div className='border-t border-gray-100 px-5 py-4 bg-white'>
                        <div className='flex items-center justify-between mb-3'>
                            <span className='text-sm text-gray-500 font-bricolage'>Subtotal</span>
                            <span className='text-lg font-bold font-bricolage text-gray-900'>
                                ₹{total.toLocaleString('en-IN')}
                            </span>
                        </div>
                        <p className='text-xs text-gray-400 mb-3'>Shipping & taxes calculated at checkout</p>
                        <button
                            onClick={checkout}
                            className='w-full bg-black text-white py-3 rounded-xl font-bricolage font-medium text-sm hover:bg-gray-900 active:scale-[0.98] transform-gpu transition-all duration-200'
                        >
                            Checkout · ₹{total.toLocaleString('en-IN')}
                        </button>
                    </div>
                )}
            </aside>
        </>
    )
}

export default SidebarCart
