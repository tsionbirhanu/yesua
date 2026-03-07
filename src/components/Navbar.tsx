import React from "react";
import { Search, Bell, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white border-b border-primary/5 sticky top-0 z-50">
      {/* Left Section: Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#fbbf24] rotate-45 flex items-center justify-center rounded-sm">
           <ShoppingBag size={18} className="text-white -rotate-45" />
        </div>
        <span className="font-bold text-xl tracking-tight text-primary">Handmade</span>
      </div>

      {/* Middle Section: Navigation Links */}
      <div className="flex items-center gap-8">
        <a href="#" className="relative text-primary font-bold text-sm py-2">
          Dashboard
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
        </a>
        <a href="#" className="text-muted-foreground font-medium text-sm hover:text-primary transition-colors">
          Inventory
        </a>
        <a href="#" className="text-muted-foreground font-medium text-sm hover:text-primary transition-colors">
          Orders
        </a>
      </div>

      {/* Right Section: Search & Profile */}
      <div className="flex items-center gap-6">
        <div className="relative w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary" size={16} />
          <Input 
            placeholder="Search products or orders..." 
            className="pl-10 h-10 bg-secondary/50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-primary/20 text-sm"
          />
        </div>
        
        <button className="relative p-2 text-muted-foreground hover:text-primary">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white" />
        </button>

        <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-secondary cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
            alt="User Profile" 
            className="object-cover"
          />
        </div>
      </div>
    </nav>
  );
};