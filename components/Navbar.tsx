"use client";
import { MenuIcon, MoonIcon, SettingsIcon } from "lucide-react";
import { useState } from "react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <nav className="flex justify-between items-center bg-black text-white px-4 py-3 shadow">
        <div className="flex items-center gap-2">
          <MenuIcon
            className="w-5 h-5"
            strokeWidth={3}
            onClick={handleToggle}
          />
          <span className="font-semibold">TaskFlow Pro 🚀</span>
        </div>

        <div></div>

        <div className="flex items-center gap-2">
          <SettingsIcon
            className="w-5 h-5 hover:text-gray-400 cursor-pointer transition-colors"
            strokeWidth={3}
          />
          <MoonIcon
            className="w-5 h-5 hover:text-gray-400 cursor-pointer transition-colors"
            strokeWidth={3}
          />
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-60 bg-black transition-transform 
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      ></div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
