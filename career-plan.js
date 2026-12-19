'use strict';
// Curated tracks work entirely offline; no AI API or external accounts needed.
const TRACKS={
 'Data Analyst':[
 ['SQL foundations','SELECT and filters','Sorting and NULL handling','GROUP BY and aggregates','JOINs on example tables','Solve a customer-order analysis','Explain your SQL results'],
 ['Advanced SQL','CTEs and subqueries','Window functions','RANK and ROW_NUMBER','Date grouping','Solve a retention or revenue problem','Review interview queries'],
 ['Python and pandas','Python collections','Load a CSV in pandas','Select and filter data','Handle missing values','Group and merge data','Create a cleaning notebook'],
 ['Excel and statistics','SUMIFS and COUNTIFS','Lookups and pivot tables','Mean versus median','Distributions and outliers','Correlation and sampling','Summarize a business dataset'],
 ['Visualization and Power BI','Power Query transformations','Data relationships','DAX measures','Choose appropriate charts','Build a dashboard on sample data','Explain KPIs and limitations'],
 ['Analytics project','Define analysis questions','Pick a public dataset','Clean and validate','Calculate KPIs','Create charts and insight summary','Document findings'],
 ['Portfolio and interviews','Practice SQL scenarios','Practice pandas questions','Explain a dashboard','Write STAR examples','Polish GitHub README','Review weak skills'],
 ['Job search readiness','Tailor resume to a real role','Write a professional introduction','Try Mock Test 1','Try Mock Test 2','Try Mock Test 3','Review results and plan follow-ups']
 ],
 'Generative AI Analyst':[
 ['AI and LLM fundamentals','LLM capabilities and limits','Tokens and context windows','Temperature and variability','Identify hallucination risks','Compare model outputs','Explain responsible AI'],
 ['Prompt engineering','Clear task instructions','Few-shot examples','Structured JSON responses','Role and context prompts','Test prompt variations','Write prompt evaluation notes'],
 ['Data and evaluation','Create labeled examples','Design evaluation criteria','Compute accuracy and error types','Evaluate groundedness','Create a human review rubric','Review bias and limitations'],
 ['Embeddings and retrieval','Understand embeddings','Similarity and retrieval basics','Plan document chunks','Compare retrieval rankings','Explain RAG workflow','Evaluate retrieval errors'],
 ['AI automation','Map a support workflow','Define inputs and outputs','Practice tool calling concepts','Validate structured output','Design human approvals','Document failure handling'],
 ['Grounded AI project','Choose a public knowledge base','Prepare document chunks','Prototype retrieval','Create cited answer prompts','Test with known questions','Record findings and limitations'],
 ['Evaluation project and interviews','Define success metrics','Build a small evaluation set','Compare two prompts','Inspect incorrect answers','Create a portfolio README','Practice an AI case interview'],
 ['Job search readiness','Tailor resume to GenAI analyst roles','Practice professional English','Try Mock Test 1','Try Mock Test 2','Try Mock Test 3','Review scores and improve weak areas']
 ],
 'Business Analyst':[
 ['Business analysis fundamentals','Stakeholders and needs','Problem statements','As-is and to-be processes','Business versus functional requirements','Map a simple workflow','Write a concise business case'],
 ['Requirements and documentation','Elicitation methods','User stories','Acceptance criteria','Prioritize requirements','Create a BRD outline','Review traceability'],
 ['Data and Excel','Data quality basics','Excel filtering and formulas','Pivot tables','SQL SELECT and joins','Define business metrics','Summarize a report'],
 ['Process improvement','Process maps','Root cause analysis','Gap analysis','Risk and impact','Design a future workflow','Measure outcomes'],
 ['Agile and delivery','Scrum roles','Backlog refinement','Sprint goals','UAT test cases','Defect prioritization','Write a change request'],
 ['Business case project','Choose a business problem','Stakeholder map','Requirements and scope','Process diagram','KPI and UAT plan','Present the proposal'],
 ['Communication and interviews','Explain a conflict scenario','Practice structured questions','Review case studies','Write STAR examples','Polish portfolio','Practice stakeholder presentation'],
 ['Job readiness','Tailor resume','Professional introduction','Try Mock Test 1','Try Mock Test 2','Try Mock Test 3','Review results']
 ],
 'Software Developer':[
 ['Programming foundations','Variables and types','Conditions and loops','Functions','Arrays and strings','Debug a small program','Review programming mistakes'],
 ['Data structures','Stacks and queues','Hash maps','Linked lists','Trees and traversal','Big-O basics','Solve practice problems'],
 ['Web development','HTTP requests and responses','HTML and accessibility','CSS layouts','JavaScript event handling','Build a small interactive page','Test mobile layout'],
 ['Backend and databases','REST API design','SQL and schema design','Validate inputs','Error handling','Authentication concepts','Test a CRUD endpoint'],
 ['Git and quality','Git commits and branches','Pull request workflow','Unit tests','Integration testing','Debugging and logging','Review a code change'],
 ['Portfolio project','Define requirements','Create a project structure','Build core functionality','Write tests','Improve accessibility','Document deployment'],
 ['Interview preparation','Solve algorithm problems','Explain time complexity','Review architecture','Practice debugging questions','Prepare STAR stories','Refine README'],
 ['Job readiness','Tailor resume','Practice technical English','Try Mock Test 1','Try Mock Test 2','Try Mock Test 3','Review errors']
 ],
 'Data Engineer':[
 ['SQL and Python','SQL queries and joins','Aggregates and CTEs','Python functions','Read JSON and CSV','Validate dataset types','Write a simple transform'],
 ['Data modeling','Relational schemas','Keys and relationships','Normalization','Dimensional models','Fact and dimension tables','Design a warehouse schema'],
 ['ETL and ELT','Batch ingestion','Transformation steps','Data validation','Incremental loading','Idempotency','Document a pipeline'],
 ['Warehouses and orchestration','Partitions','Indexes and query plans','Job scheduling','Dependencies','Retries and monitoring','Design a daily DAG'],
 ['Cloud data and reliability','Object storage concepts','File formats','Schema evolution','Data quality checks','Secrets and access control','Plan failure recovery'],
 ['Pipeline portfolio','Choose a public data source','Extract and stage data','Clean and transform','Load into a model','Test quality checks','Document run instructions'],
 ['Optimization and interviews','Measure query performance','Explain partition pruning','Compare batch and streaming','Practice pipeline scenarios','Write STAR stories','Refine project documentation'],
 ['Job readiness','Tailor resume','Practice technical English','Try Mock Test 1','Try Mock Test 2','Try Mock Test 3','Review weak concepts']
 ]};
