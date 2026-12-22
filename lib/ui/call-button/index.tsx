"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CallButton() {
  const [mounted, setMounted] = useState(false);
  const phoneNumber = "917022369696"; // Replace with your phone number
  const telUrl = `tel:+${phoneNumber}`;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Link
      href={telUrl}
      className="fixed bottom-24 right-8 z-40 group"
      aria-label="Call us"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-blue-500 rounded-full  opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-lg"></div>

      {/* Button */}
      <div className="relative w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer  border-white border-4">
        {/* Phone Icon */}
<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 512 512">
  <defs>
  </defs>
  <path className="st0" fill="#06e"    fillRule= "evenodd"  d="M256,0c141.4,0,256,114.6,256,256s-114.6,256-256,256S0,397.4,0,256,114.6,0,256,0h0Z"/>
  <path className="st1"   fill="#fff" d="M334.1,399c-24.7-4.4-49-15.7-70.3-28.7-24.6-15-47.6-33.8-67.9-54.2s-39.1-43.3-54.2-67.9c-13-21.3-24.3-45.6-28.7-70.3-1-5.5-.7-11.2.9-16.6,1.7-5.3,4.7-10.1,8.7-14.1l32.5-32.5c3.2-3.2,8.3-3.2,11.5,0l58.5,58.5c3.1,3.2,3.1,8.3,0,11.5l-31.1,31.1c-4.6,4.5-5.2,11.7-1.4,17,12,16.6,25.4,32.2,40,46.6,14.4,14.6,30,28,46.6,40,5.2,3.8,12.4,3.2,17-1.4l31.1-31.1c1.5-1.5,3.6-2.4,5.7-2.4s4.2.8,5.7,2.4l58.5,58.5c3.1,3.2,3.1,8.3,0,11.5l-32.5,32.5c-7.9,8.2-19.4,11.8-30.6,9.6h0Z"/>
</svg>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-0 right-16 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-white
        text-[#0066aa] text-sm font-bold px-3 py-2 rounded-lg whitespace-nowrap">
          Call us
          <div className="absolute top-full right-2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
        </div>
      </div>
    </Link>
  );
}
