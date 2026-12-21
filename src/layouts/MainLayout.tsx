import type { ReactNode } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type MainLayoutProps = {
  children: ReactNode;
};

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <>
      <Header />

      <main id="main">
        {children}
      </main>

      <Footer />
    </>
  );
}