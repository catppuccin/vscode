import { ConfigurationTarget, window, workspace } from "vscode";

export const USE_SYSTEM_THEME_COMMAND = "catppuccin.useSystemTheme";

// these have to match the theme labels in package.json
const LIGHT_THEME = "Catppuccin Latte";
const DARK_THEMES = [
  "Catppuccin Macchiato",
  "Catppuccin Mocha",
  "Catppuccin Frappé",
];

/**
 * Makes VSCode follow the system's color scheme, using Latte for light mode
 * and a flavor of the user's choice for dark mode.
 */
export const useSystemTheme = async (): Promise<void> => {
  const darkTheme = await window.showQuickPick(DARK_THEMES, {
    title: "Catppuccin: Use System Theme",
    placeHolder: `Select the theme for dark mode (light mode uses ${LIGHT_THEME})`,
  });
  if (darkTheme === undefined) return;

  try {
    const workbench = workspace.getConfiguration("workbench");
    await workbench.update(
      "preferredLightColorTheme",
      LIGHT_THEME,
      ConfigurationTarget.Global,
    );
    await workbench.update(
      "preferredDarkColorTheme",
      darkTheme,
      ConfigurationTarget.Global,
    );
    // enable this last, so that VSCode switches straight to the right themes
    await workspace
      .getConfiguration("window")
      .update("autoDetectColorScheme", true, ConfigurationTarget.Global);
  } catch (error) {
    window.showErrorMessage(
      `Failed to enable the system theme: ${error instanceof Error ? error.message : String(error)}`,
    );
    return;
  }

  window.showInformationMessage(
    `Now following the system theme: ${LIGHT_THEME} in light mode, ${darkTheme} in dark mode.`,
  );
};
