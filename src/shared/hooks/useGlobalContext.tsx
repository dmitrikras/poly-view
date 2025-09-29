import { useContext } from 'react';
import { GlobalContext } from '@/context/global-context';

export const useGlobalContext = () => {
	const context = useContext(GlobalContext);

	if (context === null) {
		throw new Error();
	}

	return context;
};
