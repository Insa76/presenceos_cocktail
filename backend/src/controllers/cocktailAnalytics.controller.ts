import { Request, Response }
from "express";

import {
  getCocktailAnalytics,
} from "../services/cocktailAnalytics.service.js";

export const cocktailAnalyticsController =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const data =
        await getCocktailAnalytics();

      return res.json({
        generatedAt:
          new Date().toISOString(),
        cocktails: data,
      });

    } catch (error) {

      console.error(
        "🍸 analytics error",
        error
      );

      return res
        .status(500)
        .json({
          error:
            "INTERNAL_ERROR",
        });

    }

  };