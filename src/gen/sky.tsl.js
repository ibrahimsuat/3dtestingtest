// Made from glsl/sky.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { mul, sub, pow, div, add, Fn, vec2, fract, dot, floor, mix, float, Loop, normalize, max, vec3, smoothstep, exp, length, If, uv, clamp } from 'three/tsl';

export const airPhase = /*@__PURE__*/ Fn( ( [ c ] ) => {

	return add( 0.12, div( 0.064, pow( sub( 1.36, mul( 1.2, c ) ), 1.5 ) ) );

}, { c: 'float', return: 'float' } );

export const airCol = /*@__PURE__*/ Fn( ( [ c, amb, sunC ] ) => {

	return amb.add( sunC.mul( airPhase( c ) ) );

}, { c: 'float', amb: 'vec3', sunC: 'vec3', return: 'vec3' } );

export const h2 = /*@__PURE__*/ Fn( ( [ p_in ] ) => {

	const p = fract( p_in.mul( vec2( 123.34, 456.21 ) ) ).toVar();
	p.addAssign( dot( p, p.add( 45.32 ) ) );

	return fract( p.x.mul( p.y ) );

}, { p_in: 'vec2', return: 'float' } );

export const n2 = /*@__PURE__*/ Fn( ( [ p ] ) => {

	const i = floor( p ).toVar();
	const f0 = fract( p ).toVar();
	const f = f0.mul( f0 ).mul( sub( 3.0, mul( 2.0, f0 ) ) ).toVar();

	return mix( mix( h2( i ), h2( i.add( vec2( 1.0, 0.0 ) ) ), f.x ), mix( h2( i.add( vec2( 0.0, 1.0 ) ) ), h2( i.add( vec2( 1.0, 1.0 ) ) ), f.x ), f.y );

}, { p: 'vec2', return: 'float' } );

export const fbm6 = /*@__PURE__*/ Fn( ( [ p_in ] ) => {

	const p = p_in.toVar();
	const a = float( 0.5 ).toVar();
	const s = float( 0.0 ).toVar();

	Loop( 6, () => {

		s.addAssign( a.mul( n2( p ) ) );
		p.assign( p.mul( 2.03 ).add( vec2( 17.1, 3.7 ) ) );
		a.mulAssign( 0.5 );

	} );

	return s;

}, { p_in: 'vec2', return: 'float' } );

// ph is the photographed sky in this direction (rgb) and how much of it to use (a): see makeSky in src/site.js

