import { Outlet } from "react-router";
import { Footer } from "../components/navigation/Footer";
import { Navbar } from "../components/navigation/Navbar";

export function Layout() {
    return (
        <>
            <Navbar />
            <main id="main" tabIndex={1}>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}