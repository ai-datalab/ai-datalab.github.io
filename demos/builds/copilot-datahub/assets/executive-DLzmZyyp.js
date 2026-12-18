import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t,t as n}from"./createLucideIcon-BXuy7Wl9.js";import{A as r,Et as i,Nt as a,Pt as o,R as s,S as c,Tt as l,_ as u,d,dt as f,h as p,jt as m,k as h,kt as g,st as _,t as v}from"./utils-7w_tcnj0.js";import{i as y,r as b,t as x}from"./report-panels-D8NZTGzE.js";import{n as S}from"./theme.context-KnMEQKKU.js";import{t as C}from"./dist-ht9IkevX.js";import{a as ee,o as w}from"./filter-profiles-C9NqGU9I.js";import{n as T}from"./source-availability.context-CqjywFvM.js";import{r as E}from"./query-scheduler-BL26YQ5C.js";import{i as te}from"./stage-filter.context-DuEqum8H.js";import{O as D,P as ne,c as O,k as re,l as ie,m as ae,p as oe,s as k,v as se}from"./root-DaeA9NIm.js";import{a as A,i as j,n as ce,r as le}from"./vega-visual-H2mxkcnN.js";import{t as M}from"./format-kpi-SDitGJ6u.js";import{t as N}from"./section-DL54cLvu.js";import{a as ue,n as de,t as fe}from"./heat-BBQAFFRY.js";import{r as P,t as F}from"./use-table-query-B7ILWiF3.js";import{Bt as pe,Ht as me,gt as he,kt as ge,t as I}from"./use-cowork-weeks-DKktleY8.js";import{n as _e,t as ve}from"./department-coverage-CqSuKpzt.js";import{r as ye}from"./headline-CgtUN0i8.js";import{t as be}from"./page-panel-gate-Cn2Jgk6T.js";import{t as xe}from"./not-filtered-hint-BPrm93nf.js";import{n as L,t as Se}from"./open-destination-link-DP8UKkcC.js";import{t as Ce}from"./commercial-terms-provider-CHBr8qvN.js";import{a as we,o as Te}from"./agents-CyMcdDlc.js";import{i as Ee,t as De}from"./licensing-CxFTperP.js";import{l as Oe,s as ke}from"./headlines-BjeHNBj_.js";import{a as Ae,r as je}from"./feedback-Cn29ZEd3.js";var Me={name:`circle-alert`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`]};Me.node;var Ne=n(Me),R=e(t(),1),Pe=`EVALUATE\r
// The last day Consumption Central has Copilot Studio or Cowork credits for.\r
// 'Reporting Date' runs on past the data, so its own last date says nothing\r
// about how fresh the credits are.\r
ROW(\r
    "Last Date",\r
        MAXX(\r
            FILTER(\r
                ALL('Reporting Date'[Date]),\r
                NOT ISBLANK([Reporting Studio Credits]) || NOT ISBLANK([Reporting Cowork Credits])\r
            ),\r
            'Reporting Date'[Date]\r
        )\r
)\r
`,Fe={"[Last Date]":{name:`Last Date`,displayName:`Credits through`}};function Ie(){return{connection:`cc`,filters:ee,query:Pe,columnMetadata:Fe}}var Le=`EVALUATE\r
// Copilot Studio and Cowork credits by month, for the whole tenant. The\r
// caller sets 'Reporting Date' to the same six months as the hours trend.\r
VAR _months =\r
    DISTINCT(\r
        SELECTCOLUMNS(\r
            VALUES('Reporting Date'[Date]),\r
            "Month Start", DATE(YEAR('Reporting Date'[Date]), MONTH('Reporting Date'[Date]), 1)\r
        )\r
    )\r
RETURN\r
    GENERATE(\r
        _months,\r
        VAR _start = [Month Start]\r
        RETURN\r
            CALCULATETABLE(\r
                ROW(\r
                    "Studio Credits", [Reporting Studio Credits],\r
                    "Cowork Credits", [Reporting Cowork Credits]\r
                ),\r
                KEEPFILTERS(\r
                    FILTER(\r
                        ALL('Reporting Date'[Date]),\r
                        'Reporting Date'[Date] >= _start && 'Reporting Date'[Date] <= EOMONTH(_start, 0)\r
                    )\r
                )\r
            )\r
    )\r
ORDER BY [Month Start]\r
`,Re={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{calculate:`timeFormat(toDate(datum['Month Start']), '%b %Y')`,as:`Month`},{calculate:`1`,as:`Emphasis`},{fold:[`Studio Credits`,`Cowork Credits`],as:[`Series`,`Value`]},{filter:`isValid(datum.Value) && datum.Value > 0`},{calculate:`datum.Series === 'Studio Credits' ? 'Copilot Studio agents' : 'Cowork'`,as:`Source`},{calculate:`indexof(['Studio Credits', 'Cowork Credits'], datum.Series)`,as:`Rank`}],encoding:{x:{field:`Month`,type:`ordinal`,title:null,sort:null,scale:{paddingInner:.45,paddingOuter:.25},axis:{labelAngle:0,ticks:!1}}},layer:[{mark:{type:`bar`},encoding:{y:{aggregate:`sum`,field:`Value`,type:`quantitative`,title:null,stack:`zero`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`,minExtent:48,tickCount:4}},color:{field:`Source`,type:`nominal`,title:null,sort:null,scale:{domain:[`Copilot Studio agents`,`Cowork`],range:[`#c46a12`,`#8783ff`]},legend:{orient:`top`,direction:`horizontal`,symbolType:`square`,symbolLimit:10,labelLimit:240}},order:{field:`Rank`,type:`quantitative`,sort:`ascending`},opacity:{field:`Emphasis`,type:`quantitative`,scale:null,legend:null},tooltip:[{field:`Month`,type:`ordinal`,title:`Month`},{field:`Source`,type:`nominal`,title:`Source`},{field:`Value`,type:`quantitative`,aggregate:`sum`,title:`Credits`,format:`,.0f`}]}},{transform:[{aggregate:[{op:`sum`,field:`Value`,as:`Total`},{op:`max`,field:`Emphasis`,as:`Emphasis`}],groupby:[`Month`]},{calculate:`abs(datum.Total) < 1000 ? format(datum.Total, ',.0f') : compactFormat(datum.Total, '#,0')`,as:`Total Label`}],mark:{type:`text`,baseline:`bottom`,dy:-4,fontWeight:600},encoding:{y:{field:`Total`,type:`quantitative`,title:null},text:{field:`Total Label`,type:`nominal`},opacity:{field:`Emphasis`,type:`quantitative`,scale:null,legend:null}}}]},ze=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function z(e){return`${e.slice(0,7)}-01`}function B(e,t){let[n,r]=e.split(`-`).map(Number);return new Date(Date.UTC(n,r-1+t,1)).toISOString().slice(0,10)}function V(e){let[t,n]=e.split(`-`).map(Number);return new Date(Date.UTC(t,n,0)).getUTCDate()}function Be(e){return`${e.slice(0,8)}${String(V(e)).padStart(2,`0`)}`}function H(e){return ze[Number(e.slice(5,7))-1]}function Ve(e,t,n=6){let r=z(t),i=Array.from({length:n},(e,t)=>B(r,t-(n-1)));return{from:i[0],to:t,months:i,rangeMonth:z(e)}}function He(e,t){if(t<e)return;let n=z(t),r=Be(n)===t?n:B(n,-1),i=B(r,-1);return i>=e?{current:r,previous:i}:void 0}var Ue=new Intl.NumberFormat(`en-GB`,{style:`percent`,maximumFractionDigits:0}),We=new Intl.NumberFormat(`en-GB`,{maximumFractionDigits:1,minimumFractionDigits:1});function Ge(e){return typeof e==`number`&&Number.isFinite(e)}function Ke(e,t,n,r){if(!Ge(n)||!Ge(r))return;let i=`${H(t.current)} vs ${H(t.previous)}`,a,o,s=i;if(e===`volume`){if(r<=0)return;a=n/V(t.current)/(r/V(t.previous))-1,o=Ue.format(Math.abs(a)),s=`${i}, per day`}else e===`rate`?(a=(n-r)*100,o=`${We.format(Math.abs(a))} pp`):(a=n-r,o=We.format(Math.abs(a)));let c=/^0(\.0)?(%| pp)?$/.test(o);return{direction:c?`flat`:a>0?`up`:`down`,amount:c?`No change`:o,comparison:s}}var qe=.35;function Je(e){return`${H(e)} ${e.slice(0,4)}`}function Ye(e){return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:void 0}function Xe(e,t={}){let n=structuredClone(e);t.months?.length&&(n.encoding.x.scale.domain=[...t.months]);let r=t.rangeMonth?Ye(t.rangeMonth):void 0,i=n.transform.find(e=>e.as===`Emphasis`);i&&r&&(i.calculate=`datum['Month Start'] < '${r}' ? ${qe} : 1`);let a=n.layer[0].encoding.color;return t.colors?.length===a.scale.domain.length&&(a.scale.range=[...t.colors]),n}var Ze={"[Month Start]":{name:`Month Start`,displayName:`Month`,format:`mmm yyyy`},"[Studio Credits]":{name:`Studio Credits`,displayName:`Copilot Studio agents`,format:`#,0`},"[Cowork Credits]":{name:`Cowork Credits`,displayName:`Cowork`,format:`#,0`}};function Qe(e){return{connection:`cc`,filters:w,query:Le,columnMetadata:Ze,vegaLiteSpec:Xe(Re,e)}}var $e=[`trend`,`range`];function et(e,t){let n=m(Le),r=t=>`    ADDCOLUMNS(
        CALCULATETABLE(
${n}
,
            ${ge(e[t].from,e[t].to)}
        ),
        "Part", "${t}"
    )`;return{...Qe(t),query:`EVALUATE\nUNION(\n${$e.map(r).join(`,
`)}\n)\nORDER BY [Part], [Month Start]\n`}}var tt=`DEFINE\r
    // Months the date filter spans, from the tenant's first to last day of activity inside it.\r
    MEASURE 'Chat + Agent Interactions (Audit Logs)'[ValueLens Months In Range] =\r
        VAR _first =\r
            CALCULATE(\r
                MIN('Chat + Agent Interactions (Audit Logs)'[ActivityDate]),\r
                ALLEXCEPT('Chat + Agent Interactions (Audit Logs)', 'Chat + Agent Interactions (Audit Logs)'[ActivityDate]),\r
                VALUES('Calendar'[Date])\r
            )\r
        VAR _last =\r
            CALCULATE(\r
                MAX('Chat + Agent Interactions (Audit Logs)'[ActivityDate]),\r
                ALLEXCEPT('Chat + Agent Interactions (Audit Logs)', 'Chat + Agent Interactions (Audit Logs)'[ActivityDate]),\r
                VALUES('Calendar'[Date])\r
            )\r
        RETURN DIVIDE(INT(_last - _first) + 1, 365.25 / 12)\r
\r
EVALUATE\r
// Each department's seats, how many are in use, the habit rate and hours,\r
// then hours per licensed seat a month so departments of different sizes\r
// compare fairly.\r
VAR _rows =\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Org Data'[Organization],\r
            "Licensed Seats", [Licensed Users (Filter-Aware)],\r
            "Seats In Use Pct", [% Active Licensed Users],\r
            "Habit Pct", [Habitual Users %, Last Month] + [Power Users %, Last Month],\r
            "Hours", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical"),\r
            "People", [All Active Users]\r
        ),\r
        LEN(TRIM('Chat + Agent Org Data'[Organization])) > 0 && ([Licensed Seats] > 0 || [Hours] > 0)\r
    )\r
VAR _months = [ValueLens Months In Range]\r
RETURN\r
    ADDCOLUMNS(_rows, "Hours Per Seat Month", DIVIDE([Hours], [Licensed Seats] * _months))\r
ORDER BY [Hours Per Seat Month] DESC\r
`,nt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,layer:[{transform:[{aggregate:[{op:`median`,field:`Seats In Use Pct`,as:`Seats In Use Pct`}]}],mark:{type:`rule`,strokeDash:[4,3],color:`#8a8886`},encoding:{x:{field:`Seats In Use Pct`,type:`quantitative`,title:`Licensed seats in use`}}},{transform:[{aggregate:[{op:`median`,field:`Hours Per Seat Month`,as:`Hours Per Seat Month`}]}],mark:{type:`rule`,strokeDash:[4,3],color:`#8a8886`},encoding:{y:{field:`Hours Per Seat Month`,type:`quantitative`,title:`Expert hours per seat a month`,axis:{format:`,.2f`,labelExpr:`format(datum.value, ',.2f')`,tickCount:5}}}},{mark:{type:`circle`,opacity:.75},encoding:{x:{field:`Seats In Use Pct`,type:`quantitative`,title:`Licensed seats in use`,scale:{zero:!1},axis:{format:`.0%`,tickCount:5}},y:{field:`Hours Per Seat Month`,type:`quantitative`,title:`Expert hours per seat a month`,axis:{format:`,.2f`,labelExpr:`format(datum.value, ',.2f')`,tickCount:5}},size:{field:`Licensed Seats`,type:`quantitative`,legend:null,scale:{range:[40,640]}},tooltip:[{field:`Chat + Agent Org DataOrganization`,type:`nominal`,title:`Group`},{field:`Seats In Use Pct`,type:`quantitative`,title:`Seats in use`,format:`.0%`},{field:`Hours Per Seat Month`,type:`quantitative`,title:`Hours per seat a month`,format:`,.2f`},{field:`Licensed Seats`,type:`quantitative`,title:`Licensed seats`,format:`,.0f`},{field:`Habit Pct`,type:`quantitative`,title:`Habit rate`,format:`.0%`}]}},{transform:[{window:[{op:`row_number`,as:`Seat Rank`}],sort:[{field:`Licensed Seats`,order:`descending`}]},{filter:`datum['Seat Rank'] <= 6`}],mark:{type:`text`,align:`left`,baseline:`middle`,dx:16,fontSize:11,limit:140},encoding:{x:{field:`Seats In Use Pct`,type:`quantitative`,title:`Licensed seats in use`},y:{field:`Hours Per Seat Month`,type:`quantitative`,title:`Expert hours per seat a month`,axis:{format:`,.2f`,labelExpr:`format(datum.value, ',.2f')`,tickCount:5}},text:{field:`Chat + Agent Org DataOrganization`,type:`nominal`}}}]},rt=`Chat + Agent Org DataOrganization`,it={"Chat + Agent Org Data[Organization]":{name:rt,displayName:`Organization`},"[Licensed Seats]":{name:`Licensed Seats`,displayName:`Licensed seats`,format:`#,0`},"[Seats In Use Pct]":{name:`Seats In Use Pct`,displayName:`Seats in use`,format:u},"[Habit Pct]":{name:`Habit Pct`,displayName:`Habit rate`,format:u},"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:p},"[People]":{name:`People`,displayName:`People with a task`,format:`#,0`},"[Hours Per Seat Month]":{name:`Hours Per Seat Month`,displayName:`Hours per seat a month`,format:p}};function at(){return{connection:`vl`,query:tt,columnMetadata:it}}function ot(e){let t=structuredClone(nt);for(let n of t.layer){let t=n.encoding.tooltip?.[0];t&&(t.title=e)}return t}var st=`EVALUATE\r
// The Conservative to Optimistic range under the summary's hours, as its own\r
// query: the app asks it beside executive-summary.dax, under the same filters,\r
// so the summary's figures don't wait for it. On a large tenant it took about a\r
// quarter of the summary's time. Both columns are as they were in the summary.\r
ROW(\r
    "Hours Conservative", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Conservative"),\r
    "Hours Optimistic", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Optimistic")\r
)\r
`,ct={"[Hours Conservative]":{name:`Hours Conservative`,displayName:`Conservative hours`,format:p},"[Hours Optimistic]":{name:`Hours Optimistic`,displayName:`Optimistic hours`,format:p}};function lt(){return{connection:`vl`,query:st,columnMetadata:ct}}var ut=`EVALUATE\r
// One row per month of the dates in the filter. The caller sets the dates to\r
// six whole months, so the trend always spans the same time, and compares the\r
// last two full months for the arrows on the cards.\r
VAR _months =\r
    DISTINCT(\r
        SELECTCOLUMNS(\r
            VALUES('Calendar'[Date]),\r
            "Month Start", DATE(YEAR('Calendar'[Date]), MONTH('Calendar'[Date]), 1)\r
        )\r
    )\r
// Dates and the audit log never filter the seat list or the people list, so\r
// the seat counts are the same every month: work them out once.\r
VAR _seats = [Licensed Users (Filter-Aware)]\r
VAR _seatsInScope =\r
    CALCULATE(\r
        [Total Licensed Users],\r
        TREATAS(VALUES('Chat + Agent Org Data'[PersonId]), 'Copilot Licensed'[UPN_Normalized])\r
    )\r
// [All Active Users] and [Active Licensed Users] now test each user ID with\r
// LEN(TRIM()) only when Audit_UserId is filtered directly, but models deployed\r
// from older templates still test every ID every month, which takes seconds\r
// on a large tenant. Counting the users with a usage row, less the blank IDs\r
// found once here, gives the same number on any model, so these counts stay.\r
VAR _blankIds =\r
    FILTER(\r
        ALL('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
        LEN(TRIM('Chat + Agent Interactions (Audit Logs)'[Audit_UserId])) = 0\r
    )\r
RETURN\r
    GENERATE(\r
        _months,\r
        VAR _start = [Month Start]\r
        RETURN\r
            CALCULATETABLE(\r
                // [All Active Users], and the [Active Licensed Users] that\r
                // Seats In Use and [Inactive Users (Monthly)] both read.\r
                VAR _users =\r
                    CALCULATE(\r
                        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE())\r
                    )\r
                        - CALCULATE(\r
                            DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE()),\r
                            KEEPFILTERS(_blankIds)\r
                        )\r
                VAR _licensedUsers =\r
                    CALCULATE(\r
                        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE()),\r
                        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[License Status] = "M365 Copilot Licensed")\r
                    )\r
                        - CALCULATE(\r
                            DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE()),\r
                            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[License Status] = "M365 Copilot Licensed"),\r
                            KEEPFILTERS(_blankIds)\r
                        )\r
                // Blank rather than 0 when nobody is counted, as COUNTROWS gives.\r
                VAR _active = IF(_users > 0, _users)\r
                VAR _activeLicensed = IF(_licensedUsers > 0, _licensedUsers)\r
                // [Inactive Users (Monthly)]: unused seats, only when every\r
                // activity and the licensed users are in view.\r
                VAR _activity = SELECTEDVALUE('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)], "")\r
                VAR _licence = SELECTEDVALUE('Chat + Agent Interactions (Audit Logs)'[Environment], "")\r
                VAR _inactive =\r
                    IF(\r
                        NOT (_activity IN {"Agents", "Cowork"}) && _licence <> "Unlicensed" && COUNTROWS('Calendar') > 0,\r
                        MAX(_seatsInScope - _activeLicensed, 0)\r
                    )\r
                RETURN\r
                    ROW(\r
                        "Copilot Hours",\r
                            CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical",\r
                                KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Copilot")),\r
                        "Agent Hours",\r
                            CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical",\r
                                KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Agents")),\r
                        "Cowork Hours",\r
                            CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical",\r
                                KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Cowork")),\r
                        "Hours", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical"),\r
                        "Tasks", [AI Tasks],\r
                        // [% Active Licensed Users].\r
                        "Seats In Use Pct", IF(_seats > 0 && _activeLicensed <= _seats, DIVIDE(_activeLicensed, _seats)),\r
                        // The Adoption page's monthly habit mix: Habitual and Power\r
                        // over everyone counted that month, inactive included.\r
                        "Habit Pct",\r
                            DIVIDE(\r
                                [Habitual Users (Monthly)] + [Power Users (Monthly)],\r
                                COALESCE(_inactive, 0) + _active\r
                            ),\r
                        "Satisfaction", 'ProductFeedback'[Satisfaction Rate],\r
                        "Feedback", 'ProductFeedback'[Total Feedback]\r
                    ),\r
                KEEPFILTERS(\r
                    FILTER(ALL('Calendar'[Date]), 'Calendar'[Date] >= _start && 'Calendar'[Date] <= EOMONTH(_start, 0))\r
                )\r
            )\r
    )\r
