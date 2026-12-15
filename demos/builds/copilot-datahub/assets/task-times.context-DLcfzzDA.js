import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t}from"./createLucideIcon-BXuy7Wl9.js";import{A as n,B as r,Ct as i,Et as a,gt as o,j as s,k as c,kt as l}from"./utils-BNrCx5p8.js";import{a as u}from"./filter-profiles-CDTsgEcB.js";var d=e(t(),1),f=0,p=new Set;function m(){for(let e of p)e()}function ee(e){return p.add(e),()=>p.delete(e)}function h(){f++,m();let e=!1;return()=>{e||(e=!0,f--,m())}}function te(){return f>0}function ne(){return(0,d.useSyncExternalStore)(ee,()=>f>0,()=>!1)}var re=`// The model's own rates and Capacity Pack balance, before anything typed in\r
// the app. Never priced with the app's terms.\r
EVALUATE\r
ROW(\r
    "Credit Rate", [Cowork PAYG Rate Value],\r
    "Prepaid Credit Rate", [Cowork Prepaid Rate Value],\r
    "Prepaid Credit Balance", [Cowork Capacity Pack Balance Value]\r
)\r
`,g=[{table:`Credit Consumption (Agent)`,name:`Billable Credit Cost (Agent)`,expression:String.raw`
        [Total Billed Credits] * [Studio PAYG Rate Value]
    `},{table:`Credit Consumption (User)`,name:`Billable Credit Cost (User)`,expression:String.raw`
        [Total Billable Credits Used] * [Studio PAYG Rate Value]
    `},{table:`CoworkBilling`,name:`Billing Basis`,expression:String.raw`
        VAR Bal  = [Cowork Prepaid Balance]
        VAR Used = [Cowork Total Credits Used]
        RETURN
        SWITCH(
        TRUE(),
        Bal = 0,      "Pay-as-you-go",
        Bal >= Used,  "Capacity Packs",
        "Capacity Packs, then pay-as-you-go"
        )
    `},{table:`CoworkBilling`,name:`Blended Rate $`,expression:String.raw`
        DIVIDE( [Cowork Total Cost], [Cowork Total Credits Used] )
    `},{table:`CoworkBilling`,name:`Cowork PAYG Cost`,expression:String.raw`
        [Cowork PAYG Credits] * [Cowork PAYG Rate]
    `},{table:`CoworkBilling`,name:`Cowork PAYG Credits`,expression:String.raw`
        // Same coercion as Cowork Prepaid Used: BLANK - 0 is 0, and MAX
        // then returns a real zero rather than passing the blank through.
        VAR Used = [Cowork Total Credits Used]
        RETURN
        	IF( NOT ISBLANK( Used ),
        		MAX( 0, Used - [Cowork Prepaid Balance] ) )
    `},{table:`CoworkBilling`,name:`Cowork PAYG Rate`,expression:String.raw`
        [Cowork PAYG Rate Value]
    `},{table:`CoworkBilling`,name:`Cowork Prepaid Balance`,expression:String.raw`
        [Cowork Capacity Pack Balance Value]
    `},{table:`CoworkBilling`,name:`Cowork Prepaid Cost`,expression:String.raw`
        [Cowork Prepaid Used] * [Cowork Prepaid Rate Value]
    `},{table:`CoworkBilling`,name:`Cowork Prepaid Rate`,expression:String.raw`
        [Cowork Prepaid Rate Value]
    `},{table:`CoworkBilling`,name:`Cowork Prepaid Used`,expression:String.raw`
        // MIN coerces BLANK to a number, so a group with no Cowork users
        // reported 0 prepaid credits and kept its row on the Cost page at
        // $0 - while the Consumption page correctly dropped it.
        // Credits Used already separates "no users" (BLANK) from "users
        // who spent nothing" (0), so defer to it.
        VAR Used = [Cowork Total Credits Used]
        RETURN
        	IF( NOT ISBLANK( Used ), MIN( Used, [Cowork Prepaid Balance] ) )
    `},{table:`CoworkBilling`,name:`Cowork Total Cost`,expression:String.raw`
        [Cowork Prepaid Cost] + [Cowork PAYG Cost]
    `},{table:`CreditsWeekly`,name:`Cowork Weekly PAYG Cost`,expression:String.raw`
        VAR Wks      = [Cowork Period Weeks]
        VAR Bal      = [Cowork Prepaid Balance]
        VAR PaygRate = [Cowork PAYG Rate Value]
        RETURN
        SUMX(
            FILTER( VALUES( 'CreditsWeekly'[Weeks Ago] ), 'CreditsWeekly'[Weeks Ago] < Wks ),
            VAR ThisAgo  = 'CreditsWeekly'[Weeks Ago]
            VAR ThisWeek = CALCULATE( SUM( 'CreditsWeekly'[CreditsUsed] ) )
            VAR PriorUsed =
                CALCULATE(
                    SUM( 'CreditsWeekly'[CreditsUsed] ),
                    FILTER(
                        ALL( 'CreditsWeekly'[Weeks Ago] ),
                        'CreditsWeekly'[Weeks Ago] > ThisAgo
                            && 'CreditsWeekly'[Weeks Ago] < Wks
                    ),
                    REMOVEFILTERS( 'CreditsWeekly'[Week Label] ),
                    REMOVEFILTERS( 'CreditsWeekly'[Week Index] ),
                    REMOVEFILTERS( 'CreditsWeekly'[MetricDate] ),
                    REMOVEFILTERS( 'Date' )
                )
            VAR PrepaidLeft = MAX( 0, Bal - PriorUsed )
            VAR PrepaidThis = MIN( ThisWeek, PrepaidLeft )
            VAR PaygThis    = ThisWeek - PrepaidThis
            RETURN PaygThis * PaygRate
        )
    `},{table:`CreditsWeekly`,name:`Cowork Weekly Prepaid Cost`,expression:String.raw`
        VAR Wks         = [Cowork Period Weeks]
        VAR Bal         = [Cowork Prepaid Balance]
        VAR PrepaidRate = [Cowork Prepaid Rate Value]
        RETURN
        SUMX(
            FILTER( VALUES( 'CreditsWeekly'[Weeks Ago] ), 'CreditsWeekly'[Weeks Ago] < Wks ),
            VAR ThisAgo  = 'CreditsWeekly'[Weeks Ago]
            VAR ThisWeek = CALCULATE( SUM( 'CreditsWeekly'[CreditsUsed] ) )
            // credits consumed in older weeks inside the period, which have already
            // eaten into the pack before this week starts. The REMOVEFILTERS matter:
            // on a chart the axis filters Week Label, not Weeks Ago.
            VAR PriorUsed =
                CALCULATE(
                    SUM( 'CreditsWeekly'[CreditsUsed] ),
                    FILTER(
                        ALL( 'CreditsWeekly'[Weeks Ago] ),
                        'CreditsWeekly'[Weeks Ago] > ThisAgo
                            && 'CreditsWeekly'[Weeks Ago] < Wks
                    ),
                    REMOVEFILTERS( 'CreditsWeekly'[Week Label] ),
                    REMOVEFILTERS( 'CreditsWeekly'[Week Index] ),
                    REMOVEFILTERS( 'CreditsWeekly'[MetricDate] ),
                    REMOVEFILTERS( 'Date' )
                )
            VAR PrepaidLeft = MAX( 0, Bal - PriorUsed )
            VAR PrepaidThis = MIN( ThisWeek, PrepaidLeft )
            RETURN PrepaidThis * PrepaidRate
        )
    `},{table:`Settings`,name:`Rates In Use`,expression:String.raw`
        "Cowork " & FORMAT( [Cowork PAYG Rate Value], "$0.0000" )
            & "   Studio " & FORMAT( [Studio PAYG Rate Value], "$0.0000" )
            & "   Prepaid pack " & FORMAT( [Cowork Capacity Pack Balance Value], "#,0" ) & " credits"
    `},{table:`Settings`,name:`Reporting Cowork Cost`,expression:String.raw`
        VAR Lo = [Reporting Start]
        VAR Hi = [Reporting End]
        RETURN CALCULATE(SUM('CreditsWeekly'[CreditsUsed]) * [Cowork PAYG Rate Value], REMOVEFILTERS('Date'),
            KEEPFILTERS(FILTER(ALL('CreditsWeekly'[MetricDate]),
                'CreditsWeekly'[MetricDate] >= Lo && 'CreditsWeekly'[MetricDate] <= Hi)))
    `},{table:`Settings`,name:`Reporting Product Cost`,expression:String.raw`
        SWITCH(SELECTEDVALUE('Reporting Product'[Product]), "Cowork / Work IQ", [Reporting Cowork Cost],
        "Copilot Studio", [Reporting Studio Cost],
        "GitHub Copilot", [Reporting GitHub Cost],
        "Azure AI Foundry", [Reporting Foundry Cost])
    `},{table:`Settings`,name:`Reporting Studio Cost`,expression:String.raw`
        VAR Lo = [Reporting Start]
        VAR Hi = [Reporting End]
        RETURN CALCULATE(SUM('Credit Consumption (Tenant)'[Prepaid_Consumed_Quantity]) * [Studio Prepaid Rate Value] + SUM('Credit Consumption (Tenant)'[Pay_as_you_go_Consumed_Quantity]) * [Studio PAYG Rate Value], REMOVEFILTERS('Date'),
            KEEPFILTERS(FILTER(ALL('Credit Consumption (Tenant)'[Usage_Date]),
                'Credit Consumption (Tenant)'[Usage_Date] >= Lo && 'Credit Consumption (Tenant)'[Usage_Date] <= Hi)))
    `},{table:`Settings`,name:`Studio Effective Rate`,expression:String.raw`
        DIVIDE(
            [Studio Prepaid Consumed] * [Studio Prepaid Rate Value] + [Studio PAYG Consumed] * [Studio PAYG Rate Value],
            [Studio Prepaid Consumed] + [Studio PAYG Consumed]
        )
    `},{table:`Credit Consumption (Tenant)`,name:`Studio PAYG Cost`,expression:String.raw`
        [Studio PAYG Consumed] * [Studio PAYG Rate Value]
    `},{table:`Credit Consumption (Tenant)`,name:`Studio Prepaid Cost`,expression:String.raw`
        [Studio Prepaid Consumed] * [Studio Prepaid Rate Value]
    `},{table:`Credit Consumption (Tenant)`,name:`Total Billable Cost`,expression:String.raw`
        ( [Studio Prepaid Consumed] * [Studio Prepaid Rate Value] ) + ( [Studio PAYG Consumed] * [Studio PAYG Rate Value] )
    `}],ie=1e3,ae=[`creditRate`,`prepaidCreditRate`,`prepaidCreditBalance`,`licensePrice`,`exchangeRate`,`budgetCowork`,`budgetStudio`,`budgetAzure`];function _(e){return e===`budgetCowork`||e===`budgetStudio`||e===`budgetAzure`}var v=[{name:`Cowork PAYG Rate Value`,term:`creditRate`},{name:`Studio PAYG Rate Value`,term:`creditRate`},{name:`Cowork Prepaid Rate Value`,term:`prepaidCreditRate`},{name:`Studio Prepaid Rate Value`,term:`prepaidCreditRate`},{name:`Cowork Capacity Pack Balance Value`,term:`prepaidCreditBalance`}],y=`Settings`,b=.001,x=.05,S=/\[([^\]]+)\]/g,C=/\bMEASURE\s+(?:'(?:[^']|'')*'|[A-Za-z_][\w ]*)?\s*\[([^\]]+)\]/gi;function w(e){return new Set(Array.from(e.matchAll(S),e=>e[1]))}var T=new Set(v.map(e=>e.name)),E=(()=>{let e=new Map;for(let t of g){let n=[...w(t.expression)].filter(e=>e!==t.name&&(T.has(e)||g.some(t=>t.name===e)));e.set(t.name,{...t,refs:n,inputs:new Set})}let t=(n,r)=>{if(T.has(n))return new Set([n]);let i=e.get(n);if(!i||r.has(n))return new Set;if(i.inputs.size>0)return i.inputs;r.add(n);for(let e of i.refs)for(let n of t(e,r))i.inputs.add(n);return i.inputs};for(let n of e.keys())t(n,new Set);return e})();function D(e){return`'${e.replace(/'/g,`''`)}'`}function O(e){if(!Number.isFinite(e))throw RangeError(`Not a finite number: ${e}`);return Number.isInteger(e)?BigInt(e).toString():e.toFixed(6).replace(/0+$/,``).replace(/\.$/,``)}function k(e){return typeof e==`number`&&Number.isFinite(e)}function oe(e){return v.some(t=>k(e?.[t.term]))}function se(e){return[...w(e)].some(e=>T.has(e)||E.has(e))}function ce(e,t){let n=new Set(v.filter(e=>k(t?.[e.term])).map(e=>e.name));if(n.size===0)return e;let r=new Set(Array.from(e.matchAll(C),e=>e[1])),i=new Set,o=!1,s=e=>{if(n.has(e)&&(o=!0),r.has(e)||i.has(e))return;let t=E.get(e);t&&[...t.inputs].some(e=>n.has(e))&&(i.add(e),t.refs.forEach(s))};if(w(e).forEach(s),i.size===0&&!o)return e;let c=[];for(let e of v){let n=t?.[e.term];k(n)&&!r.has(e.name)&&c.push(`MEASURE ${D(y)}[${e.name}] = ${O(n)}`)}for(let e of g)i.has(e.name)&&c.push(`MEASURE ${D(e.table)}[${e.name}] =\n${e.expression.replace(/^\n|\s+$/g,``)}`);return a(e,c)}function le(e,t){if(t!==void 0){if(!Number.isFinite(t))return`Enter a number.`;if(_(e))return t<=0?`Enter a budget above zero, or leave it empty.`:t>1e11?`Enter a smaller budget.`:void 0;if(e===`licensePrice`)return t<0||t>1e3?`Enter a price between $0 and $${ie}.`:void 0;if(e===`exchangeRate`)return t<=0?`Enter a rate above zero.`:t>1e5?`Enter a smaller rate.`:void 0;if(e===`prepaidCreditBalance`)return t<0?`Enter zero or more credits.`:Number.isInteger(t)?t>0x38d7ea4c68000?`Enter a smaller balance.`:void 0:`Enter whole credits.`;if(t<.001||t>.05)return`Enter a rate between $${b} and $${x} per credit.`}}function A(e){let t=e.trim().replace(/^[$£€¥]/,``).replace(/,/g,``).trim();if(t!==``)return/^\d*\.?\d+$|^\d+\.$/.test(t)?Number(t):NaN}var j={"[Credit Rate]":{name:`Credit Rate`,displayName:`Pay-as-you-go rate`,format:`0.0000`},"[Prepaid Credit Rate]":{name:`Prepaid Credit Rate`,displayName:`Prepaid rate`,format:`0.0000`},"[Prepaid Credit Balance]":{name:`Prepaid Credit Balance`,displayName:`Capacity Pack balance`,format:`#,0`}};function M(){return{connection:`cc`,filters:u,query:re,columnMetadata:j}}var N=String.raw`
CALCULATE(
    CALCULATE(
        [Human Equivalent Hours (Behaviour Basis)],
        KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] <> "Cowork")
    ) + [Cowork Hours (Task Category Basis)],
    KEEPFILTERS(ISBLANK('Chat + Agent Interactions (Audit Logs)'[Use Case Hours]))
) + [Use Case Hours (Taxonomy Basis)]
`,P=[{table:`Chat + Agent Interactions (Audit Logs)`,name:`Human Equivalent Hours (Behaviour Basis)`,expression:String.raw`
    VAR _scn = [Effort Scenario Selected]
    RETURN
    SUMX(
        VALUES('Behavior Value Map'[Behavior]),
        VAR _cat   = CALCULATE(MAX('Human Time Estimates'[Category]))
        VAR _grain = CALCULATE(MAX('Human Time Estimates'[Effort Grain]))
        VAR _min =
            SWITCH(
                _scn,
                "Conservative", CALCULATE(MAX('Human Time Estimates'[Min Low])),
                "Optimistic", CALCULATE(MAX('Human Time Estimates'[Min High])),
                CALCULATE(MAX('Human Time Estimates'[Min Typical]))
            )
        VAR _mult =
            SWITCH(
                _cat,
                "Email", [Adj Comms],
                "Collaboration & Workflows", [Adj Comms],
                "Meetings", [Adj Meetings],
                "Document Creation", [Adj Content],
                "Document Summarisation", [Adj Content],
                "Presentations", [Adj Content],
                "Creative & Design", [Adj Content],
                "Coding & Technical", [Adj Content],
                "Search & Research", [Adj Search],
                "Data & Analysis", [Adj Search],
                "Specialist Support", [Adj Agents],
                "General Chat & Q&A", [Adj Agents],
                1
            )
        VAR _b = 'Behavior Value Map'[Behavior]
        VAR _msgs =
            CALCULATE(
                DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Message_Id]),
                'Chat + Agent Interactions (Audit Logs)'[Message_isPrompt] = "TRUE"
            )
        VAR _rows =
            CALCULATE(
                COUNTROWS('Chat + Agent Interactions (Audit Logs)'),
                'Chat + Agent Interactions (Audit Logs)'[Message_isPrompt] = "TRUE"
            )
        // this behaviour's mean resources per prompt, measured across the whole
        // window so a filtered view is weighted against the org norm, not itself
        VAR _meanRes =
            CALCULATE(
                DIVIDE(
                    COUNTROWS('Chat + Agent Interactions (Audit Logs)'),
                    DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Message_Id])
                ),
                REMOVEFILTERS(),
                'Behavior Value Map'[Behavior] = _b,
                'Chat + Agent Interactions (Audit Logs)'[Message_isPrompt] = "TRUE"
            )
        VAR _units =
            IF(
                _grain = "Per Resource" && _meanRes > 0,
                DIVIDE(_rows, _meanRes),
                _msgs
            )
        RETURN
            DIVIDE(_min * _mult * _units, 60, 0)
    )
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Expert Equivalent Hours`,expression:String.raw`
CALCULATE(
    [Human Equivalent Hours (Behaviour Basis)],
    KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] <> "Cowork")
) + [Cowork Hours (Task Category Basis)]
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`AI Assisted Value`,expression:String.raw`
    IF(
        ISBLANK(SELECTEDVALUE('Hourly Value'[Hourly Value])),
        BLANK(),
        [Expert Equivalent Hours]
        * [Hourly Value Value]
        * [Penalty Factor Value]
    )
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`AI Assisted Value Per Week`,expression:String.raw`
IF(
    ISBLANK([AI Assisted Value]),
    BLANK(),
    DIVIDE(
        [AI Assisted Value],
        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[WeekStart]),
        0
    )
)
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Expert Equivalent Hours Per Week`,expression:String.raw`
DIVIDE([Expert Equivalent Hours], CALCULATE(DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[WeekStart]), ALLEXCEPT('Chat + Agent Interactions (Audit Logs)', 'Chat + Agent Interactions (Audit Logs)'[WeekStart]), VALUES('Calendar'[Date])), 0)
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Cowork Expert Equivalent Hours Per Week`,expression:String.raw`
CALCULATE([Expert Equivalent Hours Per Week], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is_Cowork] = TRUE()))
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Top Value Outcome`,expression:String.raw`
VAR _hasNonCowork =
    NOT ISEMPTY(
        CALCULATETABLE(
            'Chat + Agent Interactions (Audit Logs)',
            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] <> "Cowork")
        )
    )
