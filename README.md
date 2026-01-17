# L910-Framework (Cinema Variant)

Веб-фреймворк для Node.js. Вариант: Кинотеатр.

## Запуск
1. `npm install`
2. `npm start`
Сервер слушает порт 5000.

## Описание данных

### 1. Films (Фильмы)
Сущность `Film`:
- id: string (уникальный идентификатор)
- title: string (название фильма)
- duration: number (продолжительность в минутах)
- is3D: boolean (формат 3D)
- releaseDate: Date string (дата выхода)
- genres: Array (список жанров)

### 2. Tickets (Билеты)
Сущность `Ticket`:
- id: string
- filmId: string (ссылка на фильм)
- price: number (цена)
- isVip: boolean (VIP место)
- purchaseDate: Date string (дата покупки)
- seats: Array (номера мест)

## API Reference

### Films
- GET `/films` - Получить все фильмы
- GET `/films/:id` - Получить фильм по ID
- POST `/films` - Создать фильм
- PUT `/films/:id` - Полное обновление фильма
- PATCH `/films/:id` - Частичное обновление фильма
- DELETE `/films/:id` - Удалить фильм

### Tickets
- GET `/tickets` - Получить все билеты
- GET `/tickets/:id` - Получить билет по ID
- POST `/tickets` - Создать билет
- PUT `/tickets/:id` - Полное обновление билета
- PATCH `/tickets/:id` - Частичное обновление билета
- DELETE `/tickets/:id` - Удалить билет