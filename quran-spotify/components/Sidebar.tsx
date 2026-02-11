import Link from "next/link";
import { Home, Search, Library } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-black p-4 hidden md:flex flex-col gap-y-4 h-full">
      <div className="bg-neutral-900 rounded-lg p-4 flex flex-col gap-y-4">
        <Link href="/" className="flex items-center gap-x-4 hover:text-white transition text-neutral-400 font-medium cursor-pointer">
          <Home size={24} />
          <p>الرئيسية</p>
        </Link>
        <div className="flex items-center gap-x-4 hover:text-white transition text-neutral-400 font-medium cursor-pointer">
          <Search size={24} />
          <p>بحث</p>
        </div>
      </div>
      <div className="bg-neutral-900 rounded-lg p-4 flex-1">
        <div className="flex items-center gap-x-4 text-neutral-400 font-medium mb-4">
            <Library size={24} />
            <p>مكتبتك</p>
        </div>
        <div className="text-sm text-neutral-500">
            قريباً...
        </div>
      </div>
    </aside>
  );
}
