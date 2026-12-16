import FlexWrapper from "@/components/common/FlexWrapper";

interface Props {
  title: string;
  data: string | string[];
}

function CvMetadata({ title, data }: Props) {
  return (
    <FlexWrapper className="flex-col gap-2">
      <strong>{title}</strong>
      <span>{data}</span>
    </FlexWrapper>
  );
}

export default CvMetadata;
