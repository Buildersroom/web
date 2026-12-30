import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { Link } from "react-router";
import { dateLabel, useAdmin } from "@/features/admin/store";

export default function RecentRecords() {
    const can = usePermissions();
    const {
        data: { stories, submissions, profile },
    } = useAdmin();
    const zone = profile.timezone;
    return (
        <>
            {(["stories", "submissions"] as const)
                .filter((kind) => can(kind))
                .map((kind) => (
                    <section className="card" key={kind}>
                        <div className="line">
                            <h2>Recent {kind}</h2>
                            <Link to={"/admin/" + kind}>View all →</Link>
                        </div>
                        {(kind === "stories" ? stories : submissions).slice(0, 4).map((s) => (
                            <Link className="row" key={s.id} to={"/admin/" + kind + "/" + s.id}>
                                {"title" in s ? (
                                    <>
                                        {s.cover && <img src={s.cover} alt="" />}
                                        <div>
                                            <strong>{s.title}</strong>
                                            <p>
                                                {s.category} · {dateLabel(s.date, zone)}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <i>{s.name[0]}</i>
                                        <div>
                                            <strong>{s.name}</strong>
                                            <p>
                                                {s.role}, {s.company}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </Link>
                        ))}
                    </section>
                ))}
        </>
    );
}
