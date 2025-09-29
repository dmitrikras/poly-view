import { createContext } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '@siberiacancode/reactuse';

type GlobalContextValue = {
	theme: unknown;
	setTheme: (theme: string) => void;
};

export const GlobalContext = createContext<GlobalContextValue | null>(null);

export const GlobalContextProvider = ({ children }: { children: ReactNode }) => {
	const { value: theme, set: setTheme } = useLocalStorage('theme');

	return <GlobalContext value={{ theme, setTheme }}>{children}</GlobalContext>;
};
