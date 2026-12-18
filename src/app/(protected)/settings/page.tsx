import FlexWrapper from "@/components/common/FlexWrapper";
import MySelection from "@/components/common/Selection";
import ChangePasswordForm from "./components/ChangePasswordForm";
import ChangeThemeSelection from "./components/ChangeThemeSelection";

function SettingsPage() {
  return (
    <FlexWrapper className="flex-col gap-2 items-center px-25">
      <ChangeThemeSelection />
      <MySelection placeholder="Language" selectionItems={[]} />
      <ChangePasswordForm />
    </FlexWrapper>
  );
}

export default SettingsPage;
