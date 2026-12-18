import{i as e}from"./rolldown-runtime-Dd_uD5pT.js";import{n as t}from"./demo-DVrbqiAj.js";import{n}from"./createLucideIcon-BXuy7Wl9.js";import{A as r,H as i,Mt as a,Y as o,_ as s,bt as c,g as l,h as u,k as d,kt as f,m as p,rt as m,v as h}from"./utils-7w_tcnj0.js";import{S as g,a as _,c as v,i as ee,l as te,n as y,o as b,r as x,s as ne}from"./filter-profiles-C9NqGU9I.js";import{S as re,b as ie}from"./task-times.context-BuFUVDuG.js";import{t as ae}from"./format-kpi-SDitGJ6u.js";import{c as oe}from"./tree-grid-DO3e4nG5.js";import{n as se,r as ce,t as S}from"./use-table-query-B7ILWiF3.js";import"./top-n-D-Dtva8K.js";var C=e(n(),1),le=(0,C.createContext)({status:`ready`,saved:null,model:void 0,save:()=>Promise.reject(Error(`Commercial terms can't be saved here.`))});function ue(){return(0,C.useContext)(le)}function w(e){let{status:t,saved:n}=ue();return(0,C.useMemo)(()=>t===`loading`&&ie(e)?``:re(e,n??void 0),[e,t,n])}function de(e,t=[],n=[]){let r=w(e.query);return ce({connection:e.connection,query:r,columnMetadata:e.columnMetadata,filters:e.filters??_},t,n)}function fe(e,t,n=[],r=[]){let i=w(e.query);return se({connection:e.connection,query:i,columnMetadata:e.columnMetadata,filters:e.filters??_},t,n,r)}function pe(e,t=[],n=[]){let r=w(e.query);return S({connection:e.connection,query:r,filters:e.filters??_},t,n)}var me=`// GitHub Copilot is left out: this page covers Cowork / Work IQ, Copilot\r
// Studio and Azure. The sort keeps the report's product order.\r
EVALUATE\r
SELECTCOLUMNS(\r
    FILTER('Reporting Product', 'Reporting Product'[Product] <> "GitHub Copilot"),\r
    "Product", 'Reporting Product'[Product],\r
    "Product Sort",\r
        SWITCH('Reporting Product'[Product], "Cowork / Work IQ", 1, "Copilot Studio", 2, "Azure AI Foundry", 3, 9),\r
    "Credits", [Reporting Product Credits],\r
    "Cost", [Reporting Product Cost],\r
    "Cost Basis", [Reporting Cost Basis],\r
    "Coverage", [Reporting Coverage]\r
)\r
ORDER BY [Product Sort] ASC\r
`,he=`EVALUATE\r
ROW(\r
    "First Date", MIN('Reporting Date'[Date]),\r
    "Last Date", MAX('Reporting Date'[Date])\r
)\r
`,ge=`EVALUATE\r
ROW(\r
    "Reporting Window", [Reporting Window],\r
    "Reporting Caveat", [Reporting Caveat],\r
    "Rates In Use", [Rates In Use],\r
    "Azure Currency", CONCATENATEX(VALUES('AzureAiSpend'[Currency]), 'AzureAiSpend'[Currency], ", ")\r
)\r
`,_e=`EVALUATE\r
ROW(\r
    "Cowork Rows", COUNTROWS(CreditsWeekly),\r
    "Studio Rows", COUNTROWS('Credit Consumption (Tenant)'),\r
    "Azure Rows", COUNTROWS('AzureSolutionSpend') + COUNTROWS('AzureAiSpend')\r
)\r
`,ve={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Cost'])`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Product`,type:`nominal`,title:null,sort:{field:`Product Sort`,order:`ascending`},axis:{labelLimit:200}},x:{field:`Cost`,type:`quantitative`,title:`Cost`,axis:{format:`,~f`,formatType:`number`}},tooltip:[{field:`Product`,type:`nominal`,title:`Product`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`,.2f`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Cost Basis`,type:`nominal`,title:`Cost basis`}]}},ye={"[First Date]":{name:`First Date`,displayName:`First date`},"[Last Date]":{name:`Last Date`,displayName:`Last date`}};function be(){return{connection:`cc`,filters:_,query:he,columnMetadata:ye}}var xe={"[Product]":{name:`Product`,displayName:`Product`},"[Product Sort]":{name:`Product Sort`,displayName:`Product sort`,format:`#,0`},"[Credits]":{name:`Credits`,displayName:`Credits`,format:`#,0`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l},"[Cost Basis]":{name:`Cost Basis`,displayName:`Cost basis`},"[Coverage]":{name:`Coverage`,displayName:`Coverage`}};function Se(){return{connection:`cc`,filters:b,query:me,columnMetadata:xe,vegaLiteSpec:ve}}var Ce={"[Reporting Window]":{name:`Reporting Window`,displayName:`Selected dates`},"[Reporting Caveat]":{name:`Reporting Caveat`,displayName:`Caveat`},"[Rates In Use]":{name:`Rates In Use`,displayName:`Rates in use`},"[Azure Currency]":{name:`Azure Currency`,displayName:`Azure currency`}};function we(){return{connection:`cc`,filters:b,query:ge,columnMetadata:Ce}}var Te={"[Cowork Rows]":{name:`Cowork Rows`,displayName:`Cowork rows`,format:`#,0`},"[Studio Rows]":{name:`Studio Rows`,displayName:`Copilot Studio rows`,format:`#,0`},"[Azure Rows]":{name:`Azure Rows`,displayName:`Azure rows`,format:`#,0`}};function Ee(){return{connection:`cc`,filters:_,query:_e,columnMetadata:Te}}function De(e){return Object.keys(Te).some(t=>{let n=e[t];return typeof n==`number`&&n>0})}function Oe(e){if(typeof e!=`string`||e.trim()===``)return;let[t,...n]=e.split(`|`).map(e=>e.trim()),r=n.join(` | `).replace(/^source\s+/i,``);return{status:t,source:r===``?void 0:r}}function ke(e){return e?.status.toLowerCase().startsWith(`date span covered`)??!1}var Ae=`// The report's slicer choices: each product's period, the Group By\r
// attributes, the Cowork services and the Azure cost bases.\r
EVALUATE\r
UNION(\r
    SELECTCOLUMNS('Cowork Period', "Kind", "Cowork period", "Value", 'Cowork Period'[Period], "Sort", 'Cowork Period'[Period Order]),\r
    SELECTCOLUMNS('Studio Period', "Kind", "Studio period", "Value", 'Studio Period'[Period], "Sort", 'Studio Period'[Period Order]),\r
    SELECTCOLUMNS(VALUES('Group By'[Attribute]), "Kind", "Group by", "Value", 'Group By'[Attribute], "Sort", 0),\r
    SELECTCOLUMNS(VALUES(CreditsWeekly[ServiceName]), "Kind", "Service", "Value", CreditsWeekly[ServiceName], "Sort", 0),\r
    SELECTCOLUMNS('Azure Cost Basis', "Kind", "Cost basis", "Value", 'Azure Cost Basis'[Cost Basis], "Sort", 0)\r
)\r
ORDER BY [Kind] ASC, [Sort] ASC, [Value] ASC`,je={"[Kind]":{name:`Kind`,displayName:`Kind`},"[Value]":{name:`Value`,displayName:`Value`},"[Sort]":{name:`Sort`,displayName:`Sort`,format:`#,0`}};function Me(){return{connection:`cc`,filters:_,query:Ae,columnMetadata:je}}var Ne={"Cowork period":`coworkPeriods`,"Studio period":`studioPeriods`,"Group by":`groupBy`,Service:`services`,"Cost basis":`costBases`};function Pe(e){let t={coworkPeriods:[],studioPeriods:[],groupBy:[],services:[],costBases:[]},n=e.columns.findIndex(e=>e.name===`Kind`),r=e.columns.findIndex(e=>e.name===`Value`);for(let i of e.rows){let e=Ne[String(i[n])],a=i[r];e&&typeof a==`string`&&a.trim()!==``&&t[e].push(a)}return t}var Fe={"Job Family":`Job family`,"Usage Intensity (Cowork)":`Usage intensity`,"Usage Intensity (Studio)":`Usage intensity`};function Ie(e,t){return e.filter(e=>e!==`All users`&&c(e)).filter(e=>{let n=/^Usage Intensity \((.+)\)$/i.exec(e);return!n||n[1].toLowerCase()===t.toLowerCase()}).map(e=>({value:e,label:Re(e)}))}function Le(e,t){return e.some(e=>e.value===t)?t:void 0}function Re(e){let t=/^level\s*_?(\d+)_?\s*name$/i.exec(e);return Fe[e]??(t?`Org level ${t[1]}`:e)}function ze(e){return a(`'Group By'[Attribute]`,[e??`All users`])}function Be(e){return a(`'Cowork Period'[Period]`,[e])}function Ve(e){return a(`'Studio Period'[Period]`,[e])}function He(e){return a(`CreditsWeekly[ServiceName]`,[e])}function Ue(e){return e===`WorkIQ`?`Work IQ`:e}function We(e,t){return f(`'Reporting Date'[Date]`,e,t)}function Ge(e){return a(`'Azure Cost Basis'[Cost Basis]`,[e])}function Ke(e){return a(`AzureSolutionSpend[Currency]`,[e])}function T(e){return typeof e==`string`&&/^\d{4}-\d{2}-\d{2}/.test(e)?e.slice(0,10):void 0}var qe=`// Groups first, largest first, then the people inside them, so the tree\r
// keeps both orders.\r
DEFINE\r
    // The released Consumption Central templates have no policy name yet, so\r
    // the query brings its own. SUMMARIZE walks the relationship to\r
    // SpendingPolicy, so a group row covers everyone in it. The all-zero GUID\r
    // is usage outside any policy window, not a policy.\r
    MEASURE 'CoworkBilling'[ValueLens Cowork Policy Name] =\r
        VAR Assigned =\r
            FILTER(\r
                SUMMARIZE(\r
                    'CoworkBilling',\r
                    'CoworkBilling'[SpendingPolicyId],\r
                    'SpendingPolicy'[Policy Name]\r
                ),\r
                'CoworkBilling'[SpendingPolicyId] <> ""\r
                    && 'CoworkBilling'[SpendingPolicyId] <> "00000000-0000-0000-0000-000000000000"\r
            )\r
        VAR N = COUNTROWS(DISTINCT(SELECTCOLUMNS(Assigned, "PolicyId", 'CoworkBilling'[SpendingPolicyId])))\r
        VAR PolicyName = MAXX(Assigned, 'SpendingPolicy'[Policy Name])\r
        VAR PolicyId = MAXX(Assigned, 'CoworkBilling'[SpendingPolicyId])\r
        RETURN\r
            SWITCH(\r
                TRUE(),\r
                N = 1, IF(PolicyName <> "", PolicyName, "Policy " & LEFT(PolicyId, 8)),\r
                N > 1, FORMAT(N, "#,0") & " policies",\r
                NOT ISEMPTY('CoworkBilling'), "(Unassigned)"\r
            )\r
EVALUATE\r
// Every group row is kept, so the totals stay whole; the people under them\r
// stop at the top 1,000, and "Total" counts them all.\r
VAR _all =\r
    SUMMARIZECOLUMNS(\r
        ROLLUPADDISSUBTOTAL(\r
            'Group By'[Group], "Is Grand Total",\r
            // The sign-in name keeps people apart, so a blank or shared display\r
            // name cannot fold several people into one row.\r
            ROLLUPGROUP('Org'[DisplayName], 'Org'[UserPrincipalName]), "Is Group Total"\r
        ),\r
        "Users", [User Count],\r
        "Credits Used", [Cowork Total Credits Used],\r
        "Allowance Used", [Person Allowance Used %],\r
        "Prepaid Cost", [Cowork Prepaid Cost],\r
        "PAYG Cost", [Cowork PAYG Cost],\r
        "Total Cost", [Cowork Total Cost],\r
        "Policy", [ValueLens Cowork Policy Name],\r
        // The billing export's own name, for people the org data has no name for.\r
        "Billing Name", MAX('CoworkBilling'[DisplayName])\r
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
            [Credits Used], DESC,\r
            'Org'[UserPrincipalName], ASC,\r
            'Org'[DisplayName], ASC,\r
            'Group By'[Group], ASC\r
        )\r
    ),\r
    "Total", _total\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [Is Group Total] DESC,\r
    [Credits Used] DESC,\r
    'Org'[UserPrincipalName] ASC,\r
    'Org'[DisplayName] ASC,\r
    'Group By'[Group] ASC\r
