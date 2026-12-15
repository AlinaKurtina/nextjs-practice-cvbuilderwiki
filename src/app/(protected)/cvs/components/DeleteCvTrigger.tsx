import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { CvData } from "@/types";
import MyDialog, {
  type DialogProps,
} from "../../../../components/common/Dialog/Dialog";

const DELETE_CV = gql`
mutation deleteCv($input: DeleteCvInput!) {
  deleteCv(cv: $input) {
    affected
  }
}
`;

interface Props extends Partial<CvData>, Partial<DialogProps> {}

function DeleteCvTrigger({ name, id, open, setOpen }: Props) {
  const [deleteCv, { loading, error }] = useMutation(DELETE_CV);

  function handleDelete() {
    // FIXME: try catch блоки тут бесполезны, так как кроме мутации ничего нету. Пройтись по приложению и почистить все места
    try {
      deleteCv({
        variables: {
          input: {
            cvId: id,
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <MyDialog
      action="CONFIRM"
      dialogTitle="Delete CV"
      handleSubmit={handleDelete}
      open={open}
      setOpen={setOpen}
    >
      <FlexWrapper>
        Are you sure you want to delete <strong className="ml-1">{name}</strong>
        ?
      </FlexWrapper>
    </MyDialog>
  );
}

export default DeleteCvTrigger;
