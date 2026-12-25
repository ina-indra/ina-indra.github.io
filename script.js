const skills={data:{title:'Starting with a question',text:'I like digging into data to understand what’s going on. SQL and Python help me sort through it, clean it up, and get it ready to use.',tags:['SQL','Python','R','Data pipelines','Data cleansing','Relational databases','Hadoop & Spark']},insight:{title:'Making sense of what I find',text:'Once I’ve found something interesting, I want to explain it clearly. I use models, dashboards, and writing to help people understand the results.',tags:['Power BI','Advanced Excel','Machine learning','Snap ML','Predictive analytics','Regression','Technical writing']},people:{title:'Getting there together',text:'I enjoy getting people involved and working out the details together, whether we’re welcoming new students or putting on an event.',tags:['Team leadership','Research','Agile','Six Sigma','Requirements gathering','Stakeholder engagement','Event planning']}};
const tabs=[...document.querySelectorAll('[data-skill]')];function selectTab(button){tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===button));t.tabIndex=t===button?0:-1});const s=skills[button.dataset.skill],panel=document.querySelector('#skill-content');panel.setAttribute('aria-labelledby',button.id);panel.replaceChildren();const title=document.createElement('h3'),text=document.createElement('p'),tags=document.createElement('div');title.textContent=s.title;text.textContent=s.text;tags.className='tags';s.tags.forEach(label=>{const span=document.createElement('span');span.textContent=label;tags.append(span)});panel.append(title,text,tags)}tabs.forEach((button,i)=>{button.addEventListener('click',()=>selectTab(button));button.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();selectTab(tabs[j]);tabs[j].focus()})});
const prompts={no:['It’s okay to be disappointed. When you’re ready, ask what you can take from this into your next try.','If you can, ask what you could do differently next time. Even one useful piece of feedback can help.','One rejection doesn’t erase what you know or what you’ve already done.'],lost:['You don’t need a five-year plan today. What’s one thing you’d like to find out more about?','What’s something you enjoyed doing recently? That might be a place to start.','Talk to someone who’s doing something you’re interested in. Ask how they got started.'],new:['Try a small version first. You can decide what to do next after that.','What could you learn from trying, even if it goes badly?','Being new at something is uncomfortable. It’s also how everyone starts.']};const counters={no:0,lost:-1,new:-1};document.querySelector('#redirect').addEventListener('click',()=>{const key=document.querySelector('#moment').value;counters[key]=(counters[key]+1)%prompts[key].length;document.querySelector('#prompt-text').textContent=prompts[key][counters[key]]});

