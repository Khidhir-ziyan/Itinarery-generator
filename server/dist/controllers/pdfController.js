import { supabaseAdmin } from "../services/supabaseService.js";
import { renderItineraryPDF } from "../utils/pdfGenerator.js";
export async function generatePDF(req, res) {
    const { id } = req.params;
    try {
        // In a real implementation, you would verify authentication here
        // For example, checking for a valid user session or JWT token
        // const token = req.headers.authorization?.replace('Bearer ', '');
        // const { data: { user }, error: authError } = await supabase.auth.getUser(token);
        // if (authError || !user) {
        //   return res.status(401).json({ error: "Unauthorized" });
        // }
        // Using the admin client (with service role key) to bypass RLS and fetch data
        const { data, error } = await supabaseAdmin
            .from("itineraries")
            .select("*")
            .eq("id", id)
            .single();
        if (error) {
            console.error("Supabase error:", error);
            return res.status(500).json({ error: error.message });
        }
        if (!data) {
            return res.status(404).json({ error: "Itinerary not found" });
        }
        const itineraryData = data;
        const pdfBuffer = await renderItineraryPDF(itineraryData);
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${itineraryData.product_name || 'itinerary'}.pdf"`
        });
        res.send(pdfBuffer);
    }
    catch (err) {
        console.error("Error generating PDF:", err);
        res.status(500).json({ error: err.message });
    }
}
