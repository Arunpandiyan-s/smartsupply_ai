"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, Tag, MessageSquareWarning, ArrowDownCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const groceryItems = [
    { id: "1", name: "Organic Milk", stock: 120, expiry: "3 days", risk: "HIGH", riskColor: "destructive", action: "Discount soon", icon: Tag },
    { id: "2", name: "Fresh Bread", stock: 80, expiry: "2 days", risk: "HIGH", riskColor: "destructive", action: "Promote sale", icon: MessageSquareWarning },
    { id: "3", name: "Tomatoes", stock: 60, expiry: "5 days", risk: "MEDIUM", riskColor: "amber", action: "Reduce order quantity", icon: ArrowDownCircle },
    { id: "4", name: "Rice Bags", stock: 200, expiry: "6 months", risk: "LOW", riskColor: "emerald", action: "None needed", icon: null },
];

export default function GroceryInventory() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Grocery Inventory Monitor</h2>
                    <p className="text-sm text-slate-500">Track expiry dates and manage perishable goods intelligently.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                    <Card className="bg-white">
                        <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center gap-2">
                            <Clock className="w-5 h-5 text-orange-500" />
                            <div>
                                <CardTitle className="text-lg font-semibold text-slate-800">Expiry Tracking</CardTitle>
                                <CardDescription>Items critical within the next 7 days</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-slate-50">
                                    <TableRow>
                                        <TableHead className="font-semibold text-slate-600">Product</TableHead>
                                        <TableHead className="font-semibold text-slate-600">Stock</TableHead>
                                        <TableHead className="font-semibold text-slate-600">Expiry Date</TableHead>
                                        <TableHead className="font-semibold text-slate-600">Risk Level</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {groceryItems.map((item) => (
                                        <TableRow key={item.id} className="hover:bg-slate-50/50">
                                            <TableCell className="font-medium text-slate-800">{item.name}</TableCell>
                                            <TableCell className="text-slate-600">{item.stock} units</TableCell>
                                            <TableCell>
                                                <span className={`font-semibold ${item.risk === 'HIGH' ? 'text-red-500' : item.risk === 'MEDIUM' ? 'text-amber-500' : 'text-slate-600'
                                                    }`}>
                                                    {item.expiry}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className={`
                          ${item.riskColor === 'destructive' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                          ${item.riskColor === 'emerald' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                          ${item.riskColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
                        `}>
                                                    {item.risk} Expiry
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>

                <div className="col-span-1">
                    <Card className="bg-white sticky top-6">
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold text-slate-800">AI Recommendations</CardTitle>
                            <CardDescription>Actions to minimize food waste</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {groceryItems.filter(i => i.icon).map((item, idx) => (
                                    <div key={idx} className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex flex-col gap-2">
                                        <div className="flex justify-between items-start">
                                            <span className="font-medium text-slate-800">{item.name}</span>
                                            <span className="text-xs text-red-500 font-semibold">{item.expiry}</span>
                                        </div>
                                        {item.icon && (
                                            <div className="flex items-center gap-2 mt-1">
                                                <item.icon className="w-4 h-4 text-emerald-600" />
                                                <span className="text-sm font-medium text-emerald-700">{item.action}</span>
                                            </div>
                                        )}
                                        <Button variant="outline" size="sm" className="mt-2 text-xs w-full bg-white">Apply Recommendation</Button>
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
