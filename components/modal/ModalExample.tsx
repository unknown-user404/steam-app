'use client';

import { useState } from 'react';
import ModalTriggerButton from '../buttons/ModalTriggerButton';
import Modal from './Modal';
import ModalContent from './ModalContent';

export default function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const handleOpen = async () => {
    setIsOpen(true);
    setIsLoading(true);
    setLoadError(null);

    try {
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
