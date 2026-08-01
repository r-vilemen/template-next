import type { GetServerSideProps, GetServerSidePropsContext } from "next";
import type { Session } from "next-auth";
import { auth } from "@/auth";

type GetServerSidePropsWithSession<P extends Record<string, unknown>> = (
  context: GetServerSidePropsContext,
  session: Session,
) => ReturnType<GetServerSideProps<P>>;

export const withAuth =
  <P extends Record<string, unknown>>(
    getServerSideProps?: GetServerSidePropsWithSession<P>,
  ): GetServerSideProps<P> =>
  async (context) => {
    const session = await auth(context);

    if (!session) {
      const callbackUrl = encodeURIComponent(context.resolvedUrl);

      return {
        redirect: {
          destination: `/login?callbackUrl=${callbackUrl}`,
          permanent: false,
        },
      };
    }

    if (getServerSideProps) {
      return getServerSideProps(context, session);
    }

    return { props: {} as P };
  };
