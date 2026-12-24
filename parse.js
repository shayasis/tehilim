// Turns the family's WhatsApp message into the site's data.
{
const T=[[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']];
const gem=n=>{let s='';if(n>=100){s='ק';n-=100}if(n===15)return s+'טו';if(n===16)return s+'טז';for(const[v,l]of T)while(n>=v){s+=l;n-=v}return s};
const V={};for(let i=1;i<=150;i++)V[gem(i)]=i;
const num=t=>{if(/^\d+$/.test(t))return +t>=1&&+t<=150?+t:0;return V[t.replace(/["']/g,'')]||0};
const DAYS={'ראשון':[1,29],'שני':[30,50],'שלישי':[51,72],'רביעי':[73,89],'חמישי':[90,106],'שישי':[107,119],'שבת':[120,150]};
const IDS={'פאני':'fani','רחלי':'racheli','נדבי':'nadavi','שיקה':'shika','עד (של שאולי)':'ad','רועי':'roi','רועי סולומון':'roi-solomon','יהונתן סלומון':'yehonatan','חן':'chen','אליה עסיס':'eliya-asis','קרין':'karin','נטלי':'natali','אליה נחום':'eliya-nachum','אורי':'uri'};
const REL=/^(סבתא רבתא|סבא רבא|סבתא|סבא|דודה|דוד|מור אבי|מרת אימי|מרת אמי|אבא|אמא|אבי|אימי|אמי|אחי|אחותי|בעלי|אשתי|חמי|חמותי|גיסי|גיסתי)\s*[-–]?\s*(?!בן |בת )(.+)$/;
const N=`(\\d{1,3}|[א-ת]{1,3}(?:"[א-ת]|')?)`;
const clean=l=>l.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufe0f\u200d]/g,'').replace(/[״“”„]|''/g,'"').replace(/[׳’‘`´]/g,"'").replace(/[*_~]/g,'').replace(/\p{Extended_Pictographic}|[\u{1f3fb}-\u{1f3ff}]/gu,'').replace(/[–—]/g,'-').replace(/\s+/g,' ').trim();
const name=s=>s.replace(/\./g,' ').replace(/\s+מ?פרק(?:ים)?\s*$/,'').replace(/[-:,]+\s*$/,'').replace(/^[-:,•\s]+/,'').replace(/\s+/g,' ').trim();
const read=l=>{
 l=l.replace(/\s*\(?כולל\)?\s*$/,'').replace(/[.,\s]+$/,'');
 let m=l.match(/^(.+?)(?:\s*[-:]\s*(?:ב?יום )?|\s+ב?יום )(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)$/);
 if(m){const n=name(m[1]);return n&&{n,a:DAYS[m[2]][0],b:DAYS[m[2]][1],d:m[2]==='שבת'?'יום שבת':'יום '+m[2]}}
 m=l.match(new RegExp(`^(.+?)[\\s\\-:]+(?:מ?פרק(?:ים)?\\s+)?מ?${N}\\s*(עד|-|\\s)\\s*(?:פרק\\s+)?${N}$`));
 if(m){const a=num(m[2]),b=num(m[4]),n=name(m[1]);
  const sure=/["'\d]/.test(m[2])&&/["'\d]/.test(m[4]);
  if(n&&a&&b&&(m[3]!==' '||sure)&&!/^(מ?פרק(?:ים)?)$/.test(n))return a<=b?{n,a,b}:{bad:'הטווח הפוך'}}
 m=l.match(new RegExp(`^(.+?)[\\s\\-:]+(מ?פרק\\s+)?${N}$`));
 if(m){const a=num(m[3]),n=name(m[1]);if(n&&a&&(m[2]||/["'\d]/.test(m[3])))return{n,a,b:a}}
 return null};
window.parseTehilim=text=>{
 const L=text.split(/\r?\n/).map(clean).filter(Boolean),out={hero:{r:'',n:''},ded:[],ill:[],people:[]},odd=[];let s='';
 for(let i=0;i<L.length;i++){const l=L[i];
  if(/^ו?לרפואה שלמה/.test(l)){s='ill';continue}
  if(/^(לע"נ|לעילוי נשמת(ם)?( ה?(יקרים|אהובים).*)?:?$)/.test(l)){s='ded';continue}
  if(/^\*?לעילוי נשמת /.test(l)&&!out.hero.n){const r=l.replace(/^לעילוי נשמת /,'');if(/ (בן|בת) /.test(r))out.hero={r:'',n:r};else if(/ (בן|בת) /.test(L[i+1]||''))out.hero={r,n:L[++i]};else out.hero={r:'',n:r};continue}
  if(/^ת\.?נ\.?צ/.test(l)){s='';continue}
  if(s&&/ (בן|בת) /.test(l)){if(s==='ded'){const m=l.match(REL);out.ded.push(m?{r:m[1],n:m[2]}:{r:'',n:l})}else out.ill.push({r:'',n:l});continue}
  if(/^(בתוך כלל|אם יש|חשוב|מי ש|"?\s*וְ?אָ?הַ?ב)/.test(l)||/[\u05b0-\u05bc]/.test(l)){s='';continue}
  const p=read(l);
  if(p&&!p.bad){s='';out.people.push(p)}
  else if(p||out.people.length||s)odd.push(l)}
 const seen={};for(const p of out.people){let id=IDS[p.n]||p.n.replace(/[^א-תa-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'');seen[id]=(seen[id]||0)+1;p.id=seen[id]>1?id+'-'+seen[id]:id}
 const warn=[];out.people.forEach((p,i)=>out.people.slice(i+1).forEach(q=>{const a=Math.max(p.a,q.a),b=Math.min(p.b,q.b);if(a<=b)warn.push(`${p.n} ו${q.n} חופפים: ${a===b?'פרק '+gem(a):'פרקים '+gem(a)+' עד '+gem(b)}`)}));
 return{data:out,odd,warn}};
}
