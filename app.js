const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});
const papers=document.getElementById('papers');
if(papers){
const all=[...papers.querySelectorAll('.paper')],search=document.getElementById('search'),year=document.getElementById('year'),type=document.getElementById('type'),sort=document.getElementById('sort'),count=document.getElementById('count'),empty=document.getElementById('empty');
function render(){let ordered=[...all];if(sort.value!=='original')ordered.sort((a,b)=>(sort.value==='new'?b.dataset.year-a.dataset.year:a.dataset.year-b.dataset.year));let n=0;for(const item of ordered){let match=(!year.value||item.dataset.year===year.value)&&(!type.value||item.dataset.type===type.value)&&item.textContent.toLowerCase().includes(search.value.trim().toLowerCase());item.hidden=!match;if(match)n++;papers.append(item)}count.textContent=n+' publication'+(n===1?'':'s');empty.hidden=n!==0;}
search.addEventListener('input',render);[year,type,sort].forEach(el=>el.addEventListener('change',render));document.getElementById('reset').addEventListener('click',()=>{search.value='';year.value='';type.value='';sort.value='new';render();search.focus()});render();
}
