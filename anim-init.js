/* Entrance animations are armed ONLY when the page is actually rendering.
   We add html.anim inside requestAnimationFrame — a backgrounded/frozen iframe
   never fires rAF, so .anim is never added and content stays at its visible base
   state. A foreground load fires rAF before first paint, so there's no flash.
   We also drop .anim whenever the page is hidden, so a capture mid-life is safe.
   Loaded render-blocking in <head>. */
(function(){
  var d = document.documentElement, armed = false;
  function arm(){ if(!armed){ armed = true; d.classList.add('anim'); } }
  function tryArm(){ if(document.visibilityState === 'visible'){ requestAnimationFrame(arm); } }
  tryArm();
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'visible') tryArm();
    else { armed = false; d.classList.remove('anim'); }
  });
})();
