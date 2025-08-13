"use client"

import { useState } from "react"
import { showNotification } from '@mantine/notifications';
import Sidebar from "./sidebar"
import TopNavbar from "./top-navbar"
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const router = useRouter();
  const { data: session, status } = useSession();


  const sidebarWidth = sidebarCollapsed ? "lg:pl-24" : "lg:pl-64"

  //  useEffect(() => {
  //   if (status === "loading") {
  //     return;
  //   }

  //   if (status !== "authenticated") {
  //     console.log("You're not signed in");

  //     showNotification({
  //       title: "Error",
  //       message: "You're not allowed to access this page. Permission denied!",
  //       color: "red",
  //     });
      
  //     router.push("/signin");

  //   }

  // }, [status, router]);

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className={`flex-1 min-h-screen pt-16 ${sidebarWidth} transition-all duration-300`}>
          <div className="p-4 lg:p-8 max-w-full">{children}</div>
        </main>
      </div>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
