import{I as e,Pt as t,_ as n,d as r,g as i,h as a,k as o}from"./utils-7w_tcnj0.js";import{i as s,n as ee,t as c}from"./report-panels-D8NZTGzE.js";import{n as l}from"./theme.context-KnMEQKKU.js";import{t as u}from"./dist-ht9IkevX.js";import{t as d}from"./filter-profiles-C9NqGU9I.js";import{r as te}from"./query-scheduler-BL26YQ5C.js";import{i as f}from"./stage-filter.context-DuEqum8H.js";import{s as ne}from"./root-DaeA9NIm.js";import{a as p,i as m,n as h}from"./vega-visual-H2mxkcnN.js";import{t as g}from"./section-DL54cLvu.js";import{r as _}from"./tree-grid-DO3e4nG5.js";import{n as re}from"./source-states-DRxTZThP.js";import{r as v,t as ie}from"./use-table-query-B7ILWiF3.js";var ae=`// Microsoft 365 Copilot use by the organisation in the export, largest first.\r
EVALUATE\r
SELECTCOLUMNS (\r
    TOPN (\r
        15,\r
        FILTER (\r
            SUMMARIZECOLUMNS (\r
                'a365_m365_person_week'[Organization],\r
                "Active Users", [Copilot Active Users],\r
                "Actions", [Copilot Actions]\r
            ),\r
            NOT ISBLANK ( [Active Users] ) && NOT ISBLANK ( 'a365_m365_person_week'[Organization] )\r
        ),\r
        [Active Users], DESC\r
    ),\r
    "Organization", 'a365_m365_person_week'[Organization],\r
    "Active Users", [Active Users],\r
    "Actions", [Actions]\r
)\r
ORDER BY [Active Users] DESC\r
`,oe={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Organization`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:220}},x:{field:`Active Users`,type:`quantitative`,title:`Copilot active people`},tooltip:[{field:`Organization`,type:`nominal`,title:`Organisation`},{field:`Active Users`,type:`quantitative`,title:`Active people`,format:`,.0f`},{field:`Actions`,type:`quantitative`,title:`Copilot actions`,format:`,.0f`}]}},se=`// Copilot credits and cost by service, largest cost first.\r
EVALUATE\r
SELECTCOLUMNS (\r
    FILTER (\r
        SUMMARIZECOLUMNS (\r
            'a365_consumption_person_day'[ServiceName],\r
            "Credits", [Credits Used],\r
            "Cost", [Credits Cost (USD)],\r
            "Users", [Credit Users]\r
        ),\r
        NOT ISBLANK ( [Cost] ) && NOT ISBLANK ( 'a365_consumption_person_day'[ServiceName] )\r
    ),\r
    "Service", 'a365_consumption_person_day'[ServiceName],\r
    "Credits", [Credits],\r
    "Cost", [Cost],\r
    "Users", [Users]\r
)\r
ORDER BY [Cost] DESC\r
`,ce={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Service`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Cost`,type:`quantitative`,title:`Cost (USD)`},tooltip:[{field:`Service`,type:`nominal`,title:`Service`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`$,.0f`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`}]}},le=`// Spending policies with their limits, and the credits charged to each.\r
EVALUATE\r
SELECTCOLUMNS (\r
    FILTER (\r
        SUMMARIZECOLUMNS (\r
            'a365_spending_policy_dim'[SpendingPolicyName],\r
            'a365_spending_policy_dim'[Status],\r
            'a365_spending_policy_dim'[PlanLimit],\r
            'a365_spending_policy_dim'[UserLimit],\r
            "Credits", [Credits Used],\r
            "Cost", [Credits Cost (USD)],\r
            "Users", [Credit Users]\r
        ),\r
        NOT ISBLANK ( 'a365_spending_policy_dim'[SpendingPolicyName] )\r
    ),\r
    "Policy", 'a365_spending_policy_dim'[SpendingPolicyName],\r
    "Status", 'a365_spending_policy_dim'[Status],\r
    "Plan Limit", 'a365_spending_policy_dim'[PlanLimit],\r
    "User Limit", 'a365_spending_policy_dim'[UserLimit],\r
    "Credits", [Credits],\r
    "Cost", [Cost],\r
    "Users", [Users]\r
)\r
ORDER BY [Credits] DESC\r
`,ue=`// The latest load of each A365 Core table: where it came from, how many rows\r
// and which dates it covers.\r
EVALUATE\r
VAR latest =\r
    ADDCOLUMNS (\r
        VALUES ( 'a365_load_status'[TableName] ),\r
        "@at", CALCULATE ( MAX ( 'a365_load_status'[LoadedAt] ) )\r
    )\r
RETURN\r
    SELECTCOLUMNS (\r
        FILTER (\r
            'a365_load_status',\r
            'a365_load_status'[LoadedAt]\r
                = MAXX ( FILTER ( latest, [TableName] = EARLIER ( 'a365_load_status'[TableName] ) ), [@at] )\r
        ),\r
        "Table", 'a365_load_status'[TableName],\r
        "Source", 'a365_load_status'[Source],\r
        "Status", 'a365_load_status'[Status],\r
        "Rows", 'a365_load_status'[RowCount],\r
        "Data From", 'a365_load_status'[MinDate],\r
        "Data To", 'a365_load_status'[MaxDate],\r
        "Loaded", 'a365_load_status'[LoadedAt]\r
    )\r
ORDER BY [Table]\r
`,de=`// Microsoft 365 Copilot people by adoption stage: active days in the last full\r
// month. The model blanks any stage below its minimum group size.\r
EVALUATE\r
SELECTCOLUMNS (\r
    FILTER (\r
        ADDCOLUMNS (\r
            VALUES ( 'Adoption Stage'[Stage] ),\r
            "@order", CALCULATE ( MIN ( 'Adoption Stage'[Sort Order] ) ),\r
            "@users", [Copilot Stage Users],\r
            "@share", [Copilot Stage Share]\r
        ),\r
        NOT ISBLANK ( [@users] )\r
    ),\r
    "Stage", 'Adoption Stage'[Stage],\r
    "Order", [@order],\r
    "Users", [@users],\r
    "Share", [@share]\r
)\r
ORDER BY [Order]\r
`,fe={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{x:{field:`Stage`,type:`nominal`,title:null,sort:{field:`Order`,order:`ascending`},axis:{labelAngle:0}},y:{field:`Users`,type:`quantitative`,title:`People`},tooltip:[{field:`Stage`,type:`nominal`,title:`Stage`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share`,format:`.1%`}]}},pe=`// One row of headline figures across the A365 Core exports. Every measure\r
// blanks itself below the model's minimum group size.\r
EVALUATE\r
ROW (\r
    "Copilot Active Users", [Copilot Active Users],\r
    "Copilot Enabled Users", [Copilot Enabled Users],\r
    "Copilot Actions", [Copilot Actions],\r
    "Copilot Assisted Hours", [Copilot Assisted Hours],\r
    "Agent Users", [Agent Users],\r
    "Agents Used", [Agents Used],\r
    "Agent Sessions", [Agent Sessions],\r
    "Agent Credits Used", [Agent Credits Used],\r
    "Cowork Active Users", [Cowork Active Users],\r
    "Cowork Tasks Completed", [Cowork Tasks Completed],\r
    "Cowork Credits Used", [Cowork Credits Used],\r
    "Credits Used", [Credits Used],\r
    "Credits Cost", [Credits Cost (USD)],\r
    "GitHub Copilot Users", [GitHub Copilot Users],\r
    "Code Acceptance Rate", [Code Acceptance Rate],\r
    "GitHub Copilot Cost", [GitHub Copilot Cost],\r
    "People Linked", [People Linked to Org Data],\r
    "Last Loaded", [Last Loaded]\r
)\r
`,y=`// The fifteen agents with the most sessions, and how many people used each.\r
EVALUATE\r
SELECTCOLUMNS (\r
    TOPN (\r
        15,\r
        FILTER (\r
            SUMMARIZECOLUMNS (\r
                'a365_agent_dim'[AgentName],\r
                "Sessions", [Agent Sessions],\r
                "Users", [Agent Users]\r
            ),\r
            NOT ISBLANK ( [Sessions] ) && NOT ISBLANK ( 'a365_agent_dim'[AgentName] )\r
        ),\r
        [Sessions], DESC\r
    ),\r
    "Agent", 'a365_agent_dim'[AgentName],\r
    "Sessions", [Sessions],\r
    "Users", [Users]\r
)\r
ORDER BY [Sessions] DESC\r
`,b={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Agent`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:220}},x:{field:`Sessions`,type:`quantitative`,title:`Sessions`},tooltip:[{field:`Agent`,type:`nominal`,title:`Agent`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`}]}},x=`// The twenty-five use cases with the most agent and Cowork sessions. Hours and value\r
// are modelled from the use-case taxonomy; Other and unclassified use cases carry none.\r
EVALUATE\r
SELECTCOLUMNS (\r
    TOPN (\r
        25,\r
        FILTER (\r
            SUMMARIZECOLUMNS (\r
                'a365_task_taxonomy_dim'[SubSubCategoryID],\r
                'a365_task_taxonomy_dim'[Domain],\r
                'a365_task_taxonomy_dim'[Category],\r
                'a365_task_taxonomy_dim'[UseCaseName],\r
                "Agents", [Agent Use Case Sessions],\r
                "Completion", [Agent Task Completion Rate],\r
                "Cowork", [Cowork Use Case Sessions],\r
                "Success", [Cowork Task Success Rate],\r
                "Cost", [Cowork Use Case Cost],\r
                "Hours", [Cowork Assisted Hours (Use Cases)],\r
                "Value", [Cowork Assisted Value (Use Cases)]\r
            ),\r
            NOT ISBLANK ( [Agents] ) || NOT ISBLANK ( [Cowork] )\r
        ),\r
        COALESCE ( [Agents], 0 ) + COALESCE ( [Cowork], 0 ), DESC\r
    ),\r
    "Use Case", 'a365_task_taxonomy_dim'[UseCaseName],\r
    "Domain", 'a365_task_taxonomy_dim'[Domain],\r
    "Category", 'a365_task_taxonomy_dim'[Category],\r
    "Agent Sessions", [Agents],\r
    "Agent Completion", [Completion],\r
    "Cowork Sessions", [Cowork],\r
    "Cowork Success", [Success],\r
    "Cowork Cost", [Cost],\r
    "Hours", [Hours],\r
    "Value", [Value]\r
)\r
ORDER BY [Agent Sessions] + [Cowork Sessions] DESC\r
`,S=`// Use-case sessions by domain, one row per source (Agents, Cowork). Sessions count\r
// session x use-case occurrences from the Agent 365 use-case exports.\r
EVALUATE\r
VAR _domains =\r
    FILTER (\r
        SUMMARIZECOLUMNS (\r
            'a365_task_taxonomy_dim'[Domain],\r
            "Agents", [Agent Use Case Sessions],\r
            "Cowork", [Cowork Use Case Sessions]\r
        ),\r
        ( NOT ISBLANK ( [Agents] ) || NOT ISBLANK ( [Cowork] ) )\r
            && NOT ISBLANK ( 'a365_task_taxonomy_dim'[Domain] )\r
    )\r
RETURN\r
    UNION (\r
        SELECTCOLUMNS (\r
            FILTER ( _domains, NOT ISBLANK ( [Agents] ) ),\r
            "Domain", 'a365_task_taxonomy_dim'[Domain],\r
            "Source", "Agents",\r
            "Sessions", [Agents]\r
        ),\r
        SELECTCOLUMNS (\r
            FILTER ( _domains, NOT ISBLANK ( [Cowork] ) ),\r
            "Domain", 'a365_task_taxonomy_dim'[Domain],\r
            "Source", "Cowork",\r
            "Sessions", [Cowork]\r
        )\r
    )\r
ORDER BY [Sessions] DESC\r
`,C={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Domain`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Sessions`,type:`quantitative`,title:`Use-case sessions`,stack:`zero`},color:{field:`Source`,type:`nominal`,title:`Source`},tooltip:[{field:`Domain`,type:`nominal`,title:`Domain`},{field:`Source`,type:`nominal`,title:`Source`},{field:`Sessions`,type:`quantitative`,title:`Use-case sessions`,format:`,.0f`}]}},w=`// The fifteen agent use cases with the most sessions. Hours saved and value stay\r
// blank unless the export carries minutes per use case.\r
EVALUATE\r
SELECTCOLUMNS (\r
    TOPN (\r
        15,\r
        FILTER (\r
            SUMMARIZECOLUMNS (\r
                'a365_usecase_dim'[UseCaseName],\r
                'a365_usecase_dim'[Category],\r
                "Sessions", [Use Case Sessions],\r
                "Hours Saved", [Use Case Hours Saved],\r
                "Value", [Use Case Value]\r
            ),\r
            NOT ISBLANK ( [Sessions] ) && NOT ISBLANK ( 'a365_usecase_dim'[UseCaseName] )\r
        ),\r
        [Sessions], DESC\r
    ),\r
    "Use Case", 'a365_usecase_dim'[UseCaseName],\r
    "Category", 'a365_usecase_dim'[Category],\r
    "Sessions", [Sessions],\r
    "Hours Saved", [Hours Saved],\r
    "Value", [Value]\r
)\r
ORDER BY [Sessions] DESC\r
`,T={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Use Case`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Sessions`,type:`quantitative`,title:`Sessions`},color:{field:`Category`,type:`nominal`,title:`Category`},tooltip:[{field:`Use Case`,type:`nominal`,title:`Use case`},{field:`Category`,type:`nominal`,title:`Category`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Hours Saved`,type:`quantitative`,title:`Hours saved`,format:`,.0f`},{field:`Value`,type:`quantitative`,title:`Value`,format:`$,.0f`}]}},E=`// Active people each week, one row per product, for the weekly trend.\r
DEFINE\r
    VAR weeks =\r
        SUMMARIZECOLUMNS (\r
            'Calendar'[Week Start],\r
            "Copilot", [Copilot Active Users],\r
            "Agents", [Agent Users],\r
            "Cowork", [Cowork Active Users],\r
            "GitHub Copilot", [GitHub Copilot Users]\r
        )\r
    VAR byProduct =\r
        UNION (\r
            SELECTCOLUMNS ( weeks, "Week Start", 'Calendar'[Week Start], "Product", "Microsoft 365 Copilot", "Users", [Copilot] ),\r
            SELECTCOLUMNS ( weeks, "Week Start", 'Calendar'[Week Start], "Product", "Agents", "Users", [Agents] ),\r
            SELECTCOLUMNS ( weeks, "Week Start", 'Calendar'[Week Start], "Product", "Cowork", "Users", [Cowork] ),\r
            SELECTCOLUMNS ( weeks, "Week Start", 'Calendar'[Week Start], "Product", "GitHub Copilot", "Users", [GitHub Copilot] )\r
        )\r
EVALUATE\r
    FILTER ( byProduct, NOT ISBLANK ( [Users] ) )\r
ORDER BY [Week Start], [Product]\r
`,D={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`line`,point:!0},transform:[{calculate:`toDate(datum['Week Start'])`,as:`Week Date`}],encoding:{x:{field:`Week Date`,type:`temporal`,title:null,axis:{tickCount:{interval:`week`,step:1},labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0}},y:{field:`Users`,type:`quantitative`,title:`Active people`},color:{field:`Product`,type:`nominal`,title:null,sort:[`Microsoft 365 Copilot`,`Agents`,`Cowork`,`GitHub Copilot`],legend:{orient:`top`,direction:`horizontal`,labelLimit:240}},tooltip:[{field:`Week Date`,type:`temporal`,title:`Week starting`,format:`%d %b %Y`},{field:`Product`,type:`nominal`,title:`Product`},{field:`Users`,type:`quantitative`,title:`Active people`,format:`,.0f`}]}},O=(e,t,n)=>({name:e,displayName:t,...n?{format:n}:{}}),k={"[Copilot Active Users]":O(`Copilot Active Users`,`Copilot active people`,`#,0`),"[Copilot Enabled Users]":O(`Copilot Enabled Users`,`Copilot enabled people`,`#,0`),"[Copilot Actions]":O(`Copilot Actions`,`Copilot actions`,`#,0`),"[Copilot Assisted Hours]":O(`Copilot Assisted Hours`,`Assisted hours`,a),"[Agent Users]":O(`Agent Users`,`Agent users`,`#,0`),"[Agents Used]":O(`Agents Used`,`Agents used`,`#,0`),"[Agent Sessions]":O(`Agent Sessions`,`Agent sessions`,`#,0`),"[Agent Credits Used]":O(`Agent Credits Used`,`Agent credits`,`#,0`),"[Cowork Active Users]":O(`Cowork Active Users`,`Cowork active people`,`#,0`),"[Cowork Tasks Completed]":O(`Cowork Tasks Completed`,`Cowork tasks completed`,`#,0`),"[Cowork Credits Used]":O(`Cowork Credits Used`,`Cowork credits`,`#,0`),"[Credits Used]":O(`Credits Used`,`Credits used`,`#,0`),"[Credits Cost]":O(`Credits Cost`,`Credits cost (USD)`,i),"[GitHub Copilot Users]":O(`GitHub Copilot Users`,`GitHub Copilot people`,`#,0`),"[Code Acceptance Rate]":O(`Code Acceptance Rate`,`Code acceptance`,n),"[GitHub Copilot Cost]":O(`GitHub Copilot Cost`,`GitHub Copilot cost`,i),"[People Linked]":O(`People Linked`,`People linked to org data`,`#,0`),"[Last Loaded]":O(`Last Loaded`,`Last loaded`,`dd mmm yyyy hh:mm`)};function A(){return{connection:`dh`,filters:d,query:pe,columnMetadata:k}}var j={"[Week Start]":O(`Week Start`,`Week starting`,`dd mmm yyyy`),"[Product]":O(`Product`,`Product`),"[Users]":O(`Users`,`Active people`,`#,0`)};function M(){return{connection:`dh`,filters:d,query:E,columnMetadata:j,vegaLiteSpec:D}}var N={"[Agent]":O(`Agent`,`Agent`),"[Sessions]":O(`Sessions`,`Sessions`,`#,0`),"[Users]":O(`Users`,`People`,`#,0`)};function P(){return{connection:`dh`,filters:d,query:y,columnMetadata:N,vegaLiteSpec:b}}var F={"[Organization]":O(`Organization`,`Organisation`),"[Active Users]":O(`Active Users`,`Active people`,`#,0`),"[Actions]":O(`Actions`,`Copilot actions`,`#,0`)};function I(){return{connection:`dh`,filters:d,query:ae,columnMetadata:F,vegaLiteSpec:oe}}var L={"[Stage]":O(`Stage`,`Stage`),"[Order]":O(`Order`,`Order`,`#,0`),"[Users]":O(`Users`,`People`,`#,0`),"[Share]":O(`Share`,`Share`,n)};function R(){return{connection:`dh`,filters:d,query:de,columnMetadata:L,vegaLiteSpec:fe}}var z={"[Use Case]":O(`Use Case`,`Use case`),"[Category]":O(`Category`,`Category`),"[Sessions]":O(`Sessions`,`Sessions`,`#,0`),"[Hours Saved]":O(`Hours Saved`,`Hours saved`,a),"[Value]":O(`Value`,`Value`,i)};function B(){return{connection:`dh`,filters:d,query:w,columnMetadata:z,vegaLiteSpec:T}}var me={"[Domain]":O(`Domain`,`Domain`),"[Source]":O(`Source`,`Source`),"[Sessions]":O(`Sessions`,`Use-case sessions`,`#,0`)};function he(){return{connection:`dh`,filters:d,query:S,columnMetadata:me,vegaLiteSpec:C}}var ge={"[Use Case]":O(`Use Case`,`Use case`),"[Domain]":O(`Domain`,`Domain`),"[Category]":O(`Category`,`Category`),"[Agent Sessions]":O(`Agent Sessions`,`Agent sessions`,`#,0`),"[Agent Completion]":O(`Agent Completion`,`Agent completion`,n),"[Cowork Sessions]":O(`Cowork Sessions`,`Cowork sessions`,`#,0`),"[Cowork Success]":O(`Cowork Success`,`Cowork success`,n),"[Cowork Cost]":O(`Cowork Cost`,`Cowork cost (USD)`,i),"[Hours]":O(`Hours`,`Modelled hours`,a),"[Value]":O(`Value`,`Modelled value`,i)};function _e(){return{connection:`dh`,filters:d,query:x,columnMetadata:ge}}var ve={"[Service]":O(`Service`,`Service`),"[Credits]":O(`Credits`,`Credits`,`#,0`),"[Cost]":O(`Cost`,`Cost (USD)`,i),"[Users]":O(`Users`,`People`,`#,0`)};function ye(){return{connection:`dh`,filters:d,query:se,columnMetadata:ve,vegaLiteSpec:ce}}var be={"[Policy]":O(`Policy`,`Spending policy`),"[Status]":O(`Status`,`Status`),"[Plan Limit]":O(`Plan Limit`,`Plan limit`,`#,0`),"[User Limit]":O(`User Limit`,`User limit`,`#,0`),"[Credits]":O(`Credits`,`Credits used`,`#,0`),"[Cost]":O(`Cost`,`Cost (USD)`,i),"[Users]":O(`Users`,`People`,`#,0`)};function xe(){return{connection:`dh`,filters:d,query:le,columnMetadata:be}}var Se={"[Table]":O(`Table`,`Table`),"[Source]":O(`Source`,`Export table`),"[Status]":O(`Status`,`Status`),"[Rows]":O(`Rows`,`Rows`,`#,0`),"[Data From]":O(`Data From`,`From`,`dd mmm yyyy`),"[Data To]":O(`Data To`,`To`,`dd mmm yyyy`),"[Loaded]":O(`Loaded`,`Loaded`,`dd mmm yyyy hh:mm`)};function Ce(){return{connection:`dh`,filters:d,query:ue,columnMetadata:Se}}var V=t(),we=A(),H=M(),U=P(),W=I(),G=R(),K=B(),q=he(),Te=_e(),J=ye(),Ee=xe(),De=Ce(),Oe=()=>({anchor:r(`a365-overview`),page:`A365 Core`,model:e()?`DataHub App (Lite)`:`DataHub App A365 Core`}),ke=`grid gap-300 md:grid-cols-2 xl:grid-cols-5`,Y=()=>e()?`Sign the DataHub App (Lite) model in to Viva Insights, then refresh it.`:`Load the Viva Insights exports into the A365 Core lakehouse and refresh its model.`;function Ae(){let e=ie(we),{show:t}=f();return e.error!==void 0&&!te(e.error)?(0,V.jsx)(re,{...Oe(),alias:`dh`,message:e.error,onRetry:e.refetch}):(0,V.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[t(`a365-overview`)&&(0,V.jsx)(je,{summary:e}),t(`a365-adoption`)&&(0,V.jsx)(Me,{}),t(`a365-trend`)&&(0,V.jsx)(Ne,{}),t(`a365-agents`)&&(0,V.jsx)(Pe,{}),t(`a365-value`)&&(0,V.jsx)(Ie,{}),t(`a365-credits`)&&(0,V.jsx)(Re,{}),t(`a365-orgs`)&&(0,V.jsx)(ze,{}),t(`a365-sources`)&&(0,V.jsx)(Ve,{})]})}function je({summary:e}){let t=e.row,n=o(t,`[People Linked]`),i=$(t?.[`[Last Loaded]`]);return(0,V.jsxs)(g,{id:r(`a365-overview`),title:`Overview`,description:`Who uses Microsoft 365 Copilot, agents, Cowork and GitHub Copilot, and what the credits cost. From the Viva Insights exports${i?`, last loaded ${i}`:``}.`,children:[(0,V.jsxs)(ee,{summary:e,count:5,className:ke,emptyTitle:`No A365 exports yet`,emptyDescription:Y(),children:[(0,V.jsx)(m,{label:`Copilot active people`,value:o(t,`[Copilot Active Users]`),emphasis:!0,detail:(0,V.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,V.jsx)(p,{label:`Enabled`,value:o(t,`[Copilot Enabled Users]`)}),(0,V.jsx)(p,{label:`Assisted hours`,value:o(t,`[Copilot Assisted Hours]`),format:`hours`})]})}),(0,V.jsx)(m,{label:`Agent users`,value:o(t,`[Agent Users]`),detail:(0,V.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,V.jsx)(p,{label:`Agents used`,value:o(t,`[Agents Used]`)}),(0,V.jsx)(p,{label:`Sessions`,value:o(t,`[Agent Sessions]`)})]})}),(0,V.jsx)(m,{label:`Cowork active people`,value:o(t,`[Cowork Active Users]`),detail:(0,V.jsx)(p,{label:`Tasks completed`,value:o(t,`[Cowork Tasks Completed]`)})}),(0,V.jsx)(m,{label:`Credits used`,value:o(t,`[Credits Used]`),detail:(0,V.jsx)(p,{label:`Cost`,value:o(t,`[Credits Cost]`),format:`money`,prefix:`$`})}),(0,V.jsx)(m,{label:`GitHub Copilot people`,value:o(t,`[GitHub Copilot Users]`),detail:(0,V.jsx)(p,{label:`Code accepted`,value:o(t,`[Code Acceptance Rate]`),format:`percent`})})]}),e.loaded&&t&&n===void 0&&(0,V.jsx)(`p`,{className:`max-w-[80ch] text-[length:var(--text-300)] leading-300 text-muted-foreground`,children:`The exports are de-identified, so nobody is linked to the Entra org data yet. Turn on identifiable export in Viva Insights to break figures down by the org data.`})]})}function Me(){let e=v(G);return(0,V.jsx)(g,{id:r(`a365-adoption`),title:`Adoption stages`,description:`Copilot-enabled people by active days in the last full month: Beginner 1–5, Developing 6–10, Habitual 11–15, Power 16 or more.`,children:(0,V.jsx)(c,{result:e,spec:G.vegaLiteSpec,height:360,title:`People by adoption stage`,subtitle:`Hover for each stage's share`,emptyTitle:`No adoption stages`,emptyDescription:Y()})})}function Ne(){let e=v(H);return(0,V.jsx)(g,{id:r(`a365-trend`),title:`Weekly trend`,description:`Active people each week, by product.`,children:(0,V.jsx)(c,{result:e,spec:H.vegaLiteSpec,height:420,title:`Active people by week`,subtitle:`One line per product`,emptyTitle:`No weekly activity`,emptyDescription:Y()})})}function Pe(){let e=v(U);return(0,V.jsx)(g,{id:r(`a365-agents`),title:`Top agents`,description:`The fifteen agents with the most sessions.`,children:(0,V.jsx)(c,{result:e,spec:U.vegaLiteSpec,height:480,title:`Sessions by agent`,subtitle:`Hover for how many people used each`,emptyTitle:`No agent sessions`,emptyDescription:Y()})})}var Fe=[{id:`Use Case`,header:`Use case`,width:240},{id:`Domain`,header:`Domain`,width:160},{id:`Category`,header:`Category`,width:180},{id:`Agent Sessions`,header:`Agent sessions`,width:116,numericStyling:!0,cellRenderer:_(`whole`)},{id:`Agent Completion`,header:`Agent completion`,width:120,numericStyling:!0,cellRenderer:_(`percent`)},{id:`Cowork Sessions`,header:`Cowork sessions`,width:120,numericStyling:!0,cellRenderer:_(`whole`)},{id:`Cowork Success`,header:`Cowork success`,width:116,numericStyling:!0,cellRenderer:_(`percent`)},{id:`Cowork Cost`,header:`Cowork cost`,width:108,numericStyling:!0,cellRenderer:_(`money`)},{id:`Hours`,header:`Modelled hours`,width:120,numericStyling:!0,cellRenderer:_(`hours`)},{id:`Value`,header:`Modelled value`,width:120,numericStyling:!0,cellRenderer:_(`money`)}];function Ie(){return e()?(0,V.jsx)(g,{id:r(`a365-value`),title:`Use cases`,description:`What agents and Cowork are used for, by task taxonomy.`,children:(0,V.jsx)(ne,{title:`Needs Fabric or Azure`,description:`Use cases come from the Agent 365 use-case exports, which Lite doesn't load.`})}):(0,V.jsx)(Le,{})}function Le(){let e=v(q),t=v(Te),n=v(K),{theme:i}=l();return!e.isLoading&&(e.error!==void 0||(e.table?.rows.length??0)===0)?(0,V.jsx)(g,{id:r(`a365-value`),title:`Value by use case`,description:`Agent sessions by use case, from the Agent 365 export. Hours saved and value show when the export includes minutes per use case.`,children:(0,V.jsx)(c,{result:n,spec:K.vegaLiteSpec,height:480,title:`Sessions by use case`,subtitle:`The fifteen busiest; hover for hours saved`,emptyTitle:`No use cases in the export`,emptyDescription:Y()})}):(0,V.jsxs)(g,{id:r(`a365-value`),title:`Use cases`,description:`What agents and Cowork are used for, by task taxonomy. Sessions count each use case in a session. Hours and value are modelled estimates, not realised savings.`,children:[(0,V.jsx)(c,{result:e,spec:q.vegaLiteSpec,height:420,title:`Use-case sessions by domain`,subtitle:`Agents and Cowork`,emptyTitle:`No use cases in the export`,emptyDescription:Y()}),(0,V.jsx)(s,{result:t,height:h(t.table?.rows.length??10),emptyTitle:`No use cases in the export`,emptyDescription:Y(),children:e=>(0,V.jsx)(u,{columns:Fe,data:e,theme:i,header:{title:`Top use cases`,subtitle:`Completion, Cowork cost and modelled value; Other carries no value`}})})]})}var X=[{id:`Policy`,header:`Spending policy`,width:220},{id:`Status`,header:`Status`,width:96},{id:`Plan Limit`,header:`Plan limit`,width:108,numericStyling:!0,cellRenderer:_(`whole`)},{id:`User Limit`,header:`User limit`,width:108,numericStyling:!0,cellRenderer:_(`whole`)},{id:`Credits`,header:`Credits used`,width:120,numericStyling:!0,cellRenderer:_(`whole`)},{id:`Cost`,header:`Cost`,width:108,numericStyling:!0,cellRenderer:_(`money`)},{id:`Users`,header:`People`,width:88,numericStyling:!0,cellRenderer:_(`whole`)}];function Re(){let e=v(J),t=v(Ee),{theme:n}=l();return(0,V.jsxs)(g,{id:r(`a365-credits`),title:`Credits and policies`,description:`Copilot credit cost by service, and the spending policies the credits are charged to.`,children:[(0,V.jsx)(c,{result:e,spec:J.vegaLiteSpec,height:360,title:`Cost by service`,subtitle:`Hover for credits and people`,emptyTitle:`No credits in the export`,emptyDescription:Y()}),(0,V.jsx)(s,{result:t,height:h(t.table?.rows.length??4),emptyTitle:`No spending policies`,emptyDescription:Y(),children:e=>(0,V.jsx)(u,{columns:X,data:e,theme:n,header:{title:`Spending policies`,subtitle:`Limits and the credits charged to each`}})})]})}function ze(){let e=v(W);return(0,V.jsx)(g,{id:r(`a365-orgs`),title:`By organisation`,description:`Microsoft 365 Copilot active people by the organisation in the export, largest first.`,children:(0,V.jsx)(c,{result:e,spec:W.vegaLiteSpec,height:480,title:`Copilot active people by organisation`,subtitle:`The fifteen largest`,emptyTitle:`No organisations in the export`,emptyDescription:Y()})})}var Be=[{id:`Table`,header:`Table`,width:220},{id:`Source`,header:`Export table`,width:220},{id:`Status`,header:`Status`,width:96},{id:`Rows`,header:`Rows`,width:96,numericStyling:!0,cellRenderer:_(`whole`)},{id:`Data From`,header:`From`,width:112,cellRenderer:Q},{id:`Data To`,header:`To`,width:112,cellRenderer:Q},{id:`Loaded`,header:`Loaded`,width:160,cellRenderer:$}];function Ve(){let e=v(De),{theme:t}=l();return(0,V.jsx)(g,{id:r(`a365-sources`),title:`Data sources`,description:`Every figure on this page comes from the Viva Insights exports, loaded by the A365 Core dataflow and notebook. This is each table's latest load.`,children:(0,V.jsx)(s,{result:e,height:h(e.table?.rows.length??8),emptyTitle:`Nothing loaded yet`,emptyDescription:Y(),children:e=>(0,V.jsx)(u,{columns:Be,data:e,theme:t,header:{title:`Load status`,subtitle:`Rows and dates per table`}})})})}function Z(e){if(e instanceof Date)return Number.isNaN(e.getTime())?void 0:e;if(typeof e!=`string`&&typeof e!=`number`)return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t}function Q(e){let t=Z(e);return t?t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}):null}function $(e){let t=Z(e);return t?t.toLocaleString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}):void 0}export{Ae as A365Screen};