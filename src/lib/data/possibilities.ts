export const activityIds = ['reframe', 'combine', 'grow'] as const;
export const sceneIds = ['gathering', 'afternoon'] as const;
export const assumptionIds = ['time', 'participation', 'outcome'] as const;
export const settingIds = ['learning', 'square', 'routine'] as const;
export const patternIds = ['garden', 'ensemble', 'repair'] as const;
export const fieldIds = ['seed', 'assumption', 'variation', 'care', 'experiment'] as const;
export type ActivityId = (typeof activityIds)[number];
export type SceneId = (typeof sceneIds)[number];
export type AssumptionId = (typeof assumptionIds)[number];
export type SettingId = (typeof settingIds)[number];
export type PatternId = (typeof patternIds)[number];
export type FieldId = (typeof fieldIds)[number];
export type Draft = Record<FieldId, string>;
export type Inspiration =
	| { kind: 'reframe'; scene: SceneId; assumption: AssumptionId }
	| { kind: 'combine'; setting: SettingId; pattern: PatternId };
export type Spark = { title: string; idea: string; question: string };
type Assumption = Spark & { premise: string; alternative: string };
type Scene = { title: string; context: string; assumptions: Record<AssumptionId, Assumption> };
type Setting = { title: string; context: string };
type Pattern = { title: string; principle: string };
type Field = { title: string; prompt: string; placeholder: string };
type Copy = {
	name: string;
	intro: string;
	gardenIntro: string;
	enter: string;
	rhythm: string;
	all: string;
	garden: string;
	living: string;
	activityLabel: string;
	activities: Record<ActivityId, { title: string; intro: string }>;
	sceneLabel: string;
	premiseLabel: string;
	premise: string;
	alternative: string;
	settingLabel: string;
	patternLabel: string;
	exampleLabel: string;
	carry: string;
	scenes: Record<SceneId, Scene>;
	settings: Record<SettingId, Setting>;
	patterns: Record<PatternId, Pattern>;
	combinations: Record<SettingId, Record<PatternId, Spark>>;
	fields: Record<FieldId, Field>;
	inspiration: string;
	removeInspiration: string;
	privacy: string;
	download: string;
	related: string;
	maps: string;
	parts: string;
};

