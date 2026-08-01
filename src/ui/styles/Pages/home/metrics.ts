import styled from "styled-components";
import { cardHover, Section } from "./styles";

export const MetricsSection = styled(Section)`
  text-align: center;
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 48px;

  @media ${({ theme }) => theme.breaks.lg} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const MetricsCard = styled.div`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    ${cardHover}
  }

  & > span {
    display: block;
    margin-top: 8px;
    font-size: 0.9375rem;
    color: ${({ theme }) => theme.colors.text.quinary};
  }
`;

export const MetricsValue = styled.div`
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text.secondary};

  small {
    margin-left: 2px;
    font-size: 1.25rem;
    font-weight: 600;
  }
`;

export const MetricsHeading = styled.h3`
  margin-top: 48px;
  font-size: clamp(1.5rem, 3.5vw, 2rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const MetricsCtas = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
`;
