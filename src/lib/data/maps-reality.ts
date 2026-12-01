export const mapsText = {
	en: {
		title: 'Maps & Reality',
		subtitle: 'The map is not the territory — but what can a map reveal?',
		intro:
			'Every representation selects, organizes and simplifies. Explore how the same fictional world can yield different maps, without assuming that all maps are equally useful or accurate.',
		choose: 'Choose an experiment',
		cases: [
			{ id: 'layers', title: 'One town, different maps' },
			{ id: 'aggregate', title: 'What an average hides' },
			{ id: 'routes', title: 'What makes a route best?' }
		],
		related: 'Related pages',
		lab: 'Distinction Lab',
		experiments: 'Experiments',
		canvas: 'Canvas',
		parts: 'Parts & Wholes',
		perspective: 'Perspective Lab',
		paradox: 'Paradox Playground',
		question: 'Reflect',
		notes: 'Your reflection',
		privacy: 'Notes remain in this page until you leave. Copy the export if you want to keep them.',
		export: 'Reflection export',
		reset: 'Reset this experiment',
		model: 'All data and places here are fictional. The models are deliberately incomplete.',
		layers: {
			intro:
				'Imagine a town with a river, homes and shared services. A mapmaker chooses which features to show depending on the intended use. The underlying town stays the same.',
			label: 'Purpose of the map',
			options: {
				daily: 'Everyday life',
				water: 'Water and ecology',
				access: 'Access and connections'
			},
			descriptions: {
				daily: 'Where are homes, services and places to spend time?',
				water: 'Where might water, habitat and crossings matter?',
				access: 'Which destinations and connection points matter for reaching services?'
			},
			reveal: 'Reveal omitted features',
			shown: 'Selected features',
			hidden: 'Omitted by this thematic map',
			omittedLegend: 'Dashed markers are omitted features revealed for comparison.',
			prompt:
				'What would you need to add before using this map to plan a flood response, a school journey or an accessible route? Which omissions would matter most?',
			caveat:
				'The river and basic road geometry are shared reference features. Showing a bridge or a bus stop does not establish that it is usable or accessible.'
		},
		features: {
			homes: 'Homes',
			school: 'School',
			clinic: 'Clinic',
			park: 'Park',
			wetland: 'Wetland',
			bridge: 'Bridge',
			stop: 'Bus stop',
			well: 'Well'
		},
		aggregation: {
			intro:
				'Sixteen equally sized cells contain illustrative temperatures. The original values do not change. Compare maps that summarize those same values using different boundaries.',
			label: 'Map resolution and grouping',
			options: {
				cells: 'Individual cells',
				quadrants: 'Four quarters',
				rows: 'North / south',
				columns: 'West / east',
				whole: 'Whole area'
			},
			individual: 'Show individual cell readings',
			avg: 'Mean (°C)',
			threshold: 'Illustrative threshold: 30°C or above',
			hot: 'Original cells at or above threshold',
			flagged: 'Map regions at or above threshold',
			covered: 'Original cells covered by flagged regions',
			missed: 'Hot cells outside flagged regions',
			legend: 'Outlined regions meet the threshold based on their mean.',
			prompt:
				'If the map were used to allocate cooling resources, who might be overlooked? When is averaging useful, and when would a finer map be necessary?',
			caveat:
				'A regional mean is not a prediction of each location. A threshold of 30°C is illustrative, not health guidance.'
		},
		route: {
			intro:
				'Three fictional paths connect a home and a library. A schematic shows connectivity, not geographic distances. Choose which attribute matters and whether steps are allowed.',
			metric: 'Prioritize',
			distance: 'Distance (km)',
			minutes: 'Time (min)',
			stepFree: 'Require a step-free route',
			noSteps: 'No steps',
			eligible: 'Eligible',
			excluded: 'Excluded',
			preferred: 'Best under these assumptions',
			home: 'Home',
			library: 'Library',
			paths: { short: 'Short path', fast: 'Fast path', level: 'Step-free path' },
			prompt:
				'What would change if comfort, cost, weather, wheelchair access or reliability mattered too? What would you need to measure before using this map for an actual journey?',
			caveat:
				'Distances and times are supplied fictional attributes, not derived from the drawing. Step-free does not guarantee accessibility. The ranking is conditional, not a universal recommendation.'
		}
	},
	sv: {
		title: 'Kartor och verklighet',
		subtitle: 'Kartan är inte terrängen – men vad kan en karta visa?',
		intro:
			'Varje representation väljer ut, organiserar och förenklar. Utforska hur samma fiktiva värld kan ge olika kartor, utan att förutsätta att alla kartor är lika användbara eller korrekta.',
		choose: 'Välj ett experiment',
		cases: [
			{ id: 'layers', title: 'En stad, olika kartor' },
			{ id: 'aggregate', title: 'Vad ett medelvärde döljer' },
			{ id: 'routes', title: 'Vad gör en väg bäst?' }
		],
		related: 'Relaterade sidor',
		lab: 'Distinktionslabbet',
		experiments: 'Experiment',
		canvas: 'Duken',
		parts: 'Delar och helheter',
		perspective: 'Perspektivlabbet',
		paradox: 'Paradoxverkstaden',
		question: 'Reflektera',
		notes: 'Din reflektion',
		privacy:
			'Anteckningarna finns kvar på sidan tills du lämnar den. Kopiera exporten om du vill spara dem.',
		export: 'Exportera reflektion',
		reset: 'Återställ experimentet',
		model: 'Alla data och platser här är fiktiva. Modellerna är avsiktligt ofullständiga.',
		layers: {
			intro:
				'Föreställ dig en stad med en å, bostäder och gemensam service. En kartmakare väljer vad som ska visas utifrån kartans syfte. Staden i sig förblir densamma.',
			label: 'Kartans syfte',
			options: {
				daily: 'Vardagsliv',
				water: 'Vatten och ekologi',
				access: 'Tillgång och förbindelser'
			},
			descriptions: {
				daily: 'Var finns bostäder, service och platser att vistas på?',
				water: 'Var kan vatten, livsmiljöer och övergångar spela roll?',
				access: 'Vilka målpunkter och förbindelser är viktiga för att nå service?'
			},
			reveal: 'Visa utelämnade objekt',
			shown: 'Utvalda objekt',
			hidden: 'Utelämnade i den tematiska kartan',
			omittedLegend:
				'Streckade markeringar visar utelämnade objekt som tagits fram för jämförelse.',
			prompt:
				'Vad skulle du behöva lägga till för att planera en översvämningsinsats, en skolväg eller en tillgänglig färdväg? Vilka utelämnanden skulle spela störst roll?',
			caveat:
				'Ån och det förenklade vägnätet är gemensamma referenser. Att en bro eller hållplats visas betyder inte att den är användbar eller tillgänglig.'
		},
		features: {
			homes: 'Bostäder',
			school: 'Skola',
			clinic: 'Vårdcentral',
			park: 'Park',
			wetland: 'Våtmark',
			bridge: 'Bro',
			stop: 'Hållplats',
			well: 'Brunn'
		},
		aggregation: {
			intro:
				'Sexton lika stora rutor innehåller illustrativa temperaturer. Ursprungsvärdena ändras inte. Jämför kartor som sammanfattar samma värden med olika gränser.',
			label: 'Kartans upplösning och indelning',
			options: {
				cells: 'Enskilda rutor',
				quadrants: 'Fyra kvarter',
				rows: 'Norr / söder',
				columns: 'Väst / öst',
				whole: 'Hela området'
			},
			individual: 'Visa enskilda mätvärden',
			avg: 'Medelvärde (°C)',
			threshold: 'Illustrativt tröskelvärde: minst 30 °C',
			hot: 'Ursprungliga rutor vid eller över tröskeln',
			flagged: 'Kartområden vid eller över tröskeln',
			covered: 'Ursprungliga rutor inom markerade områden',
			missed: 'Varma rutor utanför markerade områden',
			legend: 'Områden med markerad kant når tröskeln utifrån sitt medelvärde.',
			prompt:
				'Om kartan användes för att fördela resurser för svalka, vilka skulle kunna förbises? När är ett medelvärde användbart, och när behövs en mer detaljerad karta?',
			caveat:
				'Ett områdesmedelvärde är inte en prognos för varje plats. Tröskeln 30 °C är illustrativ, inte hälsorådgivning.'
		},
		route: {
			intro:
				'Tre fiktiva vägar förbinder ett hem med ett bibliotek. Den schematiska kartan visar förbindelser, inte geografiska avstånd. Välj vilket mått som är viktigast och om trappor får förekomma.',
			metric: 'Prioritera',
			distance: 'Avstånd (km)',
			minutes: 'Tid (min)',
			stepFree: 'Kräv en väg utan trappor',
			noSteps: 'Inga trappor',
			eligible: 'Möjlig',
			excluded: 'Utesluten',
			preferred: 'Bäst under dessa antaganden',
			home: 'Hem',
			library: 'Bibliotek',
			paths: { short: 'Kort väg', fast: 'Snabb väg', level: 'Väg utan trappor' },
			prompt:
				'Vad skulle ändras om bekvämlighet, kostnad, väder, rullstolstillgänglighet eller tillförlitlighet också spelade roll? Vad skulle du behöva mäta inför en verklig resa?',
			caveat:
				'Avstånd och tider är fiktiva uppgifter, inte beräknade ur bilden. En väg utan trappor är inte nödvändigtvis tillgänglig. Rangordningen gäller under valda antaganden, inte som en allmän rekommendation.'
		}
	}
} as const;
