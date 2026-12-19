import Transpiler from 'three/addons/transpiler/Transpiler.js';
import GLSLDecoder from 'three/addons/transpiler/GLSLDecoder.js';
import TSLEncoder from 'three/addons/transpiler/TSLEncoder.js';
import { readFileSync } from 'node:fs';
const src = readFileSync(process.argv[2], 'utf8');
const enc = new TSLEncoder(); enc.iife = false; 
const out = new Transpiler(new GLSLDecoder(), enc).parse(src);
console.log(out);
