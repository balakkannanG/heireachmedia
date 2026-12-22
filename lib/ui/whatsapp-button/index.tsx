"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function WhatsAppButton() {
  const [mounted, setMounted] = useState(false);
  const phoneNumber = "917022369696"; // Replace with your WhatsApp number (format: country code + number without + or spaces)
  const message = "Hi! I'm interested in your services."; // Default message
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 group"
      aria-label="Contact us on WhatsApp"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-green-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-lg "></div>
      
      {/* Button */}
      <div className="relative w-14 h-14 bg-transparent bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer ">
        {/* WhatsApp Icon */}
  <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 175.2 175.6">
  <defs>
    <linearGradient id="linear-gradient" x1="26" y1="86.4" x2="148.3" y2="86.4" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#06e"/>
      <stop offset="1" stopColor="#06f"/>
    </linearGradient>
  </defs>
  <path className="st3" fill= "#b3b3b3" d="M54.5,138.4l2.2,1.3c9.4,5.6,20.1,8.5,31.1,8.5h0c33.7,0,61.1-27.4,61.2-61.1,0-16.3-6.3-31.7-17.9-43.3-11.4-11.5-27-18-43.2-17.9-33.7,0-61.2,27.4-61.2,61.1,0,11.5,3.2,22.8,9.3,32.5l1.5,2.3-6.2,22.6,23.1-6.1ZM13.7,162l10.4-38.1c-6.4-11.2-9.8-23.8-9.8-36.8,0-40.6,33-73.6,73.6-73.6,19.7,0,38.2,7.7,52,21.6,13.9,13.9,21.5,32.4,21.5,52,0,40.6-33,73.6-73.6,73.6h0c-12.3,0-24.4-3.1-35.2-9l-39,10.2Z"/>
  <path className="st0" fill= "#fff" d="M13,161.2l10.4-38.1c-6.4-11.2-9.8-23.9-9.8-36.8,0-40.6,33-73.6,73.6-73.6,19.7,0,38.2,7.7,52,21.6,13.9,13.9,21.5,32.4,21.5,52,0,40.6-33,73.6-73.6,73.6h0c-12.3,0-24.4-3.1-35.2-9l-39,10.2Z"/>
  <path className="st2" fill= "none" d="M87.2,25.2c-33.7,0-61.2,27.4-61.2,61.1,0,11.5,3.2,22.8,9.3,32.5l1.5,2.3-6.2,22.6,23.1-6.1,2.2,1.3c9.4,5.6,20.1,8.5,31.1,8.5h0c33.7,0,61.1-27.4,61.2-61.1,0-16.2-6.4-31.8-17.9-43.3-11.4-11.5-27-18-43.2-17.9h0Z"/>
  <path className="st4" fill= "#25D366 " d="M87.2,25.2c-33.7,0-61.2,27.4-61.2,61.1,0,11.5,3.2,22.8,9.3,32.5l1.5,2.3-6.2,22.6,23.1-6.1,2.2,1.3c9.4,5.6,20.1,8.5,31.1,8.5h0c33.7,0,61.1-27.4,61.2-61.1,0-16.2-6.4-31.8-17.9-43.3-11.4-11.5-27-18-43.2-17.9Z"/>
  <path className="st1"  fill= "#fff" fillRule= "evenodd" d="M68.8,55.6c-1.4-3.1-2.8-3.1-4.1-3.2h-3.5c-1.2,0-3.2.4-4.9,2.3s-6.4,6.3-6.4,15.3,6.6,17.8,7.5,19,12.7,20.4,31.4,27.8c15.5,6.1,18.7,4.9,22.1,4.6s10.9-4.4,12.4-8.7,1.5-8,1.1-8.7-1.7-1.2-3.5-2.1-10.9-5.4-12.6-6-2.9-.9-4.1.9-4.7,6-5.8,7.2-2.1,1.4-4,.5-7.8-2.9-14.8-9.1c-5.5-4.9-9.2-10.9-10.2-12.7s-.1-2.8.8-3.8c.8-.8,1.8-2.1,2.8-3.2s1.2-1.8,1.8-3.1.3-2.3-.2-3.2-4-10-5.7-13.6"/>
</svg>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-0 right-16 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-white text-[#0066aa] text-sm font-bold bold px-3 py-2 rounded-lg whitespace-nowrap">
          Chat with us
          <div className="absolute top-full right-2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
        </div>
      </div>
    </Link>
  );
}