`,Je=`EVALUATE\r
ROW(\r
    "Viva First Week", CALCULATE(MIN('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork"), KEEPFILTERS('CreditsWeekly'[CreditsSource] = "Viva")),\r
    "Viva Last Week", CALCULATE(MAX('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork"), KEEPFILTERS('CreditsWeekly'[CreditsSource] = "Viva")),\r
    "API First Week", CALCULATE(MIN('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork"), KEEPFILTERS('CreditsWeekly'[CreditsSource] = "Cost Management API")),\r
    "API Last Week", CALCULATE(MAX('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork"), KEEPFILTERS('CreditsWeekly'[CreditsSource] = "Cost Management API"))\r
)\r
`,Ye=`EVALUATE\r
ROW(\r
    "First Week", CALCULATE(MIN('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork")),\r
    "Last Week", CALCULATE(MAX('CreditsWeekly'[MetricDate]), KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork"))\r
)\r
`,Xe=`DEFINE\r
    // The released Consumption Central templates have no policy count yet, so\r
    // the query brings its own. The all-zero GUID is usage recorded outside any\r
    // policy window, not a policy.\r
    MEASURE 'CoworkBilling'[ValueLens Cowork Policies] =\r
        CALCULATE(\r
            DISTINCTCOUNT('CoworkBilling'[SpendingPolicyId]),\r
            KEEPFILTERS('CoworkBilling'[SpendingPolicyId] <> "00000000-0000-0000-0000-000000000000"),\r
            KEEPFILTERS('CoworkBilling'[SpendingPolicyId] <> "")\r
        )\r
    // The model's [Weekly Active Users] counts everyone across the date filter,\r
    // so on All dates it is every user ever active. Average each week's count\r
    // over the same weeks [Consuming Users] covers.\r
    MEASURE 'CreditsWeekly'[ValueLens Avg Weekly Active Users] =\r
        VAR Wks = [Cowork Period Weeks]\r
        RETURN\r
            CALCULATE(\r
                AVERAGEX(VALUES('CreditsWeekly'[Weeks Ago]), [Weekly Active Users]),\r
                FILTER(ALL('CreditsWeekly'[Weeks Ago]), 'CreditsWeekly'[Weeks Ago] < Wks),\r
                REMOVEFILTERS('CreditsWeekly'[MetricDate]),\r
                REMOVEFILTERS('CreditsWeekly'[Week Index]),\r
                REMOVEFILTERS('CreditsWeekly'[Week Label]),\r
                REMOVEFILTERS('Date')\r
            )\r
EVALUATE\r
ROW(\r
    "Credits Used", [Cowork Total Credits Used],\r
    "Consuming Users", [Consuming Users],\r
    "Weekly Active Users", [ValueLens Avg Weekly Active Users],\r
    "Avg Credits Per User", DIVIDE([Cowork Total Credits Used], [Consuming Users]),\r
    "Allowance Used", [Person Allowance Used %],\r
    "Users Over Limit", [% Users Over Limit],\r
    "Policies", [ValueLens Cowork Policies],\r
    "Total Cost", [Cowork Total Cost],\r
    "Prepaid Cost", [Cowork Prepaid Cost],\r
    "PAYG Cost", [Cowork PAYG Cost],\r
    "Blended Rate", [Blended Rate $],\r
    "Avg Cost Per User", DIVIDE([Cowork Total Cost], [Consuming Users]),\r
    "Policy Headroom", [Policy Headroom],\r
    "Billing Basis", [Billing Basis],\r
    "Period Label", [Cowork Period Label]\r
)\r
`,Ze=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            CreditsWeekly[Week Index],\r
            "@Start", MIN(CreditsWeekly[MetricDate]),\r
            "@Credits", [Weekly Credits],\r
            "@Users", [Weekly Active Users],\r
            "@Prepaid", [Cowork Weekly Prepaid Cost],\r
            "@PAYG", [Cowork Weekly PAYG Cost],\r
            "@WoW", [Weekly Credits WoW %]\r
        ),\r
        NOT ISBLANK([@Credits])\r
    ),\r
    "Week Index", CreditsWeekly[Week Index],\r
    "Week Start", [@Start],\r
    "Credits", [@Credits],\r
    "Active Users", [@Users],\r
    "Prepaid Cost", [@Prepaid],\r
    "PAYG Cost", [@PAYG],\r
    "Credits WoW", [@WoW]\r
)\r
ORDER BY [Week Index] ASC\r
`,Qe={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{fold:[`Prepaid Cost`,`PAYG Cost`],as:[`Series`,`Cost`]},{filter:`isValid(datum['Cost'])`},{calculate:`datum['Series'] === 'Prepaid Cost' ? 'Prepaid' : 'Pay-as-you-go'`,as:`Billing`},{calculate:`datum['Series'] === 'Prepaid Cost' ? 1 : 2`,as:`Billing Order`},{calculate:`toDate(datum['Week Start'])`,as:`Week`},{calculate:`timeFormat(datum['Week'], '%-d %b')`,as:`Week Label`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{x:{field:`Week Label`,type:`ordinal`,title:null,sort:{field:`Week Index`,op:`min`,order:`ascending`},axis:{labelAngle:0}},y:{field:`Cost`,type:`quantitative`,stack:`zero`,title:`Cost ($)`,axis:{format:`,~f`,formatType:`number`}},color:{field:`Billing`,type:`nominal`,title:null,sort:[`Prepaid`,`Pay-as-you-go`],legend:{orient:`top`,direction:`horizontal`}},order:{field:`Billing Order`,type:`quantitative`},tooltip:[{field:`Week`,type:`temporal`,title:`Week starting`,format:`%d %b %Y`},{field:`Billing`,type:`nominal`,title:`Billing`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`$,.2f`},{field:`Active Users`,type:`quantitative`,title:`Active users`,format:`,.0f`}]}},$e={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Credits'])`},{calculate:`toDate(datum['Week Start'])`,as:`Week`}],encoding:{x:{field:`Week`,type:`temporal`,title:null,axis:{tickCount:{interval:`week`,step:1},labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0}},y:{field:`Credits`,type:`quantitative`,title:`Credits`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}}},layer:[{mark:{type:`line`,interpolate:`monotone`,strokeWidth:2}},{mark:{type:`point`,filled:!0,size:44},encoding:{tooltip:[{field:`Week`,type:`temporal`,title:`Week starting`,format:`%d %b %Y`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Active Users`,type:`quantitative`,title:`Active users`,format:`,.0f`},{field:`Credits WoW`,type:`quantitative`,title:`Week on week`,format:`+.1%`}]}}]},et=`DEFINE\r
    // Cowork's credits over the selected dates, counted as the model's\r
    // Reporting Cowork Cost counts them, then priced as the Cowork section\r
    // prices them: up to the Capacity Pack balance at the prepaid rate, the\r
    // rest at pay-as-you-go. The pack applies to the credits in these dates.\r
    MEASURE 'Settings'[ValueLens Cowork Window Credits] =\r
        VAR Lo = [Reporting Start]\r
        VAR Hi = [Reporting End]\r
        RETURN\r
            CALCULATE(\r
                SUM('CreditsWeekly'[CreditsUsed]),\r
                REMOVEFILTERS('Date'),\r
                KEEPFILTERS(\r
                    FILTER(\r
                        ALL('CreditsWeekly'[MetricDate]),\r
                        'CreditsWeekly'[MetricDate] >= Lo && 'CreditsWeekly'[MetricDate] <= Hi\r
                    )\r
                )\r
            )\r
    MEASURE 'Settings'[ValueLens Cowork Window Prepaid] =\r
        VAR Used = [ValueLens Cowork Window Credits]\r
        RETURN IF(NOT ISBLANK(Used), MIN(Used, [Cowork Capacity Pack Balance Value]))\r
    MEASURE 'Settings'[ValueLens Cowork Window Cost] =\r
        VAR Used = [ValueLens Cowork Window Credits]\r
        VAR Prepaid = [ValueLens Cowork Window Prepaid]\r
        RETURN\r
            IF(\r
                NOT ISBLANK(Used),\r
                Prepaid * [Cowork Prepaid Rate Value] + (Used - Prepaid) * [Cowork PAYG Rate Value]\r
            )\r
    // The Cowork service alone, without Work IQ: zero when the dates hold\r
    // only Work IQ credits. Its cost is its share of the priced credits, so\r
    // the pack is shared by both services in proportion.\r
    MEASURE 'Settings'[ValueLens Cowork Service Window Credits] =\r
        VAR Lo = [Reporting Start]\r
        VAR Hi = [Reporting End]\r
        RETURN\r
            IF(\r
                NOT ISBLANK([ValueLens Cowork Window Credits]),\r
                COALESCE(\r
                    CALCULATE(\r
                        SUM('CreditsWeekly'[CreditsUsed]),\r
                        REMOVEFILTERS('Date'),\r
                        KEEPFILTERS(\r
                            FILTER(\r
                                ALL('CreditsWeekly'[MetricDate]),\r
                                'CreditsWeekly'[MetricDate] >= Lo && 'CreditsWeekly'[MetricDate] <= Hi\r
                            )\r
                        ),\r
                        KEEPFILTERS('CreditsWeekly'[ServiceName] = "Cowork")\r
                    ),\r
                    0\r
                )\r
            )\r
    MEASURE 'Settings'[ValueLens Cowork Service Window Cost] =\r
        VAR Used = [ValueLens Cowork Window Credits]\r
        RETURN\r
            IF(\r
                NOT ISBLANK(Used),\r
                DIVIDE([ValueLens Cowork Window Cost] * [ValueLens Cowork Service Window Credits], Used, 0)\r
            )\r
EVALUATE\r
ROW(\r
    "Credits", [ValueLens Cowork Window Credits],\r
    "Prepaid Credits", [ValueLens Cowork Window Prepaid],\r
    "Cost", [ValueLens Cowork Window Cost],\r
    "Cowork Credits", [ValueLens Cowork Service Window Credits],\r
    "Cowork Cost", [ValueLens Cowork Service Window Cost]\r
)\r
`,tt={"[Credits Used]":{name:`Credits Used`,displayName:`Credits used`,format:`#,0`},"[Consuming Users]":{name:`Consuming Users`,displayName:`Consuming users`,format:`#,0`},"[Weekly Active Users]":{name:`Weekly Active Users`,displayName:`Weekly active users`,format:`#,0`},"[Avg Credits Per User]":{name:`Avg Credits Per User`,displayName:`Credits per user`,format:`#,0`},"[Allowance Used]":{name:`Allowance Used`,displayName:`Allowance used`,format:s},"[Users Over Limit]":{name:`Users Over Limit`,displayName:`Users over limit`,format:s},"[Policies]":{name:`Policies`,displayName:`Policies`,format:`#,0`},"[Total Cost]":{name:`Total Cost`,displayName:`Total cost`,format:l},"[Prepaid Cost]":{name:`Prepaid Cost`,displayName:`Prepaid`,format:l},"[PAYG Cost]":{name:`PAYG Cost`,displayName:`Pay-as-you-go`,format:l},"[Blended Rate]":{name:`Blended Rate`,displayName:`Blended rate`,format:`0.0000`},"[Avg Cost Per User]":{name:`Avg Cost Per User`,displayName:`Cost per user`,format:l},"[Policy Headroom]":{name:`Policy Headroom`,displayName:`Policy headroom`,format:`#,0`},"[Billing Basis]":{name:`Billing Basis`,displayName:`Billing basis`},"[Period Label]":{name:`Period Label`,displayName:`Period`}};function nt(){return{connection:`cc`,filters:x,query:Xe,columnMetadata:tt}}var rt={"[Week Index]":{name:`Week Index`,displayName:`Week`,format:`#,0`},"[Week Start]":{name:`Week Start`,displayName:`Week starting`},"[Credits]":{name:`Credits`,displayName:`Credits`,format:`#,0`},"[Active Users]":{name:`Active Users`,displayName:`Active users`,format:`#,0`},"[Prepaid Cost]":{name:`Prepaid Cost`,displayName:`Prepaid`,format:l},"[PAYG Cost]":{name:`PAYG Cost`,displayName:`Pay-as-you-go`,format:l},"[Credits WoW]":{name:`Credits WoW`,displayName:`Week on week`,format:s}};function it(e=`consumption`){return{connection:`cc`,filters:x,query:Ze,columnMetadata:rt,vegaLiteSpec:e===`cost`?Qe:$e}}var at={"[Credits]":{name:`Credits`,displayName:`Credits used`,format:`#,0`},"[Prepaid Credits]":{name:`Prepaid Credits`,displayName:`Prepaid credits`,format:`#,0`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l},"[Cowork Credits]":{name:`Cowork Credits`,displayName:`Cowork credits`,format:`#,0`},"[Cowork Cost]":{name:`Cowork Cost`,displayName:`Cowork cost`,format:l}};function ot(){return{connection:`cc`,filters:ee,query:et,columnMetadata:at}}var st={"[First Week]":{name:`First Week`,displayName:`First week`},"[Last Week]":{name:`Last Week`,displayName:`Last week`}};function ct(){return{connection:`cc`,filters:_,query:Ye,columnMetadata:st}}var lt={"[Viva First Week]":{name:`Viva First Week`,displayName:`Viva first week`},"[Viva Last Week]":{name:`Viva Last Week`,displayName:`Viva last week`},"[API First Week]":{name:`API First Week`,displayName:`API first week`},"[API Last Week]":{name:`API Last Week`,displayName:`API last week`}};function ut(){return{connection:`cc`,filters:_,query:Je,columnMetadata:lt}}var dt=`Group ByGroup`,ft=`OrgDisplayName`,pt=`OrgUserPrincipalName`,mt=`Billing Name`,ht=[`Users`,`Credits Used`,`Allowance Used`,`Prepaid Cost`,`PAYG Cost`,`Total Cost`,`Policy`],gt={"Group By[Group]":{name:dt,displayName:`Group`},"Org[DisplayName]":{name:ft,displayName:`Person`},"Org[UserPrincipalName]":{name:pt,displayName:`Sign-in name`},"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[Users]":{name:`Users`,displayName:`Users`,format:`#,0`},"[Credits Used]":{name:`Credits Used`,displayName:`Credits used`,format:`#,0`},"[Allowance Used]":{name:`Allowance Used`,displayName:`Allowance used`,format:s},"[Prepaid Cost]":{name:`Prepaid Cost`,displayName:`Prepaid`,format:l},"[PAYG Cost]":{name:`PAYG Cost`,displayName:`Pay-as-you-go`,format:l},"[Total Cost]":{name:`Total Cost`,displayName:`Total cost`,format:l},"[Policy]":{name:`Policy`,displayName:`Policy`},"[Billing Name]":{name:mt},...h};function _t(){return{connection:`cc`,filters:x,query:qe,columnMetadata:gt}}function E(e){return typeof e==`string`&&e.trim()!==``?e.trim():void 0}function vt(e){return oe(e,{group:dt,leaf:pt,leafLabel:(e,t)=>E(e)?E(t(ft))??E(t(mt)):void 0,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:`Who`,fields:ht,blankLabel:`(No value)`})}var yt=`EVALUATE\r
VAR _all = SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Agent Bridge'[Agent Name],\r
            "@Credits", [Studio Total Credits Used],\r
            "@Share", [Group Credit Share %],\r
            "@Billable", [Total Billable Credits Used],\r
            "@Cost", [Billable Credit Cost (User)]\r
        ),\r
        NOT ISBLANK([@Credits])\r
    ),\r
    "Agent", 'Agent Bridge'[Agent Name],\r
    "Credits Used", [@Credits],\r
    "Credit Share", [@Share],\r
    "Billable Credits", [@Billable],\r
    "Estimated Cost", [@Cost]\r
)\r
VAR _total = COUNTROWS(_all)\r
RETURN\r
    ADDCOLUMNS(\r
        TOPN(1000, _all, [Credits Used], DESC, [Agent], ASC),\r
        "Total", _total\r
    )\r
ORDER BY [Credits Used] DESC, [Agent] ASC\r
`,bt=`// Copilot pay-as-you-go as billed in Azure, from every subscription a Power\r
// Platform billing policy charges. "All available days" reads every row; a\r
// shorter period ends on the Studio export's last day, like the page's other\r
// figures, or on Azure's last day when there is no export.\r
EVALUATE\r
VAR WindowDays = [Studio Period Days]\r
VAR AzureLast = CALCULATE(MAX('CopilotPaygSpend'[UsageDate]), REMOVEFILTERS('CopilotPaygSpend'))\r
VAR ExportLast = CALCULATE(MAX('Credit Consumption (Tenant)'[Usage_Date]), REMOVEFILTERS('Credit Consumption (Tenant)'))\r
VAR Hi = IF(WindowDays = 0, AzureLast, COALESCE(ExportLast, AzureLast))\r
VAR Lo = IF(WindowDays = 0, CALCULATE(MIN('CopilotPaygSpend'[UsageDate]), REMOVEFILTERS('CopilotPaygSpend')), Hi - WindowDays + 1)\r
VAR Billed = FILTER(ALL('CopilotPaygSpend'), 'CopilotPaygSpend'[UsageDate] >= Lo && 'CopilotPaygSpend'[UsageDate] <= Hi)\r
VAR Credits = FILTER(Billed, CONTAINSSTRING('CopilotPaygSpend'[Meter], "Copilot Credit"))\r
VAR Currencies = DISTINCT(SELECTCOLUMNS(Billed, "Currency", 'CopilotPaygSpend'[Currency]))\r
RETURN\r
ROW(\r
    "Studio Cost", SUMX(FILTER(Billed, 'CopilotPaygSpend'[Product] = "Copilot Studio"), 'CopilotPaygSpend'[Cost]),\r
    "Studio Credits", SUMX(FILTER(Credits, 'CopilotPaygSpend'[Product] = "Copilot Studio"), 'CopilotPaygSpend'[UsageQuantity]),\r
    "Cowork Cost", SUMX(FILTER(Billed, 'CopilotPaygSpend'[Product] = "Cowork"), 'CopilotPaygSpend'[Cost]),\r
    "Cowork Credits", SUMX(FILTER(Credits, 'CopilotPaygSpend'[Product] = "Cowork"), 'CopilotPaygSpend'[UsageQuantity]),\r
    "Other Cost", SUMX(FILTER(Billed, NOT 'CopilotPaygSpend'[Product] IN {"Copilot Studio", "Cowork"}), 'CopilotPaygSpend'[Cost]),\r
    "Total Cost", SUMX(Billed, 'CopilotPaygSpend'[Cost]),\r
    "Currency", IF(COUNTROWS(Currencies) = 1, MAXX(Currencies, [Currency])),\r
    "Currencies", CONCATENATEX(Currencies, [Currency], ", ", [Currency], ASC),\r
    "Subscriptions", COUNTROWS(DISTINCT(SELECTCOLUMNS(Billed, "Subscription", 'CopilotPaygSpend'[SubscriptionId]))),\r
    "First Date", MINX(Billed, 'CopilotPaygSpend'[UsageDate]),\r
    "Last Date", MAXX(Billed, 'CopilotPaygSpend'[UsageDate]),\r
    "Rows", COUNTROWS(Billed)\r
)\r
`,xt=`// Each day's Copilot pay-as-you-go billed in Azure, by product, over the\r
// same window as studio-azure-billing.dax.\r
EVALUATE\r
VAR WindowDays = [Studio Period Days]\r
VAR AzureLast = CALCULATE(MAX('CopilotPaygSpend'[UsageDate]), REMOVEFILTERS('CopilotPaygSpend'))\r
VAR ExportLast = CALCULATE(MAX('Credit Consumption (Tenant)'[Usage_Date]), REMOVEFILTERS('Credit Consumption (Tenant)'))\r
VAR Hi = IF(WindowDays = 0, AzureLast, COALESCE(ExportLast, AzureLast))\r
VAR Lo = IF(WindowDays = 0, CALCULATE(MIN('CopilotPaygSpend'[UsageDate]), REMOVEFILTERS('CopilotPaygSpend')), Hi - WindowDays + 1)\r
VAR Billed = FILTER(ALL('CopilotPaygSpend'), 'CopilotPaygSpend'[UsageDate] >= Lo && 'CopilotPaygSpend'[UsageDate] <= Hi)\r
RETURN\r
SELECTCOLUMNS(\r
    FILTER(\r
        ADDCOLUMNS(\r
            SUMMARIZE(Billed, 'CopilotPaygSpend'[UsageDate], 'CopilotPaygSpend'[Product]),\r
            "@Cost", CALCULATE(SUM('CopilotPaygSpend'[Cost])),\r
            "@Credits", CALCULATE(SUM('CopilotPaygSpend'[UsageQuantity]), CONTAINSSTRING('CopilotPaygSpend'[Meter], "Copilot Credit"))\r
        ),\r
        NOT ISBLANK([@Cost])\r
    ),\r
    "Usage Date", 'CopilotPaygSpend'[UsageDate],\r
    "Product", 'CopilotPaygSpend'[Product],\r
    "Product Sort", SWITCH('CopilotPaygSpend'[Product], "Copilot Studio", 1, "Cowork", 2, 3),\r
    "Cost", [@Cost],\r
    "Credits", [@Credits]\r
)\r
ORDER BY [Usage Date] ASC, [Product Sort] ASC\r
`,St={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Cost'])`},{calculate:`toDate(datum['Usage Date'])`,as:`Day`}],mark:{type:`bar`,width:{expr:`max(1, 0.7 * (scale('x', 86400000) - scale('x', 0)))`}},encoding:{x:{field:`Day`,type:`temporal`,title:null,axis:{labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0,tickCount:`week`,grid:!1}},y:{field:`Cost`,type:`quantitative`,stack:`zero`,title:`Cost`,axis:{format:`,~f`,formatType:`number`}},color:{field:`Product`,type:`nominal`,title:null,sort:{field:`Product Sort`,op:`min`,order:`ascending`},legend:{orient:`top`,direction:`horizontal`}},order:{field:`Product Sort`,type:`quantitative`},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Product`,type:`nominal`,title:`Product`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`,.2f`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`}]}},Ct={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Credits'])`},{calculate:`toDate(datum['Usage Date'])`,as:`Day`}],mark:{type:`bar`,width:{expr:`max(1, 0.7 * (scale('x', 86400000) - scale('x', 0)))`}},encoding:{x:{field:`Day`,type:`temporal`,title:null,axis:{labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0,tickCount:`week`,grid:!1}},y:{field:`Credits`,type:`quantitative`,stack:`zero`,title:`Credits`},color:{field:`Product`,type:`nominal`,title:null,sort:{field:`Product Sort`,op:`min`,order:`ascending`},legend:{orient:`top`,direction:`horizontal`}},order:{field:`Product Sort`,type:`quantitative`},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Product`,type:`nominal`,title:`Product`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`,.2f`}]}},wt=`EVALUATE\r
UNION(\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Credit Consumption (Agent)'[LLM_Model],\r
                "@Credits", [Studio Consumed Credits (Agent)],\r
                "@Cost", [Billable Credit Cost (Agent)]\r
            ),\r
            NOT ISBLANK([@Credits])\r
        ),\r
        "Breakdown", "Model",\r
        "Item", COALESCE('Credit Consumption (Agent)'[LLM_Model], "Not recorded"),\r
        "Credits", [@Credits],\r
        "Cost", [@Cost]\r
    ),\r
    SELECTCOLUMNS(\r
        FILTER(\r
            SUMMARIZECOLUMNS(\r
                'Credit Consumption (Agent)'[Billable_Feature],\r
                "@Credits", [Studio Consumed Credits (Agent)],\r
                "@Cost", [Billable Credit Cost (Agent)]\r
            ),\r
            NOT ISBLANK([@Credits])\r
        ),\r
        "Breakdown", "Feature",\r
        "Item", COALESCE('Credit Consumption (Agent)'[Billable_Feature], "Not recorded"),\r
        "Credits", [@Credits],\r
        "Cost", [@Cost]\r
    )\r
)\r
ORDER BY [Breakdown] ASC, [Credits] DESC\r
`,Tt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Cost'])`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Item`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:180}},x:{field:`Cost`,type:`quantitative`,title:`Estimated cost ($)`,axis:{format:`,~f`,formatType:`number`}},tooltip:[{field:`Item`,type:`nominal`,title:`Item`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Cost`,type:`quantitative`,title:`Estimated cost`,format:`$,.2f`}]}},Et={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Credits'])`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Item`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:180}},x:{field:`Credits`,type:`quantitative`,title:`Credits`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},tooltip:[{field:`Item`,type:`nominal`,title:`Item`},{field:`Credits`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Cost`,type:`quantitative`,title:`Estimated cost`,format:`$,.2f`}]}},Dt=`EVALUATE\r
// How much of the user snapshot's credits the busiest users account for,\r
// from the same user rows as the top-users table, so it holds for every user\r
// rather than the top of that list. A user under more than one group counts\r
// once, with their rows summed.\r
VAR __Rows =\r
    SUMMARIZECOLUMNS(\r
        'Group By'[Group],\r
        'Credit Consumption (User)'[User Name],\r
        "@Credits", [Studio Total Credits Used]\r
    )\r
VAR __Values =\r
    FILTER(\r
        GROUPBY(\r
            SELECTCOLUMNS(\r
                __Rows,\r
                "@Person", COALESCE('Credit Consumption (User)'[User Name], ""),\r
                "@Credits", [@Credits]\r
            ),\r
            [@Person],\r
            "@Value", SUMX(CURRENTGROUP(), [@Credits])\r
        ),\r
        [@Value] > 0\r
    )\r
// The cuts lib/concentration.ts reads: every top slice's size, rounded up,\r
// and both roundings of each point on the thinned curve. Each cut's sum\r
// takes the busiest people, less any tied past the cut.\r
VAR __Total = SUMX(__Values, [@Value])\r
VAR __Count = COUNTROWS(__Values) + 0\r
VAR __Steps = MAX(1, MIN(__Count, 100))\r
VAR __Cuts =\r
    ADDCOLUMNS(\r
        FILTER(\r
            DISTINCT(\r
                UNION(\r
                    SELECTCOLUMNS({ 1, 5, 25 }, "@Count", QUOTIENT(__Count * [Value] + 99, 100)),\r
                    SELECTCOLUMNS(GENERATESERIES(1, __Steps), "@Count", QUOTIENT([Value] * __Count, __Steps)),\r
                    SELECTCOLUMNS(GENERATESERIES(1, __Steps), "@Count", QUOTIENT([Value] * __Count + __Steps - 1, __Steps))\r
                )\r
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
`,Ot=`EVALUATE\r
ROW(\r
    "Credits Consumed", [Studio Consumed Credits (Tenant)],\r
    "Active Users", [Billing Active Users],\r
    "Agents With Credits", [Billing Agents with Credits],\r
    "Avg Credits Per User", [Studio Avg Credits per User],\r
    "Avg Agents Per User", [Avg Agents per User],\r
    "Total Cost", [Total Billable Cost],\r
    "Prepaid Cost", [Studio Prepaid Cost],\r
    "PAYG Cost", [Studio PAYG Cost],\r
    "PAYG Share", [Studio PAYG Share %],\r
    "Effective Rate", [Studio Effective Rate],\r
    "Avg Cost Per User", DIVIDE([Billable Credit Cost (User)], [Billing Active Users]),\r
    "Billing Period", [Billing Period],\r
    "Period Label", [Studio Period Label],\r
    "Concentration", [Studio Concentration Summary],\r
    "Snapshot Note", [Studio Snapshot Note],\r
    "Org Match Rate", [Org Match Rate],\r
    "Org Filter Status", [Org Filter Status]\r
)\r
`,kt=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Credit Consumption (Tenant)'[Usage_Date],\r
            "@PrepaidCredits", [Studio Prepaid Consumed],\r
            "@PAYGCredits", [Studio PAYG Consumed],\r
            "@Credits", [Studio Consumed Credits (Tenant)],\r
            "@PrepaidCost", [Studio Prepaid Cost],\r
            "@PAYGCost", [Studio PAYG Cost]\r
        ),\r
        NOT ISBLANK([@Credits])\r
    ),\r
    "Usage Date", 'Credit Consumption (Tenant)'[Usage_Date],\r
    "Prepaid Credits", [@PrepaidCredits],\r
    "PAYG Credits", [@PAYGCredits],\r
    "Credits", [@Credits],\r
    "Prepaid Cost", [@PrepaidCost],\r
    "PAYG Cost", [@PAYGCost]\r
)\r
ORDER BY [Usage Date] ASC\r
`,At={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,encoding:{x:{field:`Day`,type:`temporal`,title:null,axis:{labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0,tickCount:`week`,grid:!1}}},layer:[{transform:[{fold:[`Prepaid Cost`,`PAYG Cost`],as:[`Series`,`Value`]},{filter:`isValid(datum['Value'])`},{calculate:`datum['Series'] === 'Prepaid Cost' ? 'Prepaid' : 'Pay-as-you-go'`,as:`Billing`},{calculate:`datum['Series'] === 'Prepaid Cost' ? 1 : 2`,as:`Billing Order`},{calculate:`toDate(datum['Usage Date'])`,as:`Day`}],mark:{type:`bar`,width:{expr:`max(1, 0.7 * (scale('x', 86400000) - scale('x', 0)))`}},encoding:{y:{field:`Value`,type:`quantitative`,stack:`zero`,title:`Cost ($)`,axis:{format:`,~f`,formatType:`number`}},color:{field:`Billing`,type:`nominal`,title:null,sort:[`Prepaid`,`Pay-as-you-go`],legend:{orient:`top`,direction:`horizontal`}},order:{field:`Billing Order`,type:`quantitative`},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Billing`,type:`nominal`,title:`Billing`},{field:`Value`,type:`quantitative`,title:`Cost ($)`,format:`$,.2f`},{field:`Credits`,type:`quantitative`,title:`All credits`,format:`,.0f`}]}},{transform:[{calculate:`toDate(datum['Usage Date'])`,as:`Usage Day`},{calculate:`(isValid(datum['Prepaid Cost']) ? datum['Prepaid Cost'] : 0) + (isValid(datum['PAYG Cost']) ? datum['PAYG Cost'] : 0)`,as:`Day Total`},{calculate:`utc(year(datum['Usage Day']), month(datum['Usage Day']), date(datum['Usage Day'])) / 86400000`,as:`Day Number`},{joinaggregate:[{op:`min`,field:`Day Number`,as:`First Day Number`},{op:`max`,field:`Day Number`,as:`Last Day Number`}]},{calculate:`datum['Day Number'] === datum['First Day Number'] ? sequence(datum['First Day Number'], datum['Last Day Number'] + 1) : sequence(datum['Day Number'], datum['Day Number'] + 7)`,as:`Window Days`},{flatten:[`Window Days`],as:[`Average Day Number`]},{filter:`datum['Average Day Number'] >= datum['First Day Number'] + 6 && datum['Average Day Number'] <= datum['Last Day Number']`},{calculate:`datum['Average Day Number'] - datum['Day Number'] <= 6 ? datum['Day Total'] : 0`,as:`Window Amount`},{aggregate:[{op:`sum`,field:`Window Amount`,as:`Week Total`}],groupby:[`Average Day Number`]},{calculate:`toDate(datetime(utcyear(datum['Average Day Number'] * 86400000), utcmonth(datum['Average Day Number'] * 86400000), utcdate(datum['Average Day Number'] * 86400000)))`,as:`Day`},{calculate:`datum['Week Total'] / 7`,as:`Value`}],mark:{type:`line`,color:`#605e5c`,strokeWidth:2,interpolate:`monotone`},encoding:{y:{field:`Value`,type:`quantitative`,title:`Cost ($)`,axis:{format:`,~f`,formatType:`number`}},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Value`,type:`quantitative`,title:`7-day average`,format:`$,.2f`}]}}]},jt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,encoding:{x:{field:`Day`,type:`temporal`,title:null,axis:{labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0,tickCount:`week`,grid:!1}}},layer:[{transform:[{fold:[`Prepaid Credits`,`PAYG Credits`],as:[`Series`,`Value`]},{filter:`isValid(datum['Value'])`},{calculate:`datum['Series'] === 'Prepaid Credits' ? 'Prepaid' : 'Pay-as-you-go'`,as:`Billing`},{calculate:`datum['Series'] === 'Prepaid Credits' ? 1 : 2`,as:`Billing Order`},{calculate:`toDate(datum['Usage Date'])`,as:`Day`}],mark:{type:`bar`,width:{expr:`max(1, 0.7 * (scale('x', 86400000) - scale('x', 0)))`}},encoding:{y:{field:`Value`,type:`quantitative`,stack:`zero`,title:`Credits`,axis:{format:`,~f`,formatType:`number`}},color:{field:`Billing`,type:`nominal`,title:null,sort:[`Prepaid`,`Pay-as-you-go`],legend:{orient:`top`,direction:`horizontal`}},order:{field:`Billing Order`,type:`quantitative`},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Billing`,type:`nominal`,title:`Billing`},{field:`Value`,type:`quantitative`,title:`Credits`,format:`,.0f`},{field:`Credits`,type:`quantitative`,title:`All credits`,format:`,.0f`}]}},{transform:[{calculate:`toDate(datum['Usage Date'])`,as:`Usage Day`},{calculate:`(isValid(datum['Prepaid Credits']) ? datum['Prepaid Credits'] : 0) + (isValid(datum['PAYG Credits']) ? datum['PAYG Credits'] : 0)`,as:`Day Total`},{calculate:`utc(year(datum['Usage Day']), month(datum['Usage Day']), date(datum['Usage Day'])) / 86400000`,as:`Day Number`},{joinaggregate:[{op:`min`,field:`Day Number`,as:`First Day Number`},{op:`max`,field:`Day Number`,as:`Last Day Number`}]},{calculate:`datum['Day Number'] === datum['First Day Number'] ? sequence(datum['First Day Number'], datum['Last Day Number'] + 1) : sequence(datum['Day Number'], datum['Day Number'] + 7)`,as:`Window Days`},{flatten:[`Window Days`],as:[`Average Day Number`]},{filter:`datum['Average Day Number'] >= datum['First Day Number'] + 6 && datum['Average Day Number'] <= datum['Last Day Number']`},{calculate:`datum['Average Day Number'] - datum['Day Number'] <= 6 ? datum['Day Total'] : 0`,as:`Window Amount`},{aggregate:[{op:`sum`,field:`Window Amount`,as:`Week Total`}],groupby:[`Average Day Number`]},{calculate:`toDate(datetime(utcyear(datum['Average Day Number'] * 86400000), utcmonth(datum['Average Day Number'] * 86400000), utcdate(datum['Average Day Number'] * 86400000)))`,as:`Day`},{calculate:`datum['Week Total'] / 7`,as:`Value`}],mark:{type:`line`,color:`#605e5c`,strokeWidth:2,interpolate:`monotone`},encoding:{y:{field:`Value`,type:`quantitative`,title:`Credits`,axis:{format:`,~f`,formatType:`number`}},tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Value`,type:`quantitative`,title:`7-day average`,format:`,.0f`}]}}]},Mt=`DEFINE\r
    // The released Consumption Central templates have no per-user policy yet,\r
    // so the query brings its own. Studio bills an environment, not a person,\r
    // so the policy is found through the agents a user ran: agent ->\r
    // environment -> billing plan. Neither hop has a relationship, hence\r
    // TREATAS. An unnamed plan only shows when it is all there is.\r
    MEASURE 'Credit Consumption (User)'[ValueLens Studio Billing Policy] =\r
        VAR Agents = VALUES('Credit Consumption (User)'[Agent_Id])\r
        VAR Envs =\r
            CALCULATETABLE(\r
                VALUES('Credit Consumption (Agent)'[Environment_Id]),\r
                REMOVEFILTERS('Credit Consumption (Agent)'),\r
                TREATAS(Agents, 'Credit Consumption (Agent)'[Agent_Id])\r
            )\r
        VAR Plans =\r
            FILTER(\r
                CALCULATETABLE(\r
                    SUMMARIZE(\r
                        'Credit Consumption (Tenant)',\r
                        'Credit Consumption (Tenant)'[BillingPlan_Id],\r
                        'Credit Consumption (Tenant)'[BillingPlan_Name]\r
                    ),\r
                    REMOVEFILTERS('Credit Consumption (Tenant)'),\r
                    TREATAS(Envs, 'Credit Consumption (Tenant)'[Environment_Id])\r
                ),\r
                'Credit Consumption (Tenant)'[BillingPlan_Id] <> ""\r
                    && 'Credit Consumption (Tenant)'[BillingPlan_Id] <> "00000000-0000-0000-0000-000000000000"\r
            )\r
        VAR Named =\r
            FILTER(\r
                DISTINCT(SELECTCOLUMNS(Plans, "PlanName", 'Credit Consumption (Tenant)'[BillingPlan_Name])),\r
                [PlanName] <> ""\r
            )\r
        VAR N = COUNTROWS(Named)\r
        RETURN\r
            SWITCH(\r
                TRUE(),\r
                N = 1, MAXX(Named, [PlanName]),\r
                N > 1, FORMAT(N, "#,0") & " policies",\r
                NOT ISEMPTY(Plans), "(Unnamed policy)",\r
                NOT ISEMPTY(Agents), "(No billing policy)"\r
            )\r
EVALUATE\r
// Every group row is kept, so the totals stay whole; the people under them\r
// stop at the top 1,000, and "Total" counts them all.\r
VAR _all =\r
    SUMMARIZECOLUMNS(\r
        ROLLUPADDISSUBTOTAL(\r
            'Group By'[Group], "Is Grand Total",\r
            'Credit Consumption (User)'[User Name], "Is Group Total"\r
        ),\r
        "Credits Used", [Studio Total Credits Used],\r
        "Credit Share", [Group Credit Share %],\r
        "Billable Credits", [Total Billable Credits Used],\r
        "Estimated Cost", [Billable Credit Cost (User)],\r
        "Policy", [ValueLens Studio Billing Policy]\r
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
            [Credits Used], DESC,\r
            'Credit Consumption (User)'[User Name], ASC,\r
            'Group By'[Group], ASC\r
        )\r
    ),\r
    "Total", _total\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [Is Group Total] DESC,\r
    [Credits Used] DESC,\r
    'Credit Consumption (User)'[User Name] ASC,\r
    'Group By'[Group] ASC\r
`,Nt={"[Credits Consumed]":{name:`Credits Consumed`,displayName:`Credits consumed`,format:`#,0`},"[Active Users]":{name:`Active Users`,displayName:`Active users`,format:`#,0`},"[Agents With Credits]":{name:`Agents With Credits`,displayName:`Agents with credits`,format:`#,0`},"[Avg Credits Per User]":{name:`Avg Credits Per User`,displayName:`Credits per user`,format:`#,0`},"[Avg Agents Per User]":{name:`Avg Agents Per User`,displayName:`Agents per user`,format:`0.0`},"[Total Cost]":{name:`Total Cost`,displayName:`Total cost`,format:l},"[Prepaid Cost]":{name:`Prepaid Cost`,displayName:`Prepaid`,format:l},"[PAYG Cost]":{name:`PAYG Cost`,displayName:`Pay-as-you-go`,format:l},"[PAYG Share]":{name:`PAYG Share`,displayName:`Pay-as-you-go share`,format:s},"[Effective Rate]":{name:`Effective Rate`,displayName:`Effective rate`,format:`0.0000`},"[Avg Cost Per User]":{name:`Avg Cost Per User`,displayName:`Cost per user`,format:l},"[Billing Period]":{name:`Billing Period`,displayName:`Billing period`},"[Period Label]":{name:`Period Label`,displayName:`Period`},"[Concentration]":{name:`Concentration`,displayName:`Concentration`},"[Snapshot Note]":{name:`Snapshot Note`,displayName:`Snapshot note`},"[Org Match Rate]":{name:`Org Match Rate`,displayName:`Org match rate`,format:s},"[Org Filter Status]":{name:`Org Filter Status`,displayName:`Group By status`}};function Pt(){return{connection:`cc`,filters:te,query:Ot,columnMetadata:Nt}}var Ft={"[Usage Date]":{name:`Usage Date`,displayName:`Day`},"[Prepaid Credits]":{name:`Prepaid Credits`,displayName:`Prepaid credits`,format:`#,0`},"[PAYG Credits]":{name:`PAYG Credits`,displayName:`Pay-as-you-go credits`,format:`#,0`},"[Credits]":{name:`Credits`,displayName:`Credits`,format:`#,0`},"[Prepaid Cost]":{name:`Prepaid Cost`,displayName:`Prepaid cost`,format:l},"[PAYG Cost]":{name:`PAYG Cost`,displayName:`Pay-as-you-go cost`,format:l}};function It(e=`consumption`){return{connection:`cc`,filters:te,query:kt,columnMetadata:Ft,vegaLiteSpec:e===`cost`?At:jt}}function Lt(e,t){let n=e.layer;return n?{...e,layer:n.map(e=>{let n=e.mark;return n?.type===`line`?{...e,mark:{...n,color:t}}:e})}:e}var Rt={"[Studio Cost]":{name:`Studio Cost`,displayName:`Copilot Studio`,format:l},"[Studio Credits]":{name:`Studio Credits`,displayName:`Copilot Studio credits`,format:`#,0`},"[Cowork Cost]":{name:`Cowork Cost`,displayName:`Cowork`,format:l},"[Cowork Credits]":{name:`Cowork Credits`,displayName:`Cowork credits`,format:`#,0`},"[Other Cost]":{name:`Other Cost`,displayName:`Other`,format:l},"[Total Cost]":{name:`Total Cost`,displayName:`Billed in Azure`,format:l},"[Currency]":{name:`Currency`,displayName:`Currency`},"[Currencies]":{name:`Currencies`,displayName:`Currencies`},"[Subscriptions]":{name:`Subscriptions`,displayName:`Subscriptions`,format:`#,0`},"[First Date]":{name:`First Date`,displayName:`First day`},"[Last Date]":{name:`Last Date`,displayName:`Last day`},"[Rows]":{name:`Rows`,displayName:`Rows`,format:`#,0`}};function zt(){return{connection:`cc`,filters:y,query:bt,columnMetadata:Rt}}var Bt={"[Usage Date]":{name:`Usage Date`,displayName:`Day`},"[Product]":{name:`Product`,displayName:`Product`},"[Product Sort]":{name:`Product Sort`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l},"[Credits]":{name:`Credits`,displayName:`Credits`,format:`#,0`}};function Vt(e=`consumption`){return{connection:`cc`,filters:y,query:xt,columnMetadata:Bt,vegaLiteSpec:e===`cost`?St:Ct}}var Ht={"[Breakdown]":{name:`Breakdown`,displayName:`Breakdown`},"[Item]":{name:`Item`,displayName:`Item`},"[Credits]":{name:`Credits`,displayName:`Credits`,format:`#,0`},"[Cost]":{name:`Cost`,displayName:`Estimated cost`,format:l}};function Ut(e=`consumption`){return{connection:`cc`,filters:ne,query:wt,columnMetadata:Ht,vegaLiteSpec:e===`cost`?Tt:Et}}function Wt(e,t){let n=e.columns.findIndex(e=>e.name===`Breakdown`);return{...e,rows:e.rows.filter(e=>e[n]===t)}}var Gt={"[Agent]":{name:`Agent`,displayName:`Agent`},"[Credits Used]":{name:`Credits Used`,displayName:`Credits used`,format:`#,0`},"[Credit Share]":{name:`Credit Share`,displayName:`Share`,format:s},"[Billable Credits]":{name:`Billable Credits`,displayName:`Billable credits`,format:`#,0`},"[Estimated Cost]":{name:`Estimated Cost`,displayName:`Estimated cost`,format:l},...h};function Kt(){return{connection:`cc`,filters:v,query:yt,columnMetadata:Gt}}var D=`Group ByGroup`,O=`Credit Consumption (User)User Name`,qt=[`Credits Used`,`Credit Share`,`Billable Credits`,`Estimated Cost`,`Policy`],Jt={"Group By[Group]":{name:D,displayName:`Group`},"Credit Consumption (User)[User Name]":{name:O,displayName:`User`},"[Is Grand Total]":{name:`Is Grand Total`},"[Is Group Total]":{name:`Is Group Total`},"[Credits Used]":{name:`Credits Used`,displayName:`Credits used`,format:`#,0`},"[Credit Share]":{name:`Credit Share`,displayName:`Share`,format:s},"[Billable Credits]":{name:`Billable Credits`,displayName:`Billable credits`,format:`#,0`},"[Estimated Cost]":{name:`Estimated Cost`,displayName:`Estimated cost`,format:l},"[Policy]":{name:`Policy`,displayName:`Billing policy`},...h};function Yt(){return{connection:`cc`,filters:v,query:Mt,columnMetadata:Jt}}function Xt(){return{connection:`cc`,filters:v,query:Dt,columnMetadata:p}}function Zt(e){return oe(e,{group:D,leaf:O,grandTotalFlag:`Is Grand Total`,groupTotalFlag:`Is Group Total`,label:`Who`,fields:qt,blankLabel:`(No value)`})}var Qt={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Cost'])`}],mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Item`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:200}},x:{field:`Cost`,type:`quantitative`,title:`Cost`,axis:{format:`,~f`,formatType:`number`}},tooltip:[{field:`Item`,type:`nominal`,title:`Item`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`,.2f`}]}},$t={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,transform:[{filter:`isValid(datum['Cost'])`},{calculate:`toDate(datum['Usage Date'])`,as:`Day`}],encoding:{x:{field:`Day`,type:`temporal`,title:null,axis:{labelExpr:`timeFormat(datum.value, '%-d %b')`,labelAngle:0,labelOverlap:!0,tickCount:`week`,grid:!1}},y:{field:`Cost`,type:`quantitative`,stack:`zero`,title:`Cost`,axis:{format:`,~f`,formatType:`number`}},color:{field:`Component`,type:`nominal`,title:null,sort:{field:`Component Sort`,order:`ascending`},legend:{orient:`top`,direction:`horizontal`}},order:{field:`Component Sort`,type:`quantitative`}},layer:[{mark:{type:`area`,interpolate:`monotone`,line:!1,fillOpacity:.85}},{mark:{type:`point`,filled:!0,size:40,opacity:0},encoding:{tooltip:[{field:`Day`,type:`temporal`,title:`Day`,format:`%a %d %b %Y`},{field:`Component`,type:`nominal`,title:`Component`},{field:`Cost`,type:`quantitative`,title:`Cost`,format:`,.2f`}]}}]},en=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS('AzureSolutionSpend'[ServiceName], "@Cost", [Azure Selected Cost]),\r
        NOT ISBLANK([@Cost])\r
    ),\r
    "Item", COALESCE('AzureSolutionSpend'[ServiceName], "Not recorded"),\r
    "Cost", [@Cost]\r
)\r
ORDER BY [Cost] DESC\r
`,tn=`EVALUATE\r
VAR _days =\r
    SUMMARIZECOLUMNS(\r
        'AzureSolutionSpend'[UsageDate],\r
        "@Model", [Azure Model Cost],\r
        "@Service", [Azure AI Service Cost],\r
        "@Supporting", [Azure Supporting Cost]\r
    )\r
RETURN\r
    FILTER(\r
        UNION(\r
            SELECTCOLUMNS(_days, "Usage Date", 'AzureSolutionSpend'[UsageDate], "Component", "Models", "Component Sort", 1, "Cost", [@Model]),\r
            SELECTCOLUMNS(_days, "Usage Date", 'AzureSolutionSpend'[UsageDate], "Component", "AI services", "Component Sort", 2, "Cost", [@Service]),\r
            SELECTCOLUMNS(_days, "Usage Date", 'AzureSolutionSpend'[UsageDate], "Component", "Supporting", "Component Sort", 3, "Cost", [@Supporting])\r
        ),\r
        NOT ISBLANK([Cost])\r
    )\r
ORDER BY [Usage Date] ASC, [Component Sort] ASC\r
`,nn=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'AzureSolutionSpend'[ResourceName],\r
            'AzureSolutionSpend'[Application],\r
            'AzureSolutionSpend'[ServiceName],\r
            'AzureSolutionSpend'[DepartmentTag],\r
            "@Cost", [Azure Selected Cost]\r
        ),\r
        NOT ISBLANK([@Cost])\r
    ),\r
    "Resource", 'AzureSolutionSpend'[ResourceName],\r
    "Application", 'AzureSolutionSpend'[Application],\r
    "Service", 'AzureSolutionSpend'[ServiceName],\r
    "Department Tag", 'AzureSolutionSpend'[DepartmentTag],\r
    "Cost", [@Cost]\r
)\r
ORDER BY [Cost] DESC\r
`,rn=`EVALUATE\r
ROW(\r
    "Selected Cost", [Azure Selected Cost],\r
    "Model Share", [Azure Model Share %],\r
    "Supporting Cost", [Azure Supporting Cost],\r
    "AI Requests", [Azure AI Requests],\r
    "Tagged Allocation", [Azure Tagged Allocation %],\r
    "Tokens M", [Azure Total Tokens (M)],\r
    "Speech Hours", [Azure Speech Hours],\r
    "Document Pages", [Azure Document Pages],\r
    "Generated Images", [Azure Generated Images],\r
    "Cost Per 1M Tokens", [Azure Cost per 1M PAYG Tokens],\r
    "Spend Context", [Azure Spend Context]\r
)\r
`,an=`// Which Azure source the page can read: the whole-solution feed when it is\r
// loaded, otherwise the Foundry model spend export.\r
EVALUATE\r
ROW(\r
    "Solution Rows", COUNTROWS('AzureSolutionSpend'),\r
    "Solution Currencies", CONCATENATEX(VALUES('AzureSolutionSpend'[Currency]), 'AzureSolutionSpend'[Currency], "|", 'AzureSolutionSpend'[Currency], ASC),\r
    "Foundry Rows", COUNTROWS('AzureAiSpend'),\r
    "Foundry Currency", CONCATENATEX(VALUES('AzureAiSpend'[Currency]), 'AzureAiSpend'[Currency], ", ")\r
)\r
`,on=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS('AzureAiSpend'[Model], "@Cost", [Foundry Cost], "@Tokens", [Foundry Tokens (M)]),\r
        NOT ISBLANK([@Cost])\r
    ),\r
    "Item", COALESCE('AzureAiSpend'[Model], "Not recorded"),\r
    "Cost", [@Cost],\r
    "Tokens M", [@Tokens]\r
)\r
ORDER BY [Cost] DESC\r
`,sn=`EVALUATE\r
VAR _days =\r
    SUMMARIZECOLUMNS(\r
        'AzureAiSpend'[UsageDate],\r
        "@Input", [Foundry Input Cost],\r
        "@Output", [Foundry Output Cost]\r
    )\r
RETURN\r
    FILTER(\r
        UNION(\r
            SELECTCOLUMNS(_days, "Usage Date", 'AzureAiSpend'[UsageDate], "Component", "Input tokens", "Component Sort", 1, "Cost", [@Input]),\r
            SELECTCOLUMNS(_days, "Usage Date", 'AzureAiSpend'[UsageDate], "Component", "Output tokens", "Component Sort", 2, "Cost", [@Output])\r
        ),\r
        NOT ISBLANK([Cost])\r
    )\r
ORDER BY [Usage Date] ASC, [Component Sort] ASC\r
`,cn=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'AzureAiSpend'[ResourceName],\r
            'AzureAiSpend'[ResourceGroup],\r
            'AzureAiSpend'[Model],\r
            'AzureAiSpend'[DepartmentTag],\r
            "@Cost", [Foundry Cost],\r
            "@Tokens", [Foundry Tokens (M)]\r
        ),\r
        NOT ISBLANK([@Cost])\r
    ),\r
    "Resource", 'AzureAiSpend'[ResourceName],\r
    "Resource Group", 'AzureAiSpend'[ResourceGroup],\r
    "Model", 'AzureAiSpend'[Model],\r
    "Department Tag", 'AzureAiSpend'[DepartmentTag],\r
    "Cost", [@Cost],\r
    "Tokens M", [@Tokens]\r
)\r
ORDER BY [Cost] DESC\r
`,ln=`EVALUATE\r
ROW(\r
    "Cost", [Foundry Cost],\r
    "Input Cost", [Foundry Input Cost],\r
    "Output Cost", [Foundry Output Cost],\r
    "Output Share", [Foundry Output Cost Share %],\r
    "Tokens M", [Foundry Tokens (M)],\r
    "Cost Per 1M Tokens", [Foundry Cost per 1M Tokens],\r
    "AI Requests", [AI Requests],\r
    "Tokens Per Request", [Tokens per Request],\r
    "Daily Run Rate", [Foundry Daily Run Rate],\r
    "Cost Per Month", [Foundry Cost /mo],\r
    "Days Observed", [Foundry Days Observed],\r
    "PTU Verdict", [PTU Verdict]\r
)\r
`,un=$t,dn=Qt,fn={"[Solution Rows]":{name:`Solution Rows`,displayName:`Solution rows`,format:`#,0`},"[Solution Currencies]":{name:`Solution Currencies`,displayName:`Solution currencies`},"[Foundry Rows]":{name:`Foundry Rows`,displayName:`Foundry rows`,format:`#,0`},"[Foundry Currency]":{name:`Foundry Currency`,displayName:`Foundry currency`}};function pn(){return{connection:`cc`,filters:_,query:an,columnMetadata:fn}}function mn(e){return(d(e,`[Solution Rows]`)??0)>0?{kind:`solution`,currencies:(r(e,`[Solution Currencies]`)??``).split(`|`).map(e=>e.trim()).filter(e=>e!==``)}:(d(e,`[Foundry Rows]`)??0)>0?{kind:`foundry`,currency:r(e,`[Foundry Currency]`)}:{kind:`none`}}var hn={"[Selected Cost]":{name:`Selected Cost`,displayName:`Azure cost`,format:l},"[Model Share]":{name:`Model Share`,displayName:`Model share`,format:s},"[Supporting Cost]":{name:`Supporting Cost`,displayName:`Supporting cost`,format:l},"[AI Requests]":{name:`AI Requests`,displayName:`AI requests`,format:`#,0`},"[Tagged Allocation]":{name:`Tagged Allocation`,displayName:`Tagged allocation`,format:s},"[Tokens M]":{name:`Tokens M`,displayName:`Tokens (M)`,format:u},"[Speech Hours]":{name:`Speech Hours`,displayName:`Speech hours`,format:u},"[Document Pages]":{name:`Document Pages`,displayName:`Document pages`,format:`#,0`},"[Generated Images]":{name:`Generated Images`,displayName:`Generated images`,format:`#,0`},"[Cost Per 1M Tokens]":{name:`Cost Per 1M Tokens`,displayName:`Cost per 1M tokens`,format:l},"[Spend Context]":{name:`Spend Context`,displayName:`Spend context`}};function gn(){return{connection:`cc`,filters:y,query:rn,columnMetadata:hn}}var _n={"[Usage Date]":{name:`Usage Date`,displayName:`Day`},"[Component]":{name:`Component`,displayName:`Component`},"[Component Sort]":{name:`Component Sort`,displayName:`Component sort`,format:`#,0`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l}};function vn(){return{connection:`cc`,filters:y,query:tn,columnMetadata:_n,vegaLiteSpec:un}}var yn={"[Item]":{name:`Item`,displayName:`Service`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l}};function bn(){return{connection:`cc`,filters:y,query:en,columnMetadata:yn,vegaLiteSpec:dn}}var xn={"[Resource]":{name:`Resource`,displayName:`Resource`},"[Application]":{name:`Application`,displayName:`Application`},"[Service]":{name:`Service`,displayName:`Service`},"[Department Tag]":{name:`Department Tag`,displayName:`Department tag`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l}};function Sn(){return{connection:`cc`,filters:y,query:nn,columnMetadata:xn}}var Cn={"[Cost]":{name:`Cost`,displayName:`Foundry cost`,format:l},"[Input Cost]":{name:`Input Cost`,displayName:`Input tokens`,format:l},"[Output Cost]":{name:`Output Cost`,displayName:`Output tokens`,format:l},"[Output Share]":{name:`Output Share`,displayName:`Output share`,format:s},"[Tokens M]":{name:`Tokens M`,displayName:`Tokens (M)`,format:u},"[Cost Per 1M Tokens]":{name:`Cost Per 1M Tokens`,displayName:`Cost per 1M tokens`,format:l},"[AI Requests]":{name:`AI Requests`,displayName:`AI requests`,format:`#,0`},"[Tokens Per Request]":{name:`Tokens Per Request`,displayName:`Tokens per request`,format:`#,0`},"[Daily Run Rate]":{name:`Daily Run Rate`,displayName:`Daily run rate`,format:l},"[Cost Per Month]":{name:`Cost Per Month`,displayName:`Cost per month`,format:l},"[Days Observed]":{name:`Days Observed`,displayName:`Days observed`,format:`#,0`},"[PTU Verdict]":{name:`PTU Verdict`,displayName:`Provisioned capacity`}};function wn(){return{connection:`cc`,filters:y,query:ln,columnMetadata:Cn}}function Tn(){return{connection:`cc`,filters:y,query:sn,columnMetadata:_n,vegaLiteSpec:un}}var En={"[Item]":{name:`Item`,displayName:`Model`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l},"[Tokens M]":{name:`Tokens M`,displayName:`Tokens (M)`,format:u}};function Dn(){return{connection:`cc`,filters:y,query:on,columnMetadata:En,vegaLiteSpec:dn}}var On={"[Resource]":{name:`Resource`,displayName:`Resource`},"[Resource Group]":{name:`Resource Group`,displayName:`Resource group`},"[Model]":{name:`Model`,displayName:`Model`},"[Department Tag]":{name:`Department Tag`,displayName:`Department tag`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l},"[Tokens M]":{name:`Tokens M`,displayName:`Tokens (M)`,format:u}};function kn(){return{connection:`cc`,filters:y,query:cn,columnMetadata:On}}var An=`EVALUATE\r
VAR __Date = MAX('Foundry Resources'[SnapshotDate])\r
VAR __Foundry = FILTER('Foundry Resources', 'Foundry Resources'[SnapshotDate] = __Date)\r
VAR __Accounts = FILTER(__Foundry, NOT ('Foundry Resources'[IsProject] = TRUE()))\r
VAR __Spend =\r
    FILTER(\r
        ADDCOLUMNS(\r
            FILTER(\r
                VALUES('AzureSolutionSpend'[ResourceId]),\r
                CONTAINSSTRING('AzureSolutionSpend'[ResourceId], "/providers/microsoft.cognitiveservices/")\r
                    || CONTAINSSTRING('AzureSolutionSpend'[ResourceId], "/providers/microsoft.machinelearningservices/")\r
            ),\r
            "@Id", LOWER('AzureSolutionSpend'[ResourceId]),\r
            "@Cost", [Azure Selected Cost]\r
        ),\r
        NOT ISBLANK([@Cost])\r
    )\r
VAR __Covered = CALCULATETABLE(VALUES('AzureSolutionSpend'[SubscriptionId]), REMOVEFILTERS('AzureSolutionSpend'[Currency]))\r
RETURN\r
    SELECTCOLUMNS(\r
        GENERATE(\r
            __Accounts,\r
            VAR __Id = LOWER('Foundry Resources'[ResourceId])\r
            VAR __Projects =\r
                COUNTROWS(\r
                    FILTER(\r
                        __Foundry,\r
                        'Foundry Resources'[IsProject] = TRUE() && LOWER('Foundry Resources'[AccountId]) = __Id\r
                    )\r
                )\r
            VAR __Cost = SUMX(FILTER(__Spend, [@Id] = __Id || LEFT([@Id], LEN(__Id) + 1) = __Id & "/"), [@Cost])\r
            RETURN ROW("@Projects", __Projects + 0, "@Cost", __Cost)\r
        ),\r
        "Resource", 'Foundry Resources'[ResourceName],\r
        "Kind", IF('Foundry Resources'[Kind] = "", 'Foundry Resources'[ResourceType], 'Foundry Resources'[Kind]),\r
        "Resource Group", 'Foundry Resources'[ResourceGroup],\r
        "Subscription", 'Foundry Resources'[SubscriptionId],\r
        "Projects", [@Projects],\r
        "Network", IF('Foundry Resources'[PublicNetwork] = TRUE(), "Public", "Private"),\r
        "Cost Export", IF('Foundry Resources'[SubscriptionId] IN __Covered, "Covered", "Not covered"),\r
        "Cost", [@Cost]\r
    )\r
ORDER BY [Cost] DESC, [Resource] ASC\r
`,jn={"[Resource]":{name:`Resource`,displayName:`Foundry resource`},"[Kind]":{name:`Kind`,displayName:`Kind`},"[Resource Group]":{name:`Resource Group`,displayName:`Resource group`},"[Subscription]":{name:`Subscription`,displayName:`Subscription`},"[Projects]":{name:`Projects`,displayName:`Projects`,format:`#,0`},"[Network]":{name:`Network`,displayName:`Network`},"[Cost Export]":{name:`Cost Export`,displayName:`Cost export`},"[Cost]":{name:`Cost`,displayName:`Cost`,format:l}};function Mn(){return{connection:`cc`,filters:y,query:An,columnMetadata:jn}}function Nn(e){if(!e||e.rows.length===0)return;let t=t=>e.columns.findIndex(e=>e.name===t),[n,r,i,a,o]=[t(`Projects`),t(`Network`),t(`Cost Export`),t(`Cost`),t(`Subscription`)],s=e.rows.filter(e=>e[i]===`Not covered`);return{accounts:e.rows.length,projects:e.rows.reduce((e,t)=>e+(Number(t[n])||0),0),publicNetwork:e.rows.filter(e=>e[r]===`Public`).length,cost:e.rows.reduce((e,t)=>e+(Number(t[a])||0),0),uncoveredSubscriptions:[...new Set(s.map(e=>String(e[o]??``)).filter(Boolean))].sort(),uncoveredAccounts:s.length}}var Pn={title:`Foundry inventory isn't loaded`,description:`Turn on Azure Resource Graph in the installer to see the cost of each Foundry account and project, and the subscriptions the cost export misses. It fills in after the next load and model refresh.`};function Fn(e,t){if(e.length===0)return;let n=e.length<=3?`: ${e.join(`, `)}`:``;return`${t} Foundry ${t===1?`resource sits`:`resources sit`} in ${e.length} ${e.length===1?`subscription`:`subscriptions`} the Azure cost export doesn't cover${n}. Add ${e.length===1?`it`:`them`} to the export's scope to see what ${t===1?`it costs`:`they cost`}.`}var In=`EVALUATE\r
VAR ServiceRows =\r
    SELECTCOLUMNS(\r
        TOPN(250, 'Copilot Cost Service Usage', 'Copilot Cost Service Usage'[Usage Date], DESC, 'Copilot Cost Service Usage'[Service], ASC, 'Copilot Cost Service Usage'[Unit], ASC),\r
        "Part", "Service",\r
        "As Of", 'Copilot Cost Service Usage'[Usage Date],\r
        "Category", 'Copilot Cost Service Usage'[Service],\r
        "Unit", 'Copilot Cost Service Usage'[Unit],\r
        "Consumed", 'Copilot Cost Service Usage'[Consumed Quantity],\r
        "Purchased", BLANK(),\r
        "Remaining", BLANK()\r
    )\r
VAR FundingRows =\r
    SELECTCOLUMNS(\r
        TOPN(250, 'Copilot Cost Funding Usage', 'Copilot Cost Funding Usage'[Usage Month], DESC, 'Copilot Cost Funding Usage'[Funding Class], ASC, 'Copilot Cost Funding Usage'[Unit], ASC),\r
        "Part", "Funding",\r
        "As Of", 'Copilot Cost Funding Usage'[Usage Month],\r
        "Category", 'Copilot Cost Funding Usage'[Funding Class],\r
        "Unit", 'Copilot Cost Funding Usage'[Unit],\r
        "Consumed", 'Copilot Cost Funding Usage'[Consumed Quantity],\r
        "Purchased", BLANK(),\r
        "Remaining", BLANK()\r
    )\r
VAR BalanceRows =\r
    SELECTCOLUMNS(\r
        TOPN(250, 'Copilot Cost Balance', 'Copilot Cost Balance'[Snapshot At], DESC, 'Copilot Cost Balance'[Billing Method], ASC, 'Copilot Cost Balance'[Unit], ASC),\r
        "Part", "Balance",\r
        "As Of", 'Copilot Cost Balance'[Snapshot At],\r
        "Category", 'Copilot Cost Balance'[Billing Method],\r
        "Unit", 'Copilot Cost Balance'[Unit],\r
        "Consumed", 'Copilot Cost Balance'[Consumed Quantity],\r
        "Purchased", 'Copilot Cost Balance'[Purchased Quantity],\r
        "Remaining", 'Copilot Cost Balance'[Remaining Quantity]\r
    )\r
RETURN\r
    UNION(ServiceRows, FundingRows, BalanceRows)\r
`,Ln=[`Service`,`Funding`,`Balance`],Rn={"[As Of]":{name:`As Of`,displayName:`Date`},"[Category]":{name:`Category`,displayName:`Category`},"[Unit]":{name:`Unit`,displayName:`Unit`},"[Consumed]":{name:`Consumed`,displayName:`Consumed`,format:`#,##0.00`},"[Purchased]":{name:`Purchased`,displayName:`Purchased`,format:`#,##0.00`},"[Remaining]":{name:`Remaining`,displayName:`Remaining`,format:`#,##0.00`}};function zn(){return{connection:`cc`,filters:g(`Cost Management reports tenant-wide aggregates at separate daily, monthly and snapshot grains.`),query:In,columnMetadata:Rn}}var Bn=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        CALCULATETABLE(\r
            SUMMARIZECOLUMNS(\r
                'Chat + Agent Interactions (Audit Logs)'[AgentName],\r
                "@Sessions", [Observed Agent Sessions],\r
                "@Hours", [Expert Equivalent Hours],\r
                "@Value", [AI Assisted Value]\r
            ),\r
            KEEPFILTERS('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)] = "Agents")\r
        ),\r
        NOT ISBLANK('Chat + Agent Interactions (Audit Logs)'[AgentName]) && [@Sessions] > 0\r
    ),\r
    "Agent", 'Chat + Agent Interactions (Audit Logs)'[AgentName],\r
    "Sessions", [@Sessions],\r
    "Hours", [@Hours],\r
    "Value", [@Value]\r
)\r
ORDER BY [Value] DESC, [Agent] ASC\r
`,Vn=`EVALUATE\r
SELECTCOLUMNS(\r
    FILTER(\r
        SUMMARIZECOLUMNS(\r
            'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
            'Chat + Agent Interactions (Audit Logs)'[Environment],\r
            'Effort Scenario'[Scenario],\r
            "@Hours", [Expert Equivalent Hours],\r
            "@Value", [AI Assisted Value]\r
        ),\r
        NOT ISBLANK('Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)])\r
    ),\r
    "Source", 'Chat + Agent Interactions (Audit Logs)'[Agent Filter (Normalized)],\r
    "Licence", 'Chat + Agent Interactions (Audit Logs)'[Environment],\r
    "Scenario", 'Effort Scenario'[Scenario],\r
    "Hours", [@Hours],\r
    "Value", [@Value]\r
)\r
ORDER BY [Source] ASC, [Licence] ASC, [Scenario] ASC\r
`,Hn=`EVALUATE\r
ROW(\r
    "First Date", FORMAT(MIN('Chat + Agent Interactions (Audit Logs)'[ActivityDate]), "yyyy-MM-dd"),\r
    "Last Date", FORMAT(MAX('Chat + Agent Interactions (Audit Logs)'[ActivityDate]), "yyyy-MM-dd"),\r
    "Licensed Users", [Total Licensed Users],\r
    "Currency Symbol", [Currency Symbol Value]\r
)\r
`,Un={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,encoding:{y:{field:`Pair`,type:`nominal`,title:null,sort:{field:`Sort`,op:`min`,order:`ascending`},axis:{labelLimit:240}}},layer:[{transform:[{filter:`isValid(datum.Cost) && isValid(datum.Value)`}],mark:{type:`rule`,strokeWidth:3,opacity:.35,color:`#8a8886`},encoding:{x:{field:`Cost`,type:`quantitative`,title:null,axis:{labelExpr:`'__CURRENCY__' + compactFormat(datum.value, '#,0')`}},x2:{field:`Value`}}},{transform:[{fold:[`Cost`,`Value`],as:[`Key`,`Amount`]},{filter:`isValid(datum.Amount)`},{calculate:`datum.Key === 'Cost' ? 'Cost' : 'Estimated value'`,as:`Measure`},{calculate:`'__CURRENCY__' + format(datum.Amount, ',.0f')`,as:`Amount Label`},{calculate:`isValid(datum.Return) ? format(datum.Return, '.1f') + '×' : '—'`,as:`Return Label`}],mark:{type:`circle`,size:160,opacity:1},encoding:{x:{field:`Amount`,type:`quantitative`,title:null,axis:{labelExpr:`'__CURRENCY__' + compactFormat(datum.value, '#,0')`}},color:{field:`Measure`,type:`nominal`,title:null,sort:[`Cost`,`Estimated value`],legend:{orient:`top`,direction:`horizontal`}},tooltip:[{field:`Pair`,type:`nominal`,title:`Set against`},{field:`Measure`,type:`nominal`,title:`Figure`},{field:`Amount Label`,type:`nominal`,title:`Amount`},{field:`Return Label`,type:`nominal`,title:`Return`}]}}]},Wn=[`Conservative`,`Typical`,`Optimistic`],Gn={"[First Date]":{name:`First Date`,displayName:`First date`},"[Last Date]":{name:`Last Date`,displayName:`Last date`},"[Licensed Users]":{name:`Licensed Users`,displayName:`Licensed users`,format:`#,0`},"[Currency Symbol]":{name:`Currency Symbol`,displayName:`Currency symbol`}};function Kn(){return{connection:`vl`,query:Hn,columnMetadata:Gn}}var qn={"[Source]":{name:`Source`,displayName:`Activity`},"[Licence]":{name:`Licence`,displayName:`Licence`},"[Scenario]":{name:`Scenario`,displayName:`Scenario`},"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:u},"[Value]":{name:`Value`,displayName:`Estimated value`,format:`#,0`}};function Jn(){return{connection:`vl`,query:Vn,columnMetadata:qn}}var Yn={"[Agent]":{name:`Agent`,displayName:`Agent`},"[Sessions]":{name:`Sessions`,displayName:`Sessions`,format:`#,0`},"[Hours]":{name:`Hours`,displayName:`Expert-equivalent hours`,format:u},"[Value]":{name:`Value`,displayName:`Estimated value`,format:`#,0`}};function Xn(){return{connection:`vl`,query:Bn,columnMetadata:Yn}}function Zn(e,t){if(!e||!t)return;let n=e.from>t.from?e.from:t.from,r=e.to<t.to?e.to:t.to;return n<=r?{from:n,to:r}:void 0}function k(e,t){return Math.round((Date.parse(`${t}T00:00:00Z`)-Date.parse(`${e}T00:00:00Z`))/864e5)}function A(e){return k(e.from,e.to)+1}function j(e,t){return new Date(Date.parse(`${e}T00:00:00Z`)+t*864e5).toISOString().slice(0,10)}var Qn=`2023-01-01`;function $n(e,t=Qn){if(!e)return;let n=e=>(e%7+7)%7,r=n(k(t,e.from)),i=r===0?e.from:j(e.from,7-r),a=j(e.to,-n(k(t,e.to)-6));return i<=a?{from:i,to:a}:void 0}function er(e){return A(e)/7}var tr=365.25/12;function M(e){return A(e)/tr}function nr(e,t,n){return e*t*M(n)}function rr(e){return/^(\$|US\$|USD)$/i.test(e.trim())}function ir(e,t,n){if(e!==void 0)return rr(t)?e:n===void 0?void 0:e*n}function N(e,t){return e.columns.findIndex(e=>e.name===t)}function P(e,t){let n=t<0?void 0:e[t];return typeof n==`number`&&Number.isFinite(n)?n:void 0}function F(e,t){let n=t<0?void 0:e[t];return typeof n==`string`&&n.trim()!==``?n:void 0}var I=`Unlicensed Copilot Chat`;function ar(e,t=`Value`){let n=new Map;if(!e)return n;let[r,i,a,o]=[`Source`,`Licence`,`Scenario`,t].map(t=>N(e,t));for(let t of e.rows){let e=F(t,r),s=F(t,a);if(!e||!s||!Wn.includes(s))continue;let c=e===`Copilot`&&F(t,i)===`Unlicensed`?I:e,l=n.get(c)??{},u=P(t,o);u!==void 0&&(l[s]=(l[s]??0)+u),n.set(c,l)}return n}function L(e,t){let n;for(let[r,i]of e){if(r===`Unlicensed Copilot Chat`)continue;let e=i[t];e!==void 0&&(n=(n??0)+e)}return n}function R(e){let t=e.filter(e=>e!==void 0);return t.length===0?void 0:t.reduce((e,t)=>e+t,0)}function z(e,t){return e===void 0||t===void 0||t<=0?void 0:e/t}function B(e,t){return e===void 0||!t?void 0:e/t}function or(e,t,n,r){let i=R([t.studio,t.cowork]),a=t.licences===void 0?void 0:R([t.licences,i]),o=L(e,n),s=z(o,a);return{value:o,unlicensedChat:e.get(I)?.[n],cost:a,credits:i,ratio:s,low:z(L(e,`Conservative`),a),high:z(L(e,`Optimistic`),a),breakEvenRate:s===void 0||s<=0?void 0:r/s}}var V=`Cowork`;function sr(e,t,n,r,i){let a=e.get(V),o=a?.[r],s=t.get(V)?.[r];return{weeks:i,hours:s,value:o,cost:n,ratio:z(o,n),low:z(a?.Conservative,n),high:z(a?.Optimistic,n),hoursPerWeek:B(s,i),valuePerWeek:B(o,i),costPerWeek:B(n,i),breakEvenRate:n===void 0||s===void 0||s<=0?void 0:n/s}}var cr=[{id:`licences`,cost:`Microsoft 365 Copilot licences`,source:`Copilot`,value:`Licensed users' Copilot`,chart:`Licences → Licensed users' Copilot`},{id:`studio`,cost:`Copilot Studio credits`,source:`Agents`,value:`Agents`,chart:`Studio credits → Agents`},{id:`cowork`,cost:`Cowork credits`,source:V,value:`Cowork`,chart:`Cowork credits → Cowork`}];function lr(e,t,n,r){return cr.filter(e=>r.includes(e.id)).map(r=>{let i=t[r.id],a=e.get(r.source)?.[n];return{id:r.id,cost:i,value:a,ratio:z(a,i)}})}function ur(e){return{columns:[{name:`Pair`,displayName:`Pair`},{name:`Cost Line`,displayName:`Cost`},{name:`Cost`,displayName:`Cost`,format:`#,0`},{name:`Set Against`,displayName:`Set against`},{name:`Value`,displayName:`Estimated value`,format:`#,0`},{name:`Return`,displayName:`Return`,format:`0.0`},{name:`Sort`,displayName:`Order`,format:`#,0`}],rows:e.map((e,t)=>{let n=cr.find(t=>t.id===e.id);return[n.chart,n.cost,e.cost??null,n.value,e.value??null,e.ratio??null,t]})}}function dr(e){if(!e)return[];let[t,n,r]=[`Agent`,`Sessions`,`Value`].map(t=>N(e,t));return e.rows.flatMap(e=>{let i=F(e,t);return i?[{name:i,sessions:P(e,n),value:P(e,r)}]:[]})}function fr(e){if(!e)return[];let[t,n]=[`Agent`,`Credits Used`].map(t=>N(e,t));return e.rows.flatMap(e=>{let r=F(e,t),i=P(e,n);return r&&i!==void 0?[{name:r,credits:i}]:[]})}function pr(e){return e.trim().replace(/\s+/g,` `).toLowerCase()}function mr(e,t,n){let r=new Map(e.map(e=>[pr(e.name),e])),i=t.reduce((e,t)=>e+t.credits,0),a=[],o=[];for(let e of t){let t=r.get(pr(e.name));if(!t){o.push(e.name);continue}let s=i>0?e.credits/i:0,c=n===void 0?void 0:n*s;a.push({name:t.name,share:s,cost:c,sessions:t.sessions,value:t.value,ratio:z(t.value,c)})}return a.sort((e,t)=>(t.value??0)-(e.value??0)||e.name.localeCompare(t.name)),{lines:a,unmatched:o,total:t.length}}function hr(e,t=15){if(e.length<=t)return[...e];let n=e.slice(t),r=e=>n.some(t=>e(t)!==void 0)?n.reduce((t,n)=>t+(e(n)??0),0):void 0,i=r(e=>e.cost),a=r(e=>e.value);return[...e.slice(0,t),{name:`Other (${n.length.toLocaleString(`en-US`)})`,share:r(e=>e.share)??0,cost:i,sessions:r(e=>e.sessions),value:a,ratio:z(a,i)}]}function gr(e){return{columns:[{name:`Pair`,displayName:`Agent`},{name:`Share`,displayName:`Share of credits`,format:s},{name:`Cost`,displayName:`Allocated cost`,format:l},{name:`Sessions`,displayName:`Sessions`,format:`#,0`},{name:`Value`,displayName:`Estimated value`,format:`#,0`},{name:`Return`,displayName:`Return`,format:`0.0`},{name:`Sort`,displayName:`Order`,format:`#,0`}],rows:e.map((e,t)=>[e.name,e.share,e.cost??null,e.sessions??null,e.value??null,e.ratio??null,t])}}function _r(e){let t=e.replace(/['"\\]/g,``);return JSON.parse(JSON.stringify(Un).replaceAll(`__CURRENCY__`,t))}var vr=`EVALUATE\r
SUMMARIZECOLUMNS(\r
    ROLLUPADDISSUBTOTAL(\r
        'Chat + Agent Interactions (Audit Logs)'[Cowork Task Category], "Is Grand Total"\r
    ),\r
    "Activity Share", [Activity Share],\r
    "Expert Equivalent Hours", [Expert Equivalent Hours],\r
    "AI Assisted Value", [AI Assisted Value]\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    [AI Assisted Value] DESC\r
`,yr={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Expert Equivalent Hours Per Week`,type:`quantitative`,stack:null,title:`Expert-equivalent hours per week`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},tooltip:[{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:`Cowork task`},{field:`Expert Equivalent Hours Per Week`,type:`quantitative`,title:`Hours per week`,format:`,.1f`},{field:`AI Assisted Value Per Week`,type:`quantitative`,title:`Value per week`,format:`,.0f`},{field:`Activity Share`,type:`quantitative`,title:`Activity share`,format:`.1%`}]}},br=`EVALUATE\r
SUMMARIZECOLUMNS(\r
    ROLLUPADDISSUBTOTAL(\r
        'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Group], "Is Grand Total",\r
        'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Category], "Is Group Total"\r
    ),\r
    "Activity Share", [Activity Share],\r
    "Expert Equivalent Hours Per Week", [Expert Equivalent Hours Per Week],\r
    "AI Assisted Value Per Week", [AI Assisted Value Per Week]\r
)\r
ORDER BY\r
    [Is Grand Total] DESC,\r
    'Chat + Agent Interactions (Audit Logs)'[Task Breakdown Group] ASC,\r
    [Is Group Total] DESC,\r
    [AI Assisted Value Per Week] DESC\r
`,xr={$schema:`https://vega.github.io/schema/vega-lite/v5.json`,width:`container`,height:`container`,mark:{type:`bar`,cornerRadiusEnd:2},encoding:{y:{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:null,sort:`-x`,axis:{labelLimit:240}},x:{field:`Expert Equivalent Hours Per Week`,type:`quantitative`,stack:null,title:`Expert-equivalent hours per week`,axis:{labelExpr:`compactFormat(datum.value, '#,0')`}},color:{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Group`,type:`nominal`,title:`Task Category`,legend:{orient:`top`,direction:`horizontal`,symbolLimit:20,columns:3,labelLimit:260}},tooltip:[{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,type:`nominal`,title:`Task Breakdown`},{field:`Chat + Agent Interactions (Audit Logs)Task Breakdown Group`,type:`nominal`,title:`Task Category`},{field:`Expert Equivalent Hours Per Week`,type:`quantitative`,title:`Hours per week`,format:`,.1f`},{field:`AI Assisted Value Per Week`,type:`quantitative`,title:`Value per week`,format:`,.0f`},{field:`Activity Share`,type:`quantitative`,title:`Activity share`,format:`.1%`}]}},H=`Chat + Agent Interactions (Audit Logs)Task Breakdown Group`,U=`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`,Sr=`Chat + Agent Interactions (Audit Logs)Cowork Task Category`,W=`Activity Share`,G=`Expert Equivalent Hours Per Week`,K=`AI Assisted Value Per Week`,Cr=`Expert Equivalent Hours`,wr=`AI Assisted Value`,q=`Is Grand Total`,Tr=`Is Group Total`,J=`Task`,Er={disableCategoricalScroll:!0,disableLegendTruncation:!0},Y={name:W,displayName:`Activity share`,format:s},Dr={name:G,displayName:`Expert-equivalent hours per week`,format:u},Or={name:K,displayName:`Assisted value per week`,format:`#,0`},kr={"Chat + Agent Interactions (Audit Logs)[Task Breakdown Group]":{name:H,displayName:`Task Category`},"Chat + Agent Interactions (Audit Logs)[Task Breakdown Category]":{name:U,displayName:`Task Breakdown`},"[Is Grand Total]":{name:q},"[Is Group Total]":{name:Tr},"[Activity Share]":Y,"[Expert Equivalent Hours Per Week]":Dr,"[AI Assisted Value Per Week]":Or},Ar={"Chat + Agent Interactions (Audit Logs)[Cowork Task Category]":{name:Sr,displayName:`Cowork task`},"[Is Grand Total]":{name:q},"[Activity Share]":Y,"[Expert Equivalent Hours]":{name:Cr,displayName:`Expert-equivalent hours`,format:u},"[AI Assisted Value]":{name:wr,displayName:`Assisted value`,format:`#,0`}};function jr({cowork:e=!1}={}){return e?{connection:`vl`,query:vr,columnMetadata:Ar,capabilities:Er,vegaLiteSpec:yr}:{connection:`vl`,query:br,columnMetadata:kr,capabilities:Er,vegaLiteSpec:xr}}var X=[W,G,K];function Z(e){return typeof e==`string`&&e.trim()!==``?e:void 0}function Mr(e){let t=new Map(e.columns.map((e,t)=>[e.name,t])),n=(e,n)=>{let r=t.get(n);return r===void 0?void 0:e[r]},r=e=>Object.fromEntries(X.map(t=>[t,n(e,t)])),i=new Map,a=new Map,o,s=[];for(let t of e.rows){if(n(t,q)===!0){o=t;continue}let e=Z(n(t,H));if(!e)continue;if(n(t,Tr)===!0){i.set(e,{_id:`group:${e}`,[J]:e,...r(t)});continue}let c=Z(n(t,`Chat + Agent Interactions (Audit Logs)Task Breakdown Category`))??`Not classified`,l=a.get(e)??[];l.push({_id:`task:${e}/${c}`,[J]:c,...r(t)}),a.set(e,l),s.push([e,c,...X.map(e=>n(t,e))])}let c=[...i.values()].map(e=>{let t=a.get(e.Task)??[];return t.length>0?{...e,_children:t}:e}),l=X.map(e=>t.get(e)).map(t=>t===void 0?void 0:e.columns[t]),u=[{name:H,displayName:`Task Category`},{name:U,displayName:`Task Breakdown`},...X.map((e,t)=>l[t]??{name:e})];return{rows:c,total:o?{columns:[{name:J},...X.map((e,t)=>l[t]??{name:e})],rows:[[`Total`,...X.map(e=>n(o,e))]]}:void 0,tasks:{columns:u,rows:s}}}var Nr=`Cowork`;function Pr(e,t){let n=new Map(e.columns.map((e,t)=>[e.name,t])),r=(e,t)=>{let r=n.get(t);return r===void 0?void 0:e[r]},i=e=>B(typeof e==`number`&&Number.isFinite(e)?e:void 0,t)??null,a=e=>[r(e,`Activity Share`)??null,i(r(e,Cr)),i(r(e,wr))],o=[],s=[],c;for(let t of e.rows){if(r(t,q)===!0){c=[`Total`,...a(t)];continue}let e=Z(r(t,`Chat + Agent Interactions (Audit Logs)Cowork Task Category`))??`Not classified`,n=a(t);o.push({_id:`task:${Nr}/${e}`,[J]:e,...Object.fromEntries(X.map((e,t)=>[e,n[t]]))}),s.push([Nr,e,...n])}let l=[Y,Dr,Or];return{rows:o,total:c?{columns:[{name:J},...l],rows:[c]}:void 0,tasks:{columns:[{name:H,displayName:`Task Category`},{name:U,displayName:`Cowork task`},...l],rows:s}}}var Q=o.filter(e=>e!==`dateRange`&&e!==`organizations`),Fr=Q.filter(e=>e!==`audience`),$=i(t().semanticModels,`cc`),Ir={connection:``,query:``};function Lr(e,t,n,r){return e?t.error===void 0?t.loaded?n?{kind:`ready`}:{kind:`apart`,held:r}:{kind:`loading`}:{kind:`error`,message:t.error}:{kind:`off`}}function Rr(e,t,n){return e.kind===`ready`?t:e.kind===`loading`?void 0:n}function zr(e){let t=er(e);return`${ae(t,`whole`)} whole ${t===1?`week`:`weeks`}: ${m(e.from,e.to)}`}function Br(e){let t=Kn(),n=e?t:{...t,query:``},r=S(n,[],Q),i=S(n,[],Fr),a=e?T(i.row?.[`[First Date]`]):void 0,o=e?T(r.row?.[`[Last Date]`]):void 0,s=(0,C.useMemo)(()=>a&&o?{from:a,to:o}:void 0,[a,o]),c=ct(),l=pe($&&e?c:{...c,...Ir}),u=e?T(l.row?.[`[First Week]`]):void 0,d=e?T(l.row?.[`[Last Week]`]):void 0,f=(0,C.useMemo)(()=>u&&d?{from:u,to:j(d,6)}:void 0,[u,d]),p=(0,C.useMemo)(()=>Zn(s,f),[s,f]),m=Lr($,l,p,f),h=Rr(m,p,s),g=(0,C.useMemo)(()=>e?$n(h,u??`2023-01-01`):void 0,[e,h,u]),_=e?r.error??i.error:void 0;return{activity:s,held:f,credits:m,basis:h,weeks:g,dataTo:o,loaded:!e||_!==void 0||r.loaded&&i.loaded&&m.kind!==`loading`,error:_,refetch:()=>{e&&(r.refetch(),i.refetch(),$&&l.refetch())}}}export{Dn as $,ur as A,He as At,Wn as B,pe as Bt,Jn as C,Be as Ct,mr as D,Le as Dt,nr as E,T as Et,A as F,we as Ft,Nn as G,zn as H,fe as Ht,M as I,Ee as It,bn as J,Fn as K,er as L,De as Lt,fr as M,Ve as Mt,dr as N,Se as Nt,Zn as O,Pe as Ot,ar as P,be as Pt,pn as Q,ir as R,ke as Rt,Xn as S,Ge as St,Kn as T,ze as Tt,Pn as U,le as Ut,Ln as V,de as Vt,Mn as W,ue as Wt,Sn as X,vn as Y,gn as Z,j as _,it as _t,Rr as a,zt as at,sr as b,Ke as bt,Br as c,Xt as ct,U as d,Yt as dt,Tn as et,J as f,Zt as ft,jr as g,nt as gt,Mr as h,ut as ht,Ir as i,Kt as it,B as j,Ue as jt,lr as k,We as kt,W as l,Pt as lt,Pr as m,_t as mt,Q as n,wn as nt,Lr as o,Vt as ot,K as p,Lt as pt,mn as q,Fr as r,Wt as rt,zr as s,Ut as st,$ as t,kn as tt,G as u,It as ut,gr as v,ot as vt,_r as w,Ie as wt,$n as x,Me as xt,or as y,vt as yt,hr as z,Oe as zt};