import type React from "react";
import { LayoutMain } from "@/homepage/styles/Components/Layout/styles";
import { Footer } from "../Footer";
import { Header } from "../Header";
import { RemoveLayoutBadge } from "./RemoveLayoutBadge";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Header />
    <LayoutMain>{children}</LayoutMain>
    <Footer />
    <RemoveLayoutBadge />
  </>
);

export default Layout;
