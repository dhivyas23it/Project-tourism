import ExploreNavbar from "../components/ExploreNavbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <ExploreNavbar />
      <Outlet />
    </>
  );
}

export default MainLayout;
