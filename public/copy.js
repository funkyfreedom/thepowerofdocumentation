// The Copy buttons on the Power guide.
document.addEventListener('click',function(e){var b=e.target.closest('.cp');if(!b)return;var t=b.getAttribute('data-p');
function ok(){b.classList.add('done');b.firstChild.nodeValue='Copied';setTimeout(function(){b.classList.remove('done');b.firstChild.nodeValue='Copy';},1600);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){});}
else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok();}catch(x){}a.remove();}});
