import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SignupPage = () => {
  return (
    <div className="flex min-h-screen bg-[#FFF4E6] items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-sm">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="text-3xl font-bold text-[#1A3C34] mb-6 text-center md:text-left">Signup</h1>
            
            <form className="space-y-4">
              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">Business name</Label>
                <Input placeholder="Business name" className="border-gray-200 h-10" />
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">Business type</Label>
                <Select>
                  <SelectTrigger className="h-10 text-gray-400">
                    <SelectValue placeholder="choose options" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="handicrafts">Handicrafts</SelectItem>
                    <SelectItem value="pottery">Pottery</SelectItem>
                    <SelectItem value="textiles">Textiles</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">Email</Label>
                <Input type="email" placeholder="Business email" className="border-gray-200 h-10" />
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">Phone number</Label>
                <div className="flex gap-2">
                  <Input className="w-16 h-10 px-2 text-center" defaultValue="+251" />
                  <Input className="flex-1 h-10" placeholder="9......" />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-gray-500 uppercase tracking-wide">National Id</Label>
                <div className="flex items-center gap-3">
                  <Input placeholder="Upload ID" className="h-10 text-gray-400 bg-gray-50 cursor-pointer" readOnly />
                  <span className="text-[10px] text-gray-400 uppercase">No file</span>
                </div>
              </div>

              <Button className="w-full bg-[#5D2A12] hover:bg-[#4A210E] text-white h-11 rounded-md mt-2 transition-colors">
                Create Account
              </Button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
              Already have an account? <a href="#" className="text-[#8B4513] font-semibold hover:underline">Log in</a>
            </p>
          </div>
        </div>

        {/* Right Side: Decorative Image */}
        <div className="hidden md:block md:w-1/2 relative">
          <div className="absolute inset-0 bg-white rounded-bl-[8rem] overflow-hidden">
            <img 
              src="/images/img1.png" 
              alt="Artisan" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;