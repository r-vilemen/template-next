import styled from "styled-components";
import { Section } from "./styles";

export const CommandsSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const CommandList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 48px;
`;

export const CommandRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};

  @media ${({ theme }) => theme.breaks.md} {
    flex-direction: row;
    align-items: center;
    gap: 16px;
  }
`;

export const CommandLabel = styled.span`
  min-width: 200px;
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;
