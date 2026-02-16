
export class PexelsService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async searchImage(query: string, orientation: 'landscape' | 'portrait' | 'square' = 'landscape'): Promise<string> {
    if (!this.apiKey) throw new Error("Pexels API Key is missing. Add it in Settings.");

    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=${orientation}`,
      {
        headers: {
          Authorization: this.apiKey,
        },
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Pexels API error");
    }

    const data = await response.json();
    if (data.photos && data.photos.length > 0) {
      return data.photos[0].src.large2x;
    }
    
    throw new Error(`No stock images found for "${query}"`);
  }
}
