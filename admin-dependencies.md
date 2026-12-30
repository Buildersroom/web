# Dashboard dependencies

Run `npm ci --legacy-peer-deps` to install the project dependencies. The dashboard uses React Context and useReducer for its shared local data. Tiptap owns editor history.

| Existing package | Responsibility |
| --- | --- |
| react, react-dom, typescript, vite | Lazy admin entry and typed components |
| react-router | Nested layouts, deep links, URL filters and navigation guards |
| tailwindcss, @tailwindcss/vite | Existing typography and brand tokens |
| React Context and useReducer | Share local records and actions across admin routes |
| oxlint, prettier | Lint and formatting |
| lucide-react | Navigation, editor and row action icons |
| @tiptap/react, @tiptap/core, @tiptap/pm | Editor bindings, custom nodes and ProseMirror transactions |
| @tiptap/starter-kit | Text formatting, lists, links, quotes and history |
| @tiptap/extension-image, @tiptap/extension-placeholder | Inline images and empty block prompts |
| @playwright/test | Browser checks against the production build |

## Verification

```sh
npm run lint
npm run build
npx playwright install chromium
npx playwright test
```

Playwright starts the local preview server. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to use an existing Chromium binary.
