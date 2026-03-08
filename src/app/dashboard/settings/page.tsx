"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Settings, Shield, Clock, Truck, Briefcase } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-800">Settings</h2>
                    <p className="text-sm text-slate-500">Configure your business preferences and AI thresholds.</p>
                </div>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Save Configuration
                </Button>
            </div>

            <div className="space-y-6">
                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-emerald-500" />
                            Inventory Thresholds
                        </CardTitle>
                        <CardDescription>Adjust the AI parameters for detecting inventory risks.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="safety-stock">Safety Stock Threshold (units)</Label>
                                <Input id="safety-stock" defaultValue="50" className="bg-slate-50" />
                                <p className="text-xs text-slate-500">Alert triggers when stock falls below this number.</p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="demand-spike">Demand Spike Alert (%)</Label>
                                <Input id="demand-spike" defaultValue="20" className="bg-slate-50" />
                                <p className="text-xs text-slate-500">Notify when forecasted demand exceeds historical average by this percentage.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-orange-500" />
                            Grocery Configuration
                        </CardTitle>
                        <CardDescription>Set the parameters for perishable goods tracking.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="high-expiry">High Risk Expiry Warning (Days)</Label>
                                <Input id="high-expiry" defaultValue="3" className="bg-slate-50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="medium-expiry">Medium Risk Expiry Warning (Days)</Label>
                                <Input id="medium-expiry" defaultValue="7" className="bg-slate-50" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Truck className="w-5 h-5 text-sky-500" />
                            Supplier Settings
                        </CardTitle>
                        <CardDescription>Configure how AI ranks and evaluates suppliers.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Primary Rating Weight</Label>
                                <Select defaultValue="reliability">
                                    <SelectTrigger className="bg-slate-50">
                                        <SelectValue placeholder="Select primary factor" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="reliability">Reliability & Completion Rate</SelectItem>
                                        <SelectItem value="speed">Delivery Speed</SelectItem>
                                        <SelectItem value="price">Price Index</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="delay-tolerance">Delay Tolerance (Hours)</Label>
                                <Input id="delay-tolerance" defaultValue="12" className="bg-slate-50" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-slate-800" />
                            Business Profile
                        </CardTitle>
                        <CardDescription>Select your core industry for tailored AI predictions.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Business Category</Label>
                                <Select defaultValue="grocery">
                                    <SelectTrigger className="bg-slate-50">
                                        <SelectValue placeholder="Select industry" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="grocery">Grocery & Supermarket</SelectItem>
                                        <SelectItem value="retail">General Retail</SelectItem>
                                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                                        <SelectItem value="electronics">Electronics</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company-name">Company Name</Label>
                                <Input id="company-name" defaultValue="Fresh Foods Market" className="bg-slate-50" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
