import{Et as e,G as t,X as n,_ as r,gt as i,lt as a,m as o,v as s,yt as c}from"./utils-BrsS2HEw.js";import{c as l}from"./tree-grid-DWS0nJyR.js";var u={all:`All`,copilot:`Chat`,agents:`Agent`,cowork:`Cowork`,code:`Code`,autopilot:`Autopilot`},d=[{id:`all`,label:`Everyone`},...n.map(e=>({id:e,label:t[e]}))];function f(e){return u[e]}function p(e){return`${u[e]} Tasks`}var m=`EVALUATE\r
ROW(\r
    "All Tasks", [AI Tasks],\r
    "Chat Tasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
    "Agent Tasks", [Agent AI Tasks],\r
    "Cowork Tasks", [Cowork AI Tasks],\r
    "Code Tasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Code")),\r
    "Autopilot Tasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Autopilot")),\r
    "All Users", [All Active Users],\r
    "Chat Users", CALCULATE([All Active Users], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
    "Agent Users", [Active Agent Users],\r
    "Cowork Users", [Cowork Users],\r
    "Code Users", CALCULATE([All Active Users], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Code")),\r
    "Autopilot Users", CALCULATE([All Active Users], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Autopilot")),\r
    "All Rate", DIVIDE([AI Tasks], [All Active Users]),\r
    "Chat Rate", CALCULATE(DIVIDE([AI Tasks], [All Active Users]), KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
    "Agent Rate", DIVIDE([Agent AI Tasks], [Active Agent Users]),\r
    "Cowork Rate", DIVIDE([Cowork AI Tasks], [Cowork Users]),\r
    "Code Rate", CALCULATE(DIVIDE([AI Tasks], [All Active Users]), KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Code")),\r
    "Autopilot Rate", CALCULATE(DIVIDE([AI Tasks], [All Active Users]), KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Autopilot"))\r
)\r
`,h=Object.fromEntries(d.flatMap(({id:e,label:t})=>{let n=f(e),r=e===`all`?``:` (${t})`;return[[`[${n} Tasks]`,{name:`${n} Tasks`,displayName:`Tasks${r}`,format:`#,0`}],[`[${n} Users]`,{name:`${n} Users`,displayName:`Active users${r}`,format:`#,0`}],[`[${n} Rate]`,{name:`${n} Rate`,displayName:`Tasks per active user${r}`,format:`0.0`}]]}));function g(){return{connection:`vl`,query:m,columnMetadata:h}}var _=`EVALUATE\r
SELECTCOLUMNS(\r
    SUMMARIZECOLUMNS(\r
        'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category],\r
        "TaskCount", [AI Tasks],\r
        "ShareOfActivity", [Activity Share]\r
    ),\r
    "Dimension", "Cowork task",\r
    "Category", 'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category],\r
    "Tasks", [TaskCount],\r
    "Share", [ShareOfActivity]\r
)\r
`,v=`EVALUATE\r
VAR BehaviourRows =\r
    SELECTCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Behavior_Enriched_Full],\r
            "TaskCount", [AI Tasks],\r
            "ShareOfActivity", [Activity Share]\r
        ),\r
        "Dimension", "Behaviour",\r
        "Category", 'Chat + Agent Interactions (Audit Logs)'[Behavior_Enriched_Full],\r
        "Tasks", [TaskCount],\r
        "Share", [ShareOfActivity]\r
    )\r
VAR WorkflowRows =\r
    SELECTCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Workflow_Action],\r
            "TaskCount", [AI Tasks],\r
            "ShareOfActivity", [Activity Share]\r
        ),\r
        "Dimension", "Workflow action",\r
        "Category", 'Chat + Agent Interactions (Audit Logs)'[Workflow_Action],\r
        "Tasks", [TaskCount],\r
        "Share", [ShareOfActivity]\r
    )\r
VAR OutcomeRows =\r
    SELECTCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Value_Outcome],\r
            "TaskCount", [AI Tasks],\r
            "ShareOfActivity", [Activity Share]\r
        ),\r
        "Dimension", "Value outcome",\r
        "Category", 'Chat + Agent Interactions (Audit Logs)'[Value_Outcome],\r
        "Tasks", [TaskCount],\r
        "Share", [ShareOfActivity]\r
    )\r
RETURN\r
UNION(BehaviourRows, WorkflowRows, OutcomeRows)\r
`,y={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`datum.Dimension === '__DIMENSION__'`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Category`,type:`nominal`,title:null,sort:null,axis:{labelLimit:220}},x:{field:`Tasks`,type:`quantitative`,title:`Tasks`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},tooltip:[{field:`Category`,type:`nominal`,title:`__TITLE__`},{field:`Tasks`,type:`quantitative`,title:`Tasks`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`__SHARE__`,format:`.1%`}]}},b=`Share of all tasks`,x=`Share of Cowork tasks`,S=e=>({"[Dimension]":{name:`Dimension`,displayName:`Lens`},"[Category]":{name:`Category`,displayName:`Category`},"[Tasks]":{name:`Tasks`,displayName:`Tasks`,format:`#,0`},"[Share]":{name:`Share`,displayName:e,format:r}}),C=S(b),w=S(x),T={behaviour:{dimension:`Behaviour`,label:`Task Breakdown`,title:`Tasks by Task Breakdown`,subtitle:`The detailed task each request was read as`},action:{dimension:`Workflow action`,label:`Workflow action`,title:`Tasks by workflow action`,subtitle:`What Copilot was asked to do with the content`},outcome:{dimension:`Value outcome`,label:`Value outcome`,title:`Tasks by value outcome`,subtitle:`The benefit the task was classified as delivering`}},E=Object.keys(T).map(e=>({id:e,label:T[e].label})),D={dimension:`Cowork task`,label:`Cowork task`,title:`Cowork tasks by category`,subtitle:`Read from the material each request attached`};function O(e){let t=e?.cowork??!1,n=t?D:T[e?.dimension??`behaviour`],r=JSON.parse(JSON.stringify(y).replaceAll(`__DIMENSION__`,n.dimension).replaceAll(`__TITLE__`,n.label).replaceAll(`__SHARE__`,t?x:b));return{connection:`vl`,query:t?_:v,columnMetadata:t?w:C,vegaLiteSpec:r,...n}}var ee=`EVALUATE\r
VAR SurfaceRows =\r
    SELECTCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[AppHost],\r
            "AllTasks", [AI Tasks],\r
            "ChatTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
            "AgentTasks", [Agent AI Tasks],\r
            "CoworkTasks", [Cowork AI Tasks],\r
            "CodeTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Code")),\r
            "AutopilotTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Autopilot"))\r
        ),\r
        "Lens", "Surface",\r
        "Category", 'Chat + Agent Interactions (Audit Logs)'[AppHost],\r
        "All Tasks", [AllTasks],\r
        "Chat Tasks", [ChatTasks],\r
        "Agent Tasks", [AgentTasks],\r
        "Cowork Tasks", [CoworkTasks],\r
        "Code Tasks", [CodeTasks],\r
        "Autopilot Tasks", [AutopilotTasks]\r
    )\r