ORDER BY [Month Start]\r
`,dt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{calculate:`timeFormat(toDate(datum['Month Start']), '%b %Y')`,as:`Month`},{calculate:`1`,as:`Emphasis`},{fold:[`Copilot Hours`,`Agent Hours`,`Cowork Hours`],as:[`Series`,`Value`]},{filter:`isValid(datum.Value) && datum.Value > 0`},{calculate:`datum.Series === 'Copilot Hours' ? 'Copilot Chat and apps' : datum.Series === 'Agent Hours' ? 'Agents' : 'Cowork'`,as:`Source`},{calculate:`indexof(['Copilot Hours', 'Agent Hours', 'Cowork Hours'], datum.Series)`,as:`Rank`}],encoding:{x:{field:`Month`,type:`ordinal`,title:null,sort:null,scale:{paddingInner:.45,paddingOuter:.25},axis:{labelAngle:0,ticks:!1}}},layer:[{mark:{type:`bar`},encoding:{y:{aggregate:`sum`,field:`Value`,type:`quantitative`,title:null,stack:`zero`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`,minExtent:48,tickCount:4}},color:{field:`Source`,type:`nominal`,title:null,sort:null,scale:{domain:[`Copilot Chat and apps`,`Agents`,`Cowork`],range:[`#4f73b8`,`#c46a12`,`#8783ff`]},legend:{orient:`top`,direction:`horizontal`,symbolType:`square`,symbolLimit:10,labelLimit:240}},order:{field:`Rank`,type:`quantitative`,sort:`ascending`},opacity:{field:`Emphasis`,type:`quantitative`,scale:null,legend:null},tooltip:[{field:`Month`,type:`ordinal`,title:`Month`},{field:`Source`,type:`nominal`,title:`Source`},{field:`Value`,type:`quantitative`,aggregate:`sum`,title:`Expert-equivalent hours`,format:`,.0f`}]}},{transform:[{aggregate:[{op:`sum`,field:`Value`,as:`Total`},{op:`max`,field:`Emphasis`,as:`Emphasis`}],groupby:[`Month`]},{calculate:`abs(datum.Total) < 1000 ? format(datum.Total, ',.0f') : compactFormat(datum.Total, '#,0')`,as:`Total Label`}],mark:{type:`text`,baseline:`bottom`,dy:-4,fontWeight:600},encoding:{y:{field:`Total`,type:`quantitative`,title:null},text:{field:`Total Label`,type:`nominal`},opacity:{field:`Emphasis`,type:`quantitative`,scale:null,legend:null}}}]},ft={"[Month Start]":{name:`Month Start`,displayName:`Month`,format:`mmm yyyy`},"[Copilot Hours]":{name:`Copilot Hours`,displayName:`Copilot Chat and apps`,format:p},"[Agent Hours]":{name:`Agent Hours`,displayName:`Agents`,format:p},"[Cowork Hours]":{name:`Cowork Hours`,displayName:`Cowork`,format:p},"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:p},"[Tasks]":{name:`Tasks`,displayName:`Tasks delivered`,format:`#,0`},"[Seats In Use Pct]":{name:`Seats In Use Pct`,displayName:`Licensed seats in use`,format:u},"[Habit Pct]":{name:`Habit Pct`,displayName:`Habit rate`,format:u},"[Satisfaction]":{name:`Satisfaction`,displayName:`Satisfaction`,format:u},"[Feedback]":{name:`Feedback`,displayName:`Ratings`,format:`#,0`}};function pt(e){return{connection:`vl`,query:ut,columnMetadata:ft,vegaLiteSpec:Xe(dt,e)}}var mt=a(ut,e=>`
// With no date filter, the trend covers the 6 months to the last day of activity.
VAR _trendEnd = CALCULATE(MAX('Chat + Agent Interactions (Audit Logs)'[ActivityDate]), REMOVEFILTERS())
VAR _trendFrom = EOMONTH(_trendEnd, -6) + 1
RETURN
    CALCULATETABLE(
${e}
,
        FILTER(ALL('Calendar'[Date]), 'Calendar'[Date] >= _trendFrom && 'Calendar'[Date] <= _trendEnd)
    )
`);function ht(e){return{...pt(e),query:mt}}var gt=`DEFINE\r
    // The catalogue: every behaviour ValueLens recognises, and every Cowork\r
    // task category seen. General chat and general assistance say nothing\r
    // about what Copilot was used for, so they never count (EXCLUDED_KINDS in\r
    // executive/skills.ts lists the same names).\r
    MEASURE 'Chat + Agent Interactions (Audit Logs)'[ValueLens Skills Available] =\r
        VAR _kinds =\r
            DISTINCT(\r
                UNION(\r
                    SELECTCOLUMNS(ALL('Behavior Value Map'[Behavior]), "Kind", 'Behavior Value Map'[Behavior]),\r
                    SELECTCOLUMNS(\r
                        CALCULATETABLE(VALUES('Chat + Agent Interactions (Audit Logs)'[Cowork Task Category]), REMOVEFILTERS()),\r
                        "Kind", 'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category]\r
                    )\r
                )\r
            )\r
        RETURN\r
            COUNTROWS(\r
                FILTER(\r
                    _kinds,\r
                    LEN(TRIM([Kind])) > 0\r
                        && NOT [Kind] IN { "General Chat", "General Assistance", "General assistance / Other" }\r
                )\r
            )\r
\r
EVALUATE\r
// As on the Leaderboards, Security Copilot's automated sessions are left out of the agent figures.\r
VAR _noSecurityCopilot =\r
    FILTER(\r
        ALL('Chat + Agent Interactions (Audit Logs)'[AppHost]),\r
        NOT CONTAINSSTRING('Chat + Agent Interactions (Audit Logs)'[AppHost], "SecurityCopilot")\r
    )\r
VAR _seats = [Licensed Users (Filter-Aware)]\r
// [Active Licensed Users] now tests each user ID with LEN(TRIM()) only when\r
// Audit_UserId is filtered directly, but models deployed from older templates\r
// still test every ID, which takes seconds on a large tenant. Counting the\r
// licensed users with a usage row, less the blank IDs, gives the same number\r
// on any model, so this inline count stays (as in executive-months.dax).\r
VAR _blankIds =\r
    FILTER(\r
        ALL('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
        LEN(TRIM('Chat + Agent Interactions (Audit Logs)'[Audit_UserId])) = 0\r
    )\r
VAR _licensedUsers =\r
    CALCULATE(\r
        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE()),\r
        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[License Status] = "M365 Copilot Licensed")\r
    )\r
        - CALCULATE(\r
            DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Usage Row] = TRUE()),\r
            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[License Status] = "M365 Copilot Licensed"),\r
            KEEPFILTERS(_blankIds)\r
        )\r
