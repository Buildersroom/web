interface ViteTypeOptions {
    strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
    readonly VITE_FRONTEND_SITE_URL?: string;
    readonly VITE_BACKEND_FORM_SUBMISSION_URL?: string;
}
