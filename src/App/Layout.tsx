import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import PageLoader from "@components/PageLoader";
import NavigationBar from "@layout/NavigationBar";
import { useNavVisibility } from "@context/NavVisibility";

/** Layout component for the main application structure */
const Layout = () => {
  const { visible } = useNavVisibility();
  console.log(visible);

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
