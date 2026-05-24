# МоеРасположение — Mood Tracker

Angular + Firebase app за следење на расположението кај млади.

🌐 **Live demo:** [https://mood-tracker-d49de.web.app](https://mood-tracker-d49de.web.app)

---

## ⚡ Брзо стартување

### 1. Инсталирај ги зависностите
```bash
npm install --legacy-peer-deps
```

### 2. Постави Firebase проект

1. Оди на [https://console.firebase.google.com](https://console.firebase.google.com)
2. Кликни **Add project** → внеси ime (пр. `mood-tracker-mk`)
3. Оди на **Firestore Database** → **Create database** → избери **Start in test mode**
4. Оди на **Project settings** (копче горе лево) → **Your apps** → кликни **</>** (Web)
5. Регистрирај ја апликацијата, копирај ги `firebaseConfig` вредностите

### 3. Внеси ги Firebase вредностите

Отвори `src/environments/environment.ts` и замени ги placeholder вредностите:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSy...",           // <- твојот клуч
    authDomain: "mood-tracker-mk.firebaseapp.com",
    projectId: "mood-tracker-mk",
    storageBucket: "mood-tracker-mk.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
  }
};
```

### 4. Стартувај ја апликацијата
```bash
ng serve
```

Отвори [http://localhost:4200](http://localhost:4200)

---

## 📁 Структура на проектот

```
src/
├── app/
│   ├── components/
│   │   ├── log/           # Форма за денешен запис
│   │   └── history/       # Статистики и историја
│   ├── models/
│   │   └── mood-entry.model.ts   # TypeScript интерфејс
│   ├── services/
│   │   └── mood.service.ts       # Firebase Firestore логика
│   ├── app.component.ts   # Root компонента (header + nav)
│   ├── app.config.ts      # Angular + Firebase providers
│   └── app.routes.ts      # Рути
├── environments/
│   └── environment.ts     # Firebase конфигурација
├── index.html
├── main.ts
└── styles.css
```

---

## 🔧 Технологии

- **Angular 19** (standalone components, signals, @for syntax)
- **Firebase Firestore** (real-time database, без backend)
- **AngularFire** (официјална Angular+Firebase библиотека)
- TypeScript, CSS

---

## 🚀 Апликацијата е хостирана на Firebase Hosting:
🌐 [https://mood-tracker-d49de.web.app](https://mood-tracker-d49de.web.app)

---

## 💡 За задачата

Апликацијата е инспирирана од HBSC (Health Behaviour in School-aged Children) податоците кои покажуваат висок стрес и анксиозност кај македонски адолесценти. МојРасположение им овозможува на младите да го следат своето расположение и енергија на дневна основа, да идентификуваат обрасци и да добиваат персонализирани совети за добросостојба.
