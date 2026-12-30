import type { ReactNode } from "react";

export default function AuthCard({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="flex min-h-dvh items-center justify-center px-4 py-10">
            <div className="card w-full max-w-[440px]">
                <div className="mb-7 flex items-center gap-3">
                    <strong className="rounded-xl bg-[var(--green)] px-3 py-2 text-lg tracking-tight text-white">
                        TBR<span className="text-[var(--gold)]">.</span>
                    </strong>
                    <span className="text-xs font-semibold tracking-widest uppercase">Stories dashboard</span>
                </div>
                <h1 className="mb-4">{title}</h1>
                <div className="grid gap-5">{children}</div>
            </div>
        </div>
    );
}
