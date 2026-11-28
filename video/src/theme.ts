import {Easing} from 'remotion';

// Reglas comunes a todos los efectos (ver docs/efectos/README.md)
export const FPS = 30;
export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const SPRING_UI = {damping: 200};
export const SPRING_BOUNCE = {damping: 12, stiffness: 120};
