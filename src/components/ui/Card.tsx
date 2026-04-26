import React from 'react';

type Props = {
  children: React.ReactNode;
  title?: string;
};

export default function Card({ children, title }: Props) {
  return (
    <div className="border rounded p-4 shadow-sm bg-white">
      {title && <h3 className="font-semibold mb-2">{title}</h3>}
      <div>{children}</div>
    </div>
  );
}