// Blank rather than 0 when nobody is counted, as COUNTROWS gives.\r
VAR _seatsInUse = IF(_licensedUsers > 0, _licensedUsers)\r
// Agents In Use asked [Active Agent Users] about each agent. That measure now\r
// tests each user ID with LEN(TRIM()) only when Audit_UserId is filtered\r
// directly, but models deployed from older templates still test every ID, so\r
// this inline count stays. As in the measure, an agent is in use when its\r
// prompts in the agent audience come from more user IDs than blank ones.\r
VAR _agents =\r
    CALCULATETABLE(\r
        ADDCOLUMNS(\r
            FILTER(\r
                VALUES('Chat + Agent Interactions (Audit Logs)'[AgentName]),\r
                LEN(TRIM('Chat + Agent Interactions (Audit Logs)'[AgentName])) > 0\r
            ),\r
            "@Ids", CALCULATE(DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId])),\r
            "@BlankIds",\r
                CALCULATE(\r
                    DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
                    KEEPFILTERS(_blankIds)\r
                )\r
        ),\r
        KEEPFILTERS(_noSecurityCopilot),\r
        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Agents"),\r
        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is Prompt Row] = TRUE())\r
    )\r
// Same people as [All Active Users]: a prompt or a Cowork scheduled run.\r
VAR _promptOrCowork =\r
    FILTER(\r
        ALL(\r
            'Chat + Agent Interactions (Audit Logs)'[Is Prompt Row],\r
            'Chat + Agent Interactions (Audit Logs)'[Is_Cowork]\r
        ),\r
        'Chat + Agent Interactions (Audit Logs)'[Is Prompt Row]\r
            || 'Chat + Agent Interactions (Audit Logs)'[Is_Cowork]\r
    )\r
