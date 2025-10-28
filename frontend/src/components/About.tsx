import React from 'react';
import { Target, Lightbulb, Users, Rocket } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision Statement */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Vision
          </h2>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <p className="text-xl leading-relaxed">
              To become the go-to engineering solutions partner for individuals, startups, and industries by providing 
              <span className="font-semibold"> rapid, reliable, and research-driven</span> answers to real-world technical challenges — across disciplines.
            </p>
          </div>
        </div>

        {/* Core Philosophy */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Core Philosophy</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "One Platform. All Disciplines.",
                description: "Unified access to every engineering domain"
              },
              {
                icon: Lightbulb,
                title: "Problem in. Solution out.",
                description: "Streamlined process from challenge to resolution"
              },
              {
                icon: Users,
                title: "Form the right team for every challenge.",
                description: "Expert matching for optimal results"
              },
              {
                icon: Rocket,
                title: "From basic to bleeding-edge.",
                description: "Simple fixes to advanced R&D projects"
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-blue-50 rounded-full p-6 w-20 h-20 mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                    <Icon className="w-8 h-8 text-blue-600 mx-auto" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Growth Strategy */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Growth Strategy</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                stage: "Stage 1",
                title: "Focused Execution",
                description: "Build case studies and establish expertise across core disciplines",
                color: "blue"
              },
              {
                stage: "Stage 2",
                title: "Digital Platform",
                description: "Launch client portal with project tracking and communication tools",
                color: "green"
              },
              {
                stage: "Stage 3",
                title: "Domain Expansion",
                description: "Add civil, environmental, and biomedical engineering services",
                color: "purple"
              },
              {
                stage: "Stage 4",
                title: "Knowledge Hub",
                description: "Offer training, workshops, and strategic B2B partnerships",
                color: "orange"
              }
            ].map((stage, index) => {
              const colorClasses = {
                blue: "bg-blue-100 text-blue-800 border-blue-200",
                green: "bg-green-100 text-green-800 border-green-200",
                purple: "bg-purple-100 text-purple-800 border-purple-200",
                orange: "bg-orange-100 text-orange-800 border-orange-200"
              };
              
              return (
                <div key={index} className="relative">
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gray-300" />
                  )}
                  <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 h-full">
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${colorClasses[stage.color as keyof typeof colorClasses]}`}>
                      {stage.stage}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{stage.title}</h4>
                    <p className="text-gray-600 text-sm">{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Structure */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Team Structure</h3>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-600 mx-auto" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Expert Network</h4>
                  <p className="text-gray-600 text-sm">1-2 specialists per engineering discipline</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                    <Target className="w-8 h-8 text-green-600 mx-auto" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Solution Architect</h4>
                  <p className="text-gray-600 text-sm">Project lead and technical coordination</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                    <Lightbulb className="w-8 h-8 text-purple-600 mx-auto" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Client Manager</h4>
                  <p className="text-gray-600 text-sm">Communication and relationship management</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 italic">
                  "We don't need everyone in-house. We start with a trusted expert network and manage projects efficiently."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;