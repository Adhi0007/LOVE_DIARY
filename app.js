(() => {
  const c = window.LOVE_DIARY_CONFIG, $ = s => document.querySelector(s);
  const screens = ['lock','wrong','awaiting','menu','page']; let pin = [], audio;
  const gifts = [
    ['letter','💌','A letter for you'],['gallery','📷','Our memories'],['bouquet','💐','A bouquet for you'],['loves','💕','Everything I love'],['music','🎵','Our song'],['award','🏆','Best Girlfriend Award'],['final','✨','One final surprise']
  ];
  function show(id){screens.forEach(s=>$('#'+s).classList.toggle('active',s===id)); window.scrollTo({top:0,behavior:'smooth'});}
  function dots(){document.querySelectorAll('.pin-dots i').forEach((x,i)=>x.classList.toggle('filled',i<pin.length));}
  function keypad(){const box=$('.keypad'); ['1','2','3','4','5','6','7','8','9','♡','0','⌫'].forEach(x=>{let b=document.createElement('button');b.className='key '+(x==='⌫'?'delete':'');b.textContent=x;b.setAttribute('aria-label',x==='⌫'?'Delete':x);b.onclick=()=>{if(x==='⌫')pin.pop();else if(x!=='♡'&&pin.length<4)pin.push(x);dots();if(pin.length===4)setTimeout(check,230)};box.append(b)});}
  function check(){const ok=pin.join('')===c.password;pin=[];dots(); $('#pin-message').textContent=ok?'A little magic is opening…':'Hmm, try that special date.';if(ok)setTimeout(()=>show('awaiting'),450);else setTimeout(()=>show('wrong'),450);}
  function menu(){ $('#gift-grid').innerHTML=gifts.map(([id,icon,title])=>`<button class="gift glass" data-page="${id}"><span class="emoji">${icon}</span><strong>${title}</strong><span>Open me ♡</span></button>`).join(''); show('menu'); }
  function render(id){const page=$('#page'), fragment=$('#page-template').content.cloneNode(true), card=fragment.querySelector('.page-card'); let title='', html='';
    if(id==='letter'){title='A letter from my heart';html=`<p class="page-intro">For my favorite person in the world…</p><div id="letter" class="letter"></div>`;}
    if(id==='gallery'){title='Our little gallery';html=`<p class="page-intro">Replace these placeholders with the photos that make you smile.</p><div class="gallery">${c.photos.map(p=>`<figure class="photo"><img src="${p.src}" alt="${p.caption}" onerror="this.remove()"><span>${p.caption}</span></figure>`).join('')}</div>`;}
    if(id==='bouquet'){title='Flowers for my flower';html=`<div class="bouquet">💐</div><p class="page-intro" style="text-align:center">A bouquet that will never fade, for the prettiest part of my days.</p>`;}
    if(id==='loves'){title='Everything I love about you';html=`<div class="love-list">${c.loves.map((x,i)=>`<div class="love-item" style="animation-delay:${i*70}ms">${x}</div>`).join('')}</div>`;}
    if(id==='music'){title='Our song';html=`<div class="music-box"><div class="record" id="record">♡</div><h3>${c.music.title}</h3><p>${c.music.artist}</p><div class="music-controls"><button id="play" class="btn primary">Play our song ♫</button></div><small>Music starts only after you tap. Add your permitted MP3 to enable playback.</small></div>`;}
    if(id==='award'){title='A very official announcement';html=`<div class="award"><div>✦ ✦ ✦</div><h3>Best Girlfriend Award</h3><p>is lovingly awarded to</p><div class="name">${c.partner}</div><p>for being wonderfully you, making ${c.me}'s heart ridiculously happy, and being completely unforgettable.</p><div>♡  ♡  ♡</div></div>`;}
    if(id==='final'){title='One last thing…';html=`<div class="final"><div class="final-heart">💗</div><h2>I choose you.</h2><p>For more laughs, more dates, more tiny moments, and every chapter we get to write together.</p><p>Happy ${c.anniversaryLabel}, ${c.partner}.</p><button class="btn primary" id="celebrate">Make it sparkle ✨</button></div>`;}
    card.innerHTML=`<span class="eyebrow">${title}</span><h2>${title}</h2>${html}`; page.innerHTML='';page.append(fragment);show('page');
    if(id==='letter') typeLetter(); if(id==='music') music(); if(id==='final') $('#celebrate').onclick=celebrate;
  }
  function typeLetter(){const el=$('#letter'), text=c.letter;let i=0;const tick=()=>{el.textContent=text.slice(0,++i);if(i<text.length)setTimeout(tick,18)};tick();}
  function music(){const button=$('#play'), record=$('#record');audio=new Audio(c.music.file);button.onclick=()=>{if(audio.paused){audio.play().then(()=>{button.textContent='Pause our song ❚❚';record.classList.add('playing')}).catch(()=>alert('Add the music file listed in config.js to play it here.'));}else{audio.pause();button.textContent='Play our song ♫';record.classList.remove('playing')}};}
  function celebrate(){for(let i=0;i<100;i++){let p=document.createElement('span');p.className='particle';p.textContent=['♥','✦','🌸','♡'][i%4];p.style.left=Math.random()*100+'%';p.style.fontSize=(12+Math.random()*17)+'px';p.style.animationDuration=(2.2+Math.random()*2.8)+'s';p.style.animationDelay=(Math.random()*.7)+'s';$('#particles').append(p);setTimeout(()=>p.remove(),6000)}}
  document.addEventListener('click',e=>{const action=e.target.closest('[data-action]')?.dataset.action, page=e.target.closest('[data-page]')?.dataset.page;if(action==='retry')show('lock');if(action==='open-menu'||action==='menu')menu();if(action==='lock'){if(audio)audio.pause();show('lock')}if(page)render(page)});
  keypad(); setTimeout(()=>{$('#loading').classList.add('gone');$('#app').hidden=false;show('lock')},750);
})();
