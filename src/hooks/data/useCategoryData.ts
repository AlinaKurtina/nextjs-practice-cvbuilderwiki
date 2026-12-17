import { useQuery } from "@apollo/client/react";
import { GET_CATEGORIES } from "@/gql/queries/categories/queries";

function useCategoryData() {
  const { data, loading } = useQuery(GET_CATEGORIES);
  const categoriesById = data?.skillCategories?.reduce(
    (obj: Record<string, string>, cat: Record<string, string>) => {
      obj[cat.id] = cat.name;
      return obj;
    },
    {},
  );

  return { categoriesById, loading };
}

export default useCategoryData;
