'use client';

import React, { useEffect, useRef } from 'react';

interface Citation {
  label: string;
  text: string;
  source: string;
}

interface Props {
  citation: Citation;
  onClose: () => void;
}

export default function CitationModal({ citation, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      onClick={handleOverlayClick}
    >
      <div className="bg-white max-w-lg w-full mx-4 p-6 shadow-lg rounded-lg">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-serif font-bold text-gray-900">
            {citation.label}
          </h3>
          <button
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          {citation.text}
        </p>
        <p className="text-gray-500 text-xs">
          Source: <span className="italic">{citation.source}</span>
        </p>
        <button
          className="mt-4 text-sm text-blue-600 hover:text-blue-800 underline"
          onClick={() => window.open(citation.source, '_blank')}
        >
          Read original
        </button>
      </div>
    </div>
  );
}
