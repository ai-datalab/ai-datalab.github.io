import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t}from"./createLucideIcon-BXuy7Wl9.js";import{A as n,Dt as r,K as i,Nt as a,Ot as o,St as s,Z as c,_ as l,d as u,h as d,j as f,jt as p,k as m,kt as h,nt as g,st as _,t as v,vt as y}from"./utils-BNrCx5p8.js";import{a as b,i as x,n as S,r as C,t as w}from"./report-panels-bwhlLoD6.js";import{n as ee}from"./theme.context-CTUe5Kl5.js";import{t as T}from"./dist-Ahf9G91N.js";import{d as E,u as D}from"./filter-profiles-CDTsgEcB.js";import{r as O}from"./query-scheduler-BL26YQ5C.js";import{i as te}from"./stage-filter.context-BzKWF4ea.js";import{b as ne,c as re,x as ie}from"./root-nsYLblnc.js";import{a as k,i as A,n as j,r as M}from"./vega-visual-CIQVuWi4.js";import{t as ae}from"./section-GdvWvtiD.js";import{a as oe,c as N,i as se,r as P,t as ce}from"./tree-grid-hf0dFT4J.js";import{a as le,n as ue,r as de}from"./heat-nayCyTEu.js";import{n as fe,t as pe}from"./source-states-C0S7Vy-_.js";import{r as F,t as me}from"./use-table-query-ChM7V_sI.js";import{n as he,r as I}from"./color-scale-DTyjSAgS.js";import{n as L,r as ge,t as _e}from"./headline-CgtUN0i8.js";import{a as ve,i as R,n as z,r as B,t as V}from"./model-text-BHTCxKnW.js";import{t as H}from"./not-filtered-hint-DLxgqypm.js";import{t as U}from"./choice-menu-DhJ5YPpV.js";import{t as ye}from"./grade-mark-BfdsInog.js";var W=e(t(),1),be=`// The page's own slicer choices: the dates the model holds, the departments\r
// and agents with conversations, and bounded non-org grouping eligibility.\r
// Org grouping scans are deferred until the grouping menu is opened.\r
EVALUATE\r
VAR _first = MIN('Agent Performance'[InteractionDate])\r
VAR _last = MAX('Agent Performance'[InteractionDate])\r
RETURN\r
UNION(\r
    ROW("Kind", "First date", "Value", FORMAT(_first, "yyyy-MM-dd"), "Sort", 0),\r
    ROW("Kind", "Last date", "Value", FORMAT(_last, "yyyy-MM-dd"), "Sort", 0),\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS('Chat + Agent Org Data'[Organization], "@Conversations", [Total Conversations]),\r
            'Chat + Agent Org Data'[Organization] <> ""\r
        ),\r
        "Kind", "Department", "Value", 'Chat + Agent Org Data'[Organization], "Sort", [@Conversations]\r
    ),\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS('Agent Performance'[BotFriendlyName], "@Conversations", [Total Conversations]),\r
            'Agent Performance'[BotFriendlyName] <> ""\r
        ),\r
        "Kind", "Agent", "Value", 'Agent Performance'[BotFriendlyName], "Sort", [@Conversations]\r
    ),\r
    __GROUP_COUNTS__\r
)\r
ORDER BY [Kind] ASC, [Sort] DESC, [Value] ASC`,xe=`// Viewer-compatible attribute inventory from the Evaluator's row bridge.\r
EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        VALUES('Org Attribute Source'[Attribute]),\r
        LEN(TRIM('Org Attribute Source'[Attribute])) > 0\r
    ),\r
    "Column", 'Org Attribute Source'[Attribute]\r
)\r
`,Se=`ROW(\r
    "Kind", "Group by",\r
    "Value", __ID__,\r
    "Sort", COUNTROWS(\r
        TOPN(\r
            2,\r
            FILTER(\r
                CALCULATETABLE(\r
                    SUMMARIZECOLUMNS(__COLUMN__, "@Conversations", [Total Conversations])\r
                    __ATTRIBUTE_FILTER__\r
                ),\r
                NOT ISBLANK(__COLUMN__) &&\r
                LEN(TRIM(CONVERT(__COLUMN__, STRING))) > 0 &&\r
                [@Conversations] > 0\r
            ),\r
            __COLUMN__, ASC\r
        )\r
    )\r
)\r
`,G=[{id:`agent`,label:`Agent`,column:`'Agent Performance'[BotFriendlyName]`},{id:`theme`,label:`Topic theme`,column:`'Agent Performance'[Topic Theme]`},{id:`topic`,label:`Topic`,column:`'Agent Performance'[Topic (resolved)]`,humanize:!0}],Ce={Organization:{id:`department`,label:`Department`},JobTitle:{id:`job-title`,label:`Job title`},officeLocation:{id:`office`,label:`Office`},country:{id:`country`,label:`Country`},usageLocation:{id:`usage-location`,label:`Usage location`},companyName:{id:`company`,label:`Company`},Function:{id:`function`,label:`Function`},Location:{id:`location`,label:`Location`}};function we(e){let t={__ID__:h(e.id),__COLUMN__:e.column,__ATTRIBUTE_FILTER__:e.attribute===void 0?``:`, ${Te(e)}`};return Se.replace(/__ID__|__COLUMN__|__ATTRIBUTE_FILTER__/g,e=>t[e]).trim()}function Te(e){return p(`'Org Attribute Source'[Attribute]`,e.attribute===void 0?[]:[e.attribute])}function Ee(){return{connection:`ae`,filters:E,query:xe}}function De(e){let t=(t=>e.columns.findIndex(e=>e.name===`[${t}]`))(`Column`);return s(e.rows.flatMap(e=>typeof e[t]==`string`?[{column:e[t],cardinality:2,maxLength:void 0}]:[])).map(e=>({...Object.hasOwn(Ce,e)?Ce[e]:{id:`org:${e}`,label:y(e).label},column:`'Org Attribute Source'[Value]`,attribute:e}))}var Oe={"[Kind]":{name:`Kind`,displayName:`Kind`},"[Value]":{name:`Value`,displayName:`Value`},"[Sort]":{name:`Sort`,displayName:`Conversations`,format:`#,0`}};function ke(){return{connection:`ae`,filters:E,query:be.replace(`__GROUP_COUNTS__`,()=>G.map(we).join(`,
    `)),columnMetadata:Oe}}function Ae(e){let t={firstDate:void 0,lastDate:void 0,departments:[],agents:[],groupCounts:{}},[n,r,i]=[`Kind`,`Value`,`Sort`].map(t=>e.columns.findIndex(e=>e.name===t));for(let a of e.rows){let e=typeof a[r]==`string`?a[r].trim():``,o=typeof a[i]==`number`?a[i]:0;if(e)switch(a[n]){case`First date`:t.firstDate=e;break;case`Last date`:t.lastDate=e;break;case`Department`:t.departments.push({value:e,label:e,count:o});break;case`Agent`:t.agents.push({value:e,label:e,count:o});break;case`Group by`:t.groupCounts[e]=o}}return t}function je(e){return e.firstDate!==void 0||e.agents.length>0}function Me(e,t=[]){let n=t.filter(e=>e.id===`department`),r=t.filter(e=>e.id!==`department`);return[G[0],...n,...G.slice(1),...r].filter(t=>t.attribute!==void 0||(e[t.id]??0)>=2)}var Ne={preset:`all`,department:void 0,agent:void 0};function Pe(e,t){let n=t?.firstDate,r=t?.lastDate;if(e!==`all`&&n&&r)return c(n,r).includes(e)?_(e,n,r):void 0}function Fe(e,t){let n=[],r=Pe(e.preset,t);return r&&n.push(o(`'Calendar'[Date]`,r.from,r.to)),e.department&&n.push(p(`'Chat + Agent Org Data'[Organization]`,[e.department])),e.agent&&n.push(p(`'Agent Performance'[BotFriendlyName]`,[e.agent])),n}var Ie=`// Every headline rate for each group of the chosen Group by column, largest\r
// first. The app fills in a model-owned grouping or a discovered org column.\r
EVALUATE\r
VAR _groups =\r
    SUMMARIZECOLUMNS(\r
        __GROUP__,\r
        "@Conversations", [Total Conversations],\r
        "@People", [Unique Users],\r
        "@Resolution", [Resolution Rate],\r
        "@Failure", [True Failure Rate],\r
        "@Unintended", [Unintended Escalation Rate],\r
        "@Abandoned", [Abandonment Rate],\r
        "@CSAT", [Turn CSAT %],\r
        "@Errors", [Session Error Rate],\r
        "@Response", [Median Response Time (sec)]\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    FILTER(_groups, [@Conversations] > 0),\r
    "Group", __GROUP__,\r
    "Conversations", [@Conversations],\r
    "People", [@People],\r
    "Resolution Rate", [@Resolution],\r
    "True Failure Rate", [@Failure],\r
    "Unintended Escalation Rate", [@Unintended],\r
    "Abandonment Rate", [@Abandoned],\r
    "CSAT", [@CSAT],\r
    "Error Rate", [@Errors],\r
    "Median Response", [@Response]\r
)\r
ORDER BY [Conversations] DESC, [Group] ASC`,Le=`// The ten error codes behind the most errors, and whose fault each one is.\r
EVALUATE\r
VAR _codes =\r
    SUMMARIZECOLUMNS(\r
        'Agent Errors'[error_code],\r
        'Agent Errors'[Error Source],\r
        "@Errors", [Total Errors]\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    TOPN(10, FILTER(_codes, [@Errors] > 0), [@Errors], DESC, 'Agent Errors'[error_code], ASC),\r
    "Error Code", 'Agent Errors'[error_code],\r
    "Source", 'Agent Errors'[Error Source],\r
    "Errors", [@Errors]\r
)\r
ORDER BY [Errors] DESC, [Error Code] ASC`,Re={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Error Code`,type:`nominal`,title:null,sort:{field:`Errors`,op:`sum`,order:`descending`}},x:{field:`Errors`,type:`quantitative`,title:`Errors`},color:{field:`Source`,type:`nominal`,title:null,legend:{orient:`top`,direction:`horizontal`}},tooltip:[{field:`Error Code`,type:`nominal`,title:`Error`},{field:`Source`,type:`nominal`,title:`Cause`},{field:`Errors`,type:`quantitative`,title:`Errors`,format:`,.0f`}]}},ze=`// The Performance stage's headline figures and the model's own verdicts.\r
// Column names match the by-group query so this row doubles as its total.\r
EVALUATE\r
ROW(\r
    "Conversations", [Total Conversations],\r
    "People", [Unique Users],\r
    "Conversations Per Person", [Conversations per User],\r
    "Resolution Rate", [Resolution Rate],\r
    "Implied Success", [Implied Success %],\r
    "True Failure Rate", [True Failure Rate],\r
    "Failing Conversations", [Failing Conversations],\r
    "Hours Lost", [Est Hours Lost],\r
    "Unintended Escalation Rate", [Unintended Escalation Rate],\r
    "Intended Share", [Intended Share of Escalations],\r
    "Abandonment Rate", [Abandonment Rate],\r
    "CSAT", [Turn CSAT %],\r
    "Thumbs Up", [Turn Thumbs Up],\r
    "Thumbs Down", [Turn Thumbs Down],\r
    "Error Rate", [Session Error Rate],\r
    "Median Response", [Median Response Time (sec)],\r
    "Slow Replies", [Replies Over 10s %],\r
    "Reporting Window", [⭐ Reporting Window],\r
    "Verdict Performance", [⭐ Verdict: Performance],\r
    "Verdict Quality", [⭐ Verdict: Quality],\r
    "Verdict Adoption", [⭐ Verdict: Adoption],\r
    "Focus Agent", [⭐ Focus 1: Weakest Agent],\r
    "Focus Knowledge", [⭐ Focus 2: Knowledge Gap],\r
    "Focus Give Up", [⭐ Focus 3: Where Users Give Up],\r
    "Escalation Verdict", [⭐ Escalation Verdict],\r
    "Error Story", [Error Story (Live)],\r
    "Response Read", [◆ Response Read]\r
)`,Be=`// How conversations ended, week by week. Weeks start on Monday. The model's\r
// outcome names are reworded here so every chart on the page uses the same.\r
EVALUATE\r
VAR _daily =\r
    ADDCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Calendar'[Date],\r
            'Agent Performance'[Outcome (Detailed)],\r
            "@Conversations", [Total Conversations]\r
        ),\r
        "@WeekStart", 'Calendar'[Date] - WEEKDAY('Calendar'[Date], 2) + 1\r
    )\r
