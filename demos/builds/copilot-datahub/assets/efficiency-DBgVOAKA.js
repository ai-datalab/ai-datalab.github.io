import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t,t as n}from"./createLucideIcon-BXuy7Wl9.js";import{t as r}from"./arrow-right-jioFQtNf.js";import{A as i,Et as a,M as o,Pt as s,R as c,_ as l,d as u,gt as d,h as f,k as p,mt as m,t as h,v as g,xt as _,yt as v}from"./utils-1Ps4Oxgg.js";import{t as y}from"./on-demand-BZPm2l4e.js";import{c as b,i as x}from"./grading-method-DiYkvS8Z.js";import{n as S}from"./theme.context-Da8IRsTK.js";import{t as C}from"./dist-kBb-hQU8.js";import{i as w}from"./stage-filter.context-DRir7Rpn.js";import{O as ee,b as te,c as T,k as E,l as D,m as O,n as ne,s as k,u as re}from"./root-BKH_Mg-d.js";import{i as A,n as ie,r as j,t as M}from"./vega-visual-6r-93wlv.js";import{t as N}from"./format-kpi-SDitGJ6u.js";import{t as P}from"./section-Bb5piNzU.js";import{a as F,c as I,d as L,i as R,l as ae,n as oe,o as se,r as z,s as B,t as ce,u as le}from"./tree-grid-CAF7ATca.js";import{a as ue,r as de,t as fe}from"./list-total-CXR14f3F.js";import{t as V}from"./headlined-B_7IMzkr.js";import{a as H,i as pe}from"./heat-KgHGOHOh.js";import{t as U}from"./to-data-table-DHzdyPpP.js";import{t as W}from"./use-filtered-query-CR3mFRIL.js";import{n as me,r as he}from"./color-scale-DTyjSAgS.js";import{i as G,n as K,o as ge,t as _e}from"./headline-CgtUN0i8.js";import{t as ve}from"./page-panel-gate-CBZuq0De.js";import{t as ye}from"./not-filtered-hint-C1-kCOwV.js";import{n as be,t as q}from"./grade-mark-Cza4KVid.js";import"./agents-BGQwdIk0.js";import{a as xe,i as Se,t as Ce}from"./licensing-D-CyWy_C.js";var we={name:`flag`,size:24,node:[[`path`,{d:`M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`,key:`1jaruq`}]]};we.node;var Te=n(we),J=e(t(),1),Ee=/\s{3,}/,De=/^([A-Za-z][A-Za-z ]*?)\s*·\s*(.+)$/;function Oe(e){return b(e)??b(`${e} fit`)}function ke(e){let t=[],n=[];for(let r of(e??``).split(Ee)){let e=r.trim();if(!e)continue;let i=De.exec(e),a=i?Oe(i[1]):void 0;i&&a?t.push({grade:a,rule:i[2].replace(/\.$/,``)}):n.push(e)}return{grades:t,notes:n}}var Ae=`EVALUATE\r
ROW(\r
    "Cowork Sessions", [Usage Efficiency: Consumption Sessions],\r
    "Tasks Completed", [Usage Efficiency: Consumption Tasks],\r
    "Active Days Per User", [Usage Efficiency: Active Days Per User],\r
    "Expert Hours", [Cowork Hours (Task Category Basis)],\r
    "Strong Fit Share", [Usage Efficiency: High Fit Share],\r
    "Worth A Look Share", [Usage Efficiency: Low Fit Share],\r
    "Fit Notice", [Usage Efficiency: Fit Rule Notice]\r
)\r
`,je={"[Cowork Sessions]":{name:`Cowork Sessions`,displayName:`Cowork sessions`,format:`#,0`},"[Tasks Completed]":{name:`Tasks Completed`,displayName:`Tasks completed`,format:`#,0`},"[Active Days Per User]":{name:`Active Days Per User`,displayName:`Active days per user`,format:f},"[Expert Hours]":{name:`Expert Hours`,displayName:`Expert equivalent hours`,format:f},"[Strong Fit Share]":{name:`Strong Fit Share`,displayName:`Strong fit`,format:l},"[Worth A Look Share]":{name:`Worth A Look Share`,displayName:`Worth a look`,format:l},"[Fit Notice]":{name:`Fit Notice`,displayName:`Fit notice`}};function Me(){return{connection:`vl`,query:Ae,columnMetadata:je}}var Ne=`EVALUATE\r
ROW(\r
    "Sessions", [Model: Sessions],\r
    "Logged Share", [Model: Logged Session Share],\r
    "Well-matched Share", [Model: Well-matched Share],\r
    "Over-specified Share", [Model: Over-specified Share],\r
    "Under-specified Share", [Model: Under-specified Share],\r
    "Coverage Notice", [Model: Coverage Notice]\r
)\r
`,Pe={"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Logged Share]":{name:`Logged Share`,displayName:`Model logged`,format:l},"[Well-matched Share]":{name:`Well-matched Share`,displayName:`Good match`,format:l},"[Over-specified Share]":{name:`Over-specified Share`,displayName:`Lighter model may do`,format:l},"[Under-specified Share]":{name:`Under-specified Share`,displayName:`Try stronger`,format:l},"[Coverage Notice]":{name:`Coverage Notice`,displayName:`Coverage notice`}};function Fe(){return{connection:`vl`,query:Ne,columnMetadata:Pe}}var Ie=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[AI_Model],\r
            'Chat + Agent Interactions (Audit Logs)'[Model Cost Tier],\r
            'Chat + Agent Interactions (Audit Logs)'[Model Cost Tier Sort],\r
            "@Sessions", [Model: Sessions],\r
            "@UsageShare", [Model: Usage Share]\r
        ),\r
        NOT ISBLANK([@Sessions])\r
    ),\r
    "Model",\r
        VAR _model = 'Chat + Agent Interactions (Audit Logs)'[AI_Model]\r
        RETURN IF(ISBLANK(_model) || TRIM(_model) = "", "Model not logged", _model),\r
    "Cost Tier", COALESCE('Chat + Agent Interactions (Audit Logs)'[Model Cost Tier], "Not attributed"),\r
    "Tier Sort", 'Chat + Agent Interactions (Audit Logs)'[Model Cost Tier Sort],\r
    "Sessions", [@Sessions],\r
    "Usage Share", [@UsageShare]\r
)\r
ORDER BY [Sessions] DESC, [Model] ASC\r
`,Le={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Model`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Sessions`,type:`quantitative`,title:`Sessions`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},color:{field:`Cost Tier`,type:`nominal`,title:`Cost tier`,sort:{field:`Tier Sort`,order:`ascending`},legend:{labelLimit:240}},tooltip:[{field:`Model`,type:`nominal`,title:`Model`},{field:`Cost Tier`,type:`nominal`,title:`Cost tier`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Usage Share`,type:`quantitative`,title:`Share`,format:`.1%`}]}},Re={"[Model]":{name:`Model`,displayName:`Model`},"[Cost Tier]":{name:`Cost Tier`,displayName:`Cost tier`},"[Tier Sort]":{name:`Tier Sort`,displayName:`Tier sort`,format:`#,0`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Usage Share]":{name:`Usage Share`,displayName:`Share`,format:l}};function ze(){return{connection:`vl`,query:Ie,columnMetadata:Re,vegaLiteSpec:Le}}var Be=`EVALUATE\r
VAR _well =\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
                "@Sessions", [Model: Well-matched Sessions],\r
                "@Total", [Model: Sessions]\r
            ),\r
            [@Sessions] > 0\r
        ),\r
        "Activity", 'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
        "Outcome", "Good match",\r
        "Outcome Order", 1,\r
        "Sessions", [@Sessions],\r
        "Share", DIVIDE([@Sessions], [@Total])\r
    )\r
