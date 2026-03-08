"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        router.push("/dashboard");
    };

    return (
        <div className="flex min-h-screen bg-slate-50 items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden my-8">
                <div className="p-8">
                    <div className="flex justify-center mb-6">
                        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-emerald-600">
                            <Leaf className="h-8 w-8" />
                            <span>SmartSupply AI</span>
                        </Link>
                    </div>

                    <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Create Your Account</h2>
                    <p className="text-slate-500 text-center text-sm mb-8">Start your 14-day free trial. No credit card required.</p>

                    <form className="space-y-4" onSubmit={handleSignup}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName" className="text-slate-700">First Name</Label>
                                <Input id="firstName" placeholder="John" required className="bg-slate-50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName" className="text-slate-700">Last Name</Label>
                                <Input id="lastName" placeholder="Doe" required className="bg-slate-50" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-700">Work Email</Label>
                            <Input id="email" type="email" placeholder="john@company.com" required className="bg-slate-50" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="businessName" className="text-slate-700">Business Name</Label>
                            <Input id="businessName" placeholder="Acme Corp" required className="bg-slate-50" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="businessType" className="text-slate-700">Business Type</Label>
                            <Select defaultValue="retail" required>
                                <SelectTrigger className="bg-slate-50">
                                    <SelectValue placeholder="Select business type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="retail">Retail</SelectItem>
                                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                                    <SelectItem value="grocery">Grocery Store</SelectItem>
                                    <SelectItem value="supermarket">Supermarket</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2 pb-2">
                            <Label htmlFor="password" className="text-slate-700">Password</Label>
                            <Input id="password" type="password" placeholder="••••••••" required className="bg-slate-50" />
                            <p className="text-xs text-slate-500 mt-1">Must be at least 8 characters long.</p>
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5">
                            Create Account
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-slate-500">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="text-sky-600 font-medium hover:underline">
                            Log in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
