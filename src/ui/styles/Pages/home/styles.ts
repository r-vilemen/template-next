import Link from "next/link";
import styled, { css, keyframes } from "styled-components";

export const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const Section = styled.section`
  padding: 96px 0;
  scroll-margin-top: 64px;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const SectionSubtitle = styled.p`
  margin-top: 12px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.quaternary};
`;

export const gradientShift = keyframes`
  0% {
    background-position: 0% center;
  }
  100% {
    background-position: 200% center;
  }
`;

export const CommandBlock = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
`;

export const CommandCode = styled.code`
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.875rem;
  white-space: pre-wrap;
  word-break: break-word;
  color: ${({ theme }) => theme.colors.text.primary};
`;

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
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &[data-status="copied"] {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &[data-status="failed"] {
    border-color: #e05252;
    color: #e05252;
  }
`;

export const Cta = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: ${({ theme }) => theme.colors.backgrounds.secondary};
  color: ${({ theme }) => theme.colors.text.tertiary};
  font-weight: 600;
  text-decoration: none;
  transition:
    filter 0.2s ease,
    transform 0.2s ease;

  &:hover {
    filter: brightness(0.92);
    transform: translateY(-2px);
  }
`;

export const CtaGhost = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
    transform: translateY(-2px);
  }
`;

export const cardHover = css`
  border-color: ${({ theme }) => theme.colors.border.colors.secondary};
  box-shadow: 0 12px 32px rgba(42, 250, 168, 0.12);
`;
