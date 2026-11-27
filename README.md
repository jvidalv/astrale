# Astrale - Horoscope of the Zodiac

<p align="center">
  <img src="https://i.imgur.com/1JDnz7u.png">
</p>

## 🌍 About the app

Astrale is an astrology mobile app for iOS and Android built with **React Native**, **Expo** and **TypeScript**. It uses **React Native Paper** for styling and theming and **React Navigation** for navigation.

Texts come in English and Spanish thanks to **i18n-js**. All the horoscope data ships with the app, so it works offline and needs no backend.

## 🧰 Stack

- Expo SDK 58 (React Native 0.88, React 19)
- TypeScript in strict mode
- React Navigation 7 (stack + bottom tabs)
- React Native Paper 5, with the Material Design 2 theme the app was designed with
- AsyncStorage for the local session

## 🔧 Run it yourself

Install the dependencies:

```bash
npm install
```

Build and launch a development build on a simulator or device:

```bash
npm run ios
```

```bash
npm run android
```

Then keep the bundler running with:

```bash
npm start
```

Useful checks:

```bash
npm run typecheck
```

```bash
npm run lint
```

## 🍋 Features

- Check your **daily horoscope**, with the focus of the day, lucky numbers and compatibility.
- Check **compatibility** with other signs.
- **Learn more** about astrology and the zodiac.
- Ask **questions** to our own non-AI astrologers.
- Switch between **dark and light themes**.
- Change to **other signs** with ease (and check their daily horoscope).

## 🗂️ Project structure

```
App.tsx              providers (gesture handler, safe area, global state)
src/main.tsx         session restore, splash screen, themes, navigation root
src/navigation/      stacks, tabs and typed route params
src/screens/         onboarding (initials/) and main app screens (main/)
src/components/      shared UI
src/constants/       horoscope data, signs, session and themes
src/translations/    English and Spanish strings
src/svgs/            illustrations as react-native-svg components
```

## 📜 History

The first version fetched new readings every day from a Python scraper, stored them in MongoDB and served them through a PHP API. That backend is retired and all data now lives in the app.
