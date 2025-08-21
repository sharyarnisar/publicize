import { Urbanist, Nunito } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "slick-carousel/slick/slick.css";
import "./assets/main.css";
import Header1 from './Components/Header/Header1';
import Footer from './Components/Footer/Footer';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--body-color-font',
});
const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--heading-font',
});

export const metadata = {
  title: {
    absolute: '',
    default: 'publicize IT - Digital Solutions & IT Consulting',
    template: '%s | publicize IT',
  },
  description: 'publicize IT delivers innovative digital solutions, IT consulting, and support for modern businesses.',
  openGraph: {
    title: 'publicize IT - Digital Solutions & IT Consulting',
    description: 'publicize IT delivers innovative digital solutions, IT consulting, and support for modern businesses.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="author" content="publicize IT" />
        <link rel="icon" href="/assets/images/log.png" sizes="any" />
      </head>
      <body className={`${urbanist.variable} ${nunito.variable}`}>
        <div className='main-page-area'>
          <Header1 />
        {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
