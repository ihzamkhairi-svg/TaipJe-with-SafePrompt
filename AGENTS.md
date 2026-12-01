# TaipJe-with-SafePrompt agent instructions

Whenever you are creating or making changes to a Chrome extension, create and
manage a `CHROMEWEBSTORE.md` file. You can use the chrome-extensions skill
(.agents/skills/chrome-extensions) to learn about the format of this file.

When debugging or testing the extension in Chrome, use the Chrome DevTools MCP
tools (install/uninstall the extension, reload it, trigger its actions, inspect
the popup, side panel, and service worker) rather than only static checks.
Before connecting, ensure remote debugging is allowed in the target Chrome
instance (chrome://inspect/#remote-debugging).
