"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    Plus,
    Search,
    MoreHorizontal,
    User,
    Mail,
    Phone,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button"; // Assuming shadcn UI
import { Input } from "@/components/ui/input";

export default function StudentsAdminPage() {
    const students = useQuery(api.students.listAllStudents);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-tight">Students</h2>
                    <p className="text-slate-500">Manage student records and onboarding.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Student
                </Button>
            </div>

            <div className="flex items-center space-x-2 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search students by name..."
                        className="pl-10 border-slate-200 focus:ring-blue-500"
                    />
                </div>
                <Button variant="outline" className="text-slate-600 border-slate-200">
                    <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Student Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Age Group</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Classroom</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Parent/Guardian</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {students?.map((student) => (
                            <tr key={student._id} className="hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase">
                                            {student.name.charAt(0)}
                                        </div>
                                        <div className="ml-3">
                                            <p className="font-semibold text-slate-800 dark:text-slate-200">{student.name}</p>
                                            <p className="text-xs text-slate-500 uppercase">{student.gender === 'L' ? 'Male' : 'Female'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{student.ageGroup} th</td>
                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{student.classRoom}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center text-sm text-slate-600">
                                        <User className="h-3 w-3 mr-1" /> Guardian
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        Active
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {(!students || students.length === 0) && (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-500 italic">
                                    No students enrolled yet. Start by adding a new student.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
