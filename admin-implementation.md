# Builders Room admin plan

[Overview design study](admin-overview.html) · [Dependencies](admin-dependencies.md) · [Structure](admin-structure.md) · [Deferred backend plan](admin-api-contracts.md)

## Design evidence

[Overview 67:1200](https://www.figma.com/design/CPSkIidfkqAzaBmXodiSah/Builders-Room?node-id=67-1200) was visible. Figma reached its Starter call limit. Check the remaining frames against exports before finalizing page details. The supplied desktop and mobile screenshots now define Stories, Create story, Edit story and Nominations. The other screen layouts remain proposals. Treat the adjacent mobile sidebar as a drawer state. Exclude Figma canvas chrome, Media Library and Analytics links.

| Desktop or standalone node | Mobile companion |
| --- | --- |
| 67:635 | Unspecified |
| 75:1918 | 75:2297 |
| 76:6019 | 76:6326 |
| 76:7937 | 76:8319 |
| 76:9467 | 76:9757 |
| 76:12757 | 76:12984 |

Keep Stories for editorial founder profiles. Blog Posts are separate and deferred. Omit Media Library and standalone Analytics entirely. Attach covers in the editor.

## Build sequence and acceptance criteria

1. **Foundation.** Register /admin/login and protected /admin routes. Initialize the admin provider from per-feature data files. Validate the seed records and simulate login locally. Restore the intended internal route after login. Sign out resets local records and clears the demo session. Mock access only simulates authentication.
2. **Shell.** Use the deep green sidebar, yellow active pill, warm canvas, white rounded panels and Bricolage Grotesque headings. Support keyboard navigation, active links, new inbox counts, profile, View website and sign-out. Search titles, names and keywords after 300 ms, group results by destination and cancel stale searches. Bell opens notifications, marks items read and links to their records.
3. **Categories and Stories.** Start with People, Ideas, Journeys and Impact. Create, rename and remove unused categories. Show usage and block deletion while assigned. At /admin/stories support title search, category/status filters, updated-date sort and pagination. Create Story opens /admin/stories/new. Edit at /admin/stories/:id. Use All, Published, In Review and Draft pills. Show thumbnail and title, category, status dot and label, date, Edit, Preview, Duplicate, Publish or Unpublish and Delete. Confirm deletion. On mobile use a full-width Create Story button, then a single white card with divided rows, thumbnail beside title and metadata with an overflow menu below. Preserve all five actions. Follow the [editor specification](#story-editor) for both routes.
4. **Founder inbox.** /admin/submissions lists only founder self-submissions by name, company, country, received date and status. Search, filter and open /:id under the list. Show contact, role, website, project, journey, story and optional photo. Review, decline with a private reason or create one linked draft. Keep original answers intact. Never publish automatically.
5. **Nominations.** /admin/nominations shows counted All, New, Reviewing, Approved and Declined tabs. Show initials, builder, company, country, summary, nominator, status and date. Start review changes New to Reviewing. Approve moves Reviewing to Approved. Put details and decline in the overflow menu. On mobile scroll the tab strip locally and stack identity, status/date, summary and wide primary action with overflow. Refresh counts and sidebar badge after each action. Never increment founder totals.
6. **Comments.** /admin/comments opens Pending with tabs for Approved, Hidden and Spam. Filter by post, search text or author and open full text with parent context, post title and timestamp. Approve, hide, flag spam or restore to pending. Confirm bulk changes with selection count, clear selection on filter changes and surface failed rows. Use seeded post references until blogs launch.
7. **Settings.** /admin/settings groups account name, read-only email and role, timezone and notification preferences for submissions, nominations and comments. Show dirty state, validation, Save and Cancel. Refresh the header and chart dates after save. Mock preferences do not send email.
8. **Overview and analytics.** Bind the preview to shared records. Link cards to filtered lists, recent rows to detail, View all to each index and Manage to Categories. Preserve recent activity with actor, action and relative time. Use current counts for published, draft, review and new founder submissions. Below them place a wide first-publication trend alongside category distribution. Switch only the trend between 7 days, 4 weeks and 6 months. Show values, exact dates on focus and a text table. Count each published story in one primary category. Avoid traffic metrics until tracking exists.
9. **Frontend verification.** Exercise zero records, no matches, validation and disabled actions. Test keyboard-only flows, focus return, reduced motion, readable contrast and 200% zoom. Verify draft conversion survives repeat clicks, moderation updates counts and logout clears data. Run npm run lint, npm run build, and npx playwright test. Verify dashboard workflows with VITE_BACKEND_URL unset and assert that no admin HTTP requests occur.

## Story editor

Use the supplied Create story and Edit story images as visual acceptance references. Build one shared WYSIWYG editor for both. Use custom controls styled to the screenshots. Keep the editor library’s default menus hidden.

### Layout and content

- Desktop header has a square back button, Create story or Edit story, status pill and save message underneath. Align Save draft, Preview and solid green Publish on the right. Below, allocate roughly two thirds to the white editor card and one third to three stacked cards. Preserve the cream background, rounded corners, subtle shadows and generous whitespace.
- Start with Draft and “Not saved yet”. Show “Give your story a title”, “Short intro: one or two sentences that introduce the story” and an empty Text block with “Write your story...”. Placeholders disappear on input and never enter saved content. Use an auto-growing dark green display title, muted intro and readable black body.
- Edit loads the saved status, metadata, images and ordered blocks. Seed the pictured Favour Tom / Releaf / Nigeria / Journeys example with Text, Image, Heading, Text and Quote in that order. Show “All changes saved” only when the current revision matches a successful save.
- Story details fields in order are “Who is this story about?”, Company, Country and Category. Default to People when available. Cover image shows “No image yet” and Upload image, then a cropped preview with Replace image and red Remove. Keep body images independent.
- Mobile stacks editor, Story details, Cover image and Ready to publish? in that order. Wrap the toolbar after the bullet list at the reference phone width. Hide the desktop selection hint. Pin Save draft, Preview and Publish in a white bottom bar with rounded top corners. Reserve its height plus safe area and keep the caret and last checklist item visible with the keyboard open.

### Toolbar and blocks

| Order | Required behavior |
| --- | --- |
| Heading, Text | Convert the current text block without losing its content or selection. Reflect the active format with the pale pill. |
| Bold, Italic, Link | Toggle marks on selected text or subsequent typing. Edit or remove links, validate HTTP(S) destinations and restore selection after the dialog. |
| Bulleted list, Numbered list, Quote | Toggle the selected paragraphs into the corresponding structure and back. Style quotes with a gold left rule and bold green text. |
| Undo | Reverse the last document transaction, including insert, delete and reorder. Support keyboard undo and redo. |

Show the desktop hint “Select some text to format it”. Preserve focus on pointer activation, expose pressed and disabled states, and label icon buttons for keyboard and screen-reader use. Disable unsupported commands on non-text selections.

Under “Add to your story” show wrapping plus pills in this order. Paragraph inserts a labelled Text block. Heading adds a green subheading. Image opens an upload picker and supports Replace image. Quote inserts an editable quotation. Columns creates two editable cells that stack on narrow screens. Highlight box inserts a tinted editable callout. Divider line inserts a horizontal rule. The last three interiors are proposed since the references show only their buttons.

Append from the bottom pills. Insert at the chosen boundary from the mobile green plus between rules. Show dotted drag handles on desktop and up, down and remove controls per block on mobile. Provide keyboard equivalents on desktop. Disable impossible moves. Preserve IDs, text marks, focus and image references through reordering. Undo must recover a removed block. Upload failures retain the previous image and offer retry.

### Save and publish

Save draft accepts incomplete content. Preview renders the current unsaved document without editor controls using the same typography and block renderer as publication. Returning preserves selection and edits. Warn before leaving dirty content. Keep edits on local validation failure. Prevent duplicate saves and ignore stale responses when displaying save status.

Derive the five checklist rows live in this exact order: Title, Short intro, Who is this story about?, Cover image, At least one paragraph. Trim whitespace, require a completed cover upload and count a nonempty body paragraph. Show empty rings or green circles with yellow checks. Publish focuses the first unmet requirement and waits for all uploads. Generate the slug automatically. Show live word count and estimated reading time beneath the list. Proposed calculation uses visible body words at 200 words/minute rounded up, minimum one minute even at zero words.

### Editor acceptance tests

1. Compare empty and populated states against the supplied images at 1440px and 390px. Check toolbar grouping, card edges, title wrapping, sidebar, metadata and bottom bar. Repeat at 320px and tablet widths for clipping.
2. Select text, exercise every toolbar command, paste formatted content, edit a link, undo, redo and verify selection and preview. Test with keyboard and touch.
3. Insert all seven blocks, move by drag and mobile arrows, delete and undo, replace inline and cover images independently. Save and reopen the mock record. Compare document order, formatting, images and metadata.
4. Clear each checklist field individually and verify publication is blocked. Test invalid image files and incomplete drafts. Verify successful publication updates Stories and Overview once. Save a later draft and confirm the live revision stays unchanged until republished.

## Responsive behavior

- Above 1050px use a persistent sidebar, four metric cards and a 60/40 content grid. Keep long editors within a readable measure.
- At 761–1050px switch to a focus-trapped navigation drawer, collapse secondary filters and stack editor metadata below content.
- At 760px and below use two cards per row and one panel per row. Keep a compact search pill between menu and bell. Convert table rows into labelled cards with visible status and an action menu. Use full-screen detail views, stacked settings and sticky save controls with safe-area padding.
- Check at 320, 390, 768, 1024, 1280 and 1440px. Ensure 44px touch targets, wrapping labels and no page-level horizontal scrolling. The standalone study demonstrates layout and chart switching only.

## Later phase only — blog management

Plan /admin/posts with author, category, visibility, status, search, sort and pagination. Reuse the editor for title, slug, excerpt, cover, rich body, SEO fields and comments toggle. Add preview, draft, review, scheduled publication with timezone, publish, unpublish and archive. Link to filtered Comments and preserve threads when posts are archived. Test slug collisions, schedule changes and disabled comments. Defer routes, sidebar entry, editor integration and scheduling.
