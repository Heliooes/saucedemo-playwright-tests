# Saucedemo Playwright Tests

Автотесты для веб-приложения Saucedemo на Playwright + TypeScript.

## Стек технологий

- TypeScript
- Playwright
- GitHub Actions (CI)
- ESLint + Prettier
- Page Object Model (POM)

## Структура проекта

- `tests/pages/` - Page Objects (LoginPage, InventoryPage, CartPage)
- `tests/specs/` - тесты (login.spec.ts, inventory.spec.ts)
- `.github/workflows/playwright.yml` - CI-пайплайн

## Как запустить

1. Установить зависимости: `npm install`
2. Установить браузеры: `npx playwright install`
3. Запустить все тесты: `npx playwright test`
4. Посмотреть отчёт: `npx playwright show-report`
5. Проверить код: `npm run lint`
6. Отформатировать код: `npm run format`

## Что тестируется

- Авторизация (успешный вход и ошибка при неверном пароле)
- Заголовок страницы товаров
- Количество товаров на странице (6)
- Сортировка товаров (Name Z to A)
- Добавление товара в корзину и переход на страницу корзины

## CI

GitHub Actions запускает тесты при каждом push и pull request. Используется официальный Docker-образ Playwright, отчёт сохраняется как артефакт.

## Аккаунты

Для позитивных тестов используется `standard_user` / `secret_sauce`. Полный список доступных аккаунтов указан на странице входа Saucedemo.
