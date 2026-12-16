'use client';

import { useState } from 'react';
import ModalTriggerButton from '../buttons/ModalTriggerButton';
import Modal from './Modal';
import ModalContent from './ModalContent';

export default function ModalExample() {
  // 「技術内容」を押すと handleOpen が isOpen を true にする。Modal が onClose を呼ぶと false に戻る。
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const handleOpen = async () => {
    // 説明文の取得を待つ間も「読み込み中」を見せるため、先にモーダルを開く。
    setIsOpen(true);
    setIsLoading(true);
    setLoadError(null);

    try {
      // public 内のファイルは URL に public を含めずに読める。Markdown なので本文は text() で文字列として受け取る。
      const response = await fetch('/content/tech-description.md');
      if (!response.ok) {
        throw new Error(`説明文の読み込みに失敗しました (${response.status})`);
      }

      setDescription(await response.text());
    } catch (error) {
      setLoadError(
        error instanceof Error ? error.message : '説明文の読み込みに失敗しました。',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ModalTriggerButton onClick={handleOpen}>
        技術内容
      </ModalTriggerButton>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel="技術内容"
      >
        {/* <Modal> と </Modal> の間に書いた内容が、Modal.tsx の {children} の位置に表示される。 */}
        {isLoading ? (
          <p role="status">説明文を読み込み中です...</p>
        ) : loadError ? (
          <p role="alert">{loadError}</p>
        ) : (
          <ModalContent title="技術内容" description={description} />
        )}
      </Modal>
    </>
  );
}
