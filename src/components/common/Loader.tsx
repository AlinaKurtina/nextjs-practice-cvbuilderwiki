import { Arc } from "../ui/arc";
import FlexWrapper from "./FlexWrapper";

function Loader() {
  return (
    <FlexWrapper className="absolute top-0 left-0 bg-(--main-gray-dark)/55 w-screen h-screen items-center justify-center">
      <Arc className="text-(--main-red) size-15" />
    </FlexWrapper>
  );
}

export default Loader;
