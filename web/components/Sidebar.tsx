"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    BarChart3,
    Users,
    ClipboardCheck,
    Package,
    FileText,
    Settings
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";

const navigation = [
    { name: "KPI Dashboard", href: "/dashboard/admin", icon: BarChart3 },
    { name: "Students", href: "/dashboard/admin/students", icon: Users },
    { name: "Approvals", href: "/dashboard/admin/approvals", icon: ClipboardCheck },
    { name: "Billing & Finance", href: "/dashboard/admin/billing", icon: FileText },
    { name: "Inventory", href: "/dashboard/admin/inventory", icon: Package },
    { name: "Staff Management", href: "/dashboard/admin/staff", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-white min-h-screen">
            <div className="flex items-center h-16 px-6 bg-slate-950 font-bold text-xl tracking-wider">
                <span className="text-blue-500 mr-2">Smart</span>KidSpace
            </div>

            <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {navigation.map((item) => {
                    const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`}
                        >
                            <Icon className={`mr-3 h-5 w-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                            {item.name}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-950">
                <div className="flex items-center">
                    <UserButton afterSignOutUrl='/sign-in' appearance={{ elements: { userButtonBox: "w-full flex justify-start" } }} />
                </div>
            </div>
        </div>
    );
}
