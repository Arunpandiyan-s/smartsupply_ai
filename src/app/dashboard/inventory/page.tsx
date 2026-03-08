"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Plus, Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const products = [
    { id: "1", name: "Wireless Earbuds", category: "Electronics", stock: 15, demand: 850, risk: "Low Stock", riskColor: "destructive" },
    { id: "2", name: "Gaming Mouse", category: "Electronics", stock: 450, demand: 420, risk: "Healthy", riskColor: "emerald" },
    { id: "3", name: "USB Cable", category: "Accessories", stock: 1200, demand: 300, risk: "Overstock Risk", riskColor: "amber" },
    { id: "4", name: "Organic Milk", category: "Grocery", stock: 120, demand: 150, risk: "Low Stock", riskColor: "destructive" },
    { id: "5", name: "Fresh Bread", category: "Grocery", stock: 80, demand: 200, risk: "Healthy", riskColor: "emerald" },
    { id: "6", name: "Tomatoes", category: "Grocery", stock: 60, demand: 50, risk: "Healthy", riskColor: "emerald" },
    { id: "7", name: "Rice Bags", category: "Grocery", stock: 200, demand: 180, risk: "Healthy", riskColor: "emerald" },
];

export default function InventoryManagement() {
    const [search, setSearch] = useState("");
    const [filterCategory, setFilterCategory] = useState("all");
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [productList, setProductList] = useState(products);

    const [newProduct, setNewProduct] = useState({
        name: "", category: "Electronics", stock: "0", demand: "0"
    });

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const product = {
            id: Date.now().toString(),
            name: newProduct.name,
            category: newProduct.category,
            stock: parseInt(newProduct.stock),
            demand: parseInt(newProduct.demand),
            risk: parseInt(newProduct.stock) < 100 ? "Low Stock" : "Healthy",
            riskColor: parseInt(newProduct.stock) < 100 ? "destructive" : "emerald",
        };

        setProductList([product, ...productList]);
        setIsAddOpen(false);
        setNewProduct({ name: "", category: "Electronics", stock: "0", demand: "0" });
        toast.success("Product added successfully!");
    };

    const handleRestock = (id: string) => {
        setProductList(prev => prev.map(p =>
            p.id === id ? { ...p, stock: p.stock + 100, risk: "Healthy", riskColor: "emerald" } : p
        ));
        toast.success("Product restocked successfully!");
    }

    const filtered = productList.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = filterCategory === "all" || p.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Inventory Management</h2>
                    <p className="text-sm text-slate-500">Manage your product catalog and view current stock levels.</p>
                </div>
                <div className="flex gap-2">
                    <Select value={filterCategory} onValueChange={(val) => setFilterCategory(val || "all")}>
                        <SelectTrigger className="w-[140px] bg-white">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="Electronics">Electronics</SelectItem>
                            <SelectItem value="Grocery">Grocery</SelectItem>
                            <SelectItem value="Accessories">Accessories</SelectItem>
                        </SelectContent>
                    </Select>

                    <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                        <DialogTrigger>
                            <Button type="button" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Product
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px] bg-white text-slate-800 border-none shadow-xl">
                            <DialogHeader>
                                <DialogTitle>Add New Product</DialogTitle>
                                <DialogDescription>
                                    Add a new item to your supply chain inventory. Click save when you're done.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleAddProduct} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Product Name</Label>
                                    <Input id="name" required value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Category</Label>
                                    <Select value={newProduct.category} onValueChange={(val) => setNewProduct({ ...newProduct, category: val || "Electronics" })}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Electronics">Electronics</SelectItem>
                                            <SelectItem value="Grocery">Grocery</SelectItem>
                                            <SelectItem value="Accessories">Accessories</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="stock">Initial Stock</Label>
                                        <Input id="stock" type="number" min="0" required value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="demand">Predicted Demand</Label>
                                        <Input id="demand" type="number" min="0" required value={newProduct.demand} onChange={(e) => setNewProduct({ ...newProduct, demand: e.target.value })} />
                                    </div>
                                </div>
                                <DialogFooter className="pt-4">
                                    <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">Save Product</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <Card className="bg-white">
                <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-emerald-600" />
                        <CardTitle className="text-lg font-semibold text-slate-800">All Products</CardTitle>
                    </div>
                    <div className="relative w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                        <Input
                            type="search"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-50 pl-9"
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-semibold text-slate-600">Product Name</TableHead>
                                <TableHead className="font-semibold text-slate-600">Category</TableHead>
                                <TableHead className="font-semibold text-slate-600">Stock Level</TableHead>
                                <TableHead className="font-semibold text-slate-600">Predicted Demand (7d)</TableHead>
                                <TableHead className="font-semibold text-slate-600">Risk Level</TableHead>
                                <TableHead className="font-semibold text-slate-600 text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((product) => (
                                <TableRow key={product.id} className="hover:bg-slate-50/50">
                                    <TableCell className="font-medium text-slate-800">{product.name}</TableCell>
                                    <TableCell className="text-slate-500">{product.category}</TableCell>
                                    <TableCell>
                                        <span className={`font-semibold ${product.stock < 100 ? 'text-red-500' : 'text-slate-700'}`}>
                                            {product.stock} units
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-slate-600">{product.demand} units</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={`
                      ${product.riskColor === 'destructive' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                      ${product.riskColor === 'emerald' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                      ${product.riskColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
                    `}>
                                            {product.risk}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-800">
                                                View Details
                                            </Button>
                                            <Button size="sm" variant={product.riskColor === 'destructive' ? "default" : "secondary"} className={
                                                product.riskColor === 'destructive' ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""
                                            } onClick={() => handleRestock(product.id)}>
                                                Restock
                                            </Button>
                                        </div>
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
