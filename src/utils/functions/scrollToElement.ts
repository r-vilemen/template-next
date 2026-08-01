import type { RefObject } from "react";

export const scrollToElement = (ref: RefObject<HTMLElement | null>) => {
  ref?.current?.scrollIntoView({ behavior: "smooth" });
};
