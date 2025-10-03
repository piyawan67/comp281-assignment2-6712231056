import * as THREE from 'three'; // three จากที่กำหนดใน importmap
import { GUI } from 'three/addons/libs/lil-gui.module.min.js';
import Stats from 'three/addons/libs/stats.module.js';
import { M3D, createLabel2D, FPS } from './utils-module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
document.addEventListener("DOMContentLoaded", main);

function main() {
	// ใช้ M3D ที่นำเข้ามา
	document.body.appendChild(M3D.renderer.domElement);
	document.body.appendChild(M3D.cssRenderer.domElement);

	M3D.renderer.setClearColor(0x333333); // กำหนดสีพื้นหลังของ renderer (canvas)
	M3D.renderer.setPixelRatio(window.devicePixelRatio); // ปรับความละเอียดของ renderer ให้เหมาะสมกับหน้าจอ
	M3D.renderer.shadowMap.enabled = true; // เปิดใช้งาน shadow map
	M3D.renderer.shadowMap.type = THREE.PCFSoftShadowMap; // กำหนดประเภทของ shadow map
	M3D.renderer.physicallyCorrectLights = true; // เปิดใช้งานการคำนวณแสงแบบฟิสิกส์
	M3D.renderer.outputEncoding = THREE.sRGBEncoding; // กำหนดการเข้ารหัสสีของ renderer
	M3D.renderer.setAnimationLoop(animate); // ตั้งค่า animation loop

	// Prepaire objects here
	// TODO: วาดฉากทิวทัศน์ 3D ด้วย Three.js
	// ต้องมีครบ 6 อย่าง: ภูเขา, พระอาทิตย์, ท้องนา, ต้นไม้, บ้าน/กระท่อม, แม่น้ำ
	// องค์ประกอบอื่น ๆ เพิ่มเติมได้ตามต้องการ (เช่น ท้องฟ้า, ก้อนเมฆ ฯลฯ)
	const geoPlane = new THREE.PlaneGeometry(20,20);
	const matPlane = new THREE.MeshStandardMaterial({color: 0x008800, side: THREE.DoubleSide});
	const meshPlane = new THREE.Mesh(geoPlane, matPlane);
	meshPlane.rotation.x = -Math.PI/2;
	meshPlane.receiveShadow = true;
	M3D.scene.add(meshPlane);

	//แสง
	const ambientLoght = new THREE.AmbientLight(0x404040, 20);
	M3D.scene.add(ambientLoght);
//น้ำพุ
	const loader = new GLTFLoader();
	loader.load(
		'Model/fountain.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-2, -0.3, 0);
			model.scale.set(0.2, 0.2, 0.2);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			});
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
	//ต้นไม้เตี้ย
	loader.load(
		'Model/treet.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(6, 0, 4);
			model.scale.set(1, 1, 1);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//บ้าน
	loader.load(
		'Model/finland.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(2, 0, 4);
			model.scale.set(0.2, 0.2, 0.2);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//ภูเขาด้านขวา
	loader.load(
		'Model/mountain.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(3.2, 0, -10);
			model.scale.set(1, 1, 1);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
 //ภูเขาด้านซ้าย
	loader.load(
		'Model/mountain.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-3.2, 0, -10);
			model.scale.set(1, 1, 1);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//รถแทรกเตอร์
	 loader.load(
		'Model/tractor.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-6, 0, 0);
			model.scale.set(0.5, 0.5, 0.5);
			model.rotation.y = -Math.PI/1.7;
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//ดอกไม้
	loader.load(
		'Model/grassy.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-2, 0, 7);
			model.scale.set(1, 1, 1);
			model.rotation.y = -Math.PI/1.7;
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//บ้าน
	 loader.load(
		'Model/maus.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-6, 0, 6);
			model.scale.set(1.5, 1.5, 1.5);
			model.rotation.y = -Math.PI/1.7;
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
//ต้นเมเปิ้ล
	 loader.load(
		'Model/maple.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-2, 0, 7);
			model.scale.set(0.1, 0.1, 0.1);
			model.rotation.y = -Math.PI/1.7;
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);

//น้ำตก
	 loader.load(
		'Model/water.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(7, 1, -6);
			model.scale.set(4, 4, 4);
			model.rotation.y = -Math.PI/1.7;
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
	//หญ้า
	loader.load(
		'Model/grass.glb',
		function (gltf) {
			const model = gltf.scene;
			model.position.set(-7.5, 0.1, -3);
			model.scale.set(0.025, 0.025, 0.025);
			model.traverse ( (child) => {
				if (child.isMesh) {
					child.castShadow = true;
				}	
			}); 	
			M3D.scene.add(model);
		},
		function(xhr) { // Function ทำงานเมื่อการโหลดโมเดล 3D กำลังดำเนินการ
			console.log((xhr.loaded / xhr.total * 100) + '% loaded'); // แสดงเปอร์เซ็นต์การโหลดโมเดล
		},
		function(error) { // Function ทำงานเมื่อโหลดโมเดล 3D ไม่สำเร็จ
			console.error('An error happened while loading the model:', error); // แสดงข้อผิดพลาดหากโหลดโมเดลไม่สำเร็จ
		}
	);
	    const grop = new THREE.Group();

		const boxgo = new THREE.BoxGeometry(0.1, 0.1, 0.11);
		const boxmate = new THREE.MeshStandardMaterial({color : 0x000000});
		const box = new THREE.Mesh(boxgo, boxmate);
		box.position.set(0, 0.5, -9)
		box.castShadow = true;
		M3D.scene.add (box);
		box.add(grop);

		
	// ตัวอย่างการสร้างวัตถุ 3D (ลูกบอลสีขาว)
		const spherego = new THREE.SphereGeometry(1, 16, 8); //วงกลม
        const Spheremate = new THREE.MeshStandardMaterial({color : 0xffd700});
        const sphere = new THREE.Mesh(spherego, Spheremate);
        sphere.position.set(5, 10, -8)
        grop.add(sphere);

		const light = new THREE.DirectionalLight(0xffffff, 1);
		light.position.set(5, 10, -8); // กำหนดตำแหน่งของแสง
		light.castShadow = true; // เปิดใช้งานการสร้างเงา
		grop.add(light);

	// Stats
	const stats = new Stats(); // สร้าง Stats เพื่อตรวจสอบประสิทธิภาพ
	document.body.appendChild(stats.dom); // เพิ่ม Stats ลงใน body ของ HTML

	// GUI
	const gui = new GUI(); // สร้าง GUI สำหรับปรับแต่งค่าต่างๆ 

	const clock = new THREE.Clock(); // สร้างนาฬิกาเพื่อติดตามเวลา
	function animate() {
		const delta = clock.getDelta(); // คำนวณเวลาที่ผ่านไปตั้งแต่เฟรมล่าสุด
		M3D.controls.update(); // อัปเดต controls
		stats.update(); // อัปเดต Stats
		FPS.update(); // อัปเดต FPS
		grop.rotation.z += delta * Math.PI / 3 ; // หมุนกล่องรอบแกน Y
		// UPDATE state of objects here
		// TODO: อัปเดตสถานะของวัตถุต่างๆ ที่ต้องการในแต่ละเฟรม (เช่น การเคลื่อนที่, การหมุน ฯลฯ)


		// RENDER scene and camera
		M3D.renderer.render(M3D.scene, M3D.camera); // เรนเดอร์ฉาก
		//console.log(`FPS: ${FPS.fps}`); // แสดงค่า FPS ในคอนโซล
	}
}