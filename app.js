const target = new Date("2027-01-01T00:00:00");
const countEl = document.getElementById("count");
let celebrated = false;

function tick(){
  const diff = target - new Date();
  if (diff <= 0){
    countEl.textContent = "\uD83C\uDF86 It's 2027! \uD83C\uDF86";
    if (!celebrated){
      celebrated = true;
      confetti({particleCount:250, spread:120, origin:{y:.6}, colors:["#ff8fb3","#ffc9da","#fff","#ffd166"]});
    }
    return;
  }
  const d = Math.floor(diff/864e5),
        h = Math.floor(diff%864e5/36e5),
        m = Math.floor(diff%36e5/6e4),
        s = Math.floor(diff%6e4/1e3);
  countEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
}
setInterval(tick, 1000); tick();

const jar = document.querySelector(".jar");
const lid = document.querySelector(".lid");
const pol = document.getElementById("polaroid");
const img = document.getElementById("photo");
const note = document.getElementById("note");
let index = 0;
let lidOff = false;

function showMemory(){
  const m = MEMORIES[index];
  index = (index + 1) % MEMORIES.length;

  pol.classList.remove("rise");
  jar.classList.remove("shake");
  void pol.offsetWidth;

  img.style.display = "block";
  img.onerror = () => { img.style.display = "none"; };
  img.src = `photos/${m.id}.jpg`;
  note.textContent = m.text;
  pol.style.setProperty("--tilt", (index % 2 ? -3 : 3) + "deg");

  jar.classList.add("shake");
  pol.classList.add("rise");
  confetti({particleCount:40, spread:60, colors:["#ff8fb3","#ffc9da","#fff"]});
}

document.getElementById("jarBtn").onclick = () => {
  if (!lidOff){
    lidOff = true;
    lid.classList.add("pop");
    setTimeout(showMemory, 700);
  } else {
    showMemory();
  }
};
