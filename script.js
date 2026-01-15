// const canvas = document.getElementById('disk');
// const ctx = canvas.getContext('2d');

// const alarmSound = document.getElementById('alarmSound');
// const volumeSlider = document.getElementById('volumeSlider');
// const status = document.getElementById('status');

// const rings = {
//     hour: {symbols:[1,2,3,4,5,6,7,8,9,10,11,12], angle:0, speed:0.01, selected:null},
//     minute: {symbols:[0,5,10,15,20,25,30,35,40,45,50,55], angle:0, speed:0.015, selected:null},
//     ampm: {symbols:['AM','PM'], angle:0, speed:0.02, selected:null}
// };

// let alarmTime = null;
// let ringing = false;

// // Randomize ring occasionally for nightmare UX
// setInterval(()=>{
//     for(let ring in rings){
//         if(Math.random()>0.7){
//             rings[ring].angle += Math.random()*0.5 - 0.25; // teleport
//         }
//     }
// },5000);

// // Marker wiggle
// setInterval(()=>{
//     const marker = document.getElementById('time-marker');
//     const dx = Math.random()*10-5;
//     const dy = Math.random()*6-3;
//     marker.style.transform = `translateX(calc(-50% + ${dx}px)) translateY(${dy}px)`;
// },200);

// // Draw disk
// function drawDisk(){
//     ctx.clearRect(0,0,canvas.width,canvas.height);
//     const cx = canvas.width/2;
//     const cy = canvas.height/2;

//     const radii = {hour:50, minute:100, ampm:150};
//     for(let ring in rings){
//         const r = radii[ring];
//         const symbols = rings[ring].symbols;
//         const angleOffset = rings[ring].angle;

//         symbols.forEach((sym,i)=>{
//             const a = angleOffset + i*(2*Math.PI/symbols.length);
//             const x = cx + r*Math.cos(a);
//             const y = cy + r*Math.sin(a);
//             ctx.beginPath();
//             ctx.arc(x,y,25,0,2*Math.PI);
//             ctx.fillStyle=randomColor();
//             ctx.fill();
//             ctx.fillStyle="#000";
//             ctx.font="16px Orbitron";
//             ctx.textAlign="center";
//             ctx.textBaseline="middle";
//             ctx.fillText(sym,x,y);
//         });
//         rings[ring].angle += rings[ring].speed;
//     }
//     requestAnimationFrame(drawDisk);
// }
// drawDisk();

// // Random color
// function randomColor(){
//     const colors=['#ff0054','#00f5d4','#ffa500','#ffea00','#ff6d00','#8338ec'];
//     return colors[Math.floor(Math.random()*colors.length)];
// }

// // Canvas click for selecting
// canvas.addEventListener('click',(e)=>{
//     const rect = canvas.getBoundingClientRect();
//     const cx = canvas.width/2;
//     const cy = canvas.height/2;
//     const mx = e.clientX - rect.left;
//     const my = e.clientY - rect.top;
//     const dx = mx - cx;
//     const dy = my - cy;
//     const distance = Math.sqrt(dx*dx + dy*dy);

//     let ringSelected = null;
//     if(distance<60) ringSelected='hour';
//     else if(distance<110) ringSelected='minute';
//     else if(distance<160) ringSelected='ampm';

//     if(ringSelected){
//         const r = rings[ringSelected];
//         // Find closest symbol
//         let closest = r.symbols[0];
//         let minDist = Infinity;
//         const angle = Math.atan2(dy,dx) - r.angle;
//         r.symbols.forEach((sym,i)=>{
//             const a = i*(2*Math.PI/r.symbols.length);
//             const d = Math.abs(a - angle);
//             if(d<minDist){minDist=d; closest=sym;}
//         });
//         r.selected = closest;
//         checkAlarmReady();
//     }
// });

// // Check alarm ready
// function checkAlarmReady(){
//     if(rings.hour.selected!==null && rings.minute.selected!==null && rings.ampm.selected!==null){
//         let h = parseInt(rings.hour.selected);
//         if(rings.ampm.selected==='PM' && h<12) h+=12;
//         if(rings.ampm.selected==='AM' && h===12) h=0;
//         alarmTime = `${String(h).padStart(2,'0')}:${String(rings.minute.selected).padStart(2,'0')}`;
//         status.innerText=`Alarm set! (${alarmTime})`;
//     }
// }

