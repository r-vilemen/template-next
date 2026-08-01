import type { ButtonHTMLAttributes, FC, ReactNode } from "react";
import {
  ButtonElement,
  type ButtonSize,
  type ButtonVariant,
} from "@/ui/styles/Components/Button/styles";
import { Spinner } from "../Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  children,
  ...rest
}) => (
  <ButtonElement
    variant={variant}
    size={size}
    fullWidth={fullWidth}
    disabled={disabled || loading}
    {...rest}
  >
    {loading && <Spinner size={16} />}
    {children}
  </ButtonElement>
);
