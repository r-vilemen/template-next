import type { FC, ReactNode } from "react";
import { useEffect } from "react";
import {
  CloseButton,
  ModalElement,
  ModalTitle,
  Overlay,
} from "@/ui/styles/Components/Modal/styles";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export const Modal: FC<ModalProps> = ({ open, onClose, title, children }) => {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <Overlay onClick={onClose}>
      <ModalElement
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        {title && <ModalTitle>{title}</ModalTitle>}
        <CloseButton onClick={onClose} aria-label="Fechar">
          ×
        </CloseButton>
        {children}
      </ModalElement>
    </Overlay>
  );
};
