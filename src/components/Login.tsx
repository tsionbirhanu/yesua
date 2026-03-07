import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const LoginPage = () => {
  return (
    <div className="flex min-h-screen bg-[#FFF4E6] items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-sm relative">
        
        {/* Left Side: Image with unique inner curve */}
        <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[500px]">
          <img 
            src="/images/img1.png" 
            alt="Artisan sewing" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* This creates the inner white scoop seen in the design */}
          <div className="hidden md:block absolute top-0 right-0 bottom-0 w-16 bg-white rounded-l-[5rem] translate-x-1" />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="text-4xl font-serif text-[#1A3C34] mb-10 text-center md:text-left">Login</h1>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-gray-500 font-normal">
                  Email or Username
                </Label>
                <Input 
                  id="email" 
                  placeholder="Sarah Doe" 
                  className="border-gray-300 rounded-md h-12" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-gray-500 font-normal">
                  Password
                </Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="border-gray-300 rounded-md h-12" 
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" className="border-gray-300" />
                  <label htmlFor="remember" className="text-xs text-gray-500 cursor-pointer">
                    Remember me
                  </label>
                </div>
                <a href="#" className="text-xs text-[#8B4513] hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button className="w-full bg-[#5D2A12] hover:bg-[#4A210E] text-white h-12 rounded-md text-lg transition-colors">
                Login
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              Do not have an account?{" "}
              <a href="#" className="text-[#8B4513] font-semibold hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;