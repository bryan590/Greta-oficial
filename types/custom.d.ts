// src/types/custom.d.ts

declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

// Puedes añadir otros tipos si los necesitas
// declare module '*.svg' {
//   const value: string;
//   export default value;
// }