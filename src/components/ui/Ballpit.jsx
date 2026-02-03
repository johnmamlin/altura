import { useRef, useEffect } from 'react';
import {
  Clock as e,
  PerspectiveCamera as t,
  Scene as i,
  WebGLRenderer as s,
  SRGBColorSpace as n,
  MathUtils as o,
  Vector2 as r,
  Vector3 as a,
  MeshPhysicalMaterial as c,
  ShaderChunk as h,
  Color as l,
  Object3D as m,
  InstancedMesh as d,
  PMREMGenerator as p,
  SphereGeometry as g,
  AmbientLight as f,
  PointLight as u,
  ACESFilmicToneMapping as v,
  Raycaster as y,
  Plane as w
} from 'three';
import { RoomEnvironment as z } from 'three/examples/jsm/environments/RoomEnvironment.js';

class BallpitAnimation {
  #e;
  canvas;
  camera;
  cameraMinAspect;
  cameraMaxAspect;
  scene;
  renderer;
  material;
  mesh;
  count;
  gravity;
  friction;
  wallBounce;
  followCursor;
  mouse;
  raycaster;
  plane;
  velocities;
  colors;

  constructor(container, options = {}) {
    this.container = container;
    this.count = options.count || 100;
    this.gravity = options.gravity || 0.01;
    this.friction = options.friction || 0.9975;
    this.wallBounce = options.wallBounce || 0.95;
    this.followCursor = options.followCursor || false;
    
    // Apple-inspired color palette
    this.colors = [
      '#34D399', // Emerald
      '#3B82F6', // Blue  
      '#10B981', // Emerald-500
      '#06B6D4', // Cyan
      '#8B5CF6', // Violet
      '#F59E0B', // Amber
      '#EF4444', // Red
      '#EC4899', // Pink
    ];

    this.init();
  }

  init() {
    this.#e = new e();
    this.canvas = document.createElement('canvas');
    this.container.appendChild(this.canvas);

    // Scene setup
    this.scene = new i();
    this.scene.background = new l(0x09090b);

    // Camera setup
    this.camera = new t(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(0, 0, 30);

    // Renderer setup
    this.renderer = new s({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = v;
    this.renderer.toneMappingExposure = 1;
    this.renderer.outputColorSpace = n;

    // Environment
    const environment = new z();
    this.scene.environment = environment;
    this.scene.background = new l(0x09090b);

    // Lighting
    const ambientLight = new f(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const pointLight1 = new u(0xffffff, 1);
    pointLight1.position.set(10, 10, 10);
    this.scene.add(pointLight1);

    const pointLight2 = new u(0xffffff, 0.5);
    pointLight2.position.set(-10, -10, 10);
    this.scene.add(pointLight2);

    // Material with Apple-like properties
    this.material = new c({
      roughness: 0.15,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
      transmission: 0.1,
      thickness: 0.5,
      ior: 1.4
    });

    // Create instanced mesh
    const geometry = new g(0.5, 32, 32);
    this.mesh = new d(geometry, this.material, this.count);
    this.scene.add(this.mesh);

    // Initialize positions and velocities
    this.velocities = new Float32Array(this.count * 3);
    const dummy = new m();
    const color = new l();

    for (let i = 0; i < this.count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;
      
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(i, dummy.matrix);

      // Set Apple-inspired colors
      const colorIndex = Math.floor(Math.random() * this.colors.length);
      color.set(this.colors[colorIndex]);
      this.mesh.setColorAt(i, color);

      // Initialize velocities
      this.velocities[i * 3] = (Math.random() - 0.5) * 0.1;
      this.velocities[i * 3 + 1] = Math.random() * 0.1;
      this.velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    }

    this.mesh.instanceColor.needsUpdate();
    this.mesh.computeBoundingBox();
    this.mesh.computeBoundingSphere();

    // Mouse interaction
    this.mouse = new r();
    this.raycaster = new y();
    this.plane = new w(new a(0, 0, 1), 0);

    // Event listeners
    this.setupEventListeners();
    
    // Start animation
    this.animate();
  }

  setupEventListeners() {
    window.addEventListener('resize', this.onResize.bind(this));
    
    if (this.followCursor) {
      this.canvas.addEventListener('mousemove', this.onMouseMove.bind(this));
    }
  }

  onResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    
    this.renderer.setSize(width, height);
  }

  onMouseMove(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));

    const delta = this.#e.getDelta();
    const dummy = new m();

    // Update physics
    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      
      // Apply gravity
      this.velocities[idx + 1] -= this.gravity;
      
      // Apply friction
      this.velocities[idx] *= this.friction;
      this.velocities[idx + 1] *= this.friction;
      this.velocities[idx + 2] *= this.friction;
      
      // Get current position
      this.mesh.getMatrixAt(i, dummy.matrix);
      const pos = dummy.position;
      
      // Update position
      pos.x += this.velocities[idx];
      pos.y += this.velocities[idx + 1];
      pos.z += this.velocities[idx + 2];
      
      // Wall collisions
      const bounds = { x: 15, y: 8, z: 8 };
      
      if (Math.abs(pos.x) > bounds.x) {
        pos.x = Math.sign(pos.x) * bounds.x;
        this.velocities[idx] *= -this.wallBounce;
      }
      
      if (pos.y < -bounds.y) {
        pos.y = -bounds.y;
        this.velocities[idx + 1] *= -this.wallBounce;
      }
      
      if (pos.y > bounds.y) {
        pos.y = bounds.y;
        this.velocities[idx + 1] *= -this.wallBounce;
      }
      
      if (Math.abs(pos.z) > bounds.z) {
        pos.z = Math.sign(pos.z) * bounds.z;
        this.velocities[idx + 2] *= -this.wallBounce;
      }
      
      // Mouse interaction
      if (this.followCursor) {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.plane);
        
        if (intersects.length > 0) {
          const target = intersects[0].point;
          const dx = target.x - pos.x;
          const dy = target.y - pos.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 5) {
            const force = (5 - distance) / 5;
            this.velocities[idx] += dx * force * 0.01;
            this.velocities[idx + 1] += dy * force * 0.01;
          }
        }
      }
      
      dummy.position.copy(pos);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(i, dummy.matrix);
    }

    this.mesh.instanceMatrix.needsUpdate();
    
    // Rotate camera slightly for dynamic view
    const time = Date.now() * 0.0001;
    this.camera.position.x = Math.sin(time) * 2;
    this.camera.position.y = Math.cos(time * 0.7) * 1;
    this.camera.lookAt(0, 0, 0);
    
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.material.dispose();
    this.mesh.geometry.dispose();
  }
}

const Ballpit = ({ count = 100, gravity = 0.01, friction = 0.9975, wallBounce = 0.95, followCursor = false }) => {
  const containerRef = useRef(null);
  const ballpitRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && !ballpitRef.current) {
      ballpitRef.current = new BallpitAnimation(containerRef.current, {
        count,
        gravity,
        friction,
        wallBounce,
        followCursor
      });
    }

    return () => {
      if (ballpitRef.current) {
        ballpitRef.current.dispose();
        ballpitRef.current = null;
      }
    };
  }, [count, gravity, friction, wallBounce, followCursor]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        position: 'relative', 
        overflow: 'hidden', 
        minHeight: '500px', 
        maxHeight: '500px', 
        width: '100%',
        background: 'linear-gradient(135deg, #09090b 0%, #111827 50%, #09090b 100%)',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
      }}
    />
  );
};

export default Ballpit;
