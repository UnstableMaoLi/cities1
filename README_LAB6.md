# Лабораторна робота №6

Тема: використання засобів мови TypeScript.

## Що зроблено

Сторінку `cities.html` залишено як сторінку для роботи з GeoDB Cities API, але логіку переписано з JavaScript на TypeScript.

Реалізовано:

1. Використано вже створений сценарій із ЛР5: сторінка звертається до GeoDB Cities API та отримує JSON.
2. Мережеву взаємодію винесено в окремий TypeScript-модуль `src/apiClient.ts`.
3. Структуру відповіді сервера описано через інтерфейси `City` і `CitiesApiResponse` у файлі `src/types.ts`.
4. Параметри функцій, локальні змінні, DOM-елементи й асинхронні функції типізовано.
5. DOM-елементи перевіряються перед використанням, щоб уникнути помилок `null`.
6. Реалізовано обробку HTTP-помилок і виведення зрозумілих повідомлень для користувача.
7. Код поділено на логічні модулі:
   - `types.ts` — типи та інтерфейси;
   - `apiClient.ts` — API-клієнт і `fetch()`;
   - `data.ts` — демо-дані;
   - `dom.ts` — робота з DOM;
   - `state.ts` — збереження стану;
   - `app.ts` — головна логіка сторінки.
8. TypeScript скомпільовано у JavaScript у папку `dist/`, а HTML підключає `dist/app.js`.

## Структура файлів

```text
cities.html
cities.css
src/
  types.ts
  apiClient.ts
  data.ts
  dom.ts
  state.ts
  app.ts
dist/
  types.js
  apiClient.js
  data.js
  dom.js
  state.js
  app.js
tsconfig.json
package.json
```

## Як підключено скомпільований JavaScript

У файлі `cities.html` використано:

```html
<script type="module" src="dist/app.js"></script>
```

## Як компілювати TypeScript

Якщо TypeScript уже встановлений глобально, достатньо виконати:

```bash
tsc
```

Або через npm:

```bash
npm install
npm run build
```

Після компіляції файли JavaScript з'являться або оновляться в папці `dist/`.

## Як перевірити роботу

1. Відкрити `cities.html`.
2. Натиснути `Show demo data` — мають з'явитися картки міст без API-ключа.
3. Для справжнього API-запиту вставити `X-RapidAPI-Key` і натиснути `Load cities`.
4. У DevTools → Network можна побачити запит до `wft-geo-db.p.rapidapi.com/v1/geo/cities`.
