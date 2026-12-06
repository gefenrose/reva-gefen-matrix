const page = `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fafbfc"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest" crossorigin="use-credentials"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="רבע"><meta name="apple-mobile-web-app-status-bar-style" content="default"><title>רבע — מקום למה שחשוב</title><style>
*{box-sizing:border-box}body{margin:0;background:#f7f6f2;color:#303830;font-family:Arial,sans-serif;font-size:18px}button,input,select,textarea{font:inherit}button,a,input,select,textarea{touch-action:manipulation}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #77678b;outline-offset:3px}header{max-width:1280px;margin:auto;padding:28px 32px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #dedfd7}.brand{display:flex;align-items:center;gap:12px;font-size:27px;font-weight:700}.mark{width:30px;height:30px;display:grid;grid-template-columns:1fr 1fr;gap:3px;transform:rotate(-8deg)}.mark i{background:#6d7a65;border-radius:3px}.mark i:nth-child(2){background:#b9b1c3}.mark i:nth-child(3){background:#c7b399}.mark i:nth-child(4){background:#d7d9d1}a{color:inherit}header a{font-size:16px}main{max-width:1280px;margin:auto;padding:42px 32px}.intro{display:flex;justify-content:space-between;align-items:center;gap:20px}h1{font-size:42px;letter-spacing:-1.5px;font-weight:500;margin:10px 0}p{line-height:1.6;color:#62685e}.eyebrow{font-size:15px;letter-spacing:1px;color:#6f7868}.primary{background:#404d3d;color:white;border:1px solid #404d3d;border-radius:12px;padding:14px 22px}.toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:30px 0 18px;flex-wrap:wrap}.filters{display:flex;gap:5px;background:#eaece5;border-radius:12px;padding:4px}.filters button{background:none;border:0;padding:10px 17px;color:#62685e;border-radius:9px}.filters .active{background:white;color:#303830;box-shadow:0 1px 4px #0000000d}input[type=search]{background:transparent;border:1px solid #d4d7ce;border-radius:10px;padding:12px;width:240px}.matrix{display:grid;grid-template-columns:1fr 1fr;gap:18px}.quadrant{border:1px solid var(--border);background:var(--bg);border-radius:18px;min-height:290px;padding:23px;display:flex;flex-direction:column}.qhead{display:flex;justify-content:space-between;gap:8px;align-items:start}.qhead h2{margin:4px 0 8px;font-size:24px;font-weight:500}.qhead small{font-size:15px;color:#62685e}.number{font-size:14px;color:#6a6e64;border:1px solid var(--border);border-radius:50%;padding:7px 10px}.tasks{padding:13px 0;flex:1}.empty{color:#747a70;font-size:17px;padding:20px 0}.add{border:0;background:transparent;color:#485442;text-align:right;padding:12px 0 0;border-top:1px solid var(--border)}.task{display:flex;align-items:center;gap:10px;background:#ffffffab;border:1px solid #ffffffc9;border-radius:10px;padding:12px;margin-bottom:8px}.check{flex-shrink:0;width:24px;height:24px;border:1px solid #a4aa9b;border-radius:50%;background:transparent;padding:0;color:#40513c}.edit{border:0;background:none;text-align:right;flex:1;min-width:0;color:inherit;padding:0;overflow-wrap:anywhere;line-height:1.45}.edit small{display:block;font-size:14px;color:#72766e;margin-top:4px}.done .edit{text-decoration:line-through;opacity:.6}.done .check{background:#64755c;color:white}.foot{display:flex;justify-content:space-between;gap:20px;font-size:15px;margin-top:24px;color:#73796e}.foot p{margin:0}dialog{border:1px solid #dcdfd5;border-radius:20px;width:min(520px,calc(100% - 28px));padding:28px;background:#fafbf7;color:#303830;max-height:90dvh;overflow:auto}dialog::backdrop{background:#26302766;backdrop-filter:blur(3px)}dialog h2{margin:0;font-size:27px;font-weight:500}.dialoghead{display:flex;justify-content:space-between;align-items:center;margin-bottom:22px}.close{border:0;background:none;font-size:30px;color:#60665b}label{display:block;margin:17px 0 7px;font-size:16px}form input,form select,form textarea{width:100%;min-width:0;background:white;border:1px solid #ccd1c4;border-radius:9px;padding:12px;color:inherit}textarea{resize:vertical;min-height:85px}.dates{display:grid;grid-template-columns:1fr 1fr;gap:12px}.actions{display:flex;gap:10px;margin-top:25px}.secondary{background:white;border:1px solid #cdd2c5;border-radius:12px;padding:14px 22px;color:#4e5847}.delete{background:none;border:0;color:#95544c;margin-right:auto}.status{font-size:15px;color:#6b7463}#notice{position:fixed;bottom:24px;left:24px;right:24px;max-width:500px;margin:auto;background:#303e2e;color:white;border-radius:12px;padding:15px;text-align:center;display:none;z-index:10}.hint{font-size:15px} @media(max-width:650px){header{padding:20px}.brand{font-size:24px}main{padding:25px 16px}.intro{align-items:start}.intro .primary{padding:12px;white-space:nowrap;font-size:16px;margin-top:28px}h1{font-size:32px}.intro p{font-size:17px}.matrix{gap:12px}.quadrant{padding:15px;min-height:250px}.qhead h2{font-size:21px}.qhead small{font-size:14px}.number{display:none}.toolbar{margin-top:20px}input[type=search]{width:100%}.filters{width:100%}.filters button{flex:1;font-size:16px;padding:10px}.foot{flex-direction:column;gap:8px}.task{padding:9px;gap:7px}.edit{font-size:17px}.empty{font-size:16px}.add{font-size:16px}.dates{grid-template-columns:1fr}dialog{padding:22px}}@media(max-width:370px){.matrix{grid-template-columns:1fr}}

.matrix:not(.expanded) .quadrant{cursor:pointer;transition:transform .18s,box-shadow .18s}
.matrix:not(.expanded) .quadrant:hover{transform:translateY(-2px);box-shadow:0 8px 25px #34423012}
.matrix:not(.expanded) .quadrant:focus-visible{outline:3px solid #77678b;outline-offset:3px}
.matrix:not(.expanded) .tasks{pointer-events:none;max-height:190px;overflow:hidden}
.matrix:not(.expanded) .add{display:none}
.matrix.expanded{grid-template-columns:1fr}
.matrix.expanded .quadrant{min-height:60dvh}
.backbar{display:flex;align-items:center;gap:16px;margin-bottom:22px}
.backbar[hidden]{display:none}
.backbar button{border:1px solid #d4d7ce;border-radius:50%;background:white;width:48px;height:48px;font-size:26px}
#categorytitle{font-size:24px;margin:0}
dialog{width:100%;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;background:#f7f6f2;padding:24px;overscroll-behavior:contain}
dialog form{max-width:650px;margin:auto;padding-bottom:32px}
.dialoghead{position:sticky;top:-24px;background:#f7f6f2;z-index:2;padding:14px 0;border-bottom:1px solid #dedfd7}
form input,form select,form textarea{padding:16px;border-radius:12px}
form textarea{min-height:110px}
form .actions{position:sticky;bottom:-24px;background:#f7f6f2;padding:16px 0;margin-bottom:-16px}
#new{border-radius:50%;width:54px;height:54px;padding:0;font-size:32px;flex-shrink:0}
@media(max-width:650px){.matrix:not(.expanded) .quadrant{min-height:calc((100dvh - 340px)/2);max-height:340px}.matrix:not(.expanded) .tasks{max-height:135px}.matrix:not(.expanded) .task{background:transparent;border:0;padding:3px 0}.matrix:not(.expanded) .check{display:none}.matrix:not(.expanded) .edit{font-size:16px}.matrix:not(.expanded) .edit small{display:none}.intro p{margin-bottom:0}dialog{padding:20px}.dialoghead{top:-20px}form .actions{bottom:-20px}}

body{background:#fcfcfd;color:#455168;font-family:Arial,sans-serif}
header{border:0;padding:20px 24px;max-width:1050px}header a{font-size:14px;color:#78818e;text-decoration:none}.brand{font-size:24px;color:#455168}.mark i{background:#8a97a9}
main{max-width:1050px;padding:8px 24px 90px}.intro{justify-content:flex-end;height:55px}.intro>div{display:none}#new{background:white;color:#303841;border:1px solid #e1e2e6;box-shadow:inset 0 2px 8px #f5f5f7,0 3px 10px #252d3910;margin:0;width:48px;height:48px}
.toolbar{display:none}.foot,.hint{display:none}.matrix{gap:22px 16px;margin-top:20px;padding:0 0 0 24px;position:relative}
.quadrant{background:linear-gradient(145deg,#fff,#fdfdfe)!important;border:1px solid #d9dce1!important;border-radius:24px;box-shadow:inset 0 2px 12px #eceef133,0 12px 30px #34445b0b;padding:18px;min-height:280px}
.matrix:not(.expanded) .quadrant{height:calc((100dvh - 250px)/2);min-height:210px;max-height:450px}
.qhead h2,.number{display:none}.qhead small{font-size:16px;color:#455168;font-weight:600}.tasks{padding-top:20px}.empty{display:none}.matrix:not(.expanded) .tasks{max-height:none;overflow:hidden}.matrix:not(.expanded) .task{background:none;border:0;padding:6px 0}.task{background:#f6f7f9;border:0}.matrix:not(.expanded) .check{display:none}
.axis{position:absolute;left:-13px;writing-mode:vertical-rl;transform:rotate(180deg);font-size:15px;font-weight:600;color:#617086;pointer-events:none}.axis.first{top:18%}.axis.second{top:70%}
.floating{position:fixed;bottom:max(22px,env(safe-area-inset-bottom));width:48px;height:48px;border:1px solid #d8dce1;border-radius:50%;background:#ffffffed;color:#303841;box-shadow:0 6px 25px #34445b13;font-size:26px;z-index:5;display:grid;place-items:center;backdrop-filter:blur(16px)}#viewoptions{left:20px}#quicktoggle{right:20px}.mini{display:grid;grid-template-columns:repeat(2,9px);gap:3px;direction:rtl}.mini i{width:9px;height:9px;border:1px solid #bdc5cf;border-radius:2px}.mini i.on{background:var(--tone,#7c8ca3);border-color:var(--tone,#7c8ca3)}
#quickmenu{position:fixed;bottom:82px;right:16px;z-index:6;display:flex;flex-direction:column;gap:10px;align-items:flex-end}#quickmenu[hidden]{display:none}#quickmenu button{display:flex;align-items:center;gap:12px;background:#ffffffed;border:1px solid #d8dce1;border-radius:18px;color:#455168;padding:14px;box-shadow:0 6px 20px #34445b13;font-size:16px;backdrop-filter:blur(16px)}
#options{height:auto;min-height:260px;max-height:80dvh;width:min(600px,100%);max-width:100%;margin:auto auto 0;border-radius:28px 28px 0 0;background:#f9f9fc;padding:24px;color:#455168;box-shadow:0 -10px 40px #2c394820}#options .sheethead{display:flex;justify-content:space-between;align-items:center}#options h2{font-size:22px;margin:6px 0 22px}#options .close{font-size:24px}#options .filters{margin:12px 0 22px;background:#edeef3}#options .filters button{flex:1;font-size:17px;padding:12px}#options input{width:100%;background:white;border-color:#dde0e5}#options label{font-size:16px}.handle{width:45px;height:5px;border-radius:9px;background:#c4c7ce;margin:-10px auto 15px}
dialog:not(#options){background:#fafbfc}dialog:not(#options) .dialoghead,form .actions{background:#fafbfc}.primary{background:#53647c;border-color:#53647c}.backbar{margin-top:20px}#categorytitle{font-size:22px}.matrix.expanded{padding:0}.matrix.expanded .quadrant{min-height:65dvh}.matrix.expanded .qhead h2{display:block;font-size:22px}.matrix.expanded .qhead small{font-weight:400}.matrix.expanded .axis{display:none}
@media(max-width:650px){header{padding:16px 20px}main{padding:0 18px 85px}.intro{height:46px}.matrix{margin-top:14px;gap:18px 12px;padding-left:20px}.quadrant{padding:14px;border-radius:20px}.matrix:not(.expanded) .quadrant{height:calc((100dvh - 230px)/2);min-height:200px;max-height:450px}.qhead small{font-size:15px;line-height:1.4}.matrix:not(.expanded) .edit{font-size:17px}.axis{left:-10px;font-size:14px}.matrix:not(.expanded){grid-template-columns:1fr 1fr}}

.columnheads{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding-left:24px;margin-top:18px;text-align:center;font-size:18px;font-weight:600;color:#455168}.columnheads[hidden]{display:none}.matrix{margin-top:12px}.quadrant .tasks{padding-top:0}.intro{justify-content:flex-start}#quicktoggle{left:auto;right:20px;inset-inline-start:auto;inset-inline-end:auto;right:max(20px,env(safe-area-inset-right));padding:0;display:flex;align-items:center;justify-content:center}#viewoptions{padding:0;display:flex;align-items:center;justify-content:center}#quickmenu{left:auto;right:max(16px,env(safe-area-inset-right))}.icon{width:24px;height:24px;display:inline-block;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}.check{display:inline-flex;align-items:center;justify-content:center}.check .icon{width:17px;height:17px}.add .icon{width:19px;height:19px;margin-left:6px}@media(max-width:650px){.columnheads{padding-left:20px;gap:12px;font-size:17px}.matrix{margin-top:12px}}

/* Keep physical right alignment independent of RTL flex alignment. */
#quickmenu{direction:rtl;align-items:stretch;width:min(270px,calc(100vw - 40px));right:max(20px,env(safe-area-inset-right));left:auto;gap:10px}
#quickmenu button{width:100%;min-height:54px;display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:14px;padding:14px 18px;margin:0;direction:rtl;text-align:right;font-family:inherit;font-size:17px;font-weight:400;line-height:1.5;letter-spacing:normal;border-radius:18px}
#quickmenu button>span:last-child{text-align:right;white-space:nowrap}
#quickmenu .mini{justify-self:center;align-self:center;width:21px;height:21px;flex-shrink:0}
.columnheads,.axis{font-family:inherit;font-size:17px;font-weight:600;line-height:1.4;letter-spacing:normal;color:#455168}
.axis.first{top:25%;transform:translateY(-50%) rotate(180deg)}.axis.second{top:75%;transform:translateY(-50%) rotate(180deg)}
#quicktoggle,#viewoptions{box-sizing:border-box;line-height:1;margin:0;padding:0;text-align:center;direction:ltr;display:grid;place-items:center}
#quicktoggle>.mini,#viewoptions>.icon{margin:0;justify-self:center;align-self:center}

#form{width:100%;min-width:0}#form .dates{display:grid;grid-template-columns:minmax(0,1fr);width:100%;gap:0}#form .dates>div{min-width:0;width:100%}
#form input,#form select,#form textarea{box-sizing:border-box;display:block;width:100%;max-width:100%;min-width:0;margin-inline:0}
#form input,#form select{height:56px;min-height:56px;padding:12px 16px}
#form input[type=date],#form input[type=time]{appearance:none;-webkit-appearance:none;display:block;width:100%;min-width:0;max-width:100%;height:56px;min-height:56px;line-height:30px;direction:ltr;text-align:center;border:1px solid #ccd1c4;border-radius:12px;background:#fff;overflow:hidden}
#form input[type=date]::-webkit-date-and-time-value,#form input[type=time]::-webkit-date-and-time-value{text-align:center;min-height:30px;margin:0;width:100%}
#form input[type=date]::-webkit-datetime-edit,#form input[type=time]::-webkit-datetime-edit{display:inline-flex;justify-content:center;align-items:center;padding:0;max-width:100%}

.intro{display:none}#quicktoggle{position:fixed;bottom:max(22px,env(safe-area-inset-bottom));right:max(20px,env(safe-area-inset-right));left:auto;z-index:6}#quicktoggle[aria-expanded=true] .icon{transform:rotate(45deg)}#quicktoggle .icon{transition:transform .15s}

#installoptions{margin-bottom:16px}
#installandroid,#install{width:100%;min-height:48px;font-size:17px}
#installandroid:not([hidden]){margin-bottom:8px}
#installhelp{font-size:16px;line-height:1.6;margin-top:12px}
#installhelp p{margin:0 0 10px}

/* Task editor: one consistent column, with scrolling only when needed. */
#dialog{padding:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}
#form{width:min(100%,650px);margin:0 auto;padding: max(16px,env(safe-area-inset-top)) 20px max(24px,env(safe-area-inset-bottom));}
#form .dialoghead{position:static;margin:0 0 18px;padding:8px 0 14px;gap:16px}
#form .dialoghead h2{font-size:26px;line-height:1.3}
#form .close{width:44px;height:44px;display:grid;place-items:center;padding:0;flex:none}
#form label{font-size:17px;line-height:1.4;margin:15px 0 7px}
#form input,#form select,#form textarea{font-size:18px;line-height:1.4;border:1px solid #ccd1c4;border-radius:12px;background:#fff;color:#455168}
#form input,#form select{height:56px;min-height:56px;padding:12px 16px}
#form select{padding-inline-end:36px;text-overflow:ellipsis}
#form textarea{min-height:92px;padding:12px 16px;resize:vertical}
#form input[type=date],#form input[type=time]{padding:12px 16px;line-height:normal;overflow:visible;direction:ltr;text-align:center}
#form input[type=date]::-webkit-date-and-time-value,#form input[type=time]::-webkit-date-and-time-value{text-align:center;min-height:0;margin:0}
#form .actions{position:static;display:flex;flex-wrap:wrap;gap:10px;margin:22px 0 0;padding:0;background:transparent}
#form .actions .primary,#form .actions .secondary{flex:1 1 120px;min-height:52px;padding:12px 16px;border-radius:12px;font-size:18px;font-weight:600;line-height:1.3;text-align:center}
#form .actions .secondary{border:1px solid #53647c;color:#455168;background:#fff}
#form .actions .delete{min-height:44px;padding:10px 12px;font-size:17px}
#form .actions .delete[hidden]{display:none}
@media(max-width:370px){#form{padding-inline:16px}#form select{font-size:16px}}
</style></head><body><header><div class="brand"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>רבע</div><a href="/signout-with-chatgpt?return_to=/" target="_top">יציאה מהחשבון</a></header><main><div class="intro"><div><div class="eyebrow">קצת סדר. יותר מרחב.</div><h1>מקום למה שחשוב.</h1><p>כל המשימות מול העיניים. כל דבר ברבע שלו.</p></div></div><div id="backbar" class="backbar" hidden><button id="back" aria-label="חזרה למטריצה"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button><h2 id="categorytitle"></h2></div><div class="columnheads" id="columnheads"><span>דחוף</span><span>לא דחוף</span></div><div class="matrix" id="matrix"></div><div class="foot"><span id="status" class="status" role="status">טוען את המשימות…</span><span>אפשר לגרור בין רבעים, או לשנות רבע בעריכה.</span></div><p class="hint"><a href="https://apps.apple.com/il/app/eisenhower-matrix-todo-task/id6473735916" target="_blank" rel="noopener">בהשראת Eisenhower Matrix</a> · מטריצה אישית בעברית</p></main><dialog id="dialog"><form id="form"><div class="dialoghead"><h2 id="dialogtitle">משימה חדשה</h2><button type="button" class="close" aria-label="סגירה" id="close"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><label for="title">מה תרצי לעשות?</label><input id="title" maxlength="300" required placeholder="מחשבה קטנה, צעד ראשון…"><label for="quadrant">באיזה רבע?</label><select id="quadrant"><option value="0">דחוף וחשוב — לעשות עכשיו</option><option value="1">חשוב ולא דחוף — לתכנן</option><option value="2">דחוף ולא חשוב — להאציל</option><option value="3">לא דחוף ולא חשוב — לשחרר</option></select><label for="notes">הערות (לא חובה)</label><textarea id="notes" maxlength="3000"></textarea><div class="dates"><div><label for="date">תאריך (לא חובה)</label><input type="date" id="date"></div><div><label for="time">שעה (לא חובה)</label><input type="time" id="time"></div></div><div class="actions"><button class="primary" id="save" type="submit">הוספה</button><button class="secondary" id="cancel" type="button">ביטול</button><button class="delete" id="delete" type="button">מחיקה</button></div></form></dialog><button id="viewoptions" class="floating" aria-label="אפשרויות תצוגה"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M8 12h8M10 17h4"/></svg></button><button id="quicktoggle" class="floating" aria-label="הוספת משימה לרבע" aria-expanded="false"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button><div id="quickmenu" hidden></div><dialog id="options"><div class="handle"></div><div class="sheethead"><h2>אפשרויות תצוגה</h2><button id="optionsclose" class="close" aria-label="סגירה"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
<div id="installoptions" hidden>
  <button id="installandroid" class="primary" type="button" hidden>התקנה באנדרואיד</button>
  <button id="install" class="secondary" type="button" aria-controls="installhelp" aria-expanded="false">הוספה למסך הבית</button>
  <div id="installhelp" hidden>
    <div id="androidhelp">
      <p>ב־<bdi>Chrome</bdi>, פתחי את תפריט שלוש הנקודות ובחרי ״התקנה ויצירת קיצור דרך״, ״התקנת אפליקציה״ או ״הוספה למסך הבית״, לפי מה שמופיע. בחרי ״התקנה״ לאפליקציה או ״יצירת קיצור דרך״ אם האפשרות מוצגת.</p>
      <p>ב־<bdi>Samsung Internet</bdi>, פתחי את התפריט ובחרי ״הוספת דף אל״ ואז ״מסך הבית״.</p>
    </div>
    <p id="ioshelp">פתחי את האתר ב־<bdi>Safari</bdi>, לחצי על שיתוף, בחרי ״הוסף למסך הבית״ ואז ״הוסף״. אם מופיעה האפשרות ״פתח כיישום אינטרנט״, הפעילי אותה.</p>
    <a href="/" target="_blank" rel="noopener">פתיחת האתר בדפדפן</a>
  </div>
</div>
<div class="sheetcontrols"><div class="filters"><button data-filter="open" class="active">לביצוע</button><button data-filter="done">הושלמו</button><button data-filter="all">הכול</button></div><input type="search" id="search" aria-label="חיפוש משימות" placeholder="חיפוש משימה…"></div></dialog><div id="notice" role="status"></div><script>
const installOptions = document.getElementById('installoptions');
const androidInstall = document.getElementById('installandroid');
const homeScreen = document.getElementById('install');
const installHelp = document.getElementById('installhelp');
const standalone = matchMedia('(display-mode: standalone)');
const android = navigator.userAgentData?.platform === 'Android' || /Android/i.test(navigator.userAgent);
const appleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt;

function setInstallHelp(open) {
  installHelp.hidden = !open;
  homeScreen.setAttribute('aria-expanded', String(open));
}

function updateInstallOptions() {
  installOptions.hidden = standalone.matches || navigator.standalone === true;
  if (installOptions.hidden) setInstallHelp(false);
}

if (android) {
  androidInstall.hidden = false;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
}
document.getElementById('androidhelp').hidden = appleMobile;
document.getElementById('ioshelp').hidden = android;
homeScreen.addEventListener('click', () => setInstallHelp(installHelp.hidden));
androidInstall.addEventListener('click', async () => {
  if (!installPrompt) {
    setInstallHelp(true);
    return;
  }

  const prompt = installPrompt;
  installPrompt = undefined;
  androidInstall.disabled = true;
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    setInstallHelp(choice.outcome === 'dismissed' && !installOptions.hidden);
  } catch {
    if (!installOptions.hidden) setInstallHelp(true);
  } finally {
    androidInstall.disabled = false;
  }
});
window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  installOptions.hidden = true;
  setInstallHelp(false);
});
standalone.addEventListener('change', updateInstallOptions);
updateInstallOptions();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(error => {
    console.warn('Could not register the service worker', error);
  });
}
const qs=s=>document.querySelector(s), quadrants=[['לעשות עכשיו','דחוף וחשוב','#f2e9e3','#e2d1c5'],['לתכנן בנחת','חשוב ולא דחוף','#e9eee4','#cdd8c3'],['להעביר הלאה','דחוף ולא חשוב','#eeebf3','#d9d1e2'],['לשחרר מקום','לא דחוף ולא חשוב','#eceee9','#d7dbd1']];let tasks=[],filter='open',editing=null,busy=false,selectedQ=null,returnHash='';const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function notice(t){qs('#notice').textContent=t;qs('#notice').style.display='block';setTimeout(()=>qs('#notice').style.display='none',4500)}
function render(){qs('#matrix').classList.toggle('expanded',selectedQ!==null);qs('#backbar').hidden=selectedQ===null;qs('#columnheads').hidden=selectedQ!==null;qs('#categorytitle').textContent=selectedQ===null?'':quadrants[selectedQ][1];qs('#matrix').innerHTML=quadrants.map((q,i)=>{if(selectedQ!==null&&selectedQ!==i)return '';const list=tasks.filter(t=>t.q===i&&(filter==='all'||t.done===(filter==='done'))&&(t.title+' '+t.notes).includes(qs('#search').value));return '<section class="quadrant" '+(selectedQ===null?'tabindex="0" role="button" aria-label="פתיחת '+q[1]+'"':'')+' data-q="'+i+'" style="--bg:'+q[2]+';--border:'+q[3]+'"><div class="tasks">'+(list.length?list.map(t=>'<div class="task '+(t.done?'done':'')+'" draggable="true" data-id="'+t.id+'"><button class="check" data-check="'+t.id+'" aria-label="'+(t.done?'החזרה לביצוע':'סימון כהושלמה')+'">'+(t.done?'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>':'')+'</button><button class="edit" data-edit="'+t.id+'">'+esc(t.title)+(t.date||t.time?'<small>'+esc([t.date?new Date(t.date+'T12:00:00').toLocaleDateString('he-IL'):null,t.time].filter(Boolean).join(' · '))+'</small>':'')+'</button></div>').join(''):'<div class="empty">'+(qs('#search').value?'אין משימות תואמות':'מרחב פנוי לדברים שלך')+'</div>')+'</div><button class="add" data-add="'+i+'"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>הוספת משימה</button></section>'}).join('')+(selectedQ===null?'<span class="axis first">חשוב</span><span class="axis second">לא חשוב</span>':'');qs('#status').textContent=tasks.filter(t=>!t.done).length+' משימות לביצוע · נשמר בענן';}
async function api(method,data){const r=await fetch('/api/tasks',{method,headers:{'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined});if(!r.ok)throw Error('לא הצלחנו לשמור. נסי שוב.');return r.json()}
async function load(){if(busy||qs('#dialog').open)return;try{tasks=await api('GET');render()}catch(e){qs('#status').textContent='אין חיבור לענן — נסי לרענן';}}
async function mutate(method,t){if(busy)return false;busy=true;qs('#save').disabled=true;try{await api(method,t);if(method==='DELETE')tasks=tasks.filter(x=>x.id!==t.id);else{const ix=tasks.findIndex(x=>x.id===t.id);if(ix<0)tasks.push(t);else tasks[ix]=t}render();return true}catch(e){notice(e.message);return false}finally{busy=false;qs('#save').disabled=false}}
function open(q=0,t=null){editing=t;qs('#form').reset();qs('#title').value=t?.title||'';qs('#notes').value=t?.notes||'';qs('#quadrant').value=t?.q??q;qs('#date').value=t?.date||'';qs('#time').value=t?.time||'';qs('#dialogtitle').textContent=t?'עריכת משימה':'משימה חדשה';qs('#save').textContent=t?'שמירה':'הוספה';qs('#delete').hidden=!t;returnHash=selectedQ===null?'':'#quadrant/'+selectedQ;location.hash=t?'task/'+t.id:'task/new';qs('#dialog').showModal();qs('#title').focus()}
qs('#back').onclick=()=>{location.hash=''};qs('#dialog').addEventListener('close',()=>{if(location.hash.startsWith('#task/'))location.hash=returnHash});function route(){const m=location.hash.match(new RegExp('^#quadrant/([0-3])$'));if(!location.hash.startsWith('#task/')){if(qs('#dialog').open)qs('#dialog').close();selectedQ=m?Number(m[1]):null;render()}}window.addEventListener('hashchange',route);qs('#matrix').onkeydown=e=>{if(selectedQ===null&&(e.key==='Enter'||e.key===' ')){const q=e.target.closest('[data-q]');if(q){e.preventDefault();location.hash='quadrant/'+q.dataset.q}}};['close','cancel'].forEach(id=>qs('#'+id).onclick=()=>qs('#dialog').close());qs('#form').onsubmit=async e=>{e.preventDefault();const title=qs('#title').value.trim();if(!title)return;const t={id:editing?.id||crypto.randomUUID(),done:editing?.done||false,title,notes:qs('#notes').value.trim(),q:Number(qs('#quadrant').value),date:qs('#date').value,time:qs('#time').value};if(await mutate('PUT',t))qs('#dialog').close()};qs('#delete').onclick=async()=>{if(editing&&confirm('למחוק את המשימה?'))if(await mutate('DELETE',{id:editing.id}))qs('#dialog').close()};qs('#search').oninput=render;document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()});qs('#matrix').onclick=e=>{if(selectedQ===null){const q=e.target.closest('[data-q]');if(q)location.hash='quadrant/'+q.dataset.q;return}const add=e.target.closest('[data-add]'),edit=e.target.closest('[data-edit]'),check=e.target.closest('[data-check]');if(add)open(Number(add.dataset.add));if(edit)open(0,tasks.find(t=>t.id===edit.dataset.edit));if(check){const t=tasks.find(t=>t.id===check.dataset.check);mutate('PUT',{...t,done:!t.done})}};qs('#matrix').ondragstart=e=>{const t=e.target.closest('[data-id]');if(t)e.dataTransfer.setData('text/plain',t.dataset.id)};qs('#matrix').ondragover=e=>e.preventDefault();qs('#matrix').ondrop=e=>{e.preventDefault();const q=e.target.closest('[data-q]'),t=tasks.find(t=>t.id===e.dataTransfer.getData('text/plain'));if(q&&t)mutate('PUT',{...t,q:Number(q.dataset.q)})};const mini=q=>'<span class="mini" aria-hidden="true">'+[0,1,2,3].map(i=>'<i class="'+(i===q?'on':'')+'"></i>').join('')+'</span>';qs('#quickmenu').innerHTML=quadrants.map((q,i)=>'<button data-quick="'+i+'" style="--tone:'+['#be8e88','#8b9ebc','#bea283','#9396a0'][i]+'">'+mini(i)+'<span>'+q[1]+'</span></button>').join('');function closeQuick(){qs('#quickmenu').hidden=true;qs('#quicktoggle').setAttribute('aria-expanded','false')}qs('#quicktoggle').onclick=()=>{if(selectedQ!==null){closeQuick();open(selectedQ);return}const show=qs('#quickmenu').hidden;qs('#quickmenu').hidden=!show;qs('#quicktoggle').setAttribute('aria-expanded',String(show))};qs('#quickmenu').onclick=e=>{const b=e.target.closest('[data-quick]');if(b){closeQuick();open(Number(b.dataset.quick))}};qs('#viewoptions').onclick=()=>{closeQuick();qs('#options').showModal()};qs('#optionsclose').onclick=()=>qs('#options').close();qs('#options').onclick=e=>{if(e.target===qs('#options')){const r=qs('#options').getBoundingClientRect();if(e.clientY<r.top)qs('#options').close()}};document.addEventListener('keydown',e=>{if(e.key==='Escape')closeQuick()});document.addEventListener('click',e=>{if(!e.target.closest('#quickmenu')&&!e.target.closest('#quicktoggle'))closeQuick()});route();load();setInterval(load,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
</script></body></html>`;
const serviceWorker = `
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      url.origin !== self.location.origin || url.pathname !== '/') return;

  // The authenticated page and its tasks stay on the network.
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="theme-color" content="#fafbfc"><title>רבע</title>' +
    '<style>body{background:#fafbfc;color:#455168;font:18px Arial,sans-serif;margin:32px;line-height:1.6}a{color:inherit}</style>' +
    '<main><h1>אין חיבור לאינטרנט</h1><p>התחברי שוב לאינטרנט כדי לפתוח את המשימות שלך.</p>' +
    '<a href="/">ניסיון חוזר</a></main></html>',
    {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}}
  )));
});
`;

