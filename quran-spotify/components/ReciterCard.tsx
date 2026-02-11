import Link from "next/link";
import { User } from "lucide-react";
import { Reciter } from "@/lib/api";

export default function ReciterCard({ reciter }: { reciter: Reciter }) {
  return (
    <Link href={`/reciter/${reciter.id}`} className="group p-4 bg-neutral-900 hover:bg-neutral-800 rounded-md transition duration-300 flex flex-col gap-4 cursor-pointer">
      <div className="relative aspect-square w-full bg-neutral-800 rounded-full shadow-lg flex items-center justify-center group-hover:shadow-xl transition mb-2 overflow-hidden border-2 border-transparent group-hover:border-green-500">
         <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900"></div>
         <User size={64} className="text-neutral-500 relative z-10" />
      </div>
      <div className="flex flex-col gap-1 text-center">
        <h3 className="font-bold truncate text-neutral-100">{reciter.name}</h3>
        <p className="text-sm text-neutral-400">قارئ</p>
      </div>
    </Link>
  );
}
