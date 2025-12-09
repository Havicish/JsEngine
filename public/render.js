import { Renderer, Scene, Camera as ThreeCamera } from './canvasManager.js';
import { AddUpdater } from './updaters.js';
import * as THREE from 'three';

export let Camera = {
  X: 0, 
  Y: 0, 
  Z: 20,
  Zoom: 1, 
  Rot: 0, 
  Tracking: null, 
  TrackingSpeed: 0.05, 
  TrackRot: false
};

export function RenderAll(Objects) {
  if (!Renderer || !Scene || !ThreeCamera) return;

  // Update camera position
  ThreeCamera.position.x = Camera.X;
  ThreeCamera.position.y = Camera.Y;
  ThreeCamera.position.z = Camera.Z / Camera.Zoom;

  if (Camera.Rot !== 0) {
    ThreeCamera.rotation.z = Camera.Rot;
  }

  // Render objects
  for (let Object of Objects) {
    if (Object.Render) {
      Object.Render(Camera);
    }
  }

  Renderer.render(Scene, ThreeCamera);
}

AddUpdater((DT) => {
  if (Camera.Tracking) {
    Camera.X += (Camera.Tracking.X - Camera.X) * Camera.TrackingSpeed * DT * 60;
    Camera.Y += (Camera.Tracking.Y - Camera.Y) * Camera.TrackingSpeed * DT * 60;
    if (Camera.TrackRot && Camera.Tracking.Rot !== undefined) {
      Camera.Rot += ((-Camera.Tracking.Rot - Math.PI / 2) - Camera.Rot) * Camera.TrackingSpeed * DT * 60;
    }
  }
});