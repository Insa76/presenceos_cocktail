import "dotenv/config";
import express from "express";
import cors from "cors";
import { json } from "express";
import { authMiddleware } from "./middlewares/auth.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { runAlerts } from "./services/alertsRunner.js";
import { runRules } from "./services/rulesRunner.js";

import { touchRouter } from "./routes/touch.js";
import interactionRoutes from "./routes/interaction.js";
import contextRoutes from "./routes/context.routes.js";
import analyticsByZoneRoutes from "./routes/analyticsByZone.routes.js";
import analyticsByVenueRoutes from "./routes/analyticsByVenue.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import alertRoutes from "./routes/alerts.routes.js";
import insightsRoutes from "./routes/insights.routes.js";
import { runTableHeuristics } from "./jobs/tableHeuristics.job.js";
import staffRoutes from "./routes/staff.routes.js";
import trackingRoutes from "./routes/tracking.routes.js";
import menuAnalyticsRoutes from "./routes/menuAnalytics.routes.js";
import menuAdminRoutes from "./routes/menuAdmin.routes.js";
import rulesRoutes from "./routes/rules.routes.js";
import ruleLogsRoutes from "./routes/ruleLogs.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import promoAnalyticsRoutes from "./routes/promoAnalytics.routes.js";
import menuRoutes from "./routes/menu.routes.js";
import cocktailRoutes from "./routes/cocktail.routes.js";
import cocktailAnalyticsRoutes from "./routes/cocktailAnalytics.routes.js";


import demoRoutes from "./routes/demo.routes.js";


console.log("DB URL:", process.env.DATABASE_URL);

const app = express();

/**
 * ✅ CORS
 */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(authMiddleware);

app.use(json());

app.use("/touch", touchRouter);
app.use(interactionRoutes);
app.use(contextRoutes);
app.use(analyticsByZoneRoutes);
app.use(analyticsByVenueRoutes);
app.use(analyticsRoutes);
app.use(alertRoutes);
app.use(insightsRoutes);
app.use(demoRoutes);
app.use("/staff", staffRoutes);
app.use(trackingRoutes);
app.use(menuAnalyticsRoutes);
app.use(menuAdminRoutes);
app.use(rulesRoutes);
app.use(ruleLogsRoutes);
app.use(notificationsRoutes);
app.use(promoAnalyticsRoutes);
app.use(menuRoutes);
app.use(cocktailRoutes);
app.use(cocktailAnalyticsRoutes);

app.use(errorMiddleware);

setInterval(() => {
  const from = new Date(
    Date.now() - 15 * 60 * 1000
  );
  runAlerts(from);
}, 60_000); // cada 1 minuto

setInterval(() => {
  runTableHeuristics().catch(console.error);
}, 60_000); // cada 1 minuto

setInterval(() => {
  runRules();
}, 10 * 60 * 1000); // cada 10 minutos

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `🚀 PresenceOS backend running on http://localhost:${PORT}`
  );
});