RETURN
    IF(
        _hasNonCowork,
        MAXX(
            TOPN(1,
                ADDCOLUMNS(
                    VALUES('Chat + Agent Interactions (Audit Logs)'[Value_Outcome]),
                    "@Hrs", [Expert Equivalent Hours]
                ),
                [@Hrs], DESC
            ),
            'Chat + Agent Interactions (Audit Logs)'[Value_Outcome]
        ),
        MAXX(
            TOPN(1,
                ADDCOLUMNS(
                    FILTER(
                        VALUES('Chat + Agent Interactions (Audit Logs)'[Cowork Task Category]),
                        NOT ISBLANK('Chat + Agent Interactions (Audit Logs)'[Cowork Task Category])
                    ),
                    "@Hrs", [Expert Equivalent Hours]
                ),
                [@Hrs], DESC
            ),
            'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category]
        )
    )
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Cowork Top Value Outcome`,expression:String.raw`
CALCULATE([Top Value Outcome], KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Is_Cowork] = TRUE()))
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Efficiency - Hours Per User Per Week`,expression:String.raw`
AVERAGEX(
    CALCULATETABLE(VALUES('Chat + Agent Interactions (Audit Logs)'[WeekStart]), ALLEXCEPT('Chat + Agent Interactions (Audit Logs)', 'Chat + Agent Interactions (Audit Logs)'[WeekStart]), VALUES('Calendar'[Date])),
    DIVIDE([Expert Equivalent Hours], DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]), 0)
)
`},{table:`Headlines`,name:`Executive Headline`,expression:String.raw`
VAR Tsk        = [AI Tasks]
VAR HpW        = [Expert Equivalent Hours Per Week]
VAR WrkPerWeek = [Work Created - Per Week]
VAR Roles      = [New Expertise - Roles]
VAR LF         = UNICHAR(10)
VAR Insight    =
    SWITCH(
        TRUE(),
        HpW = 0,         "No measurable AI productivity in this view",
        HpW >= 5000,     "AI is delivering material weekly productivity across the org",
        HpW >= 1000,     "AI is delivering steady weekly productivity",
        "AI productivity is at an early, exploratory stage"
    )
