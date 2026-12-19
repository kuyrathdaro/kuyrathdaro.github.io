// Full class names, so Tailwind can find them. The colors are set in global.css.
export const topics = {
	build: { text: 'text-build', hover: 'hover:text-build', groupHover: 'group-hover:text-build', border: 'border-build', fill: 'bg-build' },
	break: { text: 'text-break', hover: 'hover:text-break', groupHover: 'group-hover:text-break', border: 'border-break', fill: 'bg-break' },
	play: { text: 'text-play', hover: 'hover:text-play', groupHover: 'group-hover:text-play', border: 'border-play', fill: 'bg-play' },
} as const;
