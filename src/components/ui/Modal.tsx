import React from 'react';

type Props = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children?: React.ReactNode;
};

export default function Modal({ open, title, onClose, children }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="bg-white p-4 rounded max-w-lg w-full">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-semibold">{title}</h4>
          <button onClick={onClose}>Cerrar</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