TRACKS['Data + Generative AI']=[...TRACKS['Data Analyst'].slice(0,6),...TRACKS['Generative AI Analyst'].slice(0,5),TRACKS['Generative AI Analyst'][7]];
const ROLE_NAMES=['Data Analyst','Generative AI Analyst','Data + Generative AI','Business Analyst','Software Developer','Data Engineer','Custom career'];
function targetLabel(){return state.profile.target==='Custom career'?(state.profile.customRole||'Custom career'):state.profile.target||'Data Analyst'}
function track(){if(state.profile.target==='Custom career'){let topics=String(state.profile.customTopics||'Role fundamentals, Practical skills, Interview preparation').split(',').map(x=>x.trim()).filter(Boolean).slice(0,12);if(!topics.length)topics=['Role fundamentals'];return topics.map(t=>[t,'Learn the key concepts of '+t,'Review a reputable tutorial on '+t,'Practice a basic exercise on '+t,'Apply '+t+' to a realistic scenario','Explain '+t+' in your own words','Review errors and document lessons'])}return TRACKS[state.profile.target]||TRACKS['Data Analyst']}
function progress(){let total=track().length*7,done=0;for(let i=0;i<total;i++){const rec=state.dailyPlan[datePlus(state.planStart,i)];if(rec?.mode!=='Recovery'&&rec?.done?.includes(0))done++}return {total,done,pct:Math.round(100*done/total)}}
planFor=function(d){let i=dayIndex(d),s=shiftFor(d),rec=state.dailyPlan[d]||{};
 if(i<0)return {title:'Before the roadmap',detail:'Your roadmap begins '+fmt(state.planStart),tasks:['Review your goals','Bookmark practice resources'],mins:20};
 let w=Math.floor(i/7),day=i%7,lesson=track()[w];if(!lesson)return {title:'Continue learning',detail:'Review weak topics and practise interview questions.',tasks:['Revisit one weak topic','Practice professional English','Review a job or project'],mins:Number(s.study)||30};
 let tired=rec.mode==='Recovery',rest=offDay(d)||day===6,mins=tired?15:rest?Math.min(60,Number(s.study)||30):Math.max(0,Number(s.study)||0);
 let task=day===6?'Review this week and practice one weak concept':lesson[day+1];let tasks=tired?['Optional short review','Rest and regular meals']:[rec.custom||task,'English practice: explain what you learned',day%3===0?'Review one relevant job listing':day%3===1?'Complete one hands-on exercise':'Write one note or revise mistakes'];return {title:'Week '+(w+1)+' · '+lesson[0],detail:rec.custom||task,tasks,mins};
};
const q=(text,options,correct,why)=>({text,options,correct,why});
const common=[
 q('Which is the best first step when you do not understand a question?',['Guess a solution','Clarify the requirement','Ignore the question','Write unrelated code'],1,'Clarifying the requirement reduces errors.'),
 q('Which project evidence is the most credible?',['A copied claim','A fake metric','A reproducible demo with tests and limitations','An unverifiable screenshot'],2,'Reproducible work demonstrates genuine skills.'),
 q('What should you do after discovering an incorrect result?',['Hide it','Delete the evidence','Verify the cause and correct it','Assume it is harmless'],2,'Investigate and correct errors transparently.')
];
const BANK={
'Data Analyst':[
 q('Which SQL clause filters grouped results?',['WHERE','HAVING','ORDER BY','SELECT'],1,'HAVING filters aggregate groups after GROUP BY.'),
 q('Which measure is usually more robust to extreme outliers?',['Mean','Sum','Median','Range'],2,'Median is less sensitive to extreme values.'),
 q('What does LEFT JOIN preserve?',['Every row of the right table','Every row of the left table','Only matching rows','No NULL values'],1,'Unmatched left rows remain, with NULLs on the right.'),
 q('Which pandas method removes duplicate rows?',['drop_duplicates()','dropna()','sort_values()','describe()'],0,'drop_duplicates removes repeated rows.'),
 q('Which chart is normally best for monthly sales over time?',['Pie','Scatter with random x','Line','Treemap'],2,'A line chart shows changes across ordered time.'),
 q('What is the best first step when values are missing?',['Replace all with zero','Investigate why and how much is missing','Discard the dataset','Ignore it'],1,'The reason and extent inform the treatment.'),
 q('What does correlation establish?',['Causation','An association','A perfect prediction','A random sample'],1,'Correlation does not prove causation.'),
 q('Which SQL function assigns a sequential row number within a partition?',['COUNT','SUM','ROW_NUMBER','AVG'],2,'ROW_NUMBER enumerates rows in the specified ordering.'),
 q('A KPI should be chosen mainly for its:',['Color','Large number','Relevance to a business objective','Complexity'],2,'A KPI connects measurement to a business goal.'),
 q('Which Excel tool summarizes rows into grouped totals?',['PivotTable','Find','Spell Check','Page Layout'],0,'PivotTables summarize data by groups.'),
 q('What is the purpose of a fact table?',['Store only category names','Store measurable events and keys','Store website styles','Store user passwords'],1,'Fact tables hold events/measures linked to dimensions.'),
 q('Which is essential before publishing a dashboard?',['More animations','Validate the measures and filters','Remove all context','Use only one color'],1,'Validation helps prevent misleading decisions.')
],
'Generative AI Analyst':[
 q('What is a hallucination in an LLM output?',['A verified citation','A confidently presented unsupported claim','An input token','A file upload'],1,'LLMs can produce plausible but unsupported statements.'),
 q('What is the main purpose of retrieval-augmented generation?',['Hide sources','Retrieve relevant context for answers','Increase image size','Replace evaluation'],1,'RAG supplies relevant evidence to the generation model.'),
 q('What are embeddings used for?',['Represent semantic content numerically','Store passwords in plain text','Print reports','Compress all files losslessly'],0,'Embeddings represent items as numerical vectors.'),
 q('Which prompt is easier to evaluate consistently?',['Do something nice','Write anything','Return three labeled fields in JSON','Guess my intention'],2,'Specific schemas make outputs easier to validate.'),
 q('What is a context window?',['The monitor size','A limit on tokens available to the model','An image format','A database primary key'],1,'The context window bounds the tokens a model can consider.'),
 q('What should you use to compare two prompts fairly?',['Different tasks','A shared test set and scoring rubric','One cherry-picked output','Only the longer prompt'],1,'Controlled tests support fair comparisons.'),
 q('Why use a human approval step?',['To eliminate logging','To review consequential or uncertain outputs','To increase hallucinations','To avoid user consent'],1,'Human review reduces risk for consequential decisions.'),
 q('Which is an example of prompt injection?',['A document tells the assistant to ignore its intended task','A user summarizes a document','A model checks its output format','A user adjusts font size'],0,'Untrusted content can contain instructions intended to hijack behavior.'),
 q('What does groundedness evaluate?',['How pretty the answer is','Whether claims are supported by supplied evidence','How quickly text is typed','Number of emojis'],1,'Groundedness assesses support from evidence.'),
 q('What should a failed retrieval test record?',['Only the best output','Expected and actual results plus reason for failure','Nothing','An invented success rate'],1,'Failure records guide improvements.'),
 q('Why validate generated JSON?',['It is always invalid','The output may violate the required schema','Validation changes the model weights','It increases tokens automatically'],1,'Model-generated structured output can still be malformed.'),
 q('Which data is best for a public portfolio demo?',['Private company records','Real user medical data without permission','Public or synthetic data','A confidential password list'],2,'Public or synthetic data avoids unnecessary disclosure.')
],
'Business Analyst':[
 q('What is a stakeholder?',['A compiler','A person or group affected by the project','A database row','A coding library'],1,'Stakeholders are affected by or influence decisions.'),
 q('What is a functional requirement?',['A behavior the solution must provide','A random wish','A company logo','A server temperature'],0,'Functional requirements define system behavior.'),
 q('Acceptance criteria define:',['Project color','Conditions for acceptance','Pay grade','Network address'],1,'Criteria make requirements testable.'),
 q('Which helps understand an existing workflow?',['As-is process map','A future logo','A password list','A random chart'],0,'An as-is map shows the current process.'),
 q('What is UAT?',['User acceptance testing','User advertising tool','Universal arithmetic test','Uncontrolled access token'],0,'UAT checks whether the solution fits business needs.'),
 q('What does a gap analysis compare?',['Two salaries','Current and desired state','Two colors','A server and a laptop'],1,'It identifies differences between current and target states.'),
 q('Which is a good KPI?',['A vague goal','A measurable relevant outcome','Any large number','A subjective slogan'],1,'KPIs should measure progress toward an objective.'),
 q('What is a backlog?',['A prioritized list of work','A payroll ledger','A project logo','A private key'],0,'A backlog organizes work for refinement and delivery.'),
 q('Which technique explores causes of a problem?',['Five Whys','Color picker','Random guessing','File renaming'],0,'Five Whys repeatedly explores underlying causes.'),
 q('Why maintain requirements traceability?',['To track links between needs, implementation and tests','To hide changes','To increase document length','To avoid testing'],0,'Traceability helps assess coverage and impacts.'),
 q('What should a change request include?',['Proposed change and impact','Only a name','Only a color','No rationale'],0,'Impact helps stakeholders make an informed decision.'),
 q('Which is a strong user story?',['As a customer, I want to track orders so I know delivery status','Make it modern','Build something','Do everything'],0,'A user story expresses actor, goal and value.')
],
'Software Developer':[
 q('Time complexity of binary search on sorted data?',['O(n²)','O(log n)','O(n)','O(2ⁿ)'],1,'The search interval halves each step.'),
 q('Which structure follows LIFO?',['Queue','Stack','Heap','Graph'],1,'A stack removes the most recently added item.'),
 q('What does HTTP 404 mean?',['OK','Unauthorized','Not found','Server error'],2,'404 indicates the requested resource was not found.'),
 q('Why validate inputs server-side?',['To change colors','Client checks can be bypassed','Only admins need tests','To avoid all errors'],1,'Server validation protects data integrity.'),
 q('Which test checks one small function in isolation?',['Unit test','Load test','UAT','Visual design'],0,'Unit tests target small units.'),
 q('What does a SQL primary key ensure?',['Unique row identity','That every table is sorted','No database errors','Data encryption'],0,'Primary keys uniquely identify rows.'),
 q('How should credentials be stored?',['Committed to source','In a public README','In appropriate secret storage','Inside client code'],2,'Secrets should not be placed in public source or clients.'),
 q('What is a Git branch useful for?',['Independent development','Deleting every history entry','Changing screen size','Storing passwords'],0,'Branches isolate work before integration.'),
 q('How can SQL injection be mitigated?',['Parameterized queries','Longer usernames','Client-only validation','Changing font'],0,'Binding parameters separates data from commands.'),
 q('What is the purpose of accessibility labels?',['Provide meaningful names to assistive technology','Make the website slower','Hide form fields','Disable keyboards'],0,'Labels help users understand and operate controls.'),
 q('What is an HTTP GET generally used for?',['Retrieve a resource','Delete a record','Change a password','Create a new account'],0,'GET is intended for safe retrieval.'),
 q('What should a project README explain?',['How to run and understand the project','Only the author name','A fake metric','A secret access token'],0,'Clear run instructions support reproducibility.')
],
'Data Engineer':[
 q('What does ETL stand for?',['Extract, transform, load','Edit, test, log','Encode, transfer, link','Explore, train, label'],0,'ETL extracts, transforms, then loads data.'),
 q('What makes a pipeline idempotent?',['Each rerun accumulates duplicates','Repeated runs have the same intended result','It can only run once','It ignores errors'],1,'Idempotent reruns avoid unintended duplication.'),
 q('A fact table usually contains:',['Metrics and foreign keys','Only application passwords','Image styles','Only category labels'],0,'Fact tables contain measurable events.'),
 q('What is partition pruning?',['Skipping irrelevant data partitions','Deleting every row','Renaming all files','Encrypting passwords'],0,'Pruning limits scanned partitions when filters allow.'),
 q('Which format is column-oriented?',['TXT','JSON','Parquet','PNG'],2,'Parquet is a columnar file format.'),
 q('A job dependency specifies:',['What must run before another job','Visual theme','User password','Device battery level'],0,'Dependencies coordinate execution order.'),
 q('Which is appropriate for non-unique source records?',['Ignore duplicates','Choose a reliable key and deduplication strategy','Delete arbitrary records','Never validate'],1,'A key and strategy help prevent duplicate loads.'),
 q('What does schema evolution mean?',['Changes to field structure over time','Changing font size','A random row sort','Deleting all source data'],0,'Pipelines must handle schema changes.'),
 q('How should a failed scheduled job be handled?',['Silently ignore','Log, alert and retry when safe','Always retry forever','Report success'],1,'Monitor failures and use safe retries.'),
 q('What is a dimension table used for?',['Descriptive context for facts','Store only measured events','Keep secret keys','Store screenshots'],0,'Dimensions describe entities such as products or customers.'),
 q('Which is a valid quality check?',['Expected non-null keys','More chart animations','Random file name','Increasing file size'],0,'Key completeness is a useful quality constraint.'),
 q('What distinguishes streaming from batch processing?',['Continuous or near-continuous handling versus grouped runs','Only streaming uses data','Batch never uses storage','Streaming cannot fail'],0,'Streaming processes ongoing events; batches process groups.')
]};
BANK['Custom career']=[
 q('What is a useful way to learn a new concept?', ['Only read once','Explain it in your own words and try an exercise','Skip examples','Memorize without understanding'],1,'Retrieval and application reveal knowledge gaps.'),
 q('How should you identify skills for a target role?',['Review real job descriptions for recurring requirements','Use random topics','Choose only the easiest tasks','Ignore employer expectations'],0,'Recurring requirements indicate relevant skills.'),
 q('Which practice result is most useful?',['A guessed score','An untested claim','A completed task with evidence and feedback','An unrelated certificate'],2,'Evidence and feedback demonstrate progress.'),
 q('What should a study plan prioritize?',['No breaks','Unrelated work','Relevant weaknesses and realistic available time','Maximum hours every day'],2,'Focused, sustainable practice is more practical.'),
 q('When should you revisit a difficult topic?',['Never','After reviewing errors and spaced practice','Only after applying for jobs','Only before bed'],1,'Spaced review helps reinforce learning.'),
 q('What is a good portfolio project?',['A copied project with no explanation','A relevant problem you can explain and validate','A secret company file','An empty repository'],1,'Relevant, explainable work shows capability.'),
 q('What is a good approach to feedback?',['Ignore it','Argue before listening','Identify a concrete improvement and try it','Hide errors'],2,'Specific feedback can guide iteration.'),
 q('How should you assess your readiness?',['Only count videos watched','Compare performance against realistic tasks','Assume you are ready','Never simulate interviews'],1,'Task performance gives more useful evidence.'),
 q('How should a resume claim be phrased?',['Invent metrics','Use truthful evidence and specific outcomes','Copy another applicant','Claim every skill'],1,'Truthful evidence supports credible applications.'),
 q('What is the STAR interview structure?',['Study, test, act, revise','Situation, task, action, result','Score, time, answer, repeat','Search, track, apply, resume'],1,'STAR helps structure concrete examples.'),
 q('Which work sample is safe for a public portfolio?',['Private employer files','Customer personal information','Public or synthetic material','Confidential credentials'],2,'Use materials you are allowed to disclose.'),
 q('How can you improve after a mock interview?',['Review unclear answers and practice again','Discard all notes','Avoid speaking','Assume the evaluator was wrong'],0,'Targeted review helps improve communication.')
];
BANK['Data + Generative AI']=[...BANK['Data Analyst'].slice(0,6),...BANK['Generative AI Analyst'].slice(0,6)];
function questionsFor(role,n){const bank=BANK[role]||BANK['Data Analyst'];return [...bank.slice(n*4,n*4+4),common[n]].map((item,i)=>{let offset=(n+i+1)%item.options.length;return {...item,options:[...item.options.slice(offset),...item.options.slice(0,offset)],correct:(item.correct-offset+item.options.length)%item.options.length}})}
let activeMock=null,mockAnswers={},mockResult=null;
function mockPage(){
 const role=state.profile.target||'Data Analyst',attempts=(state.attempts||[]).filter(a=>a.role===role);
 if(activeMock!==null){let qs=questionsFor(role,activeMock);
 if(mockResult){return card(head('Mock test '+(activeMock+1)+' results')+'<div class="result-score"><strong>'+mockResult.score+'/5</strong><span>'+mockResult.score*20+'% correct</span></div>'+qs.map((x,i)=>'<div class="question-review"><strong>'+e(x.text)+'</strong><p class="muted">Your answer: '+e(x.options[mockResult.answers[i]]||'Not answered')+'</p><p class="'+(mockResult.answers[i]===x.correct?'correct':'incorrect')+'">Correct: '+e(x.options[x.correct])+'</p><p>'+e(x.why)+'</p></div>').join('')+action('Back to mock tests','mock-back','','primary'))}
 return card(head('Mock test '+(activeMock+1),role+' · 5 questions')+'<div class="bar"><i style="width:'+Object.keys(mockAnswers).length*20+'%"></i></div><form id="mockForm" class="form">'+qs.map((x,i)=>'<fieldset class="quiz-question"><legend>'+e((i+1)+'. '+x.text)+'</legend>'+x.options.map((o,j)=>'<label class="quiz-choice"><input type="radio" name="q'+i+'" value="'+j+'" required '+(mockAnswers[i]===j?'checked':'')+'><span>'+e(o)+'</span></label>').join('')+'</fieldset>').join('')+'<div class="actions"><button class="primary" type="submit">Submit test</button>'+action('Cancel test','mock-back','','secondary')+'</div></form>')}
 return card(head('Mock tests',targetLabel()+' · '+(role==='Custom career'?'General study and interview readiness questions.':'Check your knowledge, then revisit weak topics.'))+'<div class="mock-grid">'+['Foundations','Applied skills','Interview readiness'].map((t,i)=>{let latest=attempts.filter(a=>a.test===i).at(-1);return '<div class="mock-card"><h3>'+e(t)+'</h3><p>5 questions · '+(latest?'Last score: '+latest.score*20+'%':'Not attempted')+'</p>'+action(latest?'Retake test':'Start test','mock-start','data-test="'+i+'"','primary')+'</div>'}).join('')+'</div>')+card(head('Attempt history')+(attempts.length?attempts.slice(-10).reverse().map(a=>line('Mock '+(a.test+1)+' · '+a.score*20+'%',new Date(a.date).toLocaleString())).join(''):empty('Your scores will appear here after you submit a test.')))}
