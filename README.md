# 🌙 Rüya Dükkanı - UI (Frontend / Angular)

> **TR** | Angular ile geliştirilmiş Rüya Dükkanı'nın kullanıcı arayüzü  
> **EN** | The user interface of Dream Shop built with Angular  
> **NL** | Gebouwd met Angular: de gebruikersinterface van Droom Winkel

---

## 🛠️ Teknolojiler | Technologies | Technologieën

- Angular
- TypeScript
- RxJS
- HTML5, CSS3

---

## 🚀 Kurulum & Çalıştırma | Setup & Run | Installatie & Starten

### 1. Depoyu Klonlayın / Clone the Repository

git clone https://github.com/mcuneytozturkc/store-of-morpheus-ui.git

cd Store-of-morpheus-ui

### 2. Bağımlılıkları Kurun / Install Dependencies

npm install

### 3. Ortam Dosyasını Ayarlayın / Set Environment Variables

`src/environments/environment.ts` dosyasında backend API URL’sini belirtin:

``` typescript
export const environment = {
  production: false,
  apiUrl: 'https://store-of-morpheus-ui-backend.onrender.com' // Spring Boot backend adresi
};
```

### 4. Projeyi Başlatın / Start the Project

ng serve

`Uygulama için` http://localhost:4200  `adresini ziyaret edin.`
