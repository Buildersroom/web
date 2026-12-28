import { NavLink, useMatches } from "react-router";
import { Container } from "../../layouts/Container";
import ArrowRightOutline from "../icons/ArrowRightOutline";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Communities", path: "/communities" },
    { label: "Stories", path: "/stories" },
    { label: "Cohort & Events", path: "/events" },
    { label: "Campus", path: "/campus" },
];

const navbarVariants = {
    transparent: "fixed bg-transparent",
    solid: "sticky bg-green-white",
};

type NavbarVariant = keyof typeof navbarVariants;
interface RouteVariant {
    variant: NavbarVariant;
}

export function Navbar() {
    const matches = useMatches();
    const match = matches[matches.length - 1];
    const handle = match.handle as RouteVariant | undefined;
    const variant = handle?.variant ?? 'solid';

    return (
        <nav className={`h-navbar w-full top-0 left-0 z-100 ${navbarVariants[variant]}`}>
            <Container className="h-full relative">
                <div className="h-full flex items-center justify-between">
                    <h4 className="text-brand-green text-body-lg font-grotesque font-[800] leading-xs">TBR.</h4>

                    <ul className="flex items-center gap-[.25rem] bg-white/70 h-[2.8rem] rounded-pill p-4 px-2 backdrop-blur-lg text-caption drop-shadow-xs">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === "/"}
                                    className={({ isActive }) =>
                                        `rounded-pill px-4 py-2 transition-colors duration-200 ${
                                            isActive
                                                ? "bg-foreground font-semibold text-white"
                                                : "text-foreground hover:text-foreground"
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className='flex gap-[.5rem]'>
                        <NavLink to='/' className='btn-link bg-white border-gray'>Partner with us</NavLink>
                        <NavLink to='/' className='btn-link bg-primary border-transparent flex items-center gap-2 group'>
                            <span>Join Next Cohort</span>
                            <ArrowRightOutline className="group-hover:translate-x-1 duration-250" width="1rem" height="1rem" />
                        </NavLink>
                    </div>
                </div>
            </Container>
        </nav>
    )
}

