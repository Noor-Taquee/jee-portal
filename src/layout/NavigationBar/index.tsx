import "./style.css";

import { useUser } from "@hooks/useUser";
import ButtonContainer from "./ButtonContainer";
import NavigationHeader from "./NavigationHeader";
import AccountButton from "./AccountButton";
import SettingsPopover from "./SettingsPopover";
import KnowMorePopover from "./SettingsPopover/KnowMorePopover";

export default function NavigationBar() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <nav id="navigation-bar">
      <NavigationHeader />
      <ButtonContainer />

      <SettingsPopover />
      <KnowMorePopover />

      <AccountButton />
    </nav>
  );
}
