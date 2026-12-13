interface Props {
  responsibility: string;
}

function ResponsibilitySpan({ responsibility }: Props) {
  return <span className="bg-(--main-gray) rounded-full w-fit px-1.5">{responsibility}</span>;
}

export default ResponsibilitySpan;
