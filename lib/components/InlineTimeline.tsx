'use client';

import React from 'react';

interface TimelineItem {
  date: string;
  label: string;
  value: string;
}

interface Props {
  items: TimelineItem[];
}

export default function InlineTimeline({ items }: Props) {
  return (
    <div className="relative pl-6 border-l-2 border-gray-300 space-y-6">
      {items.map((item, idx) => (
        <div key={idx} className="relative">
          <div className="absolute -left-[1.65rem] w-3 h-3 rounded-full bg-indigo-500 border-2 border-white" />
          <p className="text-xs text-gray-500 uppercase tracking-wider">{item.date}</p>
          <p className="text-sm font-medium text-gray-800 mt-1">{item.label}</p>
          <p className="text-sm text-gray-600 mt-0.5">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
