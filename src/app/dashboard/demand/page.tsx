"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BrainCircuit, TrendingUp, Calendar, ArrowRight } from "lucide-react";

const demandData = [
    { day: "Mon", earbuds: 100, mouse: 50, milk: 120, bread: 180 },
    { day: "Tue", earbuds: 120, mouse: 60, milk: 130, bread: 190 },
    { day: "Wed", earbuds: 110, mouse: 55, milk: 150, bread: 200 },
    { day: "Thu", earbuds: 130, mouse: 65, milk: 140, bread: 195 },
    { day: "Fri", earbuds: 150, mouse: 70, milk: 160, bread: 210 },
    { day: "Sat", earbuds: 180, mouse: 85, milk: 180, bread: 250 },
    { day: "Sun", earbuds: 160, mouse: 80, milk: 170, bread: 230 },
];

const predictions = [
    { name: "Wireless Earbuds", prediction: "850 units next week", trend: "up", percentage: "+12%" },
    { name: "Gaming Mouse", prediction: "420 units next week", trend: "up", percentage: "+5%" },
    { name: "Organic Milk", prediction: "150 liters daily", trend: "stable", percentage: "+1%" },
    { name: "Fresh Bread", prediction: "200 units daily", trend: "stable", percentage: "0%" },
];

export default function DemandForecasting() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Demand Forecasting</h2>
                    <p className="text-sm text-slate-500">AI-powered predictions for the upcoming week based on historical data.</p>
                </div>
                <Badge variant="outline" className="px-4 py-2 border-emerald-200 bg-emerald-50 text-emerald-700 flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4" />
                    <span className="font-semibold text-sm">Prediction Confidence: 86%</span>
                </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {predictions.map((item, idx) => (
                    <Card key={idx} className="bg-white">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500">{item.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold text-slate-800 mb-1">{item.prediction}</div>
                            <div className={`text-xs font-medium flex items-center gap-1 ${item.trend === 'up' ? 'text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full inline-flex' : 'text-slate-500'
                                }`}>
                                {item.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                                {item.percentage} vs last period
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-white col-span-4">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold text-slate-800">7-Day Demand Projection</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Calendar className="w-4 h-4" />
                            <span>Next 7 Days</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={demandData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="earbuds" name="Earbuds" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="mouse" name="Mouse" stroke="#38BDF8" strokeWidth={3} dot={{ r: 4, fill: '#38BDF8' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="milk" name="Milk" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b' }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="bread" name="Bread" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6' }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
