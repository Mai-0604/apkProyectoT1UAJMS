import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'bo.edu.uajms.biblioteca',
  appName: 'Biblioteca',
  webDir: 'www',
  server: {
    // El backend corre en http (sin SSL): la app usa http://localhost como origen
    // y Android permite peticiones http (cleartext) hacia la IP de la PC.
    androidScheme: 'http',
    cleartext: true,
  },
};

export default config;
