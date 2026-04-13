import { Inter, Roboto_Mono,Montserrat,Lusitana } from 'next/font/google';

export const inter = Inter({ subsets: ['latin'] });
export const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});
export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'], // Selecciona los pesos necesarios
  variable: '--font-montserrat', // Opcional: para usar con Tailwind
});

export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});
