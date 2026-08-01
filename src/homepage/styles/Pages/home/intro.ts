import styled from "styled-components";
import { gradientShift, Section } from "./styles";

export const IntroSection = styled(Section)`
  text-align: center;
  background-color: ${({ theme }) => theme.colors.backgrounds.primary};
`;

export const IntroBadge = styled.span`
  display: inline-flex;
  padding: 6px 14px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const IntroTitle = styled.h1`
  margin-top: 24px;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.text.primary} 0%,
    ${({ theme }) => theme.colors.backgrounds.secondary} 25%,
    ${({ theme }) => theme.colors.backgrounds.quaternary} 50%,
    ${({ theme }) => theme.colors.backgrounds.secondary} 75%,
    ${({ theme }) => theme.colors.text.primary} 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${gradientShift} 8s linear infinite;
`;

export const IntroSubtitle = styled.p`
  max-width: 560px;
  margin: 16px auto 0;
  font-size: 1.125rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const IntroCtas = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
`;
