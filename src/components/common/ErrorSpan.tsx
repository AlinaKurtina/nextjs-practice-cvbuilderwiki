interface Props {
  errorMessage: string;
}

function ErrorSpan({ errorMessage }: Props) {
  return <span className="text-(--main-red) text-xs">{errorMessage}</span>;
}

export default ErrorSpan;
