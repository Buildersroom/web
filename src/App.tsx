import { RouterProvider } from "react-router"
import { AppProviders } from "./app/providers/AppProviders"
import { routes } from "./app/routes"

function App() {
  return (
    <AppProviders>
      <RouterProvider router={routes} />
    </AppProviders>
  )
}

export default App
