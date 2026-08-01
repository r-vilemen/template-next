import type { FC } from "react";
import { SpinnerElement } from "@/ui/styles/Components/Spinner/styles";

interface SpinnerProps {
  size?: number;
}

export const Spinner: FC<SpinnerProps> = ({ size = 24 }) => (
  <SpinnerElement size={size} role="status" aria-label="Carregando" />
);
