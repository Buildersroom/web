# Deferred NestJS backend plan

Keep NestJS in a sibling project. This reference is for later integration. The dashboard currently reads frontend feature files. Use VITE_BACKEND_URL alone when connecting it. Public forms currently expect the full POST endpoint. Coordinate a migration to a common base URL before appending /forms and /api/v1/admin paths.

## Proposed admin operations

Paths below are relative to /api/v1/admin. Use opaque IDs, ISO UTC timestamps and versioned writes.

| Resource | Contract |
| --- | --- |
| /session | POST email and password, GET current user, DELETE to sign out. Secure HTTP-only cookies, CSRF protection and server permission checks |
| /overview?range=7d | GET totals, first-publication trend, category counts, recent stories, submissions, activity and new nominations. Also accept 4w and 6m. Zero-fill buckets in the user timezone |
| /search?q= | GET grouped hits with id, label and type |
| /notifications | GET events and unreadCount, PATCH /:id with read |
| /stories | GET list or /:id, POST partial draft, PATCH /:id working revision, DELETE /:id with version |
| /stories/:id/transition | POST status and version. Draft or review to published, published to draft on unpublish. Preserve firstPublishedAt on republish |
| /stories/:id/duplicate | POST to copy into a new draft without source link, slug or publication history |
| /uploads | POST multipart image returns asset ID and preview URL |
| /categories | GET names and usage, POST name, PATCH /:id, DELETE unused /:id |
| /submissions | GET list or /:id, PATCH /:id with status, privateReason and version. New to reviewing to declined or converted |
| /submissions/:id/draft | POST version. Link one draft atomically using unique sourceSubmissionId. Return existing draft on retry |
| /nominations | GET list and tab totals or /:id, PATCH /:id with status, privateReason and version. New to reviewing to approved or declined |
| /comments | GET list or /:id with parent context. PATCH /:id status and version. Pending, approved, hidden or spam. Report bulk results per row |
| /settings | GET user, PATCH name, timezone and alert preferences |
| /posts | Future blog list, create, detail, edit and transition with optional publishAt. Preserve stable comment post IDs |

## Record mapping

Map multipart form values “Submit your story” and “Nominate a builder” to separate queues using the existing public schemas. Validate optional JPEG and PNG photos up to 5 MB. Keep emails and private notes out of converted drafts. Preserve founder, company, country, project and journey. Keep newsletter and requests separate.

Store title, excerpt, founder, company, country, categoryId, coverId, slug, status, version and a versioned Tiptap JSON document. Validate nesting, text marks, links, lists, headings, quotes, columns, highlights, rules and image references. Replace local image data with asset IDs. Publish a validated revision atomically after checking title, intro, founder, cover and paragraph. Retain the live snapshot while saving edits.

List queries accept q, status, page, pageSize, sort, categoryId and postId where applicable. Return items, total, page and pageSize. Filter before pagination. Return 201 on create, 204 for deletion and 200 on reads and edits. Return code, message and optional fields for errors. Handle 401 expired session, 403 forbidden, 404 missing, 409 stale version or duplicate, 422 validation and retryable read failures. Test contracts against staging before connecting the frontend.
