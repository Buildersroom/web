# Dashboard structure

The dashboard runs entirely in the browser. Open /admin for the demo or /admin/stories/new for the editor. Sign out resets the demo.

```text
src/
  app/routes/
    index.tsx                  public routes and lazy /admin layout
    admin.tsx                  dashboard routes and lazy story editor
  layouts/
    Layout.tsx                 public navigation and footer
    AdminLayout.tsx            demo session, provider, header and drawer
  pages/
    landing/                   public pages and their sections
    admin/
      Login/                   demo sign-in
      ForgotPassword/          request a local reset link
      ResetPassword/           validate and change the demo password
      Overview/                page and chart and recent record sections
      Stories/                 library and story actions
      StoryEditor/             editor components, checklist data and navigation guard
      Inbox/                   shared submission and nomination page, rows and details
      Categories/              category list and form
      Comments/                moderation controls and status options
      Settings/                account and notification preferences
  features/admin/
    store.ts                   React Context and reducer
    components/Shared.tsx      dialogs, headings, badges and tabs
    auth/                      account, recovery hooks, schemas, types and permissions
    shell/                     header, sidebar and notification records
    stories/                   Tiptap toolbar, blocks, image picker and validation
  styles/
    global.css                 Tailwind entry and brand tokens
    admin.css                  scoped dashboard and editor styles
  prerender.tsx                public HTML and metadata at build time
tests/admin/                   browser journeys
```

Use Tailwind utilities in the markup for responsive grids, spacing and alignment. Keep shared dashboard rules and Tiptap styling in src/styles/admin.css. Keep page-only components, sections, hooks and configuration in the corresponding page folder. Shared records stay in features/admin so dashboards and detail views use the same source.

The production build runs seo.mjs, which calls src/prerender.tsx to generate HTML for public pages and the 404 page. Keep admin routes outside the public SEO list and sitemap. Serve admin deep links through the SPA fallback.

## Feature data files

Each path below is relative to src/features/admin/. Import typed TypeScript records directly into the frontend. Keep each seed immutable and initialize a working copy once above the admin routes.

| File | Contents |
| --- | --- |
| auth/data/users.ts | Single fictional super-admin account |
| shell/data/notifications.ts | Notifications linked to local records |
| overview/data/activity.ts | Initial dated activity events |
| stories/data/stories.ts | Published stories, drafts, review records, ordered editor blocks and local image references |
| submissions/data/submissions.ts | Founder self-submissions only |
| nominations/data/nominations.ts | Nominated builders and nominator details |
| categories/data/categories.ts | People, Ideas, Journeys and Impact |
| comments/data/comments.ts | Moderation examples with fictional post references |
| settings/data/preferences.ts | Timezone and alert defaults |

Derive search results, badges, recent lists, chart buckets and totals from current records. Seed 48 published stories, 6 drafts, 2 in review, 4 new submissions and 1 new nomination for the Overview example. Include reviewed examples and missing optional fields.

Update related records together in reducer actions. Converting a submission creates one linked draft. Saving edits to a published story keeps its published snapshot until Publish replaces it. Record changes in the activity feed. Use local assets for seed images and in-memory data URLs for selected files so that image blocks survive undo and preview.

Edits survive navigation and reset on reload or sign-out. Keep only the demo login flag in sessionStorage. Never use real credentials or personal data.

## Environment

The dashboard requires no environment variables or HTTP requests for its records. Reserve `VITE_BACKEND_URL` as the sole backend URL variable for later integration. The public forms already use it as their full submission endpoint. Leave that behavior unchanged.

## Feature boundaries

The public forms use `features/forms/api/submitForm.ts` for Axios, `hooks/useSubmitForm.ts` for the TanStack Query mutation, `schemas/submission.ts` for Zod validation and `types/index.ts` for the submission types. The shared Axios instance lives in `src/lib/axios.ts`.

Admin features follow the same organization where needed. Shared story and submission types live under their feature's `types/`. The editor toolbar, image picker and validation live in `stories/components/`, `stories/hooks/` and `stories/schemas/`. Recovery uses `auth/hooks/` and `auth/schemas/`. Keep API calls and query hooks out of page components when NestJS arrives. The current local data needs neither Axios nor a query cache.

## Demo recovery and permissions

Open /admin/login and choose Forgot password. Request a link for sarah@example.com, open it in the same tab and set a made-up password. The one-use link expires after 15 minutes. Reloading clears the link and password. The demo sends no email.

Sarah is the only account. The permission map in `src/features/admin/auth/permissions.ts` supplies suggested templates for future staff. Every listed role has aggregate Overview access and personal settings. The super-admin additionally sees full activity and can delete stories.

| Role | Additional access |
| --- | --- |
| Super Admin | All current features |
| Publisher | Edit stories, publish and unpublish, manage categories |
| Editor | Edit stories and review founder submissions, including draft conversion |
| Reviewer | Review founder submissions and approve or decline nominations |
| Moderator | Moderate post comments |
| Analyst | Aggregate reporting only |

Use the same permission check for navigation, routes and actions. The frontend shapes the interface. Production authentication, recovery and authorization must be implemented in NestJS before onboarding staff.
