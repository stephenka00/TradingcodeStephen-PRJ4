import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { DragHandleHorizontalIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import SearchCoin from "../Search/SearchCoin";

const Navbar = () => {
  const { auth } = useSelector((store) => store);
  const isVerified = auth.user?.twoFactorAuth?.enabled;

  return (
    <div className="h-16 px-4 md:px-8 border-b border-white/5 bg-[#0b0e11]/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between gap-4 transition-all">
      
      {/* LEFT*/}
      <div className="flex items-center gap-4 shrink-0">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <DragHandleHorizontalIcon className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0 bg-[#0b0e11] border-r border-white/5 shadow-2xl">
            <div className="p-6">
              <SheetHeader className="border-b border-white/5 pb-4">
                <SheetTitle className="text-left flex items-center gap-2">
                   <div className="p-1.5 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/20">
                      <img src="https://cdn.pixabay.com/photo/2021/04/30/16/47/binance-logo-6219389_1280.png" className="w-5 h-5 brightness-0 invert" alt="logo" />
                   </div>
                   <span className="text-xl font-black text-white tracking-tight">Stephen<span className="text-orange-500">Trade</span></span>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6"><Sidebar /></div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo  */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-1.5 bg-orange-500 rounded-lg shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
             <img src="https://cdn.pixabay.com/photo/2021/04/30/16/47/binance-logo-6219389_1280.png" className="w-5 h-5 brightness-0 invert" alt="logo" />
          </div>
          <span className="font-black text-xl text-white tracking-tighter hidden sm:block">
            Stephen<span className="text-orange-500">Trade</span>
          </span>
        </div>
      </div>

      {/* CENTER */}
      <div className="hidden lg:flex flex-1 max-w-[460px] items-center border border-white/10 rounded-full px-4 py-1.5 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all group">
        <MagnifyingGlassIcon className="mr-3 h-5 w-5 text-slate-500 group-hover:text-orange-500 transition-colors" />
        <div className="w-full text-sm">
           <SearchCoin />
        </div>
        <div className="ml-2 px-1.5 py-0.5 rounded border border-white/10 text-[10px] text-slate-500 font-bold uppercase">
          Ctrl K
        </div>
      </div>

      {/* RIGHT*/}
      <div className="flex items-center gap-3 shrink-0">
        <Button variant="ghost" size="icon" className="lg:hidden text-slate-400 hover:text-white hover:bg-white/5 rounded-full">
          <MagnifyingGlassIcon className="h-5 w-5" />
        </Button>

        {auth.user && (
          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="hidden md:flex flex-col items-end leading-tight">
              <span className="text-sm font-bold text-white uppercase tracking-wide">
                {auth.user.fullName}
              </span>
              
              {isVerified ? (
                <span className="text-[10px] text-green-500 font-medium">Verified Account</span>
              ) : (
                <span className="text-[10px] text-slate-500 font-medium italic">Unverified Account</span>
              )}
            </div>
            
            <div className={`p-0.5 rounded-full border-2 ${isVerified ? "border-green-500/50" : "border-slate-700"} transition-colors cursor-pointer`}>
              <Avatar className="h-9 w-9">
                <AvatarFallback className={`${isVerified ? "bg-orange-500" : "bg-slate-800"} text-white font-black text-sm uppercase`}>
                  {auth.user.fullName?.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;