import { useMutation } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { DELETE_CV } from "@/gql/mutations/cvs/mutations";
import type { CvData } from "@/types";
import MyDialog, {
  type DialogProps,
} from "../../../../components/common/Dialog/Dialog";

interface Props extends Partial<CvData>, Partial<DialogProps> {}

function DeleteCvTrigger({ name, id, open, setOpen }: Props) {
  const [deleteCv, { loading, error }] = useMutation(DELETE_CV);

  function handleDelete() {
    deleteCv({
      variables: {
        input: {
          cvId: id,
        },
      },
    });
  }

  return (
    <MyDialog
      action="CONFIRM"
      dialogTitle="Delete CV"
      handleSubmit={handleDelete}
      open={open}
      setOpen={setOpen}
      error={error?.message}
      isLoading={loading}
    >
      <FlexWrapper>
        Are you sure you want to delete <strong className="ml-1">{name}</strong>
        ?
      </FlexWrapper>
    </MyDialog>
  );
}

export default DeleteCvTrigger;
