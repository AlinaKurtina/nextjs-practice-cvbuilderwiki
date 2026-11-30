import Image from "next/image";
import logoImg from "../../../public/logo.svg";
import FlexWrapper from "./FlexWrapper";

function Logo() {
  return (
    <FlexWrapper className="gap-2 font-bold mb-8 pl-5">
      <Image src={logoImg} alt="logo" />
      <span>CV Builder</span>
    </FlexWrapper>
  );
}

export default Logo;
