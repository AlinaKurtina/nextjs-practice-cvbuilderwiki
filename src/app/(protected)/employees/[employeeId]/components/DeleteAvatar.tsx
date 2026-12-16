import { useMutation } from "@apollo/client/react";
import { X } from "lucide-react";
import { DELETE_USER_AVATAR } from "@/gql/mutations/profile/mutations";
import { PROFILE_QUERY } from "@/gql/queries/employees/queries";

interface Props {
  userId: string | undefined;
}

function DeleteAvatar({ userId }: Props) {
  const [deleteAvatar] = useMutation(DELETE_USER_AVATAR, {
    refetchQueries: [PROFILE_QUERY],
  });
  function handleDelete() {
    if (!userId) return;
    try {
      deleteAvatar({
        variables: {
          input: {
            userId: userId,
          },
        },
      });
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <X
      className="text-white bg-(--main-red) rounded-full absolute right-55 top-2 p-0.5"
      onClick={handleDelete}
    />
  );
}

export default DeleteAvatar;
