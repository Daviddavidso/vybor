> **Не используется (04.12.2026).** Vercel не дал привязать репозиторий и требует
> подтверждения по почте; сохранение каталога сделано на нашем PHP-хостинге —
> см. `server/README.md`. Код оставлен на случай переезда.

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

Проверка без пароля: `POST /api/publish` с `{"action":"health"}` →
`{"ready": true, "write": true}` значит, что токен подключён и GitHub даёт писать.
Пока `ready: false`, админка остаётся в ручном режиме (скачивание data.js).

`vercel.json` (`ignoreCommand`) пропускает сборку, если в коммите не менялась
папка `publish-server`: публикации каталога из админки коммитят data.js в этот
же репозиторий, и без этого правила каждая из них пересобирала бы сервис.
