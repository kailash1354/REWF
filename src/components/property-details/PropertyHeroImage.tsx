import React, { useMemo, useState } from 'react';

interface PropertyHeroImageProps {
  images?: string[];
}

const fallback = 'https://images.unsplash.com/photo-1622015663381-d2e05ae91b72?w=1200';

const PropertyHeroImage: React.FC<PropertyHeroImageProps> = ({ images = [] }) => {
  const gallery = useMemo(() => (images.length ? images : [fallback]), [images]);
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const next = () => setActive((prev) => (prev + 1) % gallery.length);
  const prev = () => setActive((prev) => (prev - 1 + gallery.length) % gallery.length);

  return (
    <div className="bg-[#F2EFE9] py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-xl bg-black">
          <img
            src={gallery[active]}
            alt={`Property image ${active + 1}`}
            className="w-full aspect-[16/9] object-cover transition-all duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white w-9 h-9 rounded-full">‹</button>
          <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white w-9 h-9 rounded-full">›</button>

          <button
            onClick={() => setFullscreen(true)}
            className="absolute right-3 bottom-3 bg-black/60 text-white text-xs px-3 py-1.5 rounded"
          >
            Fullscreen
          </button>
        </div>

        {gallery.length > 1 && (
          <div className="mt-4 grid grid-cols-5 sm:grid-cols-8 gap-2">
            {gallery.map((image, index) => (
              <button
                key={`${image}-${index}`}
                onClick={() => setActive(index)}
                className={`relative rounded-lg overflow-hidden border ${active === index ? 'border-[#D4755B]' : 'border-[#E6E0DA]'}`}
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full aspect-square object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      {fullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button onClick={() => setFullscreen(false)} className="absolute top-4 right-4 text-white text-2xl">×</button>
          <button onClick={prev} className="absolute left-4 text-white text-3xl">‹</button>
          <img src={gallery[active]} alt="Fullscreen property" className="max-h-[90vh] max-w-[90vw] object-contain" />
          <button onClick={next} className="absolute right-4 text-white text-3xl">›</button>
        </div>
      )}
    </div>
  );
};

export default PropertyHeroImage;