VAR _over =\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
                "@Sessions", [Model: Over-specified Sessions],\r
                "@Total", [Model: Sessions]\r
            ),\r
            [@Sessions] > 0\r
        ),\r
        "Activity", 'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
        "Outcome", "Lighter model may do",\r
        "Outcome Order", 2,\r
        "Sessions", [@Sessions],\r
        "Share", DIVIDE([@Sessions], [@Total])\r
    )\r
VAR _under =\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
                "@Sessions", [Model: Under-specified Sessions],\r
                "@Total", [Model: Sessions]\r
            ),\r
            [@Sessions] > 0\r
        ),\r
        "Activity", 'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
        "Outcome", "Try stronger",\r
        "Outcome Order", 3,\r
        "Sessions", [@Sessions],\r
        "Share", DIVIDE([@Sessions], [@Total])\r
    )\r
VAR _notJudged =\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
                "@Sessions", [Model: Not Judged Sessions],\r
                "@Total", [Model: Sessions]\r
            ),\r
            [@Sessions] > 0\r
        ),\r
        "Activity", 'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
        "Outcome", "Not judged",\r
        "Outcome Order", 4,\r
        "Sessions", [@Sessions],\r
        "Share", DIVIDE([@Sessions], [@Total])\r
    )\r
RETURN\r
    UNION(_well, _over, _under, _notJudged)\r
