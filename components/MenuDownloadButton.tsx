"use client";

import React from "react";

const MenuDownloadButton = () => {
  const handleDownloadAndView = () => {
    const pdfUrl = "/buffet-menu-2026.pdf";
    
    // 1. Force the Download Prompt
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "Fozia-Kitchen-Buffet-Menu-2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 2. Open in New Tab for viewing
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="mb-8 text-right flex flex-col items-end gap-2">
      <button
        onClick={handleDownloadAndView}
        className="inline-flex items-center gap-2 border border-[#C60151] text-[#C60151] px-6 py-2 rounded-full hover:bg-[#C60151] hover:text-white transition-all font-medium shadow-sm hover:shadow-md cursor-pointer"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
          <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
          <path d="M10 9H8"/>
          <path d="M16 13H8"/>
          <path d="M16 17H8"/>
        </svg>
        View & Download Full Menu (PDF)
      </button>
      <p className="text-xs text-gray-500 mr-2 italic">Starts download & opens preview</p>
    </div>
  );
};

export default MenuDownloadButton;