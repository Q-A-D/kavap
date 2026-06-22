import * as THREE from 'three';
import { SCENE_CONFIG } from '../config/scene.js';

export class Generator{
    constructor(scene){
        this.scene = scene;
    }
    
    generateAll() {
        this._generateStars()
    }

    _generateStars(){
        const counts = SCENE_CONFIG.stars.counts;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(counts * 3);

        for (let i = 0; i < counts; i ++){

            positions[i * 3] = (Math.random() - 0.5) * 2000;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 2000 * 0.6;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 2000 * 0.5 - 50;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        const material = new THREE.PointsMaterial({
            color: SCENE_CONFIG.stars.color,
            size: SCENE_CONFIG.stars.size,
            transparent: true,
            opacity: 0.8
    });

        this.stars = new THREE.Points(geometry, material);
        this.scene.add(this.stars);
    }
}