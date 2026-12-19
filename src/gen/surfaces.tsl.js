// Made from glsl/surfaces.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { vec3, pow, Fn, fract, dot, floor, mul, sub, mod, vec2, mix, float, Loop, int, If, sqrt, add, smoothstep, vec4, min, step, mat3, uv, clamp, max } from 'three/tsl';

export const S = /*@__PURE__*/ Fn( ( [ r, g, b ] ) => {

	return pow( vec3( r, g, b ).div( 255.0 ), vec3( 2.2 ) );

}, { r: 'float', g: 'float', b: 'float', return: 'vec3' } );

export const h21 = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const q = fract( vec3( p.xyx ).mul( 0.1031 ) ).toVar();
	q.addAssign( dot( q, q.yzx.add( 33.33 ) ) );

	return fract( q.x.add( q.y ).mul( q.z ) );

}, { p: 'vec2', return: 'float' } );

export const h22 = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const q = fract( vec3( p.xyx ).mul( vec3( 0.1031, 0.1030, 0.0973 ) ) ).toVar();
	q.addAssign( dot( q, q.yzx.add( 33.33 ) ) );

	return fract( q.xx.add( q.yz ).mul( q.zy ) );

}, { p: 'vec2', return: 'vec2' } );

// value noise that wraps every per cells

export const vn = /*@__PURE__*/ Fn( ( [ x, per ] ) => {

	const i = floor( x ).toVar(), f = fract( x ).toVar();
	f.assign( f.mul( f ).mul( sub( 3.0, mul( 2.0, f ) ) ) );
	const a = mod( i, per ).toVar(), b = mod( i.add( 1.0 ), per ).toVar();

	return mix( mix( h21( a ), h21( vec2( b.x, a.y ) ), f.x ), mix( h21( vec2( a.x, b.y ) ), h21( b ), f.x ), f.y );

}, { x: 'vec2', per: 'vec2', return: 'float' } );

export const fbm = /*@__PURE__*/ Fn( ( [ x_immutable, per_immutable ] ) => {

	const per = per_immutable.toVar();
	const x = x_immutable.toVar();
	const a = float( 0.5 ).toVar(), s = float( 0.0 ).toVar();

	Loop( { start: 0, end: 5, name: 'k' }, () => {

		s.addAssign( a.mul( vn( x, per ) ) );
		x.assign( x.mul( 2.0 ).add( 13.0 ) );
		per.mulAssign( 2.0 );
		a.mulAssign( 0.5 );

	} );

	return s.div( 0.96875 );

}, { x: 'vec2', per: 'vec2', return: 'float' } );

// cells: distance to the nearest point, to the second nearest, and a random number for the nearest

export const worley = /*@__PURE__*/ Fn( ( [ x, per ] ) => {

	const i = floor( x ).toVar(), f = fract( x ).toVar();
	const d1 = float( 8.0 ).toVar(), d2 = float( 8.0 ).toVar(), id = float( 0.0 ).toVar();

	Loop( { start: int( - 1 ), end: 1, name: 'b', condition: '<=' }, ( { b } ) => {

		Loop( { start: int( - 1 ), end: 1, name: 'a', condition: '<=' }, ( { a } ) => {

			const g = vec2( float( a ), float( b ) ).toVar();
			const c = mod( i.add( g ), per ).toVar();
			const r = g.add( h22( c ) ).sub( f ).toVar();
			const d = dot( r, r ).toVar();

			If( d.lessThan( d1 ), () => {

				d2.assign( d1 );
				d1.assign( d );
				id.assign( h21( c.add( 7.7 ) ) );

			} ).ElseIf( d.lessThan( d2 ), () => {

				d2.assign( d );

			} );

		} );

	} );

	return vec3( sqrt( d1 ), sqrt( d2 ), id );

}, { x: 'vec2', per: 'vec2', return: 'vec3' } );

// a row cut into pieces of uneven length: which piece, and how far to its left and right ends (in pieces)

