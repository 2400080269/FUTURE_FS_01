import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';

let scene, camera, renderer, particles;
let objects = [];
let mouseX = 0, mouseY = 0;

function init() {
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 10, 80);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 30;

    const canvas = document.getElementById("bg-canvas");

    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const pointLight = new THREE.PointLight(0x00ffff, 2);
    pointLight.position.set(20, 20, 20);
    scene.add(pointLight);

    createGalaxy();
    createFloatingObjects();
    animate();
}

function createGalaxy() {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];

    for (let i = 0; i < 7000; i++) {
        vertices.push(
            (Math.random() - 0.5) * 300,
            (Math.random() - 0.5) * 300,
            (Math.random() - 0.5) * 300
        );
    }

    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));

    const material = new THREE.PointsMaterial({
        color: 0x00ffff,
        size: 0.6
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

function createFloatingObjects() {
    const geometries = [
        new THREE.IcosahedronGeometry(3, 1),
        new THREE.TorusGeometry(4, 1, 16, 100),
        new THREE.OctahedronGeometry(3)
    ];

    for (let i = 0; i < 10; i++) {
        const mesh = new THREE.Mesh(
            geometries[Math.floor(Math.random() * geometries.length)],
            new THREE.MeshStandardMaterial({
                color: 0x00ffff,
                metalness: 0.9,
                roughness: 0.2
            })
        );

        mesh.position.set(
            (Math.random() - 0.5) * 80,
            (Math.random() - 0.5) * 80,
            (Math.random() - 0.5) * 80
        );

        objects.push(mesh);
        scene.add(mesh);
    }
}

document.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.002;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.002;
});

function animate() {
    requestAnimationFrame(animate);

    particles.rotation.y += 0.0008;

    objects.forEach((obj, i) => {
        obj.rotation.x += 0.01;
        obj.rotation.y += 0.01;
        obj.position.y += Math.sin(Date.now() * 0.001 + i) * 0.05;
    });

    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;

    camera.lookAt(scene.position);
    renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();
