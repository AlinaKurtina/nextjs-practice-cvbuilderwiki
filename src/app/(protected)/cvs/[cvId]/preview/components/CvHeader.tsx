interface Props {
  title: string;
}

function CvHeader({ title }: Props) {
  return <h3 className="text-2xl">{title}</h3>;
}

export default CvHeader;
