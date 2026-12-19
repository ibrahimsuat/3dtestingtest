// Made from glsl/post.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { uniform, Fn, vec2, dot, mod, sin, fract, vec3, mix, max, pow, mul, sub, clamp, add, smoothstep, If, min, float, floor, abs, step, Loop } from 'three/tsl';
import { tmNeutral, tmACES, tmAgX } from '../tone.js';
import { Vector2, Vector3, Vector4, Matrix4 } from 'three/webgpu';

export const uGlow = uniform( 0 );
export const uExposure = uniform( 0 );
export const uSaturation = uniform( 0 );
export const uContrast = uniform( 0 );
export const uNeutral = uniform( 0 );
export const uAgx = uniform( 0 );
export const uSplit = uniform( 0 );
export const uCine = uniform( 0 );
export const uVibrance = uniform( 0 );
export const uLift = uniform( new Vector3() );
export const uTint = uniform( new Vector3() );




export const rand = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const dt = dot( p, vec2( 12.9898, 78.233 ) ).toVar();
	const sn = mod( dt, 3.141592653589793 ).toVar();

	return fract( sin( sn ).mul( 43758.5453 ) );

}, { p: 'vec2', return: 'float' } );

// One sub-sample of the picture, from scene light to the graded colour shown: c is the scene's light there, gl the
// glow round bright things.

export const grade = /*@__PURE__*/ Fn( ( [ c_in, gl ] ) => {

	const c = c_in.toVar();
	c.addAssign( gl.mul( uGlow ).mul( vec3( 1.05, 1.0, 0.93 ) ) );

	// the glow round bright things runs a little warm, as it does on film

	c.addAssign( gl.mul( uGlow ).mul( uCine ).mul( vec3( 0.3, 0.08, 0.03 ) ) );

	// and on film the brightest lights bleed red into what is next to them

	c.mulAssign( uExposure );

	If( uNeutral.greaterThan( 0.5 ), () => {

		c.assign( tmNeutral( c ) );

	} ).Else( () => {

		// two film curves: ACES for the warm, punchy highlights, AgX for a longer toe and truer colour in the shade

		c.assign( mix( tmACES( c ), tmAgX( c ), uAgx ) );
		const l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ).toVar();
		c.assign( mix( vec3( l ), c, uSaturation ).mul( uTint ) );

		// uContrast as an S curve in display space: it pivots on mid grey and keeps 0 and 1 where they are, so the
		// shade gets deeper without ever being cut to flat black

		const v = pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.2 ) ).toVar();
		v.assign( mix( v, v.mul( v ).mul( sub( 3.0, mul( 2.0, v ) ) ), clamp( uContrast.sub( 1.0 ).mul( 2.0 ), 0.0, 1.0 ) ) );
		c.assign( pow( v, vec3( 2.2 ) ) );

		// The cinema grade, as curves on each colour. Red gets a steeper curve and blue a flatter one, so the shade
		// drifts to teal and the lights to amber while mid grey stays grey; then a film toe and shoulder: blacks sit a
		// touch above zero and the lights roll off instead of cutting; and the strongest lights and deepest shade
		// lose a little colour, as they do on print stock.

		If( uCine.greaterThan( 0.0 ), () => {

			const g = pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.2 ) ).toVar();
			const bend = g.sub( 0.5 ).mul( 4.0 ).mul( g ).mul( sub( 1.0, g ) ).toVar();
			g.addAssign( bend.mul( vec3( 0.045, 0.006, - 0.03 ) ).mul( uCine ) );
			g.assign( mix( g, add( 0.016, mul( 0.988, g ) ).sub( mul( 0.03, g ).mul( g ).mul( g ) ), uCine ) );
			const gl2 = dot( g, vec3( 0.2126, 0.7152, 0.0722 ) ).toVar();
			g.assign( mix( vec3( gl2 ), g, add( 1.0, uCine.mul( sub( 0.1, mul( 0.2, smoothstep( 0.78, 1.0, gl2 ) ) ).sub( mul( 0.14, sub( 1.0, smoothstep( 0.0, 0.12, gl2 ) ) ) ) ) ) ) );
			c.assign( pow( clamp( g, vec3( 0.0 ), vec3( 1.0 ) ), vec3( 2.2 ) ) );

		} );

		// Vibrance: colour is pushed away from grey most where it is weak, and hardly at all where it is already
		// strong, so stone, lawns, sky and water come up without brick, flowers or car paint turning garish.

		If( uVibrance.greaterThan( 0.0 ), () => {

			const g3 = pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.2 ) ).toVar();
			const mx = max( g3.r, max( g3.g, g3.b ) ).toVar();
			const mn = min( g3.r, min( g3.g, g3.b ) ).toVar();
			const gl3 = dot( g3, vec3( 0.2126, 0.7152, 0.0722 ) ).toVar();

			// (what is all but grey, like stone and paving in shade, is left nearly alone, or it would turn pink)

			const weak = sub( 1.0, smoothstep( 0.05, 0.62, mx.sub( mn ) ) ).mul( add( 0.35, mul( 0.65, smoothstep( 0.04, 0.2, mx.sub( mn ) ) ) ) ).toVar();
			g3.assign( mix( vec3( gl3 ), g3, add( 1.0, uVibrance.mul( add( 0.25, mul( 0.75, weak ) ) ) ) ) );
			c.assign( pow( clamp( g3, vec3( 0.0 ), vec3( 1.0 ) ), vec3( 2.2 ) ) );

		} );

		// the shade leans to blue and the lights to gold

		c.mulAssign( mix( vec3( 1.0 ), mix( vec3( 0.9, 1.0, 1.13 ), vec3( 1.07, 1.0, 0.92 ), smoothstep( 0.02, 0.55, l ) ), uSplit ) );

		// a little cool light left in the deepest blacks, the way a camera sees haze in front of everything

		c.addAssign( uLift.mul( sub( 1.0, smoothstep( 0.0, 0.35, l ) ) ).mul( sub( 1.0, c ) ) );
		c.assign( max( c, vec3( 0.0 ) ) );

	} );

	return c;

}, { c_in: 'vec3', gl: 'vec3', return: 'vec3' } );

