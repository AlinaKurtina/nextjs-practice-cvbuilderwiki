import { useMutation } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import { UPDATE_PROFILE_LANGUAGE } from "@/gql/mutations/languages/mutations";
import { GET_USER_LANGUAGES } from "@/gql/queries/languages/queries";
import AddDialogTrigger from "../../../../../../components/common/Dialog/AddDialogTrigger";
import type { DialogProps } from "../../../../../../components/common/Dialog/Dialog";
import useLanguagesData, {
  ALL_PROFICIENCY_LEVELS,
} from "../hooks/useLanguagesData";

interface Props extends Partial<DialogProps> {
  langName: string;
}

function UpdateProfileLanguage({ langName, open, setOpen }: Props) {
  const { currentUserId } = useLanguagesData();
  const [updateProfileLanguage, { loading, error }] = useMutation(
    UPDATE_PROFILE_LANGUAGE,
    {
      refetchQueries: [GET_USER_LANGUAGES],
    },
  );

  function handleUpdate(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateProfileLanguage({
      variables: {
        input: {
          userId: currentUserId,
          name: langName,
          proficiency: formData.get("language proficiency"),
        },
      },
    });
  }

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <AddDialogTrigger
        selectionItemsValues={ALL_PROFICIENCY_LEVELS}
        dialogTitle="Update languages"
        item={langName}
        itemValue="Language Proficiency"
        selectionItems={[]}
        action="UPDATE"
        setOpen={setOpen}
        open={open}
        isForUpdate={true}
        handleAdd={handleUpdate}
        error={error?.message}
        isLoading={loading}
      />
    </>
  );
}

export default UpdateProfileLanguage;
