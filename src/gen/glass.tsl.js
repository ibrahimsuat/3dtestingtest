// Made from glsl/glass.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { vec3, fract, dot, Fn, abs, max, length, min, float, add, step, mix, vec2, select, If, mul, mat3, normalize, floor, lessThan, div, smoothstep, sub, sin } from 'three/tsl';
import { sH3, sN3 } from '../kit.js';



export const rb = /*@__PURE__*/ Fn( ( [ p, c, h, r ] ) => {

	const q = abs( p.sub( c ) ).sub( h ).add( r ).toVar();

	return length( max( q, 0.0 ) ).add( min( max( q.x, q.y ), 0.0 ) ).sub( r );

}, { p: 'vec2', c: 'vec2', h: 'vec2', r: 'float', return: 'float' } );

// What stands in a room, seen side on: p is in metres from the room's left corner on the floor. Gives colour and
// cover, and the light of any lamp that is on.

export const furnish = /*@__PURE__*/ Fn( ( [ p, W, kind, rnd, lampOn ] ) => {

	const glow = vec3( 0.0 ).toVar();
	const col = vec3( 0.0 ).toVar();
	const a = float( 0.0 ).toVar();
	const x0 = add( 0.25, rnd.x.mul( max( W.sub( 2.85 ), 0.1 ) ) ).toVar();

	If( kind.lessThan( 0.28 ), () => {

		// a sofa with cushions and a floor lamp beside it

		const fab = mix( mix( vec3( 0.46, 0.44, 0.41 ), vec3( 0.2, 0.26, 0.33 ), step( 0.45, rnd.y ) ), vec3( 0.5, 0.33, 0.24 ), step( 0.8, rnd.y ) ).toVar();
		const seat = rb( p, vec2( x0.add( 1.05 ), 0.3 ), vec2( 1.05, 0.2 ), 0.08 ).toVar(), back = rb( p, vec2( x0.add( 1.05 ), 0.6 ), vec2( 0.98, 0.22 ), 0.1 ).toVar();

		If( min( seat, back ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( fab.mul( select( seat.lessThan( 0.0 ), 1.0, 0.8 ) ) );

		} );

		If( min( rb( p, vec2( x0.add( 0.45 ), 0.62 ), vec2( 0.2, 0.17 ), 0.07 ), rb( p, vec2( x0.add( 1.6 ), 0.62 ), vec2( 0.2, 0.17 ), 0.07 ) ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.78, 0.72, 0.6 ), vec3( 0.62, 0.42, 0.28 ), rnd.z ) );

		} );

		const lx = x0.add( 2.42 ).toVar();

		If( abs( p.x.sub( lx ) ).lessThan( 0.014 ).and( p.y.lessThan( 1.42 ) ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.1 ) );

		} );

		If( rb( p, vec2( lx, 1.54 ), vec2( 0.17, 0.13 ), 0.02 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.8, 0.74, 0.62 ) );
			glow.assign( vec3( 1.0, 0.72, 0.42 ).mul( lampOn ).mul( 1.8 ) );

		} );

	} ).ElseIf( kind.lessThan( 0.52 ), () => {

		// a dining table with chairs, and a pendant lamp over it

		const wood = mix( vec3( 0.4, 0.28, 0.18 ), vec3( 0.64, 0.53, 0.4 ), rnd.y ).toVar();
		const cx = x0.add( 1.25 ).toVar();

		If( rb( p, vec2( cx, 0.74 ), vec2( 0.85, 0.028 ), 0.0 ).lessThan( 0.0 ).or( abs( abs( p.x.sub( cx ) ).sub( 0.74 ) ).lessThan( 0.03 ).and( p.y.lessThan( 0.74 ) ) ), () => {

			a.assign( 1.0 );
			col.assign( wood );

		} );

		const sx = abs( p.x.sub( cx ) ).toVar();

		If( rb( vec2( sx, p.y ), vec2( 1.1, 0.7 ), vec2( 0.025, 0.27 ), 0.0 ).lessThan( 0.0 ).or( rb( vec2( sx, p.y ), vec2( 0.9, 0.45 ), vec2( 0.21, 0.025 ), 0.0 ).lessThan( 0.0 ) ).or( abs( sx.sub( 0.72 ) ).lessThan( 0.018 ).and( p.y.lessThan( 0.45 ) ) ).or( abs( sx.sub( 1.1 ) ).lessThan( 0.018 ).and( p.y.lessThan( 0.45 ) ) ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.16, 0.16, 0.17 ), wood.mul( 0.8 ), step( 0.5, rnd.z ) ) );

		} );

		If( abs( p.x.sub( cx ) ).lessThan( 0.007 ).and( p.y.greaterThan( 1.8 ) ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.08 ) );

		} );

		If( rb( p, vec2( cx, 1.72 ), vec2( 0.2, 0.1 ), 0.09 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.14 ), vec3( 0.75, 0.6, 0.35 ), step( 0.5, rnd.x ) ) );
			glow.assign( vec3( 1.0, 0.74, 0.44 ).mul( lampOn ).mul( 1.5 ) );

		} );

	} ).ElseIf( kind.lessThan( 0.74 ), () => {

		// a bed: headboard, linen, pillows, and a lamp on the bedside table

		const linen = mix( vec3( 0.82, 0.8, 0.76 ), vec3( 0.62, 0.68, 0.72 ), step( 0.6, rnd.y ) ).toVar();

		If( rb( p, vec2( x0.add( 1.1 ), 0.18 ), vec2( 1.02, 0.1 ), 0.02 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.3, 0.22, 0.16 ) );

		} );

		If( rb( p, vec2( x0.add( 1.1 ), 0.4 ), vec2( 1.0, 0.14 ), 0.06 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( select( p.x.greaterThan( x0.add( 1.5 ) ), mix( vec3( 0.45, 0.33, 0.3 ), vec3( 0.3, 0.36, 0.42 ), rnd.z ), linen ) );

		} );

		If( rb( p, vec2( x0.add( 0.07 ), 0.62 ), vec2( 0.06, 0.5 ), 0.03 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.38, 0.36, 0.36 ), vec3( 0.42, 0.3, 0.2 ), rnd.z ) );

		} );

		If( rb( p, vec2( x0.add( 0.42 ), 0.61 ), vec2( 0.24, 0.09 ), 0.07 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.9, 0.89, 0.86 ) );

		} );

		If( rb( p, vec2( x0.add( 2.45 ), 0.25 ), vec2( 0.2, 0.25 ), 0.02 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.36, 0.26, 0.18 ) );

		} );

		If( rb( p, vec2( x0.add( 2.45 ), 0.74 ), vec2( 0.12, 0.1 ), 0.02 ).lessThan( 0.0 ).or( abs( p.x.sub( x0 ).sub( 2.45 ) ).lessThan( 0.012 ).and( p.y.greaterThan( 0.5 ) ).and( p.y.lessThan( 0.66 ) ) ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.82, 0.76, 0.64 ) );
			glow.assign( vec3( 1.0, 0.72, 0.42 ).mul( lampOn ).mul( 1.6 ) );

		} );

	} ).Else( () => {

		// a big plant in a pot, and a sideboard with a screen on it

		If( rb( p, vec2( x0.add( 0.35 ), 0.22 ), vec2( 0.17, 0.22 ), 0.04 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.6, 0.36, 0.25 ), vec3( 0.8, 0.79, 0.76 ), step( 0.5, rnd.y ) ) );

		} );

		If( abs( p.x.sub( x0 ).sub( 0.35 ) ).lessThan( 0.02 ).and( p.y.greaterThan( 0.4 ) ).and( p.y.lessThan( 1.0 ) ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.2, 0.16, 0.1 ) );

		} );

		const leaf = length( p.sub( vec2( x0.add( 0.35 ), 1.2 ) ).mul( vec2( 1.0, 0.8 ) ) ).sub( add( 0.34, mul( 0.16, sN3( vec3( p.mul( 7.0 ), rnd.x.mul( 9.0 ) ) ) ) ) ).toVar();

		If( leaf.lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.1, 0.24, 0.1 ), vec3( 0.24, 0.4, 0.16 ), sN3( vec3( p.mul( 13.0 ), 2.0 ) ) ) );

		} );

		If( rb( p, vec2( x0.add( 1.8 ), 0.3 ), vec2( 0.72, 0.28 ), 0.02 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( mix( vec3( 0.44, 0.32, 0.22 ), vec3( 0.8, 0.78, 0.74 ), step( 0.6, rnd.z ) ) );

		} );

		If( rb( p, vec2( x0.add( 1.8 ), 1.0 ), vec2( 0.58, 0.33 ), 0.02 ).lessThan( 0.0 ), () => {

			a.assign( 1.0 );
			col.assign( vec3( 0.02, 0.025, 0.035 ) );
			glow.assign( vec3( 0.25, 0.4, 0.6 ).mul( lampOn ).mul( 0.5 ).mul( add( 0.6, mul( 0.4, sN3( vec3( p.mul( 3.0 ), rnd.y.mul( 7.0 ) ) ) ) ) ) );

		} );

	} );

	return mat3( col, vec3( a, 0.0, 0.0 ), glow );

}, { p: 'vec2', W: 'float', kind: 'float', rnd: 'vec3', lampOn: 'float', return: 'mat3' } );

