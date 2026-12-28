import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link, NavLink, useLocation } from "react-router";
import { useRef, useState } from "react";
import { useScroll, useTransform, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import ArrowRightOutline from "../icons/ArrowRightOutline";

const navLinks = [
    ["Home", "/"],
    ["Community", "/communities"],
    ["Stories", "/stories"],
    ["Cohorts & Events", "/events"],
    ["Campus", "/campus"],
];

export function Navbar() {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    const { scrollY } = useScroll();
    const reduced = useReducedMotion();
    const height = useTransform(scrollY, [0, 120], [72, 80]);
    const shadow = useTransform(scrollY, [0, 90], ["0 4px 20px #00000000", "0 4px 20px #00000015"]);
    const tint = useTransform(
        scrollY,
        [0, 90],
        [pathname === "/" ? "rgba(255,255,255,0)" : "rgba(255,255,255,1)", "rgba(255,255,255,.86)"],
    );

    return (
        <m.header
            className="site-header"
            style={{
                height: reduced ? 72 : height,
                boxShadow: shadow,
                backgroundColor: open ? "white" : tint,
            }}
            onKeyDown={(e) => {
                if (e.key === "Escape") {
                    setOpen(false);
                    toggle.current?.focus();
                }
            }}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
            }}
        >
            <Link className="logo" to="/" aria-label="The Builders Room home">
                TBR.
            </Link>
            <button
                ref={toggle}
                className="menu-toggle"
                aria-expanded={open}
                aria-controls="navigation"
                onClick={() => setOpen(!open)}
            >
                {open ? "Close" : "Menu"} <SolarIcon name={open ? "close" : "hamburger-menu"} />
            </button>
            <nav id="navigation" className={open ? "expanded" : ""} aria-label="Main">
                <div className="nav-links">
                    {navLinks.map(([label, path]) => (
                        <NavLink key={path} to={path}>
                            {label}
                        </NavLink>
                    ))}
                </div>
                <div className="actions">
                    <Link to="/partner" className="pill outline-btn">
                        Partner with us
                    </Link>
                    <Link to="/events#join" className="pill">
                        Join next cohort <ArrowRightOutline />
                    </Link>
                </div>
            </nav>
        </m.header>
    );
}
