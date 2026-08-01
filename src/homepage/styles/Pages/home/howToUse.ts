import styled from "styled-components";
import { Section } from "./styles";

export const HowToUseSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const HowToUseTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 40px;

  @media ${({ theme }) => theme.breaks.md} {
    justify-content: center;
  }
`;

export const HowToUseTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 10px 16px;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.border.colors.secondary : theme.colors.border.colors.tertiary)};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  color: ${({ theme, $active }) => ($active ? theme.colors.text.secondary : theme.colors.text.primary)};
  font-weight: 600;
  font-size: 0.9375rem;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.backgrounds.secondary : theme.colors.backgrounds.quaternary};
    color: ${({ theme }) => theme.colors.text.tertiary};
    font-size: 0.75rem;
    font-weight: 700;
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
  }
`;

export const HowToUsePanel = styled.div`
  margin-top: 24px;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.tertiary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};

  p {
    margin-bottom: 16px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.text.quinary};
  }

  &[hidden] {
    display: none;
  }
`;

export const HowToUseArrows = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

const ArrowButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 50%;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 1.25rem;
  line-height: 1;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HowToUsePrev = styled(ArrowButton)``;
export const HowToUseNext = styled(ArrowButton)``;
