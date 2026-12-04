# МОТО-АЛЬЯНС КУБАНЬ
Текущая ветка quality-improvement — техническая подготовка без замены утверждённого визуального стиля. Main сохранён. Не публиковать как готовый коммерческий сайт, пока заказчик не подтвердит материалы и контакты.

## Локальный запуск
```sh
python -m pip install -r requirements-build.txt
python build_site.py
PORT=8080 python server.py
```
Открыть http://localhost:8080/. Для статического предпросмотра: python -m http.server 8080 --directory _site; открыть /?demo=1.
Windows: start.bat. Перед первым запуском установите зависимости.

## Контент, сборка и конфигурация
content/company.json — источник демонстрационных данных каталога, проектов и трасс. assets/site.css, assets/site.js — стили и логика. build_site.py создаёт _site, оптимизирует изображения, генерирует маршруты и SEO. .env.example описывает переменные окружения; сервер не загружает .env автоматически, установите переменные в среде запуска/панели хостинга. Не размещайте ключи в Git.

GitHub Pages публикует только статический _site из main. Деморежим noindex; ни заявки, ни платный ИИ на Pages не работают. Ссылки /import/, /federation/, /cross-enduro/ относительны корню сайта. Для коммерческой версии настройте собственный домен, реальный контент, PUBLIC_URL, PUBLIC_ORIGIN и SMTP. AI_MODE=off полностью отключает модуль при AI_ENABLED=false; online требует согласования и реального API. См. QUALITY.md.

## Проверки
```sh
node --check assets/site.js
python -m unittest discover -s tests -p 'test_*.py'
python -m pip install playwright
playwright install chromium
python tests/browser_check.py
```
Автоматические проверки запускаются в GitHub Actions. Внешние карты, реальная отправка SMTP и вызовы платного ИИ требуют отдельной проверки. 