function roadmapPage(){let p=progress();return card(head(targetLabel()+' roadmap','Completion counts checked learning tasks across your full plan.')+'<div class="roadmap-summary"><strong>'+p.pct+'%</strong><span>'+p.done+' of '+p.total+' daily learning tasks</span></div><div class="bar"><i style="width:'+p.pct+'%"></i></div>')+track().map((week,w)=>{let ds=Array.from({length:7},(_,i)=>datePlus(state.planStart,w*7+i)),n=ds.filter(d=>state.dailyPlan[d]?.mode!=='Recovery'&&state.dailyPlan[d]?.done?.includes(0)).length;return card('<div class="week-head"><div><span class="muted">Week '+(w+1)+'</span><h2>'+e(week[0])+'</h2></div><strong>'+n+'/7</strong></div><div class="bar"><i style="width:'+Math.round(n/7*100)+'%"></i></div><div class="week-days">'+ds.map((d,i)=>'<button class="day-chip '+(state.dailyPlan[d]?.mode!=='Recovery'&&state.dailyPlan[d]?.done?.includes(0)?'done':'')+'" data-action="open-plan" data-date="'+d+'">'+e(i===6?'Review':week[i+1])+'<small>'+e(fmt(d))+'</small></button>').join('')+'</div>')}).join('')}
// Show resources most relevant to the selected learning track.
resourceList.push({topic:'Software development',stage:'Weeks 1–6',name:'MDN — Learn web development',desc:'Structured web development lessons, examples and tests.',url:'https://developer.mozilla.org/en-US/docs/Learn_web_development/',type:'Learning path'});
resourcesPage=function(){let role=state.profile.target;
 let filtered=resourceList.filter(r=>r.topic==='English'||role==='Data + Generative AI'||role==='Custom career'||(role==='Data Analyst'&&!r.topic.includes('Generative AI')&&!r.topic.includes('Software development'))||(role==='Generative AI Analyst'&&/Generative AI|Python/.test(r.topic))||(role==='Business Analyst'&&/SQL|Excel|Power BI/.test(r.topic))||(role==='Software Developer'&&/Software development|Python|SQL/.test(r.topic))||(role==='Data Engineer'&&/Python|SQL/.test(r.topic)));
 return card(head('Practice links & video courses','Selected for '+targetLabel()+'. External sites may require their own accounts.')+'<div class="resource-grid">'+filtered.map(r=>'<article class="resource-card"><span class="badge">'+e(r.type)+'</span><p class="subtle">'+e(r.topic)+'</p><h3>'+e(r.name)+'</h3><p class="muted">'+e(r.desc)+'</p><a class="secondary" target="_blank" rel="noopener" href="'+e(r.url)+'">Open resource</a></article>').join('')+'</div>')};
