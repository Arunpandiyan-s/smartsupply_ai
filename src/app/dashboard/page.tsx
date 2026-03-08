"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Package, AlertTriangle, ShieldAlert, Clock, Truck, TrendingUp
} from "lucide-react";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const salesData = [
    { name: "Day 1", sales: 4000 },
    { name: "Day 5", sales: 3000 },
    { name: "Day 10", sales: 2000 },
    { name: "Day 15", sales: 2780 },
    { name: "Day 20", sales: 1890 },
    { name: "Day 25", sales: 2390 },
    { name: "Day 30", sales: 3490 },
];

const topProducts = [
    { name: "Wireless Earbuds", sales: 1240, stock: "Healthy" },
    { name: "Organic Milk", sales: 850, stock: "Low" },
    { name: "Gaming Mouse", sales: 620, stock: "Healthy" },
    { name: "Fresh Bread", sales: 410, stock: "Healthy" },
];

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                <Link href="/dashboard/inventory">
                    <Card className="bg-white hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Total Products</CardTitle>
                            <Package className="w-4 h-4 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-800">245</div>
                            <p className="text-xs text-slate-400 mt-1">+4 from last week</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/inventory">
                    <Card className="bg-white border-l-4 border-l-amber-500 hover:border-amber-500 hover:shadow-md transition-all cursor-pointer h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Low Stock Alerts</CardTitle>
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-800">12</div>
                            <p className="text-xs text-amber-500 mt-1">Requires attention</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/risk">
                    <Card className="bg-white border-l-4 border-l-red-500 hover:border-red-500 hover:shadow-md transition-all cursor-pointer h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Dead Stock Risk</CardTitle>
                            <ShieldAlert className="w-4 h-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-800">8</div>
                            <p className="text-xs text-red-500 mt-1">Action needed</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/grocery">
                    <Card className="bg-white border-l-4 border-l-orange-500 hover:border-orange-500 hover:shadow-md transition-all cursor-pointer h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Grocery Expiry</CardTitle>
                            <Clock className="w-4 h-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-800">6</div>
                            <p className="text-xs text-orange-500 mt-1">Expiring within 3 days</p>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/suppliers">
                    <Card className="bg-white hover:border-sky-500 hover:shadow-md transition-all cursor-pointer h-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium text-slate-500">Suppliers</CardTitle>
                            <Truck className="w-4 h-4 text-sky-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-slate-800">18</div>
                            <p className="text-xs text-sky-500 mt-1">All active</p>
                        </CardContent>
                    </Card>
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card className="col-span-2 bg-white">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-semibold text-slate-800">Sales vs Demand Forecast (Last 30 Days)</CardTitle>
                            <TrendingUp className="w-5 h-5 text-emerald-500" />
                        </div>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#0F172A' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card className="bg-white">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold text-slate-800">Inventory Health</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col items-center justify-center py-4">
                                <div className="relative flex items-center justify-center w-32 h-32 rounded-full border-8 border-slate-100">
                                    <div className="absolute w-full h-full rounded-full border-8 border-emerald-500 border-t-transparent border-l-transparent rotate-45"></div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-slate-800">82</div>
                                        <div className="text-xs text-slate-500">/ 100</div>
                                    </div>
                                </div>
                                <div className="mt-4 px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                                    Status: Good
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-white">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-slate-800">Top Selling Products</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topProducts.map((product, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-medium text-slate-800">{product.name}</div>
                                            <div className="text-xs text-slate-500">{product.sales} units sold</div>
                                        </div>
                                        <div className={`text-xs px-2 py-1 rounded-full ${product.stock === "Healthy" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                                            }`}>
                                            {product.stock}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
