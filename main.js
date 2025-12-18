import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import UMAP from 'umap-js';
import * as tf from '@tensorflow/tfjs';
import * as mm from '@magenta/music';

class SpaceDJ {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.particles = [];
        this.genres = [];
        this.isPlaying = false;
        this.isVocalsEnabled = false;
        this.isAutopilot = false;
        
        this.keyboardState = {};
        this.mouseState = { x: 0, y: 0 };
        
        this.init();
    }
    
    init() {
        this.initScene();
        this.initCamera();
        this.initRenderer();
        this.initControls();
        this.loadGenres();
        this.initUMAP();
        this.initEventListeners();
        this.animate();
    }
    
    initScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        this.scene.add(directionalLight);
    }
    
    initCamera() {
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 0, 50);
    }
    
    initRenderer() {
        this.renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas') });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
    }
    
    initControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
    }
    
    loadGenres() {
        this.genres = [
            'tech house', 'electro house', 'melodic techno', 'post-dubstep', 'liquid funk',
            'dubstyle', 'idm (intelligent dance music)', 'tribal house', 'french house',
            'chicago house', 'progressive house', 'future bass', 'brostep', 'drumstep',
            'drumfunk', 'breakbeat hardcore', 'eurodance', 'new beat', 'nu-disco',
            'funky house', 'italo dance', 'handzup', 'dark ambient', 'dark wave',
            'dark cabaret', 'aggrotech', 'experimental rock', 'pop rock', 'psychedelic rock',
            'neo-psychedelia', 'country rock', 'classic rock', 'garage rock', 'glam rock',
            'folk rock', 'chinese rock', 'emo pop', 'easycore', 'riot grrrl', 'art rock',
            'desert rock', 'anatolian rock', 'zamrock', 'paisley underground', 'freak folk',
            'psychobilly', 'death-doom', 'black metal', 'atmospheric black metal', 'blackgaze',
            'viking metal', 'symphonic metal', 'metalcore', 'crossover thrash', 'bay area thrash metal',
            'grindcore', 'nu-metal', 'alternative metal', 'funk metal', 'avant-garde metal',
            'hardcore punk', 'chicago blues', 'west coast blues', 'new orleans blues',
            'acoustic blues', 'electric blues', 'soul blues', 'jazz rap', 'chamber jazz',
            'nu jazz', 'latin jazz', 'mushroom jazz', 'choro', 'third-wave ska', 'seggae',
            'reggae', 'thai classical', 'tibetan', 'spanish classical', 'classical',
            'classical crossover', 'early music', 'neoclassical', 'concerto', 'suite',
            'oratorio', 'mass', 'hymn', 'spirituals', 'carnatic music', 'hindustani classical music',
            'maqam', 'khayal', 'merengue', 'salsa', 'punta', 'punta rock', 'tamborito',
            'zamba', 'joropo', 'ranchera', 'milonga', 'waltz', 'polonaise', 'hambo',
            'squaredance', 'virginia reel', 'reel', 'shalako', 'shape-note', 'appalachian folk',
            'irish folk', 'celtic fusion', 'celtic metal', 'cloud rap', 'gangsta rap',
            'pop rap', 'southern hip hop', 'christian hip hop', 'comedy hip hop',
            'instrumental hip hop', 'afrobeat', 'afrobeats', 'afro-house', 'afro-tech',
            'afrofuturism', 'hyphy', 'crunkcore', 'aqua-crunk', 'visual kei', 'kagamitan',
            'slav', 'kashubian', 'microtonal', 'cadence-lypso', 'art pop', 'maskanda',
            'yoruba', 'igbe', 'sufi', 'samí', 'sephardic', 'malhun', 'kacapi suling',
            'aikin music', 'arenbi', '6al', 'villancico', 'carol', 'lo-fi', 'slushwave',
            'bardcore', 'filk', 'dub poetry', 'min\'yō', 'warabe uta', 'sato kagura',
            'kasmalan', 'balakadri', 'tari', 'luk krung', 'noh', 'chakacha', 'maracatu',
            'steelband', 'djembe', 'gravikord', 'string band', 'tropicalia', 'rara tech',
            'funk carioca', 'brazilian bass', 'swamp pop', 'jump blues', 'boogie',
            'zapateado', 'pachanga', 'son cubano', 'son-batá', 'songo', 'tape music',
            'sound collage', 'cinematica', 'beach music', 'score', 'experimental',
            'freestyle', 'voluntary', 'improvisational', 'minimal synth', 'mbube',
            'shomyo', 'fusion', 'double-time'
        ];
    }
    
    initUMAP() {
        const embeddingData = this.genres.map((genre, index) => {
            return Array.from({ length: 50 }, () => Math.random() * 2 - 1);
        });
        
        const umap = new UMAP({
            nComponents: 3,
            nNeighbors: 15,
            minDist: 0.1,
            metric: 'cosine'
        });
        
        const umapEmbedding = umap.fit(embeddingData);
        
        this.createParticles(umapEmbedding);
    }
    
    createParticles(embedding) {
        const geometry = new THREE.SphereGeometry(0.3, 16, 16);
        
        embedding.forEach((position, index) => {
            const material = new THREE.MeshBasicMaterial({
                color: new THREE.Color(Math.random(), Math.random(), Math.random())
            });
            
            const particle = new THREE.Mesh(geometry, material);
            particle.position.set(position[0] * 10, position[1] * 10, position[2] * 10);
            particle.userData.genre = this.genres[index];
            
            this.scene.add(particle);
            this.particles.push(particle);
        });
    }
    
    initEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        window.addEventListener('keydown', (event) => this.onKeyDown(event));
        window.addEventListener('keyup', (event) => this.onKeyUp(event));
        
        document.getElementById('autopilot').addEventListener('click', () => this.toggleAutopilot());
        document.getElementById('settings').addEventListener('click', () => this.openSettings());
        document.getElementById('vocals').addEventListener('click', () => this.toggleVocals());
        document.getElementById('playPause').addEventListener('click', () => this.togglePlayPause());
        document.getElementById('reset').addEventListener('click', () => this.resetAudio());
        
        document.getElementById('canvas').addEventListener('click', (event) => this.onCanvasClick(event));
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    onKeyDown(event) {
        this.keyboardState[event.code] = true;
        
        if (event.code === 'Space') {
            event.preventDefault();
            this.togglePlayPause();
        }
    }
    
    onKeyUp(event) {
        this.keyboardState[event.code] = false;
    }
    
    updateCamera() {
        const speed = 0.5;
        
        if (this.keyboardState['KeyW'] || this.keyboardState['ArrowUp']) {
            this.camera.position.z -= speed;
        }
        if (this.keyboardState['KeyS'] || this.keyboardState['ArrowDown']) {
            this.camera.position.z += speed;
        }
        if (this.keyboardState['KeyA'] || this.keyboardState['ArrowLeft']) {
            this.camera.position.x -= speed;
        }
        if (this.keyboardState['KeyD'] || this.keyboardState['ArrowRight']) {
            this.camera.position.x += speed;
        }
    }
    
    toggleAutopilot() {
        this.isAutopilot = !this.isAutopilot;
        document.getElementById('autopilot').textContent = this.isAutopilot ? 'Autopilot: ON' : 'Autopilot';
    }
    
    openSettings() {
        alert('Settings panel will open here.');
    }
    
    toggleVocals() {
        this.isVocalsEnabled = !this.isVocalsEnabled;
        document.getElementById('vocals').textContent = this.isVocalsEnabled ? 'Vocals: ON' : 'Vocals';
    }
    
    togglePlayPause() {
        this.isPlaying = !this.isPlaying;
        document.getElementById('playPause').textContent = this.isPlaying ? 'Pause' : 'Play';
        
        if (this.isPlaying) {
            this.startMusic();
        } else {
            this.stopMusic();
        }
    }
    
    resetAudio() {
        this.stopMusic();
        this.startMusic();
    }
    
    startMusic() {
        document.getElementById('connectionStatus').textContent = '连接状态: 正常';
    }
    
    stopMusic() {
    }
    
    onCanvasClick(event) {
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();
        
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        
        raycaster.setFromCamera(mouse, this.camera);
        
        const intersects = raycaster.intersectObjects(this.particles);
        
        if (intersects.length > 0) {
            const clickedParticle = intersects[0].object;
            document.getElementById('currentGenre').textContent = `当前流派: ${clickedParticle.userData.genre}`;
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        this.updateCamera();
        this.controls.update();
        
        if (this.isAutopilot) {
            this.autoPilot();
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    autoPilot() {
        const time = Date.now() * 0.001;
        this.camera.position.x = Math.sin(time * 0.5) * 20;
        this.camera.position.y = Math.cos(time * 0.3) * 15;
        this.camera.lookAt(0, 0, 0);
    }
}

const spaceDJ = new SpaceDJ();