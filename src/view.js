// Thompson Axiomata LLC — Brent Alexander Thompson
// Draws segments as cylinders. One instanced mesh per system keeps it to a few draw calls.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export function createView(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  const controls = new OrbitControls(camera, canvas), content = new THREE.Group();
  scene.background = new THREE.Color("#101920");
  camera.position.set(4, 2.5, 9);
  controls.target.set(0, 0.8, 0);
  controls.update();
  const sun = new THREE.DirectionalLight("#ffffff", 2.5);
  sun.position.set(3, 6, 4);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(3, 64), new THREE.MeshBasicMaterial({ color: "#a7bac7", transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
  ground.rotation.x = -Math.PI / 2;
  scene.add(new THREE.HemisphereLight("#ffffff", "#263744", 1.5), sun, ground, content);

  const render = () => renderer.render(scene, camera);
  controls.addEventListener("change", render);
  new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas.parentElement;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    render();
  }).observe(canvas.parentElement);

  // systems: [{ color, segments }]
  return function draw(systems, generation) {
    for (const mesh of content.children) { mesh.geometry.dispose(); mesh.material.dispose(); mesh.dispose(); }
    content.clear();
    for (const { color, segments } of systems) {
      const shown = segments.filter((segment) => segment.generation <= generation);
      const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.8, 1, 1, 8), new THREE.MeshStandardMaterial({ color, roughness: 0.7 }), shown.length);
      const pose = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0);
      shown.forEach(({ start, end, generation: level }, i) => {
        const along = end.clone().sub(start), width = 0.09 * 0.72 ** (level - 1);
        pose.position.copy(start).lerp(end, 0.5);
        pose.scale.set(width, along.length(), width);
        pose.quaternion.setFromUnitVectors(up, along.normalize());
        pose.updateMatrix();
        mesh.setMatrixAt(i, pose.matrix);
      });
      content.add(mesh);
    }
    render();
  };
}
// Thompson Axiomata LLC — Brent Alexander Thompson
