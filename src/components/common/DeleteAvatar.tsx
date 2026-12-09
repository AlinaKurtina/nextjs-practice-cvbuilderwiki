import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { X } from "lucide-react";
import { PROFILE_QUERY } from "@/app/(protected)/employees/[employeeId]/profile/page";

const DELETE_USER_AVATAR = gql`
mutation deleteAvatar($input: DeleteAvatarInput!) {
  deleteAvatar(avatar: $input)
}
`;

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
