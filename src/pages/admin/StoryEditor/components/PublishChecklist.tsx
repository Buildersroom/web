import { Check } from "lucide-react";
type Props = { required: string[]; checks: boolean[]; count: number };

export default function PublishChecklist({ required, checks, count }: Props) {
    return (
        <section className="card">
            <h2>Ready to publish?</h2>
            {required.map((label, i) => (
                <div className="check" key={label}>
                    <i className={checks[i] ? "done" : ""} aria-label={checks[i] ? "Complete" : "Missing"}>
                        {checks[i] && <Check />}
                    </i>
                    {label}
                </div>
            ))}
            <p>
                {count} words · about {Math.max(1, Math.ceil(count / 200))} min read
            </p>
        </section>
    );
}
