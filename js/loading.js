const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let state = "move";
let stateStart = Date.now();

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

const particles = [];

for (let i = 0; i < 200; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: (Math.random() - 0.5) * 2,
        dy: (Math.random() - 0.5) * 2,
        r: Math.random() * 2 + 1
    });
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let elapsed = Date.now() - stateStart;

    if(state === "move" && elapsed > 3000){

        state = "text";

        stateStart = Date.now();

    }

    if(state === "move"){

        particles.forEach(p => {

            p.x += p.dx;
            p.y += p.dy;

            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

            ctx.fillStyle = "#ffffff";
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#ff5fa2";

            ctx.fill();

        });

    }

    if(state === "move"){

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    particles.forEach(p => {

        p.x += (centerX - p.x) * 0.01;
        p.y += (centerY - p.y) * 0.01;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff5fa2";

        ctx.fill();

    });

}
if(state === "text"){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.font = "bold 100px Arial";

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#ffffff";

    ctx.shadowBlur = 30;
    ctx.shadowColor = "#ff5fa2";

    ctx.fillText("PANDU ❤️", canvas.width/2, canvas.height/2);

}

    requestAnimationFrame(animate);

}

animate();
