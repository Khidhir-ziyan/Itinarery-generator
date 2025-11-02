import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// This would typically be called to generate and download a PDF for an itinerary
export const pdfService = {
  // Function to generate and download a PDF for an itinerary
  async downloadItineraryPDF(itineraryId: string) {
    try {
      // Get the itinerary data from the API
      const response = await fetch(`/api/itineraries/${itineraryId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch itinerary data: ${response.statusText} - ${errorText}`);
      }

      const itinerary = await response.json();
      
      // Create a temporary HTML element to generate the PDF from
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '210mm'; // A4 width
      tempDiv.style.padding = '20px';
      tempDiv.style.fontFamily = 'Arial, sans-serif';
      tempDiv.style.fontSize = '12px';
      tempDiv.style.lineHeight = '1.4';
      tempDiv.style.backgroundColor = 'white';
      tempDiv.style.color = 'black';
      
      // Construct HTML for the itinerary
      tempDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="font-size: 18px; margin: 0;">${itinerary.product_name}</h1>
          <p style="margin: 5px 0;">${itinerary.city_trip}</p>
          <hr style="margin: 15px 0; border: none; border-top: 1px solid #ccc;">
        </div>
        
        <div style="margin-bottom: 15px;">
          <div><strong>Period:</strong> ${itinerary.period_text}</div>
          <div><strong>Start Date:</strong> ${itinerary.start_date}</div>
          <div><strong>Price:</strong> Rp ${itinerary.price_rp?.toLocaleString()}</div>
        </div>
        
        <div style="margin-bottom: 15px;">
          <strong>Highlights:</strong>
          <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px;">
            ${(itinerary.cover_highlights || []).map((h: string) => `<span style="background: #f0f0f0; padding: 3px 6px; border-radius: 3px; font-size: 10px;">${h}</span>`).join('')}
          </div>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Brand Information</h3>
          <div><strong>Address:</strong> ${itinerary.brand_info?.address || ''}</div>
          <div><strong>Instagram:</strong> ${itinerary.brand_info?.instagram || ''}</div>
          <div><strong>TikTok:</strong> ${itinerary.brand_info?.tiktok || ''}</div>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Pricing Details</h3>
          <div><strong>Twin Share:</strong> Rp ${itinerary.pricing_details?.twin_share?.toLocaleString()}</div>
          <div><strong>Child No Bed:</strong> Rp ${itinerary.pricing_details?.cnb?.toLocaleString()}</div>
          <div><strong>Tax:</strong> Rp ${itinerary.pricing_details?.tax?.toLocaleString()}</div>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Inclusions</h3>
          <ul style="padding-left: 20px; margin: 5px 0;">
            ${(itinerary.inclusions || []).map((i: string) => `<li>${i}</li>`).join('')}
          </ul>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Exclusions</h3>
          <ul style="padding-left: 20px; margin: 5px 0;">
            ${(itinerary.exclusions || []).map((e: any) => `<li>${e.item}${e.price ? ' - Rp ' + e.price : ''}</li>`).join('')}
          </ul>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Daily Activities</h3>
          ${(itinerary.daily_activities || []).map((activity: any) => `
            <div style="margin-bottom: 10px; padding: 10px; border: 1px solid #eee; border-radius: 4px;">
              <div style="font-weight: bold; margin-bottom: 5px;">
                <strong>Day ${activity.day_number} - ${activity.date}</strong> | ${activity.meals}
              </div>
              <div><strong>${activity.title_location}</strong></div>
              <div>${activity.description}</div>
            </div>
          `).join('')}
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Terms & Conditions</h3>
          <ul style="padding-left: 20px; margin: 5px 0;">
            ${(itinerary.terms || []).map((t: any) => `<li><strong>${t.title}:</strong> ${t.description}</li>`).join('')}
          </ul>
        </div>
        
        <div style="margin-bottom: 15px;">
          <h3 style="margin: 10px 0 5px 0;">Mandatory Shops</h3>
          <ul style="padding-left: 20px; margin: 5px 0;">
            ${(itinerary.mandatory_shops || []).map((s: any) => `<li><strong>${s.name}:</strong> ${s.penalty}</li>`).join('')}
          </ul>
        </div>
      `;
      
      document.body.appendChild(tempDiv);
      
      // Use html2canvas and jsPDF to generate the PDF, with additional options to handle CSS issues
      const canvas = await html2canvas(tempDiv, {
        backgroundColor: '#ffffff',
        scale: 2, // Higher scale for better quality
        useCORS: true,
        allowTaint: true
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210 - 20; // A4 width minus padding
      const pageHeight = 295; // A4 height
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 10;

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if content is longer
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Clean up
      document.body.removeChild(tempDiv);
      
      // Save the PDF
      pdf.save(itinerary.product_name.replace(/\s+/g, '_') + '_itinerary.pdf');
    } catch (error) {
      console.error('Error downloading PDF:', error);
      throw error;
    }
  }
};