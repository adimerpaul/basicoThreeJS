import { AmbientLight, DirectionalLight } from 'three';
const light = new AmbientLight(0x404040);
const directionalLight = new DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(-10, 10, 10);
light.add(directionalLight);
light.name = 'light';
export default light;