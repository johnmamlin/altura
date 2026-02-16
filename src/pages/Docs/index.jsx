import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import { CheckCircle, ArrowRight, Lightbulb, FileText, Users, Target, Mail } from 'lucide-react';

const Docs = () => {
  const [activeSection, setActiveSection] = useState(0);
  const sectionsRef = useRef([]);

  const pipelineSteps = [
    {
      id: 1,
      title: "Strategic Assessment",
      description: "Comprehensive analysis of healthcare ecosystem, stakeholder mapping, and gap identification to establish baseline metrics and strategic priorities.",
      icon: <Target className="w-6 h-6" />,
      color: "emerald"
    },
    {
      id: 2,
      title: "Policy Design",
      description: "Evidence-based policy formulation with regulatory compliance, implementation frameworks, and measurable outcome indicators.",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "blue"
    },
    {
      id: 3,
      title: "Implementation Framework",
      description: "Operational planning, resource allocation, timeline development, and change management strategies for seamless execution.",
      icon: <FileText className="w-6 h-6" />,
      color: "emerald"
    },
    {
      id: 4,
      title: "Stakeholder Engagement",
      description: "Multi-stakeholder coordination, capacity building, and communication strategies to ensure alignment and adoption.",
      icon: <Users className="w-6 h-6" />,
      color: "blue"
    },
    {
      id: 5,
      title: "Impact Measurement",
      description: "Continuous monitoring, evaluation frameworks, and adaptive management to ensure sustainable outcomes and ROI.",
      icon: <CheckCircle className="w-6 h-6" />,
      color: "emerald"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionIndex = parseInt(entry.target.dataset.sectionIndex);
            setActiveSection(sectionIndex);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-100px 0px -100px 0px' }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sectionsRef.current.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="min-h-screen relative font-jakarta bg-zinc-950">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-24 md:pt-32 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Policy Insights
          </h1>
          <p className="text-base md:text-lg text-gray-300 font-body leading-relaxed max-w-3xl mx-auto">
            Our systematic approach to healthcare policy implementation, ensuring measurable impact and sustainable transformation across African healthcare systems.
          </p>
        </div>
      </div>

      {/* Policy Pipeline */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <div className="relative">
          {/* Progress Line - Desktop center, Mobile left */}
          <div className="absolute left-[23px] md:left-1/2 md:-ml-px top-0 bottom-0 w-0.5">
            {/* Background Line */}
            <div className="absolute inset-0 bg-zinc-800"></div>
            {/* Progress Line */}
            <div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-emerald-500 to-blue-500 transition-all duration-700 ease-out"
              style={{ height: `${Math.min((activeSection + 1) * 20, 100)}%` }}
            ></div>
          </div>

          {/* Pipeline Steps */}
          <div className="space-y-16 md:space-y-24">
            {pipelineSteps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => (sectionsRef.current[index] = el)}
                data-section-index={index}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 md:-ml-3 top-8">
                  <div className={`relative w-6 h-6 rounded-full transition-all duration-500 ${
                    activeSection >= index
                      ? step.color === 'emerald'
                        ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50'
                        : 'bg-blue-500 shadow-lg shadow-blue-500/50'
                      : 'bg-zinc-700'
                  }`}>
                    {activeSection >= index && (
                      <div className="absolute inset-0 rounded-full bg-white/30 animate-ping"></div>
                    )}
                  </div>
                </div>

                {/* Content Card - Alternating sides on desktop, left on mobile */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'} pl-14 md:pl-0`}>
                  <GlassSurface 
                    className={`p-6 md:p-8 border-2 transition-all duration-700 ${
                      activeSection >= index
                        ? step.color === 'emerald'
                          ? 'border-emerald-500/50 shadow-xl shadow-emerald-500/10'
                          : 'border-blue-500/50 shadow-xl shadow-blue-500/10'
                        : 'border-white/10 opacity-70'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 transition-all duration-500 ${
                      step.color === 'emerald' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    } ${activeSection >= index ? 'scale-110' : 'scale-100'}`}>
                      {step.icon}
                    </div>
                    <h3 className={`text-xl md:text-2xl font-bold mb-3 transition-colors duration-500 ${
                      activeSection >= index ? 'text-white' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </GlassSurface>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resources Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Implementation Resources
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive materials to support your healthcare transformation journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            {
              title: "Technical Documentation",
              description: "Detailed implementation guides and technical specifications for policy deployment",
              icon: <FileText className="w-6 h-6" />,
              color: "emerald"
            },
            {
              title: "Case Studies",
              description: "Real-world implementations with measurable outcomes and success metrics",
              icon: <CheckCircle className="w-6 h-6" />,
              color: "blue"
            },
            {
              title: "Best Practices",
              description: "Industry standards and regulatory compliance frameworks for African healthcare",
              icon: <Lightbulb className="w-6 h-6" />,
              color: "emerald"
            }
          ].map((resource, index) => (
            <GlassSurface 
              key={index} 
              className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
                resource.color === 'emerald' 
                  ? 'bg-emerald-500/20 text-emerald-400' 
                  : 'bg-blue-500/20 text-blue-400'
              } group-hover:scale-110 transition-transform duration-300`}>
                {resource.icon}
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                {resource.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                {resource.description}
              </p>
            </GlassSurface>
          ))}
        </div>

        {/* Support CTA */}
        <GlassSurface className="p-8 md:p-12 border border-white/10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 mb-6">
            <Mail className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Need Expert Guidance?
          </h3>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            Our technical support team is ready to assist with implementation planning and strategic consultation
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/25">
            Contact Support
            <ArrowRight className="w-4 h-4" />
          </button>
        </GlassSurface>
      </div>
    </div>
  );
};

export default Docs;