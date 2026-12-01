"use client"
import { MinusIcon, PlusIcon } from 'lucide-react'
import React, { useState } from 'react'

const QuantityCounter = ({ style, quantity: controlledQty, onChange }) => {
    const [localQty, setLocalQty] = useState(1)

    const isControlled = controlledQty !== undefined
    const currentQty = isControlled ? controlledQty : localQty

    const updateQty = (next) => {
        const clamped = Math.min(10, Math.max(1, next))
        if (!isControlled) {
            setLocalQty(clamped)
        }
        if (onChange) {
            onChange(clamped)
        }
    }

    const decreaseQty = () => updateQty(currentQty - 1)
    const increaseQty = () => updateQty(currentQty + 1)

    return (
        <div className={`flex items-center gap-5 ${style} border border-gray-400 font-semibold select-none`}>
            <button
                type="button"
                onClick={decreaseQty}
                disabled={currentQty <= 1}
                className={`${currentQty <= 1 ? "cursor-not-allowed text-gray-600" : "cursor-pointer"} focus:outline-none`}
                aria-label="Decrease quantity"
            >
                <MinusIcon size={15} />
            </button>
            <span className='w-4 text-center'>{currentQty}</span>
            <button
                type="button"
                onClick={increaseQty}
                disabled={currentQty >= 10}
                className={`${currentQty >= 10 ? "cursor-not-allowed text-gray-600" : "cursor-pointer"} focus:outline-none`}
                aria-label="Increase quantity"
            >
                <PlusIcon size={15} />
            </button>
        </div>
    )
}

export default QuantityCounter