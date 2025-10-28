import React from 'react';
import { 
  FileText, 
  Users, 
  BarChart3, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: FileText,
      title: "Problem Intake",
      description: "Submit your challenge through our unified form. Select service category, describe your need, upload specs.",
      features: ["Unified submission form", "NDA protection", "Urgency flagging", "Document upload"]
    },
    {
      icon: Users,
      title: "Smart Team Assignment",
      description: "We map your problem to available experts and form temporary, goal-driven teams per request.",
      features: ["Expert matching", "Cross-disciplinary teams", "Project lead assignment", "Resource allocation"]
    },
    {
      icon: BarChart3,
      title: "Transparent Project Flow",
      description: "Clear quotation with timeline and cost. Defined milestones and live communication throughout.",
      features: ["Fixed quotes", "Clear timelines", "Milestone tracking", "Live updates"]
    },
    {
      icon: CheckCircle,
      title: "Delivery & Support",
      description: "Complete handover documentation with warranty period and optional maintenance support.",
      features: ["Full documentation", "Warranty coverage", "Maintenance options", "Ongoing support"]
    }
  ];

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process ensures rapid, reliable solutions with complete transparency from problem to delivery.
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-24 w-0.5 h-16 bg-blue-200 hidden lg:block" />
                )}
                
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}>
                  {/* Content */}
                  <div className={`space-y-6 ${isEven ? '' : 'lg:col-start-2'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 text-white p-3 rounded-full">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-blue-600">Step {index + 1}</span>
                        <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-3">
                      {step.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Visual */}
                  <div className={`${isEven ? '' : 'lg:col-start-1'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                      <div className="text-center space-y-4">
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full p-6 w-24 h-24 mx-auto flex items-center justify-center">
                          <Icon className="w-12 h-12 text-blue-600" />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900">{step.title}</h4>
                        <div className="flex justify-center">
                          <ArrowRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Business Model */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Flexible Pricing Models</h3>
            <p className="text-lg text-gray-600">Choose the approach that works best for your project</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Fixed-Quote Projects",
                description: "For standard, well-defined requests",
                icon: "💰"
              },
              {
                title: "Hourly Consulting",
                description: "For undefined or exploratory problems",
                icon: "⏰"
              },
              {
                title: "R&D Contracts",
                description: "For longer-term or multi-phase work",
                icon: "🔬"
              },
              {
                title: "Support Subscriptions",
                description: "For recurring technical needs",
                icon: "🔄"
              }
            ].map((model, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-200 text-center hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-4">{model.icon}</div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{model.title}</h4>
                <p className="text-sm text-gray-600">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;