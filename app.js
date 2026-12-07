(function(){
"use strict";

/* ---------- text in both languages ---------- */
var I18N = {
  en:{
    "title":"Argentina trip calendar",
    "sub":"Trip calendar, December 2026 to January 2027",
    "add":"Add event",
    "lang.other":"Español",
    "gate.aria":"Sign in",
    "gate.connecting":"Connecting…",
    "gate.signIn":"Sign in to see the trip.",
    "gate.noLib":"The sync library didn’t load. Check that vendor/supabase.js was uploaded with the site.",
    "gate.noConfig":"This calendar isn’t connected to its database yet. Follow the steps in README.md, then fill in config.js.",
    "login.email":"Email",
    "login.password":"Password",
    "login.btn":"Sign in",
    "login.busy":"Signing in…",
    "login.bad":"That email and password don’t match an account. Check them and try again.",
    "login.net":"Couldn’t sign in. Check your connection and try again.",
    "tabs.aria":"Choose a view",
    "tab.dec":"December",
    "tab.jan":"January",
    "tab.all":"All events",
    "today":"Today",
    "trip.starts":"Starts in {n} days",
    "trip.tomorrow":"Starts tomorrow",
    "trip.day":"Day {n} of {m}",
    "trip.over":"Trip finished",
    "trip.flight1":"1 flight",
    "trip.flights":"{n} flights",
    "trip.night1":"1 night booked",
    "trip.nights":"{n} nights booked",
    "fact.night1":"1 night",
    "fact.nights":"{n} nights",
    "fact.days":"{n} days",
    "fact.nightOf":"Night {a} of {b}",
    "fact.dayOf":"Day {a} of {b}",
    "next.in":"in {d}",
    "next.label":"Next up",
    "next.today":"Today",
    "next.tomorrow":"Tomorrow",
    "next.inDays":"In {n} days",
    "status.loading":"Loading events…",
    "status.connecting":"Connecting…",
    "status.loadFail":"Couldn’t load the events. Check your connection, then reload the page.",
    "status.offline":"No connection. Showing the copy saved {d}. Changes have to wait until you’re back online.",
    "status.sync":"Changes sync between your devices.",
    "status.exported1":"Exported 1 event.",
    "status.exportedN":"Exported {n} events.",
    "status.imported1":"Imported 1 event.",
    "status.importedN":"Imported {n} events.",
    "status.importedSkip":"Imported {n}. Skipped {m} that fall outside December 2026 to January 2027.",
    "status.ics":"Saved a calendar file. Open it to add the events to your phone’s calendar.",
    "status.restored":"The event is back.",
    "import.none":"That file has no events for December 2026 or January 2027.",
    "import.bad":"That file isn’t an events export from this calendar. Nothing was imported.",
    "import.read":"Couldn’t read that file. Nothing was imported.",
    "foot.signedIn":"Signed in as",
    "foot.help":"Export saves a backup file. Import adds the events from a backup file. Calendar file puts every event in your phone’s calendar.",
    "foot.export":"Export events",
    "foot.import":"Import events",
    "foot.ics":"Calendar file",
    "foot.signOut":"Sign out",
    "dlg.add":"Add event",
    "dlg.edit":"Edit event",
    "f.title":"Title",
    "f.titlePh":"Flight to Bariloche",
    "f.type":"Type",
    "f.date":"Date",
    "f.lastDay":"Last day",
    "f.lastDayHint":"(optional, for stays and multi-day events)",
    "f.allDay":"All day",
    "f.starts":"Starts",
    "f.startsHint":"(Argentina time)",
    "f.ends":"Ends",
    "f.location":"Address or place",
    "f.locationHint":"(opens in Google Maps)",
    "f.locationPh":"Aeroparque Jorge Newbery, Buenos Aires",
    "f.url":"Link",
    "f.urlHint":"(booking page, tickets, menu)",
    "f.ref":"Booking reference",
    "f.optional":"(optional)",
    "f.cost":"Cost",
    "f.currency":"Currency",
    "f.notes":"Details",
    "f.notesPh":"Terminal, what to bring, phone numbers…",
    "f.cancel":"Cancel",
    "f.save":"Save event",
    "f.saving":"Saving…",
    "f.delete":"Delete",
    "err.title":"Give the event a title.",
    "err.date":"Choose a date.",
    "err.range":"Choose a date between 1 December 2026 and 31 January 2027.",
    "err.endBefore":"The last day is before the start date. Choose a later day or clear it.",
    "err.endRange":"The last day has to be 31 January 2027 or earlier.",
    "err.url":"The link doesn’t look like a web address. It should start with https://.",
    "err.cost":"The cost has to be a number, for example 45000 or 120.50.",
    "err.denied.save":"This account isn’t on the calendar’s allowed list, so the event wasn’t saved. Check the emails in setup.sql.",
    "err.denied.delete":"This account isn’t on the calendar’s allowed list, so the event wasn’t deleted. Check the emails in setup.sql.",
    "err.net.save":"Couldn’t save the event. Check your connection and try again.",
    "err.net.delete":"Couldn’t delete the event. Check your connection and try again.",
    "day.aria":"Events on {d}",
    "day.prev":"Previous day",
    "day.next":"Next day",
    "day.empty":"Nothing planned yet. Add a flight, a booking or something to do.",
    "day.emptyOffline":"Nothing planned for this day.",
    "day.addOn":"Add event on {d}",
    "cell.today":", today",
    "cell.n0":"no events",
    "cell.n1":"1 event",
    "cell.nN":"{n} events",
    "cell.more":"and {n} more",
    "ev.maps":"Open {d} in Google Maps",
    "ev.directions":"Directions",
    "ev.ref":"Booking reference",
    "ev.refShort":"Booking ref",
    "ev.copy":"Copy",
    "ev.copied":"Copied {d}.",
    "ev.link":"Link",
    "ev.cost":"Cost",
    "ev.flight":"Flight status {d}",
    "ev.edit":"Edit",
    "ev.dup":"Duplicate",
    "ev.cal":"Calendar",
    "ev.calAria":"Add {d} to the phone’s calendar",
    "ev.share":"Share",
    "ev.del":"Delete",
    "ev.editAria":"Edit {d}",
    "ev.delAria":"Delete {d}",
    "ev.untitled":"Untitled event",
    "ev.open":"Show the details of {d}",
    "detail.close":"Close",
    "toast.deleted":"Deleted “{d}”.",
    "toast.undo":"Undo",
    "when.dates":"{a} to {b}",
    "when.times":"{a} to {b}",
    "when.allDay":"All day",
    "when.fromFirst":"from {d} on the first day",
    "all.aria":"All events",
    "all.search":"Search events",
    "all.searchPh":"Search title, place, notes",
    "all.filter":"Show one type",
    "all.allTypes":"All",
    "all.none":"No events match. Clear the search or choose All.",
    "all.total":"Total cost",
    "all.empty":"No events yet. Everything you add will be listed here in date order.",
    "all.show":"Show this day in the calendar",
    "type.activity":"Activity","type.flight":"Flight","type.stay":"Stay",
    "type.food":"Food and drink","type.transport":"Transport","type.other":"Other",
    "hol.2026-12-07":"Bridge day in Argentina. Some offices and shops close.",
    "hol.2026-12-08":"Public holiday: Immaculate Conception.",
    "hol.2026-12-25":"Public holiday: Christmas Day.",
    "hol.2027-01-01":"Public holiday: New Year’s Day."
  },
  es:{
    "title":"Calendario del viaje a Argentina",
    "sub":"Calendario del viaje, diciembre de 2026 a enero de 2027",
    "add":"Agregar evento",
    "lang.other":"English",
    "gate.aria":"Iniciar sesión",
    "gate.connecting":"Conectando…",
    "gate.signIn":"Para ver el viaje hay que iniciar sesión.",
    "gate.noLib":"No se cargó la biblioteca de sincronización. Revisar que vendor/supabase.js se haya subido con el sitio.",
    "gate.noConfig":"Este calendario todavía no está conectado a su base de datos. Seguir los pasos de README.md y completar config.js.",
    "login.email":"Correo electrónico",
    "login.password":"Contraseña",
    "login.btn":"Iniciar sesión",
    "login.busy":"Iniciando sesión…",
    "login.bad":"Ese correo y esa contraseña no corresponden a ninguna cuenta. Revisarlos y volver a intentar.",
    "login.net":"No se pudo iniciar sesión. Revisar la conexión y volver a intentar.",
    "tabs.aria":"Elegir una vista",
    "tab.dec":"Diciembre",
    "tab.jan":"Enero",
    "tab.all":"Todos",
    "today":"Hoy",
    "trip.starts":"Empieza en {n} días",
    "trip.tomorrow":"Empieza mañana",
    "trip.day":"Día {n} de {m}",
    "trip.over":"Viaje terminado",
    "trip.flight1":"1 vuelo",
    "trip.flights":"{n} vuelos",
    "trip.night1":"1 noche reservada",
    "trip.nights":"{n} noches reservadas",
    "fact.night1":"1 noche",
    "fact.nights":"{n} noches",
    "fact.days":"{n} días",
    "fact.nightOf":"Noche {a} de {b}",
    "fact.dayOf":"Día {a} de {b}",
    "next.in":"en {d}",
    "next.label":"Lo próximo",
    "next.today":"Hoy",
    "next.tomorrow":"Mañana",
    "next.inDays":"En {n} días",
    "status.loading":"Cargando eventos…",
    "status.connecting":"Conectando…",
    "status.loadFail":"No se pudieron cargar los eventos. Revisar la conexión y recargar la página.",
    "status.offline":"Sin conexión. Se muestra la copia guardada el {d}. Los cambios tienen que esperar a que vuelva la conexión.",
    "status.sync":"Los cambios se sincronizan entre los dispositivos.",
    "status.exported1":"Se exportó 1 evento.",
    "status.exportedN":"Se exportaron {n} eventos.",
    "status.imported1":"Se importó 1 evento.",
    "status.importedN":"Se importaron {n} eventos.",
    "status.importedSkip":"Importados: {n}. Omitidos: {m}, por estar fuera de diciembre de 2026 a enero de 2027.",
    "status.ics":"Se guardó un archivo de calendario. Al abrirlo, los eventos se agregan al calendario del teléfono.",
    "status.restored":"El evento volvió a su lugar.",
    "import.none":"Ese archivo no tiene eventos de diciembre de 2026 ni de enero de 2027.",
    "import.bad":"Ese archivo no es una exportación de este calendario. No se importó nada.",
    "import.read":"No se pudo leer ese archivo. No se importó nada.",
    "foot.signedIn":"Sesión iniciada como",
    "foot.help":"Exportar guarda un archivo de respaldo. Importar agrega los eventos de un archivo de respaldo. Archivo de calendario pasa todos los eventos al calendario del teléfono.",
    "foot.export":"Exportar eventos",
    "foot.import":"Importar eventos",
    "foot.ics":"Archivo de calendario",
    "foot.signOut":"Cerrar sesión",
    "dlg.add":"Agregar evento",
    "dlg.edit":"Editar evento",
    "f.title":"Título",
    "f.titlePh":"Vuelo a Bariloche",
    "f.type":"Tipo",
    "f.date":"Fecha",
    "f.lastDay":"Último día",
    "f.lastDayHint":"(opcional, para estadías y eventos de varios días)",
    "f.allDay":"Todo el día",
    "f.starts":"Empieza",
    "f.startsHint":"(hora de Argentina)",
    "f.ends":"Termina",
    "f.location":"Dirección o lugar",
    "f.locationHint":"(se abre en Google Maps)",
    "f.locationPh":"Aeroparque Jorge Newbery, Buenos Aires",
    "f.url":"Enlace",
    "f.urlHint":"(página de la reserva, entradas, menú)",
    "f.ref":"Código de reserva",
    "f.optional":"(opcional)",
    "f.cost":"Costo",
    "f.currency":"Moneda",
    "f.notes":"Detalles",
    "f.notesPh":"Terminal, qué llevar, teléfonos…",
    "f.cancel":"Cancelar",
    "f.save":"Guardar evento",
    "f.saving":"Guardando…",
    "f.delete":"Borrar",
    "err.title":"Falta el título del evento.",
    "err.date":"Falta la fecha.",
    "err.range":"La fecha tiene que estar entre el 1 de diciembre de 2026 y el 31 de enero de 2027.",
    "err.endBefore":"El último día es anterior a la fecha de inicio. Elegir un día posterior o dejarlo vacío.",
    "err.endRange":"El último día tiene que ser el 31 de enero de 2027 o antes.",
    "err.url":"El enlace no parece una dirección web. Tiene que empezar con https://.",
    "err.cost":"El costo tiene que ser un número, por ejemplo 45000 o 120,50.",
    "err.denied.save":"Esta cuenta no está en la lista de permitidos del calendario, así que el evento no se guardó. Revisar los correos en setup.sql.",
    "err.denied.delete":"Esta cuenta no está en la lista de permitidos del calendario, así que el evento no se borró. Revisar los correos en setup.sql.",
    "err.net.save":"No se pudo guardar el evento. Revisar la conexión y volver a intentar.",
    "err.net.delete":"No se pudo borrar el evento. Revisar la conexión y volver a intentar.",
    "day.aria":"Eventos del {d}",
    "day.prev":"Día anterior",
    "day.next":"Día siguiente",
    "day.empty":"Todavía no hay nada planeado. Se puede agregar un vuelo, una reserva o una actividad.",
    "day.emptyOffline":"No hay nada planeado para este día.",
    "day.addOn":"Agregar evento el {d}",
    "cell.today":", hoy",
    "cell.n0":"sin eventos",
    "cell.n1":"1 evento",
    "cell.nN":"{n} eventos",
    "cell.more":"y {n} más",
    "ev.maps":"Abrir {d} en Google Maps",
    "ev.directions":"Cómo llegar",
    "ev.ref":"Código de reserva",
    "ev.refShort":"Reserva",
    "ev.copy":"Copiar",
    "ev.copied":"Se copió {d}.",
    "ev.link":"Enlace",
    "ev.cost":"Costo",
    "ev.flight":"Estado del vuelo {d}",
    "ev.edit":"Editar",
    "ev.dup":"Duplicar",
    "ev.cal":"Calendario",
    "ev.calAria":"Agregar {d} al calendario del teléfono",
    "ev.share":"Compartir",
    "ev.del":"Borrar",
    "ev.editAria":"Editar {d}",
    "ev.delAria":"Borrar {d}",
    "ev.untitled":"Evento sin título",
    "ev.open":"Ver los detalles de {d}",
    "detail.close":"Cerrar",
    "toast.deleted":"Se borró «{d}».",
    "toast.undo":"Deshacer",
    "when.dates":"{a} al {b}",
    "when.times":"{a} a {b}",
    "when.allDay":"Todo el día",
    "when.fromFirst":"desde las {d} el primer día",
    "all.aria":"Todos los eventos",
    "all.search":"Buscar eventos",
    "all.searchPh":"Buscar por título, lugar o notas",
    "all.filter":"Mostrar un solo tipo",
    "all.allTypes":"Todos",
    "all.none":"Ningún evento coincide. Borrar la búsqueda o elegir Todos.",
    "all.total":"Costo total",
    "all.empty":"Todavía no hay eventos. Todo lo que se agregue aparece acá en orden de fecha.",
    "all.show":"Mostrar este día en el calendario",
    "type.activity":"Actividad","type.flight":"Vuelo","type.stay":"Alojamiento",
    "type.food":"Comida y bebida","type.transport":"Transporte","type.other":"Otro",
    "hol.2026-12-07":"Día puente en Argentina. Algunas oficinas y comercios cierran.",
    "hol.2026-12-08":"Feriado: Inmaculada Concepción.",
    "hol.2026-12-25":"Feriado: Navidad.",
    "hol.2027-01-01":"Feriado: Año Nuevo."
  }
};
var NAMES = {
  en:{
    weekdays:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    months:["January","February","March","April","May","June","July","August","September","October","November","December"],
    short:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  },
  es:{
    weekdays:["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],
    days:["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"],
    months:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
    short:["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"]
  }
};

/* Small, device-only settings. Reading or writing can fail in private
   windows, so every call is guarded. */
function store(key, value){
  try{
    if(value === undefined) return localStorage.getItem(key);
    if(value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
  }catch(e){}
  return null;
}

var lang = "en";
(function(){
  var saved = store("trip-lang");
  if(saved === "en" || saved === "es") lang = saved;
  else if(/^es/i.test(navigator.language || "")) lang = "es";
})();
function t(key, vars){
  var s = I18N[lang][key];
  if(s == null) s = I18N.en[key] != null ? I18N.en[key] : key;
  if(vars){
    for(var k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  }
  return s;
}

var MONTHS = {
  dec:{y:2026,m:11},
  jan:{y:2027,m:0}
};
var TYPES = ["activity","flight","stay","food","transport","other"];
var CURRENCIES = ["ARS","USD","EUR"];
var HOLIDAYS = {"2026-12-07":1,"2026-12-08":1,"2026-12-25":1,"2027-01-01":1};
function holiday(date){return HOLIDAYS[date] ? t("hol." + date) : "";}
var FIRST = "2026-12-01", LAST = "2027-01-31";
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/, TIME_RE = /^\d{2}:\d{2}$/, URL_RE = /^https?:\/\/[^\s]+$/i;

var events = [];
var loaded = false;
var visible = false;      /* the calendar (not the sign-in box) is on screen */
var extras = store("trip-extras") === "1";   /* the database has the link and cost columns */
var cacheAt = 0;
var editingId = null;
var saving = false;
var filterText = "", filterType = "";

function pad(n){return (n < 10 ? "0" : "") + n;}
function iso(y,m,d){return y + "-" + pad(m + 1) + "-" + pad(d);}
function parse(s){var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]);}
function addDays(s, n){var d = parse(s); d.setDate(d.getDate() + n); return iso(d.getFullYear(), d.getMonth(), d.getDate());}
function daysBetween(a, b){return Math.round((parse(b) - parse(a)) / 86400000);}
function capital(s){return s.charAt(0).toUpperCase() + s.slice(1);}
function monthName(m){return capital(NAMES[lang].months[m]);}
function longDate(s){
  var d = parse(s), n = NAMES[lang];
  return lang === "es"
    ? n.days[d.getDay()] + " " + d.getDate() + " de " + n.months[d.getMonth()]
    : n.days[d.getDay()] + " " + d.getDate() + " " + n.months[d.getMonth()];
}
function shortDate(s){var d = parse(s); return d.getDate() + " " + NAMES[lang].short[d.getMonth()];}
function money(amount, currency){
  var n;
  try{n = new Intl.NumberFormat(lang === "es" ? "es-AR" : "en-US", {maximumFractionDigits:2}).format(amount);}
  catch(e){n = String(amount);}
  return (currency || "ARS") + " " + n;
}

/* The date and time in Argentina, whatever the device's own time zone. */
function argentinaNow(){
  var now = new Date();
  try{
    var parts = new Intl.DateTimeFormat("en-US", {timeZone:"America/Argentina/Buenos_Aires", hourCycle:"h23",
      year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit"}).formatToParts(now);
    var o = {};
    parts.forEach(function(p){o[p.type] = p.value;});
    if(o.year && o.month && o.day) return {date:o.year + "-" + o.month + "-" + o.day, time:(o.hour || "00") + ":" + (o.minute || "00")};
  }catch(e){}
  return {date:iso(now.getFullYear(), now.getMonth(), now.getDate()), time:pad(now.getHours()) + ":" + pad(now.getMinutes())};
}
var todayIso = argentinaNow().date;
var selected = (todayIso >= FIRST && todayIso <= LAST) ? todayIso : FIRST;
var view = selected.slice(0,7) === "2027-01" ? "jan" : "dec";
function refreshToday(){
  var d = argentinaNow().date;
  if(d !== todayIso){todayIso = d; if(visible) render();}
  else if(visible){renderNext(); renderTrip();}
}
setInterval(refreshToday, 60000);

function h(tag, attrs){
  var el = document.createElement(tag), k, v, i;
  if(attrs){
    for(k in attrs){
      v = attrs[k];
      if(v === false || v == null) continue;
      if(k === "class") el.className = v;
      else if(k.slice(0,2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
  }
  for(i = 2; i < arguments.length; i++){
    var c = arguments[i];
    if(c == null || c === false) continue;
    el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return el;
}
function str(v, max){return typeof v === "string" ? v.slice(0, max) : "";}

function normalize(id, d){
  d = d || {};
  var date = DATE_RE.test(d.date) ? d.date : "";
  if(!date) return null;
  var end = DATE_RE.test(d.endDate) && d.endDate > date ? d.endDate : "";
  var cost = d.cost === "" || d.cost == null ? null : Number(d.cost);
  if(cost !== null && !(isFinite(cost) && cost >= 0)) cost = null;
  var url = str(d.url, 500);
  return {
    id:id,
    title:str(d.title,120),
    type:TYPES.indexOf(d.type) >= 0 ? d.type : "other",
    date:date, endDate:end,
    allDay:d.allDay === true,
    start:TIME_RE.test(d.start) ? d.start : "",
    end:TIME_RE.test(d.end) ? d.end : "",
    location:str(d.location,200),
    url:URL_RE.test(url) ? url : "",
    ref:str(d.ref,80),
    cost:cost,
    currency:cost !== null && CURRENCIES.indexOf(d.currency) >= 0 ? d.currency : (cost !== null ? "ARS" : ""),
    notes:str(d.notes,2000)
  };
}
function titleOf(e){return e.title || t("ev.untitled");}
function inRange(e){return e.date >= FIRST && e.date <= LAST && (!e.endDate || e.endDate <= LAST);}
function sortKey(e){return (e.allDay || !e.start ? "00:00" : e.start) + e.title.toLowerCase();}
function byDay(list, date){
  return list.filter(function(e){return e.date <= date && date <= (e.endDate || e.date);})
    .sort(function(a,b){return sortKey(a) < sortKey(b) ? -1 : 1;});
}
function eventsOn(date){return byDay(events, date);}
function whenText(e, forDate){
  var parts = [];
  if(e.endDate) parts.push(t("when.dates", {a:shortDate(e.date), b:shortDate(e.endDate)}));
  if(e.allDay) parts.push(t("when.allDay"));
  else if(e.start){
    var s = e.end ? t("when.times", {a:e.start, b:e.end}) : e.start;
    if(e.endDate && forDate && forDate !== e.date) s = t("when.fromFirst", {d:e.start});
    parts.push(s);
  }
  return parts.join(", ");
}
function mapsUrl(place){return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place);}
function directionsUrl(place){return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(place);}
function hostOf(url){
  try{return new URL(url).hostname.replace(/^www\./, "");}catch(e){return url;}
}
function flightNumber(e){
  if(e.type !== "flight") return "";
  var m = /\b([A-Z]{2}|[A-Z]\d|\d[A-Z]) ?(\d{3,4})\b/.exec(e.title);
  return m ? m[1] + m[2] : "";
}

/* ---------- small helpers for the page ---------- */
var main = document.getElementById("main");
var statusEl = document.getElementById("status");
var statusNow = ["status.loading", null];
function setStatus(key, vars){
  statusNow = [key, vars || null];
  statusEl.textContent = t(key, vars);
}

var toastEl = document.getElementById("toast"), toastMsg = document.getElementById("toastMsg");
var toastAct = document.getElementById("toastAct"), toastTimer = null, toastFn = null;
function toast(text, actionLabel, fn){
  clearTimeout(toastTimer);
  toastMsg.textContent = text;
  toastFn = fn || null;
  toastAct.hidden = !fn;
  toastAct.textContent = actionLabel || "";
  toastEl.hidden = false;
  toastTimer = setTimeout(hideToast, fn ? 8000 : 3000);
}
function hideToast(){clearTimeout(toastTimer); toastEl.hidden = true; toastFn = null;}
toastAct.addEventListener("click", function(){var fn = toastFn; hideToast(); if(fn) fn();});

function download(name, text, mime){
  var blob = new Blob([text], {type:mime});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);}, 1000);
}

/* Notes: web addresses and phone numbers become links. */
function linkify(text){
  var frag = document.createDocumentFragment();
  var re = /(https?:\/\/[^\s<>"]+)|(\+?\d[\d ().-]{6,}\d)/g, last = 0, m;
  while((m = re.exec(text))){
    var hit = m[0], href = null, tail = "";
    if(m[1]){
      var cut = /[.,;:!?)\]]+$/.exec(hit);
      if(cut){tail = cut[0]; hit = hit.slice(0, -tail.length);}
      href = hit;
    } else {
      var digits = hit.replace(/[^\d+]/g, "");
      if(digits.replace(/\D/g, "").length >= 8) href = "tel:" + digits;
    }
    if(!href) continue;
    if(m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
    frag.appendChild(m[1] ? h("a",{href:href,target:"_blank",rel:"noopener noreferrer"},hit) : h("a",{href:href},hit));
    if(tail) frag.appendChild(document.createTextNode(tail));
    last = m.index + m[0].length;
  }
  if(last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
  return frag;
}

/* ---------- calendar files (.ics) ---------- */
function icsText(s){return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");}
function icsFold(line){
  var out = [];
  while(line.length > 70){out.push(line.slice(0, 70)); line = " " + line.slice(70);}
  out.push(line);
  return out.join("\r\n");
}
/* Argentina is three hours behind UTC all year. */
function icsUtc(date, time){
  var p = date.split("-"), q = time.split(":");
  var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +q[0] + 3, +q[1]));
  return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z";
}
function icsEvent(e){
  var lines = ["BEGIN:VEVENT", "UID:" + e.id + "@argentina-trip-calendar",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"];
  var lastDay = e.endDate || e.date;
  /* A stay with a check-in time but no end time covers its days whole. */
  if(e.allDay || !e.start || (e.endDate && !e.end)){
    lines.push("DTSTART;VALUE=DATE:" + e.date.replace(/-/g, ""));
    lines.push("DTEND;VALUE=DATE:" + addDays(lastDay, 1).replace(/-/g, ""));
  } else {
    var endTime = e.end;
    if(!endTime){
      var hrs = +e.start.slice(0, 2) + 1;
      endTime = hrs > 23 ? "23:59" : pad(hrs) + e.start.slice(2);
    }
    if(lastDay === e.date && endTime <= e.start) lastDay = addDays(lastDay, 1);   /* runs past midnight */
    lines.push("DTSTART:" + icsUtc(e.date, e.start));
    lines.push("DTEND:" + icsUtc(lastDay, endTime));
  }
  lines.push("SUMMARY:" + icsText(titleOf(e)));
  if(e.location) lines.push("LOCATION:" + icsText(e.location));
  var desc = [];
  if(e.ref) desc.push(t("ev.ref") + ": " + e.ref);
  if(e.cost !== null) desc.push(t("ev.cost") + ": " + money(e.cost, e.currency));
  if(e.url) desc.push(e.url);
  if(e.notes) desc.push(e.notes);
  if(desc.length) lines.push("DESCRIPTION:" + icsText(desc.join("\n")));
  if(e.url) lines.push("URL:" + e.url);
  lines.push("END:VEVENT");
  return lines.map(icsFold).join("\r\n");
}
function icsFile(list){
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//argentina-trip-calendar//EN", "CALSCALE:GREGORIAN"]
    .concat(list.map(icsEvent)).concat(["END:VCALENDAR", ""]).join("\r\n");
}
function shareText(e){
  var lines = [titleOf(e), longDate(e.date) + (whenText(e, null) ? ", " + whenText(e, null) : "")];
  if(e.location) lines.push(e.location, mapsUrl(e.location));
  if(e.ref) lines.push(t("ev.ref") + ": " + e.ref);
  if(e.url) lines.push(e.url);
  if(e.notes) lines.push(e.notes);
  return lines.join("\n");
}

/* ---------- icons and at-a-glance facts ---------- */
var SVG_NS = "http://www.w3.org/2000/svg";
var ICONS = {
  flight:[["path",{d:"M22 2 11 13"}],["path",{d:"M22 2l-7 20-4-9-9-4 20-7z"}]],
  stay:[["path",{d:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"M9.5 21v-7h5v7"}]],
  food:[["path",{d:"M7 2v7a2 2 0 0 0 4 0V2"}],["path",{d:"M9 11v11"}],["path",{d:"M17 2c-2 2-3 5-3 9h3v11"}]],
  activity:[["circle",{cx:12,cy:12,r:10}],["path",{d:"m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"}]],
  transport:[["rect",{x:4,y:3,width:16,height:14,rx:2}],["path",{d:"M4 11h16"}],["path",{d:"M7 17v3M17 17v3"}],["path",{d:"M8 14h.01M16 14h.01"}]],
  other:[["path",{d:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"}],["circle",{cx:12,cy:10,r:3}]]
};
function icon(type){
  var svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "ico");
  svg.setAttribute("aria-hidden", "true");
  (ICONS[type] || ICONS.other).forEach(function(part){
    var el = document.createElementNS(SVG_NS, part[0]);
    for(var k in part[1]) el.setAttribute(k, part[1][k]);
    svg.appendChild(el);
  });
  return svg;
}
function minutesText(m){
  var hh = Math.floor(m / 60), mm = m % 60;
  return (hh ? hh + " h" : "") + (hh && mm ? " " : "") + (mm || !hh ? mm + " min" : "");
}
function minutesOf(time){return +time.slice(0,2) * 60 + +time.slice(3);}
/* Short facts worked out from what is already saved: how long, how many nights, which day of a stay. */
function facts(e, forDate){
  var out = [];
  if(!e.allDay && e.start && e.end && !e.endDate){
    var m = minutesOf(e.end) - minutesOf(e.start);
    if(m <= 0) m += 1440;
    out.push(minutesText(m));
  }
  if(e.endDate){
    var n = daysBetween(e.date, e.endDate);
    if(e.type === "stay"){
      out.push(n === 1 ? t("fact.night1") : t("fact.nights", {n:n}));
      if(forDate) out.push(forDate === e.date ? "Check-in" : forDate === e.endDate ? "Check-out" : t("fact.nightOf", {a:daysBetween(e.date, forDate) + 1, b:n}));
    } else {
      out.push(t("fact.days", {n:n + 1}));
      if(forDate) out.push(t("fact.dayOf", {a:daysBetween(e.date, forDate) + 1, b:n + 1}));
    }
  }
  if(e.cost !== null) out.push(money(e.cost, e.currency));
  return out;
}

/* ---------- rendering ---------- */
var gateNow = ["gate.connecting", false];

function applyLang(){
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent = t(el.getAttribute("data-i18n"));});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));});
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));});
  var langBtn = document.getElementById("langBtn");
  langBtn.textContent = t("lang.other");
  langBtn.setAttribute("lang", lang === "es" ? "en" : "es");
  buildTypeChips();
  statusEl.textContent = t(statusNow[0], statusNow[1]);
  gateMsg.textContent = t(gateNow[0]);
  lErr.hidden = true;
  hideToast();
  render();
}

