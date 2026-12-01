import { Trash2, X } from 'lucide-react'
import React from 'react'

const DeleteDialogBox = ({ isOpen, onClose, onConfirm, isDeleting, productName }) => {
  if (!isOpen) return null;

  return (
    <section className='fixed inset-0 z-50 bg-black/80 w-full min-h-screen overflow-y-auto flex justify-center items-center p-4'>
      <div className='bg-white max-w-md w-full rounded-2xl p-6 flex flex-col gap-6 shadow-2xl animate-in fade-in duration-200'>
        
        {/* Close Button Header */}
        <div className='flex justify-end'>
          <button 
            type="button" 
            onClick={onClose} 
            className='text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded-full p-1.5 transition-colors duration-200 cursor-pointer'
          >
            <X size={24} />
          </button>
        </div>

        {/* Trash Icon Wrapper */}
        <div className='rounded-full flex items-center justify-center mx-auto bg-red-50 border-4 border-red-100 p-4 w-16 h-16 text-red-500'>
          <Trash2 size={28} />
        </div>

        {/* Content */}
        <div className='text-center space-y-2'>
          <h3 className='text-xl font-semibold text-gray-900'>Delete Product?</h3>
          <p className='text-sm text-gray-500'>
            {productName ? (
              <>Are you sure you want to delete <strong className="text-gray-800">{productName}</strong>? This action will permanently remove it and its images from the server.</>
            ) : (
              "Are you sure you want to delete this product? This action cannot be undone."
            )}
          </p>
        </div>

        {/* Action Buttons */}
        <div className='flex justify-center items-center gap-4 mt-2'>
          <button 
            type="button" 
            onClick={onClose} 
            disabled={isDeleting}
            className='w-full sm:w-auto min-w-30 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-xl border border-gray-300 px-4 cursor-pointer py-2.5 transition-colors duration-200 disabled:opacity-50'
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={onConfirm} 
            disabled={isDeleting}
            className='w-full sm:w-auto min-w-30 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl px-4 py-2.5 shadow-sm transition-colors cursor-pointer duration-200 disabled:opacity-50'
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>

      </div>
    </section>
  )
}

export default DeleteDialogBox
