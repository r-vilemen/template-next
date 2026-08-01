import { useCopyCommand } from "@/hooks/useCopyCommand";
import { useLanguage } from "@/i18n/LanguageContext";
import { CommandCopy } from "@/ui/styles/Pages/home/styles";

interface CopyCommandButtonProps {
  command: string;
  label: string;
}

export function CopyCommandButton({ command, label }: CopyCommandButtonProps) {
  const { t } = useLanguage();
  const { status, copy } = useCopyCommand();
  const common = t("common");

  const labelText =
    status === "copied" ? common.copied : status === "failed" ? common.copyFailed : common.copy;

  return (
    <CommandCopy
      onClick={() => copy(command)}
      data-status={status}
      aria-label={`${label}: ${command}`}
    >
      {labelText}
    </CommandCopy>
  );
}
