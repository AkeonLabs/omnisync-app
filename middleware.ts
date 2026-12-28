import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['tr', 'en'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false, // Tarayıcı diline göre /tr veya /en yönlendirmesini kapatır
});

export const config = {
  matcher: [
    /*
     * Aşağıdaki yollar hariç tüm isteklerde middleware çalıştır:
     * - api (API rotaları)
     * - _next/static (statik dosyalar)
     * - _next/image (görsel optimizasyon dosyaları)
     * - favicon.ico (favicon dosyası)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
