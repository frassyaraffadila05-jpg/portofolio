(function(){
var ids=['home','tentang','projek','sertifikat','kontak'];
function spy(){
 var h='home',y=window.innerHeight*.35+62;
 ids.forEach(function(i){if(document.getElementById(i).getBoundingClientRect().top<=y)h=i});
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)h='kontak';
 document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.dataset.p===h&&h!=='kontak')});
}
window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',spy);spy();
var tt,toast=document.getElementById('toast');
function say(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2400)}
var modal=document.getElementById('modal');
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-toast]');if(t){say(t.dataset.toast);return}
 var c=e.target.closest('[data-cert]');
 if(c){
  var mi=document.getElementById('mi');
  document.getElementById('mt').textContent=c.dataset.cert;
  mi.src=c.dataset.img;mi.alt='Sertifikat '+c.dataset.cert;mi.style.display='block';
  document.getElementById('mp').style.display='none';
  modal.classList.add('on');return}
 if(e.target===modal||e.target.id==='mc')modal.classList.remove('on');
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')modal.classList.remove('on')});
document.getElementById('send').addEventListener('click',function(){
 var n=document.getElementById('n'),em=document.getElementById('e'),m=document.getElementById('m'),ok=document.getElementById('ok');
 ok.style.display='block';
 if(!n.value.trim()||!/^\S+@\S+\.\S+$/.test(em.value)||!m.value.trim()){ok.textContent='Lengkapi nama, email yang valid, dan pesan terlebih dahulu.';return}
 ok.textContent='Terima kasih, '+n.value.trim()+'! Pesanmu sudah dicatat.';
 n.value=em.value=m.value='';
});
})();
