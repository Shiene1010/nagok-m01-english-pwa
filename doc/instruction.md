# AI COMPILATION & PROMPT PROTECTION RULES

> **Rule**: Paste this document into your LLM window (Cursor, Claude) BEFORE making any code adjustments to ensure your helper tool never injects 404 paths or invalid click listeners.

1. **Inline Handler Prohibition**: Never write inline event scripts in the HTML strings (like `onclick`). They break during production minification. Always pass structural identifiers (`data-lesson="lesson1"`) and hook them up via `addEventListener`.
2. **Relative Path Binding**: The build configuration requires `base: './'`. Absolute links (`/assets/...`) will cause a total screen blackout on distributed networks.
3. **Module Viewport Connection**: The entry reference inside `index.html` must remain `<script src="app.js" type="module"></script>` to satisfy Vite's bundle requirements.
4. **Revenue Gate Protection**: The business loop `if (currentIdx === 3) { renderAdModal(); return; }` must stay permanently stationed directly before the flashcard layout paint execution pipeline.
