import { createRouter, createRootRoute, createRoute, Outlet } from "@tanstack/react-router";

import Welcome from '../Welcome';
import Home from '../Home';
import Contact from '../Contact';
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

const contactRoute = createRoute({
  path : '/contact',
  getParentRoute : () => rootRoute,
  component : () => Contact,
})

const routeTree = rootRoute.addChildren([welcomeRoute, homeRoute, contactRoute])

export const router = createRouter({routeTree})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}