export const cut1 = /*@__PURE__*/ Fn( ( [ x, per, seed, amt ] ) => {

	const k = floor( x ).toVar(), f = x.sub( k ).toVar();
	const lo = h21( vec2( mod( k, per ), seed ) ).sub( 0.5 ).mul( amt ).toVar(), hi = add( 1.0, h21( vec2( mod( k.add( 1.0 ), per ), seed ) ).sub( 0.5 ).mul( amt ) ).toVar();

	If( f.lessThan( lo ), () => {

		hi.assign( lo );
		lo.assign( float( - 1.0 ).add( h21( vec2( mod( k.sub( 1.0 ), per ), seed ) ).sub( 0.5 ).mul( amt ) ) );
		k.subAssign( 1.0 );

	} ).ElseIf( f.greaterThan( hi ), () => {

		lo.assign( hi );
		hi.assign( add( 2.0, h21( vec2( mod( k.add( 2.0 ), per ), seed ) ).sub( 0.5 ).mul( amt ) ) );
		k.addAssign( 1.0 );

	} );

	return vec3( mod( k, per ), f.sub( lo ), hi.sub( f ) );

}, { x: 'float', per: 'float', seed: 'float', amt: 'float', return: 'vec3' } );

export const grass = /*@__PURE__*/ Fn( ( [ uv, k ] ) => {

	const b1 = fbm( uv.mul( vec2( 512.0, 96.0 ) ).mul( k ), vec2( 512.0, 96.0 ).mul( k ) ).toVar();
	const b2 = fbm( uv.mul( vec2( 160.0, 48.0 ) ).mul( k ).add( 9.0 ), vec2( 160.0, 48.0 ).mul( k ) ).toVar();
	const w = worley( uv.mul( 220.0 ).mul( k ), vec2( mul( 220.0, k ) ) ).toVar();
	const v = mul( 0.5, b1 ).add( mul( 0.3, b2 ) ).add( mul( 0.2, sub( 1.0, smoothstep( 0.0, 0.7, w.x ) ) ) ).toVar();
	const c = mix( S( 42.0, 66.0, 34.0 ), S( 98.0, 122.0, 68.0 ), smoothstep( 0.22, 0.8, v ) ).toVar();

	return vec4( c, v );

}, { uv: 'vec2', k: 'float', return: 'vec4' } );

