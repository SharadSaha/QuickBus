# QuickBus Express

Full-stack QuickBus experience with a polished UI and NestJS API.

## Stack
- Frontend: React 18 + TypeScript + Vite, TailwindCSS, shadcn-style UI, React Router
- Backend: NestJS, Mongoose, class-validator, Helmet
- Database: MongoDB

## Project structure
```
frontend/   # Vite + React app
backend/    # NestJS API
```

## Run locally
- Prereqs: Node 18+, MongoDB (local or remote URI)
- Frontend:
  ```
  cd frontend
  npm install
  npm run dev
  ```
  Visit `http://localhost:5173`.
- Seed data (Mongo must be running):
  ```
  cd backend
  npm install
  MONGO_URI="mongodb://localhost:27017/redbus-web-lite" npm run seed
  ```
- Run Mongo with Docker (optional):
  ```
  docker run -d --name mongo -p 27017:27017 mongo:6
  export MONGO_URI="mongodb://localhost:27017/redbus-web-lite"
  ```
- Backend:
  ```
  cd backend
  npm run start:dev
  ```
  API at `http://localhost:3000`.

### Supported features
- Sign in with name/email (client-side auth persistence)
- 20-city bus search with filtered results
- Seat selection with validation and booking flow
- Bookings history per signed-in user

## API contract
- `GET /buses?from=&to=&date=` → list buses
- `GET /buses/:id` → bus detail
- `GET /buses/:id/seat-layout` → seat map
- `POST /booking` → create booking `{ busId, seats: [], userInfo: { name, age, gender }, amount, userEmail }`
- `GET /booking?userEmail=` → list bookings for a user

## Seeding sample data
Insert buses into Mongo with lower/upper deck seats (available: true/false, fare). Example snippet:
```js
db.buses.insertOne({
  name: "Express Line",
  type: "AC",
  from: "Bangalore",
  to: "Hyderabad",
  departureTime: "09:00",
  arrivalTime: "17:30",
  duration: "8h 30m",
  price: 1200,
  rating: 4.5,
  lowerDeck: Array.from({length: 20}, (_,i)=>({number:`L${i+1}`, deck:"lower", available:true, fare:1200})),
  upperDeck: Array.from({length: 10}, (_,i)=>({number:`U${i+1}`, deck:"upper", available:true, fare:1400}))
})
```

## Notes
- Global validation and ObjectId parsing protect routes; booking flow checks seat availability before saving.
- CORS is enabled for local dev; tighten origins in production.
- No automated tests included; consider e2e for booking conflicts and UI smoke tests.
