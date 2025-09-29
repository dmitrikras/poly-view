export const TERMS_EFFECTIVE_DATE = '2025-09-01';

type TermsSection = {
	id: string;
	title: string;
	paragraphs: Array<string>;
};

export const TERMS_SECTIONS: Array<TermsSection> = [
	{
		id: 'about',
		title: 'About PolyView',
		paragraphs: [
			'PolyView is an independent, free analytics tool for Polymarket traders. It shows public trading data such as profiles, profit and loss, positions, win rates and leaderboards.',
			'PolyView is not affiliated with, endorsed by or operated by Polymarket. "Polymarket" and related names and logos belong to their respective owners and are used here only to describe the data shown.'
		]
	},
	{
		id: 'acceptance',
		title: 'Accepting these terms',
		paragraphs: [
			'By using PolyView you agree to these terms. If you do not agree, do not use the site.'
		]
	},
	{
		id: 'not-advice',
		title: 'Not financial advice',
		paragraphs: [
			'Everything on PolyView is for information only. Nothing on the site is financial, investment, legal or tax advice, or a recommendation to buy, sell or hold any position.',
			"A trader's past results, including their profit and loss, rank or win rate, do not predict future results. Make your own decisions and only risk money you can afford to lose."
		]
	},
	{
		id: 'data',
		title: 'Where the data comes from',
		paragraphs: [
			"PolyView reads public data from Polymarket's APIs and from DefiLlama. We do not control these sources, and their data can be delayed, incomplete or wrong.",
			'Some figures are calculated by PolyView, not reported by Polymarket. For example, the win rate counts resolved positions that gained or lost at least $1, and for very active wallets it uses only their most recent positions. Treat these figures as estimates.'
		]
	},
	{
		id: 'wallets',
		title: 'Wallets and funds',
		paragraphs: [
			'PolyView never asks you to connect a wallet, never holds funds and cannot place trades. Every wallet address shown on the site is already public on the blockchain.',
			'You can look up any public wallet, but do not use PolyView to harass, track or expose a person.'
		]
	},
	{
		id: 'your-responsibility',
		title: 'Your responsibility',
		paragraphs: [
			'Prediction markets are restricted or illegal in some countries. You are responsible for following the laws that apply to you, including any rules about using Polymarket.'
		]
	},
	{
		id: 'acceptable-use',
		title: 'Acceptable use',
		paragraphs: [
			'Do not use PolyView in a way that breaks the law, overloads the site or its data sources, tries to get around its limits, or interferes with other people using it. Automated scraping that puts heavy load on the site is not allowed.'
		]
	},
	{
		id: 'third-parties',
		title: 'Links to other sites',
		paragraphs: [
			'PolyView links to Polymarket, X and other sites. We are not responsible for their content or their terms.',
			'Some links to Polymarket are referral links. If you sign up through one, PolyView may earn a referral reward. This costs you nothing.'
		]
	},
	{
		id: 'privacy',
		title: 'Privacy',
		paragraphs: [
			"PolyView has no accounts. Your theme, language and the last wallet you looked up are saved in your browser's local storage, and you can clear them at any time in your browser settings.",
			'To find and fix bugs, PolyView uses Sentry for error monitoring and session replay. This can record how you use the site, such as pages visited and clicks, along with technical details like your browser type.'
		]
	},
	{
		id: 'open-source',
		title: 'Open source',
		paragraphs: [
			"PolyView's source code is available under the MIT License. That license covers the code; these terms cover your use of the website."
		]
	},
	{
		id: 'warranty',
		title: 'No warranty',
		paragraphs: [
			'PolyView is provided "as is" and "as available", without warranties of any kind. We do not promise that the site will be available, error-free or accurate.',
			'To the fullest extent the law allows, PolyView and its developer are not liable for any loss or damage that comes from using the site or relying on its data, including trading losses.'
		]
	},
	{
		id: 'changes',
		title: 'Changes to these terms',
		paragraphs: [
			'We may update these terms. The date at the top of this page shows when they last changed. Using PolyView after a change means you accept the updated terms.'
		]
	}
];
