'use client';

import type {
  ButtonHTMLAttributes,
  MouseEventHandler,
} from 'react';

type ModalTriggerButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type'
> & {
  onClick: MouseEventHandler<HTMLButtonElement>;
};

export default function ModalTriggerButton({
  children,
  className,
  ...props
}: ModalTriggerButtonProps) {
  return (
    <button
      {...props}
      type="button"
      className={`rounded bg-slate-800 px-5 py-2 font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className ?? ''}`}
    >
      {children}
    </button>
  );
}
