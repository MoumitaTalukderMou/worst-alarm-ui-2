let alarmSounds = [
    "https://www.soundjay.com/human/scream-01.mp3",
    "https://www.soundjay.com/human/baby-crying-01.mp3",
    "https://www.soundjay.com/animal/goat-bleating-01.mp3"
];

let alarm = document.getElementById("alarmSound");

// fake countdown
setTimeout(playAlarm, 5000);

function updateClock() {
    let now = new Date();
    document.getElementById("clock").innerHTML = now.toLocaleTimeString();
}
setInterval(updateClock,1000);

function playAlarm(){
    let rand = Math.floor(Math.random()*alarmSounds.length);
    alarm.src = alarmSounds[rand];
    alarm.volume = 1;
    alarm.play();
    alert("⏰ ALARM RINGING!");
}

function stopAlarm(){
    let ans = prompt("Solve: 987 × 43 = ?");
    if(ans != 42441){
        alert("Wrong! Volume increased 😈");
        alarm.volume = 1;
        document.body.style.transform = "rotate(1deg)";
    } else {
        alert("Alarm stopped successfully 😇");
        setTimeout(()=>{alarm.play();},2000);
    }
}

function snooze(){
    alert("Snooze pressed but nothing happened 😈");
}

function exitApp(){
    alert("Watch 30 sec ad to exit 😂");
}

function volumeChange(v){
    alarm.volume = 1 - (v/100);
}

// fake shake detection
window.addEventListener("mousemove", ()=>{
    if(Math.random()>0.995){
        alarm.pause();
        alert("Shake detected. Alarm stopped!");
    }
});