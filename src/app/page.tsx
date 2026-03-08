"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Leaf, ArrowRight, TrendingUp, AlertTriangle, Truck, Clock,
  BrainCircuit, ShieldCheck, CheckCircle2, PackageMinus, XCircle
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-emerald-600">
            <Leaf className="h-8 w-8" />
            <span>SmartSupply AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-emerald-600 transition">Features</Link>
            <Link href="#solutions" className="hover:text-emerald-600 transition">Solutions</Link>
            <Link href="#testimonials" className="hover:text-emerald-600 transition">Customers</Link>
            <Link href="#pricing" className="hover:text-emerald-600 transition">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition hidden sm:block">
              Login
            </Link>
            <Link href="/auth/signup" className={cn(buttonVariants({ variant: "default" }), "bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6")}>
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/50 via-slate-50 to-slate-50"></div>

          <div className="container relative mx-auto px-6 text-center max-w-5xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-emerald-100/80 text-emerald-700 font-semibold text-sm border border-emerald-200">
              New: Advanced Grocery Expiry Prediction Engine v2.0
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
              Smarter Inventory Decisions with <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-500">AI</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              SmartSupply AI helps retailers and grocery stores predict demand, prevent stockouts, detect dead stock, and choose reliable suppliers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/signup" className={cn(buttonVariants({ size: "lg", variant: "default" }), "w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 text-lg h-14")}>
                Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/dashboard" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto rounded-full px-8 text-lg h-14 border-slate-300 text-slate-700 hover:bg-slate-100")}>
                View Demo
              </Link>
            </div>
          </div>

          {/* Hero Illustration (Mock Dashboard) */}
          <div className="container mx-auto px-6 mt-20 relative max-w-6xl">
            <div className="rounded-2xl border border-slate-200 bg-white/50 backdrop-blur shadow-2xl overflow-hidden">
              <div className="h-10 border-b border-slate-200 bg-slate-100 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              </div>
              <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                  <div className="h-48 rounded-xl bg-slate-50 border border-slate-100 p-6 flex items-end justify-between relative overflow-hidden">
                    <div className="absolute top-6 left-6 font-semibold text-slate-800">Demand Prediction Model</div>
                    {/* Mock chart bars */}
                    {[40, 60, 45, 80, 50, 95, 75].map((h, i) => (
                      <div key={i} className="w-[10%] bg-emerald-400 rounded-t-md opacity-80" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="h-32 rounded-xl bg-slate-50 border border-slate-100 p-6">
                      <div className="text-sm font-medium text-slate-500 mb-2">Restock Priority</div>
                      <div className="text-3xl font-bold text-red-500">High</div>
                      <div className="text-xs text-slate-400 mt-2">12 Items Alerted</div>
                    </div>
                    <div className="h-32 rounded-xl bg-slate-50 border border-slate-100 p-6">
                      <div className="text-sm font-medium text-slate-500 mb-2">Supplier Health</div>
                      <div className="text-3xl font-bold text-emerald-500">98%</div>
                      <div className="text-xs text-slate-400 mt-2">24h Avg Delivery</div>
                    </div>
                  </div>
                </div>
                <div className="col-span-1 border border-slate-100 rounded-xl bg-slate-50 p-6 flex flex-col gap-4">
                  <div className="font-semibold text-slate-800 mb-2">Active Alerts</div>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 items-start bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4 text-orange-500" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-700">Expiry Warning</div>
                        <div className="text-xs text-slate-500">Organic Milk - 2 days</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section id="problems" className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">The Retail Supply Chain is Broken</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Traditional inventory management relies on intuition and outdated spreadsheets. This leads to costly inefficiencies.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Overstocking", desc: "Tying up capital in unsold inventory that eventually becomes dead stock.", icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-100" },
                { title: "Stockouts", desc: "Losing customers because popular products are unavailable when needed.", icon: PackageMinus, color: "text-red-500", bg: "bg-red-100" },
                { title: "Poor Suppliers", desc: "Unreliable delivery times and poor response rates hurting your bottom line.", icon: XCircle, color: "text-slate-500", bg: "bg-slate-100" },
                { title: "Expired Groceries", desc: "Massive food waste and revenue loss from untracked perishable goods.", icon: Clock, color: "text-orange-500", bg: "bg-orange-100" },
              ].map((problem, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                  <div className={`mx-auto w-16 h-16 rounded-full ${problem.bg} flex items-center justify-center mb-6`}>
                    <problem.icon className={`w-8 h-8 ${problem.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{problem.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{problem.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions / Features Section */}
        <section id="features" className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Meet the <span className="text-emerald-400">Intelligence Engine</span></h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">Our AI analyzes historical sales, seasonal trends, and external data to create a self-optimizing supply chain.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition">
                <BrainCircuit className="w-10 h-10 text-emerald-400 mb-6" />
                <h3 className="text-xl font-bold mb-3">Demand Forecasting AI</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Anticipate customer needs before they happen with precision machine learning models that adapt to your specific market.</p>
              </div>
              <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition">
                <ShieldCheck className="w-10 h-10 text-emerald-400 mb-6" />
                <h3 className="text-xl font-bold mb-3">Inventory Risk Detection</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Automatically scan your entire catalog 24/7 to identify hidden stockout risks and dead stock accumulation.</p>
              </div>
              <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition">
                <Truck className="w-10 h-10 text-emerald-400 mb-6" />
                <h3 className="text-xl font-bold mb-3">Supplier Intelligence</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Rank and evaluate vendors based on actual delivery reliability, quality, and pricing history.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition flex items-start gap-6">
                <Clock className="w-12 h-12 text-sky-400 shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Grocery Expiry Monitoring</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Specialized algorithms for perishable goods that track batch numbers and proactively suggest discounts before items expire.</p>
                </div>
              </div>
              <div className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition flex items-start gap-6">
                <TrendingUp className="w-12 h-12 text-sky-400 shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Smart Restocking Recommendations</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">One-click purchase order generation with perfectly calculated quantities to minimize holding costs while ensuring availability.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-emerald-600 relative overflow-hidden">
          <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-[-50%] left-[-10%] w-96 h-96 bg-emerald-700 rounded-full blur-3xl opacity-50"></div>

          <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to optimize your supply chain?</h2>
            <p className="text-xl text-emerald-100 mb-10">Join thousands of modern retailers saving averaging 24% on holding costs while reducing stockouts by 40%.</p>
            <Link href="/auth/signup" className={cn(buttonVariants({ size: "lg", variant: "default" }), "bg-white text-emerald-700 hover:bg-slate-50 rounded-full px-10 h-14 text-lg font-bold shadow-lg")}>
              Get Started for Free
            </Link>
            <p className="text-emerald-200 mt-4 text-sm">14-day free trial. No credit card required.</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 font-bold text-xl text-emerald-600 mb-4">
                <Leaf className="h-6 w-6" />
                <span>SmartSupply</span>
              </Link>
              <p className="text-slate-500 text-sm">
                AI-powered inventory intelligence for retailers and grocery businesses.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Demand Forecasting</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Grocery Monitor</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Supplier Intel</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Documentation</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Blog / Updates</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Community</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Contact Support</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Terms of Service</Link></li>
                <li><Link href="#" className="text-sm text-slate-500 hover:text-emerald-600 transition">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-slate-200">
            <p className="text-slate-400 text-sm">© {new Date().getFullYear()} SmartSupply AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
