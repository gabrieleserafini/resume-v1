<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';

  let canvas: HTMLCanvasElement;

  onMount(() => {
    let camera: THREE.PerspectiveCamera, scene: THREE.Scene, renderer: THREE.WebGLRenderer, particles: THREE.Mesh[], clock: THREE.Clock, light: THREE.DirectionalLight, tex: THREE.Texture;
    const assetPath = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/2666677/';

    function init() {
        clock = new THREE.Clock();

        renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize( window.innerWidth, window.innerHeight );
        renderer.setClearColor(0x000000, 0);
    
        scene = new THREE.Scene();
    
        camera = new THREE.PerspectiveCamera( 70, window.innerWidth / window.innerHeight, 1, 100 );
        camera.position.z = 5;
        scene.add( camera );

        light = new THREE.DirectionalLight(0xffffff, 0.8);
        light.position.set(-1, 1, 1);
        scene.add(light);
    
        const texLoader = new THREE.TextureLoader().setPath(assetPath);
        tex = texLoader.load('smoke_01.png');

        const material = new THREE.MeshLambertMaterial({
            color: 0x222222, 
            depthWrite: false,
            map: tex, 
            transparent: true,
            opacity: 0.99
        });
        const geometry = new THREE.PlaneGeometry(5,5);
        particles = [];

        const size = 10;
        const particleCount = 80;
    
        for (let i=0; i < particleCount; i++) {
            const particle = new THREE.Mesh(geometry, material);
            particle.position.set(
                ( Math.random() - 0.5) * size, 
                ( Math.random() - 0.5) * size * 0.2 + 3,
                ( Math.random() - 0.5) * 4
            );
            particle.rotation.z = Math.random() * Math.PI * 2;
            scene.add(particle);
            particles.push(particle);
        }
    
        renderer.setAnimationLoop( update );
    }
    
    function update() { 
        const dt = clock.getDelta();
        if (particles){
            particles.forEach( particle => {
                particle.rotation.z += dt * 0.12;

                particle.position.y -= 0.005;
                if (particle.position.y < -5) {
                    particle.position.y = 5;
                    particle.position.x = (Math.random() - 0.5) * 10;
                }
            });
        }
        renderer.render( scene, camera );
    }

    init();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    onDestroy(() => {
        if (renderer) {
            renderer.setAnimationLoop(null);
            // Basic cleanup
            scene.traverse(object => {
                if (object instanceof THREE.Mesh) {
                    if (object.geometry) {
                        object.geometry.dispose();
                    }
                    if (object.material) {
                        if (Array.isArray(object.material)) {
                            object.material.forEach(m => m.dispose());
                        } else {
                            object.material.dispose();
                        }
                    }
                }
            });
            if (tex) tex.dispose();
            renderer.dispose();
        }
        window.removeEventListener('resize', handleResize);
    });
  });

</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
  }
</style>