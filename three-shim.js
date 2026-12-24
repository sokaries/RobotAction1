// three-shim.js
// Прослойка совместимости: model-viewer-effects@1.5.0 (встроенный postprocessing@6.37.1)
// импортирует LuminanceFormat, удалённый из Three.js начиная с r175.
// Перенаправляем его на RedFormat — именно так это исправлено в postprocessing@6.37.3.
export * from 'three-real';
export { RedFormat as LuminanceFormat } from 'three-real';