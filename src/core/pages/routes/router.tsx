import { createRouter, createRootRoute, createRoute, Outlet } from "@tanstack/react-router";

import Welcome from '../Welcome';
import Home from '../Home';
import RootLayout from "../layout/RootLayout";

const rootRoute = createRootRoute({
    component : RootLayout,
})

const welcomeRoute = createRoute({
    path : '/',
    getParentRoute : () => rootRoute,
    component : Welcome,
})

const homeRoute = createRoute({
    path : '/home',
    getParentRoute : () => rootRoute,
    component : Home,
})

const routeTree = rootRoute.addChildren([welcomeRoute, homeRoute])

export const router = createRouter({routeTree})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}