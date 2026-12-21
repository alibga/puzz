try{var _t=localStorage.getItem("deadoku.theme");document.documentElement.setAttribute("data-theme",_t==="dark"?"dark":"light")}catch(e){document.documentElement.setAttribute("data-theme","light")}
try{if(location.pathname==='/'&&/[?&](case|daily)=/.test(location.search)){location.replace('/play/'+location.search+location.hash);}}catch(e){}