VAR _weeks =\r
    GROUPBY(\r
        _daily,\r
        [@WeekStart],\r
        'Agent Performance'[Outcome (Detailed)],\r
        "@Conversations", SUMX(CURRENTGROUP(), [@Conversations])\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    FILTER(_weeks, [@Conversations] > 0),\r
    "Week Start", [@WeekStart],\r
    "Outcome",\r
        SWITCH(\r
            'Agent Performance'[Outcome (Detailed)],\r
            "Escalated - Intended", "Escalated by design",\r
            "Escalated - Unintended", "Escalated after an error",\r
            'Agent Performance'[Outcome (Detailed)]\r
        ),\r
    "Outcome Order",\r
        SWITCH(\r
            'Agent Performance'[Outcome (Detailed)],\r
            "Resolved", 1,\r
            "Escalated - Intended", 2,\r
            "Escalated - Unintended", 3,\r
            "Abandoned", 4,\r
            5\r
        ),\r
    "Conversations", [@Conversations]\r
)\r
ORDER BY [Week Start] ASC, [Outcome Order] ASC`,Ve={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},transform:[{calculate:`toDate(datum['Week Start'])`,as:`Week Date`},{calculate:`time(datum['Week Date'])`,as:`Week Order`},{calculate:`timeFormat(datum['Week Date'], '%-d %b')`,as:`Week`},{joinaggregate:[{op:`sum`,field:`Conversations`,as:`Week Total`}],groupby:[`Week Start`]},{calculate:`datum['Conversations'] / datum['Week Total']`,as:`Share`}],encoding:{x:{field:`Week`,type:`ordinal`,title:null,sort:{field:`Week Order`,op:`min`,order:`ascending`},axis:{labelAngle:0,labelOverlap:`greedy`}},y:{field:`Conversations`,type:`quantitative`,title:`Conversations`,stack:`zero`},color:{field:`Outcome`,type:`nominal`,title:null,sort:[`Resolved`,`Escalated by design`,`Escalated after an error`,`Abandoned`],legend:{orient:`top`,direction:`horizontal`,labelLimit:240}},order:{field:`Outcome Order`,type:`quantitative`,sort:`ascending`},tooltip:[{field:`Week Date`,type:`temporal`,title:`Week starting`,format:`%d %b %Y`},{field:`Outcome`,type:`nominal`,title:`Ended`},{field:`Conversations`,type:`quantitative`,title:`Conversations`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share of the week`,format:`.0%`}]}},K={"[Conversations]":{name:`Conversations`,displayName:`Conversations`,format:`#,0`},"[People]":{name:`People`,displayName:`People`,format:`#,0`},"[Conversations Per Person]":{name:`Conversations Per Person`,displayName:`Conversations per person`,format:`0.0`},"[Resolution Rate]":{name:`Resolution Rate`,displayName:`Resolved`,format:l},"[Implied Success]":{name:`Implied Success`,displayName:`Implied success`,format:l},"[True Failure Rate]":{name:`True Failure Rate`,displayName:`Failed`,format:l},"[Failing Conversations]":{name:`Failing Conversations`,displayName:`Failing conversations`,format:`#,0`},"[Hours Lost]":{name:`Hours Lost`,displayName:`Hours lost`,format:d},"[Unintended Escalation Rate]":{name:`Unintended Escalation Rate`,displayName:`Escalated after an error`,format:l},"[Intended Share]":{name:`Intended Share`,displayName:`Escalations by design`,format:l},"[Abandonment Rate]":{name:`Abandonment Rate`,displayName:`Abandoned`,format:l},"[CSAT]":{name:`CSAT`,displayName:`Satisfaction`,format:l},"[Thumbs Up]":{name:`Thumbs Up`,displayName:`Thumbs up`,format:`#,0`},"[Thumbs Down]":{name:`Thumbs Down`,displayName:`Thumbs down`,format:`#,0`},"[Error Rate]":{name:`Error Rate`,displayName:`Hit an error`,format:l},"[Median Response]":{name:`Median Response`,displayName:`Median reply`,format:`0.0`},"[Slow Replies]":{name:`Slow Replies`,displayName:`Replies over 10s`,format:l},"[Reporting Window]":{name:`Reporting Window`,displayName:`Reporting window`},"[Verdict Performance]":{name:`Verdict Performance`,displayName:`Performance`},"[Verdict Quality]":{name:`Verdict Quality`,displayName:`Quality`},"[Verdict Adoption]":{name:`Verdict Adoption`,displayName:`Adoption`},"[Focus Agent]":{name:`Focus Agent`,displayName:`Weakest agent`},"[Focus Knowledge]":{name:`Focus Knowledge`,displayName:`Knowledge gap`},"[Focus Give Up]":{name:`Focus Give Up`,displayName:`Where people give up`},"[Escalation Verdict]":{name:`Escalation Verdict`,displayName:`Escalations`},"[Error Story]":{name:`Error Story`,displayName:`Errors`},"[Response Read]":{name:`Response Read`,displayName:`Reply speed`}};function He(){return{connection:`ae`,filters:D,query:ze,columnMetadata:K}}var Ue={"[Week Start]":{name:`Week Start`,displayName:`Week starting`,format:`dd mmm yyyy`},"[Outcome]":{name:`Outcome`,displayName:`Ended`},"[Outcome Order]":{name:`Outcome Order`,displayName:`Order`,format:`#,0`},"[Conversations]":{name:`Conversations`,displayName:`Conversations`,format:`#,0`}};function We(){return{connection:`ae`,filters:D,query:Be,columnMetadata:Ue,vegaLiteSpec:Ve}}var Ge=[`Resolved`,`Escalated by design`,`Escalated after an error`,`Abandoned`],Ke={"[Group]":{name:`Group`,displayName:`Group`},"[Conversations]":K[`[Conversations]`],"[People]":K[`[People]`],"[Resolution Rate]":K[`[Resolution Rate]`],"[True Failure Rate]":K[`[True Failure Rate]`],"[Unintended Escalation Rate]":K[`[Unintended Escalation Rate]`],"[Abandonment Rate]":K[`[Abandonment Rate]`],"[CSAT]":K[`[CSAT]`],"[Error Rate]":K[`[Error Rate]`],"[Median Response]":K[`[Median Response]`]};function qe(e){let t=Ie.replaceAll(`__GROUP__`,()=>e.column);return{connection:`ae`,filters:D,query:r(t,e.attribute===void 0?[]:[Te(e)]),columnMetadata:Ke}}function Je(e,t){let n=e.columns.findIndex(e=>e.name===`Group`);return n<0?e:{columns:e.columns,rows:e.rows.map(e=>{let r=e[n],i=r==null?``:String(r).trim(),a=i===``?`(Not recorded)`:t.humanize?V(i):i;if(a===e[n])return e;let o=[...e];return o[n]=a,o})}}var Ye={"[Error Code]":{name:`Error Code`,displayName:`Error`},"[Source]":{name:`Source`,displayName:`Cause`},"[Errors]":{name:`Errors`,displayName:`Errors`,format:`#,0`}};function Xe(){return{connection:`ae`,filters:D,query:Le,columnMetadata:Ye,vegaLiteSpec:Re}}function Ze(e){return R(R(e,`Error Code`,V),`Source`,ve)}var Qe=`// How each conversation was answered: the most advanced thing the agent did.\r
EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Agent Sessions'[Conversation Archetype],\r
            "@Conversations", COUNTROWS('Agent Sessions')\r
        ),\r
        [@Conversations] > 0\r
    ),\r
    "Archetype", 'Agent Sessions'[Conversation Archetype],\r
    "Conversations", [@Conversations]\r
)\r
ORDER BY [Conversations] DESC`,$e={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},transform:[{joinaggregate:[{op:`sum`,field:`Conversations`,as:`All Conversations`}]},{calculate:`datum['Conversations'] / datum['All Conversations']`,as:`Share`}],encoding:{y:{field:`Archetype`,type:`nominal`,title:null,sort:{field:`Conversations`,op:`sum`,order:`descending`},axis:{labelLimit:220}},x:{field:`Conversations`,type:`quantitative`,title:`Conversations`},tooltip:[{field:`Archetype`,type:`nominal`,title:`Answered by`},{field:`Conversations`,type:`quantitative`,title:`Conversations`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share`,format:`.0%`}]}},et=`// The Conversations & topics stage's headline figures and the model's own\r
// reads on topics, knowledge and feedback.\r
EVALUATE\r
ROW(\r
    "Topics", [Distinct Topics],\r
    "Grounded Rate", [Knowledge Grounded Rate],\r
    "Answered From Knowledge", [Answered from Knowledge],\r
    "Citations", [Knowledge Citation Count],\r
    "Knowledge Gap Rate", [Knowledge Gap Rate],\r
    "Knowledge Gap Conversations", [Knowledge Gap Conversations],\r
    "Turns Per Conversation", [Avg Turns per Session],\r
    "Single Turn Rate", [Single-Turn Rate],\r
    "Turns To Resolve", [Avg Turns to Resolve],\r
    "Friction", [Friction Score],\r
    "Friction Read", [◆ Friction Read],\r
    "Theme Verdict", [⭐ Theme Verdict],\r
    "Theme Coverage", [◆ Theme Coverage],\r
    "Top Fix", [⭐ Top Fix],\r
    "Backlog Summary", [⭐ Backlog Summary],\r
    "Topic Insight", [🧠 Topic Resolution Insight],\r
    "Knowledge Story", [📚 Knowledge Story (Live)],\r
    "Knowledge Gap Read", [◆ Knowledge Gap Read],\r
    "Depth Read", [◆ Depth Read],\r
    "Feedback Insight", [💬 Feedback Insight (Live)],\r
    "CSAT Story", [😊 CSAT Story (Live)]\r
)`,tt=`// What people wrote when they left feedback, most repeated first. Comments\r
// only: never the conversation itself.\r
EVALUATE\r
VAR _comments =\r
    SUMMARIZECOLUMNS(\r
        'Agent Turns'[feedback_comment],\r
        'Agent Turns'[feedback_verdict],\r
        "@Comments", COUNTROWS('Agent Turns')\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    TOPN(25, FILTER(_comments, 'Agent Turns'[feedback_comment] <> ""), [@Comments], DESC, 'Agent Turns'[feedback_comment], ASC),\r
    "Comment", 'Agent Turns'[feedback_comment],\r
    "Verdict", 'Agent Turns'[feedback_verdict],\r
    "Times", [@Comments]\r
)\r
ORDER BY [Times] DESC, [Comment] ASC`,nt=`// The ten knowledge sources agents cited most.\r
EVALUATE\r
VAR _sources =\r
    SUMMARIZECOLUMNS(\r
        'Knowledge Citations'[source_label],\r
        "@Citations", [Knowledge Citation Count]\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    TOPN(10, FILTER(_sources, [@Citations] > 0 && 'Knowledge Citations'[source_label] <> ""), [@Citations], DESC, 'Knowledge Citations'[source_label], ASC),\r
    "Source", 'Knowledge Citations'[source_label],\r
    "Citations", [@Citations]\r
)\r
ORDER BY [Citations] DESC, [Source] ASC`,rt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Source`,type:`nominal`,title:null,sort:{field:`Citations`,op:`sum`,order:`descending`},axis:{labelLimit:220}},x:{field:`Citations`,type:`quantitative`,title:`Citations`},tooltip:[{field:`Source`,type:`nominal`,title:`Source`},{field:`Citations`,type:`quantitative`,title:`Citations`,format:`,.0f`}]}},it=`// How conversations in each topic theme ended, in the same outcome words as\r
// the weekly chart.\r
EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Agent Performance'[Topic Theme],\r
            'Agent Performance'[Outcome (Detailed)],\r
            "@Conversations", [Total Conversations]\r
        ),\r
        [@Conversations] > 0\r
    ),\r
    "Theme", 'Agent Performance'[Topic Theme],\r
    "Outcome",\r
        SWITCH(\r
            'Agent Performance'[Outcome (Detailed)],\r
            "Escalated - Intended", "Escalated by design",\r
            "Escalated - Unintended", "Escalated after an error",\r
            'Agent Performance'[Outcome (Detailed)]\r
        ),\r
    "Outcome Order",\r
        SWITCH(\r
            'Agent Performance'[Outcome (Detailed)],\r
            "Resolved", 1,\r
            "Escalated - Intended", 2,\r
            "Escalated - Unintended", 3,\r
            "Abandoned", 4,\r
            5\r
        ),\r
    "Conversations", [@Conversations]\r
)\r
ORDER BY [Theme] ASC, [Outcome Order] ASC`,at={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},transform:[{joinaggregate:[{op:`sum`,field:`Conversations`,as:`Theme Total`}],groupby:[`Theme`]},{calculate:`datum['Conversations'] / datum['Theme Total']`,as:`Share`}],encoding:{y:{field:`Theme`,type:`nominal`,title:null,sort:{field:`Conversations`,op:`sum`,order:`descending`}},x:{field:`Conversations`,type:`quantitative`,title:`Conversations`,stack:`zero`},color:{field:`Outcome`,type:`nominal`,title:null,sort:[`Resolved`,`Escalated by design`,`Escalated after an error`,`Abandoned`],legend:{orient:`top`,direction:`horizontal`,labelLimit:240}},order:{field:`Outcome Order`,type:`quantitative`,sort:`ascending`},tooltip:[{field:`Theme`,type:`nominal`,title:`Theme`},{field:`Outcome`,type:`nominal`,title:`Ended`},{field:`Conversations`,type:`quantitative`,title:`Conversations`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share of the theme`,format:`.0%`}]}},ot=`// Each theme, then its topics, with the most failing conversations first:\r
// row one is the biggest fix.\r
EVALUATE\r
SUMMARIZECOLUMNS(\r
    ROLLUPADDISSUBTOTAL(\r
        'Agent Performance'[Topic Theme], "Is Grand Total",\r
        'Agent Performance'[Topic (resolved)], "Is Group Total"\r
    ),\r
    "Conversations", [Total Conversations],\r
    "Resolved", [Theme Health %],\r
    "Failing", [Failing Conversations],\r
    "Friction", [Friction Score],\r
    "Knowledge Gaps", [Knowledge Gap Conversations],\r
    "Turns To Resolve", [Avg Turns to Resolve],\r
    "CSAT", [Turn CSAT %]\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [Is Group Total] DESC,\r
    [Failing] DESC,\r
    [Conversations] DESC`,st={"[Topics]":{name:`Topics`,displayName:`Topics`,format:`#,0`},"[Grounded Rate]":{name:`Grounded Rate`,displayName:`Grounded in knowledge`,format:l},"[Answered From Knowledge]":{name:`Answered From Knowledge`,displayName:`Answered from knowledge`,format:`#,0`},"[Citations]":{name:`Citations`,displayName:`Citations`,format:`#,0`},"[Knowledge Gap Rate]":{name:`Knowledge Gap Rate`,displayName:`Searches with no answer`,format:l},"[Knowledge Gap Conversations]":{name:`Knowledge Gap Conversations`,displayName:`Conversations with a gap`,format:`#,0`},"[Turns Per Conversation]":{name:`Turns Per Conversation`,displayName:`Turns per conversation`,format:`0.0`},"[Single Turn Rate]":{name:`Single Turn Rate`,displayName:`Answered in one turn`,format:l},"[Turns To Resolve]":{name:`Turns To Resolve`,displayName:`Turns to resolve`,format:`0.0`},"[Friction]":{name:`Friction`,displayName:`Friction`,format:`0.0`},"[Friction Read]":{name:`Friction Read`,displayName:`Friction`},"[Theme Verdict]":{name:`Theme Verdict`,displayName:`Themes`},"[Theme Coverage]":{name:`Theme Coverage`,displayName:`Coverage`},"[Top Fix]":{name:`Top Fix`,displayName:`Top fix`},"[Backlog Summary]":{name:`Backlog Summary`,displayName:`Backlog`},"[Topic Insight]":{name:`Topic Insight`,displayName:`Topics`},"[Knowledge Story]":{name:`Knowledge Story`,displayName:`Knowledge`},"[Knowledge Gap Read]":{name:`Knowledge Gap Read`,displayName:`Knowledge gaps`},"[Depth Read]":{name:`Depth Read`,displayName:`Conversation depth`},"[Feedback Insight]":{name:`Feedback Insight`,displayName:`Feedback`},"[CSAT Story]":{name:`CSAT Story`,displayName:`Satisfaction`}};function ct(){return{connection:`ae`,filters:D,query:et,columnMetadata:st}}var lt={"[Theme]":{name:`Theme`,displayName:`Theme`},"[Outcome]":{name:`Outcome`,displayName:`Ended`},"[Outcome Order]":{name:`Outcome Order`,displayName:`Order`,format:`#,0`},"[Conversations]":{name:`Conversations`,displayName:`Conversations`,format:`#,0`}};function ut(){return{connection:`ae`,filters:D,query:it,columnMetadata:lt,vegaLiteSpec:at}}var dt=`Agent PerformanceTopic Theme`,q=`Agent PerformanceTopic (resolved)`,ft=`Topic`,pt=[`Conversations`,`Resolved`,`Failing`,`Friction`,`Knowledge Gaps`,`Turns To Resolve`,`CSAT`],mt={"Agent Performance[Topic Theme]":{name:dt,displayName:`Theme`},"Agent Performance[Topic (resolved)]":{name:q,displayName:`Topic`},"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[Conversations]":{name:`Conversations`,displayName:`Conversations`,format:`#,0`},"[Resolved]":{name:`Resolved`,displayName:`Resolved`,format:l},"[Failing]":{name:`Failing`,displayName:`Failing`,format:`#,0`},"[Friction]":{name:`Friction`,displayName:`Friction`,format:`0.0`},"[Knowledge Gaps]":{name:`Knowledge Gaps`,displayName:`Knowledge gaps`,format:`#,0`},"[Turns To Resolve]":{name:`Turns To Resolve`,displayName:`Turns to resolve`,format:`0.0`},"[CSAT]":{name:`CSAT`,displayName:`Satisfaction`,format:l}};function ht(){return{connection:`ae`,filters:D,query:ot,columnMetadata:mt}}function gt(e){return N(R(e,q,V),{group:dt,leaf:q,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:ft,fields:pt,blankLabel:`(Not recorded)`})}var _t={"[Source]":{name:`Source`,displayName:`Source`},"[Citations]":{name:`Citations`,displayName:`Citations`,format:`#,0`}};function vt(){return{connection:`ae`,filters:D,query:nt,columnMetadata:_t,vegaLiteSpec:rt}}var yt={"[Archetype]":{name:`Archetype`,displayName:`Answered by`},"[Conversations]":{name:`Conversations`,displayName:`Conversations`,format:`#,0`}};function bt(){return{connection:`ae`,filters:D,query:Qe,columnMetadata:yt,vegaLiteSpec:$e}}function xt(e){return R(e,`Archetype`,ve)}var St={"[Comment]":{name:`Comment`,displayName:`Comment`},"[Verdict]":{name:`Verdict`,displayName:`Feedback`},"[Times]":{name:`Times`,displayName:`Times`,format:`#,0`}};function Ct(){return{connection:`ae`,filters:D,query:tt,columnMetadata:St}}var wt=`EVALUATE\r
// Which Dataverse environments the transcript parser read on its last run, how\r
// far back, and what it found. Each run replaces the table.\r
SELECTCOLUMNS(\r
    'Evaluator Status',\r
    "Environment", 'Evaluator Status'[Environment],\r
    "Lookback Days", 'Evaluator Status'[LookbackDays],\r
    "Transcripts", 'Evaluator Status'[Transcripts],\r
    "Status", 'Evaluator Status'[Status]\r
)\r
ORDER BY [Environment] ASC\r
`,Tt={"[Environment]":{name:`Environment`,displayName:`Environment`},"[Lookback Days]":{name:`Lookback Days`,displayName:`Days read`,format:`#,0`},"[Transcripts]":{name:`Transcripts`,displayName:`Transcripts`,format:`#,0`},"[Status]":{name:`Status`,displayName:`Status`}};function Et(){return{connection:`ae`,filters:E,query:wt,columnMetadata:Tt}}function Dt(e){return f(e).flatMap(e=>{let t=n(e,`[Environment]`);return t?[{environment:t,days:m(e,`[Lookback Days]`)??0,transcripts:m(e,`[Transcripts]`)??0,status:n(e,`[Status]`)?.toLowerCase()??``}]:[]})}var Ot=`To read other environments, run the installer, choose Repair or change, then Agent Evaluator, and tick the environments that hold your Copilot Studio agents. Copilot Studio usually keeps transcripts for 30 days, so older conversations can't be read.`,J=e=>e.map(e=>e.environment).join(`, `),kt=e=>e>0?`the last ${e} days`:`all the history it holds`;function At(e){if(!e||e.length===0)return;let t=[],n=e.filter(e=>e.status===`empty`||e.status===`ok`&&e.transcripts===0),r=new Map;for(let e of n)r.set(e.days,[...r.get(e.days)??[],e]);for(let[e,n]of r)t.push(`0 transcripts found in ${J(n)} in ${kt(e)}.`);let i=e.filter(e=>e.status===`forbidden`);i.length>0&&t.push(`The load wasn't allowed to read ${J(i)}: the app that runs it needs to be an application user there with read access to conversation transcripts.`);let a=e.filter(e=>e.status===`error`);a.length>0&&t.push(`The load couldn't read ${J(a)}. The transcript parser's run log has the error.`);let o=e.filter(e=>e.status===`ok`&&e.transcripts>0);return o.length>0&&t.push(`${J(o)} had transcripts on the last load; they show here once the Agent Evaluator model refreshes.`),t.push(Ot),{title:`No agent conversations found`,description:t.join(` `)}}var jt=L({label:`Theme`,value:`Conversations`,of:`conversations`}),Mt=L({label:`Source`,value:`Citations`,of:`the citations shown`}),Nt=L({label:`Archetype`,value:`Conversations`,of:`conversations`}),Pt=_e(L({label:`Outcome`,value:`Conversations`,of:`conversations`}),ge({date:`Week Start`,value:`Conversations`,of:`conversations`,period:`week`})),Ft=L({label:`Error Code`,value:`Errors`,of:`the errors shown`}),Y=a(),It=ct(),Lt=ut(),Rt=ht(),X=vt(),zt=bt(),Bt=Ct(),Vt=`grid gap-300 md:grid-cols-2 xl:grid-cols-4`,Ht={disableStackedDataLabels:!0},Z={perRow:36,chrome:148};function Ut(e){return[{id:`Conversations`,header:`Conversations`,width:132,format:P(`whole`),heat:!0},{id:`Resolved`,header:`Resolved`,width:104,format:P(`percent`)},{id:`Failing`,header:`Failing`,width:96,format:P(`whole`),heat:!0,heatColor:e},{id:`Friction`,header:`Friction`,width:96,format:P(`whole`)},{id:`Knowledge Gaps`,header:`Knowledge gaps`,width:144,format:P(`whole`)},{id:`Turns To Resolve`,header:`Turns to resolve`,width:140,format:P(`decimal`)},{id:`CSAT`,header:`Satisfaction`,width:116,format:P(`percent`)}]}function Wt(e,t){return[{id:`Verdict`,header:`Feedback`,width:132,cellRenderer:n=>{let r=se(n);return(0,Y.jsxs)(`span`,{className:`inline-flex items-center gap-200`,children:[(0,Y.jsx)(`span`,{"aria-hidden":`true`,className:`size-200 shrink-0 rounded-full`,style:{backgroundColor:r===`Negative`?t:e}}),(0,Y.jsx)(`span`,{children:r})]})}},{id:`Comment`,header:`Comment`,minWidth:320},{id:`Times`,header:`Times`,width:96,numericStyling:!0,cellRenderer:P(`whole`)}]}function Gt({extra:e}){let{theme:t}=ee(),r=ne(),i=(0,W.useMemo)(()=>he(r,t),[r,t]),a=me(It,e),o=F(Lt,e),s=F(Rt,e),c=F(X,e),l=F(zt,e),d=F(Bt,e),f=a.row,p=(0,W.useMemo)(()=>l.table?xt(l.table):void 0,[l.table]),h=(0,W.useMemo)(()=>I(Lt.vegaLiteSpec,Ge,[i.positive,i.neutral,i.caution,i.negative]),[i]),g=(0,W.useMemo)(()=>Ut(i.negative),[i.negative]),_=(0,W.useMemo)(()=>Wt(i.positive,i.negative),[i.positive,i.negative]),v=(0,W.useMemo)(()=>new Set(de(o.table,`Theme`)).size,[o.table]),y=z(n(f,`[Friction Read]`));return(0,Y.jsxs)(ae,{id:u(`agent-conversations`),title:`Conversations & topics`,description:`What people asked about, where agents found answers, and what people wrote back, never the conversations themselves.`,children:[(0,Y.jsx)(H,{from:[a.notFilteredBy]}),(0,Y.jsxs)(S,{summary:a,count:4,className:Vt,emptyTitle:`No agent conversations`,emptyDescription:`Agent Evaluator has no conversations for these slicers. Widen the dates, or check that the transcripts have loaded.`,children:[(0,Y.jsx)(A,{label:`Grounded in knowledge`,value:m(f,`[Grounded Rate]`),format:`percent`,emphasis:!0,detail:(0,Y.jsx)(k,{label:`Citations`,value:m(f,`[Citations]`)})}),(0,Y.jsx)(A,{label:`Searches with no answer`,value:m(f,`[Knowledge Gap Rate]`),format:`percent`,detail:(0,Y.jsx)(k,{label:`Conversations with a gap`,value:m(f,`[Knowledge Gap Conversations]`)})}),(0,Y.jsx)(A,{label:`Turns per conversation`,value:m(f,`[Turns Per Conversation]`),format:`rate`,detail:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Y.jsx)(k,{label:`Answered in one turn`,value:m(f,`[Single Turn Rate]`),format:`percent`}),(0,Y.jsx)(k,{label:`Turns to resolve`,value:m(f,`[Turns To Resolve]`),format:`rate`})]})}),(0,Y.jsx)(A,{label:`Friction, out of 100`,value:m(f,`[Friction]`),detail:y?.label})]}),(0,Y.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,Y.jsx)(w,{result:o,spec:h,capabilities:Ht,height:M(v||6,Z),headline:jt,title:`How each theme ended`,subtitle:`Conversations in each topic theme, the busiest first`,emptyTitle:`No topic themes`,emptyDescription:`No conversations in these slicers were matched to a topic.`}),(0,Y.jsx)(`div`,{className:`self-start`,children:(0,Y.jsx)(C,{title:`What to fix first`,notes:[{term:`Top fix`,text:B(n(f,`[Top Fix]`))},{term:`Backlog`,text:B(n(f,`[Backlog Summary]`))},{term:`Themes`,text:B(n(f,`[Theme Verdict]`))},{term:`Topics`,text:B(n(f,`[Topic Insight]`))}]})})]}),(0,Y.jsx)(b,{result:s,toTree:gt,labelColumn:ft,labelHeader:`Theme / topic`,labelWidth:248,columns:g,variant:`topics`,title:`Topic health`,subtitle:`Each theme, then its topics, the most failing first`,emptyTitle:`No topics`,emptyDescription:`No conversations in these slicers were matched to a topic.`}),(0,Y.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-2`,children:[(0,Y.jsx)(w,{result:c,spec:X.vegaLiteSpec,height:M(c.table?.rows.length??6,Z),headline:Mt,title:`Where answers came from`,subtitle:`The ten knowledge sources agents cited most`,emptyTitle:`No citations`,emptyDescription:`No answer in these slicers cited a knowledge source.`}),(0,Y.jsxs)(`div`,{className:`flex flex-col gap-500`,children:[(0,Y.jsx)(w,{result:l,table:p,spec:zt.vegaLiteSpec,height:M(p?.rows.length??4,Z),headline:Nt,title:`How each conversation was answered`,subtitle:`From your content, from the model alone, by a person, or not at all`,emptyTitle:`No answers`,emptyDescription:`No conversations fall in these slicers.`}),(0,Y.jsx)(C,{title:`Knowledge`,notes:[{term:`Sources`,text:B(n(f,`[Knowledge Story]`))},{term:`Gaps`,text:B(n(f,`[Knowledge Gap Read]`))},{term:`Conversation depth`,text:B(n(f,`[Depth Read]`))}]})]})]}),(0,Y.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,Y.jsx)(x,{result:d,height:j(d.table?.rows.length??8),emptyTitle:`No written feedback`,emptyDescription:`People left thumbs up or down in these slicers, but no comments.`,children:e=>(0,Y.jsx)(T,{columns:_,data:e,theme:t,header:{title:`What people wrote`,subtitle:`Comments left with a thumbs up or down, the most repeated first`}})}),(0,Y.jsx)(`div`,{className:`self-start`,children:(0,Y.jsx)(C,{title:`What people said`,notes:[{term:`Feedback`,text:B(n(f,`[Feedback Insight]`))},{term:`Satisfaction`,text:B(n(f,`[CSAT Story]`))}]})})]})]})}function Kt({options:e,selection:t,onChange:n}){let r=e?.firstDate,a=e?.lastDate,o=(0,W.useMemo)(()=>r&&a?c(r,a).map(e=>({value:e,label:i[e]})):[],[r,a]),s=e?.departments??[],l=e?.agents??[],u=Pe(t.preset,e)??(r&&a?{from:r,to:a}:void 0);return(0,Y.jsxs)(`div`,{role:`group`,"aria-label":`Agent quality slicers`,className:`z-10 md:sticky md:top-0 -mx-400 -mb-200 md:-mx-600 lg:-mx-700 flex flex-wrap items-center gap-x-400 gap-y-200 border-b border-border bg-background px-400 py-300 md:px-600 lg:px-700`,children:[(0,Y.jsx)(U,{label:`Date`,allLabel:i.all,choices:o,value:t.preset===`all`?void 0:t.preset,onChange:e=>n({...t,preset:e??`all`})}),s.length>1&&(0,Y.jsx)(U,{label:`Department`,allLabel:`All departments`,choices:s,value:t.department,onChange:e=>n({...t,department:e})}),l.length>1&&(0,Y.jsx)(U,{label:`Agent`,allLabel:`All agents`,choices:l,value:t.agent,onChange:e=>n({...t,agent:e})}),u&&(0,Y.jsx)(`span`,{className:v(`text-[length:var(--text-200)] leading-200`,`tabular-nums text-muted-foreground`),children:g(u.from,u.to)})]})}var qt=`text-[length:var(--text-300)] leading-300 font-semibold text-foreground`;function Jt({verdicts:e,focus:t}){let n=(0,W.useId)(),r=e.flatMap(e=>{let t=z(e.text);return t?[{term:e.term,...t}]:[]}),i=t.flatMap(e=>{let t=B(e.text);return t?[{term:e.term,text:t}]:[]});return r.length===0&&i.length===0?null:(0,Y.jsxs)(`article`,{"aria-labelledby":n,className:`flex flex-col self-start rounded-xl border border-border bg-card`,children:[(0,Y.jsx)(`h3`,{id:n,className:`border-b border-border px-500 py-300 ${qt}`,children:`The model's read`}),r.length>0&&(0,Y.jsx)(`dl`,{className:`flex flex-col divide-y divide-border px-500`,children:r.map(e=>(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100 py-300`,children:[(0,Y.jsx)(`dt`,{className:`text-[length:var(--text-200)] leading-200 text-muted-foreground`,children:e.term}),(0,Y.jsxs)(`dd`,{className:`flex flex-wrap items-center gap-x-200 gap-y-100`,children:[(0,Y.jsx)(ye,{tone:e.tone}),(0,Y.jsx)(`span`,{className:`text-[length:var(--text-300)] leading-300 font-semibold text-foreground`,children:e.label}),e.figure&&(0,Y.jsx)(`span`,{className:`text-[length:var(--text-200)] leading-200 tabular-nums text-muted-foreground`,children:e.figure})]})]},e.term))}),i.length>0&&(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`h4`,{className:`border-t border-border px-500 pt-300 text-[length:var(--text-200)] leading-200 font-semibold text-foreground`,children:`Look first at`}),(0,Y.jsx)(`dl`,{className:`flex flex-col gap-200 px-500 pt-200 pb-400`,children:i.map(e=>(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100-nudge`,children:[(0,Y.jsx)(`dt`,{className:`text-[length:var(--text-200)] leading-200 text-muted-foreground`,children:e.term}),(0,Y.jsx)(`dd`,{className:`text-[length:var(--text-200)] leading-200 text-foreground`,children:e.text})]},e.term))})]})]})}var Yt=He(),Xt=We(),Zt=Xe(),Qt=Ee(),$t=`grid gap-300 md:grid-cols-2 xl:grid-cols-5`,en={disableStackedDataLabels:!0},tn=[`System fault`,`User fault`],Q=P(`percent`),nn=P(`decimal`),$=[{id:`Conversations`,header:`Conversations`,width:128,format:P(`whole`),heat:`volume`},{id:`People`,header:`People`,width:88,format:P(`whole`)},{id:`Resolution Rate`,header:`Resolved`,width:100,format:Q},{id:`True Failure Rate`,header:`Failed`,width:84,format:Q,heat:`bad`},{id:`Unintended Escalation Rate`,header:`Escalated after an error`,width:180,format:Q},{id:`Abandonment Rate`,header:`Abandoned`,width:116,format:Q},{id:`CSAT`,header:`Satisfaction`,width:116,format:Q},{id:`Error Rate`,header:`Hit an error`,width:116,format:Q},{id:`Median Response`,header:`Median reply`,width:124,format:e=>{let t=nn(e);return t===null?null:`${t}s`}}];function rn(e,t,n){return[{id:`Group`,header:t,width:180},...$.map(t=>({id:t.id,header:t.header,width:t.width,numericStyling:!0,cellRenderer:t.heat?le({domain:ue(e,t.id),format:t.format,color:t.heat===`bad`?n:void 0}):t.format}))]}function an(e){if(!e)return;let t={Group:`All conversations`};for(let n of $)t[n.id]=m(e,`[${n.id}]`);return oe(t,[{id:`Group`},...$])}function on({options:e,extra:t}){let{theme:r}=ee(),i=ne(),a=(0,W.useMemo)(()=>he(i,r),[i,r]),[o,s]=(0,W.useState)(!1),c=ie({...Qt,query:o?Qt.query:``}),l=(0,W.useMemo)(()=>c.data?.status===`success`?De(c.data.table):[],[c.data]),d=(0,W.useMemo)(()=>Me(e?.groupCounts??{},l),[e?.groupCounts,l]),[f,p]=(0,W.useState)(),h=d.find(e=>e.id===f)??d[0]??G[0],g=(0,W.useMemo)(()=>qe(h),[h]),_=me(Yt,t),v=F(Xt,t),y=F(g,t),b=F(Zt,t),E=_.row,D=(0,W.useMemo)(()=>y.table?Je(y.table,h):void 0,[y.table,h]),O=(0,W.useMemo)(()=>b.table?Ze(b.table):void 0,[b.table]),te=(0,W.useMemo)(()=>I(Xt.vegaLiteSpec,Ge,[a.positive,a.neutral,a.caution,a.negative]),[a]),re=(0,W.useMemo)(()=>I(Zt.vegaLiteSpec,tn,[a.negative,a.neutral]),[a]),oe=(0,W.useMemo)(()=>rn(D,h.label,a.negative),[D,h.label,a.negative]),N=(0,W.useMemo)(()=>(D?.rows.length??0)>1?an(E):void 0,[D,E]),se=(D?.rows.length??0)+ +!!N;return(0,Y.jsxs)(ae,{id:u(`agent-performance`),title:`Performance`,description:`How many conversations agents had, how they ended, and what people thought of them.`,actions:(0,Y.jsx)(U,{label:`Group by`,allLabel:d[0]?.label??`No groups to compare`,choices:d.slice(1).map(e=>({value:e.id,label:e.label})),value:d.length===0||h.id===d[0].id?void 0:h.id,onChange:p,onOpen:()=>{s(!0),c.error&&c.refetch()}}),children:[o&&c.isLoading&&(0,Y.jsx)(`p`,{role:`status`,children:`Loading org groupings…`}),o&&c.error&&(0,Y.jsx)(`p`,{role:`status`,children:`Org groupings could not be loaded. Open Group by to try again.`}),(0,Y.jsx)(H,{from:[_.notFilteredBy]}),(0,Y.jsxs)(S,{summary:_,count:5,className:$t,emptyTitle:`No agent conversations`,emptyDescription:`Agent Evaluator has no conversations for these slicers. Widen the dates, or check that the transcripts have loaded.`,children:[(0,Y.jsx)(A,{label:`Conversations`,value:m(E,`[Conversations]`),emphasis:!0,detail:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Y.jsx)(k,{label:`People`,value:m(E,`[People]`)}),(0,Y.jsx)(k,{label:`Per person`,value:m(E,`[Conversations Per Person]`),format:`rate`})]})}),(0,Y.jsx)(A,{label:`Resolved`,value:m(E,`[Resolution Rate]`),format:`percent`,detail:(0,Y.jsx)(k,{label:`Implied success`,value:m(E,`[Implied Success]`),format:`percent`})}),(0,Y.jsx)(A,{label:`Failed`,value:m(E,`[True Failure Rate]`),format:`percent`,detail:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Y.jsx)(k,{label:`Failing conversations`,value:m(E,`[Failing Conversations]`)}),(0,Y.jsx)(k,{label:`Hours lost`,value:m(E,`[Hours Lost]`),format:`hours`})]})}),(0,Y.jsx)(A,{label:`Abandoned`,value:m(E,`[Abandonment Rate]`),format:`percent`,detail:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Y.jsx)(k,{label:`Escalated after an error`,value:m(E,`[Unintended Escalation Rate]`),format:`percent`}),(0,Y.jsx)(k,{label:`Hit an error`,value:m(E,`[Error Rate]`),format:`percent`})]})}),(0,Y.jsx)(A,{label:`Satisfaction`,value:m(E,`[CSAT]`),format:`percent`,detail:(0,Y.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Y.jsx)(k,{label:`Thumbs up`,value:m(E,`[Thumbs Up]`)}),(0,Y.jsx)(k,{label:`Thumbs down`,value:m(E,`[Thumbs Down]`)})]})})]}),(0,Y.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,Y.jsx)(w,{result:v,spec:te,capabilities:en,height:380,headline:Pt,title:`How conversations ended`,subtitle:`Conversations each week, by how they ended`,emptyTitle:`No weekly conversations`,emptyDescription:`No agent conversations fall in these dates.`}),(0,Y.jsx)(Jt,{verdicts:[{term:`Performance`,text:n(E,`[Verdict Performance]`)},{term:`Quality`,text:n(E,`[Verdict Quality]`)},{term:`Adoption`,text:n(E,`[Verdict Adoption]`)}],focus:[{term:`Weakest agent`,text:n(E,`[Focus Agent]`)},{term:`Knowledge`,text:n(E,`[Focus Knowledge]`)},{term:`Where people give up`,text:n(E,`[Focus Give Up]`)}]})]}),(0,Y.jsx)(x,{result:y,table:D,height:j(se,ce),emptyTitle:`No groups to compare`,emptyDescription:`No conversations in these slicers carry this field.`,children:e=>(0,Y.jsx)(T,{columns:oe,data:e,grandTotals:N?{position:`bottom`,data:N}:void 0,theme:r,header:{title:`Performance by ${h.label.toLowerCase()}`,subtitle:`The busiest first, with every rate side by side`}},h.id)}),(0,Y.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,Y.jsx)(w,{result:b,table:O,spec:re,height:M(O?.rows.length??6,{perRow:36,chrome:148}),headline:Ft,title:`What went wrong`,subtitle:`The ten most common errors, and whether the agent or the person hit them`,emptyTitle:`No errors`,emptyDescription:`No conversation in these slicers hit an error.`}),(0,Y.jsx)(`div`,{className:`self-start`,children:(0,Y.jsx)(C,{title:`Errors and hand-offs`,notes:[{term:`Errors`,text:B(n(E,`[Error Story]`))},{term:`Escalations`,text:B(n(E,`[Escalation Verdict]`))},{term:`Reply speed`,text:B(n(E,`[Response Read]`))}]})})]})]})}var sn=ke(),cn=Et(),ln={anchor:u(`agent-performance`),page:`Agent quality`,model:`Agent Evaluator`};function un(){let e=F(sn),t=(0,W.useMemo)(()=>e.table?Ae(e.table):void 0,[e.table]),{show:n,inPack:r}=te(),[i,a]=(0,W.useState)(Ne),o=(0,W.useMemo)(()=>Fe(i,t),[i,t]),s=t!==void 0&&!je(t),c=ie({connection:cn.connection,query:s?cn.query:``}),l=(0,W.useMemo)(()=>c.data?.status===`success`?At(Dt(c.data.table)):void 0,[c.data]),u=O(e.error);return e.error!==void 0&&!u?(0,Y.jsx)(fe,{...ln,alias:`ae`,message:e.error,onRetry:e.refetch}):s?(0,Y.jsx)(pe,{...ln,title:l?.title??`No agent conversations yet`,description:l?.description??`Agent Evaluator is connected, but its model holds no Copilot Studio conversations. Once its lakehouse is loaded and the model refreshes, this page fills in.`}):(0,Y.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[u&&e.error&&(0,Y.jsx)(re,{message:e.error,onRetry:e.refetch}),!r&&(0,Y.jsx)(Kt,{options:t,selection:i,onChange:a}),n(`agent-performance`)&&(0,Y.jsx)(on,{options:t,extra:o}),n(`agent-conversations`)&&(0,Y.jsx)(Gt,{extra:o})]})}export{un as AgentEvaluationScreen};