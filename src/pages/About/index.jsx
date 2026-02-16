import { useState, useEffect } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import { Globe, Users, Shield, Award, BookOpen, Target, Heart, X, ZoomIn } from 'lucide-react';

const OurLegacy = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedImage]);

  const milestones = [
    {
      year: "2010-2015",
      title: "Medical Training Excellence",
      description: "Completed comprehensive medical training in Cuba's prestigious healthcare education system",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      year: "2015-2020",
      title: "Clinical Practice & Leadership",
      description: "Served as Consultant Family Physician while advancing healthcare policy initiatives",
      icon: <Heart className="w-6 h-6" />
    },
    {
      year: "2020-2024",
      title: "National Health Policy Impact",
      description: "Led strategic initiatives within Division of Primary Health Care and Family Health",
      icon: <Target className="w-6 h-6" />
    },
    {
      year: "2025",
      title: "Altura Health Strategies Founded",
      description: "Established to bridge policy expertise with practical healthcare implementation",
      icon: <Award className="w-6 h-6" />
    }
  ];

  const workImages = [
    // Primary work images
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.16 (1).jpeg", alt: "Team collaboration" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.16.jpeg", alt: "Healthcare delivery" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.17 (1).jpeg", alt: "Community health" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.17 (2).jpeg", alt: "Policy workshop" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.17.jpeg", alt: "Field work" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.18 (1).jpeg", alt: "Training session" },
    // Additional work documentation
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.18.jpeg", alt: "Healthcare initiative" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.08.18 (2).jpeg", alt: "Community engagement" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.09.26.jpeg", alt: "Project documentation" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.09.52.jpeg", alt: "Impact assessment" },
    { src: "/altura-strategies/images/WhatsApp Image 2026-02-07 at 17.13.44.jpeg", alt: "Strategic planning" },
    // Event documentation
    { src: "/altura-strategies/images/event1.jpeg", alt: "Event - Healthcare forum" },
    { src: "/altura-strategies/images/event2.jpeg", alt: "Event - Community gathering" },
    // Additional documentation
    { src: "/altura-strategies/images/oda2.jpeg", alt: "Dr. Oda Conny Mirimo - Leadership moment" },
    { src: "/altura-strategies/images/backgroundpic.jpeg", alt: "Healthcare landscape" }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-950 font-jakarta">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 pt-24 md:pt-32 pb-12 md:pb-16 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 md:mb-6">
          Our Legacy
        </h1>
        <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6 md:mb-8"></div>
        <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed">
          A journey from clinical excellence to public health leadership, bringing global expertise
          to transform African healthcare delivery.
        </p>
      </div>

      {/* Founder Profile Section */}
      <div id="founder-profile" className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <GlassSurface className="p-6 md:p-10 lg:p-12 border border-white/10 hover:border-white/20 transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Founder Photo */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative overflow-hidden rounded-2xl border-2 border-white/10 group-hover:border-teal-500/30 transition-all duration-500">
                  <img 
                    src="/altura-strategies/images/oda1.jpeg" 
                    alt="Dr. Oda Conny Mirimo - Founder"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60"></div>
                </div>
              </div>

              {/* Founder Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3">
                    Dr. Oda Conny Mirimo
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-4 py-2 bg-teal-500/10 border border-teal-500/30 text-teal-400 text-sm font-semibold rounded-lg">
                      Founder & Lead Consultant
                    </span>
                    <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold rounded-lg">
                      Family Physician
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-teal-500/20">
                      <Globe className="text-teal-400 w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Global Medical Training</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Cuba-trained Consultant Physician with extensive international healthcare experience
                        and deep understanding of diverse health systems.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                      <Users className="text-blue-400 w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Policy Leadership</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Former leadership within the Division of Primary Health Care and Family Health, 
                        bridging clinical practice with high-level public health policy.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-teal-500/20">
                      <Shield className="text-teal-400 w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">Proven Track Record</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        15+ years of experience working with National Government, County Governments, 
                        and international NGOs across Africa.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-teal-400 mb-1">15+</div>
                    <p className="text-gray-500 text-xs md:text-sm">Years</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">50+</div>
                    <p className="text-gray-500 text-xs md:text-sm">Projects</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-teal-400 mb-1">10+</div>
                    <p className="text-gray-500 text-xs md:text-sm">Countries</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassSurface>
        </div>
      </div>

      {/* Curved Loop Separator */}
      <div className="relative z-10 py-12 md:py-16">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ GLOBAL PERSPECTIVE ✦ POLICY FORMULATION ✦ "
          className="opacity-30"
          curveAmount={80}
        />
      </div>

      {/* Journey Timeline */}
      <div id="the-journey" className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              The Journey
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-6"></div>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
              From medical training to transformative healthcare leadership
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className="relative group"
              >
                {/* Timeline connector */}
                {index !== milestones.length - 1 && (
                  <div className="absolute left-8 md:left-10 top-full w-0.5 h-6 md:h-8 bg-gradient-to-b from-teal-500/50 to-transparent hidden sm:block"></div>
                )}
                
                <GlassSurface className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="flex items-start gap-4 md:gap-6">
                    {/* Icon */}
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:border-teal-500/30 transition-all duration-300">
                      <div className="text-teal-400">
                        {milestone.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold rounded-lg">
                          {milestone.year}
                        </span>
                        <h3 className="text-base md:text-lg lg:text-xl font-bold text-white">
                          {milestone.title}
                        </h3>
                      </div>
                      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </GlassSurface>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Work in Action - Apple Events Style */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 border-t border-white/5 pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
              Our Work in Action
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6"></div>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              Making a difference in healthcare delivery across African communities
            </p>
          </div>

          {/* Apple-Style Event Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {workImages.map((image, index) => (
              <div 
                key={index}
                className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-[#1d1d1f] border border-white/10 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                {/* Card Image */}
                <div className="relative h-3/5 overflow-hidden">
                  <img 
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover border border-white/5"
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Card Content */}
                <div className="p-6 md:p-8">
                  {/* Date */}
                  <div className="text-zinc-500 text-xs font-medium mb-2">
                    {index < 6 ? '2024' : '2025'}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-white text-lg md:text-xl font-semibold mb-2 line-clamp-2">
                    {image.alt}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
                    {index < 6 ? 'Healthcare initiative showcasing community engagement and strategic planning' : 'Strategic healthcare delivery with measurable impact'}
                  </p>
                  
                  {/* Call to Action */}
                  <div className="flex items-center justify-between">
                    <span className="text-[#0066cc] text-sm font-medium hover:text-[#0052cc] transition-colors duration-200 cursor-pointer">
                      View Details →
                    </span>
                    <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white/60" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div id="our-values" className="relative z-10 px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 border-t border-white/5 pt-16 md:pt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Our Values
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-6"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <GlassSurface className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 border border-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                <Heart className="text-teal-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Compassion</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every decision guided by genuine care for community health and wellbeing
              </p>
            </GlassSurface>

            <GlassSurface className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 border border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                <Award className="text-blue-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Excellence</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Commitment to highest standards in healthcare delivery and policy implementation
              </p>
            </GlassSurface>

            <GlassSurface className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 text-center group sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 border border-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                <Target className="text-teal-400 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Innovation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Pioneering solutions that bridge global best practices with local realities
              </p>
            </GlassSurface>
          </div>
        </div>
      </div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 py-12 border-t border-white/5">
        <CurvedLoop
          marqueeText="FAMILY MEDICINE ✦ PUBLIC HEALTH ✦ CAPACITY BUILDING ✦ "
          className="opacity-60"
          curveAmount={60}
        />
      </div>

      {/* Improved Image Modal with Scrolling */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-zinc-950/98 backdrop-blur-xl z-50 overflow-y-auto animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          {/* Scrollable Container */}
          <div className="min-h-screen flex items-center justify-center p-4 py-20">
            {/* Modal Content */}
            <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
              <img 
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto rounded-2xl border-2 border-white/20 shadow-2xl max-h-none"
              />
              
              {/* Image Caption */}
              <div className="mt-4 px-4">
                <p className="text-white text-base md:text-lg font-medium text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3">
                  {selectedImage.alt}
                </p>
              </div>
            </div>
          </div>

          {/* Large, Clear Close Button - Fixed position */}
          <button 
            className="fixed top-4 right-4 md:top-8 md:right-8 w-14 h-14 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 group z-10"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
          </button>

          {/* Click anywhere hint - Also fixed */}
          <div className="fixed bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white text-sm font-medium z-10">
            Click anywhere to close • Scroll to see full image
          </div>
        </div>
      )}
    </div>
  );
};

export default OurLegacy;