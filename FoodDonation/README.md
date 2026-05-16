run dev# FoodBridge 🌱

A full-stack MERN food redistribution platform that connects food donors with volunteers.

---

## Tech Stack

| Layer       | Tech                                    |
|-------------|----------------------------------------|
| Frontend    | React + Vite, Mantine UI, React Router |
| Backend     | Node.js, Express.js                    |
| Database    | MongoDB + Mongoose                     |
| Auth        | Google OAuth 2.0 + JWT                 |

---

## Project Structure

```
FoodBridge/
├── backend/          ← Express API
│   └── src/
│       ├── config/   ← MongoDB connection
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       └── routes/
└── frontend/         ← React + Vite
    └── src/
        ├── api/
        ├── components/
        ├── context/
        ├── layouts/
        ├── pages/
        └── routes/
```

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Google OAuth credentials

---

### 1. Backend Setup

```bash
cd FoodBridge/backend
npm install
```

The `.env` is pre-configured. If you need to change it:

```env
MONGODB_URI=mongodb://localhost:27017/foodbridge
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_jwt_secret
PORT=3000
```

Start backend:
```bash
npm run dev
# or
npm start
```

Backend runs on: http://localhost:3000

---

### 2. Frontend Setup

```bash
cd FoodBridge/frontend
npm install
```

The `.env` is pre-configured:
```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_API_BASE_URL=http://localhost:3000
```

Start frontend:
```bash
npm run dev
```

Frontend runs on: http://localhost:5173

---

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project or select existing
3. Enable "Google+ API" or "Google Identity"
4. Go to **Credentials → OAuth 2.0 Client IDs**
5. Add Authorized JavaScript Origins:
   - `http://localhost:5173`
6. Add Authorized Redirect URIs:
   - `http://localhost:5173`
7. Copy Client ID and update both `.env` files

---

## Creating an Admin User

After first login with Google, manually set a user as admin in MongoDB:

```js
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin", profileCompleted: true } }
)
```

---

## API Endpoints

### Auth
| Method | Route                   | Description           |
|--------|-------------------------|-----------------------|
| POST   | /api/auth/google        | Google sign-in        |
| GET    | /api/auth/me            | Get current user      |
| PUT    | /api/auth/select-role   | Set donor/volunteer   |

### Donations
| Method | Route                          | Description              | Role      |
|--------|--------------------------------|--------------------------|-----------|
| POST   | /api/donations                 | Create donation          | Donor     |
| GET    | /api/donations                 | Get donations (filtered) | All       |
| PUT    | /api/donations/:id/accept      | Accept donation          | Volunteer |
| PUT    | /api/donations/:id/complete    | Complete donation        | Volunteer |

### Admin
| Method | Route                | Description       | Role  |
|--------|----------------------|-------------------|-------|
| GET    | /api/admin/stats     | Platform stats    | Admin |
| GET    | /api/admin/users     | All users         | Admin |
| GET    | /api/admin/donations | All donations     | Admin |

---

## Application Flow

```
Home (/) → Google Sign In
         → Backend verifies token → Creates/finds user → Returns JWT
         
If no role → /select-role → Pick Donor or Volunteer

Donor    → /donor → Dashboard + Create Donations
Volunteer → /volunteer → Browse & Accept Donations
Admin    → /admin → Full Platform Analytics
```

---

## Role Colors

- 🟢 **Donor** — Green
- 🔵 **Volunteer** — Blue  
- 🔴 **Admin** — Red