// Rain: sheets of short streaks at four distances, falling past the lens. The near drops are longer, faster and
// few; the far ones are a fine dense drizzle. Every drop has its own length and brightness, brightest at its head.
// fc is the pixel (counted up from the bottom of the picture), rs the size of the drops for this screen.

export const rainFall = /*@__PURE__*/ Fn( ( [ fc, rainT, rs ] ) => {

	const fall = float( 0.0 ).toVar();

	Loop( 4, ( { i } ) => {

		const fi = float( i ).toVar();
		const sc = sub( 1.0, fi.mul( 0.2 ) ).mul( rs ).toVar();
		const p = fc.toVar();
		p.x.addAssign( p.y.mul( add( 0.07, mul( 0.015, fi ) ) ) );
		p.divAssign( vec2( 6.5, 58.0 ).mul( sc ) );
		p.y.addAssign( rainT.mul( sub( 10.5, fi.mul( 1.2 ) ) ).add( fi.mul( 3.7 ) ) );
		const id = floor( p ).toVar();
		const f = fract( p ).toVar();
		const hh = rand( id.mul( 1.31 ).add( fi.mul( 17.0 ) ) ).toVar();
		const at = add( 0.2, mul( 0.6, rand( id.mul( 0.73 ).add( fi.mul( 5.0 ) ).add( 3.0 ) ) ) ).toVar();
		const len = add( 0.4, mul( 0.55, rand( id.mul( 2.17 ).add( 1.0 ) ) ) ).toVar();
		const body = sub( 1.0, smoothstep( 0.0, 0.17, abs( f.x.sub( at ) ) ) ).mul( smoothstep( 0.0, 0.12, f.y ) ).mul( sub( 1.0, smoothstep( len.sub( 0.3 ), len, f.y ) ) ).toVar();
		fall.addAssign( step( sub( 0.56, mul( 0.07, fi ) ), hh ).mul( body ).mul( add( 0.35, mul( 0.65, rand( id.add( 9.0 ) ) ) ) ).mul( mix( 1.0, 0.45, f.y.div( len ) ) ).mul( sub( 0.5, fi.mul( 0.07 ) ) ) );

	} );

	return fall;

}, { fc: 'vec2', rainT: 'float', rs: 'float', return: 'float' } );

