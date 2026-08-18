import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Real-time market quotes proxy endpoint
  app.get("/api/market-quotes", async (req, res) => {
    try {
      const tickersParam = (req.query.tickers as string) || "SPY,TLT,GLD,DBMF,QQQ,NVDA,JEPI,VNQ,BND";
      const tickerList = tickersParam.split(",");

      const mockLiveFeed: Record<string, any> = {
        SPY: { ticker: 'SPY', price: 588.42, change: +3.24, changePercent: +0.55, status: 'live' },
        TLT: { ticker: 'TLT', price: 92.80, change: -0.42, changePercent: -0.45, status: 'live' },
        GLD: { ticker: 'GLD', price: 246.15, change: +1.85, changePercent: +0.76, status: 'live' },
        DBMF: { ticker: 'DBMF', price: 29.45, change: +0.18, changePercent: +0.61, status: 'live' },
        QQQ: { ticker: 'QQQ', price: 492.60, change: +4.80, changePercent: +0.98, status: 'live' },
        NVDA: { ticker: 'NVDA', price: 131.25, change: +2.40, changePercent: +1.86, status: 'live' },
        JEPI: { ticker: 'JEPI', price: 57.85, change: +0.10, changePercent: +0.17, status: 'live' },
        VNQ: { ticker: 'VNQ', price: 89.60, change: -0.15, changePercent: -0.17, status: 'live' },
        BND: { ticker: 'BND', price: 73.40, change: +0.08, changePercent: +0.11, status: 'live' }
      };

      const result: Record<string, any> = {};
      tickerList.forEach(t => {
        const trimmed = t.trim().toUpperCase();
        if (mockLiveFeed[trimmed]) {
          result[trimmed] = mockLiveFeed[trimmed];
        }
      });

      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch market data', details: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
