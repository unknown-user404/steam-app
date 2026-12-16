'use client';

import type {
  ButtonHTMLAttributes,
  MouseEventHandler,
} from 'react';

// フォーム内に置いても送信しないよう、下で type="button" に固定する。
// Omit で type を除いておくと、呼び出し側が type を指定したときに TypeScript が知らせてくれる。
type ModalTriggerButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type'
> & {
  onClick: MouseEventHandler<HTMLButtonElement>;
};

// ボタンの文言は children に入り、親が渡した onClick などの残りの属性は ...props で button に引き継ぐ。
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
