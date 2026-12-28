import { createBrowserRouter } from "react-router";
import { HomePage } from "@/pages/Home/HomePage";
import { Layout } from "@/layouts/Layout";

export let routes = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
        { index: true, Component: HomePage, handle: { variant: 'transparent' } }
    ]
  },
]);