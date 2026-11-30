# LumaLane – Theatre Ticket Booking System

A Spring Boot 3 + Java 21 + MySQL theatre ticket booking mini project. The customer website opens directly at `/`. The **Admin** button is on the right side of the navigation bar; clicking it opens a login window. Demo password: `LumaAdmin@123`. After successful login, the admin dashboard appears in the modal and loads bookings from the database.

## Requirements
- JDK 21
- Maven 3.8+ (or import as an existing Maven project in Eclipse)
- MySQL 8+

## Database setup
1. Start MySQL.
2. Create the database: `CREATE DATABASE theatre_booking_db;`
3. Open `src/main/resources/application.properties` and set the MySQL username/password, or set `DB_USERNAME` and `DB_PASSWORD` environment variables. Defaults are `root` / `password`.
4. Hibernate creates/updates the tables automatically on startup. `database/schema.sql` is also included for reference.

## Run
From this folder run `mvn spring-boot:run`, then open `http://localhost:8080`. In Eclipse: File → Import → Existing Maven Projects → select this folder → Finish → run `LumaLaneApplication.java` as Java Application.

## Main REST API
Base path: `/api/v1/theatre-bookings`
- `POST /api/v1/theatre-bookings` – create booking
- `GET /api/v1/theatre-bookings` – list bookings
- `GET /api/v1/theatre-bookings/{id}` – get one booking
- `PUT /api/v1/theatre-bookings/{id}` – update booking
- `DELETE /api/v1/theatre-bookings/{id}` – delete booking
- `GET /api/v1/theatre-bookings/reports/date?showDate=YYYY-MM-DD`
- `GET /api/v1/theatre-bookings/reports/movie?movieName=...`
- `GET /api/v1/theatre-bookings/reports/customer?customerName=...`

## Notes
- Booking data is persisted in MySQL. The admin login is a classroom demo gate in the browser, not production-grade server authentication.
- Online fonts, Bootstrap and movie poster images require internet access.
