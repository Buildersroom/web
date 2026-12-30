import { useState, useRef, useEffect } from "react";
import { useBlocker } from "react-router";

export function useUnsavedChanges() {
    const [dirty, setDirty] = useState(false);
    // The blocker must see a successful save before navigation in the same event.
    const clean = useRef(true);
    function mark(value: boolean) {
        clean.current = !value;
        setDirty(value);
    }

    const blocker = useBlocker(() => !clean.current);
    useEffect(() => {
        if (blocker.state === "blocked") {
            if (confirm("Discard unsaved changes?")) blocker.proceed();
            else blocker.reset();
        }
    }, [blocker]);
    useEffect(() => {
        function leave(e: BeforeUnloadEvent) {
            if (!clean.current) e.preventDefault();
        }
        window.addEventListener("beforeunload", leave);
        return () => window.removeEventListener("beforeunload", leave);
    }, []);
    return { dirty, mark };
}
