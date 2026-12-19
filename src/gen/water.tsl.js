// Made from glsl/water.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { Fn, float, add, vec2, vec3, abs, sub, pow, Loop, dot, sin, fract, mul, floor, length, max, smoothstep, min, sqrt, exp, clamp, select, mix, mod, If, vec4, normalize } from 'three/tsl';
import { sH3, sN3 } from '../kit.js';



export const netW = /*@__PURE__*/ Fn( ( [ p, t ] ) => {

	const c = float( 0.0 ).toVar();

	Loop( 3, ( { i } ) => {

		const fi = float( i ).toVar();
		const q = p.mul( add( 1.0, fi.mul( 0.55 ) ) ).add( vec2( t.mul( add( 0.3, fi.mul( 0.17 ) ) ), t.negate().mul( 0.21 ) ) ).add( fi.mul( 7.3 ) ).toVar();
		const n = sN3( vec3( q, t.mul( 0.25 ).add( fi.mul( 3.1 ) ) ) ).toVar();
		c.addAssign( pow( sub( 1.0, abs( n.mul( 2.0 ).sub( 1.0 ) ) ), 7.0 ) );

	} );

	return c;

}, { p: 'vec2', t: 'float', return: 'float' } );

// rain on the water: a ring spreads from where each drop lands, and fades as it grows

export const rhW = /*@__PURE__*/ Fn( ( [ p ] ) => {

	return fract( sin( dot( p, vec2( 41.3, 289.1 ) ) ).mul( 43758.5453 ) );

}, { p: 'vec2', return: 'float' } );

export const ringsW = /*@__PURE__*/ Fn( ( [ p, t ] ) => {

	const s = vec2( 0.0 ).toVar();

	Loop( { start: 0, end: 2, name: 'k' }, ( { k } ) => {

		const fk = float( k ).toVar();
		const q = p.div( add( 0.5, mul( 0.28, fk ) ) ).add( fk.mul( 13.7 ) ).toVar();
		const id = floor( q ).toVar();
		const h = rhW( id.add( fk.mul( 5.0 ) ) ).toVar();
		const ph = fract( t.mul( add( 0.9, mul( 0.5, h ) ) ).add( h.mul( 7.0 ) ) ).toVar();
		const d = fract( q ).sub( 0.5 ).sub( vec2( rhW( id.add( 3.1 ) ), rhW( id.add( 7.7 ) ) ).sub( 0.5 ).mul( 0.5 ) ).toVar();
		const r = length( d ).toVar();
		s.addAssign( d.div( max( r, 0.001 ) ).mul( sin( r.sub( ph.mul( 0.45 ) ).mul( 58.0 ) ).mul( smoothstep( 0.0, 0.07, abs( r.sub( ph.mul( 0.45 ) ) ) ).oneMinus() ).mul( sub( 1.0, ph ) ) ) );

	} );

	return s;

}, { p: 'vec2', t: 'float', return: 'vec2' } );

// Caustics: the bright web of light that the ripples focus onto the floor of the basin. Two layers of cells at
// different sizes, bent a little so no cell is straight; the light gathers along the edges between cells. It stands
// still (the ripples above it bend the view of it, which is enough to make it look alive).

export const cauH = /*@__PURE__*/ Fn( ( [ p ] ) => {

	return fract( sin( vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) ) ).mul( 43758.5453 ) );

}, { p: 'vec2', return: 'vec2' } );

export const cauLayer = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const i = floor( p ).toVar();
	const f = fract( p ).toVar();
	const d1 = float( 8.0 ).toVar();
	const d2 = float( 8.0 ).toVar();

	Loop( { start: 0, end: 3, name: 'y' }, ( { y } ) => {

		Loop( { start: 0, end: 3, name: 'x' }, ( { x } ) => {

			const g = vec2( float( x ).sub( 1.0 ), float( y ).sub( 1.0 ) ).toVar();
			const r = g.add( cauH( i.add( g ) ) ).sub( f ).toVar();
			const d = dot( r, r ).toVar();
			d2.assign( min( d2, max( d1, d ) ) );
			d1.assign( min( d1, d ) );

		} );

	} );

	return exp( sqrt( d2 ).sub( sqrt( d1 ) ).negate().mul( 8.0 ) );

}, { p: 'vec2', return: 'float' } );