// // Alarm checker
// setInterval(()=>{
//     if(alarmTime){
//         const now = new Date();
//         const nowStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
//         if(nowStr===alarmTime){
//             playAlarm();
//             alarmTime = null;
//         }
//     }
// },1000);

// // Alarm sound
// const alarmSounds=[
//  'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg',
//  'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg',
//  'https://actions.google.com/sounds/v1/human_voices/scream.ogg'
// ];

// function playAlarm(){
//     ringing = true;
//     const r=Math.floor(Math.random()*alarmSounds.length);
//     alarmSound.src=alarmSounds[r];
//     alarmSound.volume = Math.random();
//     alarmSound.play().catch(()=>{});
//     alert("WAKE UP NOW! 😈");
//     animateChaosShapes();
// }

// // Stop alarm
// function stopAlarm(){
//     if(!ringing){alert("Alarm not ringing"); return;}
//     const ans = prompt("Mini puzzle: sum hour+minute?");
//     if(parseInt(ans)!==(parseInt(rings.hour.selected)+parseInt(rings.minute.selected))){
//         alert("Wrong! Alarm reinforced 🔥");
//         alarmSound.volume=1;
//     }else{
//         alert("Alarm stopped 😇");
//         ringing=false;
//         alarmSound.pause();
//     }
// }

// // Snooze
// function snooze(){
//     alert("Snooze accepted 5 sec 😴");
//     setTimeout(()=>alarmSound.play(),5000);
// }

// // Exit
// function exitApp(){
//     if(Math.random()>0.7){alert("Exit allowed ✅");window.close();}
//     else{alert("Exit denied 😈");}
// }

// // Floating chaos shapes
// function animateChaosShapes(){
//     const shapes=['●','▲','■','◆','🐙','💀','🔥'];
//     for(let i=0;i<15;i++){
//         const div=document.createElement('div');
//         div.innerText = shapes[Math.floor(Math.random()*shapes.length)];
//         div.className='chaos-shape';
//         div.style.left = Math.random()*window.innerWidth+'px';
//         div.style.top = Math.random()*window.innerHeight+'px';
//         div.style.color = randomColor();
//         document.body.appendChild(div);
//         let dx=Math.random()*6-3;
//         let dy=Math.random()*6-3;
//         const move = setInterval(()=>{
//             const rect = div.getBoundingClientRect();
//             if(rect.left<0||rect.right>window.innerWidth) dx=-dx;
//             if(rect.top<0||rect.bottom>window.innerHeight) dy=-dy;
//             div.style.left=(rect.left+dx)+'px';
//             div.style.top=(rect.top+dy)+'px';
//         },50);
//         setTimeout(()=>{clearInterval(move); div.remove()},5000);
//     }
// }

// // Volume slider chaos
// volumeSlider.oninput=function(){
//     alarmSound.volume = Math.random();
//     document.body.style.transform=`rotate(${Math.random()*4-2}deg)`;
// }

const hourHand = document.getElementById('hourHand');
const minuteHand = document.getElementById('minuteHand');
const display = document.getElementById('timeDisplay');
const clock = document.getElementById('clock');

let hDeg = 0;
let mDeg = 0;

// Function to simulate physics "slip"
function applySlip() {
    // Randomly shift degrees to make it frustrating
    hDeg += (Math.random() - 0.5) * 10; 
    mDeg += (Math.random() - 0.5) * 20;

    hourHand.style.transform = `translateX(-50%) rotate(${hDeg}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${mDeg}deg)`;
    
    updateDisplay();
}

// Update the digital time display based on degrees
function updateDisplay() {
    let h = Math.floor(((hDeg % 360) + 360) % 360 / 30);
    let m = Math.floor(((mDeg % 360) + 360) % 360 / 6);
    if(h === 0) h = 12;
    display.innerText = `Time: ${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

// The "Worst" Interaction: Moving mouse over the clock messes it up
clock.addEventListener('mousemove', (e) => {
    // As you move mouse, the gravity pulls the hands
    hDeg += e.movementX * 0.5;
    mDeg += e.movementY * 0.8;
    
    applySlip();
});

// Set Alarm Button - "The Final Insult"
document.getElementById('setBtn').addEventListener('click', () => {
    alert("Error: Gravity too high. Calibration failed. Try again!");
    hDeg = 0; // Reset everything
    mDeg = 0;
    applySlip();
});

// Initial random position
applySlip();