import React from 'react';
import { MessageSquare, Mail, Lightbulb, Bug, Sparkles, Coffee } from 'lucide-react';

export const FeedbackPage: React.FC = () => {
  const emailCategories = [
    {
      icon: MessageSquare,
      title: 'General Feedback',
      subject: 'IGC Feedback',
      description: 'Share your thoughts about the tool'
    },
    {
      icon: Lightbulb,
      title: 'Improvement Suggestion',
      subject: 'IGC Improvement Suggestion',
      description: 'Ideas to make the tool better'
    },
    {
      icon: Bug,
      title: 'Bug Report',
      subject: 'IGC Bug Report',
      description: 'Report issues or errors'
    },
    {
      icon: Sparkles,
      title: 'New Feature Request',
      subject: 'IGC Feature Request',
      description: 'Suggest new features or capabilities'
    }
  ];

  return (
    <div className="p-3 md:p-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Mail className="w-8 h-8 text-nova-blue" />
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
              Contact & Feedback
            </h1>
          </div>
          <p className="text-slate-500 text-base">
            Get in touch to share feedback or report issues
          </p>
        </header>

        <div className="glass rounded-xl p-6 mb-4">
          <div className="text-center mb-6">
            <h2 className="text-slate-800 font-semibold text-xl mb-2">
              Send me an email
            </h2>
            <a
              href="mailto:mong_peng@outlook.com"
              className="text-nova-blue hover:text-nova-blue/80 text-lg font-mono transition-colors"
            >
              mong_peng@outlook.com
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {emailCategories.map((category) => {
              const Icon = category.icon;
              return (
                <a
                  key={category.title}
                  href={`mailto:mong_peng@outlook.com?subject=${encodeURIComponent(category.subject)}`}
                  className="glass-card rounded-lg p-4 hover:bg-nova-blueSoft hover:border-nova-blue/30 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="bg-white border border-slate-200 rounded-lg p-2 group-hover:bg-nova-blue group-hover:border-nova-blue transition-all">
                      <Icon className="w-5 h-5 text-nova-blue group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-800 font-semibold text-sm mb-1">
                        {category.title}
                      </h3>
                      <p className="text-slate-500 text-xs">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="glass rounded-xl p-6 mb-4">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Coffee className="w-6 h-6 text-nova-green" />
            <h3 className="text-slate-800 font-semibold text-lg">Support This Tool</h3>
          </div>
          <p className="text-slate-600 text-sm text-center leading-relaxed">
            If you find this tool useful, you can buy me a coffee to support its development and maintenance.
          </p>
        </div>

        <div className="glass rounded-xl p-4">
          <h3 className="text-slate-800 font-semibold text-sm mb-2">About This Tool</h3>
          <p className="text-slate-500 text-xs leading-relaxed">
            The Industrial Gas Converter was created to help sales engineers and technical professionals
            quickly and accurately convert between different units and standard conditions. Built with
            thermodynamically correct calculations using the ideal gas law, this tool ensures precision
            for your industrial gas applications.
          </p>
        </div>
      </div>
    </div>
  );
};