VAR RawMetrics =
    FORMAT(Tsk, "#,##0") & " AI tasks  ·  " &
    FORMAT(HpW, "#,##0") & " expert equivalent hours per week  ·  " &
    FORMAT(WrkPerWeek, "#,##0") & " work items created  ·  " &
    FORMAT(Roles, "#,##0") & " specialist roles unlocked"
VAR Metrics =
    SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(
        RawMetrics,
        "0", UNICHAR(120812)),
        "1", UNICHAR(120813)),
        "2", UNICHAR(120814)),
        "3", UNICHAR(120815)),
        "4", UNICHAR(120816)),
        "5", UNICHAR(120817)),
        "6", UNICHAR(120818)),
        "7", UNICHAR(120819)),
        "8", UNICHAR(120820)),
        "9", UNICHAR(120821))
RETURN Insight & LF & Metrics
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Expert Equivalent Hours Per Active User`,expression:String.raw`
    DIVIDE(
        [Expert Equivalent Hours],
        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),
        0
    )
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Expert Equivalent Hours Per User`,expression:String.raw`
    DIVIDE(
        [Expert Equivalent Hours],
        DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[Audit_UserId]),
        0
    )
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Heatmap Headline`,expression:String.raw`
VAR _Order = SELECTEDVALUE('Heatmap Toggle'[Heatmap Toggle Order], 0)
VAR _Metric = SWITCH(_Order, 0, "Active Users", 1, "Active Days / User",
    3, "Modeled Hours / User", 4, "Sessions / User")
