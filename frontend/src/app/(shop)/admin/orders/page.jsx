"use client"
import React, { useState } from 'react'
import { ShoppingCart, Search, Filter, ChevronDown } from 'lucide-react'

const mockOrders = [
    { id: '#ORD-001', customer: 'Arjun Sharma', email: 'arjun@example.com', product: 'Classic White Shirt', items: 2, amount: 1299, status: 'delivered', paymentStatus: 'paid', date: '2026-11-11' },
    { id: '#ORD-002', customer: 'Rahul Verma', email: 'rahul@example.com', product: 'Black Slim Fit Pant', items: 1, amount: 2499, status: 'processing', paymentStatus: 'paid', date: '2026-11-11' },
    { id: '#ORD-003', customer: 'Vikram Singh', email: 'vikram@example.com', product: 'Navy Blue T-Shirt', items: 3, amount: 799, status: 'shipped', paymentStatus: 'paid', date: '2026-11-10' },
    { id: '#ORD-004', customer: 'Amit Patel', email: 'amit@example.com', product: 'Formal White Shirt', items: 1, amount: 1599, status: 'pending', paymentStatus: 'pending', date: '2026-11-10' },
    { id: '#ORD-005', customer: 'Suresh Kumar', email: 'suresh@example.com', product: 'Grey Chinos', items: 2, amount: 1999, status: 'delivered', paymentStatus: 'paid', date: '2026-11-09' },
    { id: '#ORD-006', customer: 'Deepak Nair', email: 'deepak@example.com', product: 'Linen Shirt', items: 1, amount: 1899, status: 'cancelled', paymentStatus: 'refunded', date: '2026-11-09' },
    { id: '#ORD-007', customer: 'Pradeep Joshi', email: 'pradeep@example.com', product: 'Denim Pant', items: 1, amount: 2999, status: 'shipped', paymentStatus: 'paid', date: '2026-11-08' },
]

const statusConfig = {
    pending:    { label: 'Pending',    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    processing: { label: 'Processing', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    shipped:    { label: 'Shipped',    color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    delivered:  { label: 'Delivered',  color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    cancelled:  { label: 'Cancelled',  color: 'bg-red-500/10 text-red-400 border-red-500/20' },
}

const paymentConfig = {
    pending:  { label: 'Pending',  color: 'text-amber-400' },
    paid:     { label: 'Paid',     color: 'text-emerald-400' },
    failed:   { label: 'Failed',   color: 'text-red-400' },
    refunded: { label: 'Refunded', color: 'text-blue-400' },
}

const page = () => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')

    const filtered = mockOrders.filter(o => {
        const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) ||
            o.id.toLowerCase().includes(search.toLowerCase())
        const matchStatus = statusFilter === 'all' || o.status === statusFilter
        return matchSearch && matchStatus
    })

    const totalRevenue = filtered.reduce((acc, o) => acc + o.amount, 0)

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-bricolage text-white">Orders</h1>
                    <p className="text-gray-400 mt-1 text-sm">{filtered.length} orders · ₹{totalRevenue.toLocaleString('en-IN')} revenue</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
                {/* Search */}
                <div className="relative flex-1 min-w-56">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search orders or customers..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />
                </div>
                {/* Status filter */}
                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
                    <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className="bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-gray-600 appearance-none cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 size-4 text-gray-500 pointer-events-none" />
                </div>
            </div>

            {/* Table */}
            <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-800 bg-gray-900/80">
                                <th className="text-left px-5 py-3.5">Order ID</th>
                                <th className="text-left px-5 py-3.5">Customer</th>
                                <th className="text-left px-5 py-3.5">Product</th>
                                <th className="text-left px-5 py-3.5">Amount</th>
                                <th className="text-left px-5 py-3.5">Payment</th>
                                <th className="text-left px-5 py-3.5">Status</th>
                                <th className="text-left px-5 py-3.5">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-16 text-gray-500">
                                        <ShoppingCart className="size-10 mx-auto mb-3 stroke-gray-700" />
                                        <p>No orders found</p>
                                    </td>
                                </tr>
                            ) : filtered.map(order => {
                                const sc = statusConfig[order.status] || statusConfig.pending
                                const pc = paymentConfig[order.paymentStatus] || paymentConfig.pending
                                return (
                                    <tr key={order.id} className="hover:bg-gray-800/40 transition-colors">
                                        <td className="px-5 py-4 text-sm font-mono text-gray-300">{order.id}</td>
                                        <td className="px-5 py-4">
                                            <p className="text-sm font-medium text-white">{order.customer}</p>
                                            <p className="text-xs text-gray-500">{order.email}</p>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-400">
                                            {order.product}
                                            <span className="ml-1 text-gray-600">×{order.items}</span>
                                        </td>
                                        <td className="px-5 py-4 text-sm font-bold text-white">
                                            ₹{order.amount.toLocaleString('en-IN')}
                                        </td>
                                        <td className={`px-5 py-4 text-sm font-medium ${pc.color}`}>
                                            {pc.label}
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${sc.color}`}>
                                                {sc.label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-500">{order.date}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default page
