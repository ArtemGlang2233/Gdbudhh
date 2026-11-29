GateX — выгрузка анимаций подарков Telegram

1. Установите Node 22 (nodejs.org).
2. Запустите run.bat (Windows) или в терминале: node export-anim.mjs
   Скрипт спросит токен бота (или возьмёт из .env) и создаст папку anim/.
3. На github.com откройте репозиторий artemglang2233/gatex → Add file → Upload files.
   Загрузите ВСЮ папку anim (файлы <id>.json, .webm и index.json). Нажмите Commit changes.
4. Через 1-2 минуты откройте в браузере
   https://artemglang2233.github.io/gatex/anim/index.json — должен показаться текст JSON.
5. В настройках сервера GateX (.env и переменные панели) добавьте
   ANIM_BASE=https://artemglang2233.github.io/gatex/anim
   и перезапустите сервер.

.tgs загружать не нужно: скрипт сам превращает их в .json.
Токен бота никуда не загружайте (в GitHub — только содержимое папки anim).