function canEdit(){return !!session;}

function render(){
  document.querySelectorAll(".tabs button").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.view === view ? "true" : "false");
  });
  var edit = visible && canEdit();
  document.getElementById("addTop").hidden = !edit;
  document.getElementById("fab").hidden = !edit;
  document.getElementById("importBtn").hidden = !edit;
  document.getElementById("allCount").textContent = events.length ? String(events.length) : "";
  document.getElementById("todayBtn").hidden = !(todayIso >= FIRST && todayIso <= LAST) || (view !== "all" && selected === todayIso);
  renderNext();
  renderTrip();
  main.textContent = "";
  if(!visible) return;
  if(view === "all") main.appendChild(renderAll());
  else main.appendChild(h("div",{class:"cols"}, renderMonth(MONTHS[view]), renderDay()));
}

/* The line in the header: where the trip stands and what it holds. */
function renderTrip(){
  var el = document.getElementById("tripLine");
  el.textContent = "";
  if(!visible || !events.length){el.hidden = true; return;}
  var first = events[0].date, last = events[0].endDate || events[0].date, flights = 0, nights = 0;
  events.forEach(function(e){
    var end = e.endDate || e.date;
    if(e.date < first) first = e.date;
    if(end > last) last = end;
    if(e.type === "flight") flights++;
    if(e.type === "stay" && e.endDate) nights += daysBetween(e.date, e.endDate);
  });
  var lead;
  if(todayIso < first){
    var gap = daysBetween(todayIso, first);
    lead = gap === 1 ? t("trip.tomorrow") : t("trip.starts", {n:gap});
  } else if(todayIso > last) lead = t("trip.over");
  else lead = t("trip.day", {n:daysBetween(first, todayIso) + 1, m:daysBetween(first, last) + 1});
  var items = [events.length === 1 ? t("cell.n1") : t("cell.nN", {n:events.length})];
  if(flights) items.push(flights === 1 ? t("trip.flight1") : t("trip.flights", {n:flights}));
  if(nights) items.push(nights === 1 ? t("trip.night1") : t("trip.nights", {n:nights}));
  el.appendChild(h("span",{class:"fact lead"},lead));
  items.forEach(function(x){el.appendChild(h("span",{class:"fact"},x));});
  el.hidden = false;
}

