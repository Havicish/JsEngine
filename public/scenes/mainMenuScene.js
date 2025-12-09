import { ClearScene, AddOnSceneChangeListener } from "../sceneManager.js";
import { MainConsole } from "../consoleManager.js";

AddOnSceneChangeListener("MainMenu", () => {
  ClearScene("MainMenu");
});