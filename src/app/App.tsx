import React from "react";
import { RouterProvider, createBrowserRouter } from 'react-router';
import { Toaster } from 'sonner';
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { Booking } from "./pages/Booking";
import { Auth } from "./pages/Auth";
import { Checkout } from "./pages/Checkout";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "menu", Component: Menu },
      { path: "booking", Component: Booking },
      { path: "auth", Component: Auth },
      { path: "checkout", Component: Checkout },
    ],
  },
]);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" expand={true} richColors />
    </>
  );
}
