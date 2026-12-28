// 2027 lunar month boundaries and solar terms: Hong Kong Observatory.
// https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf
// All dates represent China Standard Time (UTC+8) calendar days.
const YEAR = 2027;
const MS = 86400000;
const boundaries = [[2026,12,9,11],[2027,1,8,12],[2027,2,6,1],[2027,3,8,2],[2027,4,7,3],[2027,5,6,4],[2027,6,5,5],[2027,7,4,6],[2027,8,2,7],[2027,9,1,8],[2027,9,30,9],[2027,10,29,10],[2027,11,28,11],[2027,12,28,12]].map(([y,m,d,l])=>({t:Date.UTC(y,m-1,d),l}));
const termDays=[[5,20],[4,19],[6,21],[5,20],[6,21],[6,21],[7,23],[8,23],[8,23],[8,23],[7,22],[7,22]];
const termNames=['小寒','大寒','立春','雨水','惊蛰','春分','清明','谷雨','立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至'];
const lunarMonth=['','正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'];
const lunarDay=['','初一','初二','初三','初四','初五','初六','初七','初八','初九','初十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十','廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'];
const fixed={'1-1':'元旦','5-1':'劳动节','10-1':'国庆节'};
const traditional={'1-1':'春节','1-15':'元宵节','2-2':'龙抬头','5-5':'端午节','7-7':'七夕','7-15':'中元节','8-15':'中秋节','9-9':'重阳节','12-8':'腊八节','12-23':'小年（北方）'};
const dayData=(m,d)=>{const t=Date.UTC(YEAR,m-1,d);const b=boundaries.findLast(x=>x.t<=t);const ld=(t-b.t)/MS+1;const weekday=new Date(t).getUTCDay();const termIndex=termDays[m-1].indexOf(d);const term=termIndex<0?'':termNames[(m-1)*2+termIndex];const festival=fixed[`${m}-${d}`]||traditional[`${b.l}-${ld}`]||((m===2&&d===5)?'除夕':'');return {y:YEAR,m,d,weekday,lm:b.l,ld,lunarMonth:lunarMonth[b.l],lunarDay:lunarDay[ld],lunar:ld===1?lunarMonth[b.l]:lunarDay[ld],term,festival};};
const calendar=Array.from({length:12},(_,i)=>Array.from({length:new Date(Date.UTC(YEAR,i+1,0)).getUTCDate()},(_,j)=>dayData(i+1,j+1)));
if(typeof module!=='undefined') module.exports={calendar,dayData,termDays,termNames,YEAR};
