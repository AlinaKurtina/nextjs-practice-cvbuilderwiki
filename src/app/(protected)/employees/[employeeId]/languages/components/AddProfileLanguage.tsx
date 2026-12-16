import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { ADD_PROFILE_LANGUAGE } from "@/gql/mutations/languages/mutations";
import { GET_USER_LANGUAGES } from "@/gql/queries/languages/queries";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import useLanguagesData, {
  ALL_PROFICIENCY_LEVELS,
} from "../hooks/useLanguagesData";

function AddProfileLanguage() {
  const [addProfileLanguage, { loading, error }] = useMutation(
    ADD_PROFILE_LANGUAGE,
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
  );
  const { availableLanguages, currentUserId } = useLanguagesData();

  function handleAddLanguage(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addProfileLanguage({
      variables: {
        input: {
          userId: currentUserId,
          name: formData.get("languages"),
          proficiency: formData.get("proficiency"),
        },
      },
    });
  }

  return (
    <AddDialogTrigger
      dialogTitle="Add language"
      item="Languages"
      itemValue="Proficiency"
      selectionItems={availableLanguages as string[]}
      selectionItemsValues={ALL_PROFICIENCY_LEVELS}
      handleAdd={handleAddLanguage}
      action="ADD"
      error={error?.message}
      isLoading={loading}
    />
  );
}

export default AddProfileLanguage;
