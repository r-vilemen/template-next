import type { FC } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  BadgeButton,
  ModalActions,
  ModalWarning,
} from "@/homepage/styles/Components/Layout/RemoveLayoutBadge.styles";

interface RemoveLayoutBadgeProps {
  enabled?: boolean;
}

export const RemoveLayoutBadge: FC<RemoveLayoutBadgeProps> = ({
  enabled = process.env.NODE_ENV === "development",
}) => {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!enabled) {
    return null;
  }

  const handleRemove = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/remove-homepage", {
        method: "POST",
      });
      const result = (await response.json()) as { success?: boolean };

      if (!response.ok || !result.success) {
        throw new Error("Removal failed");
      }

      setOpen(false);
      showToast("Layout de exemplo removido. Recarregue a página.", "success");
    } catch {
      showToast("Falha ao remover o layout. Tente novamente.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BadgeButton type="button" onClick={() => setOpen(true)}>
        Remover layout de exemplo
      </BadgeButton>
      <Modal open={open} onClose={() => setOpen(false)} title="Remover layout de exemplo">
        <ModalWarning>
          Esta ação apaga a pasta src/homepage e reverte _app.tsx, index.tsx e GlobalStyles.ts para
          o estado placeholder.
        </ModalWarning>
        <ModalActions>
          <Button variant="ghost" onClick={() => setOpen(false)} disabled={loading}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleRemove} loading={loading}>
            Remover e limpar
          </Button>
        </ModalActions>
      </Modal>
    </>
  );
};
