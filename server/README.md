# PDF Generation Service

This service provides PDF generation functionality for travel itineraries stored in Supabase.

## Setup

1. Install dependencies: `npm install`
2. Set up environment variables in `.env`:
   ```
   SUPABASE_URL=your_supabase_url_here
   SUPABASE_SERVICE_KEY=your_supabase_service_key_here
   PORT=8000
   ```

## Running the Server

- Development: `npm run dev`
- Production: `npm run build` then `npm start`

## API Endpoints

### GET /api/generate/:id
Generates a PDF for the itinerary with the given ID.

Example:
```
GET /api/generate/123
```

This will retrieve the itinerary with ID `123` from the `itineraries` table in Supabase and generate a PDF based on the itinerary data.

## Database Schema

The service expects an `itineraries` table in Supabase with at least these fields:
- id (primary key)
- product_name
- destination
- duration
- price
- description
- inclusions
- exclusions
- schedule (JSON or text)

## Features

- Generates professional PDF itineraries from EJS templates
- Proper error handling
- Support for complex itinerary data with schedules
- Responsive PDF styling