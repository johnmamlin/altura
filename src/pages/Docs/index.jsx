import { useState, useEffect, useRef } from 'react';
import GlassSurface from '../../components/ui/GlassSurface';
import { CheckCircle, ArrowRight, Lightbulb, FileText, Users, Target } from 'lucide-react';

const Docs = () => {
  const [activeSection, setActiveSection] = useState(0);
  const pipelineRef = useRef(null);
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
      { threshold: 0.3 }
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
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Policy Insights
          </h1>
          <p className="text-xl text-gray-300 font-body leading-relaxed max-w-3xl mx-auto">
            Our systematic approach to healthcare policy implementation, ensuring measurable impact and sustainable transformation across African healthcare systems.
          </p>
        </div>
      </div>

      {/* Policy Pipeline with Progress Line */}
      <div ref={pipelineRef} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 pb-32">
        <div className="relative">
          {/* Progress Line - Moved to left side for mobile */}
          <div className="absolute left-6 sm:left-6 md:left-1/2 md:transform md:-translate-x-1/2 w-1 h-full">
            <div className="relative h-full">
              {/* Background Line */}
              <div className="absolute inset-0 bg-zinc-700"></div>
              {/* Progress Line */}
              <div
                className="absolute top-0 left-0 right-0 bg-gradient-to-b from-emerald-500 to-blue-500 transition-all duration-500"
                style={{ height: `${(activeSection + 1) * 20}%` }}
              ></div>
            </div>
          </div>

          {/* Pipeline Steps - Single Column Layout */}
          <div className="space-y-12 sm:space-y-12 md:space-y-32">
            {pipelineSteps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => (sectionsRef.current[index] = el)}
                data-section-index={index}
                className="relative flex items-start"
              >
                {/* Content Card - Full Width on All Screens */}
                <div className="w-full pl-12 sm:pl-12 md:pl-0 md:w-5/12 md:pr-8">
                  <GlassSurface className={`p-6 sm:p-6 md:p-6 border-2 transition-all duration-700 w-full ${activeSection >= index
                    ? step.color === 'emerald'
                      ? 'border-emerald-500/50 shadow-emerald-500/20'
                      : 'border-blue-500/50 shadow-blue-500/20'
                    : 'border-white/10 opacity-60'
                    }`}>
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${step.color === 'emerald' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                      } ${activeSection >= index ? 'animate-pulse' : ''}`}>
                      {step.icon}
                    </div>
                    <h3 className={`text-xl sm:text-xl md:text-xl font-bold mb-3 ${activeSection >= index ? 'text-white' : 'text-gray-400'
                      }`}>
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-sm md:text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </GlassSurface>
                </div>

                {/* Center Node - Positioned on Thread Line */}
                <div className="absolute left-6 sm:left-6 md:left-1/2 md:transform md:-translate-x-1/2 top-6">
                  <div className={`relative w-6 h-6 rounded-full border-2 transition-all duration-700 ${activeSection >= index
                    ? step.color === 'emerald'
                      ? 'bg-emerald-500 border-emerald-400 shadow-emerald-500/50'
                      : 'bg-blue-500 border-blue-400 shadow-blue-500/50'
                    : 'bg-zinc-700 border-zinc-600'
                    }`}>
                    {activeSection >= index && (
                      <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Resources Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <GlassSurface className="p-8 border border-white/10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Implementation Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Technical Documentation",
                description: "Detailed implementation guides and technical specifications",
                icon: <FileText className="w-6 h-6" />
              },
              {
                title: "Case Studies",
                description: "Real-world implementations and success metrics",
                icon: <Users className="w-6 h-6" />
              },
              {
                title: "Best Practices",
                description: "Industry standards and regulatory compliance frameworks",
                icon: <CheckCircle className="w-6 h-6" />
              }
            ].map((resource, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 mb-4">
                  {resource.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{resource.title}</h3>
                <p className="text-gray-400 text-sm">{resource.description}</p>
              </div>
            ))}
          </div>
        </GlassSurface>
        <div className="text-center mt-12">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📧</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Support</h3>
          <p className="text-white text-sm mb-3">Get help from our technical support team</p>
          <button className="text-primary font-semibold text-sm hover:text-blue-400">Contact Support →</button>
        </div>
      </div>
    </div>
  );
};

export default Docs;
