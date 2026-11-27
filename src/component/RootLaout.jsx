import { Outlet } from "react-router-dom";
import Navbar from "./NavBarPanel";
import { Provider } from "react-redux";
import store from "../store/store";

const RootLaout = () => {
  return (
    <>
      <Provider store={store}>
        <Navbar />

        <main className="p-4">
          <Outlet />
        </main>
      </Provider>
    </>
  );
};

export default RootLaout;
