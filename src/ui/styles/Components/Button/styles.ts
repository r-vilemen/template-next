import styled, { css } from "styled-components";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.backgrounds.primary};
    color: ${({ theme }) => theme.colors.text.primary};
    border: 1px solid ${({ theme }) => theme.colors.backgrounds.primary};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.backgrounds.quaternary};
      border-color: ${({ theme }) => theme.colors.backgrounds.quaternary};
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.backgrounds.secondary};
    color: ${({ theme }) => theme.colors.text.tertiary};
    border: 1px solid ${({ theme }) => theme.colors.backgrounds.secondary};

    &:hover:not(:disabled) {
      filter: brightness(0.92);
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.text.tertiary};
    border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
    }
  `,
};

const sizeStyles: Record<ButtonSize, ReturnType<typeof css>> = {
  sm: css`
    padding: 6px 12px;
    font-size: 0.875rem;
  `,
  md: css`
    padding: 10px 20px;
    font-size: 1rem;
  `,
  lg: css`
    padding: 14px 28px;
    font-size: 1.125rem;
  `,
};

export const ButtonElement = styled.button<{
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    filter 0.2s ease;

  ${({ variant }) => variantStyles[variant]}
  ${({ size }) => sizeStyles[size]}
  ${({ fullWidth }) =>
    fullWidth &&
    css`
    width: 100%;
  `}

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;
