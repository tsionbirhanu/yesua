import Link from "next/link";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
      <div className="flex items-center justify-between bg-white/90 backdrop-blur-sm rounded-full px-5 py-3 shadow-sm">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#5D2A12] rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">YA</span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-sm text-gray-700 hover:text-[#5D2A12] transition-colors font-medium">
            Products
          </Link>
          <Link href="/about" className="text-sm text-gray-700 hover:text-[#5D2A12] transition-colors font-medium">
            About us
          </Link>
        </div>

        {/* Auth buttons */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="outline" className="rounded-full border-gray-300 text-gray-700 hover:border-[#5D2A12] hover:text-[#5D2A12] text-sm h-9 px-5">
              Login
            </Button>
          </Link>
          <Link href="/register">
            <Button className="rounded-full bg-[#5D2A12] hover:bg-[#4A210E] text-white text-sm h-9 px-5">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;