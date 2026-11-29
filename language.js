// Text-only localisation. All languages use the same project records and media paths.
(() => {
  const queryLanguage = new URLSearchParams(location.search).get('lang');
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('portfolio-language'); } catch {}
  let language = ['nl', 'en'].includes(queryLanguage) ? queryLanguage : savedLanguage === 'nl' ? 'nl' : 'en';
  document.documentElement.lang = language;
  try { localStorage.setItem('portfolio-language', language); } catch {}

  const dutch = {
    "Modelling & rendering": "Modelleren en renderen",
    "Poster & exploded-view text": "Poster en tekst exploded views",
    "Video editing, sound effects & music": "Video editing, sound effects en muziek",
    "Animation, texturing & rendering": "Animatie, texturing en renderen",
    "Video editing & sound design": "Video editing en sound design",
    "Modelling & optimisation": "Modelleren en optimaliseren",
    "Baking & texturing": "Baken en textureren",

    'Software used': 'Gebruikte software',
    '2D graphic design': 'Ontwerp 2D-graphic',
    'Modelling, animation & rendering': 'Modelleren, animeren en renderen',
    'Video editing': 'Video editing',
    'Text animation & outro': 'Tekstanimatie en outro',
    'Text animation & motion graphics': 'Tekstanimatie en motion graphics',
    'Modelling, texturing & rendering': 'Modelleren, textureren en renderen',
    'Post-processing': 'Nabewerking',
    'Work': 'Werk', 'About': 'Over mij', 'Contact': 'Contact',
    '3D ARTIST': '3D-ARTIEST', '3D Artist.': '3D-artiest.',
    'Main navigation': 'Hoofdnavigatie', 'Website language': 'Taal van de website',
    'Download resume': 'Download cv', 'Resume language': 'Taal van het cv',
    'Dutch': 'Nederlands', 'English': 'Engels',
    'Resume will be added soon': 'Het cv wordt binnenkort toegevoegd',
    'Resume coming soon': 'Cv binnenkort beschikbaar', 'PDF will be available here.': 'De pdf komt hier beschikbaar.',
    'Selected projects': 'Geselecteerde projecten', 'Explore the details ↙': 'Bekijk de details ↙',
    'Explore project': 'Bekijk project', 'Explore project ↗': 'Bekijk project ↗', 'Featured projects': 'Uitgelichte projecten',
    'Previous project': 'Vorig project', 'Next project': 'Volgend project',
    'Pause slideshow': 'Diavoorstelling pauzeren', 'Play slideshow': 'Diavoorstelling afspelen',
    'A little about me.': 'Een beetje over mij.', 'Have something': 'Heb je iets', 'in mind': 'in gedachten',
    'For opportunities, collaborations, or a conversation about my work.': 'Voor mogelijkheden, samenwerkingen of een gesprek over mijn werk.',
    'Contact details coming soon': 'Contactgegevens binnenkort beschikbaar', 'Back to top ↑': 'Terug naar boven ↑',
    'Phone': 'Telefoon', 'Email': 'E-mail', 'Copy': 'Kopiëren', 'Pause': 'Pauzeren', 'Play': 'Afspelen',
    'Next story photo': 'Volgende foto', 'Close image': 'Afbeelding sluiten',
    'Portrait of Daniel Kempenaar': 'Portret van Daniel Kempenaar',
    'Daniel as a child holding up a large K’NEX model.': 'Daniel als kind met een groot K’NEX-model.',
    'Daniel giving a thumbs-up beside a stepped building made of Kapla planks.': 'Daniel steekt zijn duim op naast een gebouw van Kapla-plankjes.',
    'Daniel signing his diploma at his Creative Media & Game Technologies graduation ceremony.': 'Daniel ondertekent zijn diploma tijdens de diploma-uitreiking van Creative Media & Game Technologies.',
    'Architectural visualisation': 'Architectuurvisualisatie', 'Product visualisation': 'Productvisualisatie',
    '3D animation': '3D animatie', '3D modelling': '3D-modelleren', '3D asset creation': '3D assets',
    'Animation': 'Animatie', 'Texturing': 'Textureren', 'Motion Graphics': 'Bewegende vormgeving', 'Video Editing': 'Video editing',
    'Hard skills': 'Vaktechnische vaardigheden', 'Tools': 'Programma’s', 'Soft skills': 'Persoonlijke vaardigheden',
    'HARD SKILLS': 'VAKKENNIS', 'TOOLS': 'PROGRAMMA’S', 'SOFT SKILLS': 'VAARDIGHEDEN',
    'Creative Problem Solving': 'Creatief problemen oplossen', 'Collaboration': 'Samenwerken',
    'Communication': 'Communicatie', 'Flexibility': 'Flexibiliteit', 'Actively listening': 'Actief luisteren',
    'About the project': 'Over het project', 'Role & tools': 'Rol en programma’s',
    'Workflow & process': 'Werkwijze en proces', 'Project explanation coming soon.': 'Projectbeschrijving volgt binnenkort.',
    'Role to be added.': 'Rol wordt nog toegevoegd.', 'Tools to be added.': 'Programma’s worden nog toegevoegd.',
    'Workflow notes coming soon.': 'Toelichting op de werkwijze volgt binnenkort.',
    'In the making.': 'In ontwikkeling.', 'IN THE MAKING': 'IN ONTWIKKELING',
    'This project is coming soon.': 'Dit project verschijnt binnenkort.',
    '← Back to work': '← Terug naar het werk', 'Project not found.': 'Project niet gevonden.',
    'Show modelling and texturing workflow ↓': 'Show modelling and texturing workflow ↓',
    'Modelling workflow': 'Modelling workflow', 'Texturing workflow': 'Texturing workflow',
    'Previous workflow slide': 'Vorige stap', 'Next workflow slide': 'Volgende stap',
    'The portfolio of Daniel Kempenaar, 3D Artist. Explore visualisation, animation and personal projects.':
      'Het portfolio van Daniel Kempenaar, 3D-artiest. Bekijk visualisaties, animaties en persoonlijke projecten.'
  };
  function translate(value) {
    if (language !== 'nl' || !value) return value;
    const trimmed = value.trim();
    let result = dutch[trimmed];
    if (result === undefined) {
      result = trimmed
        .replace(/3D Artist/g, '3D-artiest')
        .replace(/^Step (\d+)$/, 'Stap $1')
        .replace(/^Explore earlier versions \((\d+)\)$/, 'Bekijk eerdere versies ($1)')
        .replace(/^Process version (\d+)$/, 'Procesversie $1')
        .replace(/^Explore /, 'Bekijk ')
        .replace(/^Enlarge /, 'Vergroot ')
        .replace(/ — Step /g, ' — Stap ')
        .replace(/, Step /g, ', Stap ')
        .replace(/ slideshow$/, ' diavoorstelling')
        .replace(/ image (\d+)$/, ' afbeelding $1')
        .replace(/ — view (\d+)$/, ' — weergave $1')
        .replace(/ — coming soon$/, ' — binnenkort beschikbaar')
        .replace(/ placeholder artwork$/, ' tijdelijke afbeelding')
        .replace(/ copied to clipboard\.$/, ' gekopieerd naar het klembord.')
        .replace(/^Copy unavailable\. Select and copy the (.+) manually\.$/, 'Kopiëren niet beschikbaar. Selecteer en kopieer $1 handmatig.');
    }
    return value.replace(trimmed, result);
  }

  const englishBio = window.PORTFOLIO.bio;
  const excelsior = window.PORTFOLIO.projects.find(project => project.id === 'excelsior');
  const englishOverview = excelsior.overview;
  const dutchBio = `Al sinds ik een kind was, wilde ik mijn eigen werelden en omgevingen creëren. Destijds deed ik dat door te bouwen met LEGO, K’NEX en Kapla. Als tiener raakte ik geïnteresseerd in videogames. Enkele van mijn mooiste herinneringen zijn het verkennen van de omgevingen in *Halo 4*, *Call of Duty: Ghosts* en *Far Cry 4*. Ik was altijd onder de indruk van deze grootschalige en soms buitenaardse plekken en kon me vaak voorstellen dat ik er zelf was. Deze interesse bracht me ertoe om mijn eigen omgevingen te maken. Dat begon allemaal in de map editor van Far Cry 4. Met deze functie konden spelers hun eigen levels maken met assets uit het spel en die online delen, zodat anderen ze konden spelen. Ik herinner me dat ik tientallen levels maakte in de map editor. Toen de volgende Far Cry-game uitkwam, bleef ik verder bouwen.

Na de middelbare school besloot ik deze passie te volgen en schreef ik me in voor de opleiding Creative Media & Game Technologies aan de Hanze in Groningen. Daar richtte ik me vooral op het maken van 3D-assets. In de map editor van *Far Cry* had ik geleerd om te bouwen met de beschikbare assets. Nu kon ik elke asset maken zoals ik die voor me zag.

De afgelopen vier jaar heb ik mijn vaardigheden ontwikkeld als allround gameontwikkelaar, met een focus op het maken en presenteren van 3D-assets. Dit portfolio brengt het werk samen waar ik het meest trots op ben: van persoonlijke projecten en werk dat ik tijdens mijn studie maakte tot projecten voor klanten waaraan ik tijdens mijn stage bij Studio X werkte.

Tot op de dag van vandaag voel ik nog steeds diezelfde passie van jaren geleden. Ik raak gemotiveerd door projecten waarin ik mijn eigen fantasie en creativiteit kan gebruiken om specifieke design challenges op te lossen.`;
  const dutchOverview = "Excelsior '31 is een project die ik heb gedaan tijdens mijn stage bij Studio X. De voetbal club ging hun sportcomplex renoveren en daarbij werd Studio X als sponsor gevraagd om daarvan een aantal 3D visualisaties te maken. Hiervoor ben ik op locatie geweest om een impressie te krijgen van de ruimte. Het 3D model van de kantine werd opgeleverd. Ik heb dit model getextured en de omgeving gemaakt door een combinatie van zelf assets maken en assets gebruiken van de Studio X library voor onder andere het gras en de bomen. De Renders zijn volledig gemaakt in Blender en nabewerkt in Photoshop.";
  const projectOverviews = window.PORTFOLIO.projects.filter(project => project.overviewNl).map(project => ({project, en: project.overview, nl: project.overviewNl}));
  function updateContent() {
    window.PORTFOLIO.bio = language === 'nl' ? dutchBio : englishBio;
    excelsior.overview = language === 'nl' ? dutchOverview : englishOverview;
    projectOverviews.forEach(({project, en, nl}) => { project.overview = language === 'nl' ? nl : en; });
  }
  updateContent();

  const picker = document.createElement('div');
  picker.className = 'site-language';
  picker.setAttribute('role', 'group');
  picker.setAttribute('aria-label', translate('Website language'));
  picker.innerHTML = ['nl', 'en'].map(code => `<button type="button" data-language="${code}" aria-label="${code === 'nl' ? 'Nederlands' : 'English'}" aria-pressed="${code === language}" lang="${code}"><span class="resume-flag flag-${code === 'nl' ? 'nl' : 'uk'}" aria-hidden="true"></span><span class="language-full">${code === 'nl' ? 'Nederlands' : 'English'}</span><span class="language-short" aria-hidden="true">${code.toUpperCase()}</span></button>`).join('');
  const mobileMenu = matchMedia('(max-width:700px)');
  function positionLanguagePicker() {
    const navigation = document.querySelector('.sidebar nav');
    if (mobileMenu.matches) navigation.before(picker);
    else navigation.after(picker);
  }
  positionLanguagePicker();
  mobileMenu.addEventListener('change', positionLanguagePicker);
  picker.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.language === language) return;
    const target = new URL(location.href);
    target.searchParams.set('lang', button.dataset.language);
    history.replaceState(history.state, '', target.href);
    changeLanguage(button.dataset.language);
  }));

  // Retain source text so switching languages never rebuilds the page or reloads media.
  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const retainedSkills = new Set(['3D modelling', 'Texturing', 'Motion Graphics', 'Video Editing']);
  function localise(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement?.closest('script, style, .site-language, #biography')) return;
      const previous = textSources.get(root);
      const source = previous && root.nodeValue === previous.output ? previous.source : root.nodeValue;
      const keepSkill = root.parentElement?.closest('#capabilities') && retainedSkills.has(source.trim());
      const output = keepSkill ? source : translate(source);
      textSources.set(root, {source, output});
      if (output !== root.nodeValue) root.nodeValue = output;
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.matches('script, style, .site-language, #biography')) return;
    let sources = attributeSources.get(root);
    if (!sources) { sources = {}; attributeSources.set(root, sources); }
    for (const attribute of ['aria-label', 'alt', 'title', 'content']) {
      if (!root.hasAttribute(attribute)) continue;
      const current = root.getAttribute(attribute);
      const previous = sources[attribute];
      const source = previous && current === previous.output ? previous.source : current;
      const keepSkill = root.closest('#capabilities') && retainedSkills.has(source.trim());
      const output = keepSkill ? source : translate(source);
      sources[attribute] = {source, output};
      if (output !== current) root.setAttribute(attribute, output);
    }
    root.childNodes.forEach(localise);
  }
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(localise);
      else localise(record.target);
    }
  });
  function observe() {
    observer.observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'alt', 'title']});
  }
  function changeLanguage(nextLanguage) {
    const x = window.scrollX, y = window.scrollY;
    observer.disconnect();
    language = nextLanguage;
    document.documentElement.lang = language;
    try { localStorage.setItem('portfolio-language', language); } catch {}
    updateContent();
    const biography = document.querySelector('#biography');
    // Reuse paragraph elements so the rest of the layout and media remain in place.
    window.PORTFOLIO.bio.split(/\n\s*\n/).forEach((text, index) => {
      const paragraph = biography.children[index];
      if (!paragraph) return;
      paragraph.replaceChildren();
      text.split(/(\*[^*]+\*)/g).forEach(part => {
        if (part.startsWith('*') && part.endsWith('*')) {
          const emphasis = document.createElement('em');
          emphasis.textContent = part.slice(1, -1); paragraph.append(emphasis);
        } else paragraph.append(document.createTextNode(part));
      });
    });
    const activeProject = window.PORTFOLIO.projects.find(project => project.id === new URLSearchParams(location.search).get('project'));
    if (activeProject?.overview) {
      const overview = document.querySelector('#project-detail .detail-copy p');
      if (overview) { textSources.delete(overview.firstChild); overview.textContent = activeProject.overview; }
    }
    picker.setAttribute('aria-label', translate('Website language'));
    picker.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    localise(document.documentElement);
    observe();
    window.scrollTo({left: x, top: y, behavior: 'instant'});
    requestAnimationFrame(() => window.scrollTo({left: x, top: y, behavior: 'instant'}));
  }
  document.addEventListener('DOMContentLoaded', () => {
    localise(document.documentElement);
    observe();
  });
})();