export const causticW = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const q = p.add( vec2( sN3( vec3( p.mul( 0.35 ), 5.0 ) ), sN3( vec3( p.mul( 0.35 ), 9.0 ) ) ).mul( 0.9 ) ).toVar();
	const a = cauLayer( q.mul( 1.5 ) ).toVar();
	const b = cauLayer( q.mul( 2.2 ).add( vec2( 3.7, 1.3 ) ) ).toVar();

	return pow( a.mul( 0.62 ).add( b.mul( 0.5 ) ), 2.4 );

}, { p: 'vec2', return: 'float' } );

// What is seen through the surface. The basin is over a metre deep. The bent line of sight (wR) is followed down
// through it: it either reaches the floor or, near an edge, meets the wall first, part of the way down. d0 and d1
// are how far inside the basin the surface point and the far end of that line are (negative outside it).
// It returns the colour, and in w how bright the caustics are there (the light added on top by the sun, see site.js).

export const waterUnder = /*@__PURE__*/ Fn( ( [ vWp, wR, slW, uStill, d0, d1 ] ) => {

	const DEEP = float( 1.7 ).toVar();
	const run = wR.xz.div( max( wR.y.negate(), 0.2 ) ).toVar();
	const hitT = select( d1.lessThan( 0.0 ), clamp( d0.div( max( d0.sub( d1 ), 0.001 ) ), 0.0, 1.0 ), 1.0 ).toVar();
	const depthW = DEEP.mul( hitT ).toVar();
	const fl = vWp.xz.add( run.mul( depthW ) ).toVar();
	const under = vec3( 0.0 ).toVar();
	const caus = float( 0.0 ).toVar();

	If( d1.lessThan( 0.0 ), () => {

		// the wall: courses of dark stone, greener and dimmer the further down

		const course = smoothstep( 0.42, 0.48, abs( fract( depthW.div( 0.3 ) ).sub( 0.5 ) ) ).toVar();
		const along = sH3( vec3( floor( fl.x.add( fl.y ).div( 0.6 ).add( floor( depthW.div( 0.3 ) ).mul( 0.5 ) ) ), floor( depthW.div( 0.3 ) ), 2.0 ) ).toVar();
		under.assign( mix( vec3( 0.11, 0.112, 0.1 ), vec3( 0.075, 0.085, 0.075 ), along ).mul( sub( 1.0, mul( 0.45, course ) ) ) );
		under.assign( mix( under, vec3( 0.05, 0.09, 0.06 ), smoothstep( 0.1, DEEP, depthW ).mul( 0.7 ) ) );
		caus.assign( causticW( vec2( fl.x.add( fl.y ).mul( 0.8 ), depthW.mul( 2.6 ) ) ).mul( 0.35 ).mul( sub( 1.0, smoothstep( 0.0, DEEP, depthW ).mul( 0.6 ) ) ) );

	} ).Else( () => {

		// the floor: big slabs of dark stone under a thin drift of silt, lit by the net of light the ripples gather

		const tl = fl.div( vec2( 0.9, 0.6 ) ).toVar();
		const tf = abs( fract( tl.add( vec2( mul( 0.5, mod( floor( tl.y ), 2.0 ) ), 0.0 ) ) ).sub( 0.5 ) ).toVar();
		const joint = smoothstep( 0.46, 0.49, max( tf.x, tf.y ) ).toVar();
		const tv = sH3( vec3( floor( tl.add( vec2( mul( 0.5, mod( floor( tl.y ), 2.0 ) ), 0.0 ) ) ), 3.0 ) ).toVar();
		under.assign( mix( vec3( 0.042, 0.052, 0.052 ), vec3( 0.07, 0.078, 0.072 ), tv ).mul( sub( 1.0, mul( 0.4, joint ) ) ) );
		under.mulAssign( add( 0.8, mul( 0.4, sN3( vec3( fl.mul( 1.7 ), 1.0 ) ) ) ) );
		const net = netW( fl.mul( 3.4 ).add( slW.mul( 0.5 ) ), uStill.mul( 0.6 ) ).toVar();
		under.mulAssign( add( 0.82, mul( 0.26, net ) ).add( mul( 0.06, net ).mul( net ) ) );

		// the walls keep the light off the floor beside them

		under.mulAssign( add( 0.45, mul( 0.55, smoothstep( 0.0, 0.7, d1 ) ) ) );
		caus.assign( causticW( fl ).mul( smoothstep( 0.1, 0.9, d1 ) ) );

	} );

	// water takes the light out on the way down and back: red first, so what is deep goes dark green-blue

	const pathW = depthW.div( max( wR.y.negate(), 0.2 ) ).add( depthW ).toVar();
	const through = exp( pathW.negate().mul( vec3( 1.25, 0.66, 0.6 ) ) ).toVar();
	const body = vec3( 0.008, 0.026, 0.034 ).toVar();
	const col = mix( body, under, through ).toVar();

	// a darker line where the water meets the stone

	col.mulAssign( add( 0.75, mul( 0.25, smoothstep( 0.0, 0.06, d0 ) ) ) );

	// the caustic light comes down through the water and back up, so it fades with depth like the floor does


	return vec4( col, caus.mul( add( 0.2, mul( 0.8, pow( through.g, 0.4 ) ) ) ).mul( smoothstep( 0.0, 0.08, d0 ) ) );

}, { vWp: 'vec3', wR: 'vec3', slW: 'vec2', uStill: 'float', d0: 'float', d1: 'float', return: 'vec4' } );

