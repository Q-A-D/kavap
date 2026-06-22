import * as THREE from 'three';
import { PartsShip } from './PartsShip.js';

export class ShipGenerator{
    constructor(scene){
        this.scene = scene;
        this.partsShip = new PartsShip();
        this.ship = null;
    }

    createShip(){
        this.ship = new THREE.Group();
        this.partsShip.addCabin(this.ship);  
        this.scene.add( this.ship ); 
    }
}

