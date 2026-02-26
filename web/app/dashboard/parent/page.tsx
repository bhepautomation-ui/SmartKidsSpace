"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    Calendar,
    CreditCard,
    FileText,
    Video,
    TrendingUp,
    Heart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ParentDashboard() {
    // In a real app, we'd get the child ID from the parent's account link
    // For now, listing all of the students for this parent (mocking parent ID for query)
    const students = useQuery(api.students.listAllStudents);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center text-white p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
                <div>
                    <h2 className="text-3xl font-bold leading-tight">Welcome back, Parent!</h2>
                    <p className="text-blue-100 mt-1">Keep track of your child's growth and daily joy.</p>
                </div>
                <div className="hidden md:block">
                    <Heart className="h-16 w-16 text-blue-200/50" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-none shadow-sm bg-white dark:bg-slate-800">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <TrendingUp className="mr-2 h-5 w-5 text-indigo-500" />
                            Development Hub
                        </CardTitle>
                        <CardDescription>Visualizing your child's 4-pillar progress.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 flex flex-col items-center">
                                <span className="text-xs font-bold text-orange-600 uppercase mb-1">ASAH</span>
                                <span className="text-2xl font-bold">85%</span>
                            </div>
                            <div className="p-4 rounded-xl bg-pink-50 border border-pink-100 flex flex-col items-center">
                                <span className="text-xs font-bold text-pink-600 uppercase mb-1">ASIH</span>
                                <span className="text-2xl font-bold">92%</span>
                            </div>
                            <div className="p-4 rounded-xl bg-green-50 border border-green-100 flex flex-col items-center">
                                <span className="text-xs font-bold text-green-600 uppercase mb-1">ASUH</span>
                                <span className="text-2xl font-bold">78%</span>
                            </div>
                            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex flex-col items-center">
                                <span className="text-xs font-bold text-blue-600 uppercase mb-1">TEMPA</span>
                                <span className="text-2xl font-bold">88%</span>
                            </div>
                        </div>
                        <Button className="w-full bg-slate-900 text-white hover:bg-slate-800">
                            View Full Growth Report
                        </Button>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white dark:bg-slate-800">
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Video className="mr-2 h-5 w-5 text-rose-500" />
                            Live CCTV Access
                        </CardTitle>
                        <CardDescription>Secure, real-time look into the classroom.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="aspect-video bg-slate-100 dark:bg-slate-900 rounded-xl flex flex-col items-center justify-center text-slate-500 text-sm overflow-hidden relative group">
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-medium bg-rose-600 px-4 py-2 rounded-full flex items-center">
                                    <Video className="mr-2 h-4 w-4" /> Start Streaming
                                </span>
                            </div>
                            <Video className="h-10 w-10 mb-2 opacity-20" />
                            <p>Classroom: Explorers 1</p>
                            <p className="text-[10px] mt-1 text-slate-400 italic">Streaming active (07:00 - 17:00)</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:border-blue-200 transition-colors cursor-pointer border-slate-100">
                    <CardHeader className="pb-2">
                        <Calendar className="h-6 w-6 text-blue-500 mb-2" />
                        <CardTitle className="text-base">Daily Journals</CardTitle>
                    </CardHeader>
                </Card>
                <Card className="hover:border-emerald-200 transition-colors cursor-pointer border-slate-100">
                    <CardHeader className="pb-2">
                        <CreditCard className="h-6 w-6 text-emerald-500 mb-2" />
                        <CardTitle className="text-base">Bills & Payments</CardTitle>
                    </CardHeader>
                </Card>
                <Card className="hover:border-amber-200 transition-colors cursor-pointer border-slate-100">
                    <CardHeader className="pb-2">
                        <Heart className="h-6 w-6 text-amber-500 mb-2" />
                        <CardTitle className="text-base">Safety Logs</CardTitle>
                    </CardHeader>
                </Card>
            </div>
        </div>
    );
}
