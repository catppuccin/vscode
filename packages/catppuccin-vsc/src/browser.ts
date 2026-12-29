import {
  commands,
  workspace,
  ConfigurationChangeEvent,
  window,
  ExtensionContext,
} from "vscode";
import { USE_SYSTEM_THEME_COMMAND, useSystemTheme } from "./systemTheme";

export const activate = (context: ExtensionContext) => {
  context.subscriptions.push(
    commands.registerCommand(USE_SYSTEM_THEME_COMMAND, useSystemTheme),
    workspace.onDidChangeConfiguration((event: ConfigurationChangeEvent) => {
      if (event.affectsConfiguration("catppuccin")) {
        window.showErrorMessage(
          "VSCode Web doesn't support advanced Catppuccin options at the moment.",
        );
      }
    }),
  );
};
