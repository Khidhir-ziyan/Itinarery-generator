import express, { Request, Response } from 'express';
import cors from 'cors';
import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// Tentukan tipe data dasar untuk data itinerari lokal Anda
interface LocalItineraryData {
    itineraries: any[]; // Ganti 'any[]' dengan tipe data ItineraryFormData yang sebenarnya
}

const app = express();
const PORT = 3000;

// Path ke file data lokal Anda
const DB_PATH = path.join(__dirname, '..', 'db.json');

// Middleware
app.use(cors());
app.use(express.json());

// Helper untuk membaca dan menulis ke DB file
const readDB = async (): Promise<LocalItineraryData> => {
    try {
        const data = await fs.readFile(DB_PATH, 'utf8');
        return JSON.parse(data) as LocalItineraryData;
    } catch (error) {
        // Jika file belum ada atau ada error parsing, kembalikan array kosong
        console.error("Warning: Database file not found or corrupted. Initializing empty data.");
        return { itineraries: [] };
    }
};

const writeDB = (data: LocalItineraryData) => fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');

// --- ROUTES API ---

// GET All Itineraries
app.get('/api/itineraries', async (req: Request, res: Response) => {
    const db = await readDB();
    res.status(200).json(db.itineraries);
});

// POST Create New Itinerary
app.post('/api/itineraries', async (req: Request, res: Response) => {
    // Memastikan req.body memiliki tipe yang benar
    const incomingData = req.body;

    const newItinerary = {
        ...incomingData,
        id: uuidv4(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    };

    const db = await readDB();
    db.itineraries.push(newItinerary);
    await writeDB(db);

    res.status(201).json(newItinerary);
});

// PUT Update Itinerary
app.put('/api/itineraries/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const updates = { ...req.body, updated_at: new Date().toISOString() };
    const db = await readDB();

    const index = db.itineraries.findIndex((i: any) => i.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Itinerary not found' });
    }

    db.itineraries[index] = { ...db.itineraries[index], ...updates };
    await writeDB(db);

    res.status(200).json(db.itineraries[index]);
});

// DELETE Itinerary
app.delete('/api/itineraries/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const db = await readDB();

    const initialLength = db.itineraries.length;
    db.itineraries = db.itineraries.filter((i: any) => i.id !== id);

    if (db.itineraries.length === initialLength) {
        return res.status(404).json({ message: 'Itinerary not found' });
    }

    await writeDB(db);
    res.status(204).send(); // No content for successful deletion
});


// Start server
app.listen(PORT, () => {
    console.log(`Express API running at http://localhost:${PORT}`);
});
