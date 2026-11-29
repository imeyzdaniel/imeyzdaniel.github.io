const data=window.PORTFOLIO,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url = p => './?project=' + encodeURIComponent(p.id) + (p.anchor ? '#' + p.anchor : '');
const featured = data.projects.filter(project => !project.upcoming && project.featured !== false);
$('#year').textContent=new Date().getFullYear();
$('#work > .section-heading h2 .muted').textContent = ' (' + data.projects.length + ')';
$('#project-grid').innerHTML=data.projects.map((p,i)=>`<a class="project-card ${p.upcoming?'upcoming':''}" href="${url(p)}" aria-label="${esc(p.name)}${p.upcoming?' — coming soon':''}">${mediaMarkup(p.thumbnail || p.cover, p.name + (p.upcoming ? ' placeholder artwork' : ''))}${p.upcoming?'<span class="coming-label">IN THE MAKING</span>':''}${p.id === 'stylized-asset-workflow' && p.workflowSlides?.length ? `<div class="workflow-card-preview" aria-hidden="true"><img src="${esc(p.workflowSlides[0])}" alt="" loading="lazy"></div>` : ''}<div class="card-caption"><div><span class="eyebrow">${esc(p.category)}</span><h3>${esc(p.name)}</h3></div><span class="card-arrow"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg></span></div></a>`).join('');
$('#slides').innerHTML=featured.map((p,i)=>`<a class="slide ${i===0?'active':''}" href="${url(p)}" aria-label="Explore ${esc(p.name)}" tabindex="${i===0?'0':'-1'}" aria-hidden="${i!==0}">${mediaMarkup(p.slideshow || p.cover, p.name)}</a>`).join('');
let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let slideAnimation,slideTimer;
function scheduleSlide(){clearTimeout(slideTimer);if(paused||document.hidden||$('#home').hidden)return;slideTimer=setTimeout(()=>showSlide(index+1),6000)}
function showSlide(i){const old=index;index=(i+featured.length)%featured.length;const slides=[...document.querySelectorAll('.slide')];slideAnimation?.forEach(a=>a.cancel());slides.forEach((el,n)=>{el.classList.toggle('active',n===index);el.setAttribute('aria-hidden',n!==index);el.tabIndex=n===index?0:-1});if(old!==index&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const direction=i<old?-1:1;slideAnimation=[slides[old].animate([{transform:'translateX(0)',visibility:'visible'},{transform:`translateX(${-direction*100}%)`,visibility:'visible'}],{duration:750,easing:'cubic-bezier(.22,.68,.25,1)'}),slides[index].animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],{duration:750,easing:'cubic-bezier(.22,.68,.25,1)'})]}$('#hero-title').textContent=featured[index].name;$('#hero-category').textContent=featured[index].category;$('#hero-link').href=url(featured[index]);$('#slide-count').textContent=`0${index+1} / ${String(featured.length).padStart(2,"0")}`}
const displaySlide=showSlide;
showSlide=function(i){displaySlide(i);const video=document.querySelector('.slide.active video');if(video?.readyState >= 1)video.currentTime=0;refreshAnimationPlayback();scheduleSlide()};
function syncPause(){$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')}
$('#previous').onclick=()=>showSlide(index-1);$('#next').onclick=()=>showSlide(index+1);$('#pause').onclick=()=>{paused=!paused;syncPause();scheduleSlide()};document.addEventListener('visibilitychange',scheduleSlide);showSlide(0);syncPause();
function wedge(start, end, outer) {
  const inner = 68;
  const midpointRadius = (inner + outer) / 2;
  const inset = Math.min(1 / midpointRadius, (end - start) / 4);
  start += inset;
  end -= inset;
  const point = (r, a) => [100 + r * Math.cos(a), 100 + r * Math.sin(a)].join(' ');
  const large = end - start > Math.PI ? 1 : 0;
  return `M ${point(inner,start)} L ${point(outer,start)} A ${outer} ${outer} 0 ${large} 1 ${point(outer,end)} L ${point(inner,end)} A ${inner} ${inner} 0 ${large} 0 ${point(inner,start)} Z`;
}
const hardSkillWeights = {'3D modelling': 30, Animation: 20, Texturing: 20, 'Motion Graphics': 15, 'Video Editing': 15};
const toolWeights = {Blender: 40, 'Substance Painter': 20, Illustrator: 20, Photoshop: 20 / 3, 'Premiere Pro': 20 / 3, 'After Effects': 20 / 3};
const colors = ['#8dbbec', '#d7a5cf', '#8ecbb4', '#e4b485', '#b2a9e6', '#e7d981'];
const titles = {skills: 'Hard skills', tools: 'Tools', strengths: 'Soft skills'};
for (const [key, title] of Object.entries(titles)) {
  const labels = data[key];
  const weights = {skills: hardSkillWeights, tools: toolWeights}[key] || {};
  const legend = '<ul class="skill-legend" aria-label="' + title + '">' + labels.map((label, i) =>
    '<li tabindex="0"><span aria-hidden="true" style="background:' + colors[i % colors.length] + '"></span>' + esc(label) + '</li>'
  ).join('') + '</ul>';
  let end = -Math.PI / 2;
  const sectors = labels.map((label, i) => {
    const start = end;
    const fraction = label in weights ? weights[label] / 100 : 1 / labels.length;
    end += fraction * 2 * Math.PI;
    return `<path class="ring-sector" tabindex="0" role="img" aria-label="${esc(label)}" data-start="${start}" data-end="${end}" d="${wedge(start,end,82)}" fill="${colors[i % colors.length]}"><title>${esc(label)}</title></path>`;
  }).join('');
  $('#capabilities').insertAdjacentHTML('beforeend',`<div class="capability"><svg class="ring" viewBox="0 0 200 200" role="group" aria-label="${title}">${sectors}<text x="100" y="105" text-anchor="middle">${title.toUpperCase()}</text></svg>${legend}</div>`)}
document.querySelectorAll('.ring-sector').forEach(el=>{let frame,radius=82;const grow=target=>{cancelAnimationFrame(frame);const from=radius,start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:180;function tick(now){const t=duration?Math.min(1,(now-start)/duration):1;radius=from+(target-from)*(1-(1-t)**3);el.setAttribute('d',wedge(+el.dataset.start,+el.dataset.end,radius));if(t<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick)};
  const card = el.closest('.capability');
  const index = Array.from(card.querySelectorAll('.ring-sector')).indexOf(el);
  const row = card.querySelectorAll('.skill-legend li')[index];
  const targets = row ? [el, row] : [el];
  function updateHighlight() {
    const active = targets.some(target => target.matches(':hover, :focus'));
    grow(active ? 92 : 82);
    if (row) row.classList.toggle('highlighted', active);
  }
  for (const target of targets) {
    for (const event of ['mouseenter', 'mouseleave', 'focus', 'blur']) {
      target.addEventListener(event, updateHighlight);
    }
  }
});
if (data.bio) {
  $('#biography').innerHTML = data.bio.split(/\n\s*\n/).map(paragraph =>
    '<p>' + esc(paragraph).replace(/\*([^*]+)\*/g, '<em>$1</em>') + '</p>'
  ).join('');
}
const storyGallery = $('.story-gallery');
const storyPhotos = data.storyPhotos || [];
if (storyPhotos.length) {
  const frame = storyGallery.querySelector('.story-photos');
  const toggle = storyGallery.querySelector('.story-play');
  const next = storyGallery.querySelector('.story-next');
  let current = 0;
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inView = false;
  let timer;
  frame.innerHTML = storyPhotos.map(photo =>
    `<img src="${esc(photo.src)}" alt="${esc(photo.alt)}" width="960" height="720" loading="lazy">`
  ).join('');
  function renderStoryPhoto() {
    Array.from(frame.children).forEach((img, i) => {
      img.classList.toggle('current', i === current);
      img.setAttribute('aria-hidden', String(i !== current));
    });
    toggle.textContent = playing ? 'Pause' : 'Play';
    clearTimeout(timer);
    if (playing && inView && !document.hidden && storyPhotos.length > 1) {
      timer = setTimeout(advanceStory, 6000);
    }
  }
  function advanceStory() {
    current = (current + 1) % storyPhotos.length;
    renderStoryPhoto();
  }
  toggle.hidden = next.hidden = storyPhotos.length < 2;
  toggle.onclick = () => { playing = !playing; renderStoryPhoto(); };
  next.onclick = advanceStory;
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    renderStoryPhoto();
  }).observe(storyGallery);
  document.addEventListener('visibilitychange', renderStoryPhoto);
  renderStoryPhoto();
} else {
  storyGallery.hidden = true;
}
if (data.resume) {
  const pickers = [];
  function closePicker(picker) {
    picker.classList.remove('open');
    picker.querySelector('.resume').setAttribute('aria-expanded', 'false');
    picker.querySelector('.resume-options').inert = true;
  }
  document.querySelectorAll('.resume').forEach((button, index) => {
    const picker = document.createElement('div');
    picker.className = 'resume-picker';
    if (button.classList.contains('large')) picker.classList.add('resume-picker-large');
    button.before(picker);
    picker.append(button);
    button.classList.remove('large');
    button.disabled = false;
    button.removeAttribute('title');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'resume-options-' + index);
    const options = document.createElement('div');
    options.id = 'resume-options-' + index;
    options.className = 'resume-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', 'Resume language');
    options.inert = true;
    options.innerHTML = '<a href="' + esc(data.resume) + '" target="_blank" rel="noopener"><span class="resume-flag flag-nl" aria-hidden="true"></span>Dutch</a>' +
      '<a href="' + esc(data.resumeEnglish) + '" target="_blank" rel="noopener"><span class="resume-flag flag-uk" aria-hidden="true"></span>English</a>';
    picker.append(options);
    button.onclick = () => {
      const opening = !picker.classList.contains('open');
      pickers.forEach(closePicker);
      picker.classList.toggle('open', opening);
      button.setAttribute('aria-expanded', String(opening));
      options.inert = !opening;
    };
    options.querySelectorAll('a').forEach(link => {
      link.onclick = () => {
        closePicker(picker);
        button.focus();
      };
    });
    picker.addEventListener('focusout', event => {
      if (!picker.contains(event.relatedTarget)) closePicker(picker);
    });
    pickers.push(picker);
  });
  document.addEventListener('click', event => {
    pickers.forEach(picker => { if (!picker.contains(event.target)) closePicker(picker); });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      pickers.forEach(picker => {
        if (picker.classList.contains('open')) {
          closePicker(picker);
          picker.querySelector('.resume').focus();
        }
      });
    }
  });
  document.querySelectorAll('.resume-note').forEach(note => { note.hidden = true; });
}
const contacts = [];
if (data.email) contacts.push({label: 'Email', detail: data.email});
if (data.phone) contacts.push({label: 'Phone', detail: data.phone});
contacts.push(...data.links);
if (contacts.length) {
  const container = $('#contact-links');
  container.innerHTML = contacts.map(({label, detail, url}) => url
    ? `<a class="contact-button" href="${esc(url)}" target="_blank" rel="noopener"><strong>${esc(label)}</strong><span aria-hidden="true"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg></span></a>`
    : `<div><button type="button" class="contact-button"><span><strong>${esc(label)}</strong><small>${esc(detail)}</small></span><span>Copy</span></button><span class="copy-status" role="status"></span></div>`
  ).join('');
  for (const button of container.querySelectorAll('button')) {
    const status = button.nextElementSibling;
    let fadeTimer;
    button.addEventListener('click', async () => {
      const value = button.querySelector('small').textContent;
      const label = button.querySelector('strong').textContent;
      try {
        await navigator.clipboard.writeText(value);
        status.textContent = label + ' copied to clipboard.';
      } catch {
        status.textContent = 'Copy unavailable. Select and copy the ' + label.toLowerCase() + ' manually.';
      }
      clearTimeout(fadeTimer);
      status.classList.add('visible');
      fadeTimer = setTimeout(() => status.classList.remove('visible'), 3000);
    });
  }
}
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>{const active=a.dataset.section===e.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})})},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('#home>section').forEach(s=>observer.observe(s));
function renderShorts(shorts) {
  return `<div class="project-shorts-backdrop"><div class="project-shorts">${shorts.map((videoId, index) =>
    `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}" title="YouTube Short ${index + 1}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
  ).join('')}</div></div>`;
}
function renderToolUsage(tools) {
  if (!tools?.length) return '';
  return `<ul class="project-tool-list" aria-label="Software used">${tools.map(tool =>
    `<li class="project-tool"><img src="${esc(tool.icon)}" alt="" width="32" height="32"><span><strong>${esc(tool.name)}</strong><small>${esc(tool.usage)}</small></span></li>`
  ).join('')}</ul>`;
}
function renderFilms(films) {
  return films.map((film, i) => `<section id="film-${i + 1}" class="elective-film">
    <h2>${esc(film.name)}</h2>
    <video class="detail-lead" controls playsinline preload="none" aria-label="${esc(film.name)}" poster="${esc(film.cover)}" src="${esc(film.video)}"></video>
  </section>`).join('');
}
const id=new URLSearchParams(location.search).get('project');if(id){const p=data.projects.find(p=>p.id===id);$('#home').hidden=true;$('#project-detail').hidden=false;if(!p){$('#project-detail').innerHTML='<a href="./">← Back to work</a><h1>Project not found.</h1>'}else{document.title=p.name+' — Daniel Kempenaar';$('#project-detail').innerHTML=`<header class="detail-heading"><span class="eyebrow">${esc(p.category)}</span><h1>${esc(p.name)}</h1></header>${p.youtubeShorts?.length ? renderShorts(p.youtubeShorts) : p.films ? renderFilms(p.films) : p.video?`<video class="detail-lead" controls playsinline preload="none" poster="${p.cover}" src="${p.video}"></video>`:mediaMarkup(p.cover, p.name, 'detail-lead')}${p.films ? '' : `<div class="detail-copy"><h2>${p.upcoming?'In the making.':'About the project'}</h2><p>${esc(p.overview||(p.upcoming?'This project is coming soon.':'Project explanation coming soon.'))}</p>${renderToolUsage(p.toolUsage)}</div>`}${p.images?`<div class="gallery ${['assets-for-minor', 'funko-pops'].includes(p.id) ? 'minor-wireframe-gallery' : p.id === 'creature-design' ? 'creature-document-gallery' : ''}">${p.images.map((src,i)=>`<button class="expand-image" data-src="${src}" aria-label="Enlarge ${esc(p.name)} image ${i+1}">${mediaMarkup(src, p.name + " — view " + (i+1))}</button>`).join('')}</div>`:''}${p.versions?`<details class="workflow"><summary>Explore earlier versions (${p.versions.length})</summary>${p.versions.map((src,i)=>`<figure><video controls playsinline preload="none" src="${src}"></video><figcaption>Process version ${i+1}</figcaption></figure>`).join('')}</details>`:''}`;document.querySelectorAll('.expand-image').forEach(b=>b.onclick=()=>openImageViewer(b.dataset.src,b.querySelector('img,video').getAttribute('alt') || b.querySelector('img,video').getAttribute('aria-label'),b.querySelector('img,video')))}}
$('#close-lightbox').onclick=closeImageViewer;
$('#lightbox').onclick = event => {
  const dialog = $('#lightbox');
  if (event.target.closest('button, .enlarged-workflow-controls')) return;
  const bounds = fittedImageBounds(dialog.querySelector('img, video'));
  if (event.clientX < bounds.left || event.clientX > bounds.left + bounds.width ||
      event.clientY < bounds.top || event.clientY > bounds.top + bounds.height) closeImageViewer();
};
$('#lightbox').addEventListener('cancel', event => { event.preventDefault(); closeImageViewer(); });
const workflowProject = data.projects.find(project => project.id === id);
if (workflowProject?.workflowSlides?.length) {
  const workflows = document.createElement('div');
  workflows.id = 'project-workflows';
  workflows.className = 'project-workflows';
  $('#project-detail').append(workflows);
  const jump = document.createElement('div');
  jump.className = 'workflow-jump';
  jump.innerHTML = '<a href="#project-workflows">Show modelling and texturing workflow ↓</a>';
  $('#project-detail .detail-copy').before(jump);
  const collections = [
    {title: 'Modelling workflow', slides: workflowProject.workflowSlides},
    {title: 'Texturing workflow', slides: workflowProject.texturingSlides}
  ];
  for (const {title, slides} of collections) {
    if (!slides?.length) continue;
    const gallery = document.createElement('section');
    gallery.className = 'workflow-slideshow';
    if (title === 'Texturing workflow') gallery.classList.add('texturing-slideshow');
    gallery.setAttribute('aria-label', title + ' slideshow');
    gallery.innerHTML = '<h2>' + title + '</h2>' +
      '<button class="workflow-slide-image"><img alt=""></button>' +
      '<div class="workflow-slide-controls"><button class="workflow-prev" aria-label="Previous workflow slide"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button>' +
      '<p class="workflow-slide-caption" aria-live="polite"></p>' +
      '<button class="workflow-next" aria-label="Next workflow slide"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button></div>';
    workflows.append(gallery);
    const frame = gallery.querySelector('.workflow-slide-image');
    const caption = gallery.querySelector('.workflow-slide-caption');
    let current = 0;
    let moving = false;
    let transitionId = 0;
    function updateCaption() {
      caption.textContent = current === 0 ? title : 'Step ' + current;
      frame.setAttribute('aria-label', 'Enlarge ' + title.toLowerCase() + ', ' + caption.textContent);
    }
    frame.querySelector('img').src = slides[0];
    frame.querySelector('img').alt = title;
    updateCaption();
    async function advance(direction) {
      const requestId = ++transitionId;
      moving = true;
      current = (current + direction + slides.length) % slides.length;
      const incoming = new Image();
      incoming.src = slides[current];
      incoming.alt = current === 0 ? title : title + ' — Step ' + current;
      updateCaption();
      await incoming.decode().catch(() => {});
      if (requestId !== transitionId) return;

      // Continue from the visible positions when another click interrupts a slide.
      const outgoing = [...frame.querySelectorAll('img')];
      const positions = outgoing.map(image => getComputedStyle(image).transform);
      outgoing.forEach(image => image.getAnimations().forEach(animation => animation.cancel()));
      frame.append(incoming);
      const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
      const options = {duration, easing: 'cubic-bezier(.22,.68,.25,1)', fill: 'forwards'};
      const animations = outgoing.map((image, index) => image.animate([
        {transform: positions[index]},
        {transform: 'translateX(' + (-direction * 100) + '%)'}
      ], options));
      animations.push(incoming.animate([
        {transform: 'translateX(' + (direction * 100) + '%)'},
        {transform: 'translateX(0)'}
      ], options));
      await Promise.allSettled(animations.map(animation => animation.finished));
      if (requestId !== transitionId) return;
      outgoing.forEach(image => image.remove());
      animations.forEach(animation => animation.cancel());
      moving = false;
    }
    gallery.querySelector('.workflow-prev').onclick = () => advance(-1);
    gallery.querySelector('.workflow-next').onclick = () => advance(1);
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        advance(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    frame.onclick = () => {
      if (moving) return;
      openImageViewer(slides[current], title + (current ? ' — Step ' + current : ''), frame.querySelector('img'), {
        title, slides, index: current,
        onChange: direction => advance(direction)
      });
    };
  }
}
// Share the same fitted viewer and opening transition across image galleries.
async function openImageViewer(src, alt, thumbnail, workflow = null) {
  const dialog = document.querySelector('#lightbox');
  if (dialog.closing) return;
  if (dialog.thumbnailFrame) dialog.thumbnailFrame.classList.remove('viewer-source-hidden');
  dialog.thumbnail = thumbnail;
  dialog.thumbnailFrame = thumbnail.parentElement;
  configureWorkflowViewer(dialog, workflow);
  const request = (dialog.imageRequest || 0) + 1;
  dialog.imageRequest = request;
  const image = await prepareViewerMedia(dialog, src, alt, thumbnail, request);
  if (!image || dialog.imageRequest !== request) return;
  const start = fittedImageBounds(thumbnail);
  dialog.thumbnailFrame.classList.add('viewer-source-hidden');
  image.getAnimations().forEach(animation => animation.cancel());
  if (!dialog.open) {
    dialog.classList.remove('viewer-visible');
    const backdrop = getViewerBackdrop();
    backdrop.hidden = false;
    dialog.show();
    getComputedStyle(backdrop).opacity;
    requestAnimationFrame(() => {
      if (dialog.open && !dialog.closing) backdrop.classList.add('visible');
    });
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const end = fittedImageBounds(image);
  const scale = Math.min(start.width / end.width, start.height / end.height, 1);
  const dx = start.left + start.width / 2 - end.left - end.width / 2;
  const dy = start.top + start.height / 2 - end.top - end.height / 2;
  image.animate([
    {transform: `translate(${dx}px, ${dy}px) scale(${scale})`},
    {transform: 'translate(0, 0) scale(1)'}
  ], {duration: 380, easing: 'cubic-bezier(.2,.75,.25,1)'});
}

function configureWorkflowViewer(dialog, workflow) {
  let controls = dialog.querySelector('.enlarged-workflow-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'enlarged-workflow-controls';
    controls.innerHTML = '<button type="button" aria-label="Previous workflow slide"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button><span aria-live="polite"></span><button type="button" aria-label="Next workflow slide"><svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button>';
    dialog.append(controls);
    const buttons = controls.querySelectorAll('button');
    buttons[0].onclick = () => advanceEnlargedWorkflow(dialog, -1);
    buttons[1].onclick = () => advanceEnlargedWorkflow(dialog, 1);
    dialog.addEventListener('keydown', event => {
      if (dialog.workflow && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
        advanceEnlargedWorkflow(dialog, event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    dialog.addEventListener('close', () => {
      dialog.imageRequest = (dialog.imageRequest || 0) + 1;
      dialog.workflow = null;
      const video = dialog.querySelector('video');
      if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
      dialog.thumbnailFrame?.classList.remove('viewer-source-hidden');
      getViewerBackdrop().classList.remove('visible');
      getViewerBackdrop().hidden = true;
    });
  }
  dialog.workflow = workflow;
  dialog.classList.toggle('has-workflow-controls', Boolean(workflow));
  controls.hidden = !workflow;
  if (workflow) updateEnlargedWorkflowLabel(dialog);
}
function updateEnlargedWorkflowLabel(dialog) {
  const {title, index, slides} = dialog.workflow;
  dialog.querySelector('.enlarged-workflow-controls span').textContent =
    index === 0 ? title : 'Step ' + index + '/' + (slides.length - 1);
}
async function advanceEnlargedWorkflow(dialog, direction) {
  const workflow = dialog.workflow;
  if (!workflow || dialog.closing) return;
  workflow.index = (workflow.index + direction + workflow.slides.length) % workflow.slides.length;
  workflow.onChange(direction);
  updateEnlargedWorkflowLabel(dialog);
  const request = ++dialog.imageRequest;
  const incoming = new Image();
  incoming.src = workflow.slides[workflow.index];
  incoming.alt = workflow.title + (workflow.index ? ' — Step ' + workflow.index : '');
  await incoming.decode().catch(() => {});
  if (dialog.imageRequest !== request || !dialog.open) return;
  const image = dialog.querySelector('img, video');
  image.getAnimations().forEach(animation => animation.cancel());
  image.src = incoming.src;
  image.alt = incoming.alt;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    image.animate([
      {transform: `translateX(${direction * 35}px)`},
      {transform: 'translateX(0)'}
    ], {duration: 260, easing: 'ease-out'});
  }
}

function fittedImageBounds(image) {
  const box = image.getBoundingClientRect();
  const naturalWidth = image.videoWidth || image.naturalWidth || image.width;
  const naturalHeight = image.videoHeight || image.naturalHeight || image.height;
  const scale = Math.min(box.width / naturalWidth, box.height / naturalHeight);
  const width = naturalWidth * scale;
  const height = naturalHeight * scale;
  return {left: box.left + (box.width - width) / 2, top: box.top + (box.height - height) / 2, width, height};
}
async function closeImageViewer() {
  const dialog = document.querySelector('#lightbox');
  if (!dialog.open || dialog.closing) return;
  dialog.closing = true;
  getViewerBackdrop().classList.remove('visible');
  ++dialog.imageRequest;
  const image = dialog.querySelector('img, video');
  if (image.tagName === 'VIDEO') image.pause();
  const visibleTransform = getComputedStyle(image).transform;
  image.getAnimations().forEach(animation => animation.cancel());
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const source = dialog.thumbnail.isConnected ? dialog.thumbnail : dialog.thumbnailFrame.querySelector('img');
    const target = source ? fittedImageBounds(source) : null;
    const start = fittedImageBounds(image);
    const scale = target ? Math.min(target.width / start.width, target.height / start.height, 1) : 0.85;
    const dx = target ? target.left + target.width / 2 - start.left - start.width / 2 : 0;
    const dy = target ? target.top + target.height / 2 - start.top - start.height / 2 : 0;
    const animation = image.animate([
      {transform: visibleTransform},
      {transform: `translate(${dx}px, ${dy}px) scale(${scale})`}
    ], {duration: 340, easing: 'cubic-bezier(.22,.68,.25,1)', fill: 'forwards'});
    await animation.finished.catch(() => {});
    dialog.thumbnailFrame?.classList.remove('viewer-source-hidden');
    dialog.close();
    animation.cancel();
  } else { dialog.thumbnailFrame?.classList.remove('viewer-source-hidden'); dialog.close(); }
  dialog.closing = false;
}

function getViewerBackdrop() {
  let backdrop = document.querySelector('#image-viewer-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'image-viewer-backdrop';
    backdrop.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.onclick = closeImageViewer;
    document.body.append(backdrop);
  }
  return backdrop;
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.querySelector('#lightbox').open) {
    event.preventDefault();
    closeImageViewer();
  }
});
document.querySelector('.sidebar').addEventListener('click', event => {
  if (event.target.closest('a') && document.querySelector('#lightbox').open) closeImageViewer();
});

startAnimationPlayback();
