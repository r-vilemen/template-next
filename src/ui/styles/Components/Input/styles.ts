import styled from "styled-components";

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text.tertiary};
`;

export const InputElement = styled.input<{ hasError: boolean }>`
  width: 100%;
  padding: 10px 14px;
  border: 1px solid
    ${({ theme, hasError }) => (hasError ? "#e74c3c" : theme.colors.border.colors.tertiary)};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text.tertiary};
  background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.quaternary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.backgrounds.secondary};
  }
`;

export const ErrorMessage = styled.span`
  font-size: 0.875rem;
  color: #e74c3c;
`;
