import React from "react";
import Image from "next/image";

const HygieneBadge = () => {
  return (
    <div className="w-full bg-white py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-2">
        {/* Subtle Label */}
        <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#154551] font-bold opacity-80">
          Food Safety & Quality
        </span>
        
        {/* The Clickable Rating Image */}
        <a 
          href="https://ratings.food.gov.uk/business/1551161/fozias-kitchen" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="transition-all duration-300 hover:scale-105 hover:opacity-90 block"
        >
          <Image 
            src="/rating.png" 
            alt="Food Hygiene Rating 5 - Very Good" 
            width={160} // Set a base width
            height={64} // Set a base height
            className="h-12 md:h-16 w-auto drop-shadow-sm"
            priority={true} // High priority because it's at the top of the homepage
          />
        </a>

        {/* Verification Text */}
        <p className="text-[10px] text-gray-400 font-medium">
          Click to view official FSA rating
        </p>
      </div>
    </div>
  );
};

export default HygieneBadge;