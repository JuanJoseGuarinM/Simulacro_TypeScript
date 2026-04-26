import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
};

export default function Button({ variant = 'primary', children, ...rest }: Props) {
  const base = 'px-3 py-1 rounded';
  const cls = variant === 'primary' ? 'bg-blue-600 text-white' : variant === 'secondary' ? 'bg-gray-200' : 'bg-transparent';
  return (
    <button className={`${base} ${cls}`} {...rest}>
      {children}
    </button>
  );
}