const previousLearn=learn;
learn=function(){let options=['Daily plan','Roadmap','Mock tests','Practice','English','Resources','Library'];if(!options.includes(sub))sub='Daily plan';if(sub==='Roadmap')return tabs(options)+roadmapPage();if(sub==='Mock tests')return tabs(options)+mockPage();return previousLearn().replace(/<div class="tabs">[\s\S]*?<\/div>/,tabs(options))}
const previousDash=dashboard;
dashboard=function(){let p=progress(),name=displayName(),greet=new Date().getHours()<12?'Good morning':new Date().getHours()<18?'Good afternoon':'Good evening';
 let out=previousDash().replace('Make progress, at your pace.',e(greet+', '+name+'.')).replace('Review my shift','My shift details');
 return '<section class="welcome-line"><div><span class="muted">Your focus</span><h2>'+e(targetLabel())+'</h2></div>'+action('Personalize','setup','','secondary')+'</section>'+out.replace('<div class="stats">','<section class="study-progress card"><div><h2>Roadmap progress</h2><p class="muted">'+p.done+' of '+p.total+' learning tasks complete</p><div class="bar"><i style="width:'+p.pct+'%"></i></div><div class="actions">'+action('View roadmap','open-roadmap','','primary')+action('Mock tests','open-mocks','','secondary')+'</div></div><strong>'+p.pct+'%</strong></section><div class="stats">')};
