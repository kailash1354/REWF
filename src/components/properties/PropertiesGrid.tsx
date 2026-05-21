import React from 'react';
import { motion } from 'framer-motion';
import PropertyCard from './PropertyCard';
import type { Property } from '../../pages/PropertiesPage';
import { formatPrice } from '../../utils/formatPrice';

interface PropertiesGridProps {
  properties: Property[];
  viewMode?: 'grid' | 'list';
  savedPropertyIds?: string[];
  onToggleSave?: (propertyId: string) => void;
}

const PropertiesGrid: React.FC<PropertiesGridProps> = ({
  properties,
  viewMode = 'grid',
  savedPropertyIds = [],
  onToggleSave,
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Properties Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 mb-12'
            : 'flex flex-col gap-6 mb-12'
        }
      >
        {properties.map((property) => (
          <motion.div key={property._id} variants={item}>
            <PropertyCard
              id={property._id}
              image={property.image?.[0] || null}
              name={property.title}
              price={formatPrice(property.price)}
              location={property.location}
              beds={property.beds}
              baths={property.baths}
              sqft={property.sqft}
              badge={
                property.availability === 'sold' ? 'SOLD' :
                property.availability === 'rent' ? 'FOR RENT' :
                property.availability === 'sale' ? 'FOR SALE' :
                property.availability?.toUpperCase()
              }
              tags={property.type ? [property.type] : []}
              isSaved={savedPropertyIds.includes(property._id)}
              onToggleSave={onToggleSave}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default PropertiesGrid;
