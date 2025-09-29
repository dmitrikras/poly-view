import camelcaseKeys from 'camelcase-keys';

type FetchJsonOptions = {
	camelCase?: boolean;
	signal?: AbortSignal;
};

type CamelcaseInput = Parameters<typeof camelcaseKeys>[0];

const isCamelcaseInput = (value: unknown): value is CamelcaseInput =>
	typeof value === 'object' && value !== null;

export const fetchJson = async <T>(
	url: string,
	errorMessage: string,
	{ camelCase = false, signal }: FetchJsonOptions = {}
): Promise<T> => {
	const response = await fetch(url, { signal });

	if (!response.ok) {
		throw new Error(errorMessage);
	}

	const json: unknown = await response.json();
	const data = camelCase && isCamelcaseInput(json) ? camelcaseKeys(json, { deep: true }) : json;

	return data as T;
};
