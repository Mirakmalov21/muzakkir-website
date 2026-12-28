// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Saytning haqiqiy manzili: canonical, og:url va sitemap şundan olinadi.
  site: 'https://muzakkir.uz',
  // Inglizça sahifa avval /en/ da edi; endi u asosiy sahifa. Eski havolalar işlayveradi.
  redirects: { '/en': '/' },
  server: {
    // Standart holatda server faqat IPv6 [::1] da tinglaydi va
    // http://127.0.0.1:4321 ochilmaydi. IPv4 manzil "localhost" bilan ham işlaydi.
    host: '127.0.0.1',
    port: 4321,
  },
});
