const DEFAULT_TIMERS = [

    { name: "60 Min Inglés", duration: 3600 },
    { name: "10 Min Descanso", duration: 600 },

    { name: "Pomodoro #1", duration: 1500 },
    { name: "Descanso #1", duration: 300 },

    { name: "Pomodoro #2", duration: 1500 },
    { name: "Descanso #2", duration: 300 },

    { name: "Pomodoro #3", duration: 1500 },
    { name: "Descanso #3", duration: 300 },

    { name: "Pomodoro #4", duration: 1500 },
    { name: "Descanso Largo", duration: 300 },

    { name: "60 Min Estudio", duration: 3600 },

    { name: "90 Min Programar", duration: 5400 },
    { name: "60 Min Programar", duration: 3600 }
];

let timers = JSON.parse(localStorage.getItem("timers"));

if (!timers) {

    timers = DEFAULT_TIMERS.map(t => ({
        ...t,
        remaining: t.duration,
        running: false,
        paused: false,
        finished: false
    }));

    save();
}

function save(){
    localStorage.setItem("timers", JSON.stringify(timers));
}

function format(seconds){

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function status(timer){

    if(timer.finished) return "FINALIZADO";
    if(timer.running) return "CORRIENDO";
    if(timer.paused) return "PAUSADO";

    return "LISTO";
}

function render(){

    const container = document.getElementById("timers");

    container.innerHTML = "";

    timers.forEach((timer,index)=>{

        container.innerHTML += `
            <div class="timer-card">

                <div class="timer-header">
                    <h3>${timer.name}</h3>
                    <div class="time">${format(timer.remaining)}</div>
                </div>

                <div class="status">${status(timer)}</div>

                <div class="buttons">
                    <button class="start" onclick="startTimer(${index})">Start</button>
                    <button class="pause" onclick="pauseTimer(${index})">Pause</button>
                    <button class="finish" onclick="finishTimer(${index})">Finish</button>
                    <button class="reset" onclick="resetTimer(${index})">Reset</button>
                </div>

            </div>
        `;
    });
}

function startTimer(index){

    timers[index].running = true;
    timers[index].paused = false;

    save();
}

function pauseTimer(index){

    timers[index].running = false;
    timers[index].paused = true;

    save();
}

function finishTimer(index){

    timers[index].running = false;
    timers[index].finished = true;

    save();
    render();
}

function resetTimer(index){

    timers[index].remaining = timers[index].duration;
    timers[index].running = false;
    timers[index].paused = false;
    timers[index].finished = false;

    save();
    render();
}

setInterval(()=>{

    timers.forEach(timer=>{

        if(timer.running && !timer.finished){

            timer.remaining--;

            if(timer.remaining <= 0){

                timer.remaining = 0;
                timer.running = false;
                timer.finished = true;

                alert(`${timer.name} terminado`);
            }
        }
    });

    save();
    render();

},1000);

render();