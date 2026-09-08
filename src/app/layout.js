import './globals.css';

export const metadata = {
  title: 'Google Family Link — Ebeveyn Denetimi ve Cihaz Kilit Yönetimi',
  description: 'Google Family Link Ebeveyn Denetimi Servisi. Çocuğunuzun cihazını güvenle bağlayın, uygulama izinlerini yönetin ve uzaktan cihaz kilit ayarlarını yapılandırın.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="antialiased selection:bg-blue-600 selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
