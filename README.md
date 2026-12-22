# Jewelry E-Commerce Full-Stack Platform

A full-stack jewelry store built with React and Node.js, with JWT authentication, role-based authorization and a persistent shopping cart.

## Key Features
- **Authentication:** registration and login, with passwords hashed using bcrypt.
- **Authorization:** admin actions are verified on the server, not only hidden in the UI.
- **Sessions:** JWT tokens expire after one hour, and an expired token logs the user out.
- **Shopping cart:** a personal cart saved in the database.
- **Product management:** admins can add, update and delete products.

## Tech Stack
- **Client:** React, Redux Toolkit (RTK Query), React Router, PrimeReact
- **Server:** Node.js, Express
- **Database:** MongoDB (Mongoose)

## Project Structure
- `client/` - React and Redux front end
- `server/` - Express API: routes, controllers, models and middleware

## Getting Started

### Prerequisites
- Node.js 20 or later
- A MongoDB database (local or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/ay213-git/E-Commerce-Full-Stack-Platform.git
cd E-Commerce-Full-Stack-Platform
```

### 2. Environment variables
Create a file named `server/.env`:

```
DB_URI=your-mongodb-connection-string
ACCESS_TOKEN_SECRET=your-long-random-secret
PORT=2222
```

### 3. Run the server
```bash
cd server
npm install
npm start
```

### 4. Run the client (second terminal, from the project root)
```bash
cd client
npm install
npm start
```

The client runs on http://localhost:3000 and the server on http://localhost:2222.

### Admin user
New users get the `User` role. To create an admin, set `roles: "Admin"` for that user in the database, then log in again.

## API Overview

| Method | Route | Access |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/jewel`, `/api/jewel/:id` | Public |
| POST | `/api/jewel` | Admin |
| PUT, DELETE | `/api/jewel/:id` | Admin |
| GET | `/api/basket`, `/api/basket/:id` | Logged-in user |
| POST, PUT | `/api/basket/:id` | Logged-in user |
| PUT | `/api/basket/deleteFromBasket/:id` | Logged-in user |

## Screenshots

<img width="935" alt="Screenshot 1" src="https://github.com/user-attachments/assets/428a1194-ccf5-4442-b4ec-85afbbc1d85c" />
<img width="940" alt="Screenshot 2" src="https://github.com/user-attachments/assets/2824e871-b2dd-4c5e-8c54-1900e9f09263" />
<img width="940" alt="Screenshot 3" src="https://github.com/user-attachments/assets/bfe8c21a-55f4-402b-80ec-6eb7139b6b1b" />
<img width="940" alt="Screenshot 4" src="https://github.com/user-attachments/assets/f239b3a3-8f5b-4ab5-a061-3e055463ee26" />
<img width="940" alt="Screenshot 5" src="https://github.com/user-attachments/assets/55e01f0f-ca38-405d-96fb-6913f7045ef1" />
<img width="940" alt="Screenshot 6" src="https://github.com/user-attachments/assets/25348e93-05a2-4018-8cba-e9c33260387c" />
<img width="940" alt="Screenshot 7" src="https://github.com/user-attachments/assets/fbe89195-25ae-4dcd-aca9-007b196f310c" />
<img width="940" alt="Screenshot 8" src="https://github.com/user-attachments/assets/7dedc8bd-7e8f-4619-a9ac-3a3555425e2e" />
<img width="940" alt="Screenshot 9" src="https://github.com/user-attachments/assets/11439fea-3be4-4fba-8bb3-31c687682f40" />
<img width="940" alt="Screenshot 10" src="https://github.com/user-attachments/assets/7abcaabd-ed92-4757-83ed-d0cf2d9c23bb" />
<img width="940" alt="Screenshot 11" src="https://github.com/user-attachments/assets/03d0c30d-b6ee-4d09-b0f6-ecb01f6d1939" />
<img width="940" alt="Screenshot 12" src="https://github.com/user-attachments/assets/1eaa2140-9231-43bf-95b5-afe90d239356" />
<img width="940" alt="Screenshot 13" src="https://github.com/user-attachments/assets/b06a81a0-1f35-452a-8327-6bc6cdca02e2" />





 -->
