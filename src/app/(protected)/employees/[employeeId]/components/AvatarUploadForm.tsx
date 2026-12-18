import { useMutation } from "@apollo/client/react";
import { Form } from "@base-ui/react";
import { Upload } from "lucide-react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { UPLOAD_AVATAR } from "@/gql/mutations/profile/mutations";
import { PROFILE_QUERY } from "@/gql/queries/employees/queries";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import { fileToBase64 } from "@/lib/utils";
import type { UserData } from "@/types";

const MAX_SIZE = 5 * 1024 * 1024;

function AvatarUploadForm() {
  const { getNewItem } = useLocalStorage();
  const userId = getNewItem<UserData>("userData")?.id;
  const [updateAvatar, { loading, error }] = useMutation(UPLOAD_AVATAR, {
    refetchQueries: [{ query: PROFILE_QUERY, variables: { input: userId } }],
  });
  let fileSizeError = "";

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE) {
      fileSizeError = "File too big.";
      return;
    }

    const base64Link = await fileToBase64(file);

    await updateAvatar({
      variables: {
        input: {
          userId: userId,
          base64: base64Link,
          size: file.size,
          type: file.type,
        },
      },
    });

    toast.add({
      title: "Success",
      description: "Avatar was updated.",
    });
  }

  return (
    <FlexWrapper className="items-center">
      {loading && <Loader />}
      <Form>
        <span className="flex gap-2 text-md relative">
          <Upload />
          Upload avatar image
          <Input
            type="file"
            accept="image/png,image/jpeg,image/gif"
            className="opacity-0 absolute cursor-pointer"
            disabled={loading}
            onChange={handleUpload}
          />
          {error && <ErrorSpan errorMessage={error.message} />}
          {fileSizeError && <ErrorSpan errorMessage={fileSizeError} />}
        </span>
        <span className="text-xs text-(--main-gray-dark)">
          png, jpg or gif no more than 5MB
        </span>
      </Form>
    </FlexWrapper>
  );
}

export default AvatarUploadForm;
