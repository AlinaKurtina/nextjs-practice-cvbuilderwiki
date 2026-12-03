import { Form } from "@base-ui/react";
import { Upload } from "lucide-react";
import FlexWrapper from "@/components/common/FlexWrapper";

function AvatarUploadForm() {
  return (
    <FlexWrapper className="items-center">
      <Form>
        <span className="flex gap-2 text-md cursor-pointer"><Upload />Upload avatar image</span>
        <span className="text-xs text-(--main-gray-dark)">png, jpg or gif no more than 5MB</span>
      </Form>
    </FlexWrapper>
  );
}

export default AvatarUploadForm;
