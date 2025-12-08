# Tours — React + TypeScript + Vite

A standard React app with TypeScript and Vite.

## Коротко про архітектуру
- Vite + React + TypeScript
- Локальне mock API: `src/api/api.js` (експортоване через `src/api/http.ts`)
- Стан: zustand
- Дані/кешування: @tanstack/react-query (queryClient)
- Стилі: SCSS модулі

## Потрібне оточення
- Node.js 18+ (LTS)
- npm або yarn
- macOS / Linux / Windows — інструкції однакові; у прикладах нижче використовується npm та zsh на macOS.

## Як запустити локально
1. Клонувати репозиторій і перейти в папку:

   ```bash
   git clone <repo-url>
   cd tours
   ```

2. Встановити залежності:

   `npm install`
   або
   `yarn`

3. Запустити дев-сервер:

   npm run dev

   Після старту Vite відкриється адреса (за замовчуванням http://localhost:5173). Відкрийте її в браузері.

## Корисні скрипти
- `npm run dev` — запуск Vite в режимі розробки
- `npm run build` — TypeScript build (tsc -b) + Vite build
- `npm run preview` — прев’ю згенерованої збірки
- `npm run lint` — прогнати ESLint по проекту
