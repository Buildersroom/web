import { createBrowserRouter, RouterProvider } from "react-router";
import { AppProviders } from "./app/providers/AppProviders";
import { routes } from "./app/routes";

const router = createBrowserRouter(routes);

function App() {
    return (
        <AppProviders>
            <RouterProvider router={router} />
        </AppProviders>
    );
}

export default App;