/* The card under the header: the next thing happening. */
function renderNext(){
  var box = document.getElementById("nextUp");
  var now = argentinaNow();
  var next = events.filter(function(e){
    if(e.date > now.date) return true;
    if(e.date < now.date) return false;
    return e.allDay || !e.start || (e.end || e.start) >= now.time;
  }).sort(function(a,b){return (a.date + sortKey(a)) < (b.date + sortKey(b)) ? -1 : 1;})[0];
  if(!visible || !next){box.hidden = true; return;}
  var gap = daysBetween(now.date, next.date);
  var timed = !next.allDay && next.start;
  var rel = gap === 0 ? t("next.today") : gap === 1 ? t("next.tomorrow") : t("next.inDays", {n:gap});
  if(gap === 0 && timed && next.start > now.time) rel += ", " + t("next.in", {d:minutesText(minutesOf(next.start) - minutesOf(now.time))});
  var detail = [longDate(next.date)];
  if(timed) detail.push(next.end ? t("when.times", {a:next.start, b:next.end}) : next.start);
  var extra = facts(next, null).slice(0, 2);
  box.textContent = "";
  box.className = "next t-" + next.type;
  box.appendChild(h("span",{class:"tile"},icon(next.type)));
  box.appendChild(h("span",{class:"next-main"},
    h("span",{class:"micro"},t("next.label") + " · " + t("type." + next.type)),
    h("span",{class:"next-title"},titleOf(next)),
    h("span",{class:"next-meta"},detail.concat(next.location ? [next.location] : []).concat(extra).join(" · "))));
  box.appendChild(h("span",{class:"next-when"},rel));
  box.hidden = false;
  box.onclick = function(){goTo(next.date); scrollToPanel(true);};
}

