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

Публикация настроена через пакет `gh-pages`.

### Команда деплоя

```bash
npm run deploy
```

Команда:

1. собирает проект в `dist/`
2. публикует содержимое `dist/` в ветку `gh-pages`

### Что нужно настроить в GitHub

1. Запушить проект в репозиторий.
2. Открыть `Settings -> Pages`.
3. В `Build and deployment` выбрать `Deploy from a branch`.
4. Указать branch: `gh-pages`.
5. Указать folder: `/ (root)`.

После этого для обновления сайта достаточно запускать:

```bash
npm run deploy
```
