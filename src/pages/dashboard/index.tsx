import { signOut, useSession } from "next-auth/react";
import SEO from "@/components/SEO";
import { DashboardPageTextsSEO } from "@/components/SEO/seoTexts";
import { Button } from "@/components/ui/Button";
import { withAuth } from "@/lib/withAuth";
import { Container } from "@/ui/styles/Pages/dashboard/styles";

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <Container>
      <SEO
        title={DashboardPageTextsSEO.title}
        description={DashboardPageTextsSEO.description}
        keywords={DashboardPageTextsSEO.keywords}
        author={DashboardPageTextsSEO.author}
        url={DashboardPageTextsSEO.url}
      />

      <h1>Dashboard</h1>
      <p>Bem-vindo, {session?.user?.name ?? "usuário"}!</p>
      <Button variant="ghost" onClick={() => signOut()}>
        Sair
      </Button>
    </Container>
  );
}

export const getServerSideProps = withAuth();