function renderMonth(mo){
  var name = monthName(mo.m);
  var sec = h("section",{"aria-label":name + " " + mo.y});
  sec.appendChild(h("h2",{class:"sr"}, name + " " + mo.y));
  var wd = h("div",{class:"weekdays","aria-hidden":"true"});
  NAMES[lang].weekdays.forEach(function(w){wd.appendChild(h("div",null,w));});
  sec.appendChild(wd);

  var grid = h("div",{class:"grid",onkeydown:gridKeys});
  var lead = (new Date(mo.y, mo.m, 1).getDay() + 6) % 7;
  var days = new Date(mo.y, mo.m + 1, 0).getDate();
  var i;
  for(i = 0; i < lead; i++) grid.appendChild(h("div",{class:"blank","aria-hidden":"true"}));
  for(i = 1; i <= days; i++) grid.appendChild(renderCell(iso(mo.y, mo.m, i), i));
  sec.appendChild(grid);
  return sec;
}

function renderCell(date, n){
  var evs = eventsOn(date);
  var dow = parse(date).getDay();
  var hol = holiday(date);
  var cls = "cell" + (dow === 0 || dow === 6 ? " weekend" : "") + (hol ? " holiday" : "") +
    (date < todayIso ? " past" : "") + (date === todayIso ? " today" : "") + (date === selected ? " selected" : "");
  var label = longDate(date) + (date === todayIso ? t("cell.today") : "") +
    ", " + (evs.length === 0 ? t("cell.n0") : evs.length === 1 ? t("cell.n1") : t("cell.nN", {n:evs.length})) +
    (hol ? ". " + hol : "");
  var cell = h("button",{type:"button",class:cls,"aria-label":label,"aria-pressed":date === selected ? "true" : "false",title:hol || null,
    onclick:function(){selectDay(date, true); scrollToPanel(false);}});
  cell.dataset.date = date;
  cell.appendChild(h("span",{class:"cell-head"}, h("span",{class:"num"},String(n))));
  /* Stays and other multi-day events go first and are drawn as one bar running across the days. */
  var spans = evs.filter(function(e){return e.endDate;}).sort(function(a,b){return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;});
  var ordered = spans.concat(evs.filter(function(e){return !e.endDate;}));
  ordered.slice(0,4).forEach(function(e){
    if(e.endDate){
      var first = e.date === date, last = e.endDate === date;
      var named = first || dow === 1 || n === 1;
      cell.appendChild(h("span",{class:"chip bar t-" + e.type + (first || dow === 1 ? " bar-start" : "") + (last || dow === 0 ? " bar-end" : "") + (first ? " bar-first" : "")},
        named ? titleOf(e) : " "));
    } else {
      cell.appendChild(h("span",{class:"chip t-" + e.type},
        !e.allDay && e.start ? h("span",{class:"ct"},e.start) : null, titleOf(e)));
    }
  });
  if(evs.length > 4) cell.appendChild(h("span",{class:"more"}, t("cell.more", {n:evs.length - 4})));
  if(evs.length){
    var ticks = h("span",{class:"ticks"});
    ordered.slice(0,3).forEach(function(e){ticks.appendChild(h("span",{class:"tick t-" + e.type}));});
    cell.appendChild(ticks);
  }
  return cell;
}
function focusCell(date){
  var el = main.querySelector('.cell[data-date="' + date + '"]');
  if(el) el.focus({preventScroll:true});
}
function selectDay(date, focus){
  if(date < FIRST || date > LAST) return;
  selected = date;
  view = date.slice(0,7) === "2027-01" ? "jan" : "dec";
  render();
  if(focus) focusCell(date);
}
function gridKeys(ev){
  var step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7}[ev.key];
  if(!step) return;
  ev.preventDefault();
  selectDay(addDays(selected, step), true);
}
/* On a phone the day's events sit below the month, so bring them into view. */
function scrollToPanel(always){
  var panel = main.querySelector(".panel");
  if(!panel || !window.matchMedia("(max-width:900px)").matches) return;
  var top = panel.getBoundingClientRect().top;
  if(!always && top < window.innerHeight - 160) return;
  var calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  panel.scrollIntoView({behavior:calm ? "auto" : "smooth", block:"start"});
}

