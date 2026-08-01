import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    background-color: ${({ theme }) => theme.colors.backgrounds.tertiary};
    color: ${({ theme }) => theme.colors.text.tertiary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    cursor: pointer;

    :disabled {
      cursor: not-allowed;
    }
  }

  html {
    scroll-behavior: smooth;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  ::-webkit-scrollbar {
    width: 5px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgrounds.primary};
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(
      100deg,
      ${({ theme }) => theme.colors.backgrounds.primary} 20%,
      ${({ theme }) => theme.colors.backgrounds.quaternary} 50%,
      ${({ theme }) => theme.colors.backgrounds.quaternary} 100%
    );
    border-radius: 20px;
  }

  ::-moz-selection {
    color: ${({ theme }) => theme.colors.text.quaternary};
    background: ${({ theme }) => theme.colors.backgrounds.quaternary};
  }

  ::selection {
    color: ${({ theme }) => theme.colors.text.quaternary};
    background: ${({ theme }) => theme.colors.backgrounds.quaternary};
  }
`;

export default GlobalStyles;
