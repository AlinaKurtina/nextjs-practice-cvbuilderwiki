import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { extractByKey } from "@/lib/utils";

const POSITIONS: TypedDocumentNode = gql`
query positions($input: SearchPaginationInput) {
  positions(params: $input) {
    items {
      id
      name
    }
  }
}
`;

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
