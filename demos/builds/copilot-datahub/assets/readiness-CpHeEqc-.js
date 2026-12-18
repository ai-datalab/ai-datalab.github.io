import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t}from"./createLucideIcon-BXuy7Wl9.js";import{A as n,Et as r,M as i,Pt as a,_ as o,d as s,k as c,t as l}from"./utils-BrsS2HEw.js";import{t as u}from"./on-demand-PfUw3is0.js";import{n as d}from"./theme.context-CsF1z2JC.js";import{t as f}from"./dist-CNo6FNPB.js";import{i as p}from"./stage-filter.context-CKx0Wlde.js";import{c as m,k as h,l as g,s as _}from"./root-aSfzaE8c.js";import{a as v,i as y}from"./vega-visual-B7hS_qKi.js";import{t as b}from"./format-kpi-SDitGJ6u.js";import{t as x}from"./section-CZvfy8lk.js";import{a as S,n as C,r as w}from"./list-total-CS1wtYl6.js";import{a as T,n as E,t as D}from"./heat-JiIjA9J2.js";import{t as O}from"./to-data-table-DHzdyPpP.js";import{t as k}from"./use-filtered-query-BAwdioGO.js";import{t as A}from"./not-filtered-hint-DY8-N7X3.js";import{n as j,t as M}from"./agents-BuFgSbMr.js";import{a as N,i as ee,n as P,r as F}from"./licensing-BDVPY6cU.js";import{t as I}from"./expansion-map-D3gl8GYW.js";import{t as L}from"./use-m365-activity-BQjx8WZQ.js";var R=`EVALUATE\r
ROW(\r
    "Eligible Users", [Cowork Fit: Eligible Users],\r
    "Surfaces Per Day", [Cowork Fit: Surfaces Per Active Day],\r
    "Prompts Per Session", [Cowork Fit: Session Depth],\r
    "Agent User Share", [Cowork Fit: Agent User Share]\r
)`,z={"[Eligible Users]":{name:`Eligible Users`,displayName:`Eligible users`,format:`#,0`},"[Surfaces Per Day]":{name:`Surfaces Per Day`,displayName:`Apps per active day`,format:`0.0`},"[Prompts Per Session]":{name:`Prompts Per Session`,displayName:`Prompts per session`,format:`0.0`},"[Agent User Share]":{name:`Agent User Share`,displayName:`% already using agents`,format:o}};function B(){return{connection:`vl`,query:R,columnMetadata:z}}var V=`EVALUATE\r
-- A team's readiness score is the average of its people's scores, the order\r
-- the model's \`Cowork Readiness Rank (Dynamic)\` ranks teams in. People are\r
-- scored once, against the broadest and deepest user in the selection, as\r
-- the measure scores them: everyone with recorded use who has not tried Cowork.\r
VAR __People =\r
    FILTER(\r
        ADDCOLUMNS(\r
            VALUES('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
            "@b", [Cowork Readiness: Surfaces Per Day],\r
            "@d", CALCULATE([Prompts per Observed Session], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is_Cowork] = FALSE())),\r
            "@a", IF(COALESCE(CALCULATE([Observed Agent Sessions]), 0) > 0, 1, 0),\r
            "@cw", COALESCE(CALCULATE([Observed Sessions], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is_Cowork] = TRUE())), 0)\r
        ),\r
        [@cw] = 0 && NOT ISBLANK([@b]) && NOT ISBLANK([@d])\r
    )\r
VAR __MaxB = MAXX(__People, [@b])\r
VAR __MaxD = MAXX(__People, [@d])\r
VAR __Scored =\r
    ADDCOLUMNS(\r
        __People,\r
        "@s",\r
            ROUND(\r
                45 * MIN(DIVIDE([@b], __MaxB, 0), 1)\r
                    + 35 * MIN(DIVIDE([@d], __MaxD, 0), 1)\r
                    + 20 * [@a],\r
                0\r
            )\r
    )\r
RETURN\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Org Data'[Organization],\r
            "@Eligible", [Cowork Fit: Eligible Users],\r
            "@Surfaces", [Cowork Readiness: Surfaces Per Day],\r
            "@Depth", [Cowork Readiness: Prompts Per Session],\r
            "@AgentShare", [Cowork Fit: Agent User Share],\r
            "@Score",\r
                ROUND(\r
                    AVERAGEX(\r
                        FILTER(\r
                            __Scored,\r
                            'Chat + Agent Interactions (Audit Logs)'[Audit_UserId]\r
                                IN VALUES('Chat + Agent Interactions (Audit Logs)'[Audit_UserId])\r
                        ),\r
                        [@s]\r
                    ),\r
                    0\r
                )\r
        ),\r
        NOT ISBLANK('Chat + Agent Org Data'[Organization])\r
            && NOT ISBLANK([@Eligible])\r
            && NOT ISBLANK([@Surfaces])\r
    ),\r
    "Organization", 'Chat + Agent Org Data'[Organization],\r
    "Eligible Users", [@Eligible],\r
    "Readiness Score", [@Score],\r
    "Surfaces Per Day", [@Surfaces],\r
    "Prompts Per Session", [@Depth],\r
    "Agent User Share", [@AgentShare]\r
)\r
ORDER BY [Readiness Score] DESC, [Eligible Users] DESC, [Organization]\r
`,H={"[Organization]":{name:`Organization`,displayName:`Organization`},"[Eligible Users]":{name:`Eligible Users`,displayName:`Eligible users`,format:`#,0`},"[Readiness Score]":{name:`Readiness Score`,displayName:`Readiness score`,format:`#,0`},"[Surfaces Per Day]":{name:`Surfaces Per Day`,displayName:`Apps per active day`,format:`0.0`},"[Prompts Per Session]":{name:`Prompts Per Session`,displayName:`Prompts per session`,format:`0.0`},"[Agent User Share]":{name:`Agent User Share`,displayName:`% already using agents`,format:o}};function U(){return{connection:`vl`,query:V,columnMetadata:H}}var W=`EVALUATE\r
ROW(\r
    "Active Unlicensed Users", [Active Unlicensed Users],\r
    "Unlicensed Share", [Unlicensed Share of Active Users],\r
    "Median Sessions Per User Per Week", [Median Unlicensed Sessions Per User Per Week],\r
    "Observed Sessions Per User Per Week", [Observed Unlicensed Sessions per User per Week]\r
)\r
`,G={"[Active Unlicensed Users]":{name:`Active Unlicensed Users`,displayName:`Active unlicensed users`,format:`#,0`},"[Unlicensed Share]":{name:`Unlicensed Share`,displayName:`Unlicensed share`,format:o},"[Median Sessions Per User Per Week]":{name:`Median Sessions Per User Per Week`,displayName:`Median sessions per user per week`,format:`0.0`},"[Observed Sessions Per User Per Week]":{name:`Observed Sessions Per User Per Week`,displayName:`Observed sessions per user per week`,format:`0.0`}};function K(){return{connection:`vl`,query:W,columnMetadata:G}}var q=`EVALUATE\r
-- The model scores a team as it scores a person, from the team's median\r
-- unlicensed user: 60 for tasks a week, capped at 30, and 40 for active days\r
-- a week, capped at 5.\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Org Data'[Organization],\r
            "@ActiveUnlicensed", [Active Unlicensed Users],\r
            "@Score", [License Priority Score (User)],\r
            "@ActiveDays", [Average Active Days Per User Per Week (Unlicensed Chat)],\r
            "@Sessions", [Observed Unlicensed Sessions per User per Week]\r
        ),\r
        NOT ISBLANK('Chat + Agent Org Data'[Organization])\r
            && COALESCE([@ActiveUnlicensed], 0) > 0\r
    ),\r
    "Organization", 'Chat + Agent Org Data'[Organization],\r
    "Active Unlicensed Users", [@ActiveUnlicensed],\r
    "Priority Score", [@Score],\r
    "Active Days Per Week", [@ActiveDays],\r
    "Sessions Per User Per Week", [@Sessions]\r
)\r
ORDER BY [Priority Score] DESC, [Active Unlicensed Users] DESC, [Organization]\r
`,J={"[Organization]":{name:`Organization`,displayName:`Organization`},"[Active Unlicensed Users]":{name:`Active Unlicensed Users`,displayName:`Active unlicensed users`,format:`#,0`},"[Priority Score]":{name:`Priority Score`,displayName:`Priority score`,format:`#,0`},"[Active Days Per Week]":{name:`Active Days Per Week`,displayName:`Active days per week`,format:`0.0`},"[Sessions Per User Per Week]":{name:`Sessions Per User Per Week`,displayName:`Sessions per user per week`,format:`0.0`}};function Y(){return{connection:`vl`,query:q,columnMetadata:J}}var X=e(t(),1),Z=a(),Q={score:`Readiness Score`,people:`Eligible Users`},te={score:`Readiness score`,people:`People yet to try Cowork`},ne=[{field:`Surfaces Per Day`,title:`Apps per active day`,format:`,.1f`},{field:`Prompts Per Session`,title:`Prompts per session`,format:`,.1f`},{field:`Agent User Share`,title:`Already using agents`,format:`.0%`}],re={title:({plural:e})=>`No ${e} to compare`,description:`Nobody without Cowork has recorded Copilot use in this period.`},ie=e=>`Readiness score: 45% breadth (apps used a day), 35% depth (prompts per session) and 20% agent use, averaged across the ${e}'s people yet to try Cowork.`;function ae(e,t){return[{id:`Rank`,header:`Rank`,width:88,numericStyling:!0,cellRenderer:T({domain:E(t,`Rank`,{reverse:!0}),format:D(t,`Rank`)})},{id:`User`,header:`User`,width:260},{id:`Organization`,header:e,minWidth:160},{id:`Surfaces Per Day`,header:`Apps per active day`,numericStyling:!0},{id:`Prompts Per Session`,header:`Prompts per session`,numericStyling:!0},{id:`Uses Agents`,header:`Uses agents`}]}function oe(){let e=k(B()),t=(0,X.useMemo)(()=>e.data?.status===`success`?i(e.data.table):void 0,[e.data]);return(0,Z.jsxs)(x,{id:s(`cowork-readiness`),title:`Cowork readiness`,description:`Copilot users who haven't tried Cowork yet, the broadest and deepest everyday users first.`,children:[e.data?.status===`error`?(0,Z.jsx)(m,{message:e.data.error.message,onRetry:e.refetch}):e.isLoading||!e.data?(0,Z.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2 xl:grid-cols-4`,children:[(0,Z.jsx)(g,{}),(0,Z.jsx)(g,{}),(0,Z.jsx)(g,{}),(0,Z.jsx)(g,{})]}):t?(0,Z.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2 xl:grid-cols-4`,children:[(0,Z.jsx)(y,{label:`Could be offered Cowork`,value:c(t,`[Eligible Users]`),emphasis:!0}),(0,Z.jsx)(y,{label:`Apps used per active day`,value:c(t,`[Surfaces Per Day]`),format:`rate`}),(0,Z.jsx)(y,{label:`Prompts per session`,value:c(t,`[Prompts Per Session]`),format:`rate`}),(0,Z.jsx)(y,{label:`Already using agents`,value:c(t,`[Agent User Share]`),format:`percent`})]}):(0,Z.jsx)(_,{title:`Nobody to assess`,description:`The semantic model returned no rows. Check that the model has been refreshed since the last data load.`}),(0,Z.jsx)(I,{query:U,fields:Q,titles:te,unit:`people yet to try Cowork`,details:ne,method:ie,empty:re}),(0,Z.jsx)(u,{id:`cowork-candidates`,label:`Show the people`,note:`Licensed Microsoft 365 Copilot users yet to try Cowork, ranked among licensed users only.`,children:(0,Z.jsx)(se,{})})]})}function se(){let{theme:e}=d(),t=h(),n=(0,X.useMemo)(()=>r(M(),t),[t]),i=k({connection:n.connection,query:n.query,columnMetadata:n.columnMetadata}),a=(0,X.useMemo)(()=>i.data?.status===`success`?O(i.data.table,n.columnMetadata):void 0,[i.data,n.columnMetadata]),o=(0,X.useMemo)(()=>ae(t.label,a),[t.label,a]),s=a?j(a):!1;return(0,Z.jsxs)(Z.Fragment,{children:[s&&(0,Z.jsx)(`p`,{className:`max-w-[80ch] text-[length:var(--text-300)] leading-300 text-muted-foreground`,children:`Every candidate averages the same number of prompts per session, so depth does not separate anyone yet. Breadth of everyday use and agent use decide the ranking.`}),(0,Z.jsx)(`div`,{className:`flex h-[560px] flex-col`,children:i.data?.status===`error`?(0,Z.jsx)(m,{className:`h-full`,message:i.data.error.message,onRetry:i.refetch}):i.isLoading||!a?(0,Z.jsx)(g,{className:`h-full`}):a.rows.length===0?(0,Z.jsx)(_,{className:`h-full`,title:`Nobody to rank`,description:`No licensed Microsoft 365 Copilot users with recorded use are yet to try Cowork in this selection.`}):(0,Z.jsx)(f,{columns:o,data:a,defaultSort:[{columnId:`Rank`,direction:`asc`}],theme:e,header:{title:`Who to offer Cowork next`,subtitle:`${b(C(a),`whole`)} licensed users, readiest first`}})}),a&&!i.isLoading&&i.data?.status===`success`&&(0,Z.jsx)(S,{shown:a.rows.length,total:w(a),noun:`licensed users`,by:`by readiness`})]})}var ce={score:`Priority Score`,people:`Active Unlicensed Users`},le={score:`Priority score`,people:`Active unlicensed users`},$=[{field:`Active Days Per Week`,title:`Active days per week`,format:`,.1f`},{field:`Sessions Per User Per Week`,title:`Sessions per user per week`,format:`,.1f`}],ue={title:({noun:e})=>`No unlicensed demand by ${e}`,description:`Nobody without a licence has recorded Copilot use in the current selection.`},de=e=>`Priority score: 60% how much the ${e}'s typical unlicensed user uses Copilot (tasks a week, full marks at 30) and 40% how often (active days a week, full marks at 5).`;function fe(e,t,n){let r=[{id:`Rank`,header:`Rank`,width:88,numericStyling:!0},{id:`User`,header:`User`,width:260},{id:`Organization`,header:e,minWidth:160},{id:`Priority Score`,header:`Priority score`,width:124,numericStyling:!0,cellRenderer:T({domain:E(t,`Priority Score`),format:D(t,`Priority Score`)})},{id:`Sessions Per Week`,header:`Sessions`,width:96,numericStyling:!0},{id:`Active Days Per Week`,header:`Active days`,width:116,numericStyling:!0}];return n&&r.push({id:`Workloads Per Day`,header:`Workloads per day`,width:156,numericStyling:!0}),r}function pe(){let{theme:e}=d(),t=h(),a=k(K()),o=k(ee()),u=L(),p=u.state===`ready`&&!u.concealed,T=(0,X.useMemo)(()=>r(p?P():F(),t),[p,t]),E=k({connection:T.connection,query:u.state===`loading`?``:T.query}),D=(0,X.useMemo)(()=>a.data?.status===`success`?i(a.data.table):void 0,[a.data]),j=(0,X.useMemo)(()=>o.data?.status===`success`?i(o.data.table):void 0,[o.data]),M=(0,X.useMemo)(()=>E.data?.status===`success`?O(E.data.table,T.columnMetadata):void 0,[E.data,T.columnMetadata]),R=(0,X.useMemo)(()=>fe(t.label,M,p),[t.label,M,p]),z=a.data?.status===`error`?{message:a.data.error.message,retry:a.refetch}:o.data?.status===`error`?{message:o.data.error.message,retry:o.refetch}:void 0,B=a.isLoading||!a.data||o.isLoading||!o.data,V=n(j,`[License Evidence Notice]`),H=c(j,`[License Inventory Usable]`)===0,U=H?N(V):void 0;return(0,Z.jsxs)(x,{id:s(`license-readiness`),title:`License readiness`,description:`Who is already reaching for Copilot without a licence. Review idle seats in Optimise before purchasing more.`,children:[H&&(0,Z.jsx)(`p`,{role:`status`,className:l(`text-[length:var(--text-200)] leading-200`,`max-w-[90ch] rounded-md bg-secondary px-300 py-200 text-foreground`),children:U?(0,Z.jsxs)(Z.Fragment,{children:[`Licenses don't match the people using Copilot, so the list below may include people who already have a license. `,U]}):(0,Z.jsx)(Z.Fragment,{children:`Licenses don't match the people using Copilot, so everyone here counts as unlicensed and the list below may include people who already have a license. This is usually because Microsoft 365 reports hide user names: in the Microsoft 365 admin center, go to Settings > Org settings > Reports, untick "Display concealed user, group, and site names in all reports", then run the pipeline again.`})}),z?(0,Z.jsx)(m,{message:z.message,onRetry:z.retry}):B?(0,Z.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2`,children:[(0,Z.jsx)(g,{}),(0,Z.jsx)(g,{})]}):!D&&!j?(0,Z.jsx)(_,{title:`No license readiness data`,description:`The semantic model returned no rows for the current selection.`}):(0,Z.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2`,children:[(0,Z.jsx)(y,{label:`Active unlicensed users`,value:c(D,`[Active Unlicensed Users]`),emphasis:!0,detail:(0,Z.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,Z.jsx)(v,{label:`Share of active users`,value:c(D,`[Unlicensed Share]`),format:`percent`}),(0,Z.jsx)(v,{label:`Median sessions/user/week`,value:c(D,`[Median Sessions Per User Per Week]`),format:`rate`})]})}),(0,Z.jsx)(y,{label:`Observed unlicensed use`,value:c(D,`[Observed Sessions Per User Per Week]`),format:`rate`,detail:`sessions per user per week, averaged across the active unlicensed population`})]}),(0,Z.jsx)(A,{from:[o.notFilteredBy]}),(0,Z.jsx)(I,{query:Y,fields:ce,titles:le,unit:`active unlicensed users`,details:$,method:de,empty:ue}),(0,Z.jsx)(`div`,{className:`flex h-[560px] flex-col`,children:E.data?.status===`error`?(0,Z.jsx)(m,{className:`h-full`,message:E.data.error.message,onRetry:E.refetch}):E.isLoading||!M?(0,Z.jsx)(g,{className:`h-full`}):M.rows.length===0?(0,Z.jsx)(_,{className:`h-full`,title:`Nobody to license next`,description:`No active unlicensed users have enough observed activity to rank in the current selection.`}):(0,Z.jsx)(f,{columns:R,data:M,defaultSort:[{columnId:`Rank`,direction:`asc`}],theme:e,header:{title:`Who to license next`,subtitle:`${b(C(M),`whole`)} unlicensed users, ranked by priority score${p?`: how much they use Copilot, and how many Microsoft 365 workloads they use a day`:``}. Sessions and active days are per week.${H?` Some may already have a license: see the note above.`:``}`}})}),M&&!E.isLoading&&E.data?.status===`success`&&(0,Z.jsx)(S,{shown:M.rows.length,total:w(M),noun:`unlicensed users`,by:`by priority score`}),V&&!U&&(0,Z.jsx)(`div`,{className:`flex flex-col gap-200`,children:V&&(0,Z.jsx)(`p`,{className:`max-w-[90ch] text-[length:var(--text-300)] leading-300 text-muted-foreground`,children:V})})]})}function me(){let{show:e}=p();return(0,Z.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[e(`license-readiness`)&&(0,Z.jsx)(pe,{}),e(`cowork-readiness`)&&(0,Z.jsx)(oe,{})]})}export{me as ReadinessScreen};