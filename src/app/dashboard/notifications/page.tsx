"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BellRing, Truck, PackageMinus, Clock, TrendingUp, Check } from "lucide-react";

const notifications = [
    { id: 1, type: "stock", title: "Low Stock Warning", desc: "Wireless Earbuds inventory is down to 15 units. Reorder recommended.", time: "10 mins ago", read: false, icon: PackageMinus, color: "text-red-500", bg: "bg-red-50" },
    { id: 2, type: "supplier", title: "Supplier Delay Alert", desc: "Shipment #892 from Global Electronics Ltd is delayed by 2 days.", time: "2 hours ago", read: false, icon: Truck, color: "text-amber-500", bg: "bg-amber-50" },
    { id: 3, type: "expiry", title: "Grocery Expiry Alert", desc: "Fresh Bread batch #41 (80 units) expires in 2 days. Consider discount.", time: "5 hours ago", read: false, icon: Clock, color: "text-orange-500", bg: "bg-orange-50" },
    { id: 4, type: "demand", title: "Demand Surge Prediction", desc: "Gaming Mouse demand expected to rise by 45% next week.", time: "1 day ago", read: true, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50" },
    { id: 5, type: "system", title: "Weekly Report Ready", desc: "Your weekly supply chain performance report is ready to view.", time: "2 days ago", read: true, icon: BellRing, color: "text-sky-500", bg: "bg-sky-50" },
];

export default function Notifications() {
    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Notifications</h2>
                    <p className="text-sm text-slate-500">Stay updated on your inventory, suppliers, and AI predictions.</p>
                </div>
                <Button variant="outline" className="text-slate-600">
                    <Check className="w-4 h-4 mr-2" /> Mark all as read
                </Button>
            </div>

            <Card className="bg-white">
                <CardHeader className="border-b border-slate-100">
                    <CardTitle className="text-lg font-semibold text-slate-800">Recent Alerts</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={`p-4 sm:p-6 flex gap-4 transition-colors hover:bg-slate-50 ${notification.read ? 'opacity-70' : 'bg-slate-50/50'}`}
                            >
                                <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${notification.bg} ${notification.color}`}>
                                    <notification.icon className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 mb-1">
                                        <h4 className={`font-semibold text-slate-800 ${!notification.read && 'text-emerald-700'}`}>
                                            {notification.title}
                                        </h4>
                                        <span className="text-xs font-medium text-slate-400 whitespace-nowrap">{notification.time}</span>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-3">{notification.desc}</p>

                                    {!notification.read && (
                                        <div className="flex gap-2">
                                            <Button size="sm" className="bg-slate-800 text-white hover:bg-slate-700 h-8">Review</Button>
                                            <Button size="sm" variant="ghost" className="h-8 text-slate-500 hover:text-slate-700">Dismiss</Button>
                                        </div>
                                    )}
                                </div>
                                {!notification.read && (
                                    <div className="shrink-0 flex items-center justify-center h-12 w-4">
                                        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
