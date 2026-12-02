import React, { useState } from 'react';
import { Church } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#EAE3D5] via-[#DFD5C3] to-[#D1C4AD] flex flex-col items-center justify-center p-6 text-center text-[#4B443B]"
      >
        <Church className="w-8 h-8 text-[#1D4B38] mb-2 opacity-75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
