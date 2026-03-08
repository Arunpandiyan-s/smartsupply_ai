"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen bg-slate-50 items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="flex justify-center mb-6">
                        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-emerald-600">
                            <Leaf className="h-8 w-8" />
                            <span>SmartSupply AI</span>
                        </Link>
                    </div>

                    <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Welcome Back</h2>
                    <p className="text-slate-500 text-center text-sm mb-8">Sign in to your supply chain dashboard.</p>

                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href = '/dashboard'; }}>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-700">Email Address</Label>
                            <Input id="email" type="email" placeholder="admin@smartsupply.ai" required className="bg-slate-50" />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-slate-700">Password</Label>
                                <Link href="#" className="text-xs text-sky-600 hover:underline">Forgot password?</Link>
                            </div>
                            <Input id="password" type="password" placeholder="••••••••" required className="bg-slate-50" />
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5">
                            Sign In to Dashboard
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link href="/auth/signup" className="text-sky-600 font-medium hover:underline">
                            Start Free Trial
                        </Link>
                    </div>
                </div>
                <div className="bg-slate-50 p-4 border-t border-slate-100 text-center text-xs text-slate-400">
                    SmartSupply AI - Secure Encrypted Connection
                </div>
            </div>
        </div>
    );
}