function renderDay(){
  var evs = eventsOn(selected);
  var hol = holiday(selected);
  var panel = h("aside",{class:"panel","aria-label":t("day.aria", {d:longDate(selected)})});
  panel.appendChild(h("div",{class:"panel-head"},
    h("h2",null,longDate(selected)),
    h("div",{class:"steps"},
      h("button",{type:"button",class:"step","aria-label":t("day.prev"),disabled:selected <= FIRST,onclick:function(){selectDay(addDays(selected, -1), false);}},"‹"),
      h("button",{type:"button",class:"step","aria-label":t("day.next"),disabled:selected >= LAST,onclick:function(){selectDay(addDays(selected, 1), false);}},"›"))));
  if(hol) panel.appendChild(h("p",{class:"holiday-note"},hol));
  if(evs.length){
    var ul = h("ul",{class:"ev-list"});
    evs.forEach(function(e){ul.appendChild(renderMini(e, selected));});
    panel.appendChild(ul);
  } else {
    panel.appendChild(h("p",{class:"empty"}, !loaded ? t("status.loading") : canEdit() ? t("day.empty") : t("day.emptyOffline")));
  }
  if(canEdit()) panel.appendChild(h("button",{type:"button",class:"btn primary",onclick:function(){openEditor(null, selected);}}, t("day.addOn", {d:shortDate(selected)})));
  return panel;
}

/* The small card in the day panel: time, title and one line of context.
   Clicking it opens the full card. */