export const possibilitiesText = {
	en: {
		name: 'Possibilities',
		intro:
			'What might be otherwise? Loosen an assumption, bring unfamiliar ideas together, or give a possibility of your own a little room to grow.',
		gardenIntro:
			'Explore what might be. Play with assumptions, combine ideas and cultivate possibilities of your own.',
		enter: 'Explore Possibilities',
		rhythm:
			'An idea need not be realistic yet to be worth imagining. Imagining it does not make it feasible, desirable or true.',
		all: 'All environments',
		garden: 'Back to Inquiry Garden',
		living: 'Living Questions',
		activityLabel: 'Ways to explore',
		activities: {
			reframe: {
				title: 'Loosen an assumption',
				intro:
					'A familiar arrangement often contains both real constraints and habits we take for granted. Choose one premise to vary while keeping the rest of the situation in view.'
			},
			combine: {
				title: 'Combine ideas',
				intro:
					'Borrow a pattern from one world and try it in another. These combinations are sparks for your imagination, not recommendations.'
			},
			grow: {
				title: 'Grow your own possibility',
				intro:
					'Start with something ordinary, a question, a fictional world or a change you would like to imagine. Use any of these prompts; you can leave the others empty.'
			}
		},
		sceneLabel: 'Choose a situation',
		premiseLabel: 'Which assumption could we loosen?',
		premise: 'Familiar assumption',
		alternative: 'What if instead…',
		settingLabel: 'A setting',
		patternLabel: 'A pattern to borrow',
		exampleLabel: 'One possible direction',
		carry: 'Carry this idea into your own exploration',
		scenes: {
			gathering: {
				title: 'A gathering',
				context:
					'A small group wants to spend time together in a welcoming way. How might we arrange the gathering without assuming everyone needs the same thing?',
				assumptions: {
					time: {
						premise: 'Everyone arrives and leaves together.',
						alternative: 'People come and go at different times.',
						title: 'A gathering with several rhythms',
						idea: 'Imagine an open afternoon with a shared table, a quiet corner and a few activities that people can join or leave. There could still be a brief shared moment for those who want it.',
						question:
							'What would help people arriving late feel included, and what would make hosting manageable?'
					},
					participation: {
						premise: 'Taking part means talking.',
						alternative: 'There are several ways to participate.',
						title: 'A gathering with more than one voice',
						idea: 'People could contribute through drawing, listening, writing, making something or talking. Quiet participation would be welcome, rather than treated as absence.',
						question:
							'How could quiet participation be recognized without making anyone perform or explain themselves?'
					},
					outcome: {
						premise: 'The gathering needs a shared activity.',
						alternative: 'Being together need not mean doing the same thing.',
						title: 'Together without a common task',
						idea: 'Imagine a shared place where one person reads, another cooks and others play or talk. The connection comes partly from sharing a space, not from completing a common task.',
						question:
							'When would a shared activity still be important, and how could someone who wants more connection find it?'
					}
				}
			},
			afternoon: {
				title: 'An unplanned afternoon',
				context:
					'Imagine having an afternoon without urgent obligations. How could you spend it, without assuming that it has to feel a particular way?',
				assumptions: {
					time: {
						premise: 'It needs a plan before it begins.',
						alternative: 'A little structure can emerge as you go.',
						title: 'An afternoon that unfolds',
						idea: 'Choose a gentle starting point, such as a walk or opening a sketchbook, and allow the next step to depend on what you encounter. A return time can still give the afternoon a boundary.',
						question:
							'Which kinds of structure would make this more comfortable or possible, rather than less free?'
					},
					participation: {
						premise: 'It is either time alone or time with others.',
						alternative: 'Solitude and connection can overlap.',
						title: 'Being alone together',
						idea: 'Imagine doing something independently in a shared space, such as drawing beside someone who is reading. Conversation can be available without becoming obligatory.',
						question:
							'What makes shared solitude different from unwanted isolation or social pressure?'
					},
					outcome: {
						premise: 'It should produce something worthwhile.',
						alternative: 'It can be worthwhile without producing anything.',
						title: 'Time without a product',
						idea: 'Listen to music, notice the changing light, or play with an unfinished idea without trying to complete it. You could also make something if the wish arises.',
						question:
							'How does the expectation of an outcome change the experience? When is an outcome genuinely useful?'
					}
				}
			}
		},
		settings: {
			learning: {
				title: 'A place to learn',
				context: 'A place where people encounter new knowledge and skills.'
			},
			square: {
				title: 'A public square',
				context: 'A shared place where different people pass through or spend time.'
			},
			routine: {
				title: 'An everyday routine',
				context: 'A recurring part of daily life, such as a morning or an evening.'
			}
		},
		patterns: {
			garden: {
				title: 'A garden',
				principle: 'Different rhythms, changing seasons and conditions for growth.'
			},
			ensemble: {
				title: 'A musical ensemble',
				principle: 'Different contributions, shared signals and room to listen.'
			},
			repair: {
				title: 'A repair workshop',
				principle: 'Observe what works, mend what does not and reuse what remains useful.'
			}
		},
		combinations: {
			learning: {
				garden: {
					title: 'A school of seasons',
					idea: 'Imagine projects that have different rhythms: short experiments, long-growing inquiries and periods for revisiting earlier ideas. A shared core could coexist with space to cultivate individual interests.',
					question: 'How could learners who need more structure, time or support be included?'
				},
				ensemble: {
					title: 'Learning as an ensemble',
					idea: 'A group explores one question through complementary roles: someone investigates evidence, another explains, another tests, another notices gaps. Roles can change so everyone has opportunities to learn.',
					question:
						'How could cooperation enrich individual understanding without hiding differences in knowledge?'
				},
				repair: {
					title: 'A workshop for ideas',
					idea: 'Bring an incomplete explanation, a failed experiment or a half-built model. Together, examine what remains useful, identify what needs repair and make a revised version.',
					question:
						'What would make revising an idea feel safe, while still allowing rigorous criticism?'
				}
			},
			square: {
				garden: {
					title: 'A square with seasons',
					idea: 'Imagine movable shade, seating and small community activities that change with the weather and seasons. Keep some paths and meeting places predictable and accessible.',
					question:
						'Who might benefit from change, who needs continuity, and who would maintain the space?'
				},
				ensemble: {
					title: 'A square with many rhythms',
					idea: 'Use zones and shared signals to make room for lively events, ordinary passage and quiet pauses. A schedule or physical separation could allow some uses to coexist.',
					question:
						'When would these uses still conflict, and how might people negotiate that fairly?'
				},
				repair: {
					title: 'A square that can be mended',
					idea: 'Imagine modular benches, a community repair table and a simple way to report broken features. Small changes could be tested before committing to expensive permanent ones.',
					question:
						'What needs professional maintenance or safety checks rather than informal repair?'
				}
			},
			routine: {
				garden: {
					title: 'A routine with seasons',
					idea: 'Imagine a few dependable anchors with flexible activities around them, adapting to changes in energy, weather and circumstances instead of requiring identical days.',
					question:
						'Which anchors are valuable, and which variations would actually be available to you?'
				},
				ensemble: {
					title: 'A day with several voices',
					idea: 'Imagine alternating moments of focused activity, listening, rest and connection, like different parts of a piece of music. Some can overlap; others need room of their own.',
					question:
						'Which rhythms are yours to choose, and which depend on other people or obligations?'
				},
				repair: {
					title: 'A routine you can mend',
					idea: 'Instead of replacing an entire routine when it stops working, notice one friction point, preserve the helpful parts and try a small, reversible adjustment.',
					question:
						'How would you recognize whether the adjustment helps, and when would a larger change be needed?'
				}
			}
		},
		fields: {
			seed: {
				title: 'A seed',
				prompt: 'What situation, idea or question would you like to explore?',
				placeholder: 'What if…'
			},
			assumption: {
				title: 'A familiar assumption',
				prompt:
					'What is being taken for granted? Is it a habit, a preference or a real constraint?',
				placeholder: 'It seems that…'
			},
			variation: {
				title: 'Another possibility',
				prompt: 'Change one premise, combine ideas or imagine an entirely different arrangement.',
				placeholder: 'It could be otherwise if…'
			},
			care: {
				title: 'What deserves care?',
				prompt:
					'What needs, consequences, uncertainties or other perspectives would you want to keep in view?',
				placeholder: 'I would want to consider…'
			},
			experiment: {
				title: 'A small exploration',
				prompt:
					'If you want to go further, what could you observe, ask, draw or safely try? An open question is also enough.',
				placeholder: 'One way to explore this would be…'
			}
		},
		inspiration: 'An idea you brought along',
		removeInspiration: 'Remove inspiration',
		privacy:
			'Your own words stay in this page’s memory. Leaving or reloading may erase them. Nothing is submitted. You can download a text copy if you wish.',
		download: 'Download your exploration',
		related: 'Other ways to explore',
		maps: 'Maps & Reality',
		parts: 'Parts & Wholes'
	},
	sv: {
		name: 'Möjligheter',
		intro:
			'Vad skulle kunna vara annorlunda? Luckra upp ett antagande, för samman oväntade idéer eller ge en egen möjlighet lite utrymme att växa.',
		gardenIntro:
			'Utforska vad som skulle kunna vara. Lek med antaganden, kombinera idéer och odla egna möjligheter.',
		enter: 'Utforska möjligheter',
		rhythm:
			'En idé behöver inte vara realistisk ännu för att vara värd att föreställa sig. Att föreställa sig den gör den inte genomförbar, önskvärd eller sann.',
		all: 'Alla miljöer',
		garden: 'Tillbaka till Utforskandets trädgård',
		living: 'Levande frågor',
		activityLabel: 'Sätt att utforska',
		activities: {
			reframe: {
				title: 'Luckra upp ett antagande',
				intro:
					'Ett välbekant upplägg rymmer ofta både verkliga begränsningar och vanor som vi tar för givna. Prova att ändra en utgångspunkt och behåll resten av situationen i blickfånget.'
			},
			combine: {
				title: 'Kombinera idéer',
				intro:
					'Låna ett mönster från en värld och prova det i en annan. Kombinationerna är gnistor för fantasin, inte rekommendationer.'
			},
			grow: {
				title: 'Odla en egen möjlighet',
				intro:
					'Börja med något vardagligt, en fråga, en påhittad värld eller en förändring du vill föreställa dig. Använd de frågor som lockar; resten kan du lämna tomma.'
			}
		},
		sceneLabel: 'Välj en situation',
		premiseLabel: 'Vilket antagande skulle vi kunna luckra upp?',
		premise: 'Välbekant antagande',
		alternative: 'Tänk om vi i stället…',
		settingLabel: 'En miljö',
		patternLabel: 'Ett mönster att låna',
		exampleLabel: 'En möjlig riktning',
		carry: 'Ta med idén till ditt eget utforskande',
		scenes: {
			gathering: {
				title: 'En sammankomst',
				context:
					'En liten grupp vill umgås på ett välkomnande sätt. Hur skulle sammankomsten kunna ordnas utan att vi utgår från att alla behöver samma sak?',
				assumptions: {
					time: {
						premise: 'Alla kommer och går samtidigt.',
						alternative: 'Människor kommer och går vid olika tider.',
						title: 'En sammankomst med flera rytmer',
						idea: 'Föreställ dig en öppen eftermiddag med ett gemensamt bord, en lugn vrå och några aktiviteter som man kan ansluta sig till eller lämna. Det kan ändå finnas en kort gemensam stund för den som vill.',
						question:
							'Vad skulle hjälpa dem som kommer senare att känna sig välkomna, och vad skulle göra värdskapet hanterbart?'
					},
					participation: {
						premise: 'Att delta innebär att prata.',
						alternative: 'Det finns flera sätt att delta.',
						title: 'En sammankomst med mer än en röst',
						idea: 'Man skulle kunna bidra genom att teckna, lyssna, skriva, skapa något eller prata. Ett tyst deltagande skulle vara välkommet, inte betraktas som frånvaro.',
						question:
							'Hur kan ett tyst deltagande uppmärksammas utan att någon behöver prestera eller förklara sig?'
					},
					outcome: {
						premise: 'Sammankomsten behöver en gemensam aktivitet.',
						alternative: 'Att vara tillsammans behöver inte innebära att göra samma sak.',
						title: 'Tillsammans utan en gemensam uppgift',
						idea: 'Föreställ dig en plats där en person läser, en annan lagar mat och andra leker eller samtalar. Gemenskapen uppstår delvis genom att dela en plats, inte genom att slutföra en gemensam uppgift.',
						question:
							'När skulle en gemensam aktivitet ändå vara viktig, och hur kan den som längtar efter mer kontakt hitta den?'
					}
				}
			},
			afternoon: {
				title: 'En oplanerad eftermiddag',
				context:
					'Föreställ dig en eftermiddag utan brådskande åtaganden. Hur skulle du kunna tillbringa den utan att utgå från att den måste kännas på ett visst sätt?',
				assumptions: {
					time: {
						premise: 'Den behöver planeras i förväg.',
						alternative: 'En viss struktur kan växa fram under tiden.',
						title: 'En eftermiddag som får veckla ut sig',
						idea: 'Välj en enkel början, som att ta en promenad eller öppna ett skissblock, och låt nästa steg bero på vad du möter. En tid för att komma hem kan fortfarande ge eftermiddagen en ram.',
						question:
							'Vilken struktur skulle göra det här mer tryggt eller möjligt, snarare än mindre fritt?'
					},
					participation: {
						premise: 'Det är antingen egentid eller tid med andra.',
						alternative: 'Avskildhet och gemenskap kan överlappa.',
						title: 'Att vara för sig själv tillsammans',
						idea: 'Föreställ dig att göra något på egen hand i ett gemensamt rum, som att teckna bredvid någon som läser. Möjligheten att samtala finns utan att bli ett krav.',
						question: 'Vad skiljer gemensam avskildhet från ofrivillig ensamhet eller social press?'
					},
					outcome: {
						premise: 'Den borde leda till något värdefullt.',
						alternative: 'Den kan ha ett värde utan att leda till något.',
						title: 'Tid utan krav på resultat',
						idea: 'Lyssna på musik, lägg märke till hur ljuset förändras eller lek med en ofärdig idé utan att försöka slutföra den. Du kan också skapa något om lusten infinner sig.',
						question:
							'Hur förändrar förväntan på ett resultat upplevelsen? När är ett resultat faktiskt värdefullt?'
					}
				}
			}
		},
		settings: {
			learning: {
				title: 'En plats för lärande',
				context: 'En plats där människor möter ny kunskap och nya färdigheter.'
			},
			square: {
				title: 'Ett torg',
				context: 'En gemensam plats där olika människor passerar eller vistas.'
			},
			routine: {
				title: 'En vardagsrutin',
				context: 'En återkommande del av vardagen, som en morgon eller en kväll.'
			}
		},
		patterns: {
			garden: {
				title: 'En trädgård',
				principle: 'Olika rytmer, skiftande årstider och förutsättningar för att växa.'
			},
			ensemble: {
				title: 'En musikensemble',
				principle: 'Olika bidrag, gemensamma signaler och utrymme att lyssna.'
			},
			repair: {
				title: 'En reparationsverkstad',
				principle:
					'Se vad som fungerar, laga det som inte gör det och återanvänd det som är till nytta.'
			}
		},
		combinations: {
			learning: {
				garden: {
					title: 'En skola med årstider',
					idea: 'Föreställ dig projekt med olika rytmer: korta experiment, frågor som får växa länge och perioder då tidigare idéer återbesöks. En gemensam grund kan samexistera med utrymme för egna intressen.',
					question: 'Hur kan elever som behöver mer struktur, tid eller stöd få plats?'
				},
				ensemble: {
					title: 'Lärande som en ensemble',
					idea: 'En grupp undersöker en fråga genom kompletterande roller: någon granskar belägg, en annan förklarar, en tredje testar och en fjärde upptäcker luckor. Roller kan växla så att alla får möjlighet att lära.',
					question:
						'Hur kan samarbete berika den egna förståelsen utan att dölja skillnader i kunskap?'
				},
				repair: {
					title: 'En verkstad för idéer',
					idea: 'Ta med en ofullständig förklaring, ett misslyckat experiment eller en halvfärdig modell. Undersök tillsammans vad som fortfarande är användbart, vad som behöver lagas och hur en ny version skulle kunna se ut.',
					question:
						'Vad skulle göra det tryggt att ompröva en idé och samtidigt ge utrymme för noggrann kritik?'
				}
			},
			square: {
				garden: {
					title: 'Ett torg med årstider',
					idea: 'Föreställ dig flyttbara solskydd, sittplatser och små gemensamma aktiviteter som förändras med väder och årstid. Vissa gångstråk och mötesplatser förblir förutsägbara och tillgängliga.',
					question:
						'Vem gynnas av förändring, vem behöver kontinuitet och vem skulle sköta platsen?'
				},
				ensemble: {
					title: 'Ett torg med många rytmer',
					idea: 'Olika ytor och gemensamma signaler kan ge plats åt livliga evenemang, vardagliga förflyttningar och lugna pauser. Tidsindelning eller rumslig avgränsning kan göra att vissa användningar får plats samtidigt.',
					question:
						'När skulle användningarna ändå krocka, och hur skulle människor kunna hantera det på ett rättvist sätt?'
				},
				repair: {
					title: 'Ett torg som går att laga',
					idea: 'Föreställ dig bänkar med utbytbara delar, ett gemensamt reparationsbord och ett enkelt sätt att rapportera fel. Små förändringar kan provas innan man binder sig vid dyra, permanenta lösningar.',
					question:
						'Vad kräver fackmässigt underhåll eller säkerhetskontroller snarare än informella reparationer?'
				}
			},
			routine: {
				garden: {
					title: 'En vardag med årstider',
					idea: 'Föreställ dig några fasta hållpunkter med flexibla aktiviteter omkring dem, anpassade till förändringar i ork, väder och omständigheter i stället för krav på likadana dagar.',
					question:
						'Vilka hållpunkter är värdefulla, och vilka variationer skulle faktiskt vara möjliga för dig?'
				},
				ensemble: {
					title: 'En dag med flera röster',
					idea: 'Föreställ dig att stunder av koncentration, lyssnande, vila och gemenskap växlar, som olika stämmor i ett musikstycke. Vissa kan överlappa; andra behöver eget utrymme.',
					question:
						'Vilka rytmer kan du själv välja, och vilka beror på andra människor eller åtaganden?'
				},
				repair: {
					title: 'En rutin som går att laga',
					idea: 'I stället för att byta ut en hel rutin när den inte längre fungerar, upptäck ett ställe där det skaver, bevara det som hjälper och prova en liten förändring som går att ta tillbaka.',
					question:
						'Hur skulle du märka om förändringen hjälper, och när skulle en större förändring behövas?'
				}
			}
		},
		fields: {
			seed: {
				title: 'Ett frö',
				prompt: 'Vilken situation, idé eller fråga vill du utforska?',
				placeholder: 'Tänk om…'
			},
			assumption: {
				title: 'Ett välbekant antagande',
				prompt: 'Vad tas för givet? Är det en vana, en önskan eller en verklig begränsning?',
				placeholder: 'Det verkar som att…'
			},
			variation: {
				title: 'En annan möjlighet',
				prompt:
					'Ändra en utgångspunkt, kombinera idéer eller föreställ dig ett helt annat upplägg.',
				placeholder: 'Det skulle kunna vara annorlunda om…'
			},
			care: {
				title: 'Vad behöver omsorg?',
				prompt:
					'Vilka behov, konsekvenser, osäkerheter eller andra perspektiv vill du ha i åtanke?',
				placeholder: 'Jag skulle vilja ta hänsyn till…'
			},
			experiment: {
				title: 'Ett litet utforskande',
				prompt:
					'Om du vill gå vidare, vad skulle du kunna observera, fråga om, rita eller prova på ett tryggt sätt? En öppen fråga räcker också.',
				placeholder: 'Ett sätt att undersöka detta vore att…'
			}
		},
		inspiration: 'En idé du tagit med dig',
		removeInspiration: 'Ta bort inspirationen',
		privacy:
			'Dina egna ord finns bara i sidans minne. De kan försvinna om du lämnar eller laddar om sidan. Inget skickas iväg. Du kan ladda ner en textkopia om du vill.',
		download: 'Ladda ner ditt utforskande',
		related: 'Andra sätt att utforska',
		maps: 'Kartor och verklighet',
		parts: 'Delar och helheter'
	}
} satisfies Record<'en' | 'sv', Copy>;

export function emptyDraft(): Draft {
	return { seed: '', assumption: '', variation: '', care: '', experiment: '' };
}

export function getInspiration(copy: Copy, source: Inspiration): Spark {
	return source.kind === 'reframe'
		? copy.scenes[source.scene].assumptions[source.assumption]
		: copy.combinations[source.setting][source.pattern];
}

export function exportExploration(copy: Copy, draft: Draft, source: Inspiration | null): string {
	const sections = [copy.name];
	if (source) {
		const spark = getInspiration(copy, source);
		const context =
			source.kind === 'reframe'
				? `${copy.scenes[source.scene].title}\n${copy.premise}: ${copy.scenes[source.scene].assumptions[source.assumption].premise}\n${copy.alternative} ${copy.scenes[source.scene].assumptions[source.assumption].alternative}`
				: `${copy.settings[source.setting].title} + ${copy.patterns[source.pattern].title}`;
		sections.push(
			`${copy.inspiration}\n${context}\n${spark.title}\n${spark.idea}\n${spark.question}`
		);
	}
	for (const id of fieldIds) {
		if (draft[id].trim()) sections.push(`${copy.fields[id].title}\n${draft[id]}`);
	}
	return sections.join('\n\n') + '\n';
}
