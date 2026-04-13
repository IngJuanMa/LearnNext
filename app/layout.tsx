import '@/app/ui/global.css'
import {inter} from '@/app/ui/fonts'
import { robotoMono } from '@/app/ui/fonts';
import {montserrat} from '@/app/ui/fonts'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
       <body className={`${montserrat.className} antialiased`}>{children}</body>
    </html>
  );
}
