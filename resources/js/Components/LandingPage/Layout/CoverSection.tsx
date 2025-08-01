import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

interface CoverSectionProps {
  imageUrl?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

const CoverSection: React.FC<CoverSectionProps> = ({
  imageUrl = '',
  title = '',
  subtitle = '',
  description = '',
  socialLinks = {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#',
  },
}) => {
  return (
    <div className="relative w-full h-80 md:h-[300px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(4, 21, 28, 0.5)' }}
        >
          <div className="w-full text-white px-4 flex justify-between items-end md:px-12">
            <div>
              <h1 className="text-2xl md:text-5xl font-bold mb-4 max-w-md leading-8">{title}</h1>
            </div>
            <div className="flex justify-end items-center gap-4">
              <span className="font-bold">شارك</span>
              <div className="flex space-x-4 rtl:space-x-reverse">
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all"
                >
                  <FaTwitter className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all"
                >
                  <FaFacebookF className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverSection;
