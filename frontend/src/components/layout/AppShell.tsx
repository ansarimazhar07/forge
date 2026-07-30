import React from "react";
import { NavBar } from "../navigation/NavBar";
import { Footer } from "../navigation/Footer";

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary transition-colors duration-200">
      <NavBar />
      <main className="flex-grow py-8">{children}</main>
      <Footer />
    </div>
  );
};
