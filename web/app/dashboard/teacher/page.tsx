"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    Clock,
    Utensils,
    Moon,
    Smile,
    MessageSquare,
    ClipboardCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TeacherDashboard() {
    const students = useQuery(api.students.listAllStudents);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Teacher Dashboard</h2>
                    <p className="text-slate-500">Manage daily logs and child assessments.</p>
                </div>
                <div className="flex space-x-2">
                    <Button variant="outline" className="text-slate-600">
                        <MessageSquare className="mr-2 h-4 w-4" /> Broadcast
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students?.map((student) => (
                    <Card key={student._id} className="hover:shadow-md transition-shadow cursor-pointer border-slate-200">
                        <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold mr-4">
                                {student.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <CardTitle className="text-lg">{student.name}</CardTitle>
                                <p className="text-xs text-slate-500">{student.classRoom} • {student.ageGroup} th</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col space-y-2 mt-2">
                                <Button size="sm" variant="default" className="w-full bg-blue-600">
                                    <Utensils className="mr-2 h-4 w-4" /> Log Daily Activity
                                </Button>
                                <Button size="sm" variant="outline" className="w-full text-indigo-600 border-indigo-100 bg-indigo-50 hover:bg-indigo-100">
                                    <ClipboardCheck className="mr-2 h-4 w-4" /> Start Assessment
                                </Button>
                            </div>
                            <div className="flex justify-between items-center mt-4 text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                                <span>Mood: Happy</span>
                                <span>Last Meal: 12:00</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {(!students || students.length === 0) && (
                    <p className="col-span-full py-12 text-center text-slate-500 italic bg-white rounded-xl border border-dashed">
                        No students assigned to you yet.
                    </p>
                )}
            </div>
        </div>
    );
}
