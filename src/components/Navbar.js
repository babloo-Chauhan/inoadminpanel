"use client";

import React from "react";
import {
  Search,
  Folder,
  Calendar,
  MessageCircle,
  Mail,
  Bell,
  SlidersHorizontal,
  LogOut,
} from "lucide-react";

const Navbar = ({ className = "" }) => {
  return (
    <nav className={`bg-white border-b border-gray-200 shadow-sm ${className}`}>
      {/* Teal strip at the top */}
      <div className="h-1 bg-teal-500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-1">
        <div className="flex justify-between items-center h-16">
          {/* Left Section - Brand/Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              {/* Stylized logo */}
              <div className="w-8 h-8 bg-gray-800 rounded-sm flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-r-0 border-b-0 transform rotate-45"></div>
              </div>
              {/* LUCID text */}
              <span className="text-gray-800 font-semibold text-lg">LUCID</span>
            </div>
          </div>

          {/* Center Section - Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search here..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-700 placeholder-gray-400"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Right Section - Utility Icons */}
          <div className="flex items-center space-x-6 gap-4">
            {/* Folder Icon */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors space-x-1">
              <Folder className="w-5 h-5" />
            </button>
            {/* Calendar Icon */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <Calendar className="w-5 h-5" />
            </button>
            {/* Chat Bubbles Icon */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
            {/* Mail Icon with notification dot */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors relative">
              <Mail className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full"></div>
            </button>
            {/* Bell Icon with notification dot */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors relative">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full"></div>
            </button>
            {/* Settings/Filter Icon */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            {/* Logout Icon */}
            <button className="text-gray-600 hover:text-gray-800 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
