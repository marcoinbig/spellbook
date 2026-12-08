import { describe, expect, it } from 'vitest';
import { printingForLanguage, printingText } from '../../src/lib/cards/printing-language.ts';

describe('printing language selection', () => {
	const english = {
		id: 'english',
		lang: 'en',
		name: 'Llanowar Elves',
		type_line: 'Creature — Elf Druid',
		oracle_text: '{T}: Add {G}.'
	};
	const italian = {
		id: 'italian',
		lang: 'it',
		name: 'Llanowar Elves',
		printed_name: 'Elfi di Llanowar',
		type_line: 'Creature — Elf Druid',
		printed_type_line: 'Creatura — Druido Elfo',
		oracle_text: '{T}: Add {G}.',
		printed_text: '{T}: Aggiungi {G}.'
	};

	it('selects a printing in the chosen language and keeps the current one when it matches', () => {
		expect(printingForLanguage([english, italian], english, 'it')).toBe(italian);
		expect(printingForLanguage([english, italian], italian, 'it')).toBe(italian);
	});

	it('uses localized name, type line, and rules text when available', () => {
		expect(printingText(italian)).toEqual({
			name: 'Elfi di Llanowar',
			typeLine: 'Creatura — Druido Elfo',
			rulesText: '{T}: Aggiungi {G}.'
		});
	});

	it('falls back to canonical text for English and missing translations', () => {
		expect(printingText(english)).toEqual({
			name: 'Llanowar Elves',
			typeLine: 'Creature — Elf Druid',
			rulesText: '{T}: Add {G}.'
		});
		expect(printingText({ ...italian, printed_text: '' }).rulesText).toBe(italian.oracle_text);
	});
});
