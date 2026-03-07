"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import DashboardTopbar from './DashboardTopbar';
import LoadingSpinner from '../ui/LoadingSpinner';

interface DashboardLayoutProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, allowedRoles }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('yesua_user');
    if (!storedUser) {
      router.push('/login');
      return;
    }

    const userData = JSON.parse(storedUser);
    if (allowedRoles && !allowedRoles.includes(userData.role)) {
      router.push(`/dashboard/${userData.role}`);
      return;
    }

    setUser(userData);
    setLoading(false);
  }, [router, allowedRoles]);

  if (loading) return <LoadingSpinner fullPage />;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:block h-full shrink-0">
        <Sidebar role={user.role} />
      </aside>

      {/* Sidebar - Mobile */}
      <div 
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      />
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white lg:hidden transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar role={user.role} />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar 
          user={user} 
          onMenuClick={() => setIsSidebarOpen(true)} 
        />
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

