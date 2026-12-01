"use client"
import React, { useState, useMemo, useEffect } from 'react'
import { Search, Filter, SlidersHorizontal, Plus, Edit2, Trash2 } from 'lucide-react'
import InputComponent from '@/app/Component/InputComponent';
import { set, useForm } from 'react-hook-form';
import DialogBox from '@/app/Component/admin-Component/DialogBox';
import toast from 'react-hot-toast';
import Notify from '@/app/Component/alert';
import Image from 'next/image';
import DeleteDialogBox from '@/app/Component/DeleteDialogBox';



const Page = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editData, setEditData] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const req = await fetch("/api/product");
      const res = await req.json();
      setProducts(res.data || []);
    } catch (e) {
      Notify("Unable to fetch Products Details", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Form hooks 
  const { register, handleSubmit, control, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      product_name: "",
      price: "",
      stock: "0",
      category: "",
      colors: [],
      sizes: [],
      images: [],
    },
  });

  const onSubmit = async (data) => {
    try {
      setSubmitError('');
      const images = data.images?.map((item) => item.file).filter(Boolean) || [];
      if (images.length === 0) {
        setSubmitError('Please select at least one product image.');
        return;
      }

      const formData = new FormData();
      formData.append("product_name", data.product_name);
      formData.append("price", data.price);
      formData.append("stock", data.stock || "0");
      formData.append("category", data.category);
      formData.append("colors", JSON.stringify(data.colors || []));
      formData.append("sizes", JSON.stringify(data.sizes || []));
      images.forEach((image) => formData.append("image", image));

      const response = await fetch("/api/product", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || result.message || "Unable to add product.");
      }

      Notify("Product Successfully Added", "success");
      reset();
      setDialogOpen(false);
      fetchProducts();

    } catch (error) {
      setSubmitError(error.message);
      Notify(error.message || "Unable to add product", "error");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setIsDeleting(true);
      const response = await fetch(`/api/product/${deleteTarget._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Failed to delete product");
      }

      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      Notify("Product deleted successfully", "success");
      setDeleteTarget(null);
    } catch (err) {
      Notify(err.message || "Failed to delete product", "error");
    } finally {
      setIsDeleting(false);
    }
  };
  // Available filter target groups
  const filterTabs = ['All', 'Shirt', 'T-Shirt', 'Pant']

  // Handle dialog box
  const handleDialogBox = () => {
    setDialogOpen(!dialogOpen)
  }
  //  search and filter 
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product._id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === (selectedCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, products]);

  // Edit logic
  const handleEdit = (id) => {
    setDialogOpen(true);
    const newData = products.find((p) => p._id === id);
    setEditData(newData)
  }

  return (
    <section className="ml-3  min-h-screen w-[calc(100%-1rem)] bg-gray-50 p-6 font-bricolage overflow-x-scroll shrink-0">

      {/*  Header*/}
      <div className="flex items-center justify-between pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Products</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage, filter, and track your active inventory live</p>
        </div>

        <button onClick={handleDialogBox} className="cursor-pointer rounded-full bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-600 hover:shadow active:scale-95 flex items-center gap-2 justify-center">
          <Plus /> Add Product
        </button>
      </div>

      {submitError && <p className="mb-3 text-sm text-red-600">{submitError}</p>}
      <DialogBox data={editData} dialogOpen={dialogOpen} handleSubmit={handleSubmit(onSubmit)} handleDialogBox={handleDialogBox} register={register} errors={errors} control={control} isSubmitting={isSubmitting} reset={reset} />

      {/* Main Content */}
      <div className="w-full rounded-4xl bg-black p-6 shadow-inner border border-gray-800 flex flex-col gap-5">

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-gray-800">

          {/* search */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black border border-gray-700 text-white rounded-xl text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all duration-200"
            />
          </div>

          {/* Filtering Category */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none">
            <span className="text-xs font-medium text-gray-600  items-center gap-1.5 mr-1 hidden sm:flex">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
            </span>
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`cursor-pointer px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap
                  ${selectedCategory === tab
                    ? "bg-pink-600 text-white shadow-md shadow-pink-900/20"
                    : "bg-gray-900 text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product List */}
        {isLoading ? (
          <div className='bg-black flex justify-center items-center w-full min-h-[300px] rounded-2xl'>
            <p className='flex items-center gap-4 text-white '>
              <span className='border-4 inline-block border-l-transparent rounded-full w-10 h-10 animate-spin border-rose-500'></span>
              Loading...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-gray-800 rounded-3xl bg-gray-950">
            <p className="text-sm font-medium text-gray-400">No products available in the inventory.</p>
            <p className="text-xs text-gray-600 mt-1">Click on &quot;Add Product&quot; above to populate your catalog.</p>
          </div>
        ) : (
          <ul className="flex max-h-[calc(100vh-18rem)] flex-col gap-3 overflow-y-auto pr-2 ">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <li
                  key={product._id}
                  className="flex items-center justify-between rounded-2xl bg-black border border-gray-800/60 p-5 transition-all duration-200 hover:bg-black/70 hover:border-gray-700 group cursor-pointer"
                >
                  {/* Product Image and Product name */}
                  <div className="flex relative items-center gap-4">
                    {product.image && product.image.length > 0 ? (
                      <div className='relative w-12 h-12 rounded-xl overflow-hidden'>
                        <Image
                          alt={product.product_name || "Product Image"}
                          src={product.image[0].url}
                          className="object-cover"
                          fill
                        />
                      </div>
                    ) : (
                      <div className="h-12 w-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-500 font-bold text-[10px] tracking-wider uppercase group-hover:bg-pink-600 group-hover:text-white group-hover:border-pink-500 transition-all duration-200">
                        {product.category === 'T-Shirt' ? 'TSHIRT' : (product.category?.toUpperCase() || 'PROD')}
                      </div>
                    )}
                    <div>
                      <h2 className="font-semibold text-white group-hover:text-pink-400 transition-colors">
                        {product.product_name}
                      </h2>
                      <p className="text-xs text-gray-500 mt-0.5">ID: #{product._id}</p>
                    </div>
                  </div>

                  {/* Product stock status */}
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <span className="block text-xs font-medium text-gray-400">Stock Status</span>
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset mt-1 ${(product.stock || 0) > 5
                        ? "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 ring-amber-500/20"
                        }`}>
                        {product.stock !== undefined ? product.stock : 0} units
                      </span>
                    </div>
                    <div className="text-right min-w-20">
                      <span className="block text-xs text-gray-500">Unit Price</span>
                      <span className="text-lg font-bold text-white tracking-tight">₹{product.price}</span>
                    </div>
                  </div>

                  <div className='flex items-center gap-5'>
                    {/* Edit btn */}
                    <button onClick={(e) => handleEdit(product._id)} className='text-white bg-rose-500 p-2 rounded-full hover:bg-rose-600 transition-colors active:scale-95 cursor-pointer'>
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {/* Delete btn */}
                    <button 
                      type="button"
                      onClick={() => setDeleteTarget(product)}
                      className='text-white bg-rose-500 p-2 rounded-full hover:bg-rose-600 transition-colors active:scale-95 cursor-pointer'
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-gray-800 rounded-2xl bg-gray-900/50">
                <Filter className="w-8 h-8 text-gray-600 mb-2" />
                <p className="text-sm font-medium text-gray-400">No matching products found</p>
                <p className="text-xs text-gray-600 mt-1">Try tweaking your search term or clear active filters</p>
              </div>
            )}
          </ul>
        )}

        <DeleteDialogBox
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
          isDeleting={isDeleting}
          productName={deleteTarget?.product_name}
        />

      </div>
    </section>
  )
}

export default Page
