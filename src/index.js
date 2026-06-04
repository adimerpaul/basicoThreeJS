import scene from './basic/Scene.js';
import camera from './basic/Camera.js';
import renderer from './basic/Renderer.js';
import cube from './shapes/Cube.js';
import plane from "./shapes/Plane.js";
import light from './basic/Light.js';
// import resize from './basic/Resize.js';

scene.add(cube);
scene.add(light);
// scene.add(plane);
// camera.position.set(2,2,2);
camera.position.y = 5;
camera.position.z = 5;
camera.lookAt(cube.position);
// renderer.render(scene, camera);
setInterval(() => {
    // cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}, 1000/60);
// resize.start(renderer);