function renderMini(e, forDate){
  var name = titleOf(e);
  var laterDay = !!(e.endDate && forDate && forDate !== e.date);
  var timed = !e.allDay && e.start && !laterDay;
  var side = h("span",{class:"ev-side"});
  if(timed){
    side.appendChild(h("span",{class:"ev-start"},e.start));
    if(e.end) side.appendChild(h("span",{class:"ev-end"},e.end));
  } else side.appendChild(h("span",{class:"tile"},icon(e.type)));
  var meta = facts(e, forDate);
  if(e.allDay) meta.unshift(t("when.allDay"));
  var btn = h("button",{type:"button",class:"mini","aria-label":t("ev.open", {d:name}),onclick:function(){openDetail(e, forDate);}},
    side,
    h("span",{class:"mini-body"},
      h("span",{class:"micro ev-type"}, timed ? icon(e.type) : null, t("type." + e.type)),
      h("span",{class:"mini-title"},name),
      e.location ? h("span",{class:"mini-line"},e.location) : null,
      meta.length ? h("span",{class:"mini-line"},meta.join(" · ")) : null));
  return h("li",{class:"ev-mini t-" + e.type}, btn);
}
var detail = document.getElementById("detail"), detailBody = document.getElementById("detailBody");
function openDetail(e, forDate){
  detailBody.textContent = "";
  detailBody.appendChild(renderEvent(e, forDate));
  document.getElementById("detailDate").textContent = longDate(forDate || e.date);
  if(typeof detail.showModal === "function") detail.showModal(); else detail.setAttribute("open","");
  document.getElementById("detailClose").focus();
}
function closeDetail(){if(detail.open) detail.close();}
document.getElementById("detailClose").addEventListener("click", closeDetail);
detail.addEventListener("click", function(ev){if(ev.target === detail) closeDetail();});

function renderEvent(e, forDate){
  var li = h("li",{class:"ev t-" + e.type});
  var name = titleOf(e);
  var laterDay = !!(e.endDate && forDate && forDate !== e.date);
  var timed = !e.allDay && e.start && !laterDay;

  /* Left: the time, or the type's icon when there is no time to show. */
  var side = h("div",{class:"ev-side"});
  if(timed){
    side.appendChild(h("span",{class:"ev-start"},e.start));
    if(e.end) side.appendChild(h("span",{class:"ev-end"},e.end));
  } else side.appendChild(h("span",{class:"tile"},icon(e.type)));
  li.appendChild(side);

  var body = h("div",{class:"ev-body"});
  var when = [];
  if(e.endDate) when.push(t("when.dates", {a:shortDate(e.date), b:shortDate(e.endDate)}));
  if(e.allDay) when.push(t("when.allDay"));
  else if(e.start && laterDay) when.push(t("when.fromFirst", {d:e.start}));
  body.appendChild(h("div",{class:"ev-when"},
    h("span",{class:"micro ev-type"}, timed ? icon(e.type) : null, t("type." + e.type)),
    when.length ? h("span",null,when.join(", ")) : null));
  body.appendChild(h("p",{class:"ev-title"},name));
  var fl = facts(e, forDate);
  if(fl.length){
    var row = h("p",{class:"facts"});
    fl.forEach(function(x){row.appendChild(h("span",{class:"fact"},x));});
    body.appendChild(row);
  }
  if(e.location){
    body.appendChild(h("p",{class:"ev-line ev-place"},
      h("a",{href:mapsUrl(e.location),target:"_blank",rel:"noopener noreferrer","aria-label":t("ev.maps", {d:e.location})},e.location),
      h("a",{class:"pill",href:directionsUrl(e.location),target:"_blank",rel:"noopener noreferrer"},t("ev.directions"))));
  }
  var flight = flightNumber(e);
  if(flight){
    body.appendChild(h("p",{class:"ev-line"},
      h("a",{href:"https://www.google.com/search?q=" + encodeURIComponent(flight + " flight status"),target:"_blank",rel:"noopener noreferrer"},t("ev.flight", {d:flight}))));
  }
  if(e.ref){
    body.appendChild(h("p",{class:"ev-line ev-ref"},
      h("span",{class:"micro"},t("ev.refShort")), h("span",{class:"code"},e.ref),
      h("button",{type:"button",class:"pill",onclick:function(){copyText(e.ref);}},t("ev.copy"))));
  }
  if(e.url){
    body.appendChild(h("p",{class:"ev-line"}, h("span",{class:"micro"},t("ev.link")), " ",
      h("a",{href:e.url,target:"_blank",rel:"noopener noreferrer"},hostOf(e.url))));
  }
  if(e.notes) body.appendChild(h("p",{class:"ev-line notes"},linkify(e.notes)));

  var act = h("div",{class:"ev-actions"});
  if(canEdit()){
    act.appendChild(h("button",{type:"button",class:"act","aria-label":t("ev.editAria", {d:name}),onclick:function(){openEditor(e);}},t("ev.edit")));
    act.appendChild(h("button",{type:"button",class:"act",onclick:function(){openEditor(e, null, true);}},t("ev.dup")));
  }
  act.appendChild(h("button",{type:"button",class:"act","aria-label":t("ev.calAria", {d:name}),title:t("ev.calAria", {d:name}),onclick:function(){
    download("event.ics", icsFile([e]), "text/calendar");
    setStatus("status.ics");
  }},t("ev.cal")));
  if(navigator.share){
    act.appendChild(h("button",{type:"button",class:"act",onclick:function(){
      navigator.share({title:name, text:shareText(e)}).catch(function(){});
    }},t("ev.share")));
  }
  li.appendChild(body);
  li.appendChild(act);
  return li;
}
function copyText(text){
  var done = function(){toast(t("ev.copied", {d:text}));};
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function(){});
}

/* Agenda: every day on which something starts or ends, showing everything
   happening that day, so a stay appears on its first and its last day. */
function matches(e){
  if(filterType && e.type !== filterType) return false;
  if(!filterText) return true;
  var q = filterText.toLowerCase();
  return [e.title, e.location, e.notes, e.ref, t("type." + e.type)].join(" ").toLowerCase().indexOf(q) >= 0;
}
function renderAll(){
  var box = h("section",{class:"all","aria-label":t("all.aria")});
  if(!events.length){
    var empty = h("div",{class:"all-empty"}, h("p",null, loaded ? t("all.empty") : t("status.loading")));
    if(loaded && canEdit()) empty.appendChild(h("button",{type:"button",class:"btn primary",onclick:function(){openEditor(null, selected);}},t("add")));
    box.appendChild(empty);
    return box;
  }
  var list = h("div",{class:"agenda"});
  var search = h("input",{type:"search",class:"search","aria-label":t("all.search"),placeholder:t("all.searchPh"),autocomplete:"off",
    oninput:function(){filterText = search.value.trim(); renderAgenda(list);}});
  search.value = filterText;
  var chips = h("div",{class:"filters",role:"group","aria-label":t("all.filter")});
  function chip(type, label){
    return h("button",{type:"button",class:"filter" + (type ? " t-" + type : ""),"aria-pressed":filterType === type ? "true" : "false",
      onclick:function(){
        filterType = type;
        chips.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed", "false");});
        this.setAttribute("aria-pressed", "true");
        renderAgenda(list);
      }}, type ? icon(type) : null, label);
  }
  chips.appendChild(chip("", t("all.allTypes")));
  TYPES.filter(function(k){return events.some(function(e){return e.type === k;});})
    .forEach(function(k){chips.appendChild(chip(k, t("type." + k)));});
  box.appendChild(h("div",{class:"tools"}, search, chips));
  box.appendChild(list);
  renderAgenda(list);
  return box;
}
function renderAgenda(list){
  list.textContent = "";
  var shown = events.filter(matches);
  if(!shown.length){list.appendChild(h("p",{class:"empty"},t("all.none"))); return;}
  var totals = {};
  shown.forEach(function(e){if(e.cost !== null) totals[e.currency] = (totals[e.currency] || 0) + e.cost;});
  var sums = CURRENCIES.filter(function(c){return totals[c] != null;}).map(function(c){return money(totals[c], c);});
  list.appendChild(h("p",{class:"summary"},
    shown.length === 1 ? t("cell.n1") : t("cell.nN", {n:shown.length}),
    sums.length ? h("span",null," · " + t("all.total") + ": " + sums.join(" + ")) : null));
  var seen = {};
  shown.forEach(function(e){seen[e.date] = 1; if(e.endDate) seen[e.endDate] = 1;});
  Object.keys(seen).sort().forEach(function(d){
    var day = h("div",{class:"all-day" + (d < todayIso ? " past" : "")});
    var canShow = d >= FIRST && d <= LAST;
    var dd = parse(d);
    var num = h("span",{class:"dnum"},String(dd.getDate()));
    var sub = h("span",{class:"micro"},NAMES[lang].weekdays[(dd.getDay() + 6) % 7] + " · " + NAMES[lang].short[dd.getMonth()]);
    day.appendChild(h("h3",null, canShow
      ? h("button",{type:"button",title:t("all.show"),"aria-label":longDate(d),onclick:function(){goTo(d);}},num,sub)
      : h("span",{class:"dstatic","aria-label":longDate(d) + " " + d.slice(0,4)},num,sub),
      d === todayIso ? h("span",{class:"micro badge"},t("today")) : null));
    var ul = h("ul",{class:"ev-list"});
    byDay(shown, d).forEach(function(e){ul.appendChild(renderEvent(e, d));});
    day.appendChild(ul);
    list.appendChild(day);
  });
}
function goTo(date){
  if(date >= FIRST && date <= LAST){
    selected = date;
    view = date.slice(0,7) === "2027-01" ? "jan" : "dec";
  }
  render();
}

