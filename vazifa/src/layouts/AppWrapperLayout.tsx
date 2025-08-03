import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
const AppWrapperlLayout = () => {
  return (
    <>
      <ToastContainer />
      <Outlet />
    </>
  );
};

export default AppWrapperlLayout;
