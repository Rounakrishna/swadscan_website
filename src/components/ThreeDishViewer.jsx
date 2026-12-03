import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCw, ZoomIn, Eye, Info, Flame, Layers, Box } from 'lucide-react';
import { DISHES } from '../data/menuData';

export default function ThreeDishViewer({ selectedDishProp }) {
  const mountRef = useRef(null);
  const [activeDishId, setActiveDishId] = useState('dish-1');
  const [isRotating, setIsRotating] = useState(true);
  const [activePin, setActivePin] = useState(null);
  const [showArModal, setShowArModal] = useState(false);
  const sceneRef = useRef(null);
  const dishGroupRef = useRef(null);

  const dishesWith3D = DISHES.filter(d => d.has3D);
  const currentDish = DISHES.find(d => d.id === activeDishId) || dishesWith3D[0];

  useEffect(() => {
    if (selectedDishProp && selectedDishProp.has3D) {
      setActiveDishId(selectedDishProp.id);
    }
  }, [selectedDishProp]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3.2, 5.2);
    camera.lookAt(0, 0.3, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffeedd, 2.8);
    mainLight.position.set(5, 8, 4);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xff6a00, 2.0);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const softFillLight = new THREE.PointLight(0xffaa44, 1.5, 10);
    softFillLight.position.set(0, 2, 3);
    scene.add(softFillLight);

    // Root Group
    const dishGroup = new THREE.Group();
    dishGroupRef.current = dishGroup;
    scene.add(dishGroup);

    // 1. Sleek Ceramic Platter Base
    const plateGeo = new THREE.CylinderGeometry(2.2, 1.8, 0.18, 48);
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x18181D,
      roughness: 0.3,
      metalness: 0.2,
    });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.y = -0.09;
    plate.receiveShadow = true;
    dishGroup.add(plate);

    // Plate Gold Rim Ring
    const rimGeo = new THREE.TorusGeometry(2.18, 0.02, 16, 64);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      metalness: 0.8,
      roughness: 0.2,
    });
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.01;
    dishGroup.add(rim);

    // Model Content based on currentDish.modelType
    const foodContentGroup = new THREE.Group();
    foodContentGroup.name = "foodContent";
    dishGroup.add(foodContentGroup);

    if (currentDish.modelType === 'burger') {
      // Artisanal Burger Procedural 3D Model
      // Bottom Bun
      const bBunGeo = new THREE.CylinderGeometry(1.2, 1.15, 0.45, 32);
      const bunMat = new THREE.MeshStandardMaterial({
        color: 0xc87d32, // golden brioche
        roughness: 0.6,
      });
      const bBun = new THREE.Mesh(bBunGeo, bunMat);
      bBun.position.y = 0.25;
      bBun.castShadow = true;
      foodContentGroup.add(bBun);

      // Truffle Aioli Layer
      const sauceGeo = new THREE.CylinderGeometry(1.25, 1.22, 0.08, 32);
      const sauceMat = new THREE.MeshStandardMaterial({ color: 0xf5f0dc, roughness: 0.2 });
      const sauce = new THREE.Mesh(sauceGeo, sauceMat);
      sauce.position.y = 0.5;
      foodContentGroup.add(sauce);

      // Smashed Patty
      const pattyGeo = new THREE.CylinderGeometry(1.3, 1.28, 0.4, 32);
      const pattyMat = new THREE.MeshStandardMaterial({ color: 0x3d1f0f, roughness: 0.85 });
      const patty = new THREE.Mesh(pattyGeo, pattyMat);
      patty.position.y = 0.72;
      patty.castShadow = true;
      foodContentGroup.add(patty);

      // Molten French Brie Cheese
      const cheeseGeo = new THREE.CylinderGeometry(1.35, 1.32, 0.18, 32);
      const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xffe277, roughness: 0.4 });
      const cheese = new THREE.Mesh(cheeseGeo, cheeseMat);
      cheese.position.y = 0.98;
      foodContentGroup.add(cheese);

      // Balsamic Onions & Arugula
      const greensGeo = new THREE.TorusGeometry(1.2, 0.12, 16, 32);
      const greensMat = new THREE.MeshStandardMaterial({ color: 0x3b6e22, roughness: 0.5 });
      const greens = new THREE.Mesh(greensGeo, greensMat);
      greens.rotation.x = Math.PI / 2;
      greens.position.y = 1.12;
      foodContentGroup.add(greens);

      // Top Dome Brioche Bun
      const tBunGeo = new THREE.SphereGeometry(1.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
      const tBun = new THREE.Mesh(tBunGeo, bunMat);
      tBun.position.y = 1.15;
      tBun.scale.set(1, 0.65, 1);
      tBun.castShadow = true;
      foodContentGroup.add(tBun);

      // Sesame Seeds scattered on top
      const seedGeo = new THREE.ConeGeometry(0.04, 0.08, 6);
      const seedMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
      for (let i = 0; i < 35; i++) {
        const seed = new THREE.Mesh(seedGeo, seedMat);
        const theta = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.9;
        seed.position.x = Math.cos(theta) * radius;
        seed.position.z = Math.sin(theta) * radius;
        seed.position.y = 1.62 + (1 - (radius / 0.9)) * 0.35;
        seed.rotation.x = Math.random() * 0.5;
        seed.rotation.z = Math.random() * 0.5;
        foodContentGroup.add(seed);
      }
    } else if (currentDish.modelType === 'pizza') {
      // Woodfired Pizza
      const crustGeo = new THREE.TorusGeometry(1.6, 0.22, 16, 48);
      const crustMat = new THREE.MeshStandardMaterial({ color: 0xd49b4b, roughness: 0.7 });
      const crust = new THREE.Mesh(crustGeo, crustMat);
      crust.rotation.x = Math.PI / 2;
      crust.position.y = 0.25;
      crust.castShadow = true;
      foodContentGroup.add(crust);

      const baseGeo = new THREE.CylinderGeometry(1.6, 1.6, 0.1, 32);
      const sauceBaseMat = new THREE.MeshStandardMaterial({ color: 0xa82010, roughness: 0.5 });
      const baseMesh = new THREE.Mesh(baseGeo, sauceBaseMat);
      baseMesh.position.y = 0.18;
      foodContentGroup.add(baseMesh);

      // Central Burrata Ball
      const burrataGeo = new THREE.SphereGeometry(0.55, 32, 16);
      const burrataMat = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.3 });
      const burrata = new THREE.Mesh(burrataGeo, burrataMat);
      burrata.position.set(0, 0.45, 0);
      burrata.scale.set(1.1, 0.8, 1.1);
      burrata.castShadow = true;
      foodContentGroup.add(burrata);

      // Basil leaves
      for (let i = 0; i < 6; i++) {
        const leafGeo = new THREE.BoxGeometry(0.3, 0.02, 0.45);
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x228b22, roughness: 0.4 });
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        const angle = (i / 6) * Math.PI * 2;
        leaf.position.set(Math.cos(angle) * 0.95, 0.25, Math.sin(angle) * 0.95);
        leaf.rotation.y = angle;
        leaf.rotation.z = 0.15;
        foodContentGroup.add(leaf);
      }
    } else {
      // Basque Burnt Cheesecake
      const cakeGeo = new THREE.CylinderGeometry(1.3, 1.4, 0.8, 32, 1, false, 0, Math.PI * 1.75);
      const cakeMat = new THREE.MeshStandardMaterial({ color: 0xfff0c2, roughness: 0.4 });
      const cake = new THREE.Mesh(cakeGeo, cakeMat);
      cake.position.y = 0.45;
      cake.castShadow = true;
      foodContentGroup.add(cake);

      // Burnt top crust
      const burntTopGeo = new THREE.CylinderGeometry(1.32, 1.32, 0.06, 32, 1, false, 0, Math.PI * 1.75);
      const burntMat = new THREE.MeshStandardMaterial({ color: 0x3b1c0a, roughness: 0.8 });
      const burntTop = new THREE.Mesh(burntTopGeo, burntMat);
      burntTop.position.y = 0.86;
      foodContentGroup.add(burntTop);
    }

    // Interactive Drag to Rotate logic
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      dishGroup.rotation.y += deltaX * 0.01;
      dishGroup.rotation.x = Math.max(-0.2, Math.min(0.6, dishGroup.rotation.x + deltaY * 0.005));

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    // Touch support
    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.y;

      dishGroup.rotation.y += deltaX * 0.012;
      dishGroup.rotation.x = Math.max(-0.2, Math.min(0.6, dishGroup.rotation.x + deltaY * 0.008));

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domElement.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isRotating && !isDragging) {
        dishGroup.rotation.y += 0.008;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domElement.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [activeDishId, isRotating]);

  return (
    <section id="dish-3d" className="py-24 bg-[#0E0E12] text-white relative overflow-hidden border-t border-b border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#FF5900]/15 to-transparent blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> MenuDekho Feature · 3D Food Engine
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
            See a dish <span className="text-gradient-orange">in 3D.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            Diners explore your signature dishes in 360° before ordering. Inspect layers, see ingredients, and preview in Augmented Reality.
          </p>
        </div>

        {/* 3D Showcase Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#14141A] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          {/* Left Canvas Viewer */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Dish Switcher Pills */}
            <div className="flex gap-2 mb-4 p-1 rounded-2xl bg-black/40 border border-white/10 max-w-md w-full justify-center">
              {dishesWith3D.map((dish) => (
                <button
                  key={dish.id}
                  onClick={() => setActiveDishId(dish.id)}
                  className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activeDishId === dish.id
                      ? 'bg-[#FF5900] text-white shadow-lg shadow-orange-500/30'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[120px]">{dish.name}</span>
                </button>
              ))}
            </div>

            {/* Three.js Interactive Canvas Frame */}
            <div className="relative w-full h-[380px] sm:h-[460px] bg-gradient-to-b from-[#181820] to-[#0D0D11] rounded-3xl border border-white/10 overflow-hidden shadow-inner flex items-center justify-center cursor-grab active:cursor-grabbing">
              
              <div ref={mountRef} className="w-full h-full" />

              {/* Viewer Overlay Controls */}
              <div className="absolute top-4 left-4 flex gap-2">
                <button
                  onClick={() => setIsRotating(!isRotating)}
                  className={`p-2.5 rounded-xl backdrop-blur-md border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isRotating 
                      ? 'bg-orange-500/20 border-orange-500/40 text-orange-400' 
                      : 'bg-black/60 border-white/10 text-zinc-300'
                  }`}
                >
                  <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
                  <span>{isRotating ? 'Auto-Spin On' : 'Spin Paused'}</span>
                </button>

                <button
                  onClick={() => setShowArModal(true)}
                  className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-white hover:border-amber-400/40 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>View in AR</span>
                </button>
              </div>

              {/* Drag instruction pill */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-zinc-400 pointer-events-none flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5900] animate-ping"></span>
                <span>Click and drag to rotate 360°</span>
              </div>

            </div>

          </div>

          {/* Right Dish Details & Ingredient Hotspots */}
          <div className="lg:col-span-5 space-y-6">
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-[#FF5900] text-xs font-bold">
                  3D Interactive Dish
                </span>
                <span className="text-xs text-zinc-400">🔥 {currentDish.calories}</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {currentDish.name}
              </h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                {currentDish.description}
              </p>
            </div>

            {/* Price & Rating */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
              <div>
                <span className="text-xs text-zinc-400 block">Menu Price</span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-display font-extrabold text-2xl text-white">₹{currentDish.price}</span>
                  {currentDish.originalPrice && (
                    <span className="text-xs text-zinc-500 line-through">₹{currentDish.originalPrice}</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Diner Rating</span>
                <span className="font-bold text-amber-400 text-sm mt-0.5 flex items-center gap-1">
                  ⭐ {currentDish.rating} / 5.0
                </span>
              </div>
            </div>

            {/* Interactive Ingredient Layers / Hotspots */}
            <div>
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-orange-400" />
                Tap Layers to Inspect Ingredients
              </span>

              <div className="space-y-2">
                {currentDish.ingredients?.map((ing, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePin(activePin === idx ? null : idx)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between text-xs ${
                      activePin === idx
                        ? 'bg-orange-500/15 border-orange-500 text-white font-bold'
                        : 'bg-white/5 border-white/5 text-zinc-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-orange-400 font-bold">
                        {idx + 1}
                      </span>
                      <span>{ing}</span>
                    </div>
                    {activePin === idx ? (
                      <span className="text-[10px] text-orange-400">Inspecting layer</span>
                    ) : (
                      <span className="text-[10px] text-zinc-500">Tap to inspect</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversion Impact Badge */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-orange-950/40 to-amber-950/20 border border-orange-500/20 text-xs text-orange-200">
              💡 <strong>MenuDekho Stat:</strong> Restaurants offering 3D dish previews experience a <strong>+24% increase</strong> in ordering signature chef items.
            </div>

          </div>

        </div>

      </div>

      {/* AR Simulation Modal */}
      <AnimatePresence>
        {showArModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#141418] border border-white/10 rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl"
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/40 text-[#FF5900] flex items-center justify-center mx-auto text-2xl">
                📱
              </div>
              <h3 className="font-display font-bold text-xl text-white">Augmented Reality Mode</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                On iPhone & Android, guests tap <strong>"View in Room"</strong> to project the exact full-scale dish right onto their dining table using WebXR and Apple QuickLook!
              </p>
              <div className="p-4 rounded-2xl bg-zinc-900 border border-white/5 text-xs text-emerald-400 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                No native app required (Safari & Chrome WebXR native)
              </div>
              <button
                onClick={() => setShowArModal(false)}
                className="w-full py-3 rounded-xl bg-[#FF5900] text-white font-bold text-xs"
              >
                Close AR Preview
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
