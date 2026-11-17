'use client';

import { useState } from 'react';
import ModalTriggerButton from '../buttons/ModalTriggerButton';
import Modal from './Modal';
import ModalContent from './ModalContent';

export default function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ModalTriggerButton onClick={() => setIsOpen(true)}>
        技術内容
      </ModalTriggerButton>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        ariaLabel="モーダルタイトル"
      >
        <ModalContent
          title="モーダルタイトル"
          description="これは共通モーダルコンポーネントの表示例です。内容はpropsで渡し、childrenに別のコンポーネントを配置することもできます。"
        />
      </Modal>
    </>
  );
}
