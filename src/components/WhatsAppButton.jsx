import { MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const WhatsAppButton = () => {
  return (
    <a
      href={personalInfo.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse Ring */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75" />
      
      {/* Button */}
      <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
        <MessageCircle className="w-7 h-7 text-white" fill="white" />
      </div>
      
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-card border border-border rounded-lg text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat on WhatsApp
        <div className="absolute top-full right-6 -mt-1 border-4 border-transparent border-t-card" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
