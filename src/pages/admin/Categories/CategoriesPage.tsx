import CategoryForm from "./components/CategoryForm";
import { useState } from "react";
import { useAdmin } from "@/features/admin/store";
import { Heading } from "@/features/admin/components/Shared";

export default function Categories() {
    const {
        data: { categories, stories },
        update,
    } = useAdmin();
    const [old, edit] = useState("");
    return (
        <>
            <Heading title="Categories" sub="Organize your stories." />
            <section className="card">
                <CategoryForm key={old} old={old} close={() => edit("")} />
                {categories.map((c) => {
                    const n = stories.filter((s) => s.category === c || s.live?.category === c).length;
                    return (
                        <div className="row" key={c}>
                            <strong>{c}</strong>
                            {n} stories
                            <button
                                onClick={() => {
                                    edit(c);
                                }}
                            >
                                Rename
                            </button>
                            <button
                                disabled={!!n || categories.length === 1 || !!old}
                                className="danger"
                                onClick={() => {
                                    if (confirm("Delete " + c + "?"))
                                        update({
                                            categories: categories.filter((x) => x !== c),
                                            event: "Deleted " + c,
                                        });
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    );
                })}
            </section>
        </>
    );
}
