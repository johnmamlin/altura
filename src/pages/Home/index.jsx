import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import FallingText from '../../components/ui/FallingText';
import { Link } from 'react-router-dom';
import { Globe, Users, Shield, MoveRight } from 'lucide-react';

const Home = () => {
  const [triggerFallingText, setTriggerFallingText] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const heroRef = useRef(null);

  const values = ['Cuba-Trained', 'Policy', 'Implementation', 'Clinical Excellence'];

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = heroRef.current?.offsetHeight || 800;

      if (scrollPosition > heroHeight * 0.3 && !triggerFallingText && !isTouch) {
        setTriggerFallingText(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [triggerFallingText, isTouch]);

  return (
    <>
      <div className="relative min-h-screen font-jakarta">
        {/* Cinematic Shrink Hero */}
        <div className="relative min-h-screen">
          {/* Hero Background - Nairobi Skyline */}
          <div className="hero-background fixed inset-0 z-0">
            <img
              src="/altura-strategies/images/nairobi-skyline.jpg"
              alt="Nairobi Skyline"
              className="w-full h-full object-cover brightness-[0.4] saturate-[0.8]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-zinc-950/90" />
            <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, black 90%)" />
          </div>

          {/* Hero Content */}
          <div ref={heroRef} className="hero-content relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6">
            <div className="text-center space-y-12 sm:space-y-16 max-w-5xl">
              {/* ALTURA Logo - Apple-inspired Design */}
              <div className="hero-logo space-y-6 sm:space-y-8">
                <div className="relative">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-jakarta font-extrabold tracking-tight text-white leading-tight">
                    ALTURA
                  </h1>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-emerald-500/10 blur-3xl scale-110"></div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-2xl scale-105"></div>
                  <p className="relative text-lg sm:text-xl md:text-2xl lg:text-3xl font-jakarta font-light bg-gradient-to-r from-[#34D399] via-[#3B82F6] to-[#34D399] bg-clip-text text-transparent uppercase tracking-[0.15em] sm:tracking-[0.2em] leading-relaxed">
                    Health Strategies Limited
                  </p>
                </div>
              </div>

              {/* Hero Description - Premium Typography */}
              <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
                <p className="text-gray-200 text-lg sm:text-xl md:text-2xl leading-relaxed font-jakarta font-light">
                  Founded by a Cuba-trained Consultant Physician with National Government and NGO leadership experience, 
                  advancing African healthcare through strategic policy implementation and clinical excellence.
                </p>
              </div>

              {/* Premium Action Buttons - Apple-style */}
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center">
                <Link
                  to="/about"
                  className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-6 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 text-white font-jakarta font-semibold text-base sm:text-lg rounded-2xl hover:scale-[1.03] transition-all duration-500 shadow-[0_25px_50px_rgba(16,185,129,0.4)] hover:shadow-[0_30px_60px_rgba(16,185,129,0.5)] min-h-[56px] sm:min-h-[64px] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <span className="relative z-10">Our Legacy</span>
                  <MoveRight className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-6 bg-white/10 backdrop-blur-2xl border border-white/20 text-white font-jakarta font-medium text-base sm:text-lg rounded-2xl hover:bg-white/15 hover:border-white/40 transition-all duration-500 min-h-[56px] sm:min-h-[64px] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/15 to-blue-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <span className="relative z-10">Strategic Partnership</span>
                  <div className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white/60 group-hover:border-white group-hover:scale-110 transition-all duration-300"></div>
                </Link>
              </div>

              {/* Trust Indicators - Apple-style */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-12 text-sm sm:text-base text-gray-300 font-jakarta">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
                  <span className="font-medium">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
                  <span className="font-medium">Global Impact</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
                  <span className="font-medium">Clinical Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Below Hero */}
        <div className="relative z-10">
          {/* Values Section */}
          <div className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Core Values</h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  The foundation of our approach to healthcare transformation across Africa
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                      <span className="text-2xl font-bold text-white">{index + 1}</span>
                    </div>
                    <p className="text-white font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strategic Focus Section */}
          <div className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Strategic Focus Areas</h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Comprehensive healthcare solutions for sustainable development
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Globe className="w-8 h-8" />,
                    title: "Policy Formulation",
                    description: "Evidence-based healthcare policy development and implementation strategies"
                  },
                  {
                    icon: <Users className="w-8 h-8" />,
                    title: "Health Technology",
                    description: "Digital health solutions and technology integration for improved outcomes"
                  },
                  {
                    icon: <Shield className="w-8 h-8" />,
                    title: "Supply Chain Linkages",
                    description: "Strengthening healthcare supply chains for reliable service delivery"
                  }
                ].map((item, index) => (
                  <GlassSurface key={index} className="p-8 border border-white/10 hover:border-white/20 transition-all">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </GlassSurface>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action - Apple-inspired Design */}
          <div className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/10">
            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-emerald-500/5 to-transparent"></div>
            
            <div className="relative max-w-6xl mx-auto text-center">
              {/* Section Header */}
              <div className="space-y-6 sm:space-y-8 mb-12 sm:mb-16">
                <div className="relative">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jakarta font-bold text-white leading-tight">
                    Ready to Transform 
                    <span className="block bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
                      Healthcare?
                    </span>
                  </h2>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-blue-500/10 blur-3xl scale-110"></div>
                </div>
                
                <p className="text-lg sm:text-xl md:text-2xl text-gray-200 leading-relaxed font-jakarta font-light max-w-4xl mx-auto">
                  Join us in advancing healthcare excellence across Africa through strategic partnerships and innovative solutions.
                </p>
              </div>

              {/* Premium CTA Button - Apple-style */}
              <div className="relative inline-block">
                {/* Button Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-emerald-500/20 to-blue-500/20 blur-2xl scale-110"></div>
                
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center gap-4 px-12 sm:px-16 py-5 sm:py-7 bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-600 text-white font-jakarta font-semibold text-lg sm:text-xl rounded-2xl hover:scale-[1.03] transition-all duration-700 shadow-[0_30px_60px_rgba(59,130,246,0.4)] hover:shadow-[0_40px_80px_rgba(59,130,246,0.6)] min-h-[64px] sm:min-h-[72px] overflow-hidden"
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1200"></div>
                  
                  {/* Button Content */}
                  <span className="relative z-10">Start Strategic Partnership</span>
                  <MoveRight className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-2 transition-transform duration-400" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 mt-16 sm:mt-20">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
                  <span className="text-gray-300 font-medium">Expert Leadership</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
                  <span className="text-gray-300 font-medium">Proven Results</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
                  <span className="text-gray-300 font-medium">Global Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Separator */}
      <div className="h-px bg-[#09090b]"></div>

      {/* Bottom Curved Loop - Consistent with other pages */}
      <div className="relative z-10 py-12">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ POLICY EXPERTISE ✦ TECHNOLOGY SOLUTIONS ✦ "
          className="opacity-60"
          curveAmount={60}
        />
      </div>

      {/* Falling Text Effect (Non-touch devices only) */}
      {!isTouch && triggerFallingText && <FallingText />}

      {/* Bottom spacing for footer visibility */}
      <div className="h-32"></div>
    </>
  );
};

export default Home;
