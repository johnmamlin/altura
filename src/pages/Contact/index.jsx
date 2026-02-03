import { useState } from 'react';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import GlassSurface from '../../components/ui/GlassSurface';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    organizationType: '',
    strategicFocus: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-jakarta">
      {/* Nairobi Skyline Background */}
      <div className="absolute inset-0">
        <img
          src="/altura-strategies/images/nairobi-skyline.jpg"
          alt="Nairobi Skyline"
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/90 to-zinc-950/95" />
      </div>

      {/* Centered Flex Container */}
      <div className="min-h-[80vh] flex items-center justify-center pt-24">
        <div className="w-full max-w-4xl">
          {/* Glass Card with Moving Border Glow */}
          <div className="relative">
            {/* Moving Border Gradient */}
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-blue-500 via-green-500 to-blue-500 opacity-30 blur-sm animate-pulse"></div>

            <GlassSurface className="relative overflow-hidden rounded-[32px] border border-white/20">
              <div className="grid md:grid-cols-5 gap-0">
                {/* Left Panel - 40%: Dark Emerald Contact Details */}
                <div className="md:col-span-2 bg-emerald-950/50 p-8 border-r border-white/10">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-jakarta font-semibold text-white mb-6">Strategic Partnerships</h2>
                      <p className="text-gray-300 font-jakarta leading-relaxed">
                        Connect with our team to explore how Altura Health can transform your healthcare initiatives through strategic policy implementation and clinical excellence.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-emerald-500/20">
                          <Mail className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 font-jakarta">Email</p>
                          <a href="mailto:alturahealth@outlook.com" className="text-white font-jakarta hover:text-emerald-400 transition-colors">
                            alturahealth@outlook.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-emerald-500/20">
                          <MapPin className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 font-jakarta">Location</p>
                          <p className="text-white font-jakarta">Nairobi, Kenya</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-full bg-emerald-500/20">
                          <Phone className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 font-jakarta">Phone</p>
                          <p className="text-white font-jakarta">+254 XXX XXX XXX</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel - 60%: Form Fields */}
                <div className="md:col-span-3 p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 font-jakarta">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white/15 transition-all font-jakarta text-base"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 font-jakarta">
                        Organization Type
                      </label>
                      <select
                        name="organizationType"
                        value={formData.organizationType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:bg-zinc-800 transition-all font-body text-base"
                        required
                      >
                        <option value="" className="bg-zinc-900">Select organization type</option>
                        <option value="government" className="bg-zinc-900">Government Agency</option>
                        <option value="ngo" className="bg-zinc-900">NGO/Non-Profit</option>
                        <option value="private" className="bg-zinc-900">Private Healthcare</option>
                        <option value="tech" className="bg-zinc-900">Health Technology</option>
                        <option value="other" className="bg-zinc-900">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 font-jakarta">
                        Strategic Focus
                      </label>
                      <select
                        name="strategicFocus"
                        value={formData.strategicFocus}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-blue-400 focus:bg-zinc-800 transition-all font-body text-base"
                        required
                      >
                        <option value="" className="bg-zinc-900">Select area of interest</option>
                        <option value="policy" className="bg-zinc-900">Policy Formulation</option>
                        <option value="health-tech" className="bg-zinc-900">Health Technology</option>
                        <option value="capacity" className="bg-zinc-900">Capacity Building</option>
                        <option value="supply-chain" className="bg-zinc-900">Supply Chain Linkages</option>
                        <option value="comprehensive" className="bg-zinc-900">Comprehensive Partnership</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2 font-jakarta">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white/15 transition-all font-jakarta resize-none text-base"
                        placeholder="Tell us about your strategic needs..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-button rounded-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl min-h-[48px]"
                    >
                      Send Strategic Inquiry
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            </GlassSurface>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