// ---- wet ground --------------------------------------------------------------------------------------------

export const wetH = /*@__PURE__*/ Fn( ( [ p ] ) => {

	return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ).mul( 43758.5453 ) );

}, { p: 'vec2', return: 'float' } );

export const wetN = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const i = floor( p ).toVar();
	const f0 = fract( p ).toVar();
	const f = f0.mul( f0 ).mul( sub( 3.0, mul( 2.0, f0 ) ) ).toVar();

	return mix( mix( wetH( i ), wetH( i.add( vec2( 1.0, 0.0 ) ) ), f.x ), mix( wetH( i.add( vec2( 0.0, 1.0 ) ) ), wetH( i.add( vec2( 1.0, 1.0 ) ) ), f.x ), f.y );

}, { p: 'vec2', return: 'float' } );

// The film of rain on hard ground at one point: xyz is which way its surface faces, w how deep the puddle is (0 to 1).
// In a puddle the surface is flat; on the film it follows the grain of the ground. Drops landing in the puddles
// spread a ring each, which fades.

export const wetFilm = /*@__PURE__*/ Fn( ( [ wetP, wetNw, uWetT ] ) => {

	const pud = smoothstep( 0.5, 0.68, mul( 0.65, wetN( wetP.xz.mul( 0.13 ) ) ).add( mul( 0.35, wetN( wetP.xz.mul( 0.41 ).add( 7.0 ) ) ) ) ).toVar();
	const wetS = normalize( mix( wetNw, vec3( 0.0, 1.0, 0.0 ), add( 0.55, mul( 0.45, pud ) ) ) ).toVar();
	const wq = wetP.xz.div( 0.55 ).toVar();
	const wid = floor( wq ).toVar();
	const wd = fract( wq ).sub( 0.5 ).sub( vec2( wetH( wid.add( 3.1 ) ), wetH( wid.add( 7.7 ) ) ).sub( 0.5 ).mul( 0.5 ) ).toVar();
	const wh = wetH( wid ).toVar();
	const wph = fract( uWetT.mul( add( 0.8, mul( 0.5, wh ) ) ).add( wh.mul( 7.0 ) ) ).toVar();
	const wrad = length( wd ).toVar();
	const wring = sin( wrad.sub( wph.mul( 0.42 ) ).mul( 55.0 ) ).mul( smoothstep( 0.0, 0.07, abs( wrad.sub( wph.mul( 0.42 ) ) ) ).oneMinus() ).mul( sub( 1.0, wph ) ).toVar();
	wetS.assign( normalize( wetS.add( vec3( wd.x, 0.0, wd.y ).div( max( wrad, 0.001 ) ).mul( wring.mul( 0.3 ).mul( pud ) ) ) ) );

	return vec4( wetS, pud );

}, { wetP: 'vec3', wetNw: 'vec3', uWetT: 'float', return: 'vec4' } );

