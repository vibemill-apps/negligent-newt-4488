'use client';

import React, { useState } from 'react';

interface Props {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function ExpandableSection({ title, children, defaultOpen = false }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex items-center justify-between w-full text-left text-lg font-serif italic text-gray-800 hover:text-gray-600 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <span className="text-2xl ml-4">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-700 leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}
