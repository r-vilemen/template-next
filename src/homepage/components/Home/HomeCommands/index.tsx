import { useLanguage } from "@/homepage/i18n/LanguageContext";
import {
  CommandLabel,
  CommandList,
  CommandRow,
  CommandsSection,
} from "@/homepage/styles/Pages/home/commands";
import {
  CommandBlock,
  CommandCode,
  Container,
  SectionSubtitle,
  SectionTitle,
} from "@/homepage/styles/Pages/home/styles";
import { CopyCommandButton } from "../CopyCommandButton";

export function HomeCommands() {
  const { t } = useLanguage();
  const commands = t("commands");

  return (
    <CommandsSection id="commands">
      <Container>
        <SectionTitle>{commands.title}</SectionTitle>
        <SectionSubtitle>{commands.subtitle}</SectionSubtitle>
        <CommandList>
          {commands.items.map((item) => (
            <CommandRow key={item.command}>
              <CommandLabel>{item.label}</CommandLabel>
              <CommandBlock>
                <CommandCode>{item.command}</CommandCode>
                <CopyCommandButton command={item.command} label={item.label} />
              </CommandBlock>
            </CommandRow>
          ))}
        </CommandList>
      </Container>
    </CommandsSection>
  );
}
