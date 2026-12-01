export const doorIds = ['consider', 'experience', 'imagine', 'question', 'integrate'] as const;
export type DoorId = (typeof doorIds)[number];
export const questionIds = ['self', 'knowing', 'freedom', 'understanding', 'meaning'] as const;
export type QuestionId = (typeof questionIds)[number];
export type LinkId =
	| 'observer'
	| 'canvas'
	| 'maps'
	| 'navigate'
	| 'dilemmas'
	| 'interrelate'
	| 'contemplate'
	| 'parts';
type Prompt = { title: string; text: string; follow: string };
type Inquiry = { title: string; opening: string; doors: Record<DoorId, Prompt>; related: LinkId[] };
type GardenText = {
	name: string;
	tagline: string;
	intro: string;
	living: string;
	livingIntro: string;
	rhythm: string;
	all: string;
	enter: string;
	choose: string;
	doorLabel: string;
	note: string;
	placeholder: string;
	privacy: string;
	related: string;
	noAnswer: string;
	gardenLink: string;
	doorNames: Record<DoorId, string>;
	linkNames: Record<LinkId, string>;
	questions: Record<QuestionId, Inquiry>;
};
export const gardenText = {
	en: {
		name: 'Inquiry Garden',
		tagline: 'How do we discover?',
		intro:
			'A garden for questions that need not be answered quickly. Think, experience, imagine and reflect. Let one way of exploring inform another, and leave room for what you do not yet know.',
		living: 'Living Questions',
		livingIntro:
			'Some questions stay alive by changing as we explore them. Choose a question and enter through whichever doorway draws you. You can move freely between thought, experience and imagination.',
		rhythm:
			'An idea can open a doorway into experience. An experience can reveal the limits of an idea. A question can change both.',
		all: 'All environments',
		enter: 'Explore Living Questions',
		choose: 'Choose a question',
		doorLabel: 'Ways into the question',
		note: 'Something to carry with you',
		placeholder: 'A thought, an observation, an uncertainty, or a new question…',
		privacy:
			'Notes stay in this page’s memory while you explore. Leaving or reloading the page can erase them. Copy anything you want to keep. Nothing is submitted.',
		related: 'Continue the inquiry elsewhere',
		noAnswer: 'There is no required order, experience or conclusion. You can skip any invitation.',
		gardenLink: 'Back to Inquiry Garden',
		doorNames: {
			consider: 'Consider',
			experience: 'Experience',
			imagine: 'Imagine',
			question: 'Question',
			integrate: 'Integrate'
		},
		linkNames: {
			observer: 'Observer & Observed',
			canvas: 'Distinction Canvas',
			maps: 'Maps & Reality',
			navigate: 'Navigate',
			dilemmas: 'Dilemmas',
			interrelate: 'Interrelate',
			contemplate: 'Contemplate',
			parts: 'Parts & Wholes'
		},
		questions: {
			self: {
				title: 'What am I?',
				opening: 'The word “I” is familiar. What it refers to may be less obvious.',
				related: ['observer', 'canvas'],
				doors: {
					consider: {
						title: 'What does “I” refer to?',
						text: 'Consider your body, memories, relationships, habits and awareness. Which do you include when you describe yourself? Does the answer change depending on who is asking?',
						follow: 'What would you still call yourself if one of these changed?'
					},
					experience: {
						title: 'Notice what is present',
						text: 'Notice a sound, a sensation or a thought, if you wish. You might also notice a sense of being the one who experiences it. There is no need to change, intensify or dissolve that sense.',
						follow: 'How would you describe what you noticed, without yet explaining it?'
					},
					imagine: {
						title: 'A life in another setting',
						text: 'Imagine growing up in another language, culture or family. Some aspects of your life might be quite different; others are harder to predict.',
						follow: 'What do you imagine would remain, and why?'
					},
					question: {
						title: 'Experience and interpretation',
						text: 'A strong sense of self, or the absence of a clearly bounded sense of self, can be meaningful experiences. Neither by itself settles every question about what a self is.',
						follow: 'What other interpretations of the same experience are possible?'
					},
					integrate: {
						title: 'Several meanings of self',
						text: 'Consider self as a living body, a practical identity, a set of relationships, a personal story or a question about awareness. These meanings might overlap without being identical.',
						follow:
							'Which meanings help you understand your everyday life, and which questions remain open?'
					}
				}
			},
			knowing: {
				title: 'What does it mean to know?',
				opening: 'Confidence, evidence and familiarity are not quite the same thing.',
				related: ['maps', 'observer'],
				doors: {
					consider: {
						title: 'Knowing in different senses',
						text: 'Compare knowing a fact, knowing how to ride a bicycle and knowing a friend. What is shared between these kinds of knowledge, and what differs?',
						follow: 'When would one kind be insufficient?'
					},
					experience: {
						title: 'Notice confidence',
						text: 'Choose a familiar, low-stakes claim you believe. Notice how certainty or uncertainty feels. Then recall what supports the claim.',
						follow: 'Is the feeling of knowing the same as the grounds for knowing?'
					},
					imagine: {
						title: 'Two observers',
						text: 'Imagine two people who report different parts of the same event. Each may be accurate about what they saw, but neither necessarily has the full picture.',
						follow: 'What further information could help them understand the event together?'
					},
					question: {
						title: 'What could change your mind?',
						text: 'A claim may be well supported without being beyond revision. Some questions are empirical, some conceptual, and some concern what matters to us.',
						follow: 'What kind of evidence or reasoning would be relevant to your chosen claim?'
					},
					integrate: {
						title: 'Confidence without closure',
						text: 'Try describing something you know, the basis for it and what remains uncertain. You need not pretend every possibility is equally likely.',
						follow: 'Can you act on your best understanding while leaving room for correction?'
					}
				}
			},
			freedom: {
				title: 'What is freedom?',
				opening:
					'Freedom can mean room to act, freedom from pressure, or something harder to name.',
				related: ['navigate', 'dilemmas'],
				doors: {
					consider: {
						title: 'Freedom to and freedom from',
						text: 'Compare being free from interference with having the actual means to do something. Imagine a door that is unlocked but too heavy for you to open.',
						follow: 'What other conditions might make a choice genuinely available?'
					},
					experience: {
						title: 'A small ordinary choice',
						text: 'Notice an available choice, such as where to look or whether to move your hand. If you like, notice the impulses and constraints involved, without needing to decide anything about free will.',
						follow: 'What aspects of this choice felt open, and what aspects felt given?'
					},
					imagine: {
						title: 'Freedom shared',
						text: 'Imagine a place where everyone may make noise whenever they wish, and another where quiet is mandatory. Each protects some possibilities while restricting others.',
						follow: 'Could a different arrangement make more kinds of freedom possible?'
					},
					question: {
						title: 'Freedom for whom?',
						text: 'One person’s opportunity can depend on someone else’s work, care or restraint. Not all limits are chosen, justified or equally distributed.',
						follow: 'Whose freedom is missing from the way you first framed the question?'
					},
					integrate: {
						title: 'Freedom in relationship',
						text: 'Consider freedom as a relationship between agency, conditions and other people, while leaving open questions about its deeper nature.',
						follow:
							'What kind of freedom would you like to cultivate without diminishing that of others?'
					}
				}
			},
			understanding: {
				title: 'What is understanding?',
				opening: 'Explaining, recognizing, empathizing and doing may all involve understanding.',
				related: ['observer', 'interrelate'],
				doors: {
					consider: {
						title: 'Is explanation enough?',
						text: 'Think of a phenomenon you can explain and a skill you can perform but find difficult to explain. In what sense do you understand each?',
						follow: 'What would count as understanding in each case?'
					},
					experience: {
						title: 'Being understood',
						text: 'If you wish, recall an ordinary conversation in which someone seemed to understand you. Notice what made it feel that way: their words, attention, response or something else.',
						follow:
							'How might the feeling of being understood differ from actual agreement or accuracy?'
					},
					imagine: {
						title: 'A complete biography?',
						text: 'Imagine someone who knows many measurable facts about a person’s life but has never met them. Imagine another who knows them well but has little factual information.',
						follow: 'What might each understand, and what might each miss?'
					},
					question: {
						title: 'The possibility of being wrong',
						text: 'An elegant explanation or a strong feeling of recognition can be mistaken. Conversely, difficulty expressing something need not mean there is no understanding.',
						follow:
							'How could you check an understanding without reducing it to only one kind of evidence?'
					},
					integrate: {
						title: 'Understanding in context',
						text: 'Consider explanation, practical ability, familiarity and empathy as potentially complementary capacities. The relevant combination depends on what you are trying to understand.',
						follow: 'Where might another kind of understanding enrich your own?'
					}
				}
			},
			meaning: {
				title: 'What makes something meaningful?',
				opening:
					'A small moment may matter deeply, while an impressive achievement may feel empty.',
				related: ['contemplate', 'parts'],
				doors: {
					consider: {
						title: 'Meaning and value',
						text: 'Compare meaning as significance, purpose, connection and intelligibility. A sentence may make sense without feeling important; an experience may matter without being easily explained.',
						follow: 'Which sense of meaning are you most interested in right now?'
					},
					experience: {
						title: 'Notice a small moment',
						text: 'Recall or notice something ordinary that matters to you, if anything comes to mind. It might be a sound, an object, a gesture or a memory. There is no need to make it profound.',
						follow: 'What makes it matter to you, if you can put that into words?'
					},
					imagine: {
						title: 'The same action, another context',
						text: 'Imagine planting a seed as a scientific experiment, as a gift, or to grow food. The physical action can be much the same while its significance differs.',
						follow: 'What changes when the context or intention changes?'
					},
					question: {
						title: 'Does meaning have to last?',
						text: 'Some meaningful experiences are fleeting; others shape years of action. Meaning can be personal or shared, and people can disagree about it.',
						follow: 'Does something need to be permanent, useful or recognized by others to matter?'
					},
					integrate: {
						title: 'Making room for meaning',
						text: 'Consider whether meaning is discovered, created, shared, or some combination of these. Different situations may call for different understandings.',
						follow:
							'What would make room for something that matters, without forcing a purpose onto it?'
					}
				}
			}
		}
	},
	sv: {
		name: 'Utforskandets trädgård',
		tagline: 'Hur upptäcker vi?',
		intro:
			'En trädgård för frågor som inte behöver besvaras snabbt. Tänk, upplev, föreställ dig och reflektera. Låt olika sätt att utforska berika varandra och ge plats åt det du ännu inte vet.',
		living: 'Levande frågor',
		livingIntro:
			'Vissa frågor hålls levande genom att förändras när vi utforskar dem. Välj en fråga och gå in genom den dörr som lockar dig. Rör dig fritt mellan tanke, upplevelse och fantasi.',
		rhythm:
			'En idé kan öppna en dörr till en upplevelse. En upplevelse kan synliggöra en idés begränsningar. En fråga kan förändra båda.',
		all: 'Alla miljöer',
		enter: 'Utforska levande frågor',
		choose: 'Välj en fråga',
		doorLabel: 'Vägar in i frågan',
		note: 'Något att ta med dig',
		placeholder: 'En tanke, en iakttagelse, en osäkerhet eller en ny fråga…',
		privacy:
			'Anteckningarna finns bara i sidans minne medan du utforskar. De kan försvinna om du lämnar eller laddar om sidan. Kopiera det du vill behålla. Ingenting skickas iväg.',
		related: 'Fortsätt utforska på andra platser',
		noAnswer:
			'Det finns ingen given ordning, upplevelse eller slutsats. Du kan hoppa över vilken inbjudan du vill.',
		gardenLink: 'Tillbaka till Utforskandets trädgård',
		doorNames: {
			consider: 'Fundera',
			experience: 'Upplev',
			imagine: 'Föreställ dig',
			question: 'Ifrågasätt',
			integrate: 'För samman'
		},
		linkNames: {
			observer: 'Observatör och observerat',
			canvas: 'Distinktionsduken',
			maps: 'Kartor och verklighet',
			navigate: 'Navigera',
			dilemmas: 'Dilemman',
			interrelate: 'Samspel',
			contemplate: 'Kontemplera',
			parts: 'Delar och helheter'
		},
		questions: {
			self: {
				title: 'Vad är jag?',
				opening: 'Ordet ”jag” är bekant. Vad det syftar på är kanske mindre självklart.',
				related: ['observer', 'canvas'],
				doors: {
					consider: {
						title: 'Vad syftar ”jag” på?',
						text: 'Tänk på din kropp, dina minnen, relationer, vanor och din medvetenhet. Vad räknar du in när du beskriver dig själv? Förändras svaret beroende på vem som frågar?',
						follow: 'Vad skulle du fortfarande kalla dig själv om något av detta förändrades?'
					},
					experience: {
						title: 'Lägg märke till det som är här',
						text: 'Lägg märke till ett ljud, en kroppslig förnimmelse eller en tanke, om du vill. Du kanske också märker en känsla av att vara den som upplever. Du behöver inte förändra, förstärka eller upplösa den känslan.',
						follow: 'Hur skulle du beskriva det du lade märke till utan att ännu förklara det?'
					},
					imagine: {
						title: 'Ett liv i ett annat sammanhang',
						text: 'Föreställ dig att du vuxit upp med ett annat språk, i en annan kultur eller familj. Vissa delar av ditt liv skulle kanske vara helt annorlunda; andra är svårare att förutse.',
						follow: 'Vad föreställer du dig skulle finnas kvar, och varför?'
					},
					question: {
						title: 'Upplevelse och tolkning',
						text: 'En stark jagkänsla, eller avsaknaden av en tydligt avgränsad sådan, kan vara betydelsefulla upplevelser. Ingen av dem avgör i sig alla frågor om vad ett jag är.',
						follow: 'Vilka andra tolkningar av samma upplevelse är möjliga?'
					},
					integrate: {
						title: 'Flera betydelser av jaget',
						text: 'Betrakta jaget som en levande kropp, en praktisk identitet, ett nät av relationer, en personlig berättelse eller en fråga om medvetenhet. Betydelserna kan överlappa utan att vara identiska.',
						follow:
							'Vilka betydelser hjälper dig att förstå vardagen, och vilka frågor förblir öppna?'
					}
				}
			},
			knowing: {
				title: 'Vad innebär det att veta?',
				opening: 'Visshet, belägg och förtrogenhet är inte riktigt samma sak.',
				related: ['maps', 'observer'],
				doors: {
					consider: {
						title: 'Att veta på olika sätt',
						text: 'Jämför att känna till ett faktum, att kunna cykla och att känna en vän. Vad har dessa former av kunskap gemensamt, och vad skiljer dem åt?',
						follow: 'När skulle en av formerna inte räcka till?'
					},
					experience: {
						title: 'Lägg märke till vissheten',
						text: 'Välj ett vardagligt påstående som du tror stämmer och som inte har stora konsekvenser. Lägg märke till hur visshet eller osäkerhet känns. Fundera sedan på vad som stöder påståendet.',
						follow: 'Är känslan av att veta samma sak som grunden för det du vet?'
					},
					imagine: {
						title: 'Två observatörer',
						text: 'Föreställ dig två personer som beskriver olika delar av samma händelse. Båda kan återge det de såg korrekt utan att någon av dem nödvändigtvis har hela bilden.',
						follow:
							'Vilken ytterligare information skulle kunna hjälpa dem att förstå händelsen tillsammans?'
					},
					question: {
						title: 'Vad skulle få dig att ändra uppfattning?',
						text: 'Ett påstående kan ha starkt stöd utan att vara omöjligt att ompröva. Vissa frågor är empiriska, andra begreppsliga och ytterligare andra handlar om vad vi värdesätter.',
						follow: 'Vilka slags belägg eller resonemang är relevanta för ditt valda påstående?'
					},
					integrate: {
						title: 'Tillit utan tvärsäkerhet',
						text: 'Försök beskriva något du vet, vad du grundar det på och vad som fortfarande är osäkert. Du behöver inte låtsas att alla möjligheter är lika sannolika.',
						follow:
							'Kan du agera utifrån din bästa förståelse och samtidigt lämna utrymme för rättelser?'
					}
				}
			},
			freedom: {
				title: 'Vad är frihet?',
				opening:
					'Frihet kan betyda handlingsutrymme, frihet från påtryckningar eller något som är svårare att sätta ord på.',
				related: ['navigate', 'dilemmas'],
				doors: {
					consider: {
						title: 'Frihet till och frihet från',
						text: 'Jämför frihet från hinder med att faktiskt ha möjlighet att göra något. Föreställ dig en dörr som är olåst men för tung för dig att öppna.',
						follow:
							'Vilka andra förutsättningar kan behövas för att ett val ska vara verkligt tillgängligt?'
					},
					experience: {
						title: 'Ett litet vardagsval',
						text: 'Lägg märke till ett val du kan göra, till exempel vart du tittar eller om du rör handen. Notera gärna impulser och begränsningar, utan att behöva avgöra frågan om fri vilja.',
						follow: 'Vad i valet upplevdes som öppet och vad upplevdes som givet?'
					},
					imagine: {
						title: 'Frihet tillsammans',
						text: 'Föreställ dig en plats där alla får låta hur mycket de vill när de vill, och en annan där tystnad är ett krav. Båda skyddar vissa möjligheter och begränsar andra.',
						follow: 'Skulle en annan ordning kunna ge utrymme för fler former av frihet?'
					},
					question: {
						title: 'Frihet för vem?',
						text: 'En persons möjligheter kan bero på andras arbete, omsorg eller återhållsamhet. Alla begränsningar är inte självvalda, berättigade eller jämnt fördelade.',
						follow: 'Vems frihet saknas i det sätt du först formulerade frågan på?'
					},
					integrate: {
						title: 'Frihet i relation',
						text: 'Betrakta frihet i relation till handlingsförmåga, förutsättningar och andra människor, samtidigt som frågorna om frihetens djupare natur får vara öppna.',
						follow: 'Vilken frihet vill du odla utan att minska andras?'
					}
				}
			},
			understanding: {
				title: 'Vad är förståelse?',
				opening:
					'Att förklara, känna igen, leva sig in och kunna göra något kan alla rymma förståelse.',
				related: ['observer', 'interrelate'],
				doors: {
					consider: {
						title: 'Räcker en förklaring?',
						text: 'Tänk på ett fenomen du kan förklara och en färdighet du behärskar men har svårt att förklara. I vilken mening förstår du vart och ett?',
						follow: 'Vad skulle räknas som förståelse i respektive fall?'
					},
					experience: {
						title: 'Att bli förstådd',
						text: 'Minns gärna ett vardagligt samtal där någon verkade förstå dig. Lägg märke till vad som fick det att kännas så: orden, uppmärksamheten, svaret eller något annat.',
						follow:
							'Hur kan känslan av att bli förstådd skilja sig från att faktiskt vara överens eller ha uppfattat något rätt?'
					},
					imagine: {
						title: 'En fullständig biografi?',
						text: 'Föreställ dig någon som känner till många mätbara fakta om en människas liv men aldrig träffat henne. Föreställ dig någon annan som känner henne väl men har få faktauppgifter.',
						follow: 'Vad skulle de kunna förstå, och vad skulle var och en kunna missa?'
					},
					question: {
						title: 'Möjligheten att ha fel',
						text: 'En elegant förklaring eller en stark känsla av igenkänning kan vara missvisande. Omvänt behöver svårigheten att uttrycka något inte betyda att förståelse saknas.',
						follow:
							'Hur kan du pröva din förståelse utan att reducera den till ett enda slags belägg?'
					},
					integrate: {
						title: 'Förståelse i sitt sammanhang',
						text: 'Betrakta förklaringar, praktisk förmåga, förtrogenhet och empati som förmågor som kan komplettera varandra. Vilken kombination som behövs beror på vad du försöker förstå.',
						follow: 'Var skulle ett annat slags förståelse kunna berika din egen?'
					}
				}
			},
			meaning: {
				title: 'Vad gör något meningsfullt?',
				opening:
					'En liten stund kan betyda mycket, medan en imponerande prestation kan kännas tom.',
				related: ['contemplate', 'parts'],
				doors: {
					consider: {
						title: 'Mening och värde',
						text: 'Jämför mening som betydelse, syfte, samhörighet och begriplighet. En mening kan vara begriplig utan att kännas viktig; en upplevelse kan betyda mycket utan att vara lätt att förklara.',
						follow: 'Vilken betydelse av mening intresserar dig mest just nu?'
					},
					experience: {
						title: 'Lägg märke till en liten stund',
						text: 'Minns eller lägg märke till något vardagligt som betyder något för dig, om något dyker upp. Det kan vara ett ljud, ett föremål, en gest eller ett minne. Du behöver inte göra det till något stort.',
						follow: 'Vad gör det betydelsefullt för dig, om du kan sätta ord på det?'
					},
					imagine: {
						title: 'Samma handling, ett annat sammanhang',
						text: 'Föreställ dig att så ett frö som ett vetenskapligt experiment, som en gåva eller för att odla mat. Den fysiska handlingen kan vara nästan densamma medan dess betydelse skiljer sig åt.',
						follow: 'Vad förändras när sammanhanget eller avsikten förändras?'
					},
					question: {
						title: 'Måste mening vara varaktig?',
						text: 'Vissa meningsfulla upplevelser är flyktiga; andra präglar flera års handlande. Mening kan vara personlig eller gemensam, och vi kan vara oense om den.',
						follow:
							'Måste något vara bestående, nyttigt eller erkänt av andra för att betyda något?'
					},
					integrate: {
						title: 'Ge plats åt det som betyder något',
						text: 'Fundera på om mening upptäcks, skapas, delas eller är en kombination av dessa. Olika situationer kan rymma olika förståelser.',
						follow: 'Vad skulle ge plats åt något betydelsefullt utan att tvinga på det ett syfte?'
					}
				}
			}
		}
	}
} satisfies Record<'en' | 'sv', GardenText>;
