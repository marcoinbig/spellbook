import type { CardDocument } from '#lib/search/types.ts';

type PrintingText = Pick<CardDocument, 'lang' | 'name' | 'type_line' | 'oracle_text'> &
	Partial<Pick<CardDocument, 'printed_name' | 'printed_type_line' | 'printed_text'>>;

export function printingForLanguage<T extends Pick<CardDocument, 'lang'>>(
	printings: readonly T[],
	activePrinting: T,
	lang: string
): T {
	return activePrinting.lang === lang
		? activePrinting
		: (printings.find((printing) => printing.lang === lang) ?? activePrinting);
}

export function printingText(printing: PrintingText) {
	const localized = printing.lang !== 'en';
	return {
		name: localized ? printing.printed_name || printing.name : printing.name,
		typeLine: localized ? printing.printed_type_line || printing.type_line : printing.type_line,
		rulesText: localized ? printing.printed_text || printing.oracle_text : printing.oracle_text
	};
}
