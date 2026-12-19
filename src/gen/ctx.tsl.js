// Made from glsl/ctx.glsl by tools/gen.sh (three.js transpiler r187). Change the GLSL, not this file.

import { Fn, dot, vec3, smoothstep, sub, mul, add, mix, step, fract, floor, max, mat3 } from 'three/tsl';
import { sH3, sN3 } from '../kit.js';



// The neighbours' walls: brick coursing (or plain render on the pale ones), a window in every bay, felt on flat
// roofs. wallC is the colour the box was given; tW runs along the wall; bk is the brickwork texture there (red =
// tone of each brick, green = mortar, blue = weather stains). Gives three columns: the colour, the light of lit
// windows, and (how much window, how much brick, 0).

export const ctxWall = /*@__PURE__*/ Fn( ( [ wallC, tW, vWp, vUp, bk, uDusk, uLate ] ) => {

	const along = dot( vWp, tW ).toVar();
	const lumC = dot( wallC, vec3( 0.2126, 0.7152, 0.0722 ) ).toVar();
	const brickness = sub( 1.0, smoothstep( 0.28, 0.34, lumC ) ).mul( smoothstep( 0.03, 0.07, wallC.r.sub( wallC.b ) ) ).mul( sub( 1.0, vUp ) ).toVar();
	const brickC = mix( wallC.mul( add( 0.6, mul( 0.8, bk.r ) ) ), mix( wallC, vec3( 0.5, 0.47, 0.42 ), 0.7 ), bk.g ).toVar();
	const plainC = wallC.mul( add( 0.93, mul( 0.14, bk.r ) ) ).mul( sub( 1.0, mul( 0.1, bk.b ) ) ).toVar();
	const col = mix( plainC, brickC, brickness ).mul( add( 0.9, mul( 0.16, sN3( vWp.mul( 0.3 ) ) ) ) ).toVar();

	// rain streaks below the roof line and soot near the ground

	col.mulAssign( sub( 1.0, mul( 0.16, bk.b ).mul( sN3( vec3( along.mul( 1.7 ), vWp.y.mul( 0.12 ), 3.0 ) ) ).mul( sub( 1.0, vUp ) ) ) );

	// windows: two to a bay in brick houses, one wide one in the pale blocks

	const bays = mix( 1.0, 2.0, step( 0.5, brickness ) ).toVar();

	// blue-grey walls are curtain walling: glass from floor to ceiling with a thin spandrel at each floor

	const curtain = smoothstep( 0.015, 0.04, wallC.b.sub( wallC.r ) ).toVar();
	const fy = fract( vWp.y.div( 3.1 ) ).toVar();
	const fu = fract( along.div( 3.4 ).mul( bays ) ).toVar();
	const winHalf = mix( mix( 0.37, 0.27, step( 0.5, brickness ) ), 0.485, curtain ).toVar();
	const win = smoothstep( mix( 0.3, 0.1, curtain ), mix( 0.34, 0.13, curtain ), fy ).mul( sub( 1.0, smoothstep( mix( 0.74, 0.93, curtain ), mix( 0.78, 0.96, curtain ), fy ) ) ).mul( smoothstep( sub( 0.5, winHalf ), sub( 0.5, winHalf ).add( 0.035 ), fu ) ).mul( sub( 1.0, smoothstep( add( 0.5, winHalf ).sub( 0.035 ), add( 0.5, winHalf ), fu ) ) ).mul( sub( 1.0, vUp ) ).mul( step( 0.4, vWp.y ) ).toVar();
	const wid = vec3( floor( vWp.y.div( 3.1 ) ), floor( along.div( 3.4 ).mul( bays ) ), dot( tW, vec3( 1.0, 0.0, 2.0 ) ) ).toVar();
	const wr = sH3( wid ).toVar();
	const wr2 = sH3( wid.add( 5.3 ) ).toVar();
	const glassC = mix( vec3( 0.07, 0.09, 0.11 ), vec3( 0.2, 0.24, 0.27 ), wr2 ).toVar();
	glassC.assign( mix( glassC, vec3( 0.5, 0.5, 0.48 ), step( mix( 0.8, 0.93, curtain ), wr ) ) );

	// a blind down

	glassC.assign( mix( glassC, glassC.mul( vec3( 0.8, 1.0, 1.25 ) ).add( vec3( 0.01, 0.025, 0.04 ) ), curtain ) );
	glassC.mulAssign( mix( 0.55, 1.0, smoothstep( 0.6, 0.74, fy ).oneMinus() ) );

	// shade under the lintel

	col.assign( mix( col, glassC, win.mul( 0.9 ) ) );

	// after dark some of the windows are lit, warm in the houses and whiter in the offices; fewer late at night

	const litW = step( sub( 1.0, mix( mix( 0.5, 0.34, curtain ), 0.1, uLate ) ), sH3( wid.add( 9.1 ) ) ).mul( win ).mul( uDusk ).mul( sub( 1.0, mul( 0.8, step( mix( 0.8, 0.93, curtain ), wr ) ).mul( 0.5 ) ) ).toVar();
	const ctxGlow = mix( vec3( 1.0, 0.7, 0.4 ), vec3( 0.9, 0.86, 0.74 ), max( curtain, step( 0.7, wr2 ) ) ).mul( litW ).mul( add( 0.55, mul( 0.6, wr2 ) ) ).mul( smoothstep( 0.1, 0.5, fy ) ).toVar();

	// a pale sill and lintel in the brick ones

	const sill = smoothstep( 0.26, 0.275, fy ).mul( sub( 1.0, smoothstep( 0.3, 0.315, fy ) ) ).mul( smoothstep( sub( 0.5, winHalf ).sub( 0.03 ), sub( 0.5, winHalf ), fu ) ).mul( sub( 1.0, smoothstep( add( 0.5, winHalf ), add( 0.5, winHalf ).add( 0.03 ), fu ) ) ).toVar();
	col.assign( mix( col, vec3( 0.62, 0.6, 0.55 ), sill.mul( brickness ).mul( step( 0.4, vWp.y ) ).mul( 0.8 ) ) );

	// flat roofs are grey felt, whatever the walls are

	col.assign( mix( col, vec3( 0.25, 0.26, 0.27 ).mul( add( 0.85, mul( 0.3, sN3( vWp.mul( 0.5 ) ) ) ) ).mul( add( 0.9, mul( 0.2, bk.r ) ) ), vUp.mul( step( 6.0, vWp.y ) ) ) );

	return mat3( col, ctxGlow, vec3( win, brickness, 0.0 ) );

}, { wallC: 'vec3', tW: 'vec3', vWp: 'vec3', vUp: 'float', bk: 'vec4', uDusk: 'float', uLate: 'float', return: 'mat3' } );