VAR _activeIds =\r
    CALCULATE(\r
        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
        KEEPFILTERS(_promptOrCowork)\r
    )\r
        - CALCULATE(\r
            DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),\r
            KEEPFILTERS(_promptOrCowork),\r
            KEEPFILTERS(_blankIds)\r
        )\r
RETURN\r
    ROW(\r
        "Hours", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical"),\r
        "Tasks", [AI Tasks],\r
        "People", [All Active Users],\r
        "Weeks",\r
            CALCULATE(\r
                DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[WeekStart]),\r
                ALLEXCEPT('Chat + Agent Interactions (Audit Logs)', 'Chat + Agent Interactions (Audit Logs)'[WeekStart]),\r
                VALUES('Calendar'[Date])\r
            ),\r
        "Skills Available", [ValueLens Skills Available],\r
        "Licensed Seats", _seats,\r
        "Seats In Use", _seatsInUse,\r
        // [% Active Licensed Users].\r
        "Seats In Use Pct", IF(_seats > 0 && _seatsInUse <= _seats, DIVIDE(_seatsInUse, _seats)),\r
        "Unlicensed Users", [Active Unlicensed Users],\r
        "Habit Month", [Last Full Month Start],\r
        "Habitual Pct", [Habitual Users %, Last Month],\r
        "Power Pct", [Power Users %, Last Month],\r
        "Agent Users", CALCULATE([Active Agent Users], KEEPFILTERS(_noSecurityCopilot)),\r
        "Agent Hours",\r
            CALCULATE(\r
                [Expert Equivalent Hours],\r
                'Effort Scenario'[Scenario] = "Typical",\r
                KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Agents")\r
            ),\r
        "Agents In Use", COUNTROWS(FILTER(_agents, [@Ids] > [@BlankIds])),\r
        "Satisfaction", 'ProductFeedback'[Satisfaction Rate],\r
        "Feedback", 'ProductFeedback'[Total Feedback],\r
        // This asked each person for their organization, but the audit log never\r
        // filters the org table, so everyone got the same answer. Asking once,\r
        // and counting the active people less the blank IDs, gives the same number.\r
        "People With Organization",\r
            IF(_activeIds > 0 && LEN(TRIM(MAX('Chat + Agent Org Data'[Organization]))) > 0, _activeIds)\r
    )\r
