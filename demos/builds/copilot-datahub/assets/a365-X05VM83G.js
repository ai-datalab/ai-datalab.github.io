import{Nt as e,_ as t,d as n,g as r,h as i,k as a}from"./utils-BNrCx5p8.js";import{i as o,n as s,t as c}from"./report-panels-bwhlLoD6.js";import{n as l}from"./theme.context-CTUe5Kl5.js";import{t as u}from"./dist-Ahf9G91N.js";import{t as d}from"./filter-profiles-CDTsgEcB.js";import{r as ee}from"./query-scheduler-BL26YQ5C.js";import{i as te}from"./stage-filter.context-BzKWF4ea.js";import"./root-nsYLblnc.js";import{a as f,i as p,n as m}from"./vega-visual-CIQVuWi4.js";import{t as h}from"./section-GdvWvtiD.js";import{r as g}from"./tree-grid-hf0dFT4J.js";import{n as ne}from"./source-states-C0S7Vy-_.js";import{r as _,t as re}from"./use-table-query-ChM7V_sI.js";var ie=`// Microsoft 365 Copilot use by the organisation in the export, largest first.\r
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
`,ae={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Organization`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:220}},x:{field:`Active Users`,type:`quantitative`,title:`Copilot active people`},tooltip:[{field:`Organization`,type:`nominal`,title:`Organisation`},{field:`Active Users`,type:`quantitative`,title:`Active people`,format:`,.0f`},{field:`Actions`,type:`quantitative`,title:`Copilot actions`,format:`,.0f`}]}},oe=`// Copilot credits and cost by service, largest cost first.\r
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
`,se={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Service`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Cost`,type:`quantitative`,title:`Cost (USD)`},tooltip:[{field:`Service`,type:`nominal`,title:`Service`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`$,.0f`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`}]}},ce=`// Spending policies with their limits, and the credits charged to each.\r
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
`,le=`// The latest load of each A365 Core table: where it came from, how many rows\r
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
`,ue=`// Microsoft 365 Copilot people by adoption stage: active days in the last full\r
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
`,de={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{x:{field:`Stage`,type:`nominal`,title:null,sort:{field:`Order`,order:`ascending`},axis:{labelAngle:0}},y:{field:`Users`,type:`quantitative`,title:`People`},tooltip:[{field:`Stage`,type:`nominal`,title:`Stage`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share`,format:`.1%`}]}},fe=`// One row of headline figures across the A365 Core exports. Every measure\r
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
`,pe=`// The fifteen agents with the most sessions, and how many people used each.\r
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
`,v={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Agent`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:220}},x:{field:`Sessions`,type:`quantitative`,title:`Sessions`},tooltip:[{field:`Agent`,type:`nominal`,title:`Agent`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Users`,type:`quantitative`,title:`People`,format:`,.0f`}]}},y=`// The twenty-five use cases with the most agent and Cowork sessions. Hours and value\r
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
`,b=`// Use-case sessions by domain, one row per source (Agents, Cowork). Sessions count\r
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
`,x={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Domain`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Sessions`,type:`quantitative`,title:`Use-case sessions`,stack:`zero`},color:{field:`Source`,type:`nominal`,title:`Source`},tooltip:[{field:`Domain`,type:`nominal`,title:`Domain`},{field:`Source`,type:`nominal`,title:`Source`},{field:`Sessions`,type:`quantitative`,title:`Use-case sessions`,format:`,.0f`}]}},S=`// The fifteen agent use cases with the most sessions. Hours saved and value stay\r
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
`,C={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Use Case`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Sessions`,type:`quantitative`,title:`Sessions`},color:{field:`Category`,type:`nominal`,title:`Category`},tooltip:[{field:`Use Case`,type:`nominal`,title:`Use case`},{field:`Category`,type:`nominal`,title:`Category`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Hours Saved`,type:`quantitative`,title:`Hours saved`,format:`,.0f`},{field:`Value`,type:`quantitative`,title:`Value`,format:`$,.0f`}]}},w=`// Active people each week, one row per product, for the weekly trend.\r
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
`,T={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`line`,point:!0},transform:[{calculate:`toDate(datum['Week Start'])`,as:`Week Date`},{calculate:`time(datum['Week Date'])`,as:`Week Order`},{calculate:`timeFormat(datum['Week Date'], '%-d %b')`,as:`Week`}],encoding:{x:{field:`Week`,type:`ordinal`,title:null,sort:{field:`Week Order`,op:`min`,order:`ascending`},axis:{labelAngle:0,labelOverlap:`greedy`}},y:{field:`Users`,type:`quantitative`,title:`Active people`},color:{field:`Product`,type:`nominal`,title:null,sort:[`Microsoft 365 Copilot`,`Agents`,`Cowork`,`GitHub Copilot`],legend:{orient:`top`,direction:`horizontal`,labelLimit:240}},tooltip:[{field:`Week Date`,type:`temporal`,title:`Week starting`,format:`%d %b %Y`},{field:`Product`,type:`nominal`,title:`Product`},{field:`Users`,type:`quantitative`,title:`Active people`,format:`,.0f`}]}},E=(e,t,n)=>({name:e,displayName:t,...n?{format:n}:{}}),D={"[Copilot Active Users]":E(`Copilot Active Users`,`Copilot active people`,`#,0`),"[Copilot Enabled Users]":E(`Copilot Enabled Users`,`Copilot enabled people`,`#,0`),"[Copilot Actions]":E(`Copilot Actions`,`Copilot actions`,`#,0`),"[Copilot Assisted Hours]":E(`Copilot Assisted Hours`,`Assisted hours`,i),"[Agent Users]":E(`Agent Users`,`Agent users`,`#,0`),"[Agents Used]":E(`Agents Used`,`Agents used`,`#,0`),"[Agent Sessions]":E(`Agent Sessions`,`Agent sessions`,`#,0`),"[Agent Credits Used]":E(`Agent Credits Used`,`Agent credits`,`#,0`),"[Cowork Active Users]":E(`Cowork Active Users`,`Cowork active people`,`#,0`),"[Cowork Tasks Completed]":E(`Cowork Tasks Completed`,`Cowork tasks completed`,`#,0`),"[Cowork Credits Used]":E(`Cowork Credits Used`,`Cowork credits`,`#,0`),"[Credits Used]":E(`Credits Used`,`Credits used`,`#,0`),"[Credits Cost]":E(`Credits Cost`,`Credits cost (USD)`,r),"[GitHub Copilot Users]":E(`GitHub Copilot Users`,`GitHub Copilot people`,`#,0`),"[Code Acceptance Rate]":E(`Code Acceptance Rate`,`Code acceptance`,t),"[GitHub Copilot Cost]":E(`GitHub Copilot Cost`,`GitHub Copilot cost`,r),"[People Linked]":E(`People Linked`,`People linked to org data`,`#,0`),"[Last Loaded]":E(`Last Loaded`,`Last loaded`,`dd mmm yyyy hh:mm`)};function O(){return{connection:`dh`,filters:d,query:fe,columnMetadata:D}}var k={"[Week Start]":E(`Week Start`,`Week starting`,`dd mmm yyyy`),"[Product]":E(`Product`,`Product`),"[Users]":E(`Users`,`Active people`,`#,0`)};function A(){return{connection:`dh`,filters:d,query:w,columnMetadata:k,vegaLiteSpec:T}}var j={"[Agent]":E(`Agent`,`Agent`),"[Sessions]":E(`Sessions`,`Sessions`,`#,0`),"[Users]":E(`Users`,`People`,`#,0`)};function M(){return{connection:`dh`,filters:d,query:pe,columnMetadata:j,vegaLiteSpec:v}}var N={"[Organization]":E(`Organization`,`Organisation`),"[Active Users]":E(`Active Users`,`Active people`,`#,0`),"[Actions]":E(`Actions`,`Copilot actions`,`#,0`)};function P(){return{connection:`dh`,filters:d,query:ie,columnMetadata:N,vegaLiteSpec:ae}}var F={"[Stage]":E(`Stage`,`Stage`),"[Order]":E(`Order`,`Order`,`#,0`),"[Users]":E(`Users`,`People`,`#,0`),"[Share]":E(`Share`,`Share`,t)};function I(){return{connection:`dh`,filters:d,query:ue,columnMetadata:F,vegaLiteSpec:de}}var L={"[Use Case]":E(`Use Case`,`Use case`),"[Category]":E(`Category`,`Category`),"[Sessions]":E(`Sessions`,`Sessions`,`#,0`),"[Hours Saved]":E(`Hours Saved`,`Hours saved`,i),"[Value]":E(`Value`,`Value`,r)};function R(){return{connection:`dh`,filters:d,query:S,columnMetadata:L,vegaLiteSpec:C}}var z={"[Domain]":E(`Domain`,`Domain`),"[Source]":E(`Source`,`Source`),"[Sessions]":E(`Sessions`,`Use-case sessions`,`#,0`)};function B(){return{connection:`dh`,filters:d,query:b,columnMetadata:z,vegaLiteSpec:x}}var me={"[Use Case]":E(`Use Case`,`Use case`),"[Domain]":E(`Domain`,`Domain`),"[Category]":E(`Category`,`Category`),"[Agent Sessions]":E(`Agent Sessions`,`Agent sessions`,`#,0`),"[Agent Completion]":E(`Agent Completion`,`Agent completion`,t),"[Cowork Sessions]":E(`Cowork Sessions`,`Cowork sessions`,`#,0`),"[Cowork Success]":E(`Cowork Success`,`Cowork success`,t),"[Cowork Cost]":E(`Cowork Cost`,`Cowork cost (USD)`,r),"[Hours]":E(`Hours`,`Modelled hours`,i),"[Value]":E(`Value`,`Modelled value`,r)};function he(){return{connection:`dh`,filters:d,query:y,columnMetadata:me}}var ge={"[Service]":E(`Service`,`Service`),"[Credits]":E(`Credits`,`Credits`,`#,0`),"[Cost]":E(`Cost`,`Cost (USD)`,r),"[Users]":E(`Users`,`People`,`#,0`)};function _e(){return{connection:`dh`,filters:d,query:oe,columnMetadata:ge,vegaLiteSpec:se}}var ve={"[Policy]":E(`Policy`,`Spending policy`),"[Status]":E(`Status`,`Status`),"[Plan Limit]":E(`Plan Limit`,`Plan limit`,`#,0`),"[User Limit]":E(`User Limit`,`User limit`,`#,0`),"[Credits]":E(`Credits`,`Credits used`,`#,0`),"[Cost]":E(`Cost`,`Cost (USD)`,r),"[Users]":E(`Users`,`People`,`#,0`)};function ye(){return{connection:`dh`,filters:d,query:ce,columnMetadata:ve}}var be={"[Table]":E(`Table`,`Table`),"[Source]":E(`Source`,`Export table`),"[Status]":E(`Status`,`Status`),"[Rows]":E(`Rows`,`Rows`,`#,0`),"[Data From]":E(`Data From`,`From`,`dd mmm yyyy`),"[Data To]":E(`Data To`,`To`,`dd mmm yyyy`),"[Loaded]":E(`Loaded`,`Loaded`,`dd mmm yyyy hh:mm`)};function xe(){return{connection:`dh`,filters:d,query:le,columnMetadata:be}}var V=e(),Se=O(),H=A(),U=M(),W=P(),G=I(),K=R(),q=B(),Ce=he(),J=_e(),we=ye(),Te=xe(),Ee={anchor:n(`a365-overview`),page:`A365 Core`,model:`DataHub App A365 Core`},De=`grid gap-300 md:grid-cols-2 xl:grid-cols-5`,Y=`Load the Viva Insights exports into the A365 Core lakehouse and refresh its model.`;function Oe(){let e=re(Se),{show:t}=te();return e.error!==void 0&&!ee(e.error)?(0,V.jsx)(ne,{...Ee,alias:`dh`,message:e.error,onRetry:e.refetch}):(0,V.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[t(`a365-overview`)&&(0,V.jsx)(ke,{summary:e}),t(`a365-adoption`)&&(0,V.jsx)(Ae,{}),t(`a365-trend`)&&(0,V.jsx)(je,{}),t(`a365-agents`)&&(0,V.jsx)(Me,{}),t(`a365-value`)&&(0,V.jsx)(X,{}),t(`a365-credits`)&&(0,V.jsx)(Fe,{}),t(`a365-orgs`)&&(0,V.jsx)(Ie,{}),t(`a365-sources`)&&(0,V.jsx)(Re,{})]})}function ke({summary:e}){let t=e.row,r=a(t,`[People Linked]`),i=$(t?.[`[Last Loaded]`]);return(0,V.jsxs)(h,{id:n(`a365-overview`),title:`Overview`,description:`Who uses Microsoft 365 Copilot, agents, Cowork and GitHub Copilot, and what the credits cost. From the Viva Insights exports${i?`, last loaded ${i}`:``}.`,children:[(0,V.jsxs)(s,{summary:e,count:5,className:De,emptyTitle:`No A365 exports yet`,emptyDescription:Y,children:[(0,V.jsx)(p,{label:`Copilot active people`,value:a(t,`[Copilot Active Users]`),emphasis:!0,detail:(0,V.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,V.jsx)(f,{label:`Enabled`,value:a(t,`[Copilot Enabled Users]`)}),(0,V.jsx)(f,{label:`Assisted hours`,value:a(t,`[Copilot Assisted Hours]`),format:`hours`})]})}),(0,V.jsx)(p,{label:`Agent users`,value:a(t,`[Agent Users]`),detail:(0,V.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,V.jsx)(f,{label:`Agents used`,value:a(t,`[Agents Used]`)}),(0,V.jsx)(f,{label:`Sessions`,value:a(t,`[Agent Sessions]`)})]})}),(0,V.jsx)(p,{label:`Cowork active people`,value:a(t,`[Cowork Active Users]`),detail:(0,V.jsx)(f,{label:`Tasks completed`,value:a(t,`[Cowork Tasks Completed]`)})}),(0,V.jsx)(p,{label:`Credits used`,value:a(t,`[Credits Used]`),detail:(0,V.jsx)(f,{label:`Cost`,value:a(t,`[Credits Cost]`),format:`money`,prefix:`$`})}),(0,V.jsx)(p,{label:`GitHub Copilot people`,value:a(t,`[GitHub Copilot Users]`),detail:(0,V.jsx)(f,{label:`Code accepted`,value:a(t,`[Code Acceptance Rate]`),format:`percent`})})]}),e.loaded&&t&&r===void 0&&(0,V.jsx)(`p`,{className:`max-w-[80ch] text-[length:var(--text-300)] leading-300 text-muted-foreground`,children:`The exports are de-identified, so nobody is linked to the Entra org data yet. Turn on identifiable export in Viva Insights to break figures down by the org data.`})]})}function Ae(){let e=_(G);return(0,V.jsx)(h,{id:n(`a365-adoption`),title:`Adoption stages`,description:`Copilot-enabled people by active days in the last full month: Beginner 1–5, Developing 6–10, Habitual 11–15, Power 16 or more.`,children:(0,V.jsx)(c,{result:e,spec:G.vegaLiteSpec,height:360,title:`People by adoption stage`,subtitle:`Hover for each stage's share`,emptyTitle:`No adoption stages`,emptyDescription:Y})})}function je(){let e=_(H);return(0,V.jsx)(h,{id:n(`a365-trend`),title:`Weekly trend`,description:`Active people each week, by product.`,children:(0,V.jsx)(c,{result:e,spec:H.vegaLiteSpec,height:420,title:`Active people by week`,subtitle:`One line per product`,emptyTitle:`No weekly activity`,emptyDescription:Y})})}function Me(){let e=_(U);return(0,V.jsx)(h,{id:n(`a365-agents`),title:`Top agents`,description:`The fifteen agents with the most sessions.`,children:(0,V.jsx)(c,{result:e,spec:U.vegaLiteSpec,height:480,title:`Sessions by agent`,subtitle:`Hover for how many people used each`,emptyTitle:`No agent sessions`,emptyDescription:Y})})}var Ne=[{id:`Use Case`,header:`Use case`,width:240},{id:`Domain`,header:`Domain`,width:160},{id:`Category`,header:`Category`,width:180},{id:`Agent Sessions`,header:`Agent sessions`,width:116,numericStyling:!0,cellRenderer:g(`whole`)},{id:`Agent Completion`,header:`Agent completion`,width:120,numericStyling:!0,cellRenderer:g(`percent`)},{id:`Cowork Sessions`,header:`Cowork sessions`,width:120,numericStyling:!0,cellRenderer:g(`whole`)},{id:`Cowork Success`,header:`Cowork success`,width:116,numericStyling:!0,cellRenderer:g(`percent`)},{id:`Cowork Cost`,header:`Cowork cost`,width:108,numericStyling:!0,cellRenderer:g(`money`)},{id:`Hours`,header:`Modelled hours`,width:120,numericStyling:!0,cellRenderer:g(`hours`)},{id:`Value`,header:`Modelled value`,width:120,numericStyling:!0,cellRenderer:g(`money`)}];function X(){let e=_(q),t=_(Ce),r=_(K),{theme:i}=l();return!e.isLoading&&(e.error!==void 0||(e.table?.rows.length??0)===0)?(0,V.jsx)(h,{id:n(`a365-value`),title:`Value by use case`,description:`Agent sessions by use case, from the Agent 365 export. Hours saved and value show when the export includes minutes per use case.`,children:(0,V.jsx)(c,{result:r,spec:K.vegaLiteSpec,height:480,title:`Sessions by use case`,subtitle:`The fifteen busiest; hover for hours saved`,emptyTitle:`No use cases in the export`,emptyDescription:Y})}):(0,V.jsxs)(h,{id:n(`a365-value`),title:`Use cases`,description:`What agents and Cowork are used for, by task taxonomy. Sessions count each use case in a session. Hours and value are modelled estimates, not realised savings.`,children:[(0,V.jsx)(c,{result:e,spec:q.vegaLiteSpec,height:420,title:`Use-case sessions by domain`,subtitle:`Agents and Cowork`,emptyTitle:`No use cases in the export`,emptyDescription:Y}),(0,V.jsx)(o,{result:t,height:m(t.table?.rows.length??10),emptyTitle:`No use cases in the export`,emptyDescription:Y,children:e=>(0,V.jsx)(u,{columns:Ne,data:e,theme:i,header:{title:`Top use cases`,subtitle:`Completion, Cowork cost and modelled value; Other carries no value`}})})]})}var Pe=[{id:`Policy`,header:`Spending policy`,width:220},{id:`Status`,header:`Status`,width:96},{id:`Plan Limit`,header:`Plan limit`,width:108,numericStyling:!0,cellRenderer:g(`whole`)},{id:`User Limit`,header:`User limit`,width:108,numericStyling:!0,cellRenderer:g(`whole`)},{id:`Credits`,header:`Credits used`,width:120,numericStyling:!0,cellRenderer:g(`whole`)},{id:`Cost`,header:`Cost`,width:108,numericStyling:!0,cellRenderer:g(`money`)},{id:`Users`,header:`People`,width:88,numericStyling:!0,cellRenderer:g(`whole`)}];function Fe(){let e=_(J),t=_(we),{theme:r}=l();return(0,V.jsxs)(h,{id:n(`a365-credits`),title:`Credits and policies`,description:`Copilot credit cost by service, and the spending policies the credits are charged to.`,children:[(0,V.jsx)(c,{result:e,spec:J.vegaLiteSpec,height:360,title:`Cost by service`,subtitle:`Hover for credits and people`,emptyTitle:`No credits in the export`,emptyDescription:Y}),(0,V.jsx)(o,{result:t,height:m(t.table?.rows.length??4),emptyTitle:`No spending policies`,emptyDescription:Y,children:e=>(0,V.jsx)(u,{columns:Pe,data:e,theme:r,header:{title:`Spending policies`,subtitle:`Limits and the credits charged to each`}})})]})}function Ie(){let e=_(W);return(0,V.jsx)(h,{id:n(`a365-orgs`),title:`By organisation`,description:`Microsoft 365 Copilot active people by the organisation in the export, largest first.`,children:(0,V.jsx)(c,{result:e,spec:W.vegaLiteSpec,height:480,title:`Copilot active people by organisation`,subtitle:`The fifteen largest`,emptyTitle:`No organisations in the export`,emptyDescription:Y})})}var Le=[{id:`Table`,header:`Table`,width:220},{id:`Source`,header:`Export table`,width:220},{id:`Status`,header:`Status`,width:96},{id:`Rows`,header:`Rows`,width:96,numericStyling:!0,cellRenderer:g(`whole`)},{id:`Data From`,header:`From`,width:112,cellRenderer:Q},{id:`Data To`,header:`To`,width:112,cellRenderer:Q},{id:`Loaded`,header:`Loaded`,width:160,cellRenderer:$}];function Re(){let e=_(Te),{theme:t}=l();return(0,V.jsx)(h,{id:n(`a365-sources`),title:`Data sources`,description:`Every figure on this page comes from the Viva Insights exports, loaded by the A365 Core dataflow and notebook. This is each table's latest load.`,children:(0,V.jsx)(o,{result:e,height:m(e.table?.rows.length??8),emptyTitle:`Nothing loaded yet`,emptyDescription:Y,children:e=>(0,V.jsx)(u,{columns:Le,data:e,theme:t,header:{title:`Load status`,subtitle:`Rows and dates per table`}})})})}function Z(e){if(e instanceof Date)return Number.isNaN(e.getTime())?void 0:e;if(typeof e!=`string`&&typeof e!=`number`)return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t}function Q(e){let t=Z(e);return t?t.toLocaleDateString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}):null}function $(e){let t=Z(e);return t?t.toLocaleString(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}):void 0}export{Oe as A365Screen};