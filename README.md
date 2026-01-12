# L910-Framework

## Вариант 21 — Электротехника
**Сущности:**
- engineers.json — инженеры-электрики (string: name, string: specialization, number: experience, boolean: isActive, Array: projects)
- equipment.json — электрооборудование (string: name, string: type, string: location, boolean: inOperation, Array: specifications)

**Маршруты:**
- GET /engineers, GET /engineers/:id, POST /engineers, PUT /engineers/:id, PATCH /engineers/:id, DELETE /engineers/:id
- GET /equipment, GET /equipment/:id, POST /equipment, PUT /equipment/:id, PATCH /equipment/:id, DELETE /equipment/:id

---

## Вариант 9 — Турагентство
**Сущности:**
- agents.json — турагенты (string: name, string: specialization, number: clientsCount, boolean: isActive, Array: languages)
- tours.json — туры (string: destination, string: type, number: duration, number: price, Array: includedServices)

**Маршруты:**
- GET /agents, GET /agents/:id, POST /agents, PUT /agents/:id, PATCH /agents/:id, DELETE /agents/:id
- GET /tours, GET /tours/:id, POST /tours, PUT /tours/:id, PATCH /tours/:id, DELETE /tours/:id

---

## Вариант 13 — Библиотека
**Сущности:**
- librarians.json — библиотекари (string: name, string: department, number: experience, boolean: isAvailable, Array: responsibilities)
- books.json — книги (string: title, string: author, number: year, boolean: available, Array: genres)

**Маршруты:**
- GET /librarians, GET /librarians/:id, POST /librarians, PUT /librarians/:id, PATCH /librarians/:id, DELETE /librarians/:id
- GET /books, GET /books/:id, POST /books, PUT /books/:id, PATCH /books/:id, DELETE /books/:id

---

## Установка и запуск

```bash
npm install
npm start