/* Keeps the page's own files available without a connection.
   The network is always tried first, and the browser is told to check with
   the server instead of trusting its own stored copy, so a new version
   shows up on the next load; the saved copy is only used with no connection.
   Requests to the database are never touched or stored here. */
var CACHE = "trip-shell-v2";
var SHELL = ["./", "index.html", "styles.css", "app.js", "config.js", "vendor/supabase.js",
  "vendor/fonts/bricolage-grotesque-latin.woff2", "vendor/fonts/instrument-sans-latin.woff2",
  "icon.svg", "icon-180.png", "manifest.webmanifest"];

self.addEventListener("install", function(ev){
  ev.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(SHELL.map(function(u){return new Request(u, {cache:"no-cache"});}));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate", function(ev){
  ev.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k !== CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch", function(ev){
  var req = ev.request;
  if(req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  ev.respondWith(
    fetch(req.url, {cache:"no-cache"}).then(function(res){
      if(res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){c.put(req, copy);});
      }
      return res;
    }).catch(function(){
      return caches.match(req, {ignoreSearch:true}).then(function(hit){
        return hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error());
      });
    })
  );
});