ORDER BY [Activity], [Outcome Order]\r
`,Ve={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Activity`,type:`nominal`,title:null,sort:`ascending`,axis:{labelLimit:200}},x:{field:`Share`,type:`quantitative`,stack:`zero`,title:`Share of sessions`,scale:{domain:[0,1]},axis:{labelExpr:`format(datum.value, '.0%')`}},color:{field:`Outcome`,type:`nominal`,title:`Outcome`,scale:{domain:[`Good match`,`Lighter model may do`,`Try stronger`,`Not judged`]}},order:{field:`Outcome Order`,type:`quantitative`,sort:`ascending`},tooltip:[{field:`Activity`,type:`nominal`,title:`Activity`},{field:`Outcome`,type:`nominal`,title:`Outcome`},{field:`Sessions`,type:`quantitative`,title:`Sessions`,format:`,.0f`},{field:`Share`,type:`quantitative`,title:`Share`,format:`.1%`}]}},He={"[Activity]":{name:`Activity`,displayName:`Activity`},"[Outcome]":{name:`Outcome`,displayName:`Outcome`},"[Outcome Order]":{name:`Outcome Order`,displayName:`Outcome order`,format:`#,0`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Share]":{name:`Share`,displayName:`Share`,format:l}};function Ue(){return{connection:`vl`,query:Be,columnMetadata:He,vegaLiteSpec:Ve}}var We=`EVALUATE\r
TOPN(\r
    25,\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                __GROUPING_COLUMN__,\r
                "@Sessions", [Model: Sessions],\r
                "@Judged", [Model: Judged Sessions],\r
                "@Well", [Model: Well-matched Sessions],\r
                "@Over", [Model: Over-specified Sessions],\r
                "@Under", [Model: Under-specified Sessions],\r
                "@JudgedShare", [Model: Judged Share],\r
                "@WellShare", [Model: Well-matched Share],\r
                "@OverShare", [Model: Over-specified Share],\r
                "@UnderShare", [Model: Under-specified Share],\r
                "@MainModel", [Model: Main Model],\r
                "@MainReason", [Model: Main Reason]\r
            ),\r
            NOT ISBLANK([@Sessions])\r
        ),\r
        "Segment", COALESCE(__GROUPING_COLUMN__, "__BLANK_LABEL__"),\r
        "Main Model", [@MainModel],\r
        "Main Reason", [@MainReason],\r
        "Sessions", [@Sessions],\r
        "Judged Sessions", [@Judged],\r
        "Well-matched Sessions", [@Well],\r
        "Over-specified Sessions", [@Over],\r
        "Under-specified Sessions", [@Under],\r
        "Judged Share", [@JudgedShare],\r
        "Well-matched Share", [@WellShare],\r
        "Over-specified Share", [@OverShare],\r
        "Under-specified Share", [@UnderShare]\r
    ),\r
    [Sessions], DESC,\r
    [Segment], ASC\r
)\r
ORDER BY [Sessions] DESC, [Segment] ASC\r
`,Ge={"[Segment]":{name:`Segment`,displayName:`Segment`},"[Main Model]":{name:`Main Model`,displayName:`Main model`},"[Main Reason]":{name:`Main Reason`,displayName:`Main reason`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Judged Sessions]":{name:`Judged Sessions`,displayName:`Judged sessions`,format:`#,0`},"[Well-matched Sessions]":{name:`Well-matched Sessions`,displayName:`Good match`,format:`#,0`},"[Over-specified Sessions]":{name:`Over-specified Sessions`,displayName:`Lighter model may do`,format:`#,0`},"[Under-specified Sessions]":{name:`Under-specified Sessions`,displayName:`Try stronger`,format:`#,0`},"[Judged Share]":{name:`Judged Share`,displayName:`Judged`,format:l},"[Well-matched Share]":{name:`Well-matched Share`,displayName:`Good match`,format:l},"[Over-specified Share]":{name:`Over-specified Share`,displayName:`Lighter model may do`,format:l},"[Under-specified Share]":{name:`Under-specified Share`,displayName:`Try stronger`,format:l}};function Y(e){return typeof e==`number`&&Number.isFinite(e)?e:0}function Ke({judgedSessions:e,overSpecifiedSessions:t,underSpecifiedSessions:n}){let r=Y(e);if(r<5)return`Not judged`;let i=Y(t),a=Y(n),o=r-i-a;return o>=i&&o>=a?`Good match`:i>=a?`Lighter model may do`:`Try stronger`}function X(e,t){return{connection:`vl`,query:We.replace(/__GROUPING_COLUMN__|__BLANK_LABEL__/g,n=>n===`__GROUPING_COLUMN__`?e:t.replaceAll(`"`,`""`)),columnMetadata:Ge}}function qe(){return X(`'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Group]`,`Unclassified task`)}function Je(e=v(d)){return a(X(_(d),`Unassigned ${e.noun}`),e)}function Ye(){return X(`'Chat + Agent Interactions (Audit Logs)'[Audit_UserId]`,`Unattributed user`)}var Xe=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category],\r
            'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade],\r
            'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort],\r
            "@Share", [Usage Efficiency: Task Grade Share],\r
            "@Sessions", [Usage Efficiency: Graded Tasks],\r
            "@TaskSessions",\r
                CALCULATE(\r
                    [Usage Efficiency: Graded Tasks],\r
                    REMOVEFILTERS(\r
                        'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade],\r
                        'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort]\r
                    )\r
                )\r
        ),\r
        NOT ISBLANK([@Share])\r
            && NOT ISBLANK('Chat + Agent Interactions (Audit Logs)'[Cowork Task Category])\r
    ),\r
    "Task", 'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category],\r
    "Grade", 'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade],\r
    "Grade Order", 'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort],\r
    "Share", [@Share],\r
    "Sessions", [@Sessions],\r
    "Task Sessions", [@TaskSessions]\r
)\r
ORDER BY [Task Sessions] DESC, [Task] ASC, [Grade Order] ASC\r
`,Ze={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`},encoding:{y:{field:`Task`,type:`nominal`,title:null,sort:{field:`Task Sessions`,op:`max`,order:`descending`},axis:{labelLimit:200}},x:{field:`Share`,type:`quantitative`,stack:`zero`,title:`Share of the task`,scale:{domain:[0,1]},axis:{labelExpr:`format(datum.value, '.0%')`}},color:{field:`Grade`,type:`nominal`,title:`Fit`,scale:{domain:[`Strong fit`,`Fair fit`,`Worth a look`]}},order:{field:`Grade Order`,type:`quantitative`,sort:`ascending`},tooltip:[{field:`Task`,type:`nominal`,title:`Task Breakdown`},{field:`Grade`,type:`nominal`,title:`Fit`},{field:`Share`,type:`quantitative`,title:`Share of the task`,format:`.0%`},{field:`Sessions`,type:`quantitative`,title:`Graded sessions`,format:`,.0f`}]}},Qe=[`Strong fit`,`Fair fit`,`Worth a look`],$e={"[Task]":{name:`Task`,displayName:`Task Breakdown`},"[Grade]":{name:`Grade`,displayName:`Fit`},"[Grade Order]":{name:`Grade Order`,displayName:`Fit order`,format:`#,0`},"[Share]":{name:`Share`,displayName:`Share of the task`,format:l},"[Sessions]":{name:`Sessions`,displayName:`Graded sessions`,format:`#,0`},"[Task Sessions]":{name:`Task Sessions`,displayName:`Graded sessions in the task`,format:`#,0`}};function et(){return{connection:`vl`,query:Xe,columnMetadata:$e,vegaLiteSpec:Ze}}function tt(e){let t=e.columns.findIndex(e=>e.name===`Grade`),n=e.columns.findIndex(e=>e.name===`Grade Order`);return t<0?e:{...e,rows:e.rows.map(e=>{let r=[...e];return r[t]=b(e[t],n>=0?e[n]:void 0)?.name??e[t],r})}}var nt=`EVALUATE\r
SUMMARIZECOLUMNS(\r
    ROLLUPADDISSUBTOTAL(\r
        ROLLUPGROUP(\r
            'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade],\r
            'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort]\r
        ), "Is Grand Total",\r
        ROLLUPGROUP(\r
            'Chat + Agent Interactions (Audit Logs)'[Work Shape],\r
            'Chat + Agent Interactions (Audit Logs)'[Work Shape Sort]\r
        ), "Is Group Total"\r
    ),\r
    "Sessions", [Usage Efficiency: Consumption Sessions],\r
    "Decided By", [Usage Efficiency: Fit Basis],\r
    "Could Have Used", [Usage Efficiency: Alternative Tool],\r
    "Share Of Work", [Usage Efficiency: Share Of Work],\r
    "Source Items", [Usage Efficiency: Evidence Files],\r
    "Source Types", [Usage Efficiency: Evidence Kinds]\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort] ASC,\r
    [Is Group Total] DESC,\r
    'Chat + Agent Interactions (Audit Logs)'[Work Shape Sort] ASC\r
`,rt=`Chat + Agent Interactions (Audit Logs)Work Weight Grade`,it=`Chat + Agent Interactions (Audit Logs)Work Weight Grade Sort`,at=`Chat + Agent Interactions (Audit Logs)Work Shape`,ot=`Chat + Agent Interactions (Audit Logs)Work Shape Sort`,Z=`Work`,st=[`Sessions`,`Decided By`,`Could Have Used`,`Share Of Work`,`Source Items`,`Source Types`],ct={"Chat + Agent Interactions (Audit Logs)[Work Weight Grade]":{name:rt,displayName:`Grade`},"Chat + Agent Interactions (Audit Logs)[Work Weight Grade Sort]":{name:it},"Chat + Agent Interactions (Audit Logs)[Work Shape]":{name:at,displayName:`How it was done`},"Chat + Agent Interactions (Audit Logs)[Work Shape Sort]":{name:ot},"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Decided By]":{name:`Decided By`,displayName:`Decided by`},"[Could Have Used]":{name:`Could Have Used`,displayName:`Could have used`},"[Share Of Work]":{name:`Share Of Work`,displayName:`% of work`,format:l},"[Source Items]":{name:`Source Items`,displayName:`Source items`,format:f},"[Source Types]":{name:`Source Types`,displayName:`Source types`,format:f}};function lt(){return{connection:`vl`,query:nt,columnMetadata:ct}}function ut(e){return I(e,{group:rt,leaf:at,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:Z,fields:st,groupLabel:(e,t)=>b(e,t(it))?.name})}var dt=`DEFINE\r
    // The report's Who Flag, as a count: people with half or more of their\r
    // graded Cowork sessions at Worth a look. Defined here so models built\r
    // before that measure was added still answer.\r
    MEASURE 'Chat + Agent Interactions (Audit Logs)'[ValueLens Cowork Flagged People] =\r
        VAR _people =\r
            CALCULATETABLE(\r
                VALUES('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                REMOVEFILTERS(\r
                    'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade],\r
                    'Chat + Agent Interactions (Audit Logs)'[Work Weight Grade Sort]\r
                ),\r
                KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Cowork")\r
            )\r
        RETURN\r
            COUNTROWS(FILTER(_people, [Usage Efficiency: Who Low Share] >= 0.5))\r
\r
EVALUATE\r
// Every group row is kept, so the totals stay whole; the people under them\r
// stop at the top 1,000, and "Total" counts them all.\r
VAR _all =\r
    SUMMARIZECOLUMNS(\r
        ROLLUPADDISSUBTOTAL(\r
            'Chat + Agent Org Data'[Organization], "Is Grand Total",\r
            'Chat + Agent Interactions (Audit Logs)'[Audit_UserId], "Is Group Total"\r
        ),\r
        "People", [Usage Efficiency: Who People],\r
        "Sessions", [Usage Efficiency: Who Graded Sessions],\r
        "Strong", [Usage Efficiency: Who High Share],\r
        "Fair", [Usage Efficiency: Who Medium Share],\r
        "Worth A Look", [Usage Efficiency: Who Low Share],\r
        "Flagged People", [ValueLens Cowork Flagged People]\r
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
    'Chat + Agent Org Data'[Organization] ASC,\r
    [Is Group Total] DESC,\r
    [Sessions] DESC,\r
    'Chat + Agent Interactions (Audit Logs)'[Audit_UserId] ASC\r
`,ft=`Chat + Agent Org DataOrganization`,pt=`Chat + Agent Interactions (Audit Logs)Audit_UserId`,mt=[`People`,`Sessions`,`Strong`,`Fair`,`Worth A Look`,`Flagged People`],ht={"Chat + Agent Org Data[Organization]":{name:ft,displayName:`Organization`},"Chat + Agent Interactions (Audit Logs)[Audit_UserId]":{name:pt,displayName:`Person`},"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[People]":{name:`People`,displayName:`People`,format:`#,0`},"[Sessions]":{name:`Sessions`,displayName:`Graded sessions`,format:`#,0`},"[Strong]":{name:`Strong`,displayName:`Strong`,format:l},"[Fair]":{name:`Fair`,displayName:`Fair`,format:l},"[Worth A Look]":{name:`Worth A Look`,displayName:`Worth a look`,format:l},"[Flagged People]":{name:`Flagged People`,displayName:`Flagged`,format:`#,0`},...g};function gt(e=v(d)){return a({connection:`vl`,query:dt,columnMetadata:ht},e)}function _t(e,t){return I(e,{group:ft,leaf:pt,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:`Who`,fields:mt,blankLabel:t})}var Q=s(),vt={min:0,max:1},yt=[{id:Z},{id:`Sessions`,format:z(`whole`)},{id:`Decided By`},{id:`Could Have Used`},{id:`Share Of Work`,format:z(`percent`)},{id:`Source Items`,format:z(`decimal`)},{id:`Source Types`,format:z(`decimal`)}];function bt(){let{theme:e}=S(),t=lt(),n=W({connection:t.connection,query:t.query,columnMetadata:t.columnMetadata}),r=(0,J.useMemo)(()=>n.data?.status===`success`?ut(U(n.data.table,t.columnMetadata)):void 0,[n.data,t.columnMetadata]),i=r?.rows.map(e=>e._id).join(`|`)??``,a=(0,J.useMemo)(()=>se(r,!0),[r]),{ids:o,onRowToggle:s}=le(i),c=(0,J.useMemo)(()=>{let e=r?.rows??[],t=e.flatMap(e=>e._children??[]);return{group:pe(e.map(e=>e[`Share Of Work`])),leaf:pe(t.map(e=>e[`Share Of Work`]))}},[r]),l=(0,J.useMemo)(()=>[{id:Z,header:`Grade / how it was done`,width:184,cellRenderer:(e,t)=>{if(!B(t))return R(e);let n=b(e);return(0,Q.jsxs)(`span`,{className:`inline-flex items-center gap-200 font-semibold`,children:[n&&(0,Q.jsx)(q,{tone:n.tone}),R(e)]})}},{id:`Sessions`,header:`Sessions`,width:96,numericStyling:!0,cellRenderer:z(`whole`)},{id:`Decided By`,header:`Decided by`,minWidth:240},{id:`Could Have Used`,header:`Could have used`,width:168},{id:`Share Of Work`,header:`% of work`,width:108,numericStyling:!0,cellRenderer:H({domain:e=>B(e)?c.group:c.leaf,format:z(`percent`)})},{id:`Source Items`,header:`Source items`,width:120,numericStyling:!0,cellRenderer:z(`decimal`)},{id:`Source Types`,header:`Source types`,width:120,numericStyling:!0,cellRenderer:z(`decimal`)}],[c]),u=(0,J.useMemo)(()=>F(r?.total,yt),[r]),d=ae(a??[],e=>!o.has(e._id));return(0,Q.jsx)(L,{tree:r,error:n.data?.status===`error`?n.data.error.message:void 0,onRetry:n.refetch,isLoading:n.isLoading,height:r?ie(d+ +!!u,ce):void 0,emptyTitle:`No graded Cowork work`,emptyDescription:`No Cowork session in this selection carries enough detail to say how the work was done.`,children:(0,Q.jsx)(C,{columns:l,data:a,grandTotals:u?{position:`bottom`,data:u}:void 0,onRowToggle:s,theme:e,header:{title:`How the work was done`,subtitle:`Each grade, then the shapes of work inside it. Sources are the median per session.`}},i)})}function xt(e,t){let n=oe(e);if(!n)return null;let r=B(t);return(0,Q.jsxs)(`span`,{className:`inline-flex items-center gap-100 font-semibold text-caution`,children:[(0,Q.jsx)(Te,{className:`icon-size-100`,strokeWidth:2.5,"aria-hidden":`true`}),r?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{className:`tabular-nums`,children:N(n,`whole`)}),(0,Q.jsx)(`span`,{className:`sr-only`,children:n===1?`person flagged`:`people flagged`})]}):(0,Q.jsx)(`span`,{className:`sr-only`,children:`Flagged`})]})}function St(){let{theme:e}=S(),t=E(),n=te(),r=(0,J.useMemo)(()=>gt(t),[t]),i=W({connection:r.connection,query:r.query,columnMetadata:r.columnMetadata}),a=`Unassigned ${t.noun}`,o=(0,J.useMemo)(()=>i.data?.status===`success`?U(i.data.table,r.columnMetadata):void 0,[i.data,r.columnMetadata]),s=(0,J.useMemo)(()=>o?_t(o,a):void 0,[o,a]),c=`${t.column}|${s?.rows.map(e=>e._id).join(`|`)??``}`,l=(0,J.useMemo)(()=>se(s,!1),[s]),{ids:u,onRowToggle:d}=le(c),f=(0,J.useMemo)(()=>[{id:`Who`,header:`${t.label} / person`,minWidth:240,cellRenderer:(e,t)=>B(t)?(0,Q.jsx)(`span`,{className:`font-semibold`,children:R(e)}):R(e)},{id:`People`,header:`People`,width:88,numericStyling:!0,cellRenderer:(e,t)=>B(t)?z(`whole`)(e):null},{id:`Sessions`,header:`Graded sessions`,width:140,numericStyling:!0,cellRenderer:z(`whole`)},{id:`Mix`,header:`Mix`,width:104,sortable:!1,cellRenderer:(e,t)=>(0,Q.jsx)(be,{strong:t.Strong,fair:t.Fair,worth:t[`Worth A Look`]})},{id:`Strong`,header:`Strong`,width:96,numericStyling:!0,cellRenderer:z(`percent`)},{id:`Fair`,header:`Fair`,width:96,numericStyling:!0,cellRenderer:z(`percent`)},{id:`Worth A Look`,header:`Worth a look`,width:124,numericStyling:!0,cellRenderer:H({domain:vt,format:z(`percent`),color:n?.caution})},{id:`Flagged People`,header:`Flag`,width:88,cellRenderer:xt}],[t.label,n]),p=(0,J.useMemo)(()=>F(s?.total,[{id:`Who`},{id:`People`,format:z(`whole`)},{id:`Sessions`,format:z(`whole`)},{id:`Mix`},{id:`Strong`,format:z(`percent`)},{id:`Fair`,format:z(`percent`)},{id:`Worth A Look`,format:z(`percent`)},{id:`Flagged People`,format:z(`whole`)}]),[s]),m=ae(l??[],e=>u.has(e._id));return(0,Q.jsxs)(`div`,{className:`flex flex-col gap-200`,children:[(0,Q.jsx)(L,{tree:s,error:i.data?.status===`error`?i.data.error.message:void 0,onRetry:i.refetch,isLoading:i.isLoading,height:s?ie(m+ +!!p,ce):void 0,emptyTitle:`Nobody with enough graded sessions`,emptyDescription:`A person or ${t.noun} appears here once they have five graded Cowork sessions in this selection.`,children:(0,Q.jsx)(C,{columns:f,data:l,defaultSort:[{columnId:`Sessions`,direction:`desc`}],grandTotals:p?{position:`bottom`,data:p}:void 0,onRowToggle:d,theme:e,header:{title:`Who is doing it`,subtitle:`Each ${t.noun}, then its people. Shares are of graded sessions; a flag marks half or more at Worth a look.`}},c)}),o&&(0,Q.jsx)(ue,{shown:fe(o),total:de(o),noun:`person rows`,by:`by graded sessions`,rollup:!0})]})}var Ct=K({label:`Task`,value:`Sessions`,of:`graded sessions`}),wt=K({label:`Model`,value:`Sessions`,of:`sessions with a logged model`}),Tt=/no model logged|model not logged/i,Et=e=>{let t=e.columns.findIndex(e=>e.name===`Model`);if(!(t<0))return wt({...e,rows:e.rows.filter(e=>!Tt.test(String(e[t]??``)))})},Dt=`Good match`,Ot=_e(e=>{let t=ge(e,`Activity`,`Sessions`),n=e.columns.findIndex(e=>e.name===`Outcome`),r=e.columns.findIndex(e=>e.name===`Activity`),i=e.columns.findIndex(e=>e.name===`Sessions`);if(n<0||r<0||i<0)return;let a=new Map;for(let t of e.rows){let e=t[i];if(t[n]!==Dt||typeof e!=`number`||!Number.isFinite(e))continue;let o=String(t[r]);a.set(o,(a.get(o)??0)+e)}let o=[...t].filter(([,e])=>e>=5).map(([e,t])=>({activity:e,total:t,good:a.get(e)??0}));if(o.length<2||o.some(e=>e.good<0))return;o.sort((e,t)=>t.good/t.total-e.good/e.total);let s=o[0],c=o[o.length-1],l=G(s.good,s.total);if(s.good<=0||l===G(o[1].good,o[1].total))return;let u=G(c.good,c.total);return`Good matches make up ${l} of ${s.activity} sessions, against ${u} of ${c.activity} sessions. A comparison, not a cause.`},K({label:`Outcome`,value:`Sessions`,of:`sessions`})),kt={perRow:44,chrome:190},At={disableStackedDataLabels:!0},jt=`text-[length:var(--text-200)] leading-200`,Mt=`text-[length:var(--text-300)] leading-300`;function Nt(e){let t=p(e,`[Strong Fit Share]`),n=p(e,`[Worth A Look Share]`),r=t!==void 0||n!==void 0;return{strong:t??(r?0:void 0),worth:n??(r?0:void 0)}}function Pt(e){return new Set(e).size}function Ft(){let{theme:e}=S(),t=te(),n=et(),r=W({connection:n.connection,query:n.query,columnMetadata:n.columnMetadata}),i=(0,J.useMemo)(()=>r.data?.status===`success`?tt(U(r.data.table,n.columnMetadata)):void 0,[r.data,n.columnMetadata]),a=(0,J.useMemo)(()=>{let r=me(t,e);return he(n.vegaLiteSpec,Qe,[r.positive,r.neutral,r.caution])},[n.vegaLiteSpec,t,e]),o=i?.columns.findIndex(e=>e.name===`Task`)??-1,s=i&&o>=0?Pt(i.rows.map(e=>e[o])):0,c=(0,J.useMemo)(()=>i?Ct(i):void 0,[i]);return(0,Q.jsx)(`div`,{className:`h-[400px]`,style:i?{height:j(s,kt)+(c?40:0)}:void 0,children:r.data?.status===`error`?(0,Q.jsx)(T,{className:`h-full`,message:r.data.error.message,onRetry:r.refetch}):r.isLoading||!i?(0,Q.jsx)(D,{className:`h-full`}):i.rows.length===0?(0,Q.jsx)(k,{className:`h-full`,title:`No tasks to grade`,description:`No graded Cowork session in this selection carries a Task Breakdown.`}):(0,Q.jsx)(V,{text:c,children:(0,Q.jsx)(M,{label:`What goes to Cowork`,spec:a,data:i,theme:e,capabilities:At,header:{title:`What goes to Cowork`,subtitle:`Graded sessions for each Task Breakdown, by fit. Busiest first.`}})})})}function It({notice:e}){let t=(0,J.useId)(),{grades:n,notes:i}=(0,J.useMemo)(()=>ke(e),[e]),a=ne(`appendix`,`grading-method`);return(0,Q.jsxs)(`article`,{"aria-labelledby":t,className:`flex flex-col rounded-xl border border-border bg-card`,children:[(0,Q.jsx)(`h3`,{id:t,className:`border-b border-border px-500 py-400 text-[length:var(--text-400)] leading-400 font-semibold text-foreground`,children:`How sessions are graded`}),n.length>0&&(0,Q.jsx)(`dl`,{className:`flex flex-col divide-y divide-border px-500`,children:n.map(({grade:e,rule:t})=>(0,Q.jsxs)(`div`,{className:`flex flex-col gap-100 py-300`,children:[(0,Q.jsxs)(`dt`,{className:`flex items-center gap-200 ${Mt} font-semibold text-foreground`,children:[(0,Q.jsx)(q,{tone:e.tone}),e.name]}),(0,Q.jsx)(`dd`,{className:`${Mt} text-muted-foreground first-letter:uppercase`,children:t})]},e.name))}),(0,Q.jsxs)(`div`,{className:`mt-auto flex flex-col gap-200 border-t border-border px-500 py-300`,children:[i.map(e=>(0,Q.jsx)(`p`,{className:`${jt} max-w-[68ch] text-muted-foreground`,children:e},e)),(0,Q.jsxs)(`button`,{type:`button`,onClick:a,className:`inline-flex w-fit items-center gap-100 ${jt} font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,children:[`How grading works, and the research behind it`,(0,Q.jsx)(r,{className:`icon-size-100`,"aria-hidden":`true`})]})]})]})}function Lt(){let{filters:e,applicable:t}=ee(),n=E(),r=W(Me()),a=m(e,t),s=(0,J.useMemo)(()=>r.data?.status===`success`?o(r.data.table):void 0,[r.data]),l=p(s,`[Cowork Sessions]`),d=i(s,`[Fit Notice]`),f=Nt(s);return(0,Q.jsx)(P,{id:u(`cowork-fit`),title:`Cowork fit`,description:`Whether the work people hand to Cowork suits it, judged by the apps and sources each session touched.`,children:a?(0,Q.jsx)(k,{title:`No Cowork sessions for unlicensed people`,description:`Cowork needs a Copilot license, so unlicensed people have no Cowork sessions to grade. Set License to All or Licensed.`}):r.data?.status===`error`?(0,Q.jsx)(T,{message:r.data.error.message,onRetry:r.refetch}):r.isLoading||!r.data?(0,Q.jsx)(`div`,{className:`grid gap-300 md:grid-cols-3 xl:grid-cols-6`,children:Array.from({length:6},(e,t)=>(0,Q.jsx)(D,{},t))}):l===void 0?(0,Q.jsx)(k,{title:`No Cowork activity to grade yet`,description:`${d?`${d} `:``}Cowork sessions are graded here as soon as ${c()} records them.`}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-3 xl:grid-cols-6`,children:[(0,Q.jsx)(A,{label:`Cowork sessions`,value:l,emphasis:!0}),(0,Q.jsx)(A,{label:`Tasks completed`,value:p(s,`[Tasks Completed]`)}),(0,Q.jsx)(A,{label:`Active days per user`,value:p(s,`[Active Days Per User]`),format:`hours`}),(0,Q.jsx)(A,{label:`Expert equivalent hours`,value:p(s,`[Expert Hours]`),format:`hours`}),(0,Q.jsx)(A,{label:`Strong fit`,value:f.strong,format:`percent`,detail:`Share of graded sessions`}),(0,Q.jsx)(A,{label:`Worth a look`,value:f.worth,format:`percent`,detail:`Share of graded sessions`})]}),(0,Q.jsxs)(`div`,{className:`grid grid-cols-1 items-start gap-500 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`,children:[(0,Q.jsx)(Ft,{}),(0,Q.jsx)(It,{notice:d})]}),(0,Q.jsx)(bt,{}),(0,Q.jsx)(y,{id:`cowork-fit-people`,label:`Show by ${n.noun} and person`,note:`Graded sessions and the fit mix for each ${n.noun}, opening to its people.`,children:(0,Q.jsx)(St,{})})]})})}function Rt(e){return[{id:`task`,label:`Task Category`},{id:`organization`,label:e},{id:`person`,label:`User`}]}var zt=[`Good match`,`Lighter model may do`,`Try stronger`,`Not judged`],Bt={min:0,max:1};function Vt(e,t,n){let r=t.columns.findIndex(e=>e.name===n);if(r<0)return;let i=e[r];return typeof i==`number`&&Number.isFinite(i)?i:void 0}function Ht(e){return{columns:[{name:`Verdict`,displayName:`Verdict`},...e.columns],rows:e.rows.map(t=>[Ke({judgedSessions:Vt(t,e,`Judged Sessions`),overSpecifiedSessions:Vt(t,e,`Over-specified Sessions`),underSpecifiedSessions:Vt(t,e,`Under-specified Sessions`)}),...t])}}function Ut(e,t){if(!e)return 0;let n=e.columns.findIndex(e=>e.name===t);return n<0?e.rows.length:new Set(e.rows.map(e=>e[n])).size}function Wt(e,t){if(!e)return!1;let n=e.columns.findIndex(e=>e.name===t);return n>=0&&e.rows.some(e=>typeof e[n]==`string`&&e[n].trim()!==``)}var Gt={perRow:44,chrome:190},Kt={disableStackedDataLabels:!0};function qt(e){let t=x.find(t=>t.name===e)??x[x.length-1];return(0,Q.jsxs)(`span`,{className:`inline-flex items-center gap-200`,children:[(0,Q.jsx)(q,{tone:t.tone,icon:t.icon}),(0,Q.jsx)(`span`,{children:t.name})]})}function Jt(e,t){if(typeof e==`number`)return N(e,`percent`);let n=t[`Judged Sessions`];return typeof n==`number`&&n>0?N(0,`percent`):null}function Yt(e){let t=p(e,`[Well-matched Share]`),n=p(e,`[Over-specified Share]`),r=p(e,`[Under-specified Share]`),i=t!==void 0||n!==void 0||r!==void 0,a=e=>e??(i?0:void 0);return{well:a(t),over:a(n),under:a(r)}}function $(e,t,n,r){return{id:e,header:t,width:n,numericStyling:!0,cellRenderer:r?H({domain:Bt,format:Jt,color:r}):(e,t)=>Jt(e,t)}}function Xt(e,t){switch(e){case`organization`:return Je(t);case`person`:return Ye();case`task`:return qe()}}function Zt(){let[e,t]=(0,J.useState)(`task`),{theme:n}=S(),r=E(),a=te(),s=(0,J.useMemo)(()=>me(a,n),[a,n]),c=W(Fe()),l=ze(),d=W({connection:l.connection,query:l.query,columnMetadata:l.columnMetadata}),f=Ue(),m=W({connection:f.connection,query:f.query,columnMetadata:f.columnMetadata}),h=(0,J.useMemo)(()=>Xt(e,r),[e,r]),g=W({connection:h.connection,query:h.query,columnMetadata:h.columnMetadata}),_=(0,J.useMemo)(()=>c.data?.status===`success`?o(c.data.table):void 0,[c.data]),v=(0,J.useMemo)(()=>d.data?.status===`success`?U(d.data.table,l.columnMetadata):void 0,[d.data,l.columnMetadata]),y=(0,J.useMemo)(()=>m.data?.status===`success`?U(m.data.table,f.columnMetadata):void 0,[m.data,f.columnMetadata]),b=(0,J.useMemo)(()=>g.data?.status===`success`?Ht(U(g.data.table,h.columnMetadata)):void 0,[g.data,h.columnMetadata]),x=(0,J.useMemo)(()=>he(f.vegaLiteSpec,zt,[s.positive,s.negative,s.caution,s.neutral]),[f.vegaLiteSpec,s]),w=Wt(b,`Main Reason`),ee=(0,J.useMemo)(()=>Rt(r.label),[r.label]),O=e===`person`?`User`:e===`organization`?r.label:`Task Category`,ne=(0,J.useMemo)(()=>[{id:`Verdict`,header:`Verdict`,width:176,cellRenderer:e=>qt(e)},{id:`Segment`,header:O,width:224},{id:`Main Model`,header:`Main model`,width:136},...w?[{id:`Main Reason`,header:`Main reason`,width:152}]:[],{id:`Sessions`,header:`Sessions`,width:96,numericStyling:!0},$(`Judged Share`,`Judged`,92),$(`Well-matched Share`,`Good match`,120),$(`Over-specified Share`,`Lighter model may do`,172,s.negative),$(`Under-specified Share`,`Try stronger`,116,s.caution),{id:`Judged Sessions`,header:`Judged sessions`,hidden:!0}],[s,O,w]),N=i(_,`[Coverage Notice]`),F=Yt(_),I=(0,J.useMemo)(()=>v?Et(v):void 0,[v]),L=(0,J.useMemo)(()=>y?Ot(y):void 0,[y]);return(0,Q.jsxs)(P,{id:u(`model-fit`),title:`Model fit`,description:`Whether the model doing the work suits it: a good match, a premium model on light work, or a mid-cost model on heavy work.`,children:[c.data?.status===`error`?(0,Q.jsx)(T,{message:c.data.error.message,onRetry:c.refetch}):c.isLoading||!c.data?(0,Q.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2 xl:grid-cols-5`,children:[(0,Q.jsx)(D,{}),(0,Q.jsx)(D,{}),(0,Q.jsx)(D,{}),(0,Q.jsx)(D,{}),(0,Q.jsx)(D,{})]}):_?(0,Q.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2 xl:grid-cols-5`,children:[(0,Q.jsx)(A,{label:`Sessions`,value:p(_,`[Sessions]`),emphasis:!0}),(0,Q.jsx)(A,{label:`Model logged`,value:p(_,`[Logged Share]`),format:`percent`,detail:`Share of sessions`}),(0,Q.jsx)(A,{label:`Good match`,value:F.well,format:`percent`,detail:`Model cost suits the work`}),(0,Q.jsx)(A,{label:`Lighter model may do`,value:F.over,format:`percent`,detail:`Premium model on light work`}),(0,Q.jsx)(A,{label:`Try stronger`,value:F.under,format:`percent`,detail:`Mid-cost model on Strong-fit work`})]}):(0,Q.jsx)(k,{title:`No model fit data`,description:`The semantic model returned no rows. Check that the model has been refreshed since the last data load.`}),(0,Q.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`,children:[(0,Q.jsx)(`div`,{className:`h-[340px]`,style:v?{height:j(v.rows.length,Gt)+(I?40:0)}:void 0,children:d.data?.status===`error`?(0,Q.jsx)(T,{className:`h-full`,message:d.data.error.message,onRetry:d.refetch}):d.isLoading||!v?(0,Q.jsx)(D,{className:`h-full`}):v.rows.length===0?(0,Q.jsx)(k,{className:`h-full`,title:`No model names logged`,description:`No sessions in this selection carry a model name yet.`}):(0,Q.jsx)(V,{text:I,children:(0,Q.jsx)(M,{label:`Model usage`,spec:l.vegaLiteSpec,data:v,theme:n,header:{title:`Model usage`,subtitle:`Sessions by logged model and cost tier`}})})}),(0,Q.jsx)(`div`,{className:`flex flex-col gap-200`,children:(0,Q.jsx)(`div`,{className:`h-[340px]`,style:y?{height:j(Ut(y,`Activity`),Gt)+(L?40:0)}:void 0,children:m.data?.status===`error`?(0,Q.jsx)(T,{className:`h-full`,message:m.data.error.message,onRetry:m.refetch}):m.isLoading||!y?(0,Q.jsx)(D,{className:`h-full`}):y.rows.length===0?(0,Q.jsx)(k,{className:`h-full`,title:`No sessions to split`,description:`There is no Copilot or agent activity in this selection.`}):(0,Q.jsx)(V,{text:L,children:(0,Q.jsx)(M,{label:`Match by tool`,spec:x,data:y,theme:n,capabilities:Kt,header:{title:`Match by tool`,subtitle:`Good matches, the two exceptions, and unjudged sessions`}})})})})]}),(0,Q.jsxs)(`div`,{className:`flex flex-col gap-300`,children:[(0,Q.jsxs)(`div`,{className:`flex flex-wrap items-center gap-300`,children:[(0,Q.jsx)(`span`,{"aria-hidden":`true`,className:`text-[length:var(--text-300)] leading-300 font-semibold text-foreground`,children:`View verdicts by`}),(0,Q.jsx)(re,{label:`View verdicts by`,options:ee,value:e,onChange:t})]}),(0,Q.jsx)(`div`,{className:`flex h-[560px] flex-col`,style:b&&b.rows.length>0?{height:ie(b.rows.length)}:void 0,children:g.data?.status===`error`?(0,Q.jsx)(T,{className:`h-full`,message:g.data.error.message,onRetry:g.refetch}):g.isLoading||!b?(0,Q.jsx)(D,{className:`h-full`}):b.rows.length===0?(0,Q.jsx)(k,{className:`h-full`,title:`No segments to judge`,description:`No sessions in this selection have enough model and task detail to build the table.`}):(0,Q.jsx)(C,{columns:ne,data:b,defaultSort:[{columnId:`Sessions`,direction:`desc`}],theme:n,header:{title:`Verdicts by ${e===`organization`?r.noun:O.toLowerCase()}`,subtitle:`Top 25 by sessions. Shares are of judged sessions; a verdict needs five judged sessions.`}},e)})]}),N&&(0,Q.jsx)(`p`,{className:`max-w-[80ch] text-[length:var(--text-300)] leading-300 text-muted-foreground`,children:N})]})}function Qt(){let{theme:e}=S(),t=W(Se()),n=Ce(),r=W(n),a=(0,J.useMemo)(()=>t.data?.status===`success`?o(t.data.table):void 0,[t.data]),s=(0,J.useMemo)(()=>r.data?.status===`success`?U(r.data.table,n.columnMetadata):void 0,[r.data,n.columnMetadata]),c=p(a,`[License Inventory Usable]`)===0,l=i(a,`[License Evidence Notice]`),d=c?xe(l):void 0,f=[d?void 0:l,i(a,`[Reclaim Cost Notice]`)].filter(Boolean);return(0,Q.jsxs)(P,{id:u(`idle-licenses`),title:`Idle licences`,description:`Review unused seats before buying more. Inactivity is a review signal, not a recommendation to remove a licence automatically.`,children:[(0,Q.jsx)(ye,{from:[t.notFilteredBy,r.notFilteredBy]}),t.data?.status===`error`?(0,Q.jsx)(T,{message:t.data.error.message,onRetry:t.refetch}):t.isLoading||!t.data?(0,Q.jsx)(D,{}):a?(0,Q.jsxs)(`div`,{className:`grid gap-300 md:grid-cols-2`,children:[(0,Q.jsx)(A,{label:`Licensed users`,value:p(a,`[Total Licensed Users]`)}),(0,Q.jsx)(A,{label:`Average days since last activity`,value:p(a,`[Avg Days Since Last Active]`),format:`whole`})]}):(0,Q.jsx)(k,{title:`No licence estate data`,description:`The model returned no licence inventory for this selection.`}),c&&(0,Q.jsx)(`p`,{role:`status`,className:h(`text-[length:var(--text-200)] leading-200`,`rounded-md bg-secondary p-300`),children:d??(0,Q.jsx)(Q.Fragment,{children:`The licence roster does not match the activity identities. Idle seats cannot be identified reliably. Review concealed identities and reconcile the roster before making licence decisions.`})}),(0,Q.jsx)(`div`,{style:{height:j(s?.rows.length??5,{perRow:40,chrome:100})},children:r.data?.status===`error`?(0,Q.jsx)(T,{className:`h-full`,message:r.data.error.message,onRetry:r.refetch}):r.isLoading||!s?(0,Q.jsx)(D,{className:`h-full`}):s.rows.length===0?(0,Q.jsx)(k,{className:`h-full`,title:c?`Dormancy cannot be measured yet`:`No dormancy buckets`,description:c?`Reconcile the licence roster and activity identities first.`:`No licence dormancy data is available for this selection.`}):(0,Q.jsx)(M,{label:`Dormancy of the licence estate`,spec:n.vegaLiteSpec,data:s,theme:e,header:{title:`Licensed users by last activity`,subtitle:`Check role, leave and business requirements before reclaiming a seat`}})}),f.map((e,t)=>(0,Q.jsx)(`p`,{className:h(O,`max-w-[75ch] text-muted-foreground`),children:e},t))]})}function $t(){let{show:e}=w();return(0,Q.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[e(`idle-licenses`)&&(0,Q.jsx)(Qt,{}),e(`cowork-fit`)&&(0,Q.jsx)(Lt,{}),e(`model-fit`)&&(0,Q.jsx)(Zt,{}),e(`model-fit`)&&(0,Q.jsx)(ve,{page:`efficiency`})]})}export{$t as EfficiencyScreen};