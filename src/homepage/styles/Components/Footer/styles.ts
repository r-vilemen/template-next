import Link from "next/link";
import styled from "styled-components";

export const FooterSection = styled.footer`
  padding: 64px 24px 0;
  background-color: ${({ theme }) => theme.colors.backgrounds.quinary};
`;

export const FooterContainer = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media ${({ theme }) => theme.breaks.md} {
    grid-template-columns: 2fr 1fr 1fr;
  }
`;

export const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FooterTitle = styled.h3`
  margin-bottom: 4px;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const FooterText = styled.p`
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text.quinary};
`;

export const FooterLink = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.text.quinary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const FooterBottom = styled.div`
  max-width: 1120px;
  margin: 48px auto 0;
  padding: 20px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.text.quaternary};
  text-align: center;
`;
