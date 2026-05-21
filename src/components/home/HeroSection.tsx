import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import happyHomeowner1 from '../../images/Happy Homeowners_1.jpg';
import happyHomeowner2 from '../../images/Happy Homeowners_2.jpg';
import happyHomeowner3 from '../../images/Team section.jpg';
import rightFeatureCard from '../../images/Right side feature card.jpg';

const HeroSection: React.FC = () => {
  const { settings } = useSiteSettings();
  const propertyImages = [
    happyHomeowner1,
    happyHomeowner2,
    happyHomeowner3,
    rightFeatureCard, 
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  const hero = settings.homepage;
  const heroTitle = hero?.heroTitle || 'Discover Your Dream Home with AI Intelligence';
  const highlightText = hero?.heroHighlight || '';
  const titleSegments = highlightText && heroTitle.includes(highlightText)
    ? heroTitle.split(highlightText)
    : [heroTitle, ''];

  return (
    <section className="relative overflow-hidden bg-[#F8F6F6] pb-20 pt-14 sm:pt-16 lg:pb-32 lg:pt-20">
        {/* Background decorative blurs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
          className="absolute right-0 top-14 h-48 w-48 rounded-full bg-[rgba(236,70,19,0.1)] blur-[32px] sm:h-64 sm:w-64" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -30, 0], 
            y: [0, 30, 0],
          }}
          transition={{ 
            duration: 10,
            delay: 1,
            repeat: Infinity,
            ease: "easeInOut" as const
          }}
          className="absolute bottom-24 left-[55%] hidden h-64 w-64 rounded-full bg-[rgba(254,215,170,0.2)] blur-[32px] lg:block" 
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-8 inline-flex items-center gap-3 rounded-full border border-[rgba(212,117,91,0.2)] bg-[rgba(212,117,91,0.1)] px-4 py-2 sm:mb-10">
                <div className="w-2 h-2 bg-[#D4755B] rounded-full" />
                <span className="font-manrope font-bold text-xs text-[#D4755B] uppercase tracking-wider">
                  {hero?.heroEyebrow || 'AI-Powered Real Estate'}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1 variants={itemVariants} className="mb-6 font-fraunces text-[2.85rem] leading-[1.02] text-[#111827] sm:text-[3.6rem] lg:mb-8 lg:text-[4.4rem]">
                {titleSegments[0]}
                {highlightText ? <span className="italic text-[#D4755B]">{highlightText}</span> : null}
                {titleSegments[1]}
              </motion.h1>

              {/* Description */}
              <motion.p variants={itemVariants} className="mb-10 max-w-[676px] font-manrope text-lg font-light leading-7 text-[#4b5563] sm:text-xl lg:mb-12">
                {hero?.heroDescription}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link to={hero?.primaryCtaUrl || '/properties'} className="inline-flex items-center justify-center rounded-xl bg-[#D4755B] px-6 py-4 text-center font-manrope text-base font-bold text-white shadow-[0px_10px_15px_-3px_rgba(212,117,91,0.25),0px_4px_6px_-4px_rgba(212,117,91,0.25)] transition-all hover:bg-[#B86851] hover:shadow-xl sm:px-8 sm:text-lg">
                  {hero?.primaryCtaLabel || 'Explore Properties'}
                  <span className="font-material-icons text-sm ml-2">arrow_forward</span>
                </Link>
                <Link to={hero?.secondaryCtaUrl || '/ai-hub'} className="inline-flex items-center justify-center rounded-xl border-2 border-[#d1d5db] px-6 py-4 text-center font-manrope text-base font-bold text-[#374151] transition-all hover:border-[#D4755B] hover:text-[#D4755B] sm:px-8 sm:text-lg">
                  <span className="font-material-icons text-2xl text-[#D4755B] mr-2">smart_toy</span>
                  {hero?.secondaryCtaLabel || 'AI Property Hub'}
                </Link>
              </motion.div>

              {/* Social Proof */}
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <img src={propertyImages[0]} alt="" className="w-10 h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <img src={propertyImages[1]} alt="" className="w-10 h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <img src={propertyImages[2]} alt="" className="w-10 h-10 rounded-full border-2 border-[#f8f6f6] object-cover" />
                  <div className="w-10 h-10 bg-[#111827] rounded-full border-2 border-[#f8f6f6] flex items-center justify-center">
                    <span className="font-manrope font-bold text-xs text-white">+2k</span>
                  </div>
                </div>
                <span className="font-manrope text-sm text-[#6b7280]">
                  {hero?.socialProofText}
                </span>
              </motion.div>
            </motion.div>

            {/* Right - Featured Property Card */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-[0px_25px_50px_-12px_#e5e7eb]">
                <div className="relative h-[420px] sm:h-[520px] lg:h-[625px]">
                  <img
                    src={propertyImages[3]}
                    alt="Villa Serenity"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Property Info Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/90 border border-white/20 rounded-xl p-4 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)]">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-fraunces font-bold text-lg text-[#111827] mb-1">Villa Serenity</h3>
                        <p className="font-space-mono text-xs text-[#6b7280] uppercase tracking-wide">Beverly Hills, CA</p>
                      </div>
                      <div className="bg-[rgba(212,117,91,0.1)] px-2 py-1 rounded">
                        <span className="font-manrope font-bold text-xs text-[#D4755B]">AI MATCH: 98%</span>
                      </div>
                    </div>
                    <div className="border-t border-[#e5e7eb] pt-3 flex items-center justify-between">
                      <span className="font-space-mono text-sm text-[#4b5563]">$4,250,000</span>
                      <div className="flex items-center gap-4 text-[#4b5563]">
                        <div className="flex items-center gap-1">
                          <span className="font-material-icons text-xs">bed</span>
                          <span className="font-manrope text-sm">4</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-material-icons text-xs">shower</span>
                          <span className="font-manrope text-sm">3.5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default HeroSection;
