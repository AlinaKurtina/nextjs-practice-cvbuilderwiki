interface Props {
  title: string;
}

function CvSubheader({ title }: Props) {
  return <span>{title.toUpperCase()}</span>;
}

export default CvSubheader;
