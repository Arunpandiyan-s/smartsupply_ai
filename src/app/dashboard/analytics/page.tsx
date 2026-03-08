"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TrendingUp, PieChart as PieChartIcon, Truck, Activity } from "lucide-react";

const revenueData = [
    { month: "Jan", revenue: 40000 },
    { month: "Feb", revenue: 30000 },
    { month: "Mar", revenue: 20000 },
    { month: "Apr", revenue: 27800 },
    { month: "May", revenue: 18900 },
    { month: "Jun", revenue: 23900 },
    { month: "Jul", revenue: 34900 },
];

const categoryData = [
    { name: "Electronics", value: 400 },
    { name: "Grocery", value: 300 },
    { name: "Accessories", value: 300 },
    { name: "Home", value: 200 },
];

const supplierData = [
    { name: "FreshFarm", reliability: 92 },
    { name: "Global Elec", reliability: 98 },
    { name: "QuickSupply", reliability: 88 },
    { name: "GreenHarvest", reliability: 95 },
];

const predictionData = [
    { day: "Day 1", actual: 120, predicted: 130 },
    { day: "Day 2", actual: 150, predicted: 140 },
    { day: "Day 3", actual: 180, predicted: 175 },
    { day: "Day 4", actual: 200, predicted: 210 },
    { day: "Day 5", actual: 210, predicted: 205 },
];

const COLORS = ["#10B981", "#38BDF8", "#0F172A", "#64748B"];

export default function AnalyticsInsights() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Analytics & Insights</h2>
                    <p className="text-sm text-slate-500">Comprehensive overview of business performance metrics.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-emerald-500" />
                            Revenue Trends
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip
                                    formatter={(value: any) => [`$${value}`, 'Revenue']}
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: '#f1f5f9' }}
                                />
                                <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <PieChartIcon className="w-5 h-5 text-sky-500" />
                            Sales by Category
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '8px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Truck className="w-5 h-5 text-slate-800" />
                            Supplier Reliability (%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={supplierData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                                <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={100} />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px' }} />
                                <Bar dataKey="reliability" fill="#38BDF8" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-amber-500" />
                            Demand vs Actual Sales
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={predictionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '8px' }} />
                                <Legend iconType="circle" />
                                <Line type="monotone" dataKey="actual" name="Actual Sales" stroke="#0F172A" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                <Line type="monotone" dataKey="predicted" name="AI Predicted" stroke="#10B981" strokeDasharray="5 5" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
