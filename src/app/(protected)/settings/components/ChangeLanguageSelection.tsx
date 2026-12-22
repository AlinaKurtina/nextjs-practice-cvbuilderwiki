"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/common/Loader";
import MySelection from "@/components/common/Selection";
import { toast } from "@/components/ui/toast";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";

const AVAILABLE_LANGUAGES = [
  "English",
  "French",
  "German",
  "Italian",
  "Polish",
  "Portuguese",
  "Russian",
  "Spanish",
  "Ukrainian",
];

function ChangeLanguageSelection() {
  const { setNewItem, getNewItem } = useLocalStorage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loader />;
  }

  const currentUserLanguage = String(getNewItem("language")) ?? "Language";

  function handleLanguageChange(value: string) {
    setNewItem("language", value);

    toast.add({
      type: "info",
      title: `Your chosen language is ${value}. We will notify you, when this feature will be available.`,
    });
  }

  return (
    <MySelection
      placeholder={currentUserLanguage ?? "Language"}
      selectionItems={AVAILABLE_LANGUAGES}
      onValueChange={(value) => handleLanguageChange(value as string)}
    />
  );
}

export default ChangeLanguageSelection;