export const surf_stone = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const p = uv.mul( vec2( 3.0, 4.0 ) ).toVar();
	const row = floor( p.y ).toVar();
	p.x.addAssign( mul( 0.5, mod( row, 2.0 ) ) );
	const id = vec2( mod( floor( p.x ), 3.0 ), mod( row, 4.0 ) ).toVar(), f = fract( p ).toVar();
	const e = min( f, sub( 1.0, f ) ).mul( vec2( 1.4, 0.7875 ) ).toVar();
	const d = min( e.x, e.y ).toVar();
	const joint = smoothstep( 0.0025, 0.0065, d ).toVar();
	const a = h21( id.add( 3.0 ) ).toVar(), b = h21( id.add( 17.0 ) ).toVar();
	const tl = h22( id.add( 29.0 ) ).sub( 0.5 ).toVar();
	const own = vec2( id.x.mul( 3.0 ).add( id.y.mul( 5.0 ) ), id.y.mul( 7.0 ).add( id.x ) ).toVar();
	const grain = fbm( uv.mul( vec2( 256.0, 192.0 ) ).add( own ), vec2( 256.0, 192.0 ) ).toVar();
	const cloud = fbm( uv.mul( vec2( 8.0, 6.0 ) ).add( own ), vec2( 8.0, 6.0 ) ).toVar();
	const bed = fbm( uv.mul( vec2( 4.0, 96.0 ) ).add( own ), vec2( 4.0, 96.0 ) ).toVar();
	const w = worley( uv.mul( vec2( 128.0, 96.0 ) ).add( own ), vec2( 128.0, 96.0 ) ).toVar();
	const fleck = smoothstep( 0.06, 0.2, w.x ).oneMinus().mul( step( 0.7, w.z ) ).toVar();
	const pit = smoothstep( 0.03, 0.1, w.x ).oneMinus().mul( step( w.z, 0.12 ) ).toVar();
	col.assign( S( 221.0, 210.0, 193.0 ).mul( add( 0.935, mul( 0.12, a ) ) ).mul( mix( vec3( 0.99, 1.0, 1.02 ), vec3( 1.035, 1.0, 0.95 ), b ) ) );
	col.mulAssign( add( 0.95, mul( 0.1, cloud ) ).mul( add( 0.97, mul( 0.06, bed ) ) ).mul( add( 0.97, mul( 0.06, grain ) ) ) );
	col.assign( mix( col, col.mul( vec3( 0.88, 0.85, 0.8 ) ), fleck.mul( 0.32 ) ) );
	col.mulAssign( sub( 1.0, mul( 0.3, pit ) ) );
	col.mulAssign( add( 0.93, mul( 0.07, smoothstep( 0.0, 0.03, d ) ) ) );
	col.assign( mix( S( 128.0, 119.0, 107.0 ), col, joint ) );
	h.assign( joint.mul( 0.004 ).add( grain.mul( 0.0005 ) ).sub( pit.mul( 0.0012 ) ).add( joint.mul( dot( f.sub( 0.5 ), tl ).mul( 0.0025 ).add( a.sub( 0.5 ).mul( 0.0012 ) ) ) ) );
	r.assign( mix( 0.95, add( 0.66, mul( 0.12, grain ) ).sub( mul( 0.08, fleck ) ), joint ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_paving = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 6.0 ).toVar(), row = mod( floor( y ), 6.0 ).toVar(), fy = fract( y ).toVar();
	const c = cut1( uv.x.mul( 3.0 ).add( h21( vec2( row, 5.0 ) ).mul( 3.0 ) ), 3.0, row.add( 11.0 ), 0.55 ).toVar();
	const id = vec2( c.x, row ).toVar();
	const d = min( min( c.y, c.z ).mul( 0.8 ), min( fy, sub( 1.0, fy ) ).mul( 0.4 ) ).toVar();
	const joint = smoothstep( 0.002, 0.005, d ).toVar();
	const a = h21( id.add( 1.3 ) ).toVar(), b = h21( id.add( 8.1 ) ).toVar();
	const own = id.mul( vec2( 3.0, 5.0 ) ).toVar();
	const grain = fbm( uv.mul( 192.0 ).add( own ), vec2( 192.0 ) ).toVar();
	const cloud = fbm( uv.mul( 6.0 ).add( own ), vec2( 6.0 ) ).toVar();
	const stain = smoothstep( 0.55, 0.8, fbm( uv.mul( 3.0 ).add( 40.0 ), vec2( 3.0 ) ) ).toVar();
	const w = worley( uv.mul( 96.0 ), vec2( 96.0 ) ).toVar();
	col.assign( S( 214.0, 205.0, 190.0 ).mul( add( 0.9, mul( 0.14, a ) ) ).mul( mix( vec3( 1.0 ), vec3( 1.03, 1.0, 0.95 ), b ) ) );
	col.mulAssign( add( 0.92, mul( 0.16, cloud ) ).mul( add( 0.95, mul( 0.1, grain ) ) ) );
	col.mulAssign( sub( 1.0, mul( 0.12, stain ) ) );
	col.assign( mix( col, col.mul( 0.8 ), smoothstep( 0.05, 0.16, w.x ).oneMinus().mul( step( 0.8, w.z ) ).mul( 0.5 ) ) );
	col.mulAssign( add( 0.9, mul( 0.1, smoothstep( 0.0, 0.02, d ) ) ) );
	col.assign( mix( S( 120.0, 112.0, 100.0 ), col, joint ) );
	h.assign( joint.mul( 0.005 ).add( grain.mul( 0.0006 ) ).add( joint.mul( a.sub( 0.5 ) ).mul( 0.002 ) ) );
	r.assign( mix( 0.95, add( 0.8, mul( 0.12, grain ) ), joint ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_setts = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 24.0 ).toVar(), row = mod( floor( y ), 24.0 ).toVar(), fy = fract( y ).toVar();
	const c = cut1( uv.x.mul( 16.0 ).add( mul( 0.5, mod( row, 2.0 ) ) ), 16.0, row.add( 3.0 ), 0.5 ).toVar();
	const id = vec2( c.x, row ).toVar();
	const d = min( min( c.y, c.z ).mul( 0.2 ), min( fy, sub( 1.0, fy ) ).mul( 0.1333 ) ).toVar();
	const joint = smoothstep( 0.003, 0.008, d ).toVar(), top = smoothstep( 0.004, 0.024, d ).toVar();
	const a = h21( id.add( 2.0 ) ).toVar(), b = h21( id.add( 19.0 ) ).toVar(), pink = step( 0.72, h21( id.add( 5.0 ) ) ).toVar();
	const grain = fbm( uv.mul( 256.0 ), vec2( 256.0 ) ).toVar();
	const w = worley( uv.mul( 400.0 ), vec2( 400.0 ) ).toVar();
	col.assign( mix( S( 146.0, 140.0, 136.0 ), S( 190.0, 180.0, 170.0 ), a ).mul( add( 0.84, mul( 0.26, b ) ) ) );
	col.assign( mix( col, col.mul( vec3( 1.1, 0.95, 0.9 ) ), pink.mul( 0.6 ) ) );
	col.mulAssign( add( 0.86, mul( 0.28, grain ) ) );
	col.assign( mix( col, col.mul( mix( 0.55, 1.3, step( 0.5, w.z ) ) ), smoothstep( 0.1, 0.4, w.x ).oneMinus().mul( 0.45 ) ) );
	col.mulAssign( add( 0.8, mul( 0.2, top ) ) );
	col.assign( mix( S( 84.0, 78.0, 70.0 ).mul( add( 0.75, mul( 0.5, grain ) ) ), col, joint ) );
	h.assign( top.mul( 0.012 ).add( joint.mul( 0.004 ) ).add( grain.mul( 0.0015 ) ).add( a.sub( 0.5 ).mul( 0.004 ).mul( joint ) ) );
	r.assign( mix( 0.96, add( 0.6, mul( 0.28, grain ) ), joint ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_lawn = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const t = fract( uv.x.mul( 4.0 ) ).toVar(), s = mod( floor( uv.x.mul( 4.0 ) ), 2.0 ).toVar();
	s.assign( mix( 0.5, s, smoothstep( 0.0, 0.04, t ).mul( smoothstep( 0.96, 1.0, t ).oneMinus() ) ) );
	const g = grass( uv, 1.0 ).toVar();
	col.assign( g.rgb.mul( mix( 0.86, 1.1, s ) ).mul( add( 0.88, mul( 0.24, fbm( uv.mul( 5.0 ), vec2( 5.0 ) ) ) ) ) );
	col.assign( mix( col, S( 150.0, 150.0, 90.0 ), smoothstep( 0.72, 0.9, fbm( uv.mul( 9.0 ).add( 5.0 ), vec2( 9.0 ) ) ).mul( 0.22 ) ) );
	h.assign( g.a.mul( 0.014 ) );
	r.assign( 0.92 );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_yard = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const g = grass( uv, 0.5 ).toVar();
	const patchy = fbm( uv.mul( 6.0 ), vec2( 6.0 ) ).toVar(), bare = smoothstep( 0.66, 0.84, fbm( uv.mul( 4.0 ).add( 20.0 ), vec2( 4.0 ) ) ).toVar();
	col.assign( g.rgb.mul( vec3( 0.92, 0.9, 0.86 ) ).mul( add( 0.72, mul( 0.5, patchy ) ) ) );
	col.assign( mix( col, S( 112.0, 100.0, 74.0 ).mul( add( 0.8, mul( 0.4, g.a ) ) ), bare.mul( 0.7 ) ) );
	h.assign( g.a.mul( 0.02 ).mul( sub( 1.0, bare.mul( 0.7 ) ) ) );
	r.assign( 0.95 );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_asphalt = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const w = worley( uv.mul( 200.0 ), vec2( 200.0 ) ).toVar();
	const agg = smoothstep( 0.15, 0.5, w.x ).oneMinus().toVar();
	const grain = fbm( uv.mul( 256.0 ), vec2( 256.0 ) ).toVar();
	const patchy = fbm( uv.mul( 4.0 ), vec2( 4.0 ) ).toVar(), p2 = fbm( uv.mul( 10.0 ).add( 3.0 ), vec2( 10.0 ) ).toVar();
	const base = S( 64.0, 66.0, 71.0 ).toVar();
	col.assign( base.mul( add( 0.82, mul( 0.3, grain ) ) ).mul( add( 0.86, mul( 0.28, patchy ) ) ) );
	col.assign( mix( col, col.mul( mix( 1.55, 0.7, w.z ) ), agg.mul( 0.5 ) ) );
	const w2 = worley( uv.mul( 3.0 ).add( mul( 0.5, fbm( uv.mul( 8.0 ), vec2( 8.0 ) ) ) ), vec2( 3.0 ) ).toVar();
	const crack = smoothstep( 0.0, 0.03, w2.y.sub( w2.x ) ).oneMinus().mul( step( 0.45, p2 ) ).toVar();
	col.assign( mix( col, base.mul( 0.42 ), crack.mul( 0.8 ) ) );
	h.assign( agg.mul( 0.002 ).add( grain.mul( 0.0012 ) ).sub( crack.mul( 0.004 ) ) );
	r.assign( clamp( add( 0.9, mul( 0.08, grain ) ).sub( mul( 0.25, crack ) ).sub( mul( 0.12, smoothstep( 0.6, 0.8, p2 ) ) ), 0.5, 1.0 ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_flags = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 8.0 ).toVar(), row = mod( floor( y ), 8.0 ).toVar(), fy = fract( y ).toVar();
	const x = uv.x.mul( 8.0 ).add( mul( 0.5, mod( row, 2.0 ) ) ).toVar(), fx = fract( x ).toVar();
	const id = vec2( mod( floor( x ), 8.0 ), row ).toVar();
	const d = min( min( fx, sub( 1.0, fx ) ), min( fy, sub( 1.0, fy ) ) ).mul( 0.6 ).toVar();
	const joint = smoothstep( 0.003, 0.007, d ).toVar();
	const a = h21( id.add( 6.0 ) ).toVar(), grain = fbm( uv.mul( 256.0 ), vec2( 256.0 ) ).toVar();
	const w = worley( uv.mul( 300.0 ), vec2( 300.0 ) ).toVar();
	const stain = smoothstep( 0.5, 0.85, fbm( uv.mul( 5.0 ).add( 11.0 ), vec2( 5.0 ) ) ).toVar();
	col.assign( S( 163.0, 159.0, 150.0 ).mul( add( 0.9, mul( 0.16, a ) ) ).mul( add( 0.9, mul( 0.2, grain ) ) ).mul( sub( 1.0, mul( 0.14, stain ) ) ) );
	col.assign( mix( col, col.mul( mix( 0.7, 1.25, step( 0.5, w.z ) ) ), smoothstep( 0.1, 0.35, w.x ).oneMinus().mul( 0.3 ) ) );
	col.assign( mix( S( 92.0, 90.0, 84.0 ), col, joint ) );
	h.assign( joint.mul( 0.004 ).add( grain.mul( 0.0008 ) ).add( a.sub( 0.5 ).mul( 0.003 ).mul( joint ) ) );
	r.assign( mix( 0.96, add( 0.86, mul( 0.1, grain ) ), joint ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_pavers = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 16.0 ).toVar(), row = mod( floor( y ), 16.0 ).toVar(), fy = fract( y ).toVar();
	const x = uv.x.mul( 8.0 ).add( mul( 0.5, mod( row, 2.0 ) ) ).toVar(), fx = fract( x ).toVar();
	const id = vec2( mod( floor( x ), 8.0 ), row ).toVar();
	const d = min( min( fx, sub( 1.0, fx ) ).mul( 0.2 ), min( fy, sub( 1.0, fy ) ).mul( 0.1 ) ).toVar();
	const joint = smoothstep( 0.002, 0.005, d ).toVar(), top = smoothstep( 0.002, 0.012, d ).toVar();
	const a = h21( id.add( 4.0 ) ).toVar(), b = h21( id.add( 21.0 ) ).toVar(), grain = fbm( uv.mul( 192.0 ), vec2( 192.0 ) ).toVar();
	col.assign( S( 176.0, 112.0, 84.0 ).mul( add( 0.76, mul( 0.36, a ) ) ) );
	col.assign( mix( col, S( 124.0, 82.0, 72.0 ), step( 0.8, b ).mul( 0.6 ) ) );
	col.mulAssign( add( 0.88, mul( 0.24, grain ) ) );
	col.assign( mix( S( 150.0, 130.0, 104.0 ).mul( add( 0.8, mul( 0.3, grain ) ) ), col, joint ) );
	h.assign( top.mul( 0.004 ).add( joint.mul( 0.003 ) ).add( grain.mul( 0.0008 ) ) );
	r.assign( mix( 0.97, add( 0.82, mul( 0.12, grain ) ), joint ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_gravel = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const w = worley( uv.mul( 110.0 ), vec2( 110.0 ) ).toVar(), w2 = worley( uv.mul( 300.0 ).add( 5.0 ), vec2( 300.0 ) ).toVar();
	const peb = smoothstep( 0.02, 0.22, w.y.sub( w.x ) ).toVar();
	const tint = mix( S( 172.0, 164.0, 150.0 ), S( 222.0, 214.0, 198.0 ), w.z ).toVar();
	tint.assign( mix( tint, S( 120.0, 116.0, 112.0 ), step( 0.82, fract( w.z.mul( 91.7 ) ) ) ) );
	const grit = mix( S( 134.0, 127.0, 114.0 ), S( 180.0, 171.0, 156.0 ), w2.z ).mul( add( 0.7, mul( 0.4, sub( 1.0, w2.x ) ) ) ).toVar();
	col.assign( mix( grit.mul( 0.8 ), tint.mul( add( 0.86, mul( 0.22, sub( 1.0, w.x ) ) ) ), peb ) );
	h.assign( peb.mul( 0.012 ).mul( sub( 1.0, w.x.mul( w.x ) ) ).add( sub( 1.0, w2.x ).mul( 0.002 ) ) );
	r.assign( add( 0.8, mul( 0.15, w.z ) ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_soil = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const w = worley( uv.mul( 60.0 ), vec2( 60.0 ) ).toVar(), w2 = worley( uv.mul( 150.0 ).add( 3.0 ), vec2( 150.0 ) ).toVar();
	const n = fbm( uv.mul( 8.0 ), vec2( 8.0 ) ).toVar();
	const leafc = mix( S( 46.0, 66.0, 32.0 ), S( 100.0, 126.0, 60.0 ), w.z ).toVar();
	const mulch = mix( S( 66.0, 52.0, 38.0 ), S( 104.0, 86.0, 60.0 ), w2.z ).toVar();
	const cover = smoothstep( 0.38, 0.58, n.add( w.z.sub( 0.5 ).mul( 0.3 ) ) ).toVar();
	col.assign( mix( mulch.mul( add( 0.65, mul( 0.5, sub( 1.0, w2.x ) ) ) ), leafc.mul( add( 0.55, mul( 0.65, sub( 1.0, w.x ) ) ) ), cover ) );
	h.assign( mix( sub( 1.0, w2.x ).mul( 0.01 ), sub( 1.0, w.x ).mul( 0.03 ), cover ) );
	r.assign( 0.95 );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_timber = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 8.0 ).toVar(), bi = mod( floor( y ), 8.0 ).toVar(), fy = fract( y ).toVar();
	const a = h21( vec2( bi, 3.0 ) ).toVar(), b = h21( vec2( bi, 9.0 ) ).toVar();
	const warp = fbm( vec2( uv.x.mul( 3.0 ).add( bi.mul( 5.0 ) ), uv.y.mul( 16.0 ) ), vec2( 3.0, 16.0 ) ).toVar();
	const rings = fbm( vec2( uv.x.mul( 4.0 ).add( bi.mul( 3.0 ) ), uv.y.mul( 192.0 ).add( warp.mul( 8.0 ) ) ), vec2( 4.0, 192.0 ) ).toVar();
	const fine = fbm( vec2( uv.x.mul( 16.0 ).add( bi.mul( 7.0 ) ), uv.y.mul( 512.0 ) ), vec2( 16.0, 512.0 ) ).toVar();
	col.assign( S( 164.0, 116.0, 76.0 ).mul( add( 0.8, mul( 0.32, a ) ) ).mul( mix( vec3( 1.0 ), vec3( 1.05, 0.98, 0.9 ), b ) ) );
	col.mulAssign( add( 0.78, mul( 0.44, rings ) ).mul( add( 0.92, mul( 0.16, fine ) ) ) );
	const gap = smoothstep( 0.0, 0.035, min( fy, sub( 1.0, fy ) ) ).toVar();
	col.assign( mix( vec3( 0.02, 0.014, 0.01 ), col, gap ) );
	h.assign( gap.mul( 0.01 ).add( rings.mul( 0.0006 ) ).add( fine.mul( 0.0004 ) ).add( smoothstep( 0.0, 0.12, min( fy, sub( 1.0, fy ) ) ).mul( 0.0015 ) ) );
	r.assign( mix( 0.9, add( 0.6, mul( 0.22, fine ) ), gap ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_oak = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 12.0 ).toVar(), row = mod( floor( y ), 12.0 ).toVar(), fy = fract( y ).toVar();
	const c = cut1( uv.x.mul( 2.0 ).add( h21( vec2( row, 1.0 ) ).mul( 2.0 ) ), 2.0, row.add( 5.0 ), 0.6 ).toVar();
	const id = vec2( c.x, row ).toVar();
	const a = h21( id.add( 2.0 ) ).toVar(), b = h21( id.add( 13.0 ) ).toVar();
	const warp = fbm( vec2( uv.x.mul( 4.0 ).add( id.x.mul( 3.0 ) ).add( id.y.mul( 5.0 ) ), uv.y.mul( 24.0 ) ), vec2( 4.0, 24.0 ) ).toVar();
	const rings = fbm( vec2( uv.x.mul( 3.0 ).add( id.y.mul( 7.0 ) ).add( id.x.mul( 11.0 ) ), uv.y.mul( 288.0 ).add( warp.mul( 9.0 ) ) ), vec2( 3.0, 288.0 ) ).toVar();
	const fine = fbm( vec2( uv.x.mul( 24.0 ).add( id.y.mul( 3.0 ) ), uv.y.mul( 768.0 ) ), vec2( 24.0, 768.0 ) ).toVar();
	col.assign( S( 206.0, 184.0, 152.0 ).mul( add( 0.86, mul( 0.22, a ) ) ).mul( mix( vec3( 1.0 ), vec3( 1.04, 0.99, 0.92 ), b ) ) );
	col.mulAssign( add( 0.84, mul( 0.3, rings ) ).mul( add( 0.94, mul( 0.12, fine ) ) ) );
	const d = min( min( c.y, c.z ).mul( 1.2 ), min( fy, sub( 1.0, fy ) ).mul( 0.2 ) ).toVar();
	const edge = smoothstep( 0.0006, 0.002, d ).toVar();
	col.assign( mix( S( 92.0, 68.0, 44.0 ), col, add( 0.55, mul( 0.45, edge ) ) ) );
	h.assign( edge.mul( 0.0012 ).add( rings.mul( 0.00015 ) ) );
	r.assign( mix( 0.7, add( 0.42, mul( 0.16, fine ) ).add( mul( 0.1, rings ) ), edge ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_brickwork = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 36.0 ).toVar(), row = mod( floor( y ), 36.0 ).toVar(), fy = fract( y ).toVar();
	const x = uv.x.mul( 12.0 ).add( mul( 0.5, mod( row, 2.0 ) ) ).toVar(), fx = fract( x ).toVar();
	const id = vec2( mod( floor( x ), 12.0 ), row ).toVar();
	const d = min( min( fx, sub( 1.0, fx ) ).mul( 0.225 ), min( fy, sub( 1.0, fy ) ).mul( 0.075 ) ).toVar();
	const brick = smoothstep( 0.004, 0.007, d ).toVar();
	const a = h21( id.add( 2.0 ) ).toVar(), b = h21( id.add( 31.0 ) ).toVar();
	const grain = fbm( uv.mul( 256.0 ), vec2( 256.0 ) ).toVar(), cloud = fbm( uv.mul( 5.0 ), vec2( 5.0 ) ).toVar();
	const tone = add( 0.5, a.sub( 0.5 ).mul( 0.6 ) ).add( grain.sub( 0.5 ).mul( 0.25 ) ).add( cloud.sub( 0.5 ).mul( 0.3 ) ).sub( step( 0.9, b ).mul( 0.24 ) ).toVar();
	col.assign( vec3( clamp( tone, 0.0, 1.0 ), sub( 1.0, brick ), smoothstep( 0.5, 0.8, fbm( uv.mul( 3.0 ).add( 7.0 ), vec2( 3.0 ) ) ) ) );
	h.assign( brick.mul( 0.004 ).add( grain.mul( 0.0008 ).mul( brick ) ).add( a.sub( 0.5 ).mul( 0.001 ).mul( brick ) ) );
	r.assign( mix( 0.97, 0.88, brick ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

export const surf_rooftile = /*@__PURE__*/ Fn( ( [ uv ] ) => {

	const col = vec3( 0.0 ).toVar();
	const h = float( 0.0 ).toVar();
	const r = float( 0.0 ).toVar();
	const y = uv.y.mul( 8.0 ).toVar(), row = mod( floor( y ), 8.0 ).toVar(), fy = fract( y ).toVar();
	const x = uv.x.mul( 12.0 ).add( mul( 0.5, mod( row, 2.0 ) ) ).toVar(), fx = fract( x ).toVar();
	const id = vec2( mod( floor( x ), 12.0 ), row ).toVar();
	const a = h21( id.add( 4.0 ) ).toVar();
	const gap = sub( 1.0, smoothstep( 0.0, 0.05, min( fx, sub( 1.0, fx ) ) ) ).toVar();
	const line = smoothstep( 0.88, 1.0, fy ).toVar();
	const grain = fbm( uv.mul( 128.0 ), vec2( 128.0 ) ).toVar(), cloud = fbm( uv.mul( 4.0 ), vec2( 4.0 ) ).toVar();
	const tone = add( 0.5, a.sub( 0.5 ).mul( 0.55 ) ).add( grain.sub( 0.5 ).mul( 0.2 ) ).add( cloud.sub( 0.5 ).mul( 0.3 ) ).toVar();
	col.assign( vec3( clamp( tone, 0.0, 1.0 ), max( gap.mul( 0.7 ), line ), smoothstep( 0.58, 0.85, fbm( uv.mul( 6.0 ).add( 3.0 ), vec2( 6.0 ) ) ) ) );
	h.assign( sub( 1.0, fy ).mul( 0.016 ).sub( gap.mul( 0.004 ) ).add( grain.mul( 0.001 ) ).add( a.sub( 0.5 ).mul( 0.002 ) ) );
	r.assign( add( 0.84, mul( 0.12, grain ) ) );

	return mat3( col, vec3( h, r, 0.0 ), vec3( 0.0 ) );

}, { uv: 'vec2', return: 'mat3' } );

