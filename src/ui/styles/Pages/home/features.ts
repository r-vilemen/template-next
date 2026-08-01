import styled, { css } from "styled-components";
import { cardHover, Section } from "./styles";

export const FeaturesSection = styled(Section)`
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 48px;

  @media ${({ theme }) => theme.breaks.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  @media ${({ theme }) => theme.breaks.lg} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const FeatureCard = styled.article<{ $inView: boolean; $delay: number }>`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.tertiary};
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.5s ease,
    transform 0.5s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  transition-delay: ${({ $delay }) => `${$delay * 60}ms`};

  ${({ $inView }) =>
    $inView &&
    css`
      opacity: 1;
      transform: translateY(0);
    `}

  &:hover {
    ${cardHover}
  }
`;

export const FeatureIcon = styled.div`
  margin-bottom: 16px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;

export const FeatureTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const FeatureDescription = styled.p`
  margin-top: 8px;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;
