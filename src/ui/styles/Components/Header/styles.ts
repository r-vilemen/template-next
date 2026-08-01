import Link from "next/link";
import styled, { css } from "styled-components";

export const HeaderWrap = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 0 24px;
  background-color: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media ${({ theme }) => theme.breaks.lg} {
    padding: 0 48px;
  }
`;

export const LogoLink = styled(Link)`
  font-weight: 700;
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HeaderNav = styled.nav`
  display: none;
  align-items: center;
  gap: 4px;

  @media ${({ theme }) => theme.breaks.md} {
    display: flex;
  }
`;

export const HeaderNavLink = styled.a`
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.text.quinary};
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text.primary};
  }

  &[aria-current="true"] {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const TogglePill = styled.div`
  display: inline-flex;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: 999px;
`;

export const ToggleButton = styled.button<{ $active: boolean }>`
  padding: 5px 12px;
  border: none;
  border-radius: 999px;
  background-color: transparent;
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${({ theme, $active }) => ($active ? theme.colors.text.tertiary : theme.colors.text.quinary)};

  ${({ theme, $active }) =>
    $active &&
    css`
      background-color: ${theme.colors.backgrounds.secondary};
    `}

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export const HeaderLoginLink = styled(Link)`
  display: inline-flex;
  padding: 8px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.border.colors.secondary};
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${({ theme }) => theme.breaks.mobile} {
    ${TogglePill} {
      display: none;
    }

    ${HeaderLoginLink} {
      display: none;
    }
  }
`;

export const BurgerButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid ${({ theme }) => theme.colors.border.colors.tertiary};
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text.primary};

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

export const MobileMenu = styled.div<{ $open: boolean }>`
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  display: ${({ $open }) => ($open ? "flex" : "none")};
  flex-direction: column;
  gap: 8px;
  padding: 16px 24px 24px;
  background-color: rgba(0, 0, 0, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media ${({ theme }) => theme.breaks.md} {
    display: none;
  }
`;

export const MobileMenuLink = styled.a`
  padding: 10px 12px;
  border-radius: ${({ theme }) => theme.sizes.border.radius.primary};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.primary};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;
