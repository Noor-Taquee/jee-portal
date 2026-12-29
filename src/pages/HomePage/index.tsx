import { lazy, Suspense } from "react";
import { useUser } from "@hooks/useUser";
import PageLoader from "@components/PageLoader";

const FeaturePage = lazy(() => import("./FeaturePage"));
const Dashboard = lazy(() => import("./Dashboard"));

const HomePage = () => {
  const { user } = useUser();

  return (
    <Suspense fallback={<PageLoader />}>
      {user ? <Dashboard /> : <FeaturePage />}
    </Suspense>
  );
};

export default HomePage;
