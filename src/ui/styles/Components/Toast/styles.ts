import styled from "styled-components";

export type ToastVariant = "success" | "error" | "info";

export const ToastContainer = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 1100;
`;

export const ToastItem = styled.div<{ variant: ToastVariant }>`
  min-width: 240px;
  padding: 12px 16px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme, variant }) => {
    if (variant === "success") return theme.colors.backgrounds.quaternary;
    if (variant === "error") return "#e74c3c";
    return theme.colors.backgrounds.primary;
  }};
  color: ${({ theme }) => theme.colors.text.primary};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  animation: toast-in 0.25s ease;

  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
