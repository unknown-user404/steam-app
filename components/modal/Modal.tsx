'use client';

import { createPortal } from 'react-dom';
import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel?: string;
}

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

export default function Modal({
  isOpen,
  onClose,
  children,
  ariaLabel = 'ダイアログ',
}: ModalProps) {
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  // useRef は描画をまたいで値を覚えておく。下の ref={dialogRef} でダイアログと結び付け、
  // dialogRef.current?.focus() でキーボードの操作先をダイアログに移す。
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    // 初回の HTML をサーバーで作るときは document がない。ブラウザで表示された後に動く useEffect で取得する。
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    // 親が新しい onClose を渡しても、キー操作の登録をやり直さず最新の関数を呼べるようにする。
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    // 末尾の [isOpen, portalRoot] のどちらかが変わると、この処理をやり直す。
    // モーダルが開き、表示先の body も用意できたときだけキー操作を登録する。
    if (!isOpen || !portalRoot) return;

    // 閉じたときに元の操作位置に戻れるよう、フォーカス中の要素と背景のスクロール設定を覚えておく。
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      // 説明文の読み込み後にリンクが増えることもあるため、Tab が押された時点で移動先を調べる。
      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter(
        (element) =>
          !element.hasAttribute('disabled') &&
          element.getAttribute('aria-hidden') !== 'true',
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      // 最後で Tab を押したら先頭へ、先頭で Shift + Tab を押したら最後へ戻し、背景への移動を防ぐ。
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (
        event.shiftKey &&
        (activeElement === firstElement || !dialog.contains(activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement ||
          activeElement === dialog ||
          !dialog.contains(activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // 閉じるときに React がこの関数を呼ぶ。キー操作の登録を解除し、スクロールとフォーカスを開く前に戻す。
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, [isOpen, portalRoot]);

  if (!isOpen || !portalRoot) return null;

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    // 本文のクリックも背景まで伝わるので、クリック元（target）が背景自身（currentTarget）のときだけ閉じる。
    if (event.target === event.currentTarget) {
      onCloseRef.current();
    }
  };

  // React 上では ModalExample の子のまま、実際の HTML は body 直下に置き、親要素の表示範囲に縛られないようにする。
  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onClick={handleOverlayClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[1020px] overflow-y-auto rounded-xl bg-white p-6 text-slate-900 shadow-2xl outline-none dark:bg-slate-900 dark:text-slate-100"
      >
        <button
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label="モーダルを閉じる"
          className="absolute right-4 top-4 rounded px-2 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          閉じる
        </button>
        <div className="">{children}</div>
        
        <button
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label="モーダルを閉じる"
          className="flex justify-center mx-auto mt-6 rounded bg-slate-800 px-5 py-2 font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          閉じる
        </button>
      </div>
    </div>,
    portalRoot,
  );
}
