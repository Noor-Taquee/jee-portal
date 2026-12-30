import "./app.css";

import { useSettings } from "@hooks/useSettings";
import { useUser } from "@hooks/useUser";
import ConditionalComponent from "@components/ConditionalComponent";
import PageLoader from "@components/PageLoader";
import AppRouter from "./Routes";

const App = () => {
  const { loadingSession } = useUser();
  const appSettings = useSettings();

  return (
    <div
      id="app"
      className={appSettings.simpleMode ? "original-ui" : ""}
    >
      <ConditionalComponent
        show={!loadingSession}
        fallback={<PageLoader />}
      >
        <AppRouter />
      </ConditionalComponent>
    </div>
  );
};

export default App;