/* ---------- editor ---------- */
var dlg = document.getElementById("editor");
var form = document.getElementById("editorForm");
var f = {};
["Title","Types","Date","EndDate","AllDay","Start","End","Location","Url","Ref","Cost","Currency","Notes","Err","Save","Cancel","Delete"].forEach(function(k){
  f[k] = document.getElementById("f" + k);
});
function buildTypeChips(){
  var current = getType();
  f.Types.textContent = "";
  TYPES.forEach(function(k){
    f.Types.appendChild(h("label",{class:"typechip t-" + k},
      h("input",{type:"radio",name:"fType",value:k,class:"sr"}), h("span",null,icon(k),t("type." + k))));
  });
  setType(current || "activity");
}
function getType(){
  var on = f.Types.querySelector("input:checked");
  return on ? on.value : "";
}
function setType(k){
  var el = f.Types.querySelector('input[value="' + k + '"]');
  if(el) el.checked = true;
}
CURRENCIES.forEach(function(c){f.Currency.appendChild(h("option",{value:c},c));});
function syncTimes(){document.getElementById("timeRow").hidden = f.AllDay.checked;}
f.AllDay.addEventListener("change", syncTimes);
f.Cancel.addEventListener("click", function(){dlg.close();});
f.Delete.addEventListener("click", function(){
  var e = events.filter(function(x){return x.id === editingId;})[0];
  dlg.close();
  if(e) removeEvent(e);
});
form.addEventListener("submit", function(ev){ev.preventDefault(); submit();});
/* A stay usually ends later than it starts: keep the last day from sitting before the first. */
f.Date.addEventListener("change", function(){
  f.EndDate.min = f.Date.value || FIRST;
  if(f.EndDate.value && f.EndDate.value < f.Date.value) f.EndDate.value = "";
});

function showErr(text){f.Err.textContent = text; f.Err.hidden = !text;}
function openEditor(e, date, asCopy){
  closeDetail();
  editingId = e && !asCopy ? e.id : null;
  document.getElementById("dlgTitle").textContent = t(editingId ? "dlg.edit" : "dlg.add");
  f.Title.value = e ? e.title : "";
  setType(e ? e.type : "activity");
  f.Date.value = e ? e.date : (date || selected);
  f.EndDate.value = e ? e.endDate : "";
  f.EndDate.min = f.Date.value || FIRST;
  f.AllDay.checked = e ? e.allDay : false;
  f.Start.value = e ? e.start : "";
  f.End.value = e ? e.end : "";
  f.Location.value = e ? e.location : "";
  f.Url.value = e ? e.url : "";
  f.Ref.value = e ? e.ref : "";
  f.Cost.value = e && e.cost !== null ? String(e.cost) : "";
  f.Currency.value = e && e.currency ? e.currency : (store("trip-currency") || "ARS");
  f.Notes.value = e ? e.notes : "";
  document.getElementById("extraFields").hidden = !extras;
  f.Delete.hidden = !editingId;
  showErr("");
  syncTimes();
  if(typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open","");
  f.Title.focus();
}

function submit(){
  if(saving) return;
  var title = f.Title.value.trim();
  var date = f.Date.value, endDate = f.EndDate.value;
  if(!title){showErr(t("err.title")); f.Title.focus(); return;}
  if(!DATE_RE.test(date)){showErr(t("err.date")); f.Date.focus(); return;}
  if(date < FIRST || date > LAST){showErr(t("err.range")); f.Date.focus(); return;}
  if(endDate && endDate < date){showErr(t("err.endBefore")); f.EndDate.focus(); return;}
  if(endDate && endDate > LAST){showErr(t("err.endRange")); f.EndDate.focus(); return;}
  if(endDate === date) endDate = "";
  var url = f.Url.value.trim();
  if(url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) url = "https://" + url;
  if(url && !URL_RE.test(url)){showErr(t("err.url")); f.Url.focus(); return;}
  var costText = f.Cost.value.trim().replace(/\s/g, "");
  if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(costText)) costText = costText.replace(/\./g, "").replace(",", ".");   /* 45.000,50 */
  else costText = costText.replace(",", ".");
  var cost = costText === "" ? null : Number(costText);
  if(cost !== null && !(isFinite(cost) && cost >= 0)){showErr(t("err.cost")); f.Cost.focus(); return;}
  var allDay = f.AllDay.checked;
  var data = {
    title:title, type:getType() || "other", date:date, endDate:endDate, allDay:allDay,
    start:allDay ? "" : f.Start.value, end:allDay ? "" : f.End.value,
    location:f.Location.value.trim(), url:url, ref:f.Ref.value.trim(),
    cost:cost, currency:cost !== null ? f.Currency.value : "", notes:f.Notes.value.trim()
  };
  if(cost !== null) store("trip-currency", f.Currency.value);
  saving = true; f.Save.disabled = true; f.Save.textContent = t("f.saving");
  saveEvent(editingId, data).then(function(){
    dlg.close();
    goTo(date);
    scrollToPanel(false);
  }).catch(function(err){
    showErr(t(writeErrorKey(err, "save")));
  }).then(function(){
    saving = false; f.Save.disabled = false; f.Save.textContent = t("f.save");
  });
}

function writeErrorKey(err, verb){
  return (err && err.code === "42501" ? "err.denied." : "err.net.") + verb;
}

/* ---------- storage (Supabase) ---------- */
var cfg = window.TRIP_CONFIG || {};
var sb = null, session = null, channel = null;
var gate = document.getElementById("gate"), appEl = document.getElementById("app");
var gateMsg = document.getElementById("gateMsg"), loginForm = document.getElementById("loginForm");
var lErr = document.getElementById("lErr"), lBtn = document.getElementById("lBtn");

function toRow(d){
  var row = {title:d.title || t("ev.untitled"), type:d.type, date:d.date, end_date:d.endDate || null, all_day:!!d.allDay,
    start_time:d.start || null, end_time:d.end || null, location:d.location || null,
    ref:d.ref || null, notes:d.notes || null, updated_at:new Date().toISOString()};
  if(extras){
    row.url = d.url || null;
    row.cost = d.cost == null ? null : d.cost;
    row.currency = d.cost == null ? null : (d.currency || "ARS");
  }
  return row;
}
function fromRow(r){
  return normalize(String(r.id), {title:r.title, type:r.type, date:r.date, endDate:r.end_date || "", allDay:r.all_day,
    start:(r.start_time || "").slice(0,5), end:(r.end_time || "").slice(0,5),
    location:r.location || "", url:r.url || "", ref:r.ref || "", cost:r.cost, currency:r.currency || "", notes:r.notes || ""});
}

/* A copy of the events stays on this device so the trip can be read
   without a connection. Signing out removes it. */
function readCache(){
  try{
    var c = JSON.parse(store("trip-cache") || "null");
    if(c && Array.isArray(c.events)) return c;
  }catch(e){}
  return null;
}
function writeCache(){
  cacheAt = Date.now();
  store("trip-cache", JSON.stringify({at:cacheAt, events:events}));
}
function cacheLabel(){
  var d = new Date(cacheAt);
  return shortDate(iso(d.getFullYear(), d.getMonth(), d.getDate())) + ", " + pad(d.getHours()) + ":" + pad(d.getMinutes());
}
function showOffline(){
  if(cacheAt) setStatus("status.offline", {d:cacheLabel()}); else setStatus("status.loadFail");
}

/* Finds out once whether the database has the link and cost columns. */
function probeExtras(){
  return sb.from("events").select("url,cost,currency").limit(1).then(function(res){
    if(!res.error) extras = true;
    else if(res.error.code === "42703" || res.error.code === "PGRST204") extras = false;
    store("trip-extras", extras ? "1" : "0");
  }, function(){});
}
/* Resolves to true when the events were loaded. Leaves the status line alone
   on success when asked, so callers can say what just happened. */
