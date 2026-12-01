'use client'
import ProductCarousel from '@/app/Component/Card-component/ProductCarousel'
import QuantityCounter from '@/app/Component/QuantityCounter'
import { BoxIcon, User2Icon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { CiDeliveryTruck } from 'react-icons/ci'
import { motion } from "framer-motion"
import { useParams, useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/features/cartStore/cartSlice'
import { useCart } from '@/context/cartContext'
import Notify from '@/app/Component/alert'

const Page = () => {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const { openCart } = useCart();

    const slug = params?.slug;

    const [selectedColor, setSelectedColor] = useState('')
    const [selectedSize, setSelectedSize] = useState('')
    const [selectedQuantity, setSelectedQuantity] = useState(1)
    const [productData, setProductData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const getProduct = async () => {
            try {
                setIsLoading(true);
                let endpoint = slug ? `/api/product/${slug}` : `/api/product`;
                const product = await fetch(endpoint);
                const res = await product.json();

                let item = null;
                if (res?.data) {
                    item = Array.isArray(res.data) ? res.data[0] : res.data;
                }

                // If not found by slug, fallback to all products list
                if (!item) {
                    const fallbackRes = await fetch(`/api/product`);
                    const fallbackData = await fallbackRes.json();
                    if (fallbackData?.data?.length > 0) {
                        item = fallbackData.data[0];
                    }
                }

                if (item) {
                    setProductData(item);

                    if (item.colors?.length > 0) {
                        setSelectedColor(item.colors[0]._id || item.colors[0].color);
                    }
                    if (item.sizes?.length > 0) {
                        setSelectedSize(item.sizes[0]);
                    }
                }
            } catch (error) {
                console.error("Error fetching product data:", error);
            } finally {
                setIsLoading(false);
            }
        }
        getProduct();
    }, [slug]);

    const handleAddToBag = () => {
        if (!productData) return;

        dispatch(addToCart({
            productId: productData._id,
            title: productData.product_name,
            price: productData.price,
            image: productData.image?.[0]?.url || "",
            color: selectedColor,
            size: selectedSize,
            quantity: selectedQuantity || 1
        }));

        Notify("Added to bag!", "success");
        openCart();
    };

    const handleBuyNow = () => {
        handleAddToBag();
        router.push("/checkout/direct");
    };

    return (
        <section className='min-h-screen bg-black text-white'>
            <div className='grid grid-cols-1 md:grid-cols-2 md:px-10 py-10'>
                {/* Product Image Carousel */}
                <ProductCarousel selectedColor={selectedColor} image={productData?.image} />

                {/* Product Details */}
                <div className='space-y-8 px-3 max-w-xl mx-auto w-full'>
                    <div className='space-y-3'>
                        <h1 className='text-3xl md:text-5xl font-bricolage text-white'>
                            {isLoading ? "Loading product..." : (productData?.product_name || "Product not found")}
                        </h1>
                        {productData && (
                            <p className='text-gray-50 text-xl font-semibold flex items-center gap-4'>
                                Rs. {productData.price}
                                <span className='text-gray-500 text-base line-through'>Rs. {Math.round(productData.price * 1.35)}</span>
                            </p>
                        )}
                    </div>

                    {/* Color Selection */}
                    <div className='flex gap-2 items-center'>
                        {productData?.colors?.map((color, idx) => {
                            const colorKey = color._id || color.color || `color-${idx}`;
                            const isSelected = selectedColor === colorKey;
                            return (
                                <button
                                    key={colorKey}
                                    type="button"
                                    onClick={() => setSelectedColor(colorKey)}
                                    className={`rounded-full cursor-pointer w-12 h-12 p-1 transition-all duration-200 border-2 ${isSelected ? 'border-white scale-110' : 'border-transparent hover:border-gray-300'
                                        }`}
                                    aria-label={`Select ${color.color || colorKey} color`}
                                >
                                    <span
                                        style={{ backgroundColor: color.colorHex }}
                                        className="block w-full h-full rounded-full"
                                    ></span>
                                </button>
                            )
                        })}
                    </div>

                    {/* Size Buttons */}
                    <div className='space-y-2'>
                        <h1 className='font-medium font-bricolage text-xl tracking-wide'>Size</h1>
                        <div className='relative flex flex-wrap md:flex-nowrap gap-5 items-center max-w-xl rounded-xl p-1 overflow-x-auto isolation-auto scrollbar-none'>
                            {productData?.sizes?.map((size) => {
                                const isSelected = selectedSize === size
                                return (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => setSelectedSize(size)}
                                        className={`relative z-10 py-2 transition-colors duration-300 ease-in-out cursor-pointer border-2 rounded-full max-w-20 w-full font-semibold font-caveat px-4 text-center overflow-hidden ${isSelected ? 'text-black border-white' : 'text-white border-gray-500'
                                            }`}
                                    >
                                        {isSelected && (
                                            <motion.div
                                                layoutId="activeSizePill"
                                                className="absolute inset-0 bg-white z-0 rounded-full"
                                                transition={{ type: "tween", stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10">{size}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Quantity & Add to Cart Container */}
                    <div className='flex gap-5 items-center max-w-xl w-full'>
                        <QuantityCounter quantity={selectedQuantity} onChange={setSelectedQuantity} style={"px-3 py-3 rounded-lg"} />
                        <button 
                            type="button"
                            onClick={handleAddToBag}
                            disabled={!productData}
                            className='w-full rounded-xl font-semibold font-bricolage bg-white text-black py-3 px-6 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50'
                        >
                            Add to bag
                        </button>
                    </div>

                    {/* Checkout Button */}
                    <div className='max-w-xl'>
                        <button 
                            type="button"
                            onClick={handleBuyNow}
                            disabled={!productData}
                            className='font-bricolage bg-gray-100 text-black font-bold py-3 px-6 w-full rounded-xl hover:bg-white cursor-pointer transition-colors disabled:opacity-50'
                        >
                            Buy it now
                        </button>
                    </div>
                </div>
            </div>

            <div className='flex md:flex-row flex-col items-center gap-10 py-5 md:p-15 w-full text-black bg-white'>
                <div className='font-caveat text-center flex-1'>
                    <CiDeliveryTruck size={50} className='justify-center mx-auto' />
                    <p className='text-3xl font-extrabold'>Fast & Reliable Delivery</p>
                    <p>Get your orders delivered safely and on time, right to your doorstep.</p>
                </div>
                <div className='font-caveat px-4 text-center flex-1'>
                    <BoxIcon size={50} className='justify-center mx-auto' />
                    <p className='text-3xl font-extrabold'>Easy Returns & Exchanges</p>
                    <p>Not satisfied? No worries. Hassle-free returns and exchanges made simple.</p>
                </div>
                <div className='font-caveat px-4 text-center flex-1'>
                    <User2Icon size={50} className='justify-center mx-auto' />
                    <p className='text-3xl font-extrabold'>Customer Support</p>
                    <p>We’re here for you quick responses, and a smooth shopping experience every time.</p>
                </div>
            </div>
        </section>
    )
}

export default Page
