import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
export function Modal({ close, children, title }: { close: () => void; children: ReactNode; title: string }) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        const el = ref.current!;
        el.showModal();
        return () => el.close();
    }, []);
    return (
        <dialog
            ref={ref}
            aria-label={title}
            onCancel={close}
            onClick={(e) => {
                if (e.target === ref.current) close();
            }}
        >
            <div className="pad grid gap-5 p-[26px]">
                <div className="line">
                    <h2>{title}</h2>
                    <button aria-label="Close" onClick={close}>
                        <X />
                    </button>
                </div>
                {children}
            </div>
        </dialog>
    );
}
export function Badge({ value }: { value: string }) {
    return <span className={"badge " + value.split(" ")[0]}>{value}</span>;
}
export function Tabs({
    items,
    value,
    select,
    counts,
}: {
    items: string[];
    value: string;
    select: (s: string) => void;
    counts?: string[];
}) {
    return (
        <div className="tabs">
            {items.map((t) => (
                <button key={t} aria-pressed={value === t} onClick={() => select(t)}>
                    {t}
                    {counts && "　" + counts.filter((c) => t === "All" || t === c).length}
                </button>
            ))}
        </div>
    );
}
export function Heading({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) {
    return (
        <div className="line heading">
            <div>
                <h1>{title}</h1>
                <p>{sub}</p>
            </div>
            {children}
        </div>
    );
}
