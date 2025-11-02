import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage for itineraries
let itineraries = [];

// Routes

// GET all itineraries with optional search parameters
app.get('/api/itineraries', (req, res) => {
  try {
    const { search, city_trip, price_min, price_max, start_date, period_text } = req.query;

    // Handle price filtering
    let filteredItineraries = [...itineraries];
    
    if (price_min !== undefined) {
      const min = parseFloat(price_min);
      filteredItineraries = filteredItineraries.filter(i => i.price_rp >= min);
    }
    
    if (price_max !== undefined) {
      const max = parseFloat(price_max);
      filteredItineraries = filteredItineraries.filter(i => i.price_rp <= max);
    }
    
    // Additional text-based filtering
    if (search) {
      const searchTerm = search.toLowerCase();
      filteredItineraries = filteredItineraries.filter(i => 
        i.product_name.toLowerCase().includes(searchTerm) || 
        i.city_trip.toLowerCase().includes(searchTerm) ||
        i.period_text.toLowerCase().includes(searchTerm)
      );
    }
    
    if (city_trip) {
      const city = city_trip.toLowerCase();
      filteredItineraries = filteredItineraries.filter(i => 
        i.city_trip.toLowerCase().includes(city)
      );
    }

    res.json(filteredItineraries);
  } catch (error) {
    console.error('Error fetching itineraries:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET a single itinerary by ID
app.get('/api/itineraries/:id', (req, res) => {
  try {
    const { id } = req.params;
    const itinerary = itineraries.find(itinerary => itinerary.id === id);
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }
    
    res.json(itinerary);
  } catch (error) {
    console.error('Error fetching itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST a new itinerary
app.post('/api/itineraries', (req, res) => {
  try {
    const newItinerary = {
      id: uuidv4(),
      ...req.body,
      created_at: new Date(),
      updated_at: new Date()
    };
    
    itineraries.push(newItinerary);
    res.status(201).json(newItinerary);
  } catch (error) {
    console.error('Error creating itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT (update) an itinerary
app.put('/api/itineraries/:id', (req, res) => {
  try {
    const { id } = req.params;
    const index = itineraries.findIndex(itinerary => itinerary.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }
    
    const updatedItinerary = {
      ...itineraries[index],
      ...req.body,
      updated_at: new Date()
    };
    
    itineraries[index] = updatedItinerary;
    res.json(updatedItinerary);
  } catch (error) {
    console.error('Error updating itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE an itinerary
app.delete('/api/itineraries/:id', (req, res) => {
  try {
    const { id } = req.params;
    const initialLength = itineraries.length;
    itineraries = itineraries.filter(itinerary => itinerary.id !== id);
    
    if (itineraries.length < initialLength) {
      res.status(204).send(); // No content
    } else {
      res.status(404).json({ error: 'Itinerary not found' });
    }
  } catch (error) {
    console.error('Error deleting itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET itinerary data for PDF generation
app.get('/api/itineraries/:id', (req, res) => {
  try {
    const { id } = req.params;
    const itinerary = itineraries.find(itinerary => itinerary.id === id);
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }
    
    res.json(itinerary);
  } catch (error) {
    console.error('Error fetching itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});



// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Itinerary Generator API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});