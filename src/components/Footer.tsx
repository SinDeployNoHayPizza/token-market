import React from 'react';
import { footerLinks, socialLinks } from '../data/mockData';

interface FooterProps {
  readonly className?: string;
}

const socialIconMap: Record<string, string> = {
  twitter: '𝕏',
  telegram: '✈️',
  discord: '💬',
  github: '⌘',
};

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={`bg-[#000000] border-t border-[#1A1A1A] py-12 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00D4FF]" />
              <span className="text-white text-xl font-semibold">Token Market</span>
            </div>
            <p className="text-[#B0B0B0] text-sm">
              The world&apos;s most trusted cryptocurrency exchange.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#B0B0B0] hover:text-white text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#B0B0B0] hover:text-white text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#B0B0B0] hover:text-white text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#1A1A1A]">
          <p className="text-[#666666] text-sm mb-4 md:mb-0">
            © 2026 Token Market. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={`#${social.name.toLowerCase()}`}
                className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white hover:bg-[#252525] transition-colors"
              >
                {socialIconMap[social.icon]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
