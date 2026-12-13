# RentalCar

A web application for a car rental company. Users can browse the car catalog, filter cars, view details and send a booking request.

## Features

- **Home page** with a hero banner and a link to the catalog
- **Catalog** with filtering by brand, price per hour and mileage
- **Load more** pagination
- **Car details page** with photo, rental conditions, specifications and features
- **Booking form** with field validation
- Loading and empty states
- SEO metadata, Open Graph and Twitter cards
- Responsive layout for mobile, tablet and desktop

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- TanStack Query
- Zustand
- react-select
- react-icons
- CSS Modules, modern-normalize

## Getting started

```bash
git clone <repository-url>
cd <project-folder>
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Run the production build     |

## Routes

| Route           | Page                    |
| --------------- | ----------------------- |
| `/`             | Home                    |
| `/catalog`      | Car catalog             |
| `/catalog/[id]` | Car details and booking |

## Author

Andrii Kushnirenko, Fullstack Developer