export const glassRoom = /*@__PURE__*/ Fn( ( [ vGp, vGv, vGn, uDusk, uLate ] ) => {

	const gn = normalize( vGn ).toVar();
	const gt = select( abs( gn.x ).greaterThan( 0.5 ), vec3( 0.0, 0.0, 1.0 ), vec3( 1.0, 0.0, 0.0 ) ).toVar();
	const face = select( abs( gn.x ).greaterThan( 0.5 ), select( gn.x.greaterThan( 0.0 ), 1.0, 2.0 ), select( gn.z.greaterThan( 0.0 ), 3.0, 4.0 ) ).toVar();
	const rd = normalize( vGv ).toVar();
	const d3 = vec3( dot( rd, gt ), rd.y, max( dot( rd, gn ).negate(), 0.04 ) ).toVar();
	const W = float( 3.4 ).toVar();
	const D = float( 4.4 ).toVar();
	const u = dot( vGp, gt ).add( 40.0 ).toVar();
	const fy = vGp.y.sub( 4.60 ).div( 3.15 ).toVar();
	const fl = floor( fy ).toVar(), ry = fract( fy ).mul( 3.15 ).toVar(), Hc = float( 2.72 ).toVar();

	If( vGp.y.lessThan( 4.60 ), () => {

		fl.assign( - 1.0 );
		ry.assign( vGp.y );
		Hc.assign( 4.10 );

	} );

	const cell = floor( u.div( W ) ).toVar();
	const rp = vec3( u.sub( cell.mul( W ) ), min( ry, Hc.sub( 0.02 ) ), 0.0 ).toVar(), size = vec3( W, Hc, D ).toVar();
	const seed = vec3( cell, fl, face.mul( 7.0 ) ).toVar();
	const r1 = sH3( seed ).toVar(), r2 = sH3( seed.add( 3.1 ) ).toVar(), r3 = sH3( seed.add( 9.7 ) ).toVar();
	const dd = d3.add( vec3( 1e-4 ) ).toVar();
	const tt = step( vec3( 0.0 ), dd ).mul( size ).sub( rp ).div( dd ).toVar();
	const t = min( tt.x, min( tt.y, tt.z ) ).toVar();
	const hp = rp.add( dd.mul( t ) ).toVar();
	const wall = mix( vec3( 0.66, 0.62, 0.56 ), vec3( 0.78, 0.77, 0.74 ), r1 ).toVar();
	const rc = vec3( 0.0 ).toVar();
	const roomLamp = float( 0.0 ).toVar();

	If( t.equal( tt.z ), () => {

		const q = hp.xy.div( size.xy ).toVar();
		rc.assign( wall.mul( 0.86 ) );
		const door = step( 0.6, q.x ).mul( step( q.x, 0.84 ) ).mul( step( q.y, 0.78 ) ).toVar();
		rc.assign( mix( rc, vec3( 0.30, 0.22, 0.16 ), door.mul( step( 0.45, r2 ) ) ) );

		If( r3.greaterThan( 0.5 ).and( r3.lessThan( 0.78 ) ), () => {

			// shelves of books

			const inS = step( 0.07, q.x ).mul( step( q.x, 0.5 ) ).mul( step( 0.04, q.y ) ).mul( step( q.y, 0.82 ) ).toVar();
			const bk = vec2( floor( hp.x.div( 0.055 ) ), floor( hp.y.div( 0.34 ) ) ).toVar();
			const book = mix( vec3( 0.5, 0.2, 0.16 ), mix( vec3( 0.82, 0.78, 0.68 ), vec3( 0.16, 0.26, 0.36 ), sH3( vec3( bk, 5.0 ) ) ), sH3( vec3( bk, 1.0 ) ) ).mul( step( fract( hp.y.div( 0.34 ) ), add( 0.62, mul( 0.2, sH3( vec3( bk, 9.0 ) ) ) ) ) ).toVar();
			rc.assign( mix( rc, mix( book.add( vec3( 0.03 ) ), vec3( 0.3, 0.22, 0.15 ), step( 0.9, fract( hp.y.div( 0.34 ) ) ) ), inS ) );

		} ).Else( () => {

			const pic = step( 0.16, q.x ).mul( step( q.x, 0.42 ) ).mul( step( 0.42, q.y ) ).mul( step( q.y, 0.7 ) ).toVar();
			const art = mix( vec3( 0.2, 0.3, 0.38 ), vec3( 0.7, 0.5, 0.3 ), sN3( vec3( hp.xy.mul( 4.0 ), r3.mul( 20.0 ) ) ) ).mul( add( 0.5, r3 ) ).toVar();
			const frame = step( 0.175, q.x ).mul( step( q.x, 0.405 ) ).mul( step( 0.44, q.y ) ).mul( step( q.y, 0.68 ) ).toVar();
			rc.assign( mix( rc, mix( vec3( 0.12 ), art, frame ), pic.mul( step( r2, 0.75 ) ) ) );

		} );

		// a kitchen run in some: worktop, cupboards above

		const kit = step( 0.9, r1 ).mul( step( q.x, 0.56 ) ).toVar();
		rc.assign( mix( rc, mix( vec3( 0.82, 0.81, 0.78 ), vec3( 0.24, 0.26, 0.28 ), r3 ), kit.mul( step( q.y, 0.33 ).add( step( 0.52, q.y ).mul( step( q.y, 0.8 ) ) ) ) ) );

	} ).ElseIf( t.equal( tt.y ), () => {

		If( dd.y.greaterThan( 0.0 ), () => {

			// ceiling, with downlights

			const sp = fract( hp.xz.div( 1.13 ) ).sub( 0.5 ).toVar();
			const spot = step( length( sp ), 0.07 ).toVar();
			rc.assign( vec3( 0.8 ) );
			roomLamp.assign( spot.mul( 3.0 ) );

		} ).Else( () => {

			rc.assign( mix( vec3( 0.4, 0.29, 0.2 ), vec3( 0.5, 0.47, 0.42 ), step( 0.5, r3 ) ).mul( add( 0.92, mul( 0.08, step( 0.5, fract( hp.x.div( 0.28 ) ) ) ) ) ) );
			const rug = step( 0.45, hp.x ).mul( step( hp.x, W.sub( 0.45 ) ) ).mul( step( 0.7, hp.z ) ).mul( step( hp.z, 3.1 ) ).mul( step( 0.35, r1 ) ).toVar();
			const rugC = mix( vec3( 0.62, 0.57, 0.5 ), mix( vec3( 0.45, 0.24, 0.2 ), vec3( 0.24, 0.3, 0.38 ), step( 0.5, r3 ) ), step( 0.5, r2 ) ).mul( add( 0.9, mul( 0.1, step( 0.5, fract( hp.z.div( 0.22 ) ) ) ) ) ).toVar();
			rc.assign( mix( rc, rugC, rug ) );

		} );

	} ).Else( () => {

		rc.assign( wall.mul( 0.74 ) );

	} );

	// furniture on two planes at different depths, so it slides against the walls as the view moves, and now and
	// then somebody standing in the room

	const hz = hp.z.toVar();
	const lampGlow = vec3( 0.0 ).toVar();
	const lamp = step( mix( mix( 0.66, 0.24, uDusk ), 0.82, uLate ), r2 ).toVar();

	// a third have the lamps on by day, most by dusk, few in the small hours

	const zf = add( 2.5, r1 ).toVar();

	If( zf.lessThan( hp.z ), () => {

		const pf = rp.add( dd.mul( zf.div( dd.z ) ) ).toVar();
		const fu = furnish( pf.xy, W, fract( r2.mul( 7.31 ) ), vec3( fract( r1.mul( 5.7 ) ), r3, r2 ), lamp ).toVar();

		If( fu[ 1 ].x.greaterThan( 0.5 ), () => {

			rc.assign( fu[ 0 ] );
			hz.assign( zf );
			lampGlow.assign( fu[ 2 ] );
			roomLamp.assign( 0.0 );

		} );

	} );

	If( r1.greaterThan( 0.84 ).and( lessThan( 1.75, hp.z ) ), () => {

		const pp = rp.add( dd.mul( div( 1.75, dd.z ) ) ).toVar();
		const px = add( 0.6, r2.mul( W.sub( 1.2 ) ) ).toVar();

		If( min( rb( pp.xy, vec2( px, 0.74 ), vec2( 0.17, 0.74 ), 0.15 ), length( pp.xy.sub( vec2( px, 1.61 ) ) ).sub( 0.105 ) ).lessThan( 0.0 ), () => {

			rc.assign( select( pp.y.greaterThan( 1.49 ), vec3( 0.56, 0.42, 0.34 ), select( pp.y.lessThan( 0.82 ), vec3( 0.1, 0.11, 0.15 ), mix( vec3( 0.16, 0.2, 0.28 ), vec3( 0.6, 0.56, 0.5 ), r3 ) ) ) );
			hz.assign( 1.75 );
			lampGlow.assign( vec3( 0.0 ) );
			roomLamp.assign( 0.0 );

		} );

	} );

	const zf2 = add( 0.8, r3.mul( 0.8 ) ).toVar();

	If( zf2.lessThan( hp.z ), () => {

		const pf2 = rp.add( dd.mul( zf2.div( dd.z ) ) ).toVar();
		const fu2 = furnish( pf2.xy, W, fract( r3.mul( 9.17 ).add( 0.37 ) ), vec3( fract( r2.mul( 3.3 ).add( 0.5 ) ), r1, r3 ), lamp ).toVar();

		If( fu2[ 1 ].x.greaterThan( 0.5 ), () => {

			rc.assign( fu2[ 0 ] );
			hz.assign( zf2 );
			lampGlow.assign( fu2[ 2 ] );
			roomLamp.assign( 0.0 );

		} );

	} );

	// daylight falls off into the room; a third of them have the lamps on

	const fall = mix( 1.0, 0.26, smoothstep( 0.0, D, hz ) ).toVar();
	const roomGlow = rc.mul( fall ).mul( add( 0.15, mul( 0.07, r1 ) ) ).mul( sub( 1.0, mul( 0.75, uDusk ) ) ).add( rc.mul( vec3( 1.0, 0.74, 0.46 ) ).mul( lamp ).mul( 0.34 ).add( lampGlow ).add( vec3( 1.0, 0.8, 0.55 ).mul( roomLamp ).mul( lamp ) ).mul( add( 1.0, mul( 0.35, uDusk ) ) ) ).toVar();

	// seen through body-tinted glass

	roomGlow.mulAssign( vec3( 0.8, 0.95, 0.93 ) );

	// curtains at the sides, or a blind right down

	const x01 = rp.x.div( W ).toVar(), cur = float( 0.0 ).toVar();
	const cc = vec3( 0.62, 0.61, 0.58 ).toVar();

	If( r3.lessThan( 0.26 ), () => {

		cur.assign( max( step( x01, add( 0.08, r1.mul( 0.16 ) ) ), step( sub( 1.0 - 0.06, r2.mul( 0.18 ) ), x01 ) ).mul( 0.82 ) );

	} ).ElseIf( r3.greaterThan( 0.94 ), () => {

		cur.assign( step( ry, 2.72 ).mul( step( add( 0.3, r1.mul( 1.4 ) ), ry ) ).mul( 0.96 ) );
		cc.assign( vec3( 0.6, 0.59, 0.57 ).mul( add( 0.9, mul( 0.1, step( 0.5, fract( ry.mul( 9.0 ) ) ) ) ) ) );

	} );

	cc.mulAssign( add( 0.82, mul( 0.18, sin( u.mul( 34.0 ).add( r1.mul( 6.0 ) ) ) ) ) );
	const diffuse = cc.mul( cur ).mul( 0.7 ).toVar();
	roomGlow.mulAssign( sub( 1.0, cur ) );

	return mat3( diffuse, roomGlow, vec3( 0.0 ) );

}, { vGp: 'vec3', vGv: 'vec3', vGn: 'vec3', uDusk: 'float', uLate: 'float', return: 'mat3' } );

