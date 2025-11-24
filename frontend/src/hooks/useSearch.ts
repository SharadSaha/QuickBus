import { useSearchContext } from '../context/SearchContext';

export const useSearch = () => {
  const { params, setParams } = useSearchContext();
  return { params, setParams };
};
