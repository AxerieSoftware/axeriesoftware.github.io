import type { ImageMetadata } from 'astro';
import type { SvgComponent } from 'astro/types';
import DotnetConfigLogo from '../assets/logos/dotnet-config-wizard.svg';
import PiknoteLogo from '../assets/logos/piknote.svg';
import WingspanLogo from '../assets/logos/wingspan.svg';
import dotnetConfigDark from '../assets/screenshots/dotnetconfig-dark.png';
import dotnetConfigLight from '../assets/screenshots/dotnetconfig-light.png';
import piknoteDark from '../assets/screenshots/piknote-dark.jpg';
import piknoteLight from '../assets/screenshots/piknote-light.jpg';
import wingspanDark from '../assets/screenshots/projected-balances-dark.png';
import wingspanLight from '../assets/screenshots/projected-balances-light.png';

/** One tool on the homepage. Adding a tool means adding an entry here. */
export type Tool = {
	/** Unique slug, used for anchors. */
	id: string;
	name: string;
	/** Its own logo. A wordmark stands in for the name; an icon sits beside it. */
	logo: { image: SvgComponent; height: string; isWordmark: boolean };
	/** What kind of tool it is and where it runs. */
	kind: string;
	description: string;
	url: string;
	action: string;
	screenshot: { light: ImageMetadata; dark: ImageMetadata; alt: string };
};

export const TOOLS: readonly Tool[] = [
	{
		id: 'piknote',
		name: 'piknote',
		logo: { image: PiknoteLogo, height: '4.5rem', isWordmark: true },
		kind: 'iPhone app for family and friends',
		description:
			'A private place to share photos and videos with only the people you choose. Pick who sees each post, make an album for a trip or a new baby, and chat about it all. There are no ads and no public feed.',
		url: 'https://getpiknote.com',
		action: 'Get piknote',
		screenshot: { light: piknoteLight, dark: piknoteDark, alt: 'Three piknote screens: a story from Grandma, the family feed and a Fourth of July album.' }
	},
	{
		id: 'wingspan',
		name: 'Wingspan',
		logo: { image: WingspanLogo, height: '3.5rem', isWordmark: true },
		kind: 'Browser extension for Monarch Money',
		description: 'Adds what Monarch Money doesn’t do yet, inside Monarch. See when every bill is due, which card payments checking can cover, and how much is safe to spend today.',
		url: 'https://wingspan.axerie.com',
		action: 'Get Wingspan',
		screenshot: { light: wingspanLight, dark: wingspanDark, alt: 'Projected balances on Monarch’s Cash Flow page, with checking day by day, free cash and what the cards owe.' }
	},
	{
		id: 'dotnet-config-wizard',
		name: '.NET Config Wizard',
		logo: { image: DotnetConfigLogo, height: '2.5rem', isWordmark: false },
		kind: 'Web app for .NET 10 and later',
		description:
			'Picks the analyzers, code style and build settings for a .NET repo, then writes the .editorconfig, props and global.json for you. Start from a preset and change what you want. It runs in your browser, so nothing is uploaded.',
		url: 'https://dotnetconfig.axerie.com',
		action: 'Open the wizard',
		screenshot: { light: dotnetConfigLight, dark: dotnetConfigDark, alt: 'The wizard’s Analyzers step, with the generated .editorconfig beside it.' }
	}
];
