/* Thin wrapper over a Supabase Realtime channel: broadcast messages + presence. Nothing is stored. */
function ladderConnect(code, presence, h){
  const cfg = window.LADDER_CONFIG;
  if(!window.supabase || !cfg){ h.status && h.status("OFFLINE"); return null; }
  const client = window.supabase.createClient(cfg.url, cfg.key, {realtime:{params:{eventsPerSecond:20}}});
  const ch = client.channel("ladder-" + code, {config:{broadcast:{self:false, ack:false}, presence:{key:presence.id}}});
  ["state","progress","hello","cmd"].forEach(ev => ch.on("broadcast", {event:ev}, m => { try{ h.msg && h.msg(ev, m.payload || {}); }catch(e){ console.error(e); } }));
  ch.on("presence", {event:"sync"}, () => {
    const st = ch.presenceState(), list = [];
    for(const k in st){ const metas = st[k]; if(metas && metas.length) list.push(Object.assign({}, metas[metas.length-1])); }
    h.presence && h.presence(list);
  });
  ch.subscribe(status => {
    if(status === "SUBSCRIBED") ch.track(presence).catch(()=>{});
    h.status && h.status(status);
  });
  return {
    send(event, payload){ try{ return ch.send({type:"broadcast", event, payload}); }catch(e){} },
    track(p){ presence = p; try{ return ch.track(p); }catch(e){} }
  };
}
function ladderId(){
  /* One id per browser tab, so two tabs (or a shared tablet) count as separate players. Records are kept by name. */
  let id; try{ id = sessionStorage.getItem("lizLadder.id"); }catch(e){}
  if(!id){ id = Math.random().toString(36).slice(2,10); try{ sessionStorage.setItem("lizLadder.id", id); }catch(e){} }
  return id;
}
