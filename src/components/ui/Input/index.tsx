import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";
import {
  ErrorMessage,
  InputElement,
  InputWrapper,
  Label,
} from "@/ui/styles/Components/Input/styles";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, ...rest }, ref) => (
    <InputWrapper>
      {label && <Label htmlFor={id}>{label}</Label>}
      <InputElement
        ref={ref}
        id={id}
        hasError={Boolean(error)}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
    </InputWrapper>
  ),
);

Input.displayName = "Input";