const astraShots={home:{src:'assets/astra-home.png',alt:'Project Astra homepage introducing the learning platform',caption:'The front door to Astra. A place to start exploring.'},workshop:{src:'assets/astra-workshop.jpg',alt:'Astra car workshop showing the car raised on a lift',caption:'Trying things out in the 3D car workshop.'},learning:{src:'assets/astra-lesson-chat.png',alt:'Astra learning conversation with a mentor, shown in slide 10 of the Project Astra presentation',caption:'A learning conversation with the Astra mentor. Screenshot from my Project Astra presentation.'}};document.querySelectorAll('[data-shot]').forEach(button=>button.addEventListener('click',()=>{const shot=astraShots[button.dataset.shot];document.querySelector('#astra-shot').src=shot.src;document.querySelector('#astra-shot').alt=shot.alt;document.querySelector('#astra-full').href=shot.src;document.querySelector('#astra-caption').textContent=shot.caption;document.querySelectorAll('[data-shot]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))}));

document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#'+button.dataset.open).showModal();if(button.dataset.item)document.getElementById(button.dataset.open).querySelectorAll('.item-card')[Number(button.dataset.item)].click();document.body.classList.add('window-open')}));document.querySelectorAll('.gallery-window').forEach(dialog=>{dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.remove('window-open'));dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}})});

// Each gallery has an index and a single-item reading view.
function buildItemGallery(dialogId,items){const dialog=document.getElementById(dialogId),body=dialog.querySelector('.gallery-body'),heading=dialog.querySelector('.gallery-toolbar h2'),originalTitle=heading.textContent;const index=document.createElement('section');index.className='item-index';index.innerHTML='<p class="handwritten">choose what you’d like to see</p><p class="item-intro">Open a card for the story, pictures, and details.</p>';const grid=document.createElement('div');grid.className='item-grid';index.append(grid);const details=document.createElement('div');details.className='item-details';details.hidden=true;const back=document.createElement('button');back.type='button';back.className='item-back';back.textContent='Back to gallery';const content=document.createElement('div');content.className='item-content';details.append(back,content);let returnButton;function showIndex(){index.hidden=false;details.hidden=true;heading.textContent=originalTitle;body.scrollTop=0;if(returnButton)returnButton.focus()}back.addEventListener('click',showIndex);items.forEach(item=>{const article=document.createElement('article');article.className='single-item';article.hidden=true;item.nodes.forEach(node=>{if(node)article.append(node)});content.append(article);const button=document.createElement('button');button.type='button';button.className='item-card';if(item.image){const image=document.createElement('img');image.src=item.image;image.alt='';image.loading='lazy';button.append(image)}else{const art=document.createElement('span');art.className='item-card-art';art.textContent=item.note;button.append(art)}const copy=document.createElement('span');copy.className='item-card-copy';const title=document.createElement('strong');title.textContent=item.title;const description=document.createElement('span');description.textContent=item.description;const open=document.createElement('span');open.className='item-card-open';open.textContent='Take a look';copy.append(title,description,open);button.append(copy);grid.append(button);button.addEventListener('click',()=>{returnButton=button;index.hidden=true;details.hidden=false;content.querySelectorAll('.single-item').forEach(a=>a.hidden=a!==article);heading.textContent=item.title;body.scrollTop=0;back.focus()})});body.replaceChildren(index,details);dialog.addEventListener('close',showIndex);dialog.addEventListener('keydown',event=>{if(event.key==='Escape'&&!details.hidden){event.preventDefault();showIndex()}})}
const projectEntries=[...document.querySelectorAll('#projects-window .build-entry')];const datathon=document.querySelector('#projects-window #work .project');
function story(title,intro,photos){
  const section=document.createElement('section');
  section.className='photo-story';
  const heading=document.createElement('h3');
  heading.textContent=title;
  const copy=document.createElement('p');
  copy.textContent=intro;
  section.append(heading,copy);
  for(const [id,caption] of photos){
    const figure=document.createElement('figure');
    const link=document.createElement('a');
    link.href='assets/stories/'+id+'.webp';
    link.target='_blank';
    link.rel='noopener';
    const image=new Image();
    image.loading='lazy';
    image.alt=caption;
    image.src=link.href;
    const label=document.createElement('figcaption');
    label.textContent=caption;
    link.append(image);
    figure.append(link,label);
    section.append(figure);
  }
  return section;
}
function homeFest(){
  const section=story('HomeFest · October 31, 2026','For Homecoming, UT Dallas turned Lot J into HomeFest Avenue. Families stopped by for games, music, food and photo ops. Even Temoc sat down for a portrait.',[
    [58760,'An artist puts the finishing touches on Temoc’s grin while the little train waits behind the tent.']
  ]);
  const link=document.createElement('a');
  link.href='https://calendar.utdallas.edu/event/homefest-2026';
  link.textContent='HomeFest on the UT Dallas calendar ↗';
  link.target='_blank';
  link.rel='noopener';
  section.append(link);
  return section;
}
const dashboardStory=story('The dashboard in action','Two frames from our recorded IBM Z demo show how Team V12 Engines used historical shipment data to flag medical supplies at risk of arriving late.',[
  [15,'A shipment queue with details for the selected delivery.'],
  [32,'The trend view shows how the delay rate changes over time.'],
  [56066,'The IBM Z Datathon kickoff at UT Dallas.'],
  [56226,'Team V12 Engines working side by side during the datathon.']
]);
const lanStory=story('LAN of the Comets','At our SUAAB gaming night, the big screens made it easy to follow a match even without a controller. Here’s the view from the crowd and behind the scenes.',[
  [60381,'Students gather beneath two screens showing a replay.'],
  [60634,'A quick selfie with the SUAAB crew.'],
  [60392,'LAN sunglasses and a double peace sign.']
]);
const crewStory=story('Between events','Some of my favorite moments as Events Chair came when the team finally had a chance to sit down together.',[
  [60399,'Students settle in for an outdoor screening on the lawn.'],
  [60685,'Our table at the Student Union Fall Luncheon.'],
  [60629,'A boba break with the team.'],
  [60616,'One more selfie before we finished our drinks.']
]);
const podStory=story('The Advising Pod','Choosing classes gets easier when you can ask someone who has taken them. Our BALC Connections Team brought MSBA & AI Flex students together to talk through course choices and semester plans.',[
  [60301,'The BALC team on the stairs.'],
  [65380,'Our invitation to the MSBA & AI Flex Advising Pod.'],
  [65383,'Fall 2026 mentorship outreach on academic support and career planning.'],
  [65386,'Students and mentors meeting online for the Advising Pod.']
]);
const welcomeStory=story('Orientation at LeTourneau','As an orientation leader and peer advisor, I helped international students meet each other and find their way around a new campus.',[
  [65371,'A small group discussion during orientation.'],
  [65374,'Getting to know each other on a group outing.'],
  [65377,'Scenes from our welcome activities for new students.']
]);
buildItemGallery('projects-window',[
{title:'Starpath · Ad Astra',description:'My learning app, from Lovable to what I’m building next.',image:'assets/astra-home.png',nodes:[projectEntries[0]]},
{title:'Repuvance',description:'Learning to turn a website idea into a useful prototype.',note:'the details mattered',nodes:[projectEntries[1]]},
{title:'IBM Z Datathon',description:'Research, writing, and predicting health shipment delays with Team V12 Engines.',image:'assets/stories/56226.webp',nodes:[datathon,dashboardStory]}
]);
const campusLayout=document.querySelector('#campus-window .campus-layout'),snapshots=document.querySelector('#campus-window .campus-snapshots'),balc=document.querySelector('#campus-window .balc-note'),upcoming=document.querySelector('#campus-window .campus-next'),other=[...document.querySelectorAll('#campus-window .impact-grid>article')];
buildItemGallery('campus-window',[
{title:'SUAAB · Events Chair',description:'Campus-wide events for 600–700 attendees, including LAN of the Comets, HomeFest and Lantern Nights.',image:'assets/suaab-team.jpg',nodes:[campusLayout,lanStory,homeFest(),crewStory,snapshots]},
{title:'BALC · Connections Team',description:'Peer-to-peer mentorship, welcome mixers, and hackathons.',image:'assets/stories/60301.webp',nodes:[balc,podStory]},
{title:'Coming next semester',description:'Getting ready to help host a culture festival and a music festival.',note:'more to look forward to',nodes:[upcoming]},
{title:'EBIT Associates',description:'Finding practical ways to make the everyday work easier.',note:'small fixes, useful changes',nodes:[other[0]]},
{title:'Welcoming new students',description:'Orientation and student leadership at LeTourneau.',image:'assets/stories/65371.webp',nodes:[other[1],welcomeStory]}, {title:'HomeFest',description:'Homecoming at UT Dallas, with a portrait session for Temoc.',image:'assets/stories/58760.webp',nodes:[homeFest()]}
]);
