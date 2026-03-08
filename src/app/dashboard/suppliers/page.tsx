"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Star, Truck, ShieldCheck, Zap, DollarSign } from "lucide-react";

const suppliers = [
    { id: "1", name: "FreshFarm Foods", category: "Grocery", reliability: "92%", delivery: "24h", response: "Fast", priceInfo: "$$", rating: 4.6, completion: "90%" },
    { id: "2", name: "Global Electronics Ltd", category: "Electronics", reliability: "98%", delivery: "3 days", response: "Medium", priceInfo: "$$$", rating: 4.8, completion: "98%" },
    { id: "3", name: "QuickSupply Logistics", category: "General", reliability: "88%", delivery: "12h", response: "Very Fast", priceInfo: "$$$", rating: 4.2, completion: "85%" },
    { id: "4", name: "GreenHarvest Farms", category: "Grocery", reliability: "95%", delivery: "48h", response: "Medium", priceInfo: "$", rating: 4.5, completion: "94%" },
];

export default function SupplierMarketplace() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Supplier Intelligence</h2>
                    <p className="text-sm text-slate-500">Evaluate and connect with top-rated suppliers for your business.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {suppliers.map(supplier => (
                    <Card key={supplier.id} className="bg-white">
                        <CardHeader className="pb-3 text-center">
                            <div className="mx-auto w-12 h-12 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mb-2">
                                <Truck className="w-6 h-6" />
                            </div>
                            <CardTitle className="text-lg font-semibold text-slate-800">{supplier.name}</CardTitle>
                            <CardDescription>{supplier.category}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                                <span className="text-slate-500 flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Reliability</span>
                                <span className="font-semibold text-slate-800">{supplier.reliability}</span>
                            </div>
                            <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                                <span className="text-slate-500 flex items-center gap-1"><Zap className="w-4 h-4" /> Completion</span>
                                <span className="font-semibold text-slate-800">{supplier.completion}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm py-2 border-b border-slate-100">
                                <span className="text-slate-500">Rating</span>
                                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-current" /> {supplier.rating} / 5
                                </Badge>
                            </div>
                            <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white mt-4">Contact Supplier</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-white">
                <CardHeader>
                    <CardTitle className="text-lg font-semibold text-slate-800">Performance Comparison</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-semibold text-slate-600">Supplier Name</TableHead>
                                <TableHead className="font-semibold text-slate-600 border-r border-slate-100 text-center">Reliability Score</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-center">Delivery Time</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-center">Response Speed</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-center">Price Index</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {suppliers.map((supplier) => (
                                <TableRow key={supplier.id} className="hover:bg-slate-50/50">
                                    <TableCell className="font-medium text-slate-800">{supplier.name}</TableCell>
                                    <TableCell className="text-center font-semibold text-emerald-600 border-r border-slate-100">{supplier.reliability}</TableCell>
                                    <TableCell className="text-center text-slate-600">{supplier.delivery}</TableCell>
                                    <TableCell className="text-center text-slate-600">{supplier.response}</TableCell>
                                    <TableCell className="text-center">
                                        <span className="text-emerald-500 font-medium tracking-widest">{supplier.priceInfo}</span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" className="text-sky-600 hover:text-sky-700 hover:bg-sky-50">
                                            View Profile
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