function loadEvents(quiet){
  if(!session) return Promise.resolve(false);
  return sb.from("events").select("*").then(function(res){
    if(res.error){
      loaded = loaded || !!cacheAt;
      showOffline();
      render();
      return false;
    }
    loaded = true;
    events = res.data.map(fromRow).filter(Boolean);
    writeCache();
    if(!quiet) setStatus("status.sync");
    render();
    return true;
  }, function(){
    showOffline();
    render();
    return false;
  });
}
function saveEvent(id, data){
  var q = id ? sb.from("events").update(toRow(data)).eq("id", id).select()
             : sb.from("events").insert(toRow(data)).select();
  return q.then(function(res){
    if(res.error) throw res.error;
    if(!res.data || !res.data.length) throw {code:"42501"};
    return loadEvents();
  });
}
function removeEvent(e){
  sb.from("events").delete().eq("id", e.id).select().then(function(res){
    if(res.error){setStatus(writeErrorKey(res.error, "delete")); render(); return;}
    var removed = !!(res.data && res.data.length);
    return loadEvents(!removed).then(function(ok){
      if(removed){
        toast(t("toast.deleted", {d:titleOf(e)}), t("toast.undo"), function(){
          sb.from("events").insert(toRow(e)).select().then(function(back){
            if(back.error){setStatus(writeErrorKey(back.error, "save")); return;}
            return loadEvents(true).then(function(){setStatus("status.restored");});
          }, function(){setStatus("err.net.save");});
        });
        return;
      }
      if(!ok) return;
      /* Nothing was deleted. If the event is still there, the database
         refused; if it is gone, the other device deleted it first. */
      if(events.some(function(x){return x.id === e.id;})) setStatus("err.denied.delete");
      else setStatus("status.sync");
    });
  }, function(){setStatus("err.net.delete"); render();});
}

function showGate(key, withForm){
  visible = false;
  gate.hidden = false; appEl.hidden = true;
  gateNow = [key, withForm];
  gateMsg.textContent = t(key);
  loginForm.hidden = !withForm;
  render();
}
function showApp(){
  visible = true;
  gate.hidden = true; appEl.hidden = false;
}
function applySession(){
  showApp();
  document.getElementById("who").textContent = session.user.email || "";
  document.getElementById("account").hidden = false;
  if(!loaded) setStatus("status.loading");
  render();
  probeExtras().then(function(){return loadEvents();});
  if(!channel){
    channel = sb.channel("events-changes")
      .on("postgres_changes", {event:"*", schema:"public", table:"events"}, function(){loadEvents();})
      .subscribe();
  }
}
function dropSession(signedOut){
  if(channel){sb.removeChannel(channel); channel = null;}
  document.getElementById("account").hidden = true;
  if(signedOut){
    store("trip-cache", null);
    cacheAt = 0; events = []; loaded = false;
  }
  /* No connection and a saved copy: keep showing it, read-only. */
  if(!signedOut && cacheAt && navigator.onLine === false){
    showApp();
    showOffline();
    render();
    return;
  }
  hideToast();
  showGate("gate.signIn", true);
}

loginForm.addEventListener("submit", function(ev){
  ev.preventDefault();
  lErr.hidden = true;
  lBtn.disabled = true; lBtn.textContent = t("login.busy");
  sb.auth.signInWithPassword({email:document.getElementById("lEmail").value.trim(), password:document.getElementById("lPass").value})
    .then(function(res){
      if(res.error){
        lErr.textContent = t(res.error.status === 400 ? "login.bad" : "login.net");
        lErr.hidden = false;
      } else {
        document.getElementById("lPass").value = "";
      }
    })
    .catch(function(){lErr.textContent = t("login.net"); lErr.hidden = false;})
    .then(function(){lBtn.disabled = false; lBtn.textContent = t("login.btn");});
});
document.getElementById("signOut").addEventListener("click", function(){sb.auth.signOut();});
document.addEventListener("visibilitychange", function(){
  if(document.hidden) return;
  refreshToday();
  if(session) loadEvents();
});
window.addEventListener("online", function(){
  if(!sb) return;
  if(session) loadEvents(); else sb.auth.refreshSession().catch(function(){});
});
window.addEventListener("offline", function(){if(visible) showOffline();});

document.querySelectorAll(".tabs button").forEach(function(b){
  b.addEventListener("click", function(){view = b.dataset.view; render();});
});
document.getElementById("todayBtn").addEventListener("click", function(){goTo(todayIso); focusCell(todayIso); scrollToPanel(false);});
document.getElementById("addTop").addEventListener("click", function(){openEditor(null, selected);});
document.getElementById("addFab").addEventListener("click", function(){openEditor(null, selected);});
document.getElementById("langBtn").addEventListener("click", function(){
  lang = lang === "es" ? "en" : "es";
  store("trip-lang", lang);
  applyLang();
});

document.getElementById("exportBtn").addEventListener("click", function(){
  download("argentina-trip-events.json",
    JSON.stringify({app:"argentina-trip-calendar", exportedAt:new Date().toISOString(), events:events}, null, 2), "application/json");
  if(events.length === 1) setStatus("status.exported1"); else setStatus("status.exportedN", {n:events.length});
});
document.getElementById("icsBtn").addEventListener("click", function(){
  download("argentina-trip.ics", icsFile(events), "text/calendar");
  setStatus("status.ics");
});
var importFile = document.getElementById("importFile");
document.getElementById("importBtn").addEventListener("click", function(){importFile.click();});
importFile.addEventListener("change", function(){
  var file = importFile.files && importFile.files[0];
  if(!file) return;
  var reader = new FileReader();
  reader.onload = function(){
    try{
      var raw = JSON.parse(reader.result);
      var list = Array.isArray(raw) ? raw : raw && raw.events;
      if(!Array.isArray(list)) throw new Error("no events");
      var valid = list.map(function(d){return normalize("x", d);}).filter(Boolean);
      var rows = valid.filter(inRange).map(toRow);
      var skipped = valid.length - rows.length;
      if(!rows.length){setStatus("import.none"); importFile.value = ""; return;}
      sb.from("events").insert(rows).select().then(function(res){
        if(res.error){setStatus(writeErrorKey(res.error, "save")); return;}
        return loadEvents(true).then(function(ok){
          if(!ok) return;
          if(skipped) setStatus("status.importedSkip", {n:rows.length, m:skipped});
          else if(rows.length === 1) setStatus("status.imported1");
          else setStatus("status.importedN", {n:rows.length});
        });
      }, function(){setStatus("err.net.save");});
    }catch(e){
      setStatus("import.bad");
    }
    importFile.value = "";
  };
  reader.onerror = function(){setStatus("import.read");};
  reader.readAsText(file);
});

applyLang();

if(!window.supabase || !window.supabase.createClient){
  showGate("gate.noLib", false);
} else if(!cfg.url || !cfg.key || /YOUR-/.test(cfg.url + cfg.key)){
  showGate("gate.noConfig", false);
} else {
  sb = window.supabase.createClient(cfg.url, cfg.key);
  var cached = readCache();
  if(cached){
    /* Show the saved copy straight away; the live data replaces it once signed in. */
    events = cached.events.map(function(d){return normalize(String(d && d.id), d);}).filter(Boolean);
    cacheAt = +cached.at || 0;
    loaded = true;
    showApp();
    setStatus("status.connecting");
    render();
  }
  sb.auth.onAuthStateChange(function(evt, s){
    setTimeout(function(){
      var same = !!(session && s && session.user.id === s.user.id);
      session = s || null;
      if(session){if(!same) applySession();}
      else dropSession(evt === "SIGNED_OUT");
    }, 0);
  });
  /* Keeps the page itself available without a connection. */
  if("serviceWorker" in navigator){
    /* When a newer version of the page takes over, load it straight away
       (unless something is being typed), so nobody stays on an old version. */
    var hadWorker = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", function(){
      if(!hadWorker || reloaded || dlg.open) return;
      reloaded = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js", {updateViaCache:"none"}).then(function(reg){
      document.addEventListener("visibilitychange", function(){if(!document.hidden) reg.update().catch(function(){});});
    }).catch(function(){});
  }
}
})();
