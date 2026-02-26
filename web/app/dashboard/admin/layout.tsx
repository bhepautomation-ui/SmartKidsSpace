import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { userId, sessionClaims } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    // Assuming metadata role from Clerk
    const role = sessionClaims?.metadata?.role as string | undefined;

    if (role !== "admin") {
        // Optionally redirect to generic dashboard or unauthorized page
        // redirect("/unauthorized");
    }

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />
            <div className="flex-1 overflow-x-hidden overflow-y-auto">
                <header className="bg-white dark:bg-gray-800 shadow-sm">
                    <div className="px-6 py-4">
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
                    </div>
                </header>
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
