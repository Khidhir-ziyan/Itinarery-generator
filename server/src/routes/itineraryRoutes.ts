import { Router, Request, Response } from 'express';
import { 
  getAllItineraries, 
  getItineraryById, 
  createItinerary, 
  updateItinerary, 
  deleteItinerary,
  searchItineraries
} from '../models/Itinerary.js';
import puppeteer from 'puppeteer';

const router = Router();

// GET all itineraries with optional search parameters
router.get('/', (req: Request, res: Response) => {
  try {
    const { 
      search, 
      city_trip, 
      price_min, 
      price_max, 
      start_date, 
      period_text 
    } = req.query;

    // Handle price filtering
    let filteredItineraries = getAllItineraries();
    
    if (price_min !== undefined) {
      const min = parseFloat(price_min as string);
      filteredItineraries = filteredItineraries.filter(i => i.price_rp >= min);
    }
    
    if (price_max !== undefined) {
      const max = parseFloat(price_max as string);
      filteredItineraries = filteredItineraries.filter(i => i.price_rp <= max);
    }
    
    // Additional text-based filtering
    if (search) {
      const searchTerm = (search as string).toLowerCase();
      filteredItineraries = filteredItineraries.filter(i => 
        i.product_name.toLowerCase().includes(searchTerm) || 
        i.city_trip.toLowerCase().includes(searchTerm) ||
        i.period_text.toLowerCase().includes(searchTerm)
      );
    }
    
    if (city_trip) {
      const city = (city_trip as string).toLowerCase();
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
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const itinerary = getItineraryById(id);
    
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
router.post('/', (req: Request, res: Response) => {
  try {
    const newItinerary = createItinerary(req.body);
    res.status(201).json(newItinerary);
  } catch (error) {
    console.error('Error creating itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT (update) an itinerary
router.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updatedItinerary = updateItinerary(id, req.body);
    
    if (!updatedItinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }
    
    res.json(updatedItinerary);
  } catch (error) {
    console.error('Error updating itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE an itinerary
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = deleteItinerary(id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }
    
    res.status(204).send(); // No content
  } catch (error) {
    console.error('Error deleting itinerary:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET itinerary PDF
router.get('/:id/pdf', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const itinerary = getItineraryById(id);
    
    if (!itinerary) {
      return res.status(404).json({ error: 'Itinerary not found' });
    }

    // HTML template for the itinerary PDF
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${itinerary.product_name}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          .header { text-align: center; margin-bottom: 30px; }
          .itinerary-info { margin-bottom: 20px; }
          .itinerary-info div { margin: 5px 0; }
          .daily-activity { margin: 20px 0; padding: 15px; border: 1px solid #ccc; }
          .activity-header { font-weight: bold; margin-bottom: 10px; }
          .highlights { display: flex; flex-wrap: wrap; gap: 10px; margin: 10px 0; }
          .highlight { background: #f0f0f0; padding: 5px 10px; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${itinerary.product_name}</h1>
          <p>${itinerary.city_trip}</p>
        </div>
        
        <div class="itinerary-info">
          <div><strong>Period:</strong> ${itinerary.period_text}</div>
          <div><strong>Start Date:</strong> ${itinerary.start_date}</div>
          <div><strong>Price:</strong> Rp ${itinerary.price_rp.toLocaleString()}</div>
        </div>
        
        <div class="highlights">
          <strong>Highlights:</strong>
          ${itinerary.cover_highlights.map(h => `<span class="highlight">${h}</span>`).join('')}
        </div>
        
        <h2>Brand Information</h2>
        <div class="itinerary-info">
          <div><strong>Address:</strong> ${itinerary.brand_info.address}</div>
          <div><strong>Instagram:</strong> ${itinerary.brand_info.instagram}</div>
          <div><strong>TikTok:</strong> ${itinerary.brand_info.tiktok}</div>
        </div>
        
        <h2>Pricing Details</h2>
        <div class="itinerary-info">
          <div><strong>Twin Share:</strong> Rp ${itinerary.pricing_details.twin_share.toLocaleString()}</div>
          <div><strong>Child No Bed:</strong> Rp ${itinerary.pricing_details.cnb.toLocaleString()}</div>
          <div><strong>Tax:</strong> Rp ${itinerary.pricing_details.tax.toLocaleString()}</div>
        </div>
        
        <h2>Inclusions</h2>
        <ul>
          ${itinerary.inclusions.map(i => `<li>${i}</li>`).join('')}
        </ul>
        
        <h2>Exclusions</h2>
        <ul>
          ${itinerary.exclusions.map(e => `<li>${e.item}${e.price ? ` - Rp ${e.price}` : ''}</li>`).join('')}
        </ul>
        
        <h2>Daily Activities</h2>
        ${itinerary.daily_activities.map(activity => `
          <div class="daily-activity">
            <div class="activity-header">
              <strong>Day ${activity.day_number} - ${activity.date}</strong> | ${activity.meals}
            </div>
            <div><strong>${activity.title_location}</strong></div>
            <div>${activity.description}</div>
          </div>
        `).join('')}
        
        <h2>Terms & Conditions</h2>
        <ul>
          ${itinerary.terms.map(t => `<li><strong>${t.title}:</strong> ${t.description}</li>`).join('')}
        </ul>
        
        <h2>Mandatory Shops</h2>
        <ul>
          ${itinerary.mandatory_shops.map(s => `<li><strong>${s.name}:</strong> ${s.penalty}</li>`).join('')}
        </ul>
      </body>
      </html>
    `;

    // Create PDF using Puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdf = await page.pdf({ 
      format: 'A4',
      printBackground: true
    });
    
    await browser.close();

    // Send PDF as response
    res.contentType('application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${itinerary.product_name.replace(/\s+/g, '_')}_itinerary.pdf"`);
    res.send(pdf);
    
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
});

export { router as itineraryRouter };