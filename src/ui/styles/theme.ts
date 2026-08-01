const theme = {
  fonts: {
    primary: "var(--font-lexend), var(--font-montserrat), sans-serif",
    secondary: "var(--font-montserrat), var(--font-lexend), sans-serif",
  },
  breaks: {
    minimobile: "max-width: 340px",
    mobile: "max-width: 767px",
    tablet: "min-width: 768px and max-width: 1023px",
    desktop: "min-width: 1024px",
    xs: "min-width: 0px",
    sm: "min-width: 576px",
    md: "min-width: 768px",
    lg: "min-width: 992px",
    xl: "min-width: 1200px",
    xxl: "min-width: 1400px",
  },
  colors: {
    backgrounds: {
      primary: "#000000",
      secondary: "#2AFAA8",
      tertiary: "#ffffff",
      quaternary: "#12b072",
      quinary: "#232323",
      sextenary: "#A4B8B0",
      septenary: "#527165",
    },
    text: {
      primary: "#ffffff",
      secondary: "#2AFAA8",
      tertiary: "#000000",
      quaternary: "#979797",
      quinary: "#c1c1c1",
    },
    border: {
      colors: {
        primary: "#ffffff",
        secondary: "#2AFAA8",
        tertiary: "#797979",
        quaternary: "#b3edd2",
        quinary: "#BCBEC0",
      },
    },
  },
  sizes: {
    font: {
      primary: "1rem",
      secondary: "1.5rem",
      tertiary: "2rem",
    },
    border: {
      primary: "2px",
      secondary: "1px",
      radius: {
        primary: "9px",
        secondary: "36px",
        tertiary: "25px",
      },
    },
  },
};

export default theme;
