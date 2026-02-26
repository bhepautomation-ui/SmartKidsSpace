"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    Building,
    Users,
    GraduationCap,
    AlertCircle
} from "lucide-react";

export default function AdminDashboard() {
    const students = useQuery(api.students.listAllStudents);
    const lowStockItems = useQuery(api.inventory.getLowStockItems);

    // Mock for room & staff for now, since we haven't implemented specific room tracking or staff list logic yet
    const stats = [
        { name: "Active Students", value: students?.length.toString() ?? "...", icon: Users, color: "text-blue-600" },
        { name: "Staff Present", value: "12", icon: GraduationCap, color: "text-indigo-600" },
        { name: "Available Rooms", value: "8", icon: Building, color: "text-purple-600" },
        { name: "Low Stock Items", value: lowStockItems?.length.toString() ?? "...", icon: AlertCircle, color: "text-rose-600" },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-medium text-slate-800 dark:text-white">Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                            <div className="flex items-center">
                                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-700">
                                    <Icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.name}</p>
                                    <p className="text-2xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-medium text-slate-800 dark:text-white mb-4">Recent Enrollments</h3>
                    <div className="space-y-4">
                        {students && students.slice(0, 5).map((s: any) => (
                            <div key={s._id} className="flex justify-between items-center border-b border-slate-50 dark:border-slate-700 pb-2 last:border-0">
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-slate-200">{s.name}</p>
                                    <p className="text-xs text-slate-500">{s.ageGroup} Age Group • {s.classRoom}</p>
                                </div>
                                <p className="text-xs text-slate-400">{s.enrollmentDate}</p>
                            </div>
                        ))}
                        {(!students || students.length === 0) && <p className="text-sm text-slate-500 italic text-center py-4">No recent enrollments found.</p>}
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-medium text-slate-800 dark:text-white mb-4">Inventory Alerts</h3>
                    <div className="space-y-4">
                        {lowStockItems && lowStockItems.map((item: any) => (
                            <div key={item._id} className="flex justify-between items-center border-b border-slate-50 dark:border-slate-700 pb-2 last:border-0 text-red-600">
                                <div>
                                    <p className="p-1 rounded-md mb-1">{item.itemName}</p>
                                </div>
                                <p className="text-xs font-bold font-white">{item.currentStock} {item.unit} left</p>
                            </div>
                        ))}
                        {(!lowStockItems || lowStockItems.length === 0) && <p className="text-sm text-green-600 italic text-center py-4">All stocks are sufficient.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
