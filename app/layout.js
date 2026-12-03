import './globals.css';
import Nav from '../components/Nav';

export const metadata = {
  title: 'Starbro - Write. Compete. Get discovered.',
  description:
    'Starbro is a home for aspiring movie writers. Upload your script, dialogue or scene, compete every month, and get featured on the banner.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}