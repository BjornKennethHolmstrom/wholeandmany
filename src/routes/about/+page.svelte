<script lang="ts">
  import { asset, resolve } from '$app/paths';
  import { language } from '../../lib/stores/language';
  import content from '../../lib/data/site.json';

  const about = {
    en: {
      whyTitle: 'Why Whole & Many?',
      why: [
        'We make distinctions to navigate the world, build knowledge and understand ourselves. Yet the distinctions that help us see can also limit what we notice. A perspective may reveal something real without revealing everything.',
        'The name Whole & Many points to a recurring question: how can we appreciate the interconnectedness of things without losing sight of their differences? Rather than offering a final answer, this project makes room for exploring the question in many ways.'
      ],
      waysTitle: 'Different ways of knowing',
      ways: [
        'Some experiments invite us to examine evidence, compare models or reason through a dilemma. Others invite us to reflect on experience, explore a tension or sit with an open question. Each has its own possibilities and limitations.',
        'Scientific inquiry, philosophy, everyday experience and contemplative practice can illuminate one another without becoming interchangeable. The aim is not to make them agree, but to explore what we can learn from each.'
      ],
      originTitle: 'How this project came to be',
      origin: [
        'Whole & Many grew out of Spiralize and a broader inquiry into human development, systems thinking, philosophy, consciousness and the relationship between unity and diversity.',
        'Initiated by Björn Kenneth Holmström, the project is developed through human inquiry and AI-assisted dialogue, design, programming and critical review. The collaboration brings together different ways of generating and examining ideas; it does not make the resulting content automatically reliable. The project remains open to correction and revision.',
        'It is not a finished philosophical system, nor does it seek to establish one. It is an evolving space for curiosity, discovery and the questions we have not yet learned to ask.'
      ],
      relatedTitle: 'Related explorations',
      relatedIntro: 'Two places to explore the origins and wider context of this project.',
      spiral: 'Explore perspectives, values and human development through Spiral Dynamics and related ideas. Whole & Many began with experiments developed there.',
      personal: 'The initiator’s wider work on governance, systems thinking, research and other creative explorations.',
      nondualLead: 'For a more specifically contemplative and philosophical exploration, there is also',
      feedbackTitle: 'Help the inquiry grow',
      feedback: 'What did an experiment bring to mind? What did it overlook? Was anything unclear, or did you discover a question worth exploring further? Feedback, criticism and ideas for new experiments are welcome.',
      feedbackLink: 'Find me through my personal website',
      visit: 'Visit website'
    },
    sv: {
      whyTitle: 'Varför Whole & Many?',
      why: [
        'Vi gör åtskillnader för att orientera oss i världen, bygga kunskap och förstå oss själva. Men samma åtskillnader som hjälper oss att se kan också begränsa vad vi lägger märke till. Ett perspektiv kan visa oss något verkligt utan att visa oss allt.',
        'Namnet Whole & Many, helheten och mångfalden, pekar mot en återkommande fråga: hur kan vi uppmärksamma hur allt hänger samman utan att förlora skillnaderna ur sikte? I stället för att ge ett slutgiltigt svar vill projektet ge utrymme för att utforska frågan på många sätt.'
      ],
      waysTitle: 'Olika sätt att förstå',
      ways: [
        'Vissa experiment bjuder in oss att undersöka belägg, jämföra modeller eller resonera kring ett dilemma. Andra bjuder in till reflektion över våra erfarenheter, till att utforska en spänning eller till att dröja kvar vid en öppen fråga. Varje sätt har sina möjligheter och begränsningar.',
        'Vetenskapligt utforskande, filosofi, vardagliga erfarenheter och kontemplativ praktik kan belysa varandra utan att för den skull vara utbytbara. Målet är inte att få dem att stämma överens, utan att undersöka vad vi kan lära av var och en.'
      ],
      originTitle: 'Hur projektet växte fram',
      origin: [
        'Whole & Many växte fram ur Spiralize och ett bredare utforskande av mänsklig utveckling, systemtänkande, filosofi, medvetande och förhållandet mellan enhet och mångfald.',
        'Projektet initierades av Björn Kenneth Holmström och utvecklas genom mänskligt utforskande och AI-stödd dialog, design, programmering och kritisk granskning. Samarbetet för samman olika sätt att skapa och granska idéer, men gör inte innehållet automatiskt tillförlitligt. Projektet är öppet för rättelser och omprövning.',
        'Det här är inget färdigt filosofiskt system, och avsikten är inte heller att upprätta ett sådant. Det är en plats som får växa med nyfikenheten, upptäckterna och de frågor vi ännu inte har lärt oss att ställa.'
      ],
      relatedTitle: 'Närliggande projekt',
      relatedIntro: 'Två platser där du kan utforska projektets ursprung och större sammanhang.',
      spiral: 'Utforska perspektiv, värderingar och mänsklig utveckling genom Spiral Dynamics och närliggande idéer. Whole & Many började med experiment som utvecklades där.',
      personal: 'Initiativtagarens bredare arbete med samhällsstyrning, systemtänkande, forskning och andra kreativa utforskanden.',
      nondualLead: 'För ett mer specifikt kontemplativt och filosofiskt utforskande finns också',
      feedbackTitle: 'Hjälp utforskandet att växa',
      feedback: 'Vad väckte ett experiment för tankar? Vad förbisåg det? Var något oklart, eller upptäckte du en fråga som vore värd att utforska vidare? Synpunkter, kritik och idéer till nya experiment är välkomna.',
      feedbackLink: 'Hitta mig via min personliga webbplats',
      visit: 'Besök webbplatsen'
    }
  };

  const websites = {
    spiralize: 'https://spiralize.org/',
    personal: 'https://bjornkennethholmstrom.org/',
    nondualize: 'https://nondualize.org/'
  };

  let t = $derived(content[$language]);
  let a = $derived(about[$language]);
