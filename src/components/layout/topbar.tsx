"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Topbar() {
    const pathname = usePathname();

    // Create a title based on pathname
    let title = "Dashboard";
    if (pathname.includes("/inventory")) title = "Inventory Management";
    if (pathname.includes("/demand")) title = "Demand Forecasting";
    if (pathname.includes("/grocery")) title = "Grocery Inventory";
    if (pathname.includes("/suppliers")) title = "Supplier Marketplace";
    if (pathname.includes("/risk")) title = "Inventory Risk Monitor";
    if (pathname.includes("/analytics")) title = "Analytics & Insights";
    if (pathname.includes("/notifications")) title = "Notifications & Alerts";
    if (pathname.includes("/settings")) title = "Settings";

    return (
        <div className="flex h-16 w-full items-center justify-between border-b bg-white px-6">
            <h1 className="text-2xl font-semibold text-slate-800">{title}</h1>

            <div className="flex items-center gap-4">
                <div className="relative w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        type="search"
                        placeholder="Search products..."
                        className="w-full bg-slate-50 pl-9 rounded-full"
                    />
                </div>
                <Button variant="ghost" size="icon" className="relative text-slate-500">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </Button>
            </div>
        </div>
    );
}
