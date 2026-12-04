/* v0.9: one projected direction cue, map-only destinations, compact HUD. */
function turnCue09(){
 if(!job&&!destination&&!manualTurn&&nextTurn===null)return '';
 if(manualTurn&&nextTurn===null)return ({left:'←',right:'→',straight:'↑',back:'↶'})[dir]||'↑';
 let start=car.edge?.to??car.node,prev=car.edge?car.node:car.prev;
 let next=nextTurn??navRoute()?.path[1];
 if(next===undefined||next===null)return '';
 let a=nodes[start],b=nodes[next];if(!a||!b)return '';
 let heading=prev!==null&&nodes[prev]?Math.atan2(a.y-nodes[prev].y,a.x-nodes[prev].x):0;
 let delta=angleDiff(Math.atan2(b.y-a.y,b.x-a.x),heading);
 return Math.abs(delta)>2.4?'↶':delta<-.45?'←':delta>.45?'→':'↑';
}
const mapEl=document.querySelector('.map');let last3D='chase', switching09=false;
function syncMap09(){let isMap=!mapEl.classList.contains('three');document.body.classList.toggle('map09',isMap);$('maptoggle').textContent=isMap?'3D жолоодлого':'Газрын зураг';$('maptoggle').setAttribute('aria-label',isMap?'3D жолоодлого':'Газрын зураг');if(!isMap&&!switching09)last3D=s.camera3d||'chase';document.body.classList.toggle('osm09',real);}
function showMap09(){if(mapEl.classList.contains('three')){last3D=s.camera3d;switching09=true;for(let i=0;i<3&&mapEl.classList.contains('three');i++)$('camera3d').click();switching09=false;}showWholeRoute=true;syncMap09();}
$('maptoggle').onclick=()=>{if(mapEl.classList.contains('three'))showMap09();else{let wanted=last3D;switching09=true;for(let i=0;i<3&&s.camera3d!==wanted;i++)$('camera3d').click();switching09=false;showWholeRoute=false;syncMap09()}};
$('camera3d').addEventListener('click',syncMap09);new MutationObserver(syncMap09).observe(mapEl,{attributes:true,attributeFilter:['class']});
$('more').onclick=()=>open('Нэмэлт цэс',[
 ['Үйлчилгээ · хоол, шатахуун, дэлгүүр',()=>$('shop').click()],['Гараж',()=>$('garage').click()],['Гэр',()=>$('home').click()],['Амжилт',()=>$('achieve').click()],['Даалгавар',()=>$('tasks').click()],['Чансаа',()=>$('leader').click()],['GPS: '+(s.assist?'автомат':'чөлөөт'),()=>$('assist').click()],['Хурд: '+$('pace').textContent,()=>$('pace').click()],['Буцаж эргэх',()=>{dir='back';manualTurn=true;nextTurn=null;stopped=false}],['Камер солих',()=>$('camera3d').click()],['Томруулах',()=>$('zoomin').click()],['Жижигрүүлэх',()=>$('zoomout').click()],['Камер төвлөрүүлэх',()=>$('follow').click()],['Түр зогсоох / үргэлжлүүлэх',()=>$('pause').click()],['Сургалт',()=>$('help').click()],['Тохиргоо',()=>$('settings').click()],['Үндсэн цэс',()=>$('start').click()],...(job||offer?[['Захиалга цуцлах',()=>$('canceljob').click()]]:[])]);
const hud09=renderHUD;renderHUD=function(){hud09();document.body.classList.toggle('has-job09',!!(job||offer||destination));document.body.classList.toggle('busy09',!!(job||offer));$('job').disabled=!!job;$('job').textContent=job?'Аялал үргэлжилж байна':'Захиалга';if(job){let detail=$('order').querySelector('div');if(detail)detail.innerHTML='<b>'+job.type+'</b><br>'+(job.phase==='pickup'?'Зорчигч авахаар явж байна':'Зорчигч хүргэж байна');}syncMap09()};
const offer09=newOffer;newOffer=function(){offer09();if(offer)showMap09()};
const accept09=accept;accept=function(){accept09();if(!mapEl.classList.contains('three'))$('maptoggle').click();renderHUD()};
// Keep map routes visible in overview; no tiny map competing with the driving view.
const draw09=draw;draw=function(){draw09();if(!mapEl.classList.contains('three')&&navTarget()!==undefined&&showWholeRoute){/* overview drawn by navigation.js */}};
syncMap09();renderHUD();
