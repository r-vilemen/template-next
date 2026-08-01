import styled from "styled-components";

export const CommandCopy = styled.button`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 0.8125rem;
`;