export const skyCol = /*@__PURE__*/ Fn( ( [ d, sun, soft, amb, sunC, wx, tod, nt, ph ] ) => {

	const n = normalize( d ).toVar(), sn = normalize( sun ).toVar();
	const h = max( n.y, 0.0 ).toVar(), s = dot( n, sn ).toVar(), sp = max( s, 0.0 ).toVar();
	const day = tod.x.toVar(), gold = tod.y.mul( sub( 1.0, wx.x ) ).toVar();
	const sunTint = mix( vec3( 1.0, 0.97, 0.91 ), vec3( 1.0, 0.66, 0.38 ), gold ).toVar();

	// a clear day: deep blue overhead, paler towards the horizon, whiter round the sun

	const c = mix( vec3( 0.42, 0.6, 0.92 ), vec3( 0.08, 0.22, 0.62 ), smoothstep( 0.0, 0.75, h ) ).toVar();

	// The photographed sky takes the place of the painted blue and of the painted clouds: it is turned so that
	// its sun stands where ours does, and everything below (the gold hour, night, overcast, the air at the
	// horizon) is laid over it as it is over the painted sky. white: how much this spot of it is cloud, not blue.
	// (clear blue has red at a fifth of its blue or less; even the blue-grey bases of the clouds have more)

	const white = ph.a.mul( smoothstep( 0.22, 0.45, ph.r.div( max( ph.b, 0.001 ) ) ) ).toVar();

	// after dark the photographed clouds only catch what little the moon and the town give them

	c.assign( mix( c, ph.rgb.mul( add( 0.3, mul( 0.7, smoothstep( 0.1, 0.6, day ) ) ) ), ph.a ) );

	// towards sunrise and sunset the high sky deepens and the low sky turns gold and rose, most on the sun's side

	c.assign( mix( c, c.mul( vec3( 0.5, 0.6, 0.92 ) ), gold.mul( smoothstep( 0.1, 0.8, h ) ) ) );
	c.assign( mix( c, mix( vec3( 0.9, 0.56, 0.46 ), vec3( 1.0, 0.76, 0.48 ), sp ).mul( add( 0.55, mul( 0.75, sp ) ) ), gold.mul( exp( h.negate().mul( 3.6 ) ) ).mul( add( 0.35, mul( 0.65, sp ).mul( sp ) ) ) ) );
	c.assign( mix( c, vec3( 0.75, 0.84, 1.0 ), pow( sp, 6.0 ).mul( 0.35 ).mul( sub( 1.0, gold ) ) ) );
	c.addAssign( sunTint.mul( pow( sp, 32.0 ).mul( 0.3 ).add( pow( sp, 600.0 ).mul( 2.0 ) ) ).mul( add( 1.0, gold ) ) );
	c.assign( c.mul( day ).add( vec3( 0.004, 0.007, 0.016 ) ) );

	// after dark the clouds are only just there: a faint warm grey from the lights of the town under them

	c.addAssign( vec3( 0.012, 0.0095, 0.0085 ).mul( white ).mul( nt.w ).mul( sub( 1.0, mul( 0.6, h ) ) ) );

	// night: stars, each a pixel or two across, and the moon with the glow the air gives it

	If( nt.w.greaterThan( 0.0 ), () => {

		const sq = n.mul( 190.0 ).toVar(), si = floor( sq ).toVar();
		const so = vec3( h2( si.xy.add( si.z.mul( 1.31 ) ).add( 1.3 ) ), h2( si.yz.add( si.x.mul( 2.17 ) ).add( 4.1 ) ), h2( si.zx.add( si.y.mul( 0.73 ) ).add( 7.7 ) ) ).sub( 0.5 ).toVar();
		const sb = smoothstep( 0.975, 1.0, h2( si.xy.mul( 1.7 ).add( si.z.mul( 3.3 ) ) ) ).toVar();
		const star = smoothstep( 0.06, 0.3, length( fract( sq ).sub( 0.5 ).sub( so.mul( 0.4 ) ) ) ).oneMinus().mul( sb ).toVar();
		c.addAssign( vec3( 0.8, 0.88, 1.0 ).mul( star ).mul( add( 0.35, mul( 1.4, sb ) ) ).mul( nt.w ).mul( sub( 1.0, soft ) ).mul( smoothstep( 0.0, 0.22, n.y ) ).mul( sub( 1.0, white ) ) );
		const md = dot( n, normalize( nt.xyz ) ).toVar(), mp = max( md, 0.0 ).toVar();
		c.addAssign( vec3( 0.42, 0.52, 0.78 ).mul( pow( mp, 30.0 ).mul( 0.012 ).add( pow( mp, 420.0 ).mul( 0.07 ) ) ).mul( nt.w ) );
		c.addAssign( vec3( 0.95, 0.97, 1.0 ).mul( smoothstep( 0.99975, 0.99985, md ) ).mul( mul( 2.4, nt.w ).mul( sub( 1.0, soft ) ) ).mul( smoothstep( - 0.01, 0.03, n.y ) ) );

	} );

	// fair-weather cloud: scattered white heaps with grey-blue bases and clear sky between them

	const uv = n.xz.div( h.add( 0.12 ) ).mul( vec2( 0.62, 0.7 ) ).add( vec2( 3.1, 1.7 ) ).toVar();
	const f = fbm6( uv ).toVar(), f2 = fbm6( uv.mul( 2.9 ).add( 9.0 ) ).toVar();
	const cover = smoothstep( 0.54, 0.7, f.mul( 0.78 ).add( f2.mul( 0.22 ) ) ).mul( smoothstep( 0.02, 0.14, n.y ) ).mul( sub( 1.0, ph.a ) ).toVar();
	const toSun = normalize( sn.xz.add( 1e-4 ) ).mul( 0.1 ).toVar();
	const lit = clamp( f.sub( fbm6( uv.add( toSun ) ) ).mul( 5.0 ).add( 0.6 ), 0.0, 1.0 ).toVar();
	const cloud = mix( vec3( 0.5, 0.56, 0.68 ), vec3( 1.34, 1.34, 1.34 ).mul( mix( vec3( 1.0 ), vec3( 1.08, 0.8, 0.64 ), gold ) ), lit ).toVar();

	// seen against the sun a cloud is darker in the body, with a bright silver edge

	cloud.assign( mix( cloud, mix( vec3( 2.4, 2.3, 2.1 ).mul( sunTint ), vec3( 0.6, 0.64, 0.74 ), smoothstep( 0.1, 0.7, cover ) ), smoothstep( 0.55, 0.97, sp ) ) );
	c.assign( mix( c, cloud.mul( day ), cover.mul( 0.95 ) ) );

	// overcast: one grey deck from edge to edge, with slow folds in it, a little brighter overhead and where the sun is

	If( wx.x.greaterThan( 0.0 ), () => {

		const f3 = fbm6( uv.mul( 0.42 ).add( 4.0 ) ).toVar(), f4 = fbm6( uv.mul( 1.7 ).add( 11.0 ) ).toVar();
		const deck = mix( vec3( 0.6, 0.64, 0.7 ), vec3( 1.2, 1.22, 1.25 ), smoothstep( 0.3, 0.75, f3.mul( 0.7 ).add( f4.mul( 0.3 ) ) ) ).mul( add( 0.72, mul( 0.4, h ) ) ).toVar();
		deck.addAssign( vec3( 0.4, 0.38, 0.34 ).mul( pow( sp, 6.0 ) ) );
		deck.mulAssign( sub( 1.0, mul( 0.5, wx.y ) ).mul( day ) );
		c.assign( mix( c, deck, wx.x.mul( smoothstep( - 0.02, 0.06, n.y ) ) ) );

	} );

	// the sky sinks into the air towards the horizon, and the ground side of the dome is air too

	const air = airCol( s, amb, sunC ).toVar();
	c.assign( mix( c, air, exp( h.negate().mul( 9.0 ) ) ) );

	If( n.y.lessThan( 0.0 ), () => {

		c.assign( mix( air, air.mul( vec3( 0.62, 0.6, 0.56 ) ), smoothstep( - 0.35, 0.0, n.y ).oneMinus() ) );

	} );

	// the sun's own disc: only in the picture, the light it gives comes from the sun lamp

	c.addAssign( sunTint.mul( smoothstep( 0.99962, 0.9998, s ).mul( 60.0 ).add( pow( sp, 3000.0 ).mul( 5.0 ) ).add( pow( sp, 260.0 ).mul( 0.5 ) ) ).mul( sub( 1.0, soft ) ).mul( sub( 1.0, wx.x ) ).mul( smoothstep( - 0.01, 0.03, n.y ) ) );

	// for lighting: a little less blue, so shade is cool without going ink blue

	c.assign( mix( c, vec3( dot( c, vec3( 0.3, 0.5, 0.2 ) ) ), soft.mul( 0.06 ) ) );

	return c;

}, { d: 'vec3', sun: 'vec3', soft: 'float', amb: 'vec3', sunC: 'vec3', wx: 'vec2', tod: 'vec2', nt: 'vec4', ph: 'vec4', return: 'vec3' } );

