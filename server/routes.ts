import type { Express } from "express";
  import { createServer, type Server } from "node:http";

  interface PriceData {
    source: string;
    product: string;
    price: string;
    weight: string;
    metal: string;
    lastUpdated: string;
  }

  // Mock-Daten für MVP (später durch echtes Scraping ersetzen)
  async function fetchPrices(): Promise<PriceData[]> {
    const prices: PriceData[] = [];
    const now = new Date().toISOString();

    try {
      // Oberbank - 1g Goldbarren
      prices.push({
        source: "Oberbank",
        product: "Goldbarren",
        price: "173,00 €",
        weight: "1g",
        metal: "gold",
        lastUpdated: now,
      });

      // Münze Österreich - 1g Goldbarren
      prices.push({
        source: "Münze Österreich",
        product: "Goldbarren",
        price: "181,28 €",
        weight: "1g",
        metal: "gold",
        lastUpdated: now,
      });

      // Münze Österreich - 1kg Goldbarren
      prices.push({
        source: "Münze Österreich",
        product: "Goldbarren",
        price: "132.117,47 €",
        weight: "1kg",
        metal: "gold",
        lastUpdated: now,
      });

      // Golden Gates - Marktdurchschnitt 1g Gold
      prices.push({
        source: "Golden Gates",
        product: "Durchschnittspreis zum letzten regelmäßigen Kauf",
        price: "133,43 €",
        weight: "1g",
        metal: "gold",
        lastUpdated: now,
      });

      // Geiger Edelmetalle - 1 oz Silber Wiener Philharmoniker
      prices.push({
        source: "Geiger Edelmetalle",
        product: "Wiener Philharmoniker",
        price: "93,50 €",
        weight: "1 oz",
        metal: "silver",
        lastUpdated: now,
      });

      // Golden Gates - Marktdurchschnitt 1 oz Silber
      prices.push({
        source: "Golden Gates",
        product: "Durchschnittspreis zum letzten regelmäßigen Kauf",
        price: "68,42 €",
        weight: "1 oz",
        metal: "silver",
        lastUpdated: now,
      });

    } catch (error) {
      console.error('Fehler beim Abrufen der Preise:', error);
    }

    return prices;
  }

  export async function registerRoutes(app: Express): Promise<Server> {
    // API Route für Preise
    app.get('/api/prices', async (req, res) => {
      try {
        const prices = await fetchPrices();
        res.json(prices);
      } catch (error) {
        console.error('Error fetching prices:', error);
        res.status(500).json({ error: 'Fehler beim Abrufen der Preise' });
      }
    });

    const httpServer = createServer(app);

    return httpServer;
  }
  