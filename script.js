const btn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const loading = document.getElementById("loading");
const music = document.getElementById("bgMusic");
const mapSection = document.getElementById("mapSection");

let scene, camera, renderer, stars = [];

btn.onclick = () => {
    landing.style.display = "none";
    loading.classList.remove("hidden");
    music.play();

    setTimeout(() => {
        loading.style.display = "none";
        initScene();
        animate();
    }, 2500);
};

function initScene() {
    const canvas = document.getElementById("scene");

    renderer = new THREE.WebGLRenderer({canvas});
    renderer.setSize(window.innerWidth, window.innerHeight);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 5;

    const starGeo = new THREE.BufferGeometry();
    const starVertices = [];

    for (let i = 0; i < 5000; i++) {
        starVertices.push(
            (Math.random() - 0.5) * 2000,
            (Math.random() - 0.5) * 2000,
            -Math.random() * 2000
        );
    }

    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));

    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 1
    });

    const starsMesh = new THREE.Points(starGeo, starMaterial);
    scene.add(starsMesh);

    // Earth
    const texture = new THREE.TextureLoader().load(
        "https://threejsfundamentals.org/threejs/resources/images/earth-day.jpg"
    );

    const earthGeo = new THREE.SphereGeometry(1, 32, 32);
    const earthMat = new THREE.MeshBasicMaterial({ map: texture });
    const earth = new THREE.Mesh(earthGeo, earthMat);

    earth.position.set(0, 0, -10);
    scene.add(earth);

    // After some time show map
    setTimeout(() => {
        document.getElementById("scene").style.display = "none";
        mapSection.classList.remove("hidden");
        createPins();
    }, 12000);
}

function animate() {
    requestAnimationFrame(animate);
    scene.rotation.y += 0.0005;
    renderer.render(scene, camera);
}

function createPins() {
    const map = document.getElementById("map");

    const locations = [
        {x:40,y:50,text:"VIPS - First meet"},
        {x:60,y:40,text:"CP - First hangout"},
        {x:30,y:60,text:"Pacific Mall - First pic"}
    ];

    locations.forEach(loc => {
        const pin = document.createElement("div");
        pin.className = "pin";
        pin.style.left = loc.x + "%";
        pin.style.top = loc.y + "%";
        pin.innerHTML = "★";

        const note = document.createElement("div");
        note.className = "note";
        note.innerText = loc.text;

        pin.appendChild(note);
        map.appendChild(pin);
    });
}