import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { footerLinks, footerLegalLinks } from '../data/navigation';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-1">
            <span className="text-2xl font-heading font-normal text-greta-green tracking-tight">Greta</span>
            <span className="text-greta-green text-lg align-top relative -top-2">*</span>
          </div>
          <p className="text-xs text-gray-400 max-w-xs">Laboratorio de ideas y consultoría estratégica tecnológica.</p>
        </div>

        <div className="flex flex-wrap gap-8 md:gap-12 text-sm font-bold text-gray-600">
          {footerLinks.map((item) => (
            <a key={item} href="#" className="hover:text-greta-green transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-greta-green transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex gap-6">
          {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
            <a key={i} href="#" className="text-gray-400 hover:text-greta-dark hover:scale-110 transition-all">
              <Icon size={20} strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-6">
        <p>© 2024 Greta. All rights reserved.</p>
        <div className="flex gap-8">
          {footerLegalLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-gray-600 transition-colors">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
