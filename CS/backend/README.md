
# C06 Case Study - Event Booking API

## Project Description

This is an Event Booking API built using Node.js, Express.js and MongoDB.

The API allows users to register, login, view events, and manage their bookings.

Admins can manage venues and events.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- CORS
- Bruno API Client

## How to Run

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 3. Seed Database

```bash
npm run seed
```

### 4. Start Server

```bash
npm start
```

Server runs at:

http://localhost:3000

## Sample Accounts

| Name | Email | Password | Role |
|---|---|---|---|
| Aisha | [Your Aisha email] | [Your password] | User |
| Ben | [Your Ben email] | [Your password] | User |
| Admin | [Your Admin email] | [Your password] | Admin |

## API Routes

| Method | Route | Access |
|---|---|---|
| GET | /venues | Public |
| GET | /venues/:id | Public |
| POST | /venues | Admin |
| PUT | /venues/:id | Admin |
| DELETE | /venues/:id | Admin |
| GET | /events | Public |
| GET | /events/:id | Public |
| POST | /events | Admin |
| PUT | /events/:id | Admin |
| DELETE | /events/:id | Admin |
| POST | /user/register | Public |
| POST | /user/login | Public |
| GET | /user/me | Logged-in User |
| GET | /bookings | Logged-in User / Admin |
| GET | /bookings/:id | Owner / Admin |
| POST | /bookings | Logged-in User |
| PUT | /bookings/:id | Booking Owner |
| DELETE | /bookings/:id | Owner / Admin |

## Event Filters

Events can be filtered using query parameters.

Examples:

- `/events?category=Music`
- `/events?venue=VENUE_ID`
- `/events?from=2027-02-01&to=2027-02-28`

## Authentication

JWT authentication is used to protect private routes.

Passwords are hashed using bcrypt before being stored in MongoDB.

Passwords are never returned in API responses.
