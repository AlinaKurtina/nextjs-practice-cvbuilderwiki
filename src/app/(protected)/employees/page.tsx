import FlexWrapper from "@/components/common/FlexWrapper";
import EmployeeTable from "./components/EmployeeTable";
import SearchBar from "./components/Search";

function EmployeesPage() {
  return (
    <FlexWrapper className="w-full flex-col gap-5">
      <SearchBar placeholder="Search" />
      <EmployeeTable />
    </FlexWrapper>
  );
}

export default EmployeesPage;