import React from "react";
import Image from "next/image";

const HygieneBadge = () => {
  return (
    <div className="w-full py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto bg-white rounded-lg shadow-lg p-8 transition-transform duration-300 hover:scale-105 border border-gray-100">
          <div className="flex flex-col items-center gap-4">
            {/* Design-matched Header */}
            <h2 className="text-xl font-bold text-center text-[#C60151] uppercase tracking-wider">
              Food Safety & Quality
            </h2>
            
            <div className="w-full flex justify-center py-2">
              <a 
                href="https://ratings.food.gov.uk/business/1551161/fozias-kitchen" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="transition-opacity duration-300 hover:opacity-80 block"
              >
                <Image 
                  src="/rating.png" 
                  alt="Food Hygiene Rating 5 - Very Good" 
                  width={240} // Increased size
                  height={96} 
                  className="h-20 md:h-24 w-auto drop-shadow-md"
                  priority={true}
                />
              </a>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 font-medium italic">
                &quot;Maintaining the highest standards for our kitchen and your events.&quot;
              </p>
              <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-tighter">
                Click badge to verify official FSA rating
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HygieneBadge;