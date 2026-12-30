import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { useNavVisibility } from "@context/NavVisibility";
import { NavigationBar } from "@layout/NavigationBar";
import PageLoader from "@components/PageLoader";

/** Layout component for the main application structure */
const Layout = () => {
  const { visible } = useNavVisibility();

  return (
    <>
      {visible && <NavigationBar />}
      <main id="panel-container">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
};

export default Layout;
