import { Router } from "express";
import { CocktailController } from "../modules/cocktail/cocktail.controller.js";

const router = Router();

const controller =
  new CocktailController();

router.post(
  "/cocktail/recommend",
  controller.recommend.bind(controller)
);

router.post(
  "/cocktail/select",
  controller.select.bind(
    controller
  )
);

export default router;