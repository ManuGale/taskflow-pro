import { MenuIcon, MoonIcon, SettingsIcon } from "lucide-react";
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-black text-white px-4 py-3 shadow">
      <div className="flex items-center gap-2">
        <MenuIcon className="w-5 h-5" strokeWidth={3} />
        <span className="font-semibold">TaskFlow Pro 🚀</span>
      </div>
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
  );
}