VAR _Ranked = ADDCOLUMNS(VALUES('Chat + Agent Org Data'[Organization]),
    "@Value", SWITCH(_Order, 0, [All Active Users], 1, [Average Active Days Per User (Chat + Agents)],
        3, [Expert Equivalent Hours Per Active User], 4, [Observed Sessions per User]))
VAR _Active = FILTER(_Ranked, [@Value] > 0)
VAR _Lead = TOPN(1, _Active, [@Value], DESC, 'Chat + Agent Org Data'[Organization], ASC)
VAR _Fmt = IF(_Order = 0, "#,##0", "#,##0.0")
RETURN IF(COUNTROWS(_Active) = 0, "No activity in the current selection.",
    _Metric & ": " & MAXX(_Lead, 'Chat + Agent Org Data'[Organization])
        & " leads at " & FORMAT(MAXX(_Lead, [@Value]), _Fmt)
        & " across " & FORMAT(COUNTROWS(_Active),"#,##0") & " active teams.")
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Net ROI`,expression:String.raw`
[AI Assisted Value] - [Copilot License Investment]
`},{table:`Chat + Agent Interactions (Audit Logs)`,name:`Projected Annualised Value`,expression:String.raw`
VAR WeeksInView = DISTINCTCOUNT('Chat + Agent Interactions (Audit Logs)'[WeekStart])
VAR AnnualFactor = DIVIDE(52, MAX(WeeksInView, 1), 0)
RETURN [AI Assisted Value] * AnnualFactor
`}],F=`EVALUATE\r
SELECTCOLUMNS(\r
    'Human Time Estimates',\r
    "Task", 'Human Time Estimates'[Behavior],\r
    "Category", 'Human Time Estimates'[Category],\r
    "Grain", 'Human Time Estimates'[Effort Grain],\r
    "Low", 'Human Time Estimates'[Min Low],\r
    "Typical", 'Human Time Estimates'[Min Typical],\r
    "High", 'Human Time Estimates'[Min High],\r
    "Source", 'Human Time Estimates'[Primary Source],\r
    "Source URL", 'Human Time Estimates'[Source URL],\r
    "Confidence", 'Human Time Estimates'[Confidence]\r
)\r
ORDER BY [Category], [Task]\r
`,I=[`low`,`typical`,`high`],L=`Chat + Agent Interactions (Audit Logs)`,R=P[0],z=/(VAR _min =)([\s\S]*?)(?=\n[ \t]*VAR _mult\b)/,B=/\[([^\]]+)\]/g,V=/\bMEASURE\s+(?:'(?:[^']|'')*'|[A-Za-z_][\w ]*)?\s*\[([^\]]+)\]/gi;function H(e){return new Set(Array.from(e.matchAll(B),e=>e[1]))}var U=new Set(P.map(e=>e.name)),W=new Map(P.map(e=>[e.name,[...H(e.expression)].filter(t=>t!==e.name&&U.has(t))]));function G(e){return`'${e.replace(/'/g,`''`)}'`}function K(e){let t=z.exec(R.expression);if(!t)throw Error(`The template's ${R.name} no longer reads minutes as expected; refresh hours-measures.ts.`);return R.expression.replace(z,(n,r)=>`${r}${e(t[2])}`)}function ue(e){let t=e.map(e=>`${l(e.task)}, SWITCH(_scn, "Conservative", ${O(e.low)}, "Optimistic", ${O(e.high)}, ${O(e.typical)})`);return e=>[``,`            VAR _task = 'Behavior Value Map'[Behavior]`,`            VAR _model =${e.replace(/\s+$/,``)}`,`            RETURN`,`                SWITCH(`,`                    _task,`,...t.map(e=>`                    ${e},`),`                    _model`,`                )`].join(`
`)}function de(e){return e.task.length>0&&I.every(t=>Number.isFinite(e[t])&&e[t]>=0)}function q(e){return[...H(e)].some(e=>W.has(e))}function fe(e,t){let n=t.filter(de).sort((e,t)=>e.task.localeCompare(t.task));if(n.length===0||!q(e))return e;let s=new Set(Array.from(e.matchAll(V),e=>e[1])),c=new Set,l=e=>{s.has(e)||c.has(e)||!W.has(e)||(c.add(e),W.get(e)?.forEach(l))};if(H(e).forEach(l),c.size===0)return e;let u=r(),d=e.includes(`'${o}'[Attribute]`),f=P.filter(e=>c.has(e.name)).map(e=>{let t=e===R?K(ue(n)):u&&e.name===`Expert Equivalent Hours`?N:e.expression,r=d?i(t):t;return`MEASURE ${G(e.table)}[${e.name}] =\n${r.replace(/^\n|\s+$/g,``)}`});return a(e,f)}function pe(e){let t=e.trim().replace(/\s*min(?:ute)?s?\.?$/i,``);if(t!==``)return/^\d*\.?\d+$|^\d+\.$/.test(t)?Math.round(Number(t)*10)/10:NaN}function me(e){let t=I.map(t=>e[t]);if(t.some(e=>e===void 0))return`Enter all three times.`;if(t.some(e=>!Number.isFinite(e)))return`Enter minutes as a number.`;if(t.some(e=>e<0||e>480))return`Enter minutes between 0 and 480.`;let[n,r,i]=t;if(n>r||r>i)return`Keep Conservative at or below Typical, and Typical at or below Optimistic.`}function he(e,t){return I.every(n=>Math.round(e[n]*10)===Math.round(t[n]*10))}var J={task:`[Task]`,category:`[Category]`,grain:`[Grain]`,low:`[Low]`,typical:`[Typical]`,high:`[High]`,source:`[Source]`,sourceUrl:`[Source URL]`,confidence:`[Confidence]`};function ge(e){let t=[];for(let r of s(e)){let e=n(r,J.task),i=c(r,J.low),a=c(r,J.typical),o=c(r,J.high);e&&i!==void 0&&a!==void 0&&o!==void 0&&t.push({task:e,category:n(r,J.category)??`Other`,grain:n(r,J.grain)??`Per Turn`,research:{low:i,typical:a,high:o},source:n(r,J.source),sourceUrl:n(r,J.sourceUrl),confidence:n(r,J.confidence)})}return t}function _e(){return{connection:`vl`,query:F}}var Y=`Hours Per Minute`;function ve(e){let t=e.columns.find(e=>e.name.endsWith(`[Behavior]`))?.name,r=`[${Y}]`,i=new Map;if(!t)return i;for(let a of s(e)){let e=n(a,t),o=c(a,r);e&&o!==void 0&&i.set(X(e),o)}return i}function X(e){return e.trim().toLowerCase()}function Z(){let e=`MEASURE ${G(L)}[ValueLens ${Y}] =\n${K(()=>` 1`).replace(/^\n|\s+$/g,``)}`;return{connection:`vl`,query:a([`EVALUATE`,`SUMMARIZECOLUMNS(`,`    'Behavior Value Map'[Behavior],`,`    ${l(Y)},`,`        CALCULATE(`,`            [ValueLens ${Y}],`,`            KEEPFILTERS(${G(L)}[Agent Filter (Normalized)] <> "Cowork")`,`        )`,`)`].join(`
`),[e])}}var Q=`Untimed Hours`;function ye(){return{connection:`vl`,query:[`EVALUATE`,`ROW(`,`    ${l(Q)},`,`    CALCULATE(`,`        [Expert Equivalent Hours]`,`            - CALCULATE(`,`                [Human Equivalent Hours (Behaviour Basis)],`,`                KEEPFILTERS(${G(L)}[Agent Filter (Normalized)] <> "Cowork")`,`            ),`,`        'Effort Scenario'[Scenario] = "Typical"`,`    )`,`)`].join(`
`)}}function be(e){let t=s(e)[0];return t?c(t,`[${Q}]`):void 0}var $=(0,d.createContext)({status:`ready`,saved:[],save:()=>Promise.reject(Error(`Task times can't be saved here.`))});function xe(){return(0,d.useContext)($)}export{h as C,ce as S,ne as T,oe as _,pe as a,se as b,be as c,Z as d,X as f,ae as g,fe as h,_e as i,q as l,me as m,xe as n,ve as o,ye as p,I as r,ge as s,$ as t,he as u,M as v,te as w,le as x,A as y};