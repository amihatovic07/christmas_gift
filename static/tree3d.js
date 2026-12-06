
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js';

const container = document.getElementById('christmas-tree-3d');

// SCENA
const scene = new THREE.Scene();

// KAMERA
const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(6, 4, 8);
camera.lookAt(0, 2, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

container.appendChild(renderer.domElement);

// KONTROLE MIŠEM
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 5;
controls.maxDistance = 14;
controls.target.set(0, 2, 0);
controls.update();

// OSVJETLJENJE
scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xffd18a, 90);
light.position.set(3, 6, 4);
scene.add(light);

// GRUPA JELKE
const tree = new THREE.Group();
scene.add(tree);

// DEBLO
const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.35, 1, 16),
    new THREE.MeshStandardMaterial({ color: 0x754321 })
);

trunk.position.y = 0.5;
tree.add(trunk);

// ZELENI SLOJEVI
const greenMaterial = new THREE.MeshStandardMaterial({
    color: 0x087345,
    roughness: 0.85
});

for (let i = 0; i < 4; i++) {
    const radius = 2 - i * 0.38;
    const height = 2.2;

    const cone = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, 32),
        greenMaterial
    );

    cone.position.y = 1.8 + i * 0.8;
    tree.add(cone);
}

// ZVIJEZDA
const starShape = new THREE.Shape();

for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5 - Math.PI / 2;
    const radius = i % 2 === 0 ? 0.42 : 0.19;

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
}

starShape.closePath();

const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(starShape, {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 2
    }),
    new THREE.MeshStandardMaterial({
        color: 0xffd34d,
        emissive: 0xffa500,
        emissiveIntensity: 0.7,
        metalness: 0.5,
        roughness: 0.25
    })
);

star.position.y = 5.4;
tree.add(star);

// KUGLICE
const ornamentColors = [
    0xff3333,
    0xffd700,
    0x3399ff,
    0xff66cc
];

const ornamentGeometry = new THREE.SphereGeometry(0.105, 12, 12);

for (let i = 0; i < 85; i++) {
    const height = 1.1 + Math.random() * 3.9;
    const radius = 1.9 * (1 - (height - 1.1) / 4.5);

    const angle = Math.random() * Math.PI * 2;

    const ornament = new THREE.Mesh(
        ornamentGeometry,
        new THREE.MeshStandardMaterial({
            color: ornamentColors[i % ornamentColors.length],
            metalness: 0.5,
            roughness: 0.25,
            emissive: ornamentColors[i % ornamentColors.length],
            emissiveIntensity: 0.15
        })
    );

    ornament.position.set(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
    );

    tree.add(ornament);
}

// ZLATNA SPIRALA
const spiralPoints = [];

const turns = 5;
const segments = 500;

for (let i = 0; i <= segments; i++) {
    const progress = i / segments;
    const angle = progress * turns * Math.PI * 2;

    const y = 1.1 + progress * 4.1;
    const radius = 1.95 * (1 - progress) + 0.08;

    spiralPoints.push(
        new THREE.Vector3(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        )
    );
}

const spiralCurve = new THREE.CatmullRomCurve3(spiralPoints);

const spiral = new THREE.Mesh(
    new THREE.TubeGeometry(spiralCurve, 500, 0.035, 8, false),
    new THREE.MeshStandardMaterial({
        color: 0xffd45c,
        emissive: 0xffaa00,
        emissiveIntensity: 1.5,
        metalness: 0.4,
        roughness: 0.25
    })
);

tree.add(spiral);

// ANIMACIJA
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Lagana rotacija cijele jelke
    tree.rotation.y = time * 0.12;

    // Pulsiranje svjetlosti spirale
    spiral.material.emissiveIntensity =
        1.2 + Math.sin(time * 2) * 0.4;

    controls.update();
    renderer.render(scene, camera);
}

animate();

// PRILAGODBA VELIČINI PROZORA
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});
