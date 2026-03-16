let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);

let renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.y = 2;

let light = new THREE.PointLight(0xffffff,1);
light.position.set(10,10,10);
scene.add(light);

let floorGeo = new THREE.PlaneGeometry(100,100);
let floorMat = new THREE.MeshBasicMaterial({color:0x333333,side:THREE.DoubleSide});
let floor = new THREE.Mesh(floorGeo,floorMat);

floor.rotation.x = Math.PI/2;
scene.add(floor);

let zombies = [];

function spawnZombie(){

let geo = new THREE.BoxGeometry(1,2,1);
let mat = new THREE.MeshBasicMaterial({color:0x00ff00});

let zombie = new THREE.Mesh(geo,mat);

zombie.position.x = (Math.random()*40)-20;
zombie.position.z = (Math.random()*40)-20;

scene.add(zombie);

zombies.push(zombie);

}

setInterval(spawnZombie,2000);

let keys = {};

document.addEventListener("keydown",(e)=>keys[e.key]=true);
document.addEventListener("keyup",(e)=>keys[e.key]=false);

function updateMovement(){

if(keys["w"]) camera.position.z -= 0.2;
if(keys["s"]) camera.position.z += 0.2;
if(keys["a"]) camera.position.x -= 0.2;
if(keys["d"]) camera.position.x += 0.2;

}

function updateZombies(){

zombies.forEach(z=>{

let dx = camera.position.x - z.position.x;
let dz = camera.position.z - z.position.z;

z.position.x += dx*0.01;
z.position.z += dz*0.01;

});

}

function animate(){

requestAnimationFrame(animate);

updateMovement();
updateZombies();

renderer.render(scene,camera);

}

animate();