import { ObjectBase } from "./objectBase.js";
import { Vector3 } from "./vector3.js";
import { Scene } from "../canvasManager.js";
import * as THREE from 'three';

export class Part extends ObjectBase {
  constructor() {
    super();
    this.Position = new Vector3(0);
    this.Size = new Vector3(1);
    this.Color = "#ffffff";
    this.Transparency = 0;
    this.Anchored = false;
    this.CanCollide = true;

    // Three.js mesh
    this.Mesh = null;
    this.CreateMesh();
  }

  CreateMesh() {
    // Create box geometry
    const geometry = new THREE.BoxGeometry(
      this.Size.X,
      this.Size.Y,
      this.Size.Z
    );

    // Create material
    const material = new THREE.MeshStandardMaterial({
      color: this.Color,
      transparent: this.Transparency > 0,
      opacity: 1 - this.Transparency
    });

    // Create mesh
    this.Mesh = new THREE.Mesh(geometry, material);
    this.Mesh.position.set(this.Position.X, this.Position.Y, this.Position.Z);

    // Add to scene
    if (Scene) {
      Scene.add(this.Mesh);
    }
  }

  UpdateMesh() {
    if (!this.Mesh) return;

    // Update position
    this.Mesh.position.set(this.Position.X, this.Position.Y, this.Position.Z);

    // Update scale
    this.Mesh.scale.set(this.Size.X, this.Size.Y, this.Size.Z);

    // Update color
    this.Mesh.material.color.set(this.Color);

    // Update transparency
    this.Mesh.material.transparent = this.Transparency > 0;
    this.Mesh.material.opacity = 1 - this.Transparency;
  }

  Render() {
    this.UpdateMesh();
  }

  Destroy() {
    if (this.Mesh && Scene) {
      Scene.remove(this.Mesh);
      this.Mesh.geometry.dispose();
      this.Mesh.material.dispose();
      this.Mesh = null;
    }
  }
}