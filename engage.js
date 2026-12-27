/**
 * engage.js — 읽기 편하게 돕는 작은 도우미
 * 1) 어디까지 읽었는지 위쪽에 가는 줄로 보여 준다
 * 2) 글 끝에 이어 읽을 쪽을 보여 준다(있는 쪽만)
 * 지어낸 숫자 · 붙잡는 창 · 스스로 넘어가는 화면은 넣지 않는다
 */
(function(){
  // [1] 읽은 만큼 보여 주는 줄 (쪽에 이미 있으면 만들지 않는다)
  if(!document.getElementById('scrollProgress')){
    var bar=document.createElement('div');
    bar.id='scrollProgress';
    bar.style.cssText='position:fixed;top:0;left:0;height:3px;background:#8B5CF6;z-index:9999;width:0;';
    document.body.appendChild(bar);
    window.addEventListener('scroll',function(){
      var h=document.documentElement.scrollHeight-window.innerHeight;
      bar.style.width=(h>0?Math.min(window.scrollY/h*100,100):0)+'%';
    },{passive:true});
  }
  // [2] 이어 읽기
  var list=[
    ['이 옷으로 들어갈 수 있을까','/interactive/dresscode.html'],
    ['나는 클럽형일까 라운지형일까','/interactive/quiz.html'],
    ['술 마신 날 집에 가는 법','/interactive/safety.html'],
    ['N빵 계산기','/community/calculator.html'],
    ['나이트 가기 전 다섯 가지','/community/tips.html'],
    ['업종마다 다른 옷차림','/community/fashion.html'],
    ['동네별로 찾기','/map/'],
    ['새벽 늦게까지 여는 곳','/ranking/'],
    ['강남과 홍대, 어디가 맞을까','/magazine/'],
    ['요일마다 다른 밤','/events/']
  ];
  var cta=document.querySelector('.large-cta');
  if(!cta) return;
  var path=location.pathname, n=0, i;
  for(i=0;i<path.length;i++) n+=path.charCodeAt(i);   // 쪽마다 다른 자리에서 시작
  list=list.filter(function(x){return path.indexOf(x[1])!==0;});
  var box=document.createElement('nav');
  box.setAttribute('aria-label','이어 읽기');
  box.style.cssText='padding:20px 16px;';
  var out='<h2 style="font-size:17px;font-weight:800;color:#111;margin-bottom:12px;">이어 읽기</h2>';
  for(i=0;i<4;i++){
    var x=list[(n+i*3)%list.length];
    if(out.indexOf('"'+x[1]+'"')<0) out+='<a href="'+x[1]+'" target="_blank" rel="noopener noreferrer" style="display:block;padding:14px 16px;margin-bottom:8px;background:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;text-decoration:none;color:#111;font-size:16px;font-weight:600;">'+x[0]+' &rarr;</a>';
  }
  box.innerHTML=out;
  cta.parentNode.insertBefore(box,cta);
})();
