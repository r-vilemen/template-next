import Link from "next/link";
import { Container } from "@/ui/styles/Pages/404/styles";

export default function Custom404() {
  return (
    <Container>
      <h1>404</h1>
      <p>Esta página não foi encontrada</p>
      <Link href="/">Ir para página inicial</Link>
    </Container>
  );
}
