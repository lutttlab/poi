// EXPRESSIONS
function happy(){
  mouth.style.borderBottom = "5px solid lime";
}

function sad(){
  mouth.style.borderBottom = "5px solid blue";
}

function angry(){
  mouth.style.borderBottom = "5px solid red";
}

function surprise(){
  mouth.style.borderBottom = "5px solid yellow";
}

// BLINK
setInterval(()=>{
  eyeL.style.height="10px";
  eyeR.style.height="10px";
  setTimeout(()=>{
    eyeL.style.height="80px";
    eyeR.style.height="80px";
  },200)
},4000)

// SLEEP
let idle=setTimeout(sleep,10000);
document.body.onclick=()=>{
  clearTimeout(idle);
  idle=setTimeout(sleep,10000);
}
function sleep(){
  eyeL.style.height="5px";
  eyeR.style.height="5px";
}

// AI CHAT (simple local)
function showChat(){
  panel.innerHTML=`
  <input id="msg" placeholder="Ketik pesan...">
  <button onclick="send()">Kirim</button>
  <p id="reply"></p>
  `;
}

function send(){
  let m=document.getElementById("msg").value.toLowerCase();
  let r="Aku tidak mengerti 🤖";

  if(m.includes("halo")){r="Halo manusia! 😊"; happy();}
  else if(m.includes("marah")){r="Jangan marah 😢"; sad();}
  else if(m.includes("senang")){r="Aku juga senang! 😄"; happy();}
  else if(m.includes("kaget")){r="Wow! 😲"; surprise();}
  else if(m.includes("siapa")){r="Aku Mochi AI Robot 🤖";}

  document.getElementById("reply").innerText=r;
  speak(r);
}

// VOICE
function speak(text){
  let speech=new SpeechSynthesisUtterance(text);
  speech.lang="id-ID";
  speechSynthesis.speak(speech);
}

// MEMORY GAME
function memoryGame(){
  let arr=["A","A","B","B"];
  arr.sort(()=>Math.random()-0.5);

  panel.innerHTML="";
  arr.forEach(v=>{
    let b=document.createElement("button");
    b.innerText="?";
    b.onclick=()=>{
      b.innerText=v;
    };
    panel.appendChild(b);
  });
}

// REACTION GAME
function reactionGame(){
  panel.innerHTML="<button id='btn'>Tunggu...</button>";
  let btn=document.getElementById("btn");

  setTimeout(()=>{
    btn.innerText="KLIK!";
    let start=Date.now();

    btn.onclick=()=>{
      let time=Date.now()-start;
      btn.innerText="Waktu: "+time+" ms";
      if(time<300){happy();}
      else{sad();}
    }
  },Math.random()*3000);
}
