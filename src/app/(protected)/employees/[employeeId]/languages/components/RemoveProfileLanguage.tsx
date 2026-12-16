import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { DELETE_PROFILE_LANGUAGE } from "@/gql/mutations/languages/mutations";
import { GET_USER_LANGUAGES } from "@/gql/queries/languages/queries";
import { getCurrentUserId } from "@/lib/utils";
import RemoveButton from "../../../../../../components/common/Dialog/RemoveButton";
import useLanguagesStore from "../stores";

function RemoveProfileLanguage() {
  const { currentUserId } = getCurrentUserId();
  const [deleteProfileLanguage, { loading, error }] = useMutation(
    DELETE_PROFILE_LANGUAGE,
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
  );
  const { areSelectable, selectedItems, setSelectable, clearSelection } =
    useLanguagesStore();

  const languagesCount = selectedItems.length;

  function handleRemove(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    deleteProfileLanguage({
      variables: {
        input: {
          userId: currentUserId,
          name: selectedItems,
        },
      },
    });
    clearSelection();
  }

  return (
    <RemoveButton
      handleSubmit={handleRemove}
      item="Languages"
      areSelectable={areSelectable}
      setSelectable={setSelectable}
      isDisabled={languagesCount === 0}
      count={languagesCount}
      error={error?.message}
      isLoading={loading}
    />
  );
}

export default RemoveProfileLanguage;