</script>

<svelte:head>
  <title>{t.about} — Whole &amp; Many</title>
  <meta name="description" content={t.aboutIntro} />
</svelte:head>

<article class="wm-wrap wm-inner about-page">
  <header>
    <p class="wm-eyebrow">{t.about}</p>
    <h1>{t.aboutTitle}</h1>
    <p class="wm-lead">{t.aboutIntro}</p>
  </header>

  <section aria-labelledby="why-title">
    <h2 id="why-title">{a.whyTitle}</h2>
    {#each a.why as paragraph (paragraph)}
      <p>{paragraph}</p>
    {/each}
    <blockquote class="about-motto">{t.motto}</blockquote>
  </section>

  <section aria-labelledby="principles-title">
    <h2 id="principles-title">{t.principlesTitle}</h2>
    <dl class="wm-principles">
      {#each t.principles as principle (principle[0])}
        <div>
          <dt>{principle[0]}</dt>
          <dd>{principle[1]}</dd>
        </div>
      {/each}
    </dl>
    <p>{t.aboutEnd}</p>
  </section>

  <section aria-labelledby="ways-title">
    <h2 id="ways-title">{a.waysTitle}</h2>
    {#each a.ways as paragraph (paragraph)}
      <p>{paragraph}</p>
    {/each}
  </section>

  <section aria-labelledby="origin-title">
    <h2 id="origin-title">{a.originTitle}</h2>
    {#each a.origin as paragraph (paragraph)}
      <p>{paragraph}</p>
    {/each}
  </section>

  <section aria-labelledby="related-title">
    <h2 id="related-title">{a.relatedTitle}</h2>
    <p>{a.relatedIntro}</p>
    <div class="related-grid">
      <a class="related-card" href={websites.spiralize}>
        <span class="logo-tile">
          <img src={asset('spiralize-logo.svg')} alt="" width="64" height="64" loading="lazy" />
        </span>
        <h3>Spiralize</h3>
        <p>{a.spiral}</p>
        <span class="related-visit">{a.visit} <span aria-hidden="true">↗</span></span>
      </a>
      <a class="related-card" href={websites.personal}>
        <span class="logo-tile">
          <img src={asset('bkh-logo.svg')} alt="" width="64" height="64" loading="lazy" />
        </span>
        <h3>Björn Kenneth Holmström</h3>
        <p>{a.personal}</p>
        <span class="related-visit">{a.visit} <span aria-hidden="true">↗</span></span>
      </a>
    </div>
    <p class="related-note">
      {a.nondualLead} <a class="wm-text-link" href={websites.nondualize}>Nondualize</a>.
    </p>
  </section>

  <section class="feedback" aria-labelledby="feedback-title">
    <h2 id="feedback-title">{a.feedbackTitle}</h2>
    <p>{a.feedback}</p>
    <a class="wm-text-link" href={websites.personal}>{a.feedbackLink} <span aria-hidden="true">↗</span></a>
  </section>

  <a class="wm-text-link" href={`${resolve('/')}#explore`}>← {t.back}</a>
</article>

<style>
  .about-page section {
    border-top: 1px solid var(--wm-line);
    margin-top: 2.5rem;
    padding-top: 2rem;
  }

  .about-page section h2 {
    margin-top: 0;
  }

  .about-page section p {
    color: var(--wm-muted);
    margin: 0 0 1rem;
    max-width: 72ch;
  }

  .about-motto {
    margin: 1.75rem 0 0;
    padding: 1.5rem clamp(1.25rem, 5vw, 2.5rem);
    border: 1px solid var(--wm-closing-line);
    border-radius: 16px;
    background: var(--wm-closing);
    color: var(--wm-motto);
    font: italic 1.35rem/1.5 var(--wm-serif);
  }

  .related-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
  }

  .related-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.9rem;
    border: 1px solid var(--wm-line);
    border-radius: 16px;
    padding: 1.4rem;
    color: var(--wm-ink);
    background: var(--wm-surface);
    text-decoration: none;
    min-width: 0;
  }

  .related-card:hover {
    border-color: var(--wm-focus);
  }

  .logo-tile {
    display: grid;
    place-items: center;
    width: 88px;
    height: 88px;
    border-radius: 12px;
    /* Preserve the original artwork on a neutral, light logo tile in either theme. */
    background: #faf9f5;
    flex: none;
  }

  .logo-tile img {
    display: block;
    width: 64px;
    height: 64px;
    object-fit: contain;
  }

  .related-card h3 {
    color: var(--wm-ink);
    font-size: 1.5rem;
    margin: 0;
    overflow-wrap: anywhere;
  }

  .about-page .related-card p {
    font-size: 0.94rem;
    margin: 0 0 0.5rem;
  }

  .related-visit {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    width: 100%;
    margin-top: auto;
    padding-top: 0.8rem;
    border-top: 1px solid var(--wm-line);
    color: var(--wm-link);
    font-size: 0.88rem;
    font-weight: 600;
  }

  .related-card:hover .related-visit {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .about-page .related-note {
    margin-top: 1.25rem;
  }

  .about-page .feedback {
    margin-bottom: 2rem;
    border: 1px solid var(--wm-closing-line);
    border-radius: 18px;
    background: var(--wm-closing);
    padding: clamp(1.25rem, 5vw, 2rem);
  }

  @media (max-width: 600px) {
    .related-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
