import { Fn, float, neutralToneMapping, acesFilmicToneMapping, agxToneMapping } from 'three/tsl';

// The three film curves the grade chooses between, as three.js has them. The exposure is applied by the grade itself.
export const tmNeutral = /*@__PURE__*/ Fn(([c]) => neutralToneMapping(c, float(1.0)), { c: 'vec3', return: 'vec3' });
export const tmACES = /*@__PURE__*/ Fn(([c]) => acesFilmicToneMapping(c, float(1.0)), { c: 'vec3', return: 'vec3' });
export const tmAgX = /*@__PURE__*/ Fn(([c]) => agxToneMapping(c, float(1.0)), { c: 'vec3', return: 'vec3' });