VAR ModelRows =\r
    SELECTCOLUMNS(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[AI_Model],\r
            "AllTasks", [AI Tasks],\r
            "ChatTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
            "AgentTasks", [Agent AI Tasks],\r
            "CoworkTasks", [Cowork AI Tasks],\r
            "CodeTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Code")),\r
            "AutopilotTasks", CALCULATE([AI Tasks], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Autopilot"))\r
        ),\r
        "Lens", "Model",\r
        "Category", 'Chat + Agent Interactions (Audit Logs)'[AI_Model],\r
        "All Tasks", [AllTasks],\r
        "Chat Tasks", [ChatTasks],\r
        "Agent Tasks", [AgentTasks],\r
        "Cowork Tasks", [CoworkTasks],\r
        "Code Tasks", [CodeTasks],\r
        "Autopilot Tasks", [AutopilotTasks]\r
    )\r
RETURN\r
UNION(SurfaceRows, ModelRows)\r
`,k={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`datum.Lens === '__LENS__'`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Category`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:160}},x:{field:`__VALUE__`,type:`quantitative`,title:`Tasks`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},tooltip:[{field:`Category`,type:`nominal`,title:`__TITLE__`},{field:`__VALUE__`,type:`quantitative`,title:`Tasks`,format:`,.0f`}]}},A={"[Lens]":{name:`Lens`,displayName:`Lens`},"[Category]":{name:`Category`,displayName:`Category`},...Object.fromEntries(d.map(({id:e,label:t})=>[`[${p(e)}]`,{name:p(e),displayName:e===`all`?`Tasks`:`${t} tasks`,format:`#,0`}]))},j={surface:{lens:`Surface`,title:`App`},model:{lens:`Model`,title:`Model`}};function M(e){let{lens:t,title:n}=j[e.lens];return{connection:`vl`,query:ee,columnMetadata:A,vegaLiteSpec:JSON.parse(JSON.stringify(k).replaceAll(`__LENS__`,t).replaceAll(`__VALUE__`,p(e.cohort??`all`)).replaceAll(`__TITLE__`,n))}}var N={users:`[All Active Users]`,sessions:`[Observed Sessions]`,perUser:`[Observed Sessions per User]`,perWeek:`[Observed Sessions per User per Week]`};function P(e){return{users:a(N.users,e),sessions:a(N.sessions,e),perUser:a(N.perUser,e),perWeek:a(N.perWeek,e)}}var F=[{id:`all`,label:`Everyone`,summaryPrefix:`All`,measures:N},{id:`copilot`,label:`Copilot Chat`,summaryPrefix:`Chat`,measures:P(`copilot`)},{id:`agents`,label:`Agents`,summaryPrefix:`Agent`,measures:{users:`[Active Agent Users]`,sessions:`[Observed Agent Sessions]`,perUser:`[Observed Agent Sessions per User]`,perWeek:`[Observed Agent Sessions per User per Week]`}},{id:`cowork`,label:`Cowork`,summaryPrefix:`Cowork`,measures:{users:`[Cowork Users]`,sessions:`[Observed Cowork Sessions]`,perUser:`[Observed Cowork Sessions per User]`,perWeek:`[Observed Cowork Sessions per User per Week]`}},{id:`code`,label:`Code`,summaryPrefix:`Code`,measures:P(`code`)},{id:`autopilot`,label:`Autopilot`,summaryPrefix:`Autopilot`,measures:P(`autopilot`)}],I=new Map(F.map(e=>[e.id,e]));function L(e){let t=I.get(e);if(!t)throw Error(`Unknown leaderboard cohort "${e}".`);return t}F.map(({id:e,label:t})=>({id:e,label:t}));function R(e){return L(e).measures}function z(e){let t=L(e).summaryPrefix;return{users:`[${t} Users]`,sessions:`[${t} Sessions]`,perUser:`[${t} Per User]`,perWeek:`[${t} Per Week]`}}function B(e,t){let n=R(t);return e.replaceAll(`__USERS__`,n.users).replaceAll(`__SESSIONS__`,n.sessions).replaceAll(`__PER_WEEK__`,n.perWeek)}var V=`EVALUATE\r
// One cohort's cards, the one License and Activity pick (they filter this\r
// query too): its four figures and the bookmark's extra card, if it has one.\r
// leaderboard-summary.ts fills in the cards.\r
CALCULATETABLE(\r
    ROW(\r
        __CARDS__\r
    ),\r
    // As on the report's Leaderboard page: Security Copilot's automated\r
    // sessions would otherwise top every ranking.\r
    KEEPFILTERS(\r
        FILTER(\r
            ALL('Chat + Agent Interactions (Audit Logs)'[AppHost]),\r
            NOT CONTAINSSTRING('Chat + Agent Interactions (Audit Logs)'[AppHost], "SecurityCopilot")\r
        )\r
    )\r
)\r
`;function H(e,t,n){let r=e.slice(1,-1);return[e,n?{name:r,displayName:t,format:n}:{name:r,displayName:t}]}var U={all:void 0,copilot:{column:`[Chat Tasks]`,measure:a(`[AI Tasks]`,`copilot`),displayName:`AI tasks`,format:`#,0`},agents:{column:`[Agent Tasks]`,measure:`[Agent AI Tasks]`,displayName:`AI tasks`,format:`#,0`},cowork:{column:`[Cowork Tasks]`,measure:`[Cowork AI Tasks]`,displayName:`AI tasks`,format:`#,0`},code:{column:`[Code Tasks]`,measure:a(`[AI Tasks]`,`code`),displayName:`AI tasks`,format:`#,0`},autopilot:{column:`[Autopilot Tasks]`,measure:a(`[AI Tasks]`,`autopilot`),displayName:`AI tasks`,format:`#,0`}};function te(e){let t=z(e),n=R(e),r=U[e];return[{column:t.users,measure:n.users,displayName:`Active users`,format:`#,0`},{column:t.sessions,measure:n.sessions,displayName:`Sessions`,format:`#,0`},{column:t.perUser,measure:n.perUser,displayName:`Sessions / user`,format:`0.0`},{column:t.perWeek,measure:n.perWeek,displayName:`Sessions / user / week`,format:`0.0`},...r?[r]:[]]}function W(e){let t=te(e),n=t.map(({column:e,measure:t})=>`"${e.slice(1,-1)}", ${t}`).join(`,
        `),r=Object.fromEntries(t.map(({column:e,displayName:t,format:n})=>H(e,t,n)));return{connection:`vl`,query:V.replace(`__CARDS__`,n),columnMetadata:r}}var G=`EVALUATE\r
// The report's "<cohort> · Organization → User" table. The measure names\r
// are filled in per cohort by leaderboard-people.ts.\r
// Every group row is kept, so the totals stay whole; the people under them\r
// stop at the top 1,000, and "Total" counts them all.\r
VAR _all =\r
    SUMMARIZECOLUMNS(\r
        ROLLUPADDISSUBTOTAL(\r
            'Chat + Agent Org Data'[Organization], "Is Grand Total",\r
            'Chat + Agent Interactions (Audit Logs)'[Audit_UserId], "Is Group Total"\r
        ),\r
        // As on the report's Leaderboard page: Security Copilot's automated\r
        // sessions would otherwise top every ranking.\r
        KEEPFILTERS(\r
            FILTER(\r
                ALL('Chat + Agent Interactions (Audit Logs)'[AppHost]),\r
                NOT CONTAINSSTRING('Chat + Agent Interactions (Audit Logs)'[AppHost], "SecurityCopilot")\r
            )\r
        ),\r
        "Active Users", __USERS__,\r
        "Sessions", __SESSIONS__,\r
        "Sessions Per User Per Week", __PER_WEEK__\r
    )\r
VAR _people = FILTER(_all, NOT [Is Group Total])\r
VAR _total = COUNTROWS(_people) + 0\r
RETURN\r
ADDCOLUMNS(\r
    UNION(\r
        FILTER(_all, [Is Group Total]),\r
        TOPN(\r
            1000,\r
            _people,\r
            [Sessions], DESC,\r
            'Chat + Agent Interactions (Audit Logs)'[Audit_UserId], ASC,\r
            'Chat + Agent Org Data'[Organization], ASC\r
        )\r
    ),\r
    "Total", _total\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [Is Group Total] DESC,\r
    [Sessions] DESC,\r
    'Chat + Agent Interactions (Audit Logs)'[Audit_UserId] ASC,\r
    'Chat + Agent Org Data'[Organization] ASC\r
`,K=`Chat + Agent Org DataOrganization`,q=`Chat + Agent Interactions (Audit Logs)Audit_UserId`,J=[`Active Users`,`Sessions`,`Sessions Per User Per Week`],Y={"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[Active Users]":{name:`Active Users`,displayName:`Active users`,format:`#,0`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Sessions Per User Per Week]":{name:`Sessions Per User Per Week`,displayName:`Sessions / user / week`,format:`0.0`}},X={"Chat + Agent Org Data[Organization]":{name:K,displayName:`Organization`},"Chat + Agent Interactions (Audit Logs)[Audit_UserId]":{name:q,displayName:`User`},...Y,...s},Z=Y;function Q(t=`all`,n=c(i)){return e({connection:`vl`,query:B(G,t),columnMetadata:X},n)}function ne(e,t){return l(e,{group:K,leaf:q,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:`Who`,fields:J,blankLabel:t})}var re=`EVALUATE\r
// How much of one cohort's sessions the busiest people account for, from the\r
// same person rows as the "Organization → User" table, so it holds for every\r
// person rather than the top of that list. The measure name is filled in per\r
// cohort by leaderboard-concentration.ts. A person under more than one group\r
// counts once, with their rows summed.\r
VAR __Rows =\r
    SUMMARIZECOLUMNS(\r
        'Chat + Agent Org Data'[Organization],\r
        'Chat + Agent Interactions (Audit Logs)'[Audit_UserId],\r
        KEEPFILTERS(\r
            FILTER(\r
                ALL('Chat + Agent Interactions (Audit Logs)'[AppHost]),\r
                NOT CONTAINSSTRING('Chat + Agent Interactions (Audit Logs)'[AppHost], "SecurityCopilot")\r
            )\r
        ),\r
        "@Sessions", __SESSIONS__\r
    )\r
VAR __Values =\r
    FILTER(\r
        GROUPBY(\r
            SELECTCOLUMNS(\r
                __Rows,\r
                "@Person", COALESCE('Chat + Agent Interactions (Audit Logs)'[Audit_UserId], ""),\r
                "@Sessions", [@Sessions]\r
            ),\r
            [@Person],\r
            "@Value", SUMX(CURRENTGROUP(), [@Sessions])\r
        ),\r
        [@Value] > 0\r
    )\r
// The cuts lib/concentration.ts reads: every top slice's size, rounded up.\r
// Leaderboards shows the top 1%, 5% and 25% without a curve, so it asks for\r
// no other cut. Each cut's sum takes the busiest people, less any tied past\r
// the cut, as the Studio and Value queries work it out.\r
VAR __Total = SUMX(__Values, [@Value])\r
VAR __Count = COUNTROWS(__Values) + 0\r
VAR __Cuts =\r
    ADDCOLUMNS(\r
        FILTER(\r
            DISTINCT(\r
                SELECTCOLUMNS({ 1, 5, 25 }, "@Count", QUOTIENT(__Count * [Value] + 99, 100))\r
            ),\r
            [@Count] >= 1\r
        ),\r
        "@Cumulative",\r
            VAR __Top = TOPN([@Count], __Values, [@Value], DESC)\r
            VAR __Boundary = MINX(__Top, [@Value])\r
            VAR __Higher = FILTER(__Top, [@Value] > __Boundary)\r
            RETURN SUMX(__Higher, [@Value]) + ([@Count] - COUNTROWS(__Higher)) * __Boundary\r
    )\r
RETURN\r
    SELECTCOLUMNS(\r
        __Cuts,\r
        "Count", [@Count],\r
        "Cumulative", [@Cumulative],\r
        "People", __Count,\r
        "Total", __Total\r
    )\r
ORDER BY [Count]\r
`;function ie(t=`all`,n=c(i)){return e({connection:`vl`,query:B(re,t),columnMetadata:o},n)}var ae=`EVALUATE\r
// The report's "<cohort> · App / surface → Activity" table, or for Cowork\r
// "Task group → Task category". The grouping columns and measure names are\r
// filled in per cohort by leaderboard-tasks.ts.\r
SUMMARIZECOLUMNS(\r
    ROLLUPADDISSUBTOTAL(\r
        'Chat + Agent Interactions (Audit Logs)'[__GROUP__], "Is Grand Total",\r
        'Chat + Agent Interactions (Audit Logs)'[__LEAF__], "Is Group Total"\r
    ),\r
    // As on the report's Leaderboard page: Security Copilot's automated\r
    // sessions would otherwise top every ranking.\r
    KEEPFILTERS(\r
        FILTER(\r
            ALL('Chat + Agent Interactions (Audit Logs)'[AppHost]),\r
            NOT CONTAINSSTRING('Chat + Agent Interactions (Audit Logs)'[AppHost], "SecurityCopilot")\r
        )\r
    ),\r
    "Active Users", __USERS__,\r
    "Sessions", __SESSIONS__,\r
    "Sessions Per User Per Week", __PER_WEEK__\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [Is Group Total] DESC,\r
    [Sessions] DESC\r
`,$=`Chat + Agent Interactions (Audit Logs)`,oe={group:`AppHost`,leaf:`Behavior_Enriched_Full`,heading:`App / surface / Task Breakdown`,path:`App / surface → Task Breakdown`,groupNoun:`app or surface`,groupPlural:`apps and surfaces`,leafNoun:`Task Breakdown`,leafPlural:`Task Breakdown`},se={group:`Task Breakdown Group`,leaf:`Task Breakdown Category`,heading:`Task Category / Task Breakdown`,path:`Task Category → Task Breakdown`,groupNoun:`Task Category`,groupPlural:`Task Categories`,leafNoun:`Task Breakdown`,leafPlural:`Task Breakdown`};function ce(e){return e===`cowork`?se:oe}function le(e=`all`){let t=ce(e);return{connection:`vl`,query:B(ae,e).replaceAll(`__GROUP__`,t.group).replaceAll(`__LEAF__`,t.leaf),columnMetadata:{[`${$}[${t.group}]`]:{name:`${$}${t.group}`,displayName:t.groupNoun},[`${$}[${t.leaf}]`]:{name:`${$}${t.leaf}`,displayName:t.leafNoun},...Z},levels:t}}function ue(e,t){return l(e,{group:`${$}${t.group}`,leaf:`${$}${t.leaf}`,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:`Who`,fields:J,blankLabel:`Not recorded`})}export{ne as a,M as c,g as d,f,Q as i,O as l,ue as n,W as o,d as p,ie as r,z as s,le as t,E as u};