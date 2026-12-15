import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import Loader from "@/components/common/Loader";
import { getCurrentUserId } from "@/lib/utils";
import RemoveButton from "../../../../../../components/common/Dialog/RemoveButton";
import { GET_USER_LANGUAGES } from "../page";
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
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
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

  if (loading) return <Loader />;

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <RemoveButton
        handleSubmit={handleRemove}
        item="Languages"
        areSelectable={areSelectable}
        setSelectable={setSelectable}
        isDisabled={languagesCount === 0}
        count={languagesCount}
      />
    </>
  );
}

export default RemoveProfileLanguage;
