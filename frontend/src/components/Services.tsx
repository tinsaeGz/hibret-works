import React from 'react';
import { 
  Network, 
  Zap, 
  Bot, 
  Globe, 
  Smartphone, 
  Code, 
  Brain, 
  Settings,
  Beaker
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Network,
      title: "Networking Design & Installation",
      description: "Office and campus LAN/WAN setup, internet routing, smart home & IoT integration, structured cabling design.",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Electrical Power Installation",
      description: "Residential, commercial, and industrial electrical planning, panel board design, load balancing, solar systems.",
      color: "yellow"
    },
    {
      icon: Bot,
      title: "Robotics & Embedded Systems",
      description: "Microcontroller/FPGA systems, IoT device prototyping, control systems, real-time applications.",
      color: "purple"
    },
    {
      icon: Globe,
      title: "Web Design & Development",
      description: "Corporate websites, dashboards, e-commerce, modern stacks (React, Django), hosting and SEO solutions.",
      color: "green"
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Android & iOS apps (Flutter, React Native), prototyping, UI/UX, backend integration, offline-first apps.",
      color: "indigo"
    },
    {
      icon: Code,
      title: "General Software Solutions",
      description: "Custom software tools, database systems, admin panels, API development, internal tool automation.",
      color: "gray"
    },
    {
      icon: Brain,
      title: "AI & ML Model Development",
      description: "Custom ML models (CV, NLP, time series), data processing, API deployment, AI strategy consulting.",
      color: "pink"
    },
    {
      icon: Settings,
      title: "Mechanical Systems Design",
      description: "3D modeling (SolidWorks, Fusion 360), mechanism design, fabrication documentation, stress analysis.",
      color: "orange"
    },
    {
      icon: Beaker,
      title: "Chemical Process Design",
      description: "Process development, product formulation, material compatibility, environmental compliance, pilot plant design.",
      color: "teal"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; border: string } } = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
      gray: { bg: 'bg-gray-50', text: 'text-gray-600', border: 'border-gray-200' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
      teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-200' },
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nine Engineering Disciplines
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From hardware to software, from basic fixes to cutting-edge R&D — we cover all engineering domains with expert precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            const Icon = service.icon;
            
            return (
              <div
                key={index}
                className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`${colors.text} p-3 rounded-lg bg-white shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Don't see your specific need?</h3>
            <p className="text-lg mb-6 opacity-90">
              We form custom teams for unique challenges. Tell us your problem, and we'll find the right solution.
            </p>
            <a
              href="#contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Submit Your Problem
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;