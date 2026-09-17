"use client";
import { Search, Globe, Menu, CircleUserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
      <div className="mx-auto max-w-[1760px] px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#" className="text-brandAccent font-bold text-2xl tracking-tight flex items-center gap-2 focus-ring">
          airbnb
        </a>
        <button className="flex items-center gap-3 border border-gray-300 rounded-full py-2 pl-4 pr-2 shadow-sm hover:shadow-md transition-shadow focus-ring">
          <span className="text-sm font-medium border-r border-gray-300 pr-3">Anywhere</span>
          <span className="text-sm font-medium border-r border-gray-300 pr-3">Any week</span>
          <span className="text-sm text-textMuted pr-1">Add guests</span>
          <span className="bg-brandAccent text-white rounded-full p-2">
            <Search size={14} />
          </span>
        </button>
        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:block text-sm font-medium rounded-full px-3 py-2 hover:bg-gray-100 focus-ring">
            Become a host
          </a>
          <button aria-label="Language and region" className="p-2 rounded-full hover:bg-gray-100 focus-ring">
            <Globe size={18} />
          </button>
          <button
            aria-label="Main menu"
            className="flex items-center gap-2 border border-gray-300 rounded-full p-1.5 pl-3 hover:shadow-md transition-shadow focus-ring"
          >
            <Menu size={16} />
            <CircleUserRound size={26} className="text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
}
