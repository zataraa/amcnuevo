import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from '../sections/Footer';
import WhatsAppFloat from './WhatsAppFloat';

type Props = {
  children: ReactNode;
};

export default function PageShell({ children }: Props) {
  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
