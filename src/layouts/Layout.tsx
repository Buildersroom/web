import { Outlet, useLocation } from "react-router";
import { useLayoutEffect } from "react";
import { MotionConfig, LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { Footer } from "../components/navigation/Footer";
import { Navbar } from "../components/navigation/Navbar";
import { Seo } from "@/components/common/Seo";

export function Layout() {
    const { pathname, hash, key } = useLocation();
    useLayoutEffect(() => {
        const target = document.getElementById(hash.slice(1));
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [pathname, hash, key]);
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation}>
                <Seo pathname={pathname} />
                <Navbar key={key} />
                <m.main
                    key={pathname}
                    initial={{ opacity: 0.75 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    id="main"
                    tabIndex={-1}
                >
                    <Outlet />
                </m.main>
                <Footer />
            </LazyMotion>
        </MotionConfig>
    );
}
