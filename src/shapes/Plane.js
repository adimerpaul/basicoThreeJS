// const geometry = new THREE.PlaneGeometry( 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0xffff00, side: THREE.DoubleSide } );
// const plane = new THREE.Mesh( geometry, material );
import { PlaneGeometry, MeshBasicMaterial, Mesh, DoubleSide } from 'three';
const geometry = new PlaneGeometry( 5, 5 );
const material = new MeshBasicMaterial( { color: 0xffff00, side: DoubleSide })
const plane = new Mesh( geometry, material );
plane.name = 'plane';
plane.rotation.x + Math.PI * 0.5;
export default plane;
