/* 진단은 누구나 답을 보낼 수 있다. 저장된 답을 불러올 때와 주소에서 이름을 읽을 때,
   화면에서 코드로 쓰일 수 있는 글자를 모양이 비슷한 보통 글자로 바꾼다. 화면을 그리는 코드보다 먼저 불러온다. */
(function(){
  var MAP={'<':'‹','>':'›','"':'”',"'":'’','`':'‘','&':'＆','\\':'＼'};
  function text(s){ return s.replace(/[<>"'`&\\]/g,function(c){ return MAP[c]; }); }
  function clean(v){
    if(typeof v==='string'){
      if(/^\s*[\[{]/.test(v)){ try{ return JSON.stringify(clean(JSON.parse(v))); }catch(e){} }
      return text(v);
    }
    if(Array.isArray(v)) return v.map(clean);
    if(v&&typeof v==='object'){ var o={}; Object.keys(v).forEach(function(k){ if(k!=='__proto__') o[text(k)]=clean(v[k]); }); return o; }
    return v;
  }
  window.oreumClean=clean;
  var send=window.fetch;
  window.fetch=function(u,opt){
    var p=send.apply(this,arguments), m=/[?&]action=(\w+)/.exec(String(u&&u.url||u));
    /* 통신문 편집본(reportEdits)은 원장님 열쇠로만 저장되는 꾸민 글이라 그대로 둔다 */
    if(!m||m[1]==='reportEdits') return p;
    return p.then(function(r){ var j=r.json.bind(r); r.json=function(){ return j().then(clean); }; return r; });
  };
  var get=URLSearchParams.prototype.get;
  URLSearchParams.prototype.get=function(k){ var v=get.call(this,k); return v==null?v:text(v); };
})();
