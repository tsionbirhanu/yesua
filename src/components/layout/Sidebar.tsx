"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Heart, 
  User, 
  Store, 
  ListChecks, 
  PackageCheck, 
  ShieldCheck, 
  Users, 
  BarChart3, 
  Wallet,
  LogOut,
  ChevronRight
} from 'lucide-react';

type Role = 'buyer' | 'seller' | 'agent' | 'admin';

interface SidebarProps {
  role: Role;
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const pathname = usePathname();

  const menuItems: Record<Role, { label: string; href: string; icon: any }[]> = {
    buyer: [
      { label: 'Dashboard', href: '/dashboard/buyer', icon: LayoutDashboard },
      { label: 'My Orders', href: '/dashboard/buyer/orders', icon: ShoppingBag },
      { label: 'Favorites', href: '/dashboard/buyer/favorites', icon: Heart },
      { label: 'Profile', href: '/dashboard/buyer/profile', icon: User },
    ],
    seller: [
      { label: 'Dashboard', href: '/dashboard/seller', icon: LayoutDashboard },
      { label: 'My Products', href: '/dashboard/seller/products', icon: Store },
      { label: 'My Orders', href: '/dashboard/seller/orders', icon: ShoppingBag },
      { label: 'Verification', href: '/dashboard/seller/verification', icon: ShieldCheck },
      { label: 'Profile', href: '/dashboard/seller/profile', icon: User },
    ],
    agent: [
      { label: 'Dashboard', href: '/dashboard/agent', icon: LayoutDashboard },
      { label: 'My Sellers', href: '/dashboard/agent/sellers', icon: Users },
      { label: 'Products', href: '/dashboard/agent/products', icon: Store },
      { label: 'Orders', href: '/dashboard/agent/orders', icon: ShoppingBag },
      { label: 'Earnings', href: '/dashboard/agent/earnings', icon: Wallet },
      { label: 'Verification', href: '/dashboard/agent/verification', icon: ShieldCheck },
      { label: 'Profile', href: '/dashboard/agent/profile', icon: User },
    ],
    admin: [
      { label: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
      { label: 'Verifications', href: '/dashboard/admin/verifications', icon: ShieldCheck },
      { label: 'Users', href: '/dashboard/admin/users', icon: Users },
      { label: 'Products', href: '/dashboard/admin/products', icon: Store },
      { label: 'Orders', href: '/dashboard/admin/orders', icon: ShoppingBag },
    ],
  };

  const handleLogout = () => {
    localStorage.removeItem('yesua_user');
    window.location.href = '/login';
  };

  return (
    <div className="w-72 bg-white border-r border-gray-100 flex flex-col h-full overflow-y-auto">
      <div className="p-8 border-b border-gray-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#5f230c] rounded-xl flex items-center justify-center text-white font-black text-xl">Y</div>
        <span className="text-2xl font-black text-gray-900 tracking-tighter">YESUA</span>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1">
        <p className="px-4 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Navigation</p>
        {menuItems[role].map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all group ${
                isActive 
                  ? 'bg-[#5f230c] text-white shadow-lg shadow-[#5f230c]/20' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-900'} />
                <span className="font-bold text-sm">{item.label}</span>
              </div>
              {isActive && <ChevronRight size={14} className="opacity-50" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-gray-100">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-colors font-bold text-sm"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