const manifest = {
  id: '/',
  name: 'רבע — מקום למה שחשוב',
  short_name: 'רבע',
  lang: 'he',
  dir: 'rtl',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#fafbfc',
  theme_color: '#fafbfc',
  icons: [
    {src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable'},
    {src: '/apple-touch-icon.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable'}
  ]
};

const icons = {
  '/icon-192.png': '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',
  '/apple-touch-icon.png': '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CQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJAECUAABECQBAlAAARAkAQJQAAEQJwMHevvlm9xEY+Qrvvv3h8L/J/+UrHEsAAKIEACBKAACiBOB4fgbYa27+/gG9l/kfTgAAogRghEfALtOTdwndxeQnCABAlABM8QhYb83MXUXXM/MhAjBIA1ZaOW37aCXTniMAAFECMMsjYI31c3YtXcOcRwnAOA2YtmvCdtM0E54mACtowJy9s7Wh5pjtAgKwiAZMOMNU7akJprrG3f3D4+4ztPz195+7j/AanGH1P/HH5192H+E1sPpX8gJY7YSb6+acc4Y21/XMcDEvgG08BV7gnKv/CU+BF7D6txCAzWTgmW5i9f+bDDyT1b+RAJyIGDxxc0v/v4jBE5b+SQgAQJQfgQGiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAgSgAAogQAIEoAAKIEACBKAACiBAAg6h/AV5fkU6b9jwAAAABJRU5ErkJggg=='
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (Object.hasOwn(icons, url.pathname)) {
      const bytes = Uint8Array.from(atob(icons[url.pathname]), c => c.charCodeAt(0));
      return new Response(bytes, {headers: {'Content-Type': 'image/png', 'Cache-Control': 'public,max-age=86400'}});
    }
    if (url.pathname === '/manifest.webmanifest') {
      return Response.json(manifest, {headers: {'Content-Type': 'application/manifest+json', 'Cache-Control': 'no-cache'}});
    }
    if (url.pathname === '/sw.js') {
      return new Response(serviceWorker, {headers: {'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache'}});
    }

    const owner=request.headers.get('oai-authenticated-user-id');const headers={'Content-Type':'application/json;charset=utf-8','Cache-Control':'no-store'};if(url.pathname==='/api/tasks'){if(!owner)return new Response('{}',{status:401,headers});if(request.method!=='GET'&&request.headers.get('Origin')!==url.origin)return new Response('{}',{status:403,headers});try{if(request.method==='GET'){const r=await env.DB.prepare('SELECT data FROM tasks WHERE owner = ?').bind(owner).all();return Response.json(r.results.map(x=>JSON.parse(x.data)),{headers})}if(Number(request.headers.get('content-length'))>16000)return new Response('{}',{status:413,headers});const t=await request.json();if(!/^[a-f0-9-]{36}$/.test(t.id))return new Response('{}',{status:400,headers});if(request.method==='DELETE'){await env.DB.prepare('DELETE FROM tasks WHERE id = ? AND owner = ?').bind(t.id,owner).run()}else if(request.method==='PUT'){if(typeof t.title!=='string'||!t.title.trim()||t.title.length>300||!Number.isInteger(t.q)||t.q<0||t.q>3||typeof t.notes!=='string'||t.notes.length>3000||typeof t.done!=='boolean'||typeof t.date!=='string'||typeof t.time!=='string')return new Response('{}',{status:400,headers});const data=JSON.stringify({id:t.id,title:t.title,notes:t.notes,q:t.q,done:t.done,date:t.date.slice(0,10),time:t.time.slice(0,5)});await env.DB.prepare('INSERT INTO tasks(id,owner,data) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data WHERE tasks.owner=excluded.owner').bind(t.id,owner,data).run()}else return new Response('{}',{status:405,headers});return Response.json({ok:true},{headers})}catch{return new Response('{"error":"storage unavailable"}',{status:503,headers})}}if(url.pathname!=='/')return new Response('Not found',{status:404});if(!owner)return Response.redirect(url.origin+'/signin-with-chatgpt?return_to=%2F',302);return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'}})}};
