import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
`;

export const ModalElement = styled.div`
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.secondary};
  color: ${({ theme }) => theme.colors.text.tertiary};
`;

export const ModalTitle = styled.h2`
  font-size: 1.25rem;
  margin-bottom: 16px;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 16px;
  border: none;
  background: none;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.text.quaternary};

  &:hover {
    color: ${({ theme }) => theme.colors.text.tertiary};
  }
`;