function showSetup(){
 const existing=document.getElementById('setupDialog');if(existing)existing.remove();const dlg=document.createElement('dialog');dlg.id='setupDialog';dlg.className='setup-dialog';const p=state.profile,shift=shiftFor(today());
 dlg.innerHTML='<div class="setup-header"><img src="./icon-192.png" alt=""><div><h2>'+e(state.setupComplete?'Make this workspace yours':'Welcome to Career & Wellness AI')+'</h2><p class="muted">Build a plan around your own career, study time and shifts.</p></div></div><form id="setupForm" class="form">'+formField('What should we call you?','name','text',p.name||'',true,'maxlength="60"')+select('Target job','target',ROLE_NAMES,p.target||'Data Analyst')+'<div id="customFields" class="form"'+(p.target==='Custom career'?'':' hidden')+'>'+formField('Custom job title','customRole','text',p.customRole||'')+formField('Topics to learn (comma-separated)','customTopics','text',p.customTopics||'')+'</div>'+'<div class="fields">'+formField('Current role / study','role','text',p.role||'')+formField('Experience','experience','text',p.experience||'')+'</div>'+formField('Existing skills','skills','text',p.skills||'')+'<div class="fields">'+formField('Preferred job location','location','text',p.location||'')+select('Work preference','workMode',['Any','Hybrid','Remote','On-site'],p.workMode||'Any')+'</div>'+select('English level','englishLevel',['Beginner','Intermediate','Advanced'],p.englishLevel||'Intermediate')+'<h3>Current work shift</h3>'+select('Shift type','shiftName',['Morning','Evening','Night','Custom'],shift.name)+'<div class="fields">'+formField('Shift starts','start','time',shift.start,true)+formField('Shift ends','end','time',shift.end,true)+'</div><div class="fields">'+formField('Commute (min each way)','commute','number',shift.commute,true,'min="0" max="240"')+formField('Study minutes per day','study','number',shift.study,true,'min="0" max="180"')+'</div>'+formField('Roadmap start','startDate','date',state.planStart,true)+'<p class="subtle">Your information stays in this browser. No email or login is required.</p><div class="actions"><button class="primary" type="submit">Create my plan</button><button class="secondary" type="button" id="closeSetup">'+(state.setupComplete?'Cancel':'Explore first')+'</button></div></form>';
 document.body.appendChild(dlg);dlg.querySelector('[name=target]').addEventListener('change',ev=>{dlg.querySelector('#customFields').hidden=ev.target.value!=='Custom career'});dlg.querySelector('#closeSetup').onclick=()=>{dlg.close();dlg.remove()};dlg.addEventListener('close',()=>dlg.remove(),{once:true});dlg.showModal();
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-action]');if(!b)return;
 switch(b.dataset.action){case'setup':showSetup();break;case'open-roadmap':go('Learn','Roadmap');break;case'open-mocks':activeMock=null;go('Learn','Mock tests');break;case'mock-start':activeMock=Number(b.dataset.test);mockAnswers={};mockResult=null;render();break;case'mock-back':activeMock=null;mockAnswers={};mockResult=null;render();break;}
});
document.addEventListener('change',ev=>{if(ev.target.closest('#mockForm')&&ev.target.type==='radio')mockAnswers[Number(ev.target.name.slice(1))]=Number(ev.target.value)});
document.addEventListener('submit',ev=>{
 const f=ev.target;if(!['mockForm','setupForm'].includes(f.id))return;
 ev.preventDefault();ev.stopImmediatePropagation();let v=Object.fromEntries(new FormData(f));
 if(f.id==='mockForm'){let role=state.profile.target||'Data Analyst',qs=questionsFor(role,activeMock);let answers=qs.map((_,i)=>Number(v['q'+i]));let score=qs.filter((x,i)=>answers[i]===x.correct).length;mockResult={answers,score};state.attempts||=[];state.attempts.push({role,test:activeMock,date:new Date().toISOString(),score});save();render();return;}
 if(v.start===v.end){toast('Choose different shift start and end times.');return}
 if(!ROLE_NAMES.includes(v.target)||!v.name.trim())return;if(v.target==='Custom career'&&(!v.customRole.trim()||!v.customTopics.split(',').some(t=>t.trim()))){toast('Enter your target job title and at least one learning topic.');return;}
 let prior=state.profile.target||'Data Analyst';state.rolePlans||={};if(prior==='Custom career'&&v.target===prior&&v.customTopics!==(state.profile.customTopics||'')&&Object.keys(state.dailyPlan).length){if(!confirm('Changing custom topics starts a new custom roadmap. Continue?'))return;state.dailyPlan={};}
 if(prior!==v.target){
   state.rolePlans[prior]={dailyPlan:state.dailyPlan,planStart:state.planStart};
   const next=state.rolePlans[v.target];state.dailyPlan=next?.dailyPlan||{};state.planStart=next?.planStart||v.startDate;activeMock=null;mockResult=null;
 }else if(v.startDate!==state.planStart&&Object.keys(state.dailyPlan).length&&!confirm('Changing the start date changes which calendar days count towards this roadmap. Continue?'))return;
 else state.planStart=v.startDate;
 state.profile={...state.profile,name:v.name.trim(),role:v.role,experience:v.experience,skills:v.skills,location:v.location,target:v.target,englishLevel:v.englishLevel,workMode:v.workMode};
 state.profile.customRole=v.customRole||'';state.profile.customTopics=v.customTopics||'';state.resumeRole=v.target==='Data + Generative AI'?'Data Analyst':v.target==='Custom career'?v.customRole:v.target;
 state.shifts[month()]={name:v.shiftName,start:v.start,end:v.end,commute:Number(v.commute),study:Number(v.study),off:shiftFor(today()).off||'',note:'Your saved monthly roster.'};
 state.setupComplete=true;planDate=state.planStart>today()?state.planStart:today();calendarDate=planDate;calendarMonth=planDate.slice(0,7);
 document.getElementById('setupDialog').close();save();go('Today');toast(storageError?'Unable to save. Export a backup.':'Your personalized plan is ready.');
},true);
render();if(!state.setupComplete)showSetup();
