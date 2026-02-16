import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import {
  ArrowUpRight,
  Activity,
  ShieldCheck,
  CheckCircle,
  Cpu,
  Users,
  Database,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Strategy & Policy",
      description: "Expertise in policy formulation and implementation at National and County levels, strengthening healthcare frameworks for sustainable impact.",
      icon: <Activity className="w-6 h-6" />,
      color: "emerald",
      features: [
        "Policy Formulation & Analysis",
        "Government Relations Management",
        "Strategic Planning & Implementation",
        "Regulatory Compliance Frameworks"
      ]
    },
    {
      id: 2,
      title: "Health Technology",
      description: "Strategic integration of medical technologies and digital health solutions to transform healthcare delivery across Africa.",
      icon: <Cpu className="w-6 h-6" />,
      color: "blue",
      features: [
        "EMR Systems Integration",
        "Digital Health Solutions",
        "Telemedicine Infrastructure",
        "Health Data Analytics"
      ]
    },
    {
      id: 3,
      title: "Capacity Building",
      description: "Comprehensive training programs for healthcare workforce development and system strengthening initiatives.",
      icon: <Users className="w-6 h-6" />,
      color: "emerald",
      features: [
        "Primary Health Care Training",
        "Workforce Development Programs",
        "System Strengthening Initiatives",
        "Leadership Development"
      ]
    }
  ];

  const specializedServices = [
    {
      id: 4,
      title: "Medical Products & Technologies",
      description: "Facilitating access to essential medical products, technologies, and supply chain solutions for healthcare facilities across Africa.",
      icon: <Database className="w-6 h-6" />,
      color: "emerald",
      tags: ["Technology", "Access"]
    },
    {
      id: 5,
      title: "Disease Prevention & Health Promotion",
      description: "Strategic programs for disease prevention, health promotion, and community health education initiatives with measurable outcomes.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "blue",
      tags: ["Health", "Prevention"]
    }
  ];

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
            Strategic Solutions
          </h1>
          <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Comprehensive healthcare solutions designed to transform delivery systems across Africa through
            innovative technology and strategic public health initiatives.
          </p>
        </div>
      </div>

      {/* Core Services Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="space-y-8 md:space-y-12">
          {services.map((service, index) => (
            <div key={service.id} className="group">
              <GlassSurface
                className={`p-6 md:p-10 lg:p-12 border-2 transition-all duration-500 hover:scale-[1.01] ${
                  service.color === 'emerald'
                    ? 'border-white/10 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5'
                    : 'border-white/10 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon/Number */}
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                    service.color === 'emerald'
                      ? 'bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border-2 border-emerald-500/30 group-hover:scale-110'
                      : 'bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-2 border-blue-500/30 group-hover:scale-110'
                  }`}>
                    <span className={`text-xl md:text-2xl font-bold ${
                      service.color === 'emerald' ? 'text-emerald-400' : 'text-blue-400'
                    }`}>
                      {index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                        {service.title}
                      </h3>
                      <div className={`p-3 rounded-xl ${
                        service.color === 'emerald'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-blue-500/10 text-blue-400'
                      }`}>
                        {service.icon}
                      </div>
                    </div>

                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features Grid */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-2.5">
                          <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            service.color === 'emerald' ? 'text-emerald-400' : 'text-blue-400'
                          }`} />
                          <span className="text-gray-300 text-sm md:text-base">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Link
                      to="/contact"
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 group/btn ${
                        service.color === 'emerald'
                          ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25'
                          : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25'
                      } hover:scale-105`}
                    >
                      Explore Solution
                      <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </GlassSurface>
            </div>
          ))}
        </div>
      </div>

      {/* Curved Loop Divider */}
      <div className="relative z-10 py-12 md:py-16">
        <CurvedLoop
          marqueeText="POLICY FORMULATION ✦ HEALTH TECHNOLOGY ✦ CAPACITY BUILDING ✦ "
          className="opacity-30"
          curveAmount={80}
        />
      </div>

      {/* Specialized Services Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-gray-300 font-medium">Additional Expertise</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Specialized Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Targeted solutions for specific healthcare challenges and opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {specializedServices.map((service) => (
            <div key={service.id} className="group h-full">
              <GlassSurface className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 md:p-4 rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                    service.color === 'emerald'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {service.icon}
                  </div>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {service.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          tagIndex === 0
                            ? service.color === 'emerald'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                              : 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
                            : service.color === 'emerald'
                            ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
                            : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>

                {/* CTA */}
                <Link
                  to="/contact"
                  className={`inline-flex items-center gap-2 font-medium transition-all duration-300 group-hover:translate-x-1 ${
                    service.color === 'emerald' ? 'text-emerald-400' : 'text-blue-400'
                  }`}
                >
                  <span className="text-sm md:text-base">Start Partnership</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </GlassSurface>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
        <GlassSurface className="p-8 md:p-12 lg:p-16 border-2 border-white/10 text-center">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Healthcare Delivery?
          </h3>
          <p className="text-gray-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Partner with us to implement evidence-based solutions that drive measurable impact across African healthcare systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-500/25"
            >
              Get Started
              <ArrowUpRight className="w-5 h-5" />
            </Link>
            <Link
              to="/policy-insights"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20"
            >
              View Our Approach
            </Link>
          </div>
        </GlassSurface>
      </div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 pb-12">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ POLICY EXPERTISE ✦ TECHNOLOGY SOLUTIONS ✦ "
          className="opacity-60"
          curveAmount={60}
        />
      </div>
    </div>
  );
};

export default Services;