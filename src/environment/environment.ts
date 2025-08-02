// environment.ts
export const environment = {
  production: false,
  get baseUrl() {
    // window erişimi sadece browser'da mümkün!
    const host = window.location.hostname;
    if (host.includes('localhost')) {
      return 'http://localhost:8080';
    }
    return 'https://store-of-morpheus-ui-backend.onrender.com';
  }
};
