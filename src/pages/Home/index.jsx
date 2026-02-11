import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import FallingText from '../../components/ui/FallingText';
import { Link } from 'react-router-dom';
import { Globe, Users, Shield, MoveRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const [triggerFallingText, setTriggerFallingText] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const heroRef = useRef(null);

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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [triggerFallingText, isTouch]);

  return (
    <>
      <div className="relative min-h-screen font-jakarta bg-zinc-950">
        {/* Hero Section */}
        <div className="relative min-h-screen">
          {/* Hero Background - Clean Professional Overlay */}
          <div className="hero-background fixed inset-0 z-0">
            <img
              src="/altura-strategies/images/backgroundpic.jpeg"
              alt="Nairobi Skyline"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Professional Dark Overlay - Improved Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/90 to-zinc-950/95" />
          </div>

          {/* Hero Content */}
          <div ref={heroRef} className="hero-content relative z-10 min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12">
            <div className="text-center space-y-10 sm:space-y-14 max-w-6xl mx-auto">
              {/* Clean, Professional Logo Treatment */}
              <div className="hero-logo space-y-5">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-jakarta font-bold tracking-tight text-white leading-none">
                  ALTURA
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-jakarta font-normal text-teal-400 tracking-wider uppercase">
                  Health Strategies Limited
                </p>
              </div>

              {/* Professional Description */}
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-300 text-lg sm:text-xl md:text-2xl leading-relaxed font-jakarta font-light">
                  Founded by a Cuba-trained Consultant Physician with National Government and NGO leadership experience, 
                  advancing African healthcare through strategic policy implementation and clinical excellence.
                </p>
              </div>

              {/* Clean, Professional CTAs */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-jakarta font-semibold text-lg rounded-xl hover:from-teal-500 hover:to-teal-400 transition-all duration-300 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-500/30 min-w-[240px]"
                >
                  <span>Our Legacy</span>
                  <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-4 bg-transparent border-2 border-blue-500/60 text-white font-jakarta font-semibold text-lg rounded-xl hover:bg-blue-500/10 hover:border-blue-400 transition-all duration-300 min-w-[240px]"
                >
                  <span>Strategic Partnership</span>
                  <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-125 transition-transform duration-300"></div>
                </Link>
              </div>

              {/* Professional Trust Indicators */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8 sm:gap-12 pt-8 text-sm sm:text-base text-gray-400 font-jakarta">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Global Impact</span>
                </div>
                <div className="flex items-center gap-2">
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
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Our Core Values</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6"></div>
                <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-light">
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
                        <span className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">{index + 1}</span>
                      </div>
                      <p className="text-white font-semibold text-base sm:text-lg">{value}</p>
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
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Strategic Focus Areas</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-6"></div>
                <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-light">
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
                    } rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    
                    <div className={`w-16 h-16 bg-gradient-to-br ${
                      item.color === 'teal' ? 'from-teal-500/10 to-teal-600/10' : 'from-blue-500/10 to-blue-600/10'
                    } rounded-xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-${item.color}-500/30 transition-all duration-300`}>
                      <div className={`${item.color === 'teal' ? 'text-teal-400' : 'text-blue-400'}`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Events Section - Clean Grid Layout */}
          <div id="recent-events" className="py-24 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Recent Events</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-6"></div>
                <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-light">
                  Leading healthcare transformation through strategic partnerships and thought leadership
                </p>
              </div>

              {/* Events Grid - Side by Side */}
              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {pastEvents.map((event, index) => (
                  <div
                    key={event.id}
                    className="group relative bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl overflow-hidden hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-500"
                  >
                    {/* Top accent bar */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                    
                    {/* Event Image */}
                    <div className="relative h-64 overflow-hidden bg-zinc-900">
                      <img 
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent"></div>
                      
                      {/* Event Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1.5 bg-teal-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-lg shadow-lg">
                          Past Event
                        </span>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="p-6">
                      {/* Date & Time */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <div className="flex items-center gap-2 text-teal-400 text-xs font-medium">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-blue-400 text-xs font-medium">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{event.time}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                        {event.title}
                      </h3>

                      {/* Theme */}
                      <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                        {event.theme}
                      </p>

                      {/* Session Info */}
                      <div className="bg-zinc-800/50 rounded-xl p-4 mb-4 border border-zinc-700/50">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <div>
                            <div className="text-teal-400 text-xs font-semibold mb-1">{event.role}</div>
                            <div className="text-gray-300 text-xs leading-relaxed">{event.session}</div>
                          </div>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2 text-gray-400 text-xs">
                        <svg className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom CTAs */}
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Upcoming Events Card */}
                <div className="relative bg-zinc-900/30 backdrop-blur border border-zinc-800 border-dashed rounded-2xl p-6 hover:bg-zinc-900/40 hover:border-zinc-700 transition-all duration-300 flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-xl flex items-center justify-center mx-auto border border-zinc-800">
                      <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">Upcoming Events</h3>
                      <p className="text-gray-400 text-xs">
                        Stay tuned for future engagements
                      </p>
                    </div>
                  </div>
                </div>

                {/* View All Events Button */}
                <div className="flex items-center justify-center">
                  <Link
                    to="/events"
                    className="group w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600/10 to-teal-600/10 backdrop-blur border-2 border-blue-500/30 text-white font-jakarta font-semibold text-sm rounded-xl hover:from-blue-600/20 hover:to-teal-600/20 hover:border-blue-400/50 transition-all duration-300"
                  >
                    <span>View All Events</span>
                    <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Call to Action */}
          <div className="relative py-28 px-6 sm:px-8 lg:px-12 border-t border-zinc-800">
            {/* Subtle background accent */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 to-transparent"></div>
            
            <div className="relative max-w-5xl mx-auto text-center">
              <div className="space-y-8 mb-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jakarta font-bold text-white leading-tight">
                  Ready to Transform Healthcare?
                </h2>
                
                <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed font-jakarta font-light max-w-4xl mx-auto">
                  Join us in advancing healthcare excellence across Africa through strategic partnerships and innovative solutions.
                </p>
              </div>

              {/* Professional CTA Button */}
              <div className="mb-16">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-4 px-12 py-5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-jakarta font-semibold text-lg sm:text-xl rounded-xl hover:from-blue-500 hover:to-teal-500 transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-2xl hover:shadow-blue-500/30"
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