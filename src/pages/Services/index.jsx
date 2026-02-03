import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import {
  FileText,
  Shield,
  Cpu,
  Users,
  Database,
  Building2,
  Heart,
  Globe,
  BookOpen,
  ArrowUpRight,
  Activity,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Strategy & Policy",
      description: "Expertise in policy formulation and implementation at National and County levels, strengthening healthcare frameworks for sustainable impact.",
      icon: <Activity className="w-6 h-6" />,
      color: "blue",
      features: ["Policy Formulation", "Government Relations", "Strategic Planning"],
      hasBackground: true,
      backgroundImage: "http://googleusercontent.com/image_collection/image_retrieval/17046469627179620155_0"
    },
    {
      id: 2,
      title: "Health Technology",
      description: "Strategic integration of medical technologies and digital health solutions to transform healthcare delivery across Africa.",
      icon: <Cpu className="w-6 h-6" />,
      color: "green",
      features: ["EMR Systems", "Digital Health", "Telemedicine"],
      hasBackground: true,
      backgroundImage: "http://googleusercontent.com/image_collection/image_retrieval/9316131957169402225_0"
    },
    {
      id: 3,
      title: "Capacity Building",
      description: "Comprehensive training programs for healthcare workforce development and system strengthening initiatives.",
      icon: <Users className="w-6 h-6" />,
      color: "blue",
      features: ["Primary Health Care", "Workforce Training", "System Strengthening"],
      backgroundImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000",
      hasBackground: true
    }
  ];

  const specializedServices = [
    {
      id: 4,
      title: "Medical Products & Technologies",
      description: "Facilitating access to essential medical products, technologies, and supply chain solutions for healthcare facilities.",
      icon: <Database className="w-6 h-6" />,
      color: "green"
    },
    {
      id: 5,
      title: "Disease Prevention",
      description: "Strategic programs for disease prevention, health promotion, and community health education initiatives.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "blue"
    }
  ];

  return (
    <div className="min-h-screen relative font-jakarta bg-zinc-950">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-32 pb-16 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Strategic Solutions
          </h1>
          <p className="text-xl text-gray-300 font-body leading-relaxed max-w-3xl mx-auto">
            Comprehensive healthcare solutions designed to transform delivery systems across Africa through
            innovative technology and strategic public health initiatives.
          </p>
        </div>
      </div>

      {/* Strategic Pillars Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="space-y-12">
          {services.map((service, index) => (
            <div key={service.id} className="relative">
              <div
                className="p-10 md:p-14 bg-white/[0.03] backdrop-blur-2xl border border-white/[0.15] rounded-2xl transition-all duration-500 hover:scale-[1.02]"
              >
                {/* Content */}
                <div className="flex items-start gap-6">
                  {/* Icon/Number */}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30`}>
                    <span className="text-emerald-400 text-xl font-bold">{index + 1}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-2xl md:text-3xl font-bold text-white mb-4 font-jakarta`}>
                      {service.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6 font-jakarta">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="text-gray-300 text-sm font-jakarta">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold font-jakarta transition-all duration-300 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:scale-[1.02]"
                    >
                      Explore Solution
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Curved Loop Divider */}
      <div className="relative z-10 py-12">
        <CurvedLoop
          marqueeText="POLICY FORMULATION ✦ HEALTH TECHNOLOGY ✦ CAPACITY BUILDING ✦ "
          className="opacity-30"
          curveAmount={80}
        />
      </div>

      {/* SPECIALIZED SERVICES SECTION */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-heading text-white mb-12 text-center leading-relaxed">
          Specialized Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specializedServices.map((service) => (
            <div key={service.id} className="group h-full">
              <div className="p-8 rounded-[32px] bento-card hover:bg-white/10 transition-all h-full overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="p-3 rounded-2xl bg-white/10 group-hover:scale-110 transition-transform flex-shrink-0">
                      <div className="gradient-icon">
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-lg md:text-xl font-heading text-white truncate">{service.title}</h3>
                  </div>
                  <div className="flex flex-shrink-0 flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-button ${service.color === 'blue' ? 'bg-blue-500/10 text-blue-300' : 'bg-green-500/10 text-green-300'
                      }`}>
                      {service.color === 'blue' ? 'Health' : 'Technology'}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-button ${service.color === 'blue' ? 'bg-green-500/10 text-green-300' : 'bg-blue-500/10 text-blue-300'
                      }`}>
                      {service.color === 'blue' ? 'Promotion' : 'Access'}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 leading-[1.7] font-body mb-6 break-words">
                  {service.description}
                </p>

                <div className="mt-auto">
                  <Link
                    to="/contact"
                    className="flex items-center gap-2 text-blue-400 group-hover:translate-x-1 transition-transform whitespace-nowrap"
                  >
                    <span className="text-sm font-button">Start Partnership</span>
                    <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 py-12">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ POLICY EXPERTISE ✦ TECHNOLOGY SOLUTIONS ✦ "
          className="opacity-60"
          curveAmount={60}
        />
      </div>
    </div >
  );
};

export default Services;
