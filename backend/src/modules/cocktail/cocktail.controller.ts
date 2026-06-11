import { Request, Response } from "express";

import { CocktailService } from "./cocktail.service.js";
import { CocktailSelectionService } from "./cocktail-selection.service.js";

const cocktailService =
  new CocktailService();

const selectionService =
  new CocktailSelectionService();

export class CocktailController {

  async recommend(
    req: Request,
    res: Response
  ) {

    try {

      const {
        sessionId,
        primaryTag,
        secondaryTag,
      } = req.body;

      console.log(
        "SESSION ID:",
        sessionId
      );

      console.log(
        "BODY:",
        req.body
      );

      const recommendations =
        await cocktailService
          .generateRecommendations(
            sessionId,
            {
              primaryTag,
              secondaryTag,
            }
          );

      return res.json(
        recommendations
      );

    } catch (error) {

      console.error(
        "Cocktail recommendation error:",
        error
      );

      return res
        .status(500)
        .json({
          error:
            "Error generating recommendations",
        });

    }

  }

  async select(
    req: Request,
    res: Response
  ) {

    try {

      const {
        sessionId,
        cocktailName,
      } = req.body;

      const result =
        await selectionService
          .selectCocktail(
            sessionId,
            cocktailName
          );

      return res.json(
        result
      );

    } catch (error) {

      console.error(
        "Cocktail selection error:",
        error
      );

      return res
        .status(500)
        .json({
          error:
            "Error selecting cocktail",
        });

    }

  }

}