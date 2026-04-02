import { Outlet, ScrollRestoration } from "react-router-dom";
import NavBar from "../components/frontpagecomponents/NavBar";
import MenuModal from "../components/frontpagecomponents/MenuModal";
import { useSelector } from "react-redux";
function RootLayer() {
  const menuModalIsOpen = useSelector((state) => state.isOpen);

  return (
    <>
      <NavBar />
      {menuModalIsOpen && <MenuModal />}
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

export default RootLayer;
