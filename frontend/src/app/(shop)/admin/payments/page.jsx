"use client"
import React, { useState } from 'react'
import { CreditCard, Search, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

const mockPayments = [
    { id: 'pay_001', orderId: '#ORD-001', customer: 'Arjun Sharma', amount: 1299, method: 'UPI', status: 'success', gateway: 'Razorpay', date: '2026-11-11 14:32' },
    { id: 'pay_002', orderId: '#ORD-002', customer: 'Rahul Verma', amount: 2499, method: 'Card', status: 'success', gateway: 'Razorpay', date: '2026-11-11 10:15' },
    { id: 'pay_003', orderId: '#ORD-003', customer: 'Vikram Singh', amount: 799, method: 'Net Banking', status: 'success', gateway: 'Razorpay', date: '2026-11-10 18:44' },
    { id: 'pay_004', orderId: '#ORD-004', customer: 'Amit Patel', amount: 1599, method: 'UPI', status: 'pending', gateway: 'Razorpay', date: '2026-11-10 09:22' },
    { id: 'pay_005', orderId: '#ORD-005', customer: 'Suresh Kumar', amount: 1999, method: 'Card', status: 'success', gateway: 'Razorpay', date: '2026-11-09 16:08' },
    { id: 'pay_006', orderId: '#ORD-006', customer: 'Deepak Nair', amount: 1899, method: 'UPI', status: 'refunded', gateway: 'Razorpay', date: '2026-11-09 11:35' },
    { id: 'pay_007', orderId: '#ORD-007', customer: 'Pradeep Joshi', amount: 2999, method: 'Card', status: 'success', gateway: 'Razorpay', date: '2026-11-08 20:50' },
    { id: 'pay_008', orderId: '#ORD-008', customer: 'Kiran Rao', amount: 1199, method: 'UPI', status: 'failed', gateway: 'Razorpay', date: '2026-11-08 13:17' },
]

const statusConfig = {
    success:  { label: 'Success',  color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', Icon: TrendingUp },
    pending:  { label: 'Pending',  color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',   Icon: AlertCircle },
    failed:   { label: 'Failed',   color: 'bg-red-500/10 text-red-400 border-red-500/20',         Icon: TrendingDown },
    refunded: { label: 'Refunded', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',      Icon: AlertCircle },
}

const page = () => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')

    const filtered = mockPayments.filter(p => {
        const matchSearch = p.customer.toLowerCase().includes(search.toLowerCase()) ||
            p.id.toLowerCase().includes(search.toLowerCase()) ||
            p.orderId.toLowerCase().includes(search.toLowerCase())
        const matchStatus = statusFilter === 'all' || p.status === statusFilter
        return matchSearch && matchStatus
    })

    const totalCollected = mockPayments.filter(p => p.status === 'success').reduce((a, p) => a + p.amount, 0)
    const totalRefunded = mockPayments.filter(p => p.status === 'refunded').reduce((a, p) => a + p.amount, 0)
    const totalFailed = mockPayments.filter(p => p.status === 'failed').reduce((a, p) => a + p.amount, 0)

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-bricolage text-white">Payments</h1>
                <p className="text-gray-400 mt-1 text-sm">Transaction history & payment statuses</p>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total Collected</p>
                    <p className="text-2xl font-bold text-emerald-400 font-bricolage">₹{totalCollected.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500 mt-1">{mockPayments.filter(p => p.status === 'success').length} successful transactions</p>
                </div>
                <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Refunded</p>
                    <p className="text-2xl font-bold text-blue-400 font-bricolage">₹{totalRefunded.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500 mt-1">{mockPayments.filter(p => p.status === 'refunded').length} refunds</p>
                </div>
                <div className="bg-gray-900 rounded-2xl border border-gray-800 p-5">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Failed</p>
                    <p className="text-2xl font-bold text-red-400 font-bricolage">₹{totalFailed.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500 mt-1">{mockPayments.filter(p => p.status === 'failed').length} failed transactions</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-5">
                <div className="relative flex-1 min-w-56">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search by customer, payment ID, order..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gray-600 cursor-pointer"
                >
                    <option value="all">All Payments</option>
                    <option value="success">Success</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-800">
                                <th className="text-left px-5 py-3.5">Payment ID</th>
                                <th className="text-left px-5 py-3.5">Order</th>
                                <th className="text-left px-5 py-3.5">Customer</th>
                                <th className="text-left px-5 py-3.5">Amount</th>
                                <th className="text-left px-5 py-3.5">Method</th>
                                <th className="text-left px-5 py-3.5">Gateway</th>
                                <th className="text-left px-5 py-3.5">Status</th>
                                <th className="text-left px-5 py-3.5">Date & Time</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center py-16 text-gray-500">
                                        <CreditCard className="size-10 mx-auto mb-3 stroke-gray-700" />
                                        <p>No payments found</p>
                                    </td>
                                </tr>
                            ) : filtered.map(payment => {
                                const sc = statusConfig[payment.status] || statusConfig.pending
                                return (
                                    <tr key={payment.id} className="hover:bg-gray-800/40 transition-colors">
                                        <td className="px-5 py-4 text-xs font-mono text-gray-400">{payment.id}</td>
                                        <td className="px-5 py-4 text-sm font-mono text-gray-300">{payment.orderId}</td>
                                        <td className="px-5 py-4 text-sm font-medium text-white">{payment.customer}</td>
                                        <td className="px-5 py-4 text-sm font-bold text-white">₹{payment.amount.toLocaleString('en-IN')}</td>
                                        <td className="px-5 py-4 text-sm text-gray-400">{payment.method}</td>
                                        <td className="px-5 py-4 text-sm text-gray-400">{payment.gateway}</td>
                                        <td className="px-5 py-4">
                                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${sc.color}`}>
                                                {sc.label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-xs text-gray-500">{payment.date}</td>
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
