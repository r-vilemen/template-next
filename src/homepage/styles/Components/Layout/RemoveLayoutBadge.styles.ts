import styled from "styled-components";

export const BadgeButton = styled.button`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1000;
  padding: 12px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
  color: ${({ theme }) => theme.colors.text.tertiary};
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

  &:hover {
    background-color: ${({ theme }) => theme.colors.backgrounds.primary};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const ModalWarning = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.quaternary};
  line-height: 1.5;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
`;