`,_t={"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:p},"[Tasks]":{name:`Tasks`,displayName:`Tasks delivered`,format:`#,0`},"[People]":{name:`People`,displayName:`People with a task`,format:`#,0`},"[Weeks]":{name:`Weeks`,displayName:`Weeks`,format:`#,0`},"[Skills Available]":{name:`Skills Available`,displayName:`Kinds of work`,format:`#,0`},"[Licensed Seats]":{name:`Licensed Seats`,displayName:`Licensed seats`,format:`#,0`},"[Seats In Use]":{name:`Seats In Use`,displayName:`Seats in use`,format:`#,0`},"[Seats In Use Pct]":{name:`Seats In Use Pct`,displayName:`Licensed seats in use`,format:u},"[Unlicensed Users]":{name:`Unlicensed Users`,displayName:`Unlicensed users`,format:`#,0`},"[Habit Month]":{name:`Habit Month`,displayName:`Habit month`,format:`mmm yyyy`},"[Habitual Pct]":{name:`Habitual Pct`,displayName:`Habitual`,format:u},"[Power Pct]":{name:`Power Pct`,displayName:`Power`,format:u},"[Agent Users]":{name:`Agent Users`,displayName:`Agent users`,format:`#,0`},"[Agent Hours]":{name:`Agent Hours`,displayName:`Agent hours`,format:p},"[Agents In Use]":{name:`Agents In Use`,displayName:`Agents in use`,format:`#,0`},"[Satisfaction]":{name:`Satisfaction`,displayName:`Satisfaction`,format:u},"[Feedback]":{name:`Feedback`,displayName:`Ratings`,format:`#,0`},"[People With Organization]":{name:`People With Organization`,displayName:`People with an organization`,format:`#,0`}};function vt(){return{connection:`vl`,query:gt,columnMetadata:_t}}var yt=`EVALUATE\r
// The kinds of work that produced the most expert-equivalent hours. General\r
// Chat and General Assistance are left out, as they are from unique skills.\r
VAR _kinds =\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category],\r
            "Hours", CALCULATE([Expert Equivalent Hours], 'Effort Scenario'[Scenario] = "Typical"),\r
            "Tasks", [AI Tasks],\r
            "People", [All Active Users]\r
        ),\r
        LEN(TRIM('Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category])) > 0\r
            && NOT 'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category]\r
                IN { "General Chat", "General Assistance", "General assistance / Other" }\r
            && [Hours] > 0\r
    )\r
RETURN\r
    TOPN(6, _kinds, [Hours], DESC, 'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category], ASC)\r
ORDER BY [Hours] DESC, 'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category] ASC\r
`,bt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:220}},x:{field:`Hours`,type:`quantitative`,title:`Expert-equivalent hours`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`,tickCount:4}},tooltip:[{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:`Kind of work`},{field:`Hours`,type:`quantitative`,title:`Expert-equivalent hours`,format:`,.0f`},{field:`Tasks`,type:`quantitative`,title:`Tasks`,format:`,.0f`},{field:`People`,type:`quantitative`,title:`People`,format:`,.0f`}]}},xt={"Chat + Agent Interactions (Audit Logs)[Task Breakdown Category]":{name:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,displayName:`Kind of work`},"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:p},"[Tasks]":{name:`Tasks`,displayName:`Tasks`,format:`#,0`},"[People]":{name:`People`,displayName:`People`,format:`#,0`}};function St(){return{connection:`vl`,query:yt,columnMetadata:xt,vegaLiteSpec:structuredClone(bt)}}function U(e){return e?e.rows.map(t=>Object.fromEntries(e.columns.map((e,n)=>[e.name,t[n]]))):[]}function W(e,t){return e===void 0||t===void 0||t<=0?void 0:e/t}function G(...e){let t=e.filter(e=>e!==void 0);return t.length===0?void 0:t.reduce((e,t)=>e+t,0)}function Ct(e,t,n,r){if(!n||!r)return;let i=e&&e>n?e:n,a=t&&t<r?t:r;if(!(a<i))return{start:i,end:a,window:Ve(i,a),pair:He(i,a)}}function wt(e){let t=new Map;for(let n of e){let e=n[`Month Start`];typeof e==`string`&&t.set(e.slice(0,10),n)}return t}function K(e,t,n,r,i){if(!t)return;let a=Ke(e,t,r(n.get(t.current)),r(n.get(t.previous)));return a&&(i?{...a,polarity:i}:a)}function q(e,t,n,r){if(!t)return;let i=[];for(let a of t.window.months){if(a<t.start||Be(a)>t.end)continue;let o=r(n.get(a));o!==void 0&&Number.isFinite(o)&&i.push({label:H(a),value:e===`volume`?o/V(a):o})}if(i.length<3)return;let a=i[0],o=i[i.length-1],s=a.value===0?o.value-a.value:(o.value-a.value)/Math.abs(a.value),c=Math.abs(s)<.01?`about level`:s>0?`higher at the end`:`lower at the end`;return{points:i,description:`Trend by full month${e===`volume`?`, per day`:``}, ${a.label} to ${o.label}: ${c}.`}}function Tt(e){let t=h(e,`[Hours]`),n=h(e,`[Tasks]`),r=h(e,`[People]`),i=h(e,`[Weeks]`),a=r!==void 0&&i!==void 0?r*i:void 0,o=t===void 0?void 0:t*60,s=h(e,`[Habitual Pct]`),c=h(e,`[Power Pct]`);return{minutesPerPersonWeek:W(o,a),tasksPerPersonWeek:W(n,a),minutesPerTask:W(o,n),agentShare:W(h(e,`[Agent Hours]`),t),habitRate:s===void 0&&c===void 0?void 0:(s??0)+(c??0)}}function Et(e,t){if(e.refreshing||t.refreshing)return{status:`pending`};if(t.error!==void 0)return{status:`error`,message:t.error};if(!e.loaded||!t.loaded)return{status:`pending`};let n=h(t.row,`[Hours Conservative]`),r=h(t.row,`[Hours Optimistic]`);return n===void 0||r===void 0?{status:`none`}:{status:`ready`,conservative:n,optimistic:r}}var Dt=new Intl.ListFormat(`en-GB`,{style:`long`,type:`conjunction`});function Ot(e){return Dt.format(e)}var kt=new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}),At=new Intl.DateTimeFormat(`en-GB`,{month:`long`,timeZone:`UTC`});function jt(e){if(typeof e==`string`&&/^\d{4}-\d{2}-\d{2}/.test(e))return kt.format(new Date(`${e.slice(0,10)}T00:00:00Z`))}function Mt(e){if(typeof e==`string`&&/^\d{4}-\d{2}/.test(e))return At.format(new Date(`${e.slice(0,7)}-01T00:00:00Z`))}var Nt=[`idle-seats`,`cowork-over-allowance`,`enablement-gap`,`weakest-theme`],Pt=.25,Ft=.5,J=new Intl.NumberFormat(void 0,{style:`percent`,maximumFractionDigits:0});function Y(e,t,n){return e===1?t:n}function It(e){return e.charAt(0).toLowerCase()+e.slice(1)}function Lt({summary:e,dormancy:t,estate:n}){let i=h(n,`[License Inventory Usable]`);if(i===void 0||i===0||!t)return;let a=t.map(e=>({order:h(e,`Dormancy Bucket Order`),name:r(e,`Dormancy Bucket`),seats:h(e,`Licensed Users`)??0})).filter(e=>e.order!==void 0&&e.seats>0),o=a.reduce((e,t)=>e+t.seats,0),s=a.filter(e=>(e.order??0)>=2).sort((e,t)=>t.seats-e.seats||(e.order??0)-(t.order??0)),c=s.reduce((e,t)=>e+t.seats,0);if(o<=0||c===0||c/o<.05)return;let l=Ot(s.map(e=>`${M(e.seats,`whole`)} ${It(e.name??`idle`)}`)),u=h(e,`[Unlicensed Users]`)??0,d=u>0?` ${M(u,`whole`)} ${Y(u,`person already uses`,`people already use`)} Copilot without a license.`:``;return{rule:`idle-seats`,tone:`caution`,title:`Reassign ${M(c,`whole`)} idle ${Y(c,`seat`,`seats`)}`,evidence:`Licensed seats with no Copilot activity in 30 days or more: ${l}.${d}`,reach:c,stake:`${J.format(c/o)} of seats`,link:{destination:`efficiency`,stage:`idle-licenses`,label:`Open Optimise`}}}function Rt({cowork:e}){let t=h(e,`[Users Over Limit]`),n=h(e,`[Consuming Users]`);if(t===void 0||n===void 0)return;let i=Math.round(t*n);if(i<1)return;let a=r(e,`[Period Label]`),o=h(e,`[Policies]`)??0,s=o>0?`, across ${M(o,`whole`)} spending ${Y(o,`policy`,`policies`)}`:``;return{rule:`cowork-over-allowance`,tone:`negative`,title:`${M(i,`whole`)} ${Y(i,`person is`,`people are`)} over their Cowork allowance`,evidence:`${J.format(t)} of the ${M(n,`whole`)} people using Cowork${a?` in ${a}`:``} went past their spending policy's credit limit${s}.`,reach:i,stake:`${J.format(t)} of Cowork users`,link:{destination:`consumption`,stage:`cowork-credits`,label:`Open Cost & consumption`}}}function zt(e){if(e.length===0)return;let t=[...e].sort((e,t)=>e-t);return t[Math.floor((t.length-1)*Pt)]}function Bt({departments:e,orgPlural:t}){let n=(e??[]).map(e=>({name:r(e,rt),seats:h(e,`Licensed Seats`)??0,hours:h(e,`Hours Per Seat Month`)})).filter(e=>e.name!==void 0&&e.seats>0&&e.hours!==void 0);if(n.length<4)return;let i=zt(n.map(e=>e.hours))??0,a=n.reduce((e,t)=>e+t.seats,0),o=n.reduce((e,t)=>e+t.hours*t.seats,0)/a,s=n.filter(e=>e.hours<=i&&e.hours<o).sort((e,t)=>e.hours-t.hours||e.name.localeCompare(t.name)),c=s.reduce((e,t)=>e+Ft*(o-t.hours)*t.seats*3,0);if(s.length===0||Math.round(c)<1)return;let l=Ot(s.map(e=>e.name)),u=s.length===1,d=s.reduce((e,t)=>e+t.seats,0);return{rule:`enablement-gap`,tone:`caution`,title:`Focus enablement on ${l}`,evidence:`${u?`It is`:`They are`} in the bottom quarter of ${t} for expert hours per seat. Closing half ${u?`its`:`their`} gap to the average of ${M(o,`hours`)} hours per seat a month would add about ${M(c,`whole`)} expert hours a quarter.`,reach:d,stake:`+${M(c,`whole`)} hours a quarter`,link:{destination:`adoption`,label:`Open Adoption`}}}function Vt({summary:e,themes:t}){let n=h(e,`[Satisfaction]`);if(n===void 0||!t)return;let i=new Map;for(let e of t){let t=r(e,`Category`),n=h(e,`Total Feedback`),a=h(e,`Satisfaction`);t&&n!==void 0&&a!==void 0&&!i.has(t)&&i.set(t,{total:n,rate:a})}let[a]=[...i].map(([e,t])=>({name:e,...t})).filter(e=>e.total>=20&&e.rate<n).sort((e,t)=>e.rate-t.rate||t.total-e.total||e.name.localeCompare(t.name));if(!a)return;let o=Math.round((n-a.rate)*100);if(!(o<1))return{rule:`weakest-theme`,tone:`caution`,title:`${a.name} is the least liked theme`,evidence:`${J.format(a.rate)} thumbs up across ${M(a.total,`whole`)} ratings, against ${J.format(n)} across all feedback.`,reach:a.total,stake:`${o} pp below overall`,link:{destination:`feedback`,stage:`feedback`,label:`Open Feedback`}}}var Ht={"idle-seats":Lt,"cowork-over-allowance":Rt,"enablement-gap":Bt,"weakest-theme":Vt};function Ut(e){return Nt.map(t=>Ht[t](e)).filter(e=>e!==void 0).sort((e,t)=>t.reach-e.reach||Nt.indexOf(e.rule)-Nt.indexOf(t.rule))}var X=o(),Wt=[Ae],Gt={connection:``,query:``},Kt={negative:{Icon:Ne,className:`text-negative`,label:`Problem`},caution:{Icon:ne,className:`text-caution`,label:`Opportunity`}};function qt({item:e}){let t=Kt[e.tone];return(0,X.jsxs)(`li`,{className:`grid grid-cols-[16px_minmax(0,1fr)] gap-x-300 gap-y-200 px-500 py-400 sm:grid-cols-[16px_minmax(0,1fr)_auto]`,children:[(0,X.jsx)(t.Icon,{className:v(`icon-size-200 mt-[2px]`,t.className),"aria-hidden":`true`}),(0,X.jsxs)(`div`,{className:`flex flex-col gap-100`,children:[(0,X.jsxs)(`h3`,{className:v(oe,`font-semibold text-foreground`),children:[(0,X.jsxs)(`span`,{className:`sr-only`,children:[t.label,`: `]}),e.title]}),(0,X.jsx)(`p`,{className:v(ae,`max-w-[72ch] text-muted-foreground`),children:e.evidence})]}),(0,X.jsxs)(`div`,{className:`col-start-2 flex flex-col items-start gap-100 sm:col-start-3 sm:items-end`,children:[(0,X.jsx)(`span`,{className:v(ae,`font-semibold text-foreground`),children:e.stake}),(0,X.jsx)(L,{destination:e.link.destination,stage:e.link.stage,children:e.link.label})]})]})}function Jt(e,t,n){let r=n?` Updated ${n}.`:``;switch(e.kind){case`complete`:return`Every agent session matches a registered agent; ${M(e.seenInUse,`whole`)} of ${M(e.registryAgents,`whole`)} are in use.${r}`;case`partial`:return`${M(e.unmatchedSessions,`whole`)} agent sessions came from agents it doesn't list.${r}`;case`none`:return`None of the ${M(e.unmatchedSessions,`whole`)} agent sessions match an agent it lists, so agents go by the names ${s()} gives them.${r}`;default:return t===void 0?void 0:`${M(t,`whole`)} agents listed, with no agent sessions yet to match against them.${r}`}}function Yt(e){if(e!==void 0)return e===0?`Doesn't reconcile with activity yet, so idle seats can't be counted. Optimise explains why.`:`Reconciles with activity`}function Xt(e){let t=e.filter(e=>e.error!==void 0);if(t.length!==0)return{message:t[0].error,retry:()=>t.forEach(e=>e.refetch())}}function Zt(e){return`loaded`in e?e.loaded:!e.isLoading}function Qt({data:e}){let{summary:t,departments:n}=e,i=re(),{options:a}=D(),o=(0,R.useMemo)(()=>De(),[]),s=(0,R.useMemo)(()=>je(),[]),c=(0,R.useMemo)(()=>I?he():{...he(),...Gt},[]),u=(0,R.useMemo)(()=>I?Ie():{...Ie(),...Gt},[]),f=P(o),p=F(Ee()),m=P(s,Wt),g=pe(c),_=pe(u),v=F(we()),y=[t,n,f,p,m,...I?[g]:[]],x=Xt(y),S=y.every(Zt),C=(0,R.useMemo)(()=>S?Ut({summary:t.row,dormancy:U(f.table),estate:p.row,departments:U(n.table),cowork:g.row,themes:U(m.table),orgPlural:i.plural}):[],[S,t.row,f.table,p.row,n.table,g.row,m.table,i.plural]),ee=Te(v.row),w=jt(r(_.row,`[Last Date]`)),T=jt(a?.lastDate);return(0,X.jsxs)(N,{id:d(`what-needs-attention`),title:`What needs attention`,description:`Decisions the data points to, the most people or hours affected first.`,children:[(0,X.jsx)(xe,{from:[p.notFilteredBy,m.notFilteredBy,I?g.notFilteredBy:void 0,v.notFilteredBy]}),(0,X.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,X.jsx)(`div`,{className:`min-w-0`,children:x?(0,X.jsx)(O,{message:x.message,onRetry:x.retry}):S?C.length===0?(0,X.jsx)(k,{title:`Nothing needs attention`,description:`No rule found anything to raise: idle seats, Cowork allowances, the gap between ${i.plural} and the least liked feedback theme are all within bounds.`}):(0,X.jsx)(`ol`,{"aria-label":`What needs attention`,className:`flex flex-col divide-y divide-border rounded-xl border border-border bg-card`,children:C.map(e=>(0,X.jsx)(qt,{item:e},e.rule))}):(0,X.jsx)(ie,{className:`h-[320px]`})}),(0,X.jsx)(`div`,{className:`xl:self-start`,children:(0,X.jsx)(b,{title:`Can we trust these numbers?`,notes:[{term:`Activity data`,text:T&&`Through ${T}`},{term:`Credit data`,text:I&&w?`Through ${w}`:void 0},{term:`License inventory`,text:Yt(h(p.row,`[License Inventory Usable]`))},{term:`People with ${l(i.noun)}`,text:ve(i)},{term:`Agent registry`,text:Jt(ee,h(v.row,`[Registry Agents]`),jt(r(v.row,`[Registry Updated]`)))}]})})]})]})}function $t({label:e,value:t}){return(0,X.jsxs)(`div`,{className:`flex items-baseline justify-between gap-200`,children:[(0,X.jsx)(`span`,{children:e}),(0,X.jsx)(`span`,{className:`font-numeric font-semibold whitespace-nowrap tabular-nums text-[length:var(--text-300)] text-foreground`,children:t})]})}var en=`Conservative to Optimistic`;function tn({range:e,onRetry:t}){switch(e.status){case`ready`:return(0,X.jsx)($t,{label:en,value:`${M(e.conservative,`whole`)} – ${M(e.optimistic,`whole`)}`});case`none`:return null;case`pending`:return(0,X.jsxs)(`div`,{className:`flex items-center justify-between gap-200`,children:[(0,X.jsx)(`span`,{children:en}),(0,X.jsxs)(`span`,{role:`status`,"data-query-loading":``,children:[(0,X.jsx)(`span`,{className:`sr-only`,children:`Loading`}),(0,X.jsx)(`span`,{"aria-hidden":`true`,className:`block h-200 w-[10ch] animate-pulse rounded-sm bg-muted`})]})]});case`error`:{let n=E(e.message);return(0,X.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-x-200`,children:[(0,X.jsx)(`span`,{children:en}),(0,X.jsxs)(`span`,{className:`flex items-baseline gap-200`,children:[(0,X.jsx)(`span`,{title:n?void 0:e.message,children:n?`Power BI is busy`:`Didn't load`}),(0,X.jsx)(`button`,{type:`button`,onClick:t,className:`font-semibold text-foreground underline underline-offset-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,children:`Try again`})]})]})}}}function Z({children:e}){return(0,X.jsx)(`div`,{className:`flex flex-col gap-100`,children:e})}function nn({title:e,className:t,children:n}){return(0,X.jsxs)(`div`,{className:`flex flex-col gap-300`,children:[(0,X.jsx)(`h3`,{className:v(oe,`font-semibold text-foreground`),children:e}),(0,X.jsx)(`div`,{className:t,children:n})]})}var Q=e=>t=>h(t,e),rn=e=>G(h(e,`Studio Credits`),h(e,`Cowork Credits`)),an=I?`grid gap-300 md:grid-cols-3`:`grid gap-300 md:grid-cols-2`;function on(e){return e?I?{scope:`to satisfaction or credits`,reason:`feedback isn't linked to people, and DataHub App records credits for the whole tenant.`}:{scope:`to satisfaction`,reason:`feedback isn't linked to people, so it covers everyone.`}:I?{scope:`to credits`,reason:`DataHub App records credits for the whole tenant.`}:void 0}function sn({data:e}){let{summary:t,hoursRange:n,months:i,credits:a,creditsInRange:o,range:s}=e,l=t.row,u=s.range?.pair,f=!c(T(),`productFeedback`),p=on(f),m=(0,R.useMemo)(()=>wt(U(i.table)),[i.table]),g=(0,R.useMemo)(()=>wt(U(a.table)),[a.table]),_=(0,R.useMemo)(()=>{let e=U(o.table),t=G(...e.map(e=>h(e,`Studio Credits`))),n=G(...e.map(e=>h(e,`Cowork Credits`)));return{studio:t,cowork:n,total:G(t,n)}},[o.table]),y=Tt(l),b=Mt(r(l,`[Habit Month]`)),x=u?`Arrows compare ${Mt(u.current)}, the last full month, with ${Mt(u.previous)}; totals are compared per day so month length doesn't skew them.`:`Arrows comparing one month with the one before appear when the date range covers two full months.`;return(0,X.jsxs)(N,{id:d(`the-bottom-line`),title:`The bottom line`,description:`What Copilot did, how widely people use it, and whether it is becoming how they work. ${x}`,children:[t.error===void 0?t.loaded?l?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)(nn,{title:`Is it doing real work?`,className:an,children:[(0,X.jsx)(j,{label:`Expert-equivalent hours · Typical effort`,value:h(l,`[Hours]`),emphasis:!0,delta:K(`volume`,u,m,Q(`Hours`)),trend:q(`volume`,s.range,m,Q(`Hours`)),detail:(0,X.jsxs)(Z,{children:[(0,X.jsx)(tn,{range:Et(t,n),onRetry:n.refetch}),y.minutesPerPersonWeek!==void 0&&(0,X.jsx)($t,{label:`Per person a week`,value:`${M(y.minutesPerPersonWeek,`whole`)} min`})]})}),(0,X.jsx)(j,{label:`Tasks delivered`,value:h(l,`[Tasks]`),delta:K(`volume`,u,m,Q(`Tasks`)),trend:q(`volume`,s.range,m,Q(`Tasks`)),detail:(0,X.jsxs)(Z,{children:[(0,X.jsx)(A,{label:`Per person a week`,value:y.tasksPerPersonWeek,format:`hours`}),(0,X.jsx)(A,{label:`Expert minutes per task`,value:y.minutesPerTask,format:`hours`})]})}),I&&(o.error===void 0?o.isLoading?(0,X.jsx)(ie,{}):(0,X.jsx)(j,{label:`Credits consumed · whole tenant`,value:_.total===void 0?void 0:_.total/1e6,format:`millions`,delta:K(`volume`,u,g,rn,`neutral`),trend:q(`volume`,s.range,g,rn),detail:(0,X.jsxs)(Z,{children:[(0,X.jsx)(A,{label:`Copilot Studio agents`,value:_.studio===void 0?void 0:_.studio/1e6,format:`millions`}),(0,X.jsx)(A,{label:`Cowork`,value:_.cowork===void 0?void 0:_.cowork/1e6,format:`millions`})]})}):(0,X.jsx)(O,{message:o.error,onRetry:o.refetch}))]}),(0,X.jsxs)(nn,{title:`Is it becoming how people work?`,className:v(`grid gap-300`,f?`md:grid-cols-3`:`md:grid-cols-2`),children:[(0,X.jsx)(j,{label:`Licensed seats in use`,value:h(l,`[Seats In Use Pct]`),format:`percent`,delta:K(`rate`,u,m,Q(`Seats In Use Pct`)),trend:q(`rate`,s.range,m,Q(`Seats In Use Pct`)),detail:(0,X.jsxs)(Z,{children:[(0,X.jsx)(A,{label:`Licensed seats`,value:h(l,`[Licensed Seats]`)}),(0,X.jsx)(A,{label:`Seats in use`,value:h(l,`[Seats In Use]`)})]})}),(0,X.jsx)(j,{label:b?`Habit rate · ${b}`:`Habit rate`,value:y.habitRate,format:`percent`,delta:K(`rate`,u,m,Q(`Habit Pct`)),trend:q(`rate`,s.range,m,Q(`Habit Pct`)),detail:(0,X.jsxs)(Z,{children:[(0,X.jsx)(A,{label:`Habitual`,value:h(l,`[Habitual Pct]`),format:`percent`}),(0,X.jsx)(A,{label:`Power`,value:h(l,`[Power Pct]`),format:`percent`})]})}),f&&(0,X.jsx)(j,{label:`Satisfaction · thumbs up`,value:h(l,`[Satisfaction]`),format:`percent`,delta:K(`rate`,u,m,Q(`Satisfaction`)),trend:q(`rate`,s.range,m,Q(`Satisfaction`)),detail:(0,X.jsx)(Z,{children:(0,X.jsx)(A,{label:`Ratings`,value:h(l,`[Feedback]`)})})})]})]}):(0,X.jsx)(k,{title:`No Copilot activity`,description:`The semantic model returned nothing for the current selection.`}):(0,X.jsx)(`div`,{className:an,children:Array.from({length:I?3:2},(e,t)=>(0,X.jsx)(ie,{},t))}):(0,X.jsx)(O,{message:t.error,onRetry:t.refetch}),p&&(0,X.jsx)(Oe,{ignored:[`organizations`],scope:p.scope,reason:p.reason})]})}function cn(e,t,n){return r=>{let i=e.map(e=>r.columns.findIndex(t=>t.name===e));if(i.every(e=>e<0))return;let a=r.rows.map(e=>{let t=i.map(t=>t<0?void 0:e[t]).filter(e=>typeof e==`number`&&Number.isFinite(e));return[...e,t.length?t.reduce((e,t)=>e+t,0):null]});return n({...r,columns:[...r.columns,{name:t,displayName:t}],rows:a})}}var ln=ye({date:`Month Start`,value:`Hours`,of:`expert-equivalent hours`,period:`month`,format:`hours`}),un=cn([`Studio Credits`,`Cowork Credits`],`Credits`,ye({date:`Month Start`,value:`Credits`,of:`credits`,period:`month`})),dn=ke({label:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,value:`Hours`,of:`expert-equivalent hours`,format:`hours`}),fn=340,pn=`Six months to the end of the date range; months before it are faded`;function mn({data:e}){let{months:t,monthsSource:n,credits:r,creditsSource:i,summary:a}=e,o=h(a.row,`[Skills Available]`);return(0,X.jsx)(N,{id:d(`is-it-growing`),title:`Is it growing?`,description:I?`Expert-equivalent hours and credits consumed each month, on one timeline. Each colour is the same source in both charts.`:`Expert-equivalent hours each month, by where the work was done.`,actions:(0,X.jsx)(L,{destination:`value`,stage:`task-breakdown`,children:`Open Value`}),children:(0,X.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,X.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-300`,children:[(0,X.jsx)(x,{result:t,spec:n.vegaLiteSpec,height:fn,title:`Work delivered by month`,headline:ln,subtitle:`Expert-equivalent hours. ${pn}`,emptyTitle:`No work in these months`,emptyDescription:`There's no Copilot activity in the six months to the end of the date range.`}),I&&(0,X.jsx)(xe,{from:[r.notFilteredBy]}),I&&(0,X.jsx)(x,{result:r,spec:i.vegaLiteSpec,height:fn,title:`Credits consumed by month`,headline:un,subtitle:`Whole tenant. ${pn}`,emptyTitle:`No credits in these months`,emptyDescription:`DataHub App has no Copilot Studio or Cowork credits in the six months to the end of the date range.`})]}),(0,X.jsx)(`div`,{className:`xl:self-start`,children:(0,X.jsx)(b,{title:`How this is worked out`,notes:[{term:`Expert-equivalent hours`,text:`Each task counts the minutes an expert typically takes to do it without Copilot, from the Signal → Impact table. Typical effort; Conservative and Optimistic give the range.`},{term:`Tasks`,text:o===void 0?`Copilot interactions, each sorted into a kind of work.`:`Copilot interactions, sorted into ${M(o,`whole`)} kinds of work.`},{term:`Credits`,text:I?`Copilot Studio and Cowork credits from DataHub App, for the whole tenant.`:void 0}],children:(0,X.jsx)(Se,{destination:`value`,stage:`cost-vs-value`,children:`Need it in money? Open Cost vs value`})})})]})})}var hn=`Hours Per Seat Month`,gn=360;function _n(e,t,n,r){return{id:t,header:n,width:r,numericStyling:!0,cellRenderer:ue({domain:de(e,t),format:fe(e,t)})}}function vn(e,t){return[{id:rt,header:e,minWidth:180},{id:`Licensed Seats`,header:`Licensed seats`,width:132,numericStyling:!0},_n(t,`Seats In Use Pct`,`Seats in use`,124),_n(t,`Habit Pct`,`Habit rate`,116),{id:`Hours`,header:`Expert hours`,width:128,numericStyling:!0},_n(t,hn,`Hours per seat`,136)]}function yn(e,t,n){return`${M(e,`whole`)} ${e===1?t:n}`}function bn({data:e}){let{departments:t,summary:n}=e,{theme:r}=S(),i=re(),a=i.plural.charAt(0).toUpperCase()+i.plural.slice(1),o=(0,R.useMemo)(()=>St(),[]),s=P(o),c=(0,R.useMemo)(()=>vn(i.label,t.table),[i.label,t.table]),l=(0,R.useMemo)(()=>ot(i.label),[i.label]),u=t.table?.rows.length,f=n.row,p=ve(i),m=Tt(f),g=h(f,`[Agent Hours]`),_=h(f,`[Agents In Use]`),v=h(f,`[Agent Users]`);return(0,X.jsxs)(N,{id:d(`where-it-is-landing`),title:`Where it is landing`,description:`Which ${i.plural} get the most from their seats, and what kind of work Copilot does for people.`,actions:(0,X.jsx)(L,{destination:`work-patterns`,children:`Open Work patterns`}),children:[u!==void 0&&u>=3&&(0,X.jsx)(x,{result:t,spec:l,height:gn,title:`${a} by reach and depth`,subtitle:`One circle per ${i.noun}, sized by seats. Right: more seats in use. Up: more hours per seat. Dashes: the median.`,emptyTitle:`No ${i.plural} to compare`,emptyDescription:`Nobody in the current selection has a license or a task with ${i.noun} recorded.`}),(0,X.jsx)(y,{result:t,height:ce(u??6),emptyTitle:`No ${i.plural} to compare`,emptyDescription:_e(`Nobody in the current selection has a license or a task with ${i.noun} recorded.`,i),children:e=>(0,X.jsx)(C,{columns:c,data:e,defaultSort:[{columnId:hn,direction:`desc`}],theme:r,header:{title:`${a} by expert hours per seat`,subtitle:`${yn(e.rows.length,i.noun,i.plural)}, most expert-equivalent hours per licensed seat a month first. Shading compares the ${i.plural} with each other.${p?` ${p}`:``}`}},i.column)}),(0,X.jsxs)(`div`,{className:`grid grid-cols-1 gap-500 xl:grid-cols-[minmax(0,1fr)_320px]`,children:[(0,X.jsx)(`div`,{className:`min-w-0`,children:(0,X.jsx)(x,{result:s,spec:o.vegaLiteSpec,height:le(s.table?.rows.length??6),title:`What the work is`,headline:dn,subtitle:`The 6 kinds of work with the most expert-equivalent hours`,emptyTitle:`No kinds of work to show`,emptyDescription:`No task in the current selection has a kind of work other than General Chat or General Assistance.`})}),(0,X.jsx)(`div`,{className:`xl:self-start`,children:(0,X.jsx)(b,{title:`Agents`,notes:[{term:`Agents in use`,text:_===void 0?void 0:`${yn(_,`agent`,`agents`)}, used by ${yn(v,`person`,`people`)}`},{term:`Agent work`,text:g===void 0?void 0:`${M(g,`whole`)} expert-equivalent hours${m.agentShare===void 0?``:`, ${M(Math.round(m.agentShare*100)/100,`percent`)} of the total`}`}],children:(0,X.jsx)(Se,{destination:`leaderboards`,stage:`leaderboard`,children:`Open Leaderboards`})})})]})]})}function xn(){let{filters:e,options:t,optionsError:n}=D(),r=f(e.dateRange,t),i=r?.from,a=r?.to,o=t?.firstDate,s=t?.lastDate;return{range:(0,R.useMemo)(()=>Ct(i,a,o,s),[i,a,o,s]),settled:t!==void 0||n!==void 0}}var Sn=[`--vl-blue`,`--vl-amber`,`--vl-lavender`],Cn=[`--vl-amber`,`--vl-lavender`],wn=[`dateRange`],$={connection:``,query:``},Tn=ht().query;function En(){let e=xn(),{window:t,start:n,end:r}=e.range??{},{dateRange:a}=D().filters,o=a!==void 0&&!_(a),{show:s}=te(),c=s(`where-it-is-landing`)||s(`what-needs-attention`),l=re(c),u=se(Sn),d=se(Cn),f=s(`the-bottom-line`)||s(`is-it-growing`),p=t&&f,m=(0,R.useMemo)(()=>t?{months:t.months.map(Je),rangeMonth:t.rangeMonth}:void 0,[t]),h=(0,R.useMemo)(()=>pt(m&&{...m,colors:u}),[m,u]),v=(0,R.useMemo)(()=>Qe(m&&{...m,colors:d}),[m,d]),y=F({...vt(),lead:!0,speculate:!0}),b=F(s(`the-bottom-line`)?{...lt(),lead:!0,speculate:!0}:{...lt(),...$}),x=P(f&&!o?{...h,query:Tn,lead:!0,speculate:!0}:p?{...h,lead:!0,speculate:!0}:{...h,...$},o&&p?[g(`'Calendar'[Date]`,t.from,t.to)]:[],wn),S=t?x:{...x,table:void 0,error:void 0,isLoading:!0},C=I&&p&&n&&r,ee=(0,R.useMemo)(()=>C?et({trend:t,range:{from:n,to:r}}).query:``,[C,t,n,r]),{trend:w,range:T}=me(C?{...v,query:ee}:{...v,...$},$e,[],wn),E=(0,R.useMemo)(()=>i(at(),l),[l]);return{range:e,summary:y,hoursRange:b,months:S,monthsSource:h,credits:w,creditsSource:v,creditsInRange:T,departments:P(c?E:{...E,...$})}}function Dn(){let e=En(),{optionsError:t,retryOptions:n}=D(),{show:r}=te();return t?(0,X.jsx)(O,{message:E(t.message)?t.message:`The dates with Copilot activity couldn't be read: ${t.message}`,onRetry:n}):e.range.settled&&!e.range.range?(0,X.jsx)(k,{title:`No Copilot activity in this date range`,description:`Choose a date range that overlaps the days with Copilot activity. The summary covers only those days.`}):(0,X.jsxs)(`div`,{className:`flex flex-col gap-800`,children:[r(`the-bottom-line`)&&(0,X.jsx)(sn,{data:e}),r(`the-bottom-line`)&&(0,X.jsx)(be,{page:`executive`}),r(`is-it-growing`)&&(0,X.jsx)(mn,{data:e}),r(`where-it-is-landing`)&&(0,X.jsx)(bn,{data:e}),r(`what-needs-attention`)&&(0,X.jsx)(Qt,{data:e})]})}function On(){return(0,X.jsx)(Ce,{readModel:I,children:(0,X.jsx)(Dn,{})})}export{On as ExecutiveScreen};