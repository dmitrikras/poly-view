import { useQuery, keepPreviousData } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import { useDebounceValue } from '@siberiacancode/reactuse';
import { isAddress } from 'viem';
import { fetchPublicSearch } from '@/services/api/search.api';
import type { ProfileSearch } from '@/types/api.types';

const MIN_QUERY_LENGTH = 2;
const SEARCH_DEBOUNCE_MS = 300;

export const useSearch = (value: string) => {
	const debouncedValue = useDebounceValue(value.trim(), SEARCH_DEBOUNCE_MS);

	const isProfileNameQuery = debouncedValue.length >= MIN_QUERY_LENGTH && !isAddress(debouncedValue);

	const { data, isFetching }: UseQueryResult<ProfileSearch> = useQuery({
		queryKey: ['public-search', debouncedValue],
		queryFn: ({ signal }) => fetchPublicSearch(debouncedValue, signal),
		enabled: isProfileNameQuery,
		placeholderData: keepPreviousData,
		staleTime: 60_000
	});

	return {
		profiles: isProfileNameQuery ? (data?.profiles ?? []) : [],
		isSearching: isProfileNameQuery && isFetching
	};
};
