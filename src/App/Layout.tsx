import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import PageLoader from "@components/PageLoader";

/** Layout component for the main application structure */
export default function Layout() {
  return (
    <main id="panel-container">
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </main>
  );
}
