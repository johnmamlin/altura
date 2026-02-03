import GlassSurface from '../../components/ui/GlassSurface';
import CurvedLoop from '../../components/ui/CurvedLoop';
import { Globe, Users, Shield, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Lighting */}
      <div className="bg-glow-blue" />
      <div className="bg-glow-green" />

      {/* Header */}
      <div className="relative z-10 pt-32 pb-16 text-center px-6">
        <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-white mb-6 font-decent">
          About Altura Health
        </h1>
        <p className="max-w-3xl mx-auto text-gray-400 text-xl leading-relaxed font-decent">
          A journey from clinical excellence to public health leadership, bringing global expertise
          to transform African healthcare delivery.
        </p>
      </div>

      {/* FOUNDERS STORY - Third-Person Authority */}
      <div className="relative z-10 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <GlassSurface className="p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center font-decent">
              The Founders Story
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-blue-500/10">
                    <Globe className="text-blue-400 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-decent">Global Medical Expertise</h3>
                </div>

                <p className="text-gray-300 leading-relaxed font-decent">
                  The foundation of Altura Health Strategies is built upon extensive international medical training
                  and diverse healthcare system experience. The firm's lead consultant brings a unique perspective
                  from clinical training in Cuba's world-renowned medical education system, combined with deep
                  understanding of African healthcare challenges.
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-green-500/10">
                    <Users className="text-green-400 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-decent">Policy Leadership</h3>
                </div>

                <p className="text-gray-300 leading-relaxed font-decent">
                  With leadership experience within the Division of Primary Health Care and Family Health,
                  Altura Health Strategies bridges the critical gap between frontline clinical practice
                  and high-level public health policy implementation. This unique positioning enables the
                  firm to provide comprehensive solutions that work at both grassroots and governmental levels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-blue-400 mb-2 font-decent">15+</div>
                    <p className="text-gray-400 text-sm font-decent">Years Experience</p>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-green-400 mb-2 font-decent">2025</div>
                    <p className="text-gray-400 text-sm font-decent">Founded</p>
                  </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-green-500/10 border border-white/10">
                  <div className="text-center">
                    <Shield className="text-blue-400 w-12 h-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-white mb-2 font-decent">Commitment to Excellence</h4>
                    <p className="text-gray-400 text-sm font-decent">
                      Clinical excellence meets public health innovation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </GlassSurface>
        </div>
      </div>

      {/* Curved Loop - Professional Values */}
      <div className="relative z-10 py-12">
        <CurvedLoop
          marqueeText="CLINICAL EXCELLENCE ✦ GLOBAL PERSPECTIVE ✦ POLICY FORMULATION ✦ "
          className="opacity-30"
          curveAmount={80}
        />
      </div>

      {/* EXPERTISE AREAS */}
      <div className="relative z-10 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center font-decent">
            Areas of Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassSurface className="p-8 text-center h-64 flex flex-col justify-between">
              <div>
                <div className="text-4xl mb-4">🏛️</div>
                <h3 className="text-xl font-bold text-primary mb-3 font-decent">Government Relations</h3>
              </div>
              <p className="text-gray-300 text-sm font-decent">
                Extensive experience with National and County governments across multiple African countries
              </p>
            </GlassSurface>

            <GlassSurface className="p-8 text-center h-64 flex flex-col justify-between">
              <div>
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-xl font-bold text-secondary mb-3 font-decent">Clinical Practice</h3>
              </div>
              <p className="text-gray-300 text-sm font-decent">
                Consultant Family Physician with hands-on experience in diverse healthcare settings
              </p>
            </GlassSurface>

            <GlassSurface className="p-8 text-center h-64 flex flex-col justify-between">
              <div>
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold text-primary mb-3 font-decent">International Perspective</h3>
              </div>
              <p className="text-gray-300 text-sm font-decent">
                Global healthcare delivery contexts and innovative solution implementation
              </p>
            </GlassSurface>
          </div>
        </div>
      </div>

      {/* MISSION & VALUES */}
      <div className="relative z-10 px-6 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 font-decent">
            Mission & Values
          </h2>

          <GlassSurface className="p-8 mb-8">
            <h3 className="text-2xl font-bold text-primary mb-4 font-decent">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed font-decent">
              To bridge the gap between innovative health solutions and practical implementation,
              creating sustainable healthcare systems that improve outcomes across African communities.
            </p>
          </GlassSurface>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassSurface className="p-6 text-center h-32 flex items-center justify-center">
              <div>
                <div className="text-3xl mb-2">💚</div>
                <h3 className="text-lg font-bold text-secondary font-decent">Compassion</h3>
              </div>
            </GlassSurface>
            <GlassSurface className="p-6 text-center h-32 flex items-center justify-center">
              <div>
                <div className="text-3xl mb-2">🚀</div>
                <h3 className="text-lg font-bold text-primary font-decent">Innovation</h3>
              </div>
            </GlassSurface>
          </div>
        </div>
      </div>

      {/* Bottom Curved Loop */}
      <div className="relative z-10 py-12">
        <CurvedLoop
          marqueeText="FAMILY MEDICINE ✦ PUBLIC HEALTH ✦ CAPACITY BUILDING ✦ "
          className="opacity-60"
          curveAmount={60}
        />
      </div>
    </div>
  );
};

export default About;
