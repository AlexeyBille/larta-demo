# Larta Demo

Статический прототип клиентского B2B-портала на `Vite + Tailwind CSS 4 + daisyUI`.

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Готовые файлы попадают в папку `dist/`.

## Деплой на GitHub Pages

Есть 2 варианта:

### 1. Через GitHub Actions

В проект уже добавлен workflow:

- `.github/workflows/deploy-pages.yml`

Что нужно сделать в GitHub:

1. Запушить проект в репозиторий.
2. Убедиться, что основная ветка называется `main`.
3. В настройках репозитория открыть `Settings -> Pages`.
4. В разделе `Build and deployment` выбрать `GitHub Actions`.

После пуша в `main` сайт будет собираться и публиковаться автоматически.

### 2. Ручной деплой в ветку `gh-pages`

```bash
npm run deploy
```

Этот способ использует пакет `gh-pages` и публикует содержимое `dist/` в ветку `gh-pages`.
