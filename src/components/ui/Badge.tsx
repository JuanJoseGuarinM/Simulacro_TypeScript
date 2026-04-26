import React from 'react';

type Props = {
  children: React.ReactNode;
  color?: 'green' | 'yellow' | 'red' | 'gray';
};

export default function Badge({ children, color = 'gray' }: Props) {
  const bg = color === 'green' ? 'bg-green-100 text-green-800' : color === 'yellow' ? 'bg-yellow-100 text-yellow-800' : color === 'red' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800';
  return <span className={`px-2 py-0.5 rounded text-sm ${bg}`}>{children}</span>;
}
