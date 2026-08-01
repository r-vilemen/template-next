import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import SEO from "@/components/SEO";
import { LoginPageTextsSEO } from "@/components/SEO/seoTexts";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { Container, ErrorMessage, Form, Hint } from "@/ui/styles/Pages/login/styles";

export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  if (status === "loading" || status === "authenticated") {
    return null;
  }

  const callbackUrl =
    typeof router.query.callbackUrl === "string" ? router.query.callbackUrl : "/dashboard";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", { email, password, redirect: false });

    if (result?.error) {
      setError("Credenciais inválidas. Tente novamente.");
      setLoading(false);
      return;
    }

    showToast("Login realizado com sucesso!", "success");
    router.push(callbackUrl);
  };

  return (
    <Container>
      <SEO
        title={LoginPageTextsSEO.title}
        description={LoginPageTextsSEO.description}
        keywords={LoginPageTextsSEO.keywords}
        author={LoginPageTextsSEO.author}
        url={LoginPageTextsSEO.url}
      />

      <Form onSubmit={handleSubmit}>
        <h1>Entrar</h1>

        <Input
          label="E-mail"
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="admin@example.com"
          autoComplete="email"
          required
        />

        <Input
          label="Senha"
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="********"
          autoComplete="current-password"
          required
        />

        {error && <ErrorMessage role="alert">{error}</ErrorMessage>}

        <Button type="submit" loading={loading} fullWidth>
          Entrar
        </Button>

        <Hint>Demo: admin@example.com / admin123</Hint>
      </Form>
    </Container>
  );
}
