import React from 'react';

interface PropertyAboutProps {
  description: string;
}

const PropertyAbout: React.FC<PropertyAboutProps> = ({ description }) => {
  return (
    <div className="mb-12">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 bg-[#D4755B] rounded-full" />
        <h2 className="font-syne text-2xl text-[#0F172A]">
          About The Property
        </h2>
      </div>

      {/* Description */}
      <div className="space-y-4">
        {(description || 'No description has been provided for this property yet.')
          .split('\n\n')
          .filter(Boolean)
          .map((paragraph, index) => (
          <p 
            key={index}
            className="font-manrope font-extralight text-base text-[#64748B] leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};

export default PropertyAbout;
