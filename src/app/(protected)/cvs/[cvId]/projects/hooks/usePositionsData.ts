import { useQuery } from "@apollo/client/react";
import { POSITIONS } from "@/gql/queries/positions/queries";
import { extractByKey } from "@/lib/utils";

function usePositionsData() {
  const {
    data: positionsData,
    loading: positionsLoading,
    error: positionsError,
  } = useQuery(POSITIONS);
  const positions = extractByKey(positionsData?.positions?.items, "name");

  return { positions, positionsLoading, positionsError };
}

export default usePositionsData;