(function(){
var $=function(i){return document.getElementById(i)},E=['🌸','💗','🌷','✨'];
document.querySelectorAll('[data-photo]').forEach(function(i){i.src=$('ph').src});
for(var i=0;i<16;i++){var s=document.createElement('span');s.className='petal';s.textContent=E[i%4];s.style.left=Math.random()*100+'%';s.style.fontSize=(14+Math.random()*16)+'px';s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*15)+'s';$('petals').appendChild(s)}
var St=['Menyiapkan pelukan…','Merangkai bunga…','Memilih kata yang hangat…','Hampir siap…'],p=0,iv;function startLoad(){iv=setInterval(function(){p+=2+Math.random()*5;if(p>=100){p=100;clearInterval(iv);setTimeout(enter,700)}
$('fill').style.width=p+'%';$('stat').textContent=St[Math.min(3,Math.floor(p/26))]},120)}
var a=$('au'),f=function(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)};
function tog(){a.paused?a.play().catch(function(){}):a.pause()}
$('play').onclick=tog;$('mini').onclick=tog;
a.onplay=function(){$('play').textContent='Jeda';$('vinyl').classList.add('spin');$('mini').classList.add('on')};
a.onpause=function(){$('play').textContent='Putar';$('vinyl').classList.remove('spin');$('mini').classList.remove('on')};
a.onloadedmetadata=function(){$('dur').textContent=f(a.duration)};
a.ontimeupdate=function(){$('cur').textContent=f(a.currentTime);if(a.duration)$('seek').value=a.currentTime/a.duration*100};
$('seek').oninput=function(){if(a.duration)a.currentTime=this.value/100*a.duration};
var Q=['Kamu lebih kuat dari yang kamu kira.','Hari buruk bukan berarti hidup yang buruk.','Kamu berhak dihargai, selalu.','Pelan-pelan juga nggak apa-apa, yang penting kamu tetap jalan.','Senyummu terlalu berharga untuk hilang karena orang lain.'];
$('qd').textContent=Q[new Date().getDate()%Q.length];
var T='Hai sayang, ini untukmu. Peluk dulu dari jauh ya.',n=0,typed=0;
function type(){if(typed)return;typed=1;(function t(){if(n<=T.length){$('typed').textContent=T.slice(0,n++);setTimeout(t,55)}})()}
var M=['Kamu nggak salah, Zalffa. Apa yang terjadi tadi itu nggak adil.','Menangis bukan lemah. Itu tanda hatimu hidup dan tulus.','Jatuh hari ini bukan berarti kalah. Kamu bangkit lagi, dan itu keren.','Nggak semua orang harus suka kamu. Yang penting kamu tetap baik.','Orang yang tulus pelan-pelan akan kelihatan. Kebenaran punya waktunya sendiri.','Nilaimu nggak turun hanya karena omongan orang lain.','Kamu lebih kuat dari yang kamu kira, dan aku bangga sama kamu.','Badai pasti berlalu, dan kamu akan berdiri lebih tegar dari sebelumnya.','Kamu boleh istirahat. Kamu nggak harus kuat setiap saat.','Aku selalu ada di sisimu, apa pun yang terjadi.'],k=0,tm;
M.forEach(function(){$('dots').appendChild(document.createElement('i'))});
function go(x){k=(x+M.length)%M.length;$('slide').classList.add('out');setTimeout(function(){$('slide').textContent=M[k];$('slide').classList.remove('out');Array.prototype.forEach.call($('dots').children,function(d,j){d.className=j==k?'on':''})},350);var pr=$('prog');pr.style.animation='none';void pr.offsetWidth;pr.style.animation='prog 10s linear'}
function auto(){clearInterval(tm);tm=setInterval(function(){go(k+1)},10000)}
$('prev').onclick=function(){go(k-1);auto()};$('next').onclick=function(){go(k+1);auto()};
var sx=0,sb=document.querySelector('.slidebox');sb.ontouchstart=function(e){sx=e.touches[0].clientX};sb.ontouchend=function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){go(d<0?k+1:k-1);auto()}};
go(0);auto();
var R=[['Hatimu lembut','Kamu peduli sama orang lain, bahkan saat mereka nggak adil sama kamu.'],['Kamu berani','Berdiri lagi setelah jatuh itu butuh nyali, dan kamu punya.'],['Apa adanya','Kamu nggak perlu berubah demi orang yang salah paham.'],['Senyummu','Senyummu bikin hari orang lain lebih ringan, termasuk hariku.'],['Kamu tumbuh','Setiap hari yang sulit bikin kamu makin kuat dan bijak.'],['Kamu dicintai','Ada aku, keluarga, dan teman-teman yang tulus sayang kamu.']];
R.forEach(function(r){var b=document.createElement('button');b.className='fl';b.innerHTML='<div><span class="f"></span><span class="b"></span></div>';b.querySelector('.f').textContent=r[0];b.querySelector('.b').textContent=r[1];b.onclick=function(){b.classList.toggle('on')};$('flips').appendChild(b)});
var fw=['🌷','🌸','🌹','🌼','💐','🪻'],c=0,g=0;
$('plant').onclick=function(){g++;$('empty').style.display='none';var s=document.createElement('span');s.className='fw';s.textContent=fw[g%6];s.style.left=(4+Math.random()*82)+'%';s.style.bottom=(4+Math.random()*60)+'%';$('garden').appendChild(s);$('count').textContent=g+' bunga mekar untukmu'};
var L=['Dikirim dengan sayang','Satu lagi','Peluk erat','Kamu dicintai','Sampai kamu tersenyum lagi'];
$('hug').onclick=function(){c++;$('count').textContent=L[Math.min(c-1,4)]+' ('+c+')';for(var i=0;i<14;i++){var h=document.createElement('span');h.className='heart';h.textContent=E[i%2?1:0];h.style.left=(20+Math.random()*60)+'%';h.style.bottom='20%';h.style.setProperty('--x',(Math.random()*120-60)+'px');document.body.appendChild(h);setTimeout(function(e){e.remove()},1700,h)}};
function route(){var h=(location.hash||'#beranda').slice(1);if(!$('p-'+h))h='beranda';document.querySelectorAll('.page').forEach(function(x){x.classList.toggle('on',x.id=='p-'+h)});document.querySelectorAll('.tabs a').forEach(function(x){x.classList.toggle('on',x.getAttribute('href')=='#'+h)});window.scrollTo(0,0);if(h=='beranda')type()}
window.onhashchange=route;
$('start').onclick=function(){this.style.display='none';$('load').style.display='block';a.muted=true;a.play().then(function(){a.pause();a.currentTime=0;a.muted=false}).catch(function(){a.muted=false});startLoad()};
function enter(){$('gate').classList.add('out');$('app').classList.remove('hide');a.play().catch(function(){var s=function(){a.play().catch(function(){});['click','keydown','touchstart'].forEach(function(e){document.removeEventListener(e,s)})};['click','keydown','touchstart'].forEach(function(e){document.addEventListener(e,s)})});route();setTimeout(function(){$('gate').style.display='none'},750)}
document.addEventListener('keydown',function(e){if(location.hash=='#pesan'){if(e.key=='ArrowRight'){go(k+1);auto()}if(e.key=='ArrowLeft'){go(k-1);auto()}}});
})();
