
import { Geist, Geist_Mono } from "next/font/google";
//Importa las funciones para cargar las fuentes "Geist" y "Geist Mono" desde Google Fonts usando Next.js.
import "./globals.css";
//Importa los estilos globales definidos en el archivo globals.css para que se apliquen a toda la aplicación.

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
//Crea una instancia de la fuente "Geist Sans", asignando una variable CSS para usarla y especificando el 
//subconjunto de caracteres latinos.

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gestión de Clientes",
  description: "Aplicación CRUD para gestión de clientes",
};
//Define metadatos para la aplicación, como el título y la descripción. Next.js puede usar esto 
//para SEO y etiquetas HTML.

export default function RootLayout({ children }) {
//Declara el componente principal de layout que envolverá toda la aplicación.

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
