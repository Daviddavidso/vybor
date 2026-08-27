# Сервис «Сохранить на сайт» (Vercel)

Код серверной функции публикации для админки choice7.ru.
Разворачивается на Vercel как проект **vybor-publish** (важно: именно это имя —
адрес `https://vybor-publish.vercel.app/api/publish` прописан в admin.html).

Настройка после деплоя — одна переменная окружения в Settings → Environment Variables:

- `GH_TOKEN` — fine-grained personal access token GitHub с доступом ТОЛЬКО
  к репозиторию `Daviddavidso/vybor`, право **Contents: Read and write**.
  Создать: github.com → Settings → Developer settings → Fine-grained tokens.

После добавления переменной сделать Redeploy. Пока переменной нет, вход в
панель работает, а сохранение вежливо отказывает.

Секретов в коде нет: эталон пароля — файл `.admin-pass` из этого репозитория,
ключ подписи токенов выводится из `GH_TOKEN`.
