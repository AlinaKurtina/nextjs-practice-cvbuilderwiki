import FlexWrapper from "@/components/common/FlexWrapper";
import { Toaster } from "@/components/ui/toast";
import ChangeLanguageSelection from "./components/ChangeLanguageSelection";
import ChangePasswordForm from "./components/ChangePasswordForm";
import ChangeThemeSelection from "./components/ChangeThemeSelection";

function SettingsPage() {
  return (
    <FlexWrapper className="flex-col gap-2 items-center px-25">
      <ChangeThemeSelection />
      <ChangeLanguageSelection />
      <ChangePasswordForm />
      <Toaster />
    </FlexWrapper>
  );
}

export default SettingsPage;
