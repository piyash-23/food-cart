import React from "react";
import { Outlet } from "react-router";
import Home from "../../Pages/Main/Home";

const MainLayout = () => {
  return (
    <div>
      <Outlet>
        <Home></Home>
      </Outlet>
    </div>
  );
};

export default MainLayout;
