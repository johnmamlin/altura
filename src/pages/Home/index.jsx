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
              src="https://images.unsplash.com/photo-1559757148-5c350a0a2ea7?q=80&w=2000&auto=format&fit=crop"
              alt="Nairobi Skyline"
              className="w-full h-full object-cover brightness-[0.4] saturate-[0.8]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/80 to-zinc-950/90" />
            <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, black 90%)" />
          </div>

          {/* Hero Content */}
          <div ref={heroRef} className="hero-content relative z-10 min-h-screen flex items-center justify-center px-6">
            <div className="text-center space-y-8 max-w-6xl">
              {/* ALTURA Logo - Cinematic Scaling */}
              <div className="hero-logo">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-jakarta font-extrabold tracking-tight text-white leading-tight">
                  ALTURA
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-jakarta font-light bg-gradient-to-r from-[#34D399] to-[#3B82F6] bg-clip-text text-transparent uppercase tracking-[0.3em] leading-relaxed mt-4">
                  Health Strategies Limited
                </p>
              </div>

              {/* Hero Description */}
              <p className="max-w-3xl mx-auto text-gray-300 text-xl md:text-2xl leading-relaxed font-body">
                Founded by a Cuba-trained Consultant Physician with National Government and NGO leadership experience, advancing African healthcare through strategic policy implementation and clinical excellence.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/about"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-[0_10px_20px_rgba(16,185,129,0.2)] font-button rounded-xl hover:scale-[1.02] transition-all duration-300 flex items-center gap-3 min-h-[48px]"
                >
                  Our Legacy
                  <MoveRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white hover:bg-white/10 font-button rounded-xl transition-all duration-300 min-h-[48px]"
                >
                  Strategic Partnership
                </Link>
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

          {/* Call to Action */}
          <div className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Healthcare?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Join us in advancing healthcare excellence across Africa through strategic partnerships and innovative solutions.
              </p>
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-button rounded-xl hover:scale-[1.02] transition-all duration-300 flex items-center gap-3 shadow-xl min-h-[48px] mx-auto"
              >
                Start Strategic Partnership
                <MoveRight className="w-5 h-5" />
              </Link>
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
