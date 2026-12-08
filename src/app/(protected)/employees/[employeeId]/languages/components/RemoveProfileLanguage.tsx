import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { getCurrentUserId } from "@/lib/utils";
import RemoveButton from "../../components/Dialog/RemoveButton";
import useLanguagesStore from "../stores";

const DELETE_PROFILE_LANGUAGE = gql`
mutation deleteProfileLanguage($input: DeleteProfileLanguageInput!) {
  deleteProfileLanguage(language: $input) {
    id
  }
}
`;

function RemoveProfileLanguage() {
  const { currentUserId } = getCurrentUserId();
  const [deleteProfileLanguage, { loading, error }] = useMutation(
    DELETE_PROFILE_LANGUAGE,
  );
  const { areSelectable, selectedItems, setSelectable, clearSelection } =
    useLanguagesStore();

  const languagesCount = selectedItems.length;

  function handleRemove(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      deleteProfileLanguage({
        variables: {
          input: {
            userId: currentUserId,
            name: selectedItems,
          },
        },
      });
      clearSelection();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <RemoveButton
      handleSubmit={handleRemove}
      item="Languages"
      areSelectable={areSelectable}
      setSelectable={setSelectable}
      isDisabled={languagesCount === 0}
      count={languagesCount}
    />
  );
}

export default RemoveProfileLanguage;
