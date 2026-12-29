// components/Layout.tsx
import React from "react";
import { NavBar } from "../components/navbar/navBar";
import { SideNav } from "../components/sideNav/sideNav";
type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <>
    <header>
      <NavBar />
    </header>
    <div className="flex gap-0 ">
      <SideNav />
      <main className="w-full">{children}</main>
    </div>
  </>
);

export default Layout;
