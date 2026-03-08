"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "ai", content: "Hi! I'm SmartSupply AI. How can I help you manage your inventory or suppliers today?" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = input.trim();
        setMessages(prev => [...prev, { role: "user", content: userMessage }]);
        setInput("");
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            let aiResponse = "I can help with that. Are you looking for specific inventory reports or supplier intel?";

            const lowerInput = userMessage.toLowerCase();
            if (lowerInput.includes("stock") || lowerInput.includes("earbuds")) {
                aiResponse = "Wireless Earbuds are currently at 15 units. Based on the 7-day forecast, you will stock out in 3 days. Would you like me to draft a restock PO for 500 units?";
            } else if (lowerInput.includes("supplier") || lowerInput.includes("delay")) {
                aiResponse = "Global Electronics Ltd has a 2-day delay on shipment #892. Their current reliability score has dropped to 98%. I suggest pinging QuickSupply Logistics as an alternative backup.";
            } else if (lowerInput.includes("expiry") || lowerInput.includes("grocery")) {
                aiResponse = "You have 80 units of Fresh Bread expiring in 2 days. I recommend a 30% discount promotion today to minimize waste.";
            }

            setMessages(prev => [...prev, { role: "ai", content: aiResponse }]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <>
            {/* Floating Action Button */}
            {!isOpen && (
                <Button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl bg-emerald-600 hover:bg-emerald-700 p-0 text-white z-50 flex items-center justify-center transition-transform hover:scale-105"
                >
                    <Leaf className="w-6 h-6" />
                </Button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <Card className="fixed bottom-6 right-6 w-[350px] shadow-2xl z-50 flex flex-col h-[500px] border-slate-200">
                    <CardHeader className="p-4 border-b bg-emerald-600 text-white rounded-t-xl flex flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="bg-white p-1 rounded-full">
                                <Leaf className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <CardTitle className="text-base">SmartSupply AI</CardTitle>
                                <div className="text-xs text-emerald-100">Supply Chain Assistant</div>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-white hover:bg-emerald-700 h-8 w-8 hover:text-white"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </CardHeader>

                    <CardContent className="flex-1 p-0 overflow-hidden bg-slate-50">
                        <ScrollArea className="h-full px-4 py-4">
                            <div className="space-y-4">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                                        {msg.role === "ai" && (
                                            <Avatar className="w-8 h-8 border border-emerald-100">
                                                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-bold">AI</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div className={`text-sm py-2 px-3 rounded-2xl max-w-[80%] ${msg.role === "user"
                                                ? "bg-emerald-600 text-white rounded-tr-sm"
                                                : "bg-white text-slate-700 border border-slate-200 rounded-tl-sm shadow-sm"
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start gap-2">
                                        <Avatar className="w-8 h-8 border border-emerald-100">
                                            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-bold">AI</AvatarFallback>
                                        </Avatar>
                                        <div className="bg-white text-slate-700 border border-slate-200 py-3 px-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>

                    <CardFooter className="p-3 bg-white border-t border-slate-100">
                        <form
                            className="flex w-full items-center gap-2"
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        >
                            <Input
                                placeholder="Ask about inventory, suppliers..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="flex-1 rounded-full bg-slate-50 border-slate-200 focus-visible:ring-emerald-500"
                            />
                            <Button
                                type="submit"
                                size="icon"
                                className="rounded-full bg-emerald-600 hover:bg-emerald-700 shrink-0 h-10 w-10 text-white"
                                disabled={!input.trim() || isTyping}
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            )}
        </>
    );
}
