import React from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/Main/MainLayout";
import Home from "../Pages/Main/Home";

const Router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);

export default Router;
