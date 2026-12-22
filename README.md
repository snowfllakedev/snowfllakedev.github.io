# snowfllakedev.github.io

Личная страница-визитка: тёмный интерфейс, красный акцент, без трекеров и внешних виджетов.

- **Live:** https://snowfllakedev.github.io/
- **Стек:** HTML, CSS, vanilla JS
- **Шрифты:** Unbounded, Manrope, JetBrains Mono — self-hosted, SIL OFL 1.1
- **Деплой:** GitHub Pages, ветка `main`, корень репозитория

## Локальный просмотр

```bash
python -m http.server 8765
```

Открой http://localhost:8765/.

## Структура

```
index.html                 — главная страница
404.html                   — кастомная страница ошибки
site.webmanifest           — PWA-манифест
robots.txt, sitemap.xml    — индексация
assets/css/style.css       — все стили, дизайн-токены в :root
assets/js/main.js          — часы, меню, scroll-reveal, активная навигация
assets/fonts/              — woff2 + лицензии OFL
assets/img/                — favicon, apple-touch-icon, OG-картинка
```

## Правки

- Палитра и типографика — в `:root` в начале `assets/css/style.css`.
- Проекты — карточки в секции `#projects` в `index.html`.
- После изменения контента обнови `lastmod` в `sitemap.xml` и, если нужно, OG-картинку.

## Лицензии

Код сайта — MIT (`LICENSE`). Шрифты распространяются по SIL OFL 1.1, тексты лицензий лежат в `assets/fonts/`.
