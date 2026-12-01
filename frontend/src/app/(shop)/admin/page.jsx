"use client"
import React from 'react'
import { Package, ShoppingCart, CreditCard, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useGetProductsQuery } from '@/app/features/productApi'

const StatCard = ({ title, value, icon: Icon, change, changeType, subtitle }) => (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-gray-400 text-sm font-medium">{title}</p>
                <p className="text-3xl font-bold text-white mt-1 font-bricolage">{value}</p>
                {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
            </div>
            <div className="bg-gray-800 rounded-xl p-3">
                <Icon className="size-5 text-gray-300" />
            </div>
        </div>
        {change && (
            <div className={`flex items-center gap-1 mt-3 text-xs font-medium ${changeType === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                {changeType === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{change}</span>
                <span className="text-gray-500 font-normal">vs last month</span>
            </div>
        )}
    </div>
)

const recentOrders = [
    { id: '#ORD-001', customer: 'Arjun Sharma', product: 'Classic White Shirt', amount: '₹1,299', status: 'Delivered', date: '2 hrs ago' },
    { id: '#ORD-002', customer: 'Rahul Verma', product: 'Black Slim Fit Pant', amount: '₹2,499', status: 'Processing', date: '5 hrs ago' },
    { id: '#ORD-003', customer: 'Vikram Singh', product: 'Navy Blue T-Shirt', amount: '₹799', status: 'Shipped', date: '1 day ago' },
    { id: '#ORD-004', customer: 'Amit Patel', product: 'Formal White Shirt', amount: '₹1,599', status: 'Pending', date: '1 day ago' },
    { id: '#ORD-005', customer: 'Suresh Kumar', product: 'Grey Chinos', amount: '₹1,999', status: 'Delivered', date: '2 days ago' },
]

const statusColors = {
    Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    Pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const page = () => {
    const { data, isLoading } = useGetProductsQuery()
    const productCount = data?.products?.length ?? data?.length ?? '—'

    return (
        <div className="p-8">
            {/* Page header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-bricolage text-white">Dashboard</h1>
                <p className="text-gray-400 mt-1 text-sm">Welcome back, Admin. Here's what's happening.</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                <StatCard
                    title="Total Products"
                    value={isLoading ? '…' : productCount}
                    icon={Package}
                    change="+3 added"
                    changeType="up"
                    subtitle="In catalogue"
                />
                <StatCard
                    title="Total Revenue"
                    value="₹1.24L"
                    icon={CreditCard}
                    change="+12.5%"
                    changeType="up"
                    subtitle="This month"
                />
                <StatCard
                    title="Orders"
                    value="38"
                    icon={ShoppingCart}
                    change="+8"
                    changeType="up"
                    subtitle="This week"
                />
                <StatCard
                    title="Customers"
                    value="124"
                    icon={Users}
                    change="+5.2%"
                    changeType="up"
                    subtitle="Registered"
                />
            </div>

            {/* Recent orders table */}
            <div className="bg-gray-900 rounded-2xl border border-gray-800">
                <div className="flex items-center justify-between p-6 border-b border-gray-800">
                    <div>
                        <h2 className="text-lg font-semibold font-bricolage text-white">Recent Orders</h2>
                        <p className="text-gray-500 text-xs mt-0.5">Latest customer orders</p>
                    </div>
                    <a href="/admin/orders" className="text-xs text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                        View all <ArrowUpRight size={12} />
                    </a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-xs text-gray-500 uppercase tracking-wide border-b border-gray-800">
                                <th className="text-left px-6 py-3">Order</th>
                                <th className="text-left px-6 py-3">Customer</th>
                                <th className="text-left px-6 py-3">Product</th>
                                <th className="text-left px-6 py-3">Amount</th>
                                <th className="text-left px-6 py-3">Status</th>
                                <th className="text-left px-6 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-800/50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-mono text-gray-300">{order.id}</td>
                                    <td className="px-6 py-4 text-sm text-white font-medium">{order.customer}</td>
                                    <td className="px-6 py-4 text-sm text-gray-400">{order.product}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-white">{order.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusColors[order.status]}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default page
