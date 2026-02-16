import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import FallingText from '../../components/ui/FallingText';
import { Link } from 'react-router-dom';
import { Globe, Users, Shield, MoveRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const [triggerFallingText, setTriggerFallingText] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const heroRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const values = ['Cuba-Trained Excellence', 'Policy Leadership', 'Strategic Implementation', 'Clinical Innovation'];

  const pastEvents = [
    {
      id: 1,
      title: "2nd Nairobi Health Scientific Conference",
      theme: "Advancing Universal Health Coverage (UHC) Towards Attainment of Sustainable Development Goals 2030 for Nairobi",
      date: "Thursday, November 6, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Argyle Grand Hotel, Nairobi",
      role: "Breakout Session Speaker",
      session: "Bridging Primary Healthcare Gaps Through County-Led Partnerships",
      image: "/altura-strategies/images/event1.jpeg"
    },
    {
      id: 2,
      title: "2nd Nairobi Health Scientific Conference",
      theme: "Championing evidence-based advocacy (CEBA) for PHC-RMNCAH+N - the national experience",
      date: "Wednesday, November 5, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Argyle Grand Hotel, Nairobi",
      role: "Panel Moderator",
      session: "Evidence-Based Advocacy Panel",
      image: "/altura-strategies/images/event2.jpeg"
    }
  ];

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = heroRef.current?.offsetHeight || 800;

      if (scrollPosition > heroHeight * 0.3 && !triggerFallingText && !isTouch) {
        setTriggerFallingText(true);
      }
    };

    // Handle ESC key to close modal
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null);
      }
    };

    // Handle horizontal scroll for events
    const handleHorizontalScroll = () => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const scrollLeft = container.scrollLeft;
        const cardWidth = 380; // Updated card width
        const gap = 24; // Updated gap (gap-6 = 1.5rem = 24px)
        
        // Calculate which card is most visible
        const cardTotalWidth = cardWidth + gap;
        const index = Math.round(scrollLeft / cardTotalWidth);
        setCurrentEventIndex(Math.max(0, Math.min(index, pastEvents.length - 1)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleEscape);
    
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleHorizontalScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleEscape);
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleHorizontalScroll);
      }
    };
  }, [triggerFallingText, isTouch, selectedImage, pastEvents.length]);

  return (
    <>
      {/* Scoped styles for scrollbar hiding */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      <div className="relative min-h-screen font-jakarta bg-zinc-950">
        {/* Hero Section */}
        <div className="relative min-h-screen">
          {/* Hero Background - Clean Professional Overlay */}
          <div className="hero-background fixed inset-0 z-0  ">
            <img
              src="/altura-strategies/images/backpage2.jpeg"
              alt="Nairobi Skyline"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Professional Dark Overlay - Reduced for better visibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/65 via-zinc-950/85 to-zinc-950/50" />
          </div>

          {/* Hero Content */}
          <div ref={heroRef} className="hero-content relative z-10 min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12">
            <div className="text-center space-y-10 sm:space-y-14 max-w-6xl mx-auto">
              {/* Clean, Professional Logo Treatment */}
              <div className="hero-logo space-y-5 mt-15 lg:mt-0">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-jakarta font-bold tracking-tight text-white leading-none">
                  ALTURA
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl font-jakarta font-normal text-teal-400 tracking-wider uppercase">
                  Health Strategies Limited
                </p>
              </div>



              {/* Professional Description */}
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed font-jakarta font-light">
                  Founded by a Cuba-trained Consultant Physician with National Government and NGO leadership experience, 
                  advancing African healthcare through strategic policy implementation and clinical excellence.
                </p>
              </div>

              {/* Clean, Professional CTAs */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-jakarta font-semibold text-base rounded-xl hover:from-teal-500 hover:to-teal-400 transition-all duration-300 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-500/30 min-w-[240px]"
                >
                  <span>Our Legacy</span>
                  <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-transparent border-2 border-teal-500/60 text-white font-jakarta font-semibold text-base rounded-xl hover:bg-teal-500/10 hover:border-blue-400 transition-all duration-300 min-w-[240px]"
                >
                  <span>Strategic Partnership</span>
                  <div className="w-2 h-2 rounded-full bg-teal-400 group-hover:scale-125 transition-transform duration-300"></div>
                </Link>
              </div>

              {/* Professional Trust Indicators */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8 sm:gap-12 pt-8 pb-8 mb-8 text-sm sm:text-base text-gray-400 font-jakarta">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Global Impact</span>
                </div>
                <div className="flex items-center gap-2 ">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">Clinical Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Below Hero */}
        <div className="relative z-10 bg-zinc-950">
          {/* Values Section - Professional Grid */}
          <div id="our-core-values" className="py-24 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Our Core Values</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6"></div>
                <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto font-light">
                  The foundation of our approach to healthcare transformation across Africa
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-blue-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-500/10 to-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 border border-zinc-800 group-hover:border-teal-500/30 transition-all duration-300">
                        <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">{index + 1}</span>
                      </div>
                      <p className="text-white font-semibold text-sm sm:text-base">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strategic Focus Section - Clean Professional Cards */}
          <div id="strategic-focus-areas" className="py-24 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Strategic Focus Areas</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-6"></div>
                <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto font-light">
                  Comprehensive healthcare solutions for sustainable development
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Globe className="w-8 h-8" />,
                    title: "Policy Formulation",
                    description: "Evidence-based healthcare policy development and implementation strategies",
                    color: "teal"
                  },
                  {
                    icon: <Users className="w-8 h-8" />,
                    title: "Health Technology",
                    description: "Digital health solutions and technology integration for improved outcomes",
                    color: "blue"
                  },
                  {
                    icon: <Shield className="w-8 h-8" />,
                    title: "Supply Chain Linkages",
                    description: "Strengthening healthcare supply chains for reliable service delivery",
                    color: "teal"
                  }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-8 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300"
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                      item.color === 'teal' ? 'from-teal-500 to-teal-400' : 'from-blue-500 to-blue-400'
                    } rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                      
                    </div>
                    
                    <div className={`w-16 h-16 bg-gradient-to-br ${
                      item.color === 'teal' ? 'from-teal-500/10 to-teal-600/10' : 'from-blue-500/10 to-blue-600/10'
                    } rounded-xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-${item.color}-500/30 transition-all duration-300`}>
                      <div className={`${item.color === 'teal' ? 'text-teal-400' : 'text-blue-400'}`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Events Section - Apple Events Style */}
          <div id="recent-events" className="py-32 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
                  Recent Events
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6"></div>
                <p className="text-sm sm:text-base text-gray-400 max-w-3xl mx-auto">
                  Leading healthcare transformation through strategic partnerships and thought leadership
                </p>
              </div>

              {/* Apple-Style Horizontal Scrolling Events */}
              <div 
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide px-[8%] -mx-[8%] gap-6 pb-4 relative"
              >
                {/* Interactive dot indicator for mobile */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center gap-2 text-white/40 text-xs lg:hidden">
                  <span>{currentEventIndex + 1}/{pastEvents.length}</span>
                  <div className="flex gap-1">
                    {pastEvents.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (scrollContainerRef.current) {
                            const container = scrollContainerRef.current;
                            const cardWidth = container.children[1]?.offsetWidth || 380;
                            const gap = 24; // Gap between cards (gap-6 = 1.5rem = 24px)
                            const scrollLeft = index * (cardWidth + gap);
                            container.scrollTo({
                              left: scrollLeft,
                              behavior: 'smooth'
                            });
                          }
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentEventIndex 
                            ? 'bg-white w-6' 
                            : 'bg-white/40 hover:bg-white/60'
                        }`}
                        aria-label={`Go to event ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
                
                {pastEvents.map((event, index) => (
                  <div
                    key={event.id}
                    className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-[#1d1d1f] border border-white/10 hover:scale-[1.01] transition-all duration-500 ease-out cursor-pointer snap-start min-w-[350px] w-[380px] md:w-[380px] w-[80vw]"
                    onClick={() => setSelectedImage(event)}
                  >
                    {/* Card Image Container */}
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Subtle overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Card Content - Typography Block */}
                    <div className="p-8 md:p-10 text-left">
                      {/* Event Name */}
                      <h3 className="text-white text-base md:text-lg font-semibold mb-2 line-clamp-2">
                        {event.title}
                      </h3>
                      
                      {/* Date */}
                      <div className="text-zinc-500 text-xs font-medium mb-3">
                        {event.date}
                      </div>
                      
                      {/* Description */}
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-3 mb-6">
                        {event.theme}
                      </p>
                      
                      {/* Link Alignment - Bottom Row */}
                      <div className="flex gap-6">
                        <span className="text-[#0066cc] text-xs font-medium hover:text-[#0052cc] transition-colors duration-200 cursor-pointer">
                          Learn more →
                        </span>
                        <span className="text-[#0066cc] text-xs font-medium hover:text-[#0052cc] transition-colors duration-200 cursor-pointer">
                          View Session →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Bottom CTA - Apple Style */}
              <div className="flex items-center justify-center mt-9">
                <Link
                  to="/events"
                  className="group inline-flex items-center justify-center gap-2 text-[#0066cc] text-xs font-medium hover:text-[#0052cc] transition-colors duration-200"
                >
                  <span>View all events</span>
                  <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                    <span className="text-lg font-bold leading-none mb-2"> →</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          

          {/* Professional Call to Action */}
          <div className="relative py-28 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            {/* Subtle background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/20 to-transparent"></div>
            
            <div className="relative max-w-5xl mx-auto text-center">
              <div className="space-y-8 mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-jakarta font-bold text-white leading-tight">
                  Ready to Transform Healthcare?
                </h2>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-jakarta font-light max-w-4xl mx-auto">
                  Join us in advancing healthcare excellence across Africa through strategic partnerships and innovative solutions.
                </p>
              </div>

              {/* Professional CTA Button */}
              <div className="mb-16">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-4 px-12 py-5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-jakarta font-semibold text-base sm:text-lg rounded-xl hover:from-blue-500 hover:to-teal-500 transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-2xl hover:shadow-blue-500/30"
                >
                  <span>Start Strategic Partnership</span>
                  <MoveRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>

              {/* Clean Trust Indicators */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-16">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Expert Leadership</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Proven Results</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-400 font-medium">Global Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Separator */}
      <div className="h-px bg-zinc-800"></div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 py-12 bg-zinc-950">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ POLICY EXPERTISE ✦ TECHNOLOGY SOLUTIONS ✦ "
          className="opacity-50"
          curveAmount={60}
        />
      </div>

      {/* Falling Text Effect (Non-touch devices only) */}
      {!isTouch && triggerFallingText && <FallingText />}

      {/* Bottom spacing */}
      <div className="h-24 bg-zinc-950"></div>
    </>
  );
};

export default Home;