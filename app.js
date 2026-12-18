(()=>{var Id=0,Rh=1,Nd=2;var Rs=1,Ud=2,Tr=3,as=0,Qt=1,un=2,Tn=0,Ar=1,zo=2,Ch=3,Ph=4,_i=5;var On=100,Fd=101,Od=102,zd=103,Bd=104,Cs=200,ui=201,kd=202,Hd=203,Ps=204,Gi=205,Bo=206,Gd=207,ko=208,Vd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Xa=0,qa=1,Ya=2,ur=3,Za=4,ja=5,Ka=6,Ja=7,Al=0,jd=1,Kd=2,bi=0,Lh=1,Dh=2,Ih=3,Ho=4,Ls=5,Nh=6,Ds=7;var Uh=300,Is=301,Rr=302,Rl=303,Cl=304,Cn=1e3,Sn=1001,Qa=1002,Nt=1003,Jd=1004;var Go=1005;var Ut=1006,Pl=1007;var Xn=1008;var dn=1009,Fh=1010,Oh=1011,Cr=1012,Ll=1013,Dn=1014,ni=1015,kt=1016,Dl=1017,Il=1018,Vi=1020,zh=35902,Bh=35899,kh=1021,Hh=1022,fn=1023,Gn=1026,di=1027,Pr=1028,Nl=1029,ls=1030,Ul=1031;var Fl=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,Ol=35840,zl=35841,Bl=35842,kl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37488,Xl=37489,Yo=37490,ql=37491,Yl=37808,Zl=37809,jl=37810,Kl=37811,Jl=37812,Ql=37813,$l=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,Zo=36285,dc=36286;var no=2300,$a=2301,Va=2302,gh=2303,xh=2400,vh=2401,yh=2402;var Qd=3200;var Lr=0,$d=1,qn="",en="srgb",zi="srgb-linear",io="linear",It="srgb";var Wa=7680;var ef=519,tf=512,nf=513,sf=514,Gh=515,rf=516,of=517,Vh=518,Wh=519,af=35044;var Xh="300 es",$n=2e3,dr=2001;function rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=so("canvas");return i.style.display="block",i}var Zu={},fr=null;function qh(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=cf(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=cf(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ms(...i){let e=i.join(" ");e in Zu||(Zu[e]=!0,st(...i))}function hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uf={[Xa]:Xa,[Ya]:Ka,[Za]:Za,[ur]:ja,[qa]:qa,[Ka]:Ya,[Ja]:Ja,[ja]:ur},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,lr=Math.PI/180,pr=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Yh(i,e){return(i%e+e)%e}function ap(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lp(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function cp(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function hp(i,e=1){return e-Math.abs(Yh(i,e*2)-e)}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pp(i,e){return i+Math.random()*(e-i)}function mp(i){return i*(.5-Math.random())}function gp(i){i!==void 0&&(ju=i);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xp(i){return i*lr}function vp(i){return i*pr}function yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _p(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ff(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jo={DEG2RAD:lr,RAD2DEG:pr,generateUUID:Ns,clamp:gt,euclideanModulo:Yh,mapLinear:ap,inverseLerp:lp,lerp:$r,damp:cp,pingpong:hp,smoothstep:up,smootherstep:dp,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:xp,radToDeg:vp,isPowerOfTwo:yp,ceilPowerOfTwo:_p,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:bp,normalize:ff,denormalize:df},tu=class tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tu.prototype.isVector2=!0;var me=tu,wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nu=class nu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;var O=nu,Xc=new O,Ku=new wn,iu=class iu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],b=s[7],S=s[2],w=s[5],x=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*y+l*w,r[6]=o*g+a*b+l*x,r[1]=c*v+h*_+u*S,r[4]=c*m+h*y+u*w,r[7]=c*g+h*b+u*x,r[2]=d*v+f*_+p*S,r[5]=d*m+f*y+p*w,r[8]=d*g+f*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;var lt=iu,qc=new lt,Ju=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:io,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Mt=Mp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=so("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sp=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var wp=0,Zc=new O,hn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Ut,o=Xn,a=fn,l=dn,c=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ns(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Uh;hn.DEFAULT_ANISOTROPY=1;var su=class su{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,S=(g+1)/2,w=(h+d)/4,x=(u+v)/4,E=(p+m)/4;return y>b&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=x/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;var Rt=su,tl=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ss=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},oo=class extends At{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ss(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Tl=class Tl{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,Tp)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Qi.crossVectors(n,Bn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Qi.crossVectors(n,Bn)),Qi.normalize(),ma.crossVectors(Bn,Qi),s[0]=Qi.x,s[4]=ma.x,s[8]=Bn.x,s[1]=Qi.y,s[5]=ma.y,s[9]=Bn.y,s[2]=Qi.z,s[6]=ma.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],b=n[11],S=n[15],w=s[0],x=s[4],E=s[8],P=s[12],C=s[1],A=s[5],D=s[9],U=s[13],L=s[2],z=s[6],B=s[10],k=s[14],$=s[3],V=s[7],J=s[11],Q=s[15];return r[0]=o*w+a*C+l*L+c*$,r[4]=o*x+a*A+l*z+c*V,r[8]=o*E+a*D+l*B+c*J,r[12]=o*P+a*U+l*k+c*Q,r[1]=h*w+u*C+d*L+f*$,r[5]=h*x+u*A+d*z+f*V,r[9]=h*E+u*D+d*B+f*J,r[13]=h*P+u*U+d*k+f*Q,r[2]=p*w+v*C+m*L+g*$,r[6]=p*x+v*A+m*z+g*V,r[10]=p*E+v*D+m*B+g*J,r[14]=p*P+v*U+m*k+g*Q,r[3]=_*w+y*C+b*L+S*$,r[7]=_*x+y*A+b*z+S*V,r[11]=_*E+y*D+b*B+S*J,r[15]=_*P+y*U+b*k+S*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*f-c*d,y=a*f-c*u,b=a*d-l*u,S=o*f-c*h,w=o*d-l*h,x=o*u-a*h;return t*(v*_-m*y+g*b)-n*(p*_-m*S+g*w)+s*(p*y-v*S+g*x)-r*(p*b-v*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,y=t*l-s*o,b=t*c-r*o,S=n*l-s*a,w=n*c-r*a,x=s*c-r*l,E=h*v-u*p,P=h*m-d*p,C=h*g-f*p,A=u*m-d*v,D=u*g-f*v,U=d*g-f*m,L=_*U-y*D+b*A+S*C-w*P+x*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*U-l*D+c*A)*z,e[1]=(s*D-n*U-r*A)*z,e[2]=(v*x-m*w+g*S)*z,e[3]=(d*w-u*x-f*S)*z,e[4]=(l*C-o*U-c*P)*z,e[5]=(t*U-s*C+r*P)*z,e[6]=(m*b-p*x-g*y)*z,e[7]=(h*x-d*b+f*y)*z,e[8]=(o*D-a*C+c*E)*z,e[9]=(n*C-t*D-r*E)*z,e[10]=(p*w-v*b+g*_)*z,e[11]=(u*b-h*w-f*_)*z,e[12]=(a*P-o*A-l*E)*z,e[13]=(t*A-n*P+s*E)*z,e[14]=(v*y-p*S-m*_)*z,e[15]=(h*S-u*y+d*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,_=l*c,y=l*h,b=l*u,S=n.x,w=n.y,x=n.z;return s[0]=(1-(v+g))*S,s[1]=(f+b)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(d+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+y)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,h=1/a,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===$n)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===dr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===$n)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===dr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tl.prototype.isMatrix4=!0;var Ve=Tl,js=new O,si=new Ve,Ep=new O(0,0,0),Tp=new O(1,1,1),Qi=new O,ma=new O,Bn=new O,$u=new Ve,ed=new wn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,td=new O,Ks=new wn,Li=new Ve,ga=new O,Xr=new O,Rp=new O,Cp=new wn,nd=new O(1,0,0),id=new O(0,1,0),sd=new O(0,0,1),rd={type:"added"},Pp={type:"removed"},Js={type:"childadded",child:null},jc={type:"childremoved",child:null},nn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ei,n=new wn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new lt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(sd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Xr,ga,this.up):Li.lookAt(ga,Xr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Li),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Js.child=e,this.dispatchEvent(Js),Js.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new O(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Yh(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Mt.workingToColorSpace(Mn.copy(this),e),Math.round(gt(Mn.r*255,0,255))*65536+Math.round(gt(Mn.g*255,0,255))*256+Math.round(gt(Mn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=en){Mt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(xa);let n=$r($i.h,xa.h,t),s=$r($i.s,xa.s,t),r=$r($i.l,xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Oe;Oe.NAMES=pf;var ao=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},li=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new O,Di=new O,Jc=new O,Ii=new O,Qs=new O,$s=new O,od=new O,Qc=new O,$c=new O,eh=new O,th=new Rt,nh=new Rt,ih=new Rt,Fi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Di.subVectors(n,t),Jc.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Di),l=ri.dot(Jc),c=Di.dot(Di),h=Di.dot(Jc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Di.subVectors(e,t),ri.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),$s.subVectors(r,n),Qc.subVectors(e,n);let l=Qs.dot(Qc),c=$s.dot(Qc);if(l<=0&&c<=0)return t.copy(n);$c.subVectors(e,s);let h=Qs.dot($c),u=$s.dot($c);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Qs,o);eh.subVectors(e,r);let f=Qs.dot(eh),p=$s.dot(eh);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector($s,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return od.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(od,a);let g=1/(m+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Qs,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),ya.subVectors(this.max,qr),er.subVectors(e.a,qr),tr.subVectors(e.b,qr),nr.subVectors(e.c,qr),es.subVectors(tr,er),ts.subVectors(nr,tr),vs.subVectors(er,nr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-vs.z,vs.y,es.z,0,-es.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-es.y,es.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return!sh(t,er,tr,nr,ya)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,er,tr,nr,ya))?!1:(_a.crossVectors(es,ts),t=[_a.x,_a.y,_a.z],sh(t,er,tr,nr,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new O,new O,new O,new O,new O,new O,new O,new O],oi=new O,va=new yi,er=new O,tr=new O,nr=new O,es=new O,ts=new O,vs=new O,qr=new O,ya=new O,_a=new O,ys=new O;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new O,ba=new me,Dp=0,ai=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ff(e,this.array)}};var lo=class extends ai{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends ai{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends ai{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=new yi,Yr=new O,rh=new O,Bi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ip.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(rh)),this.expandByPoint(Yr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Np=0,Qn=new Ve,oh=new nn,ir=new O,kn=new yi,Zr=new yi,cn=new O,Vt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(kn.min,Zr.min),kn.expandByPoint(cn),cn.addVectors(kn.max,Zr.max),kn.expandByPoint(cn)):(kn.expandByPoint(Zr.min),kn.expandByPoint(Zr.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),cn.add(ir)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,l[P]=new O;let h=new O,u=new O,d=new O,f=new me,p=new me,v=new me,m=new O,g=new O;function _(P,C,A){c[P]=c[C]=c[A]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(D),a[P].add(m),a[C].add(m),a[A].add(m),l[P].add(g),l[C].add(g),l[A].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){let A=y[P],D=A.start,U=A.count;for(let L=D,z=D+U;L<z;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new O,S=new O,w=new O,x=new O;function E(P){w.fromBufferAttribute(s,P),x.copy(w);let C=a[P];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),S.crossVectors(x,C);let D=S.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,D)}for(let P=0,C=n.count;P<C;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ai(d,h,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new O,Up=new O,Fp=new lt,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Op=0,ci=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ar,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ps,this.blendDst=Gi,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new O,lh=new O,Ma=new O,Sa=new O,vr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(Ma,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),x,E,P,C,A,D,U,L,z,B,k,$;if(b>=S&&b>=w?(P=l,D=u,z=p,$=g,l>=0?(x=c,E=h,C=d,A=f,U=v,L=m,B=_,k=y):(x=h,E=c,C=f,A=d,U=m,L=v,B=y,k=_)):S>=w?(P=c,D=d,z=v,$=_,c>=0?(x=h,E=l,C=f,A=u,U=m,L=p,B=y,k=g):(x=l,E=h,C=u,A=f,U=p,L=m,B=g,k=y)):(P=h,D=f,z=m,$=y,h>=0?(x=l,E=c,C=u,A=d,U=p,L=v,B=g,k=_):(x=c,E=l,C=d,A=u,U=v,L=p,B=_,k=g)),P===0)return null;let V=x/P,J=E/P,Q=1/P,le=C-V*D,Ie=A-J*D,ne=U-V*z,ge=L-J*z,Te=B-V*$,Y=k-J*$,W=Te*ge-Y*ne,de=le*Y-Ie*Te,fe=ne*Ie-ge*le;if(s){if(W<0||de<0||fe<0)return null}else if((W<0||de<0||fe<0)&&(W>0||de>0||fe>0))return null;let xe=W+de+fe;if(xe===0)return null;let We=Q*(W*D+de*z+fe*$);return(xe>0?We<0:We>0)?null:this.at(We/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new Ve,_s=new vr,wa=new Bi,ld=new O,Ea=new O,Ta=new O,Aa=new O,ch=new O,Ra=new O,cd=new O,Ca=new O,ft=class extends nn{constructor(e=new Vt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ch.fromBufferAttribute(u,e),o?Ra.addScaledVector(ch,h):Ra.addScaledVector(ch.sub(t),h))}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(wa.containsPoint(_s.origin)===!1&&(_s.intersectSphere(wa,ld)===null||_s.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(ad.copy(r).invert(),_s.copy(e.ray).applyMatrix4(ad),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,S=y;b<S;b+=3){let w=a.getX(b),x=a.getX(b+1),E=a.getX(b+2);s=Pa(this,g,e,n,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=Pa(this,o,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,S=y;b<S;b+=3){let w=b,x=b+1,E=b+2;s=Pa(this,g,e,n,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,y=m+1,b=m+2;s=Pa(this,o,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zp(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===as,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ca);return c<t.near||c>t.far?null:{distance:c,point:Ca.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ea),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Aa);let h=zp(i,e,t,n,Ea,Ta,Aa,cd);if(h){let u=new O;Fi.getBarycoord(cd,Ea,Ta,Aa,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,u,new me)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new me)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Fi.getNormal(Ea,Ta,Aa,d.normal),h.face=d,h.barycoord=u}return h}var En=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Nt,h=Nt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends ai{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Ve,hd=new Ve,La=[],ud=new yi,Bp=new Ve,jr=new ft,Kr=new Bi,ws=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),ud.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Kr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),hd.multiplyMatrices(n,sr),jr.matrixWorld=hd,jr.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(s*this.count),s,this.count,Pr,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new Bi,kp=new me(.5,.5),Da=new O,is=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,g-p,S-_).normalize(),s[1].setComponents(c+o,f+h,g+p,S+_).normalize(),s[2].setComponents(c+a,f+u,g+v,S+y).normalize(),s[3].setComponents(c-a,f-u,g-v,S-y).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,g-m,S-b).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-b).normalize(),t===$n)s[5].setComponents(c+l,f+d,g+m,S+b).normalize();else if(t===dr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=kp.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new Ve,nl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yr=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new O,sl=new O,fd=new Ve,Jr=new vr,Ia=new Bi,hh=new O,pd=new O,rl=class extends nn{constructor(e=new Vt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)il.fromBufferAttribute(t,s-1),sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=il.distanceTo(sl);e.setAttribute("lineDistance",new rt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;fd.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=h.getX(v),_=h.getX(v+1),y=Na(this,e,Jr,l,g,_,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(f),g=Na(this,e,Jr,l,v,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){let g=Na(this,e,Jr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Na(this,e,Jr,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(il.fromBufferAttribute(a,s),sl.fromBufferAttribute(a,r),t.distanceSqToSegment(il,sl,hh,pd)>n)return;hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hh);if(!(c<e.near||c>e.far))return{distance:c,point:pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var md=new O,gd=new O,uo=class extends rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)md.fromBufferAttribute(t,s),gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+md.distanceTo(gd);e.setAttribute("lineDistance",new rt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends hn{constructor(e=[],t=Is,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},po=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends hn{constructor(e,t,n=Dn,s,r,o,a=Nt,l=Nt,c,h=Gn,u=1){if(h!==Gn&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends Pn{constructor(e,t=Dn,n=Is,s,r,o=Nt,a=Nt,l,c=Gn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function p(v,m,g,_,y,b,S,w,x,E,P){let C=b/x,A=S/E,D=b/2,U=S/2,L=w/2,z=x+1,B=E+1,k=0,$=0,V=new O;for(let J=0;J<B;J++){let Q=J*A-U;for(let le=0;le<z;le++){let Ie=le*C-D;V[v]=Ie*_,V[m]=Q*y,V[g]=L,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(le/x),u.push(1-J/E),k+=1}}for(let J=0;J<E;J++)for(let Q=0;Q<x;Q++){let le=d+Q+z*J,Ie=d+Q+z*(J+1),ne=d+(Q+1)+z*(J+1),ge=d+(Q+1)+z*J;l.push(le,Ie,ge),l.push(Ie,ne,ge),$+=6}a.addGroup(f,$,P),f+=$,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xo=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hi=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function _(){let b=new O,S=new O,w=0,x=(t-e)/n;for(let E=0;E<=r;E++){let P=[],C=E/r,A=C*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,L=U*l+a,z=Math.sin(L),B=Math.cos(L);S.x=A*z,S.y=-C*n+m,S.z=A*B,u.push(S.x,S.y,S.z),b.set(z,x,B).normalize(),d.push(b.x,b.y,b.z),f.push(U,1-C),P.push(p++)}v.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let C=v[P][E],A=v[P+1][E],D=v[P+1][E+1],U=v[P][E+1];(e>0||P!==0)&&(h.push(C,A,U),w+=3),(t>0||P!==r-1)&&(h.push(A,D,U),w+=3)}c.addGroup(g,w,0),g+=w}function y(b){let S=p,w=new me,x=new O,E=0,P=b===!0?e:t,C=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let A=p;for(let D=0;D<=s;D++){let L=D/s*l+a,z=Math.cos(L),B=Math.sin(L);x.x=P*B,x.y=m*C,x.z=P*z,u.push(x.x,x.y,x.z),d.push(0,C,0),w.x=z*.5+.5,w.y=B*.5*C+.5,f.push(w.x,w.y),p++}for(let D=0;D<s;D++){let U=S+D,L=A+D;b===!0?h.push(L,L+1,U):h.push(L+1,L,U),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ol=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new O,b=new O,S=new O;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],b),f(t[w+2],S),l(y,b,S,_)}function l(_,y,b,S){let w=S+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let P=_.clone().lerp(b,E/w),C=y.clone().lerp(b,E/w),A=w-E;for(let D=0;D<=A;D++)D===0&&E===w?x[E][D]=P:x[E][D]=P.clone().lerp(C,D/A)}for(let E=0;E<w;E++)for(let P=0;P<2*(w-E)-1;P++){let C=Math.floor(P/2);P%2===0?(d(x[E][C+1]),d(x[E+1][C]),d(x[E][C])):(d(x[E][C+1]),d(x[E+1][C+1]),d(x[E+1][C]))}}function c(_){let y=new O;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let _=new O;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let b=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(b,1-S)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],b=o[_+2],S=o[_+4],w=Math.max(y,b,S),x=Math.min(y,b,S);w>.9&&x<.1&&(y<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function p(){let _=new O,y=new O,b=new O,S=new O,w=new me,x=new me,E=new me;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),E.set(o[C+4],o[C+5]),S.copy(_).add(y).add(b).divideScalar(3);let A=m(S);v(w,C+0,_,A),v(x,C+2,y,A),v(E,C+4,b,A)}}function v(_,y,b,S){S<0&&_.x===1&&(o[y]=_.x-1),b.x===0&&b.z===0&&(o[y]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ua=new O,Fa=new O,uh=new O,Oa=new Fi,vo=class extends Vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(lr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Oa;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Oa.getNormal(uh),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,b=u[_],S=u[y],w=Oa[h[_]],x=Oa[h[y]],E=`${b}_${S}`,P=`${S}_${b}`,C=d.get(P);C?(uh.dot(C.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),d.set(P,null)):d.has(E)||d.set(E,{index0:c[_],index1:c[y],normal:uh.clone()})}}for(let p of d.values())if(p){let{index0:v,index1:m}=p;Ua.fromBufferAttribute(a,v),Fa.fromBufferAttribute(a,m),f.push(Ua.x,Ua.y,Ua.z),f.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new rt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new me:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Ve;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends _r{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xd=new O,vd=new O,dh=new Kh,fh=new Kh,ph=new Kh,br=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),c=vd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),dh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),fh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),ph.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ph.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dh.calc(l),fh.calc(l),ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hp(i,e){let t=1-i;return t*t*e}function Gp(i,e){return 2*(1-i)*i*e}function Vp(i,e){return i*i*e}function eo(i,e,t,n){return Hp(i,e)+Gp(i,t)+Vp(i,n)}function Wp(i,e){let t=1-i;return t*t*t*e}function Xp(i,e){let t=1-i;return 3*t*t*i*e}function qp(i,e){return 3*(1-i)*i*i*e}function Yp(i,e){return i*i*i*e}function to(i,e,t,n,s){return Wp(i,e)+Xp(i,t)+qp(i,n)+Yp(i,s)}var yo=class extends Vn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Vn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Vn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Vn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Vn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Vn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,l.x,c.x,h.x,u.x),yd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},_d=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:br,CubicBezierCurve:yo,CubicBezierCurve3:ll,EllipseCurve:_r,LineCurve:_o,LineCurve3:cl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:hl,SplineCurve:Mo}),ul=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _d[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _d[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},So=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new yo(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new _r(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class extends So{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new So().fromJSON(s))}return this}};function Zp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=mf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$p(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return wo(r,o,t,a,l,c,0),o}function mf(i,e,t,n,s){let r;if(s===hm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=bd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=bd(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(To(r),r=r.next),r}function Es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||qt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):jp(i)){e.push(l.i,i.i,c.i),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Jp(Es(i),e),wo(i,e,t,n,s,r,2)):o===2&&Qp(i,e,t,n,s,r):wo(Es(i),e,t,n,s,r,1);break}}}function jp(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Qr(s,a,r,l,o,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),m=Math.max(h,u,d),g=_h(f,p,e,t,n),_=_h(v,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=g&&b&&b.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Qr(a,h,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Qr(a,h,l,u,c,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Qr(a,h,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Qr(a,h,l,u,c,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sr(n,s)&&xf(n,t,t.next,s)&&Eo(n,s)&&Eo(s,n)&&(e.push(n.i,t.i,s.i),To(t),To(t.next),t=i=s),t=t.next}while(t!==i);return Es(t)}function Qp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&am(o,a)){let l=vf(o,a);o=Es(o,o.next),l=Es(l,l.next),wo(o,e,t,n,s,r,0),wo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $p(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(em);for(let r=0;r<s.length;r++)t=tm(s[r],t);return t}function em(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tm(i,e){let t=nm(i,e);if(!t)return e;let n=vf(t,i);return Es(n,n.next),Es(t,t.next)}function nm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&im(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function im(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function sm(i,e,t,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function om(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&gf(i,e,t,n,s,r,o,a)}function am(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lm(i,e)&&(Eo(i,e)&&Eo(e,i)&&cm(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Sr(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function xf(i,e,t,n){let s=Ba(qt(i,e,t)),r=Ba(qt(i,e,n)),o=Ba(qt(t,n,i)),a=Ba(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&za(i,t,e)||r===0&&za(i,n,e)||o===0&&za(t,i,n)||a===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ba(i){return i>0?1:i<0?-1:0}function lm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function cm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bd(i,e,t,n){let s=bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Mh=class{static triangulate(e,t,n=2){return Zp(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Md(e),Sd(n,e);let o=e.length;t.forEach(Md);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Sd(n,t[l]);let a=Mh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ao=class i extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ro=class i extends Vt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new O,d=new me,f=new O,p=new O,v=new O,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){let y=n+_*h*s,b=Math.sin(y),S=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*b,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),a.push(d.x,d.y);let x=l[3*w+0]*b,E=l[3*w+1],P=l[3*w+0]*S;c.push(x,E,P)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let b=y+_*e.length,S=b,w=b+e.length,x=b+e.length+1,E=b+1;r.push(S,w,E),r.push(x,E,w)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ki=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let y=0;y<c;y++){let b=y*u-r;p.push(b,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,b=_+c*(g+1),S=_+1+c*(g+1),w=_+1+c*g;f.push(y,b,w),f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Co=class i extends Vt{constructor(e=new Mr([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;hr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];hr.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=hr.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,b=_[1]+u,S=_[2]+u;n.push(y,b,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return um(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function um(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Po=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,b=o+y*a,S=e*Math.cos(b),w=Math.sqrt(e*e-S*S),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let P=E/t,C=s+P*r;u.x=-w*Math.cos(C),u.y=S,u.z=w*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],b=h[g][_],S=h[g+1][_],w=h[g+1][_+1];(g!==0||o>0)&&f.push(y,b,w),(g!==n-1||l<Math.PI)&&f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wd(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let s in n)e[s]=n[s]}return e}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var zn={clone:Us,merge:An},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lo=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Do=class extends ci{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Io=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-n;break;case yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,l=2*n-t;break;case yh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+y*o[l+S]+b*o[u+S];return r}},gl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*d+p*2,_=u[g],y=u[g+1],b=e*d+p*2,S=h[b],w=h[b+1],x=gm(n,t,_,S,s);r[p]=yf(x,v,y,w,m)}return r}};function yf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function mm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function gm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=yf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=mm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ka(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ka(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ka(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&op(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Td(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$a;var rs=class extends Wn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=no;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="color";var _l=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="number";var bl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Wn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=no;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new Sl,wl=class{constructor(e){this.manager=e!==void 0?e:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new Ve,Ad=new O,Rd=new O,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),Rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new O,Ga=new wn,xi=new O,Fo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Ga,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Ga,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new O,Cd=new me,Pd=new me,tn=class extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sh=class extends Uo{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ti=class extends Fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Uo{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var or=-90,ar=1,Er=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new tn(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new tn(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new tn(or,ar,e,t);a.layers=this.layers,this.add(a);let l=new tn(or,ar,e,t);l.layers=this.layers,this.add(l);let c=new tn(or,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",xm=new RegExp("["+Qh+"]","g"),$h="[^"+Qh+"]",vm="[^"+Qh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",$h),_m=/(WCOD+)?/.source.replace("WCOD",vm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Sm=new RegExp("^"+ym+_m+bm+Mm+"$"),wm=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Eh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y2=new Float32Array(1);var Ld=new Ve,Oo=class{constructor(e,t,n=0,s=1/0){this.ray=new vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,n=[]){return Th(e,this,n,t),n.sort(Dd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Th(e[s],this,n,t);return n.sort(Dd),n}};function Dd(i,e){return i.distance-e.distance}function Th(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Th(r[o],e,t,!0)}}var ru=class ru{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;var Ah=ru;function eu(i,e,t,n){let s=Em(n);switch(t){case kh:return i*e;case Pr:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case Hh:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Gl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Yo:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Em(i){switch(i){case dn:case Fh:return{byteLength:1,components:1};case Cr:case Oh:case kt:return{byteLength:2,components:1};case Dl:case Il:return{byteLength:2,components:4};case Dn:case Ll:case ni:return{byteLength:4,components:1};case zh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Am(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Og=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Im,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:zm,beginnormal_vertex:Bm,bsdfs:km,iridescence_fragment:Hm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:jm,color_vertex:Km,common:Jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:$m,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:_g,lights_toon_pars_fragment:bg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:Rg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ig,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Bg,morphinstance_vertex:kg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:Zg,normal_vertex:jg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:ex,opaque_fragment:tx,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ox,roughnessmap_fragment:ax,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:xx,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:_x,transmission_fragment:bx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:wx,uv_vertex:Ex,worldpos_vertex:Tx,background_vert:Ax,background_frag:Rx,backgroundCube_vert:Cx,backgroundCube_frag:Px,cube_vert:Lx,cube_frag:Dx,depth_vert:Ix,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:zx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:Zx,meshphong_vert:jx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:Qx,meshtoon_vert:$x,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:ov},ke={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Si={basic:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:An([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:An([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:An([ke.points,ke.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:An([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:An([ke.common,ke.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:An([ke.sprite,ke.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:An([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:An([ke.lights,ke.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Si.physical={uniforms:An([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var fc={r:0,b:0,g:0},av=new Ve,Vf=new lt;Vf.set(-1,0,0,0,1,0,0,0,1);function lv(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let b=_.backgroundBlurriness>0;y=e.get(y,b)}return y}function p(_){let y=!1,b=f(_);b===null?m(o,a):b&&b.isColor&&(m(b,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){let b=f(y);b&&b.isCubeTexture?(c===void 0&&(c=new ft(new xn(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Us(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=Mt.getTransfer(b.colorSpace)!==It,(h!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new ki(2,2),new Ft({name:"BackgroundMaterial",uniforms:Us(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(b.colorSpace)!==It,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(fc,Jh(i)),t.buffers.color.setClear(fc.r,fc.g,fc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:v,dispose:g}}function cv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,D,U,L,z){let B=!1,k=u(A,L,U,D);r!==k&&(r=k,c(r.object)),B=f(A,L,U,z),B&&p(A,L,U,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(A,D,U,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,D,U,L){let z=L.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let k=A.isInstancedMesh===!0?A.id:0,$=B[k];$===void 0&&($={},B[k]=$);let V=$[U.id];V===void 0&&(V={},$[U.id]=V);let J=V[z];return J===void 0&&(J=d(l()),V[z]=J),J}function d(A){let D=[],U=[],L=[];for(let z=0;z<t;z++)D[z]=0,U[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,D,U,L){let z=r.attributes,B=D.attributes,k=0,$=U.getAttributes();for(let V in $)if($[V].location>=0){let Q=z[V],le=B[V];if(le===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(le=A.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(A,D,U,L){let z={},B=D.attributes,k=0,$=U.getAttributes();for(let V in $)if($[V].location>=0){let Q=B[V];Q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),z[V]=le,k++}r.attributes=z,r.attributesNum=k,r.index=L}function v(){let A=r.newAttributes;for(let D=0,U=A.length;D<U;D++)A[D]=0}function m(A){g(A,0)}function g(A,D){let U=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;U[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),z[A]!==D&&(i.vertexAttribDivisor(A,D),z[A]=D)}function _(){let A=r.newAttributes,D=r.enabledAttributes;for(let U=0,L=D.length;U<L;U++)D[U]!==A[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(A,D,U,L,z,B,k){k===!0?i.vertexAttribIPointer(A,D,U,z,B):i.vertexAttribPointer(A,D,U,L,z,B)}function b(A,D,U,L){v();let z=L.attributes,B=U.getAttributes(),k=D.defaultAttributeValues;for(let $ in B){let V=B[$];if(V.location>=0){let J=z[$];if(J===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let Q=J.normalized,le=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;let ne=Ie.buffer,ge=Ie.type,Te=Ie.bytesPerElement,Y=ge===i.INT||ge===i.UNSIGNED_INT||J.gpuType===Ll;if(J.isInterleavedBufferAttribute){let W=J.data,de=W.isInterleavedBuffer===!0?W.stride:W.itemSize,fe=J.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)g(V.location+xe,W.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<V.locationSize;xe++)m(V.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe,le/V.locationSize,ge,Q,de*Te,(fe+le/V.locationSize*xe)*Te,Y)}else{if(J.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)g(V.location+W,J.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let W=0;W<V.locationSize;W++)m(V.location+W);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let W=0;W<V.locationSize;W++)y(V.location+W,le/V.locationSize,ge,Q,le*Te,le/V.locationSize*W*Te,Y)}}else if(k!==void 0){let Q=k[$];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(V.location,Q);break;case 3:i.vertexAttrib3fv(V.location,Q);break;case 4:i.vertexAttrib4fv(V.location,Q);break;default:i.vertexAttrib1fv(V.location,Q)}}}}_()}function S(){P();for(let A in n){let D=n[A];for(let U in D){let L=D[U];for(let z in L){let B=L[z];for(let k in B)h(B[k].object),delete B[k];delete L[z]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let D=n[A.id];for(let U in D){let L=D[U];for(let z in L){let B=L[z];for(let k in B)h(B[k].object),delete B[k];delete L[z]}}delete n[A.id]}function x(A){for(let D in n){let U=n[D];for(let L in U){let z=U[L];if(z[A.id]===void 0)continue;let B=z[A.id];for(let k in B)h(B[k].object),delete B[k];delete z[A.id]}}}function E(A){for(let D in n){let U=n[D],L=A.isInstancedMesh===!0?A.id:0,z=U[L];if(z!==void 0){for(let B in z){let k=z[B];for(let $ in k)h(k[$].object),delete k[$];delete z[B]}delete U[L],Object.keys(U).length===0&&delete n[D]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function hv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function uv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==dn&&x!==ni&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:w}}function dv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,b=g.clippingState||null;l.value=b,b=h(p,d,y,f);for(let S=0;S!==y;++S)b[S]=t[S];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Qo=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xn(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Tn});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Ut),new Er(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bf=256,fv=3,pv=20,Wf=256,Xf=16,mv=3,gv=new O,xv=new Oe,cs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new ft(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(xv));let m=new Er(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bf,Zh(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===Rr?this._setSize(e.image.length===0?bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mf(e,!1,!1),n=Math.log2(e)-fv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vv(),this._integrationMaterial=yv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Mf(i,e,t){return new Qo(i,{minFilter:Xn,generateMipmaps:e,type:kt,colorSpace:zi,depthBuffer:t})}function $o(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Qt,blending:Tn,depthTest:!1,depthWrite:!1})}function vv(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yv(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _v(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sf(){return $o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wf(){return $o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rl||f===Cl)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Qo(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Rl||f===Cl,v=f===Is||f===Rr;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new cs(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new cs(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Rl?d.mapping=Is:f===Cl&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?co:lo,b=new y(Math.ceil(_/3)*6,1),S=b.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,P=0;E<_;E+=3){let C=x[E+0],A=x[E+1],D=x[E+2];S[P++]=C,S[P++]=A,S[P++]=A,S[P++]=D,S[P++]=D,S[P++]=C}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let P=x+0,C=x+1,A=x+2;S[E++]=P,S[E++]=C,S[E++]=C,S[E++]=A,S[E++]=A,S[E++]=P}}b.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,b)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function wv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*S*4*u),x=new ro(w,b,S,u);x.type=ni,x.needsUpdate=!0;let E=y*4;for(let C=0;C<u;C++){let A=m[C],D=g[C],U=_[C],L=b*S*4*C;for(let z=0;z<A.count;z++){let B=z*E;f===!0&&(s.fromBufferAttribute(A,z),w[L+B+0]=s.x,w[L+B+1]=s.y,w[L+B+2]=s.z,w[L+B+3]=0),p===!0&&(s.fromBufferAttribute(D,z),w[L+B+4]=s.x,w[L+B+5]=s.y,w[L+B+6]=s.z,w[L+B+7]=0),v===!0&&(s.fromBufferAttribute(U,z),w[L+B+8]=s.x,w[L+B+9]=s.y,w[L+B+10]=s.z,w[L+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new me(b,S)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Av(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Rv={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Ds]:"NEUTRAL_TONE_MAPPING",[Ls]:"CUSTOM_TONE_MAPPING"};function Cv(i,e,t,n,s,r){let o=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ft(h,u),f=new ti(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,y=[],b=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let x=0;x<y.length;x++){let E=y[x];E.setSize&&E.setSize(S,w)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let w=o.width,x=o.height;y.length>0&&a===null&&(a=new At(w,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new At(w,x,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Pn(w,x),r===!0&&(c.format=di,c.type=Vi)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<y.length;P++){let C=y[P];C.setSize&&C.setSize(w,x),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===bi&&y.length===0)return!1;if(_=w,w!==null){let x=w.width,E=w.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=bi,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=g,m=!0;let x=o,E=a;for(let P=0;P<y.length;P++){let C=y[P];C.enabled!==!1&&(C.render(S,E,x,w),C.needsSwap!==!1&&(x=E,E=E===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},Mt.getTransfer(p)===It&&(u.defines.SRGB_TRANSFER="");let P=Rv[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var qf=new hn,Yf=new Pn(1,1),Zf=new mo(1),jf=new ro,Kf=new Ss,Jf=new fo,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),rn(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),rn(t,n)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),rn(t,n)}}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function xc(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(Yf):r=qf,t.setTexture2D(e||r,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(Zf):r=Jf,t.setTextureCube(e||r,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jf,s)}function jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Iv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return zv;case 35668:case 35672:return Bv;case 35669:case 35673:return kv;case 5125:return Hv;case 36294:return Gv;case 36295:return Vv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function Jv(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Qv(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function e1(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t1(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n1(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i1(i,e){i.uniform1iv(this.addr,e)}function s1(i,e){i.uniform2iv(this.addr,e)}function r1(i,e){i.uniform3iv(this.addr,e)}function o1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function l1(i,e){i.uniform2uiv(this.addr,e)}function c1(i,e){i.uniform3uiv(this.addr,e)}function h1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xc(Yf):o=qf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d1(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kf,r[o])}function f1(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xc(Zf):o=Jf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function p1(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jf,r[o])}function m1(i){switch(i){case 5126:return Kv;case 35664:return Jv;case 35665:return Qv;case 35666:return $v;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return o1;case 5125:return a1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m1(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Pf(i,e){i.seq.push(e),i.map[e.id]=e}function g1(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),o=ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(t,c===void 0?new lu(a,i,e):new cu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hu(a),Pf(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);g1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x1=37297,v1=0;function y1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Df=new lt;function _1(i){Mt._getMatrix(Df,Mt.workingColorSpace,i);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function If(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y1(i.getShaderSource(e),a)}else return r}function b1(i,e){let t=_1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M1={[Lh]:"Linear",[Dh]:"Reinhard",[Ih]:"Cineon",[Ho]:"ACESFilmic",[Nh]:"AgX",[Ds]:"Neutral",[Ls]:"Custom"};function S1(i,e){let t=M1[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new O;function w1(){Mt.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function T1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Jo(i){return i!==""}function Nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(R1,C1)}function C1(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(P1,L1)}function L1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var D1={[Rs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function I1(i){return D1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N1={[Rr]:"ENVMAP_MODE_REFRACTION"};function U1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F1={[Al]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function O1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F1[i.combine]||"ENVMAP_BLENDING_NONE"}function z1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U1(t),u=O1(t),d=E1(t),f=T1(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Jo).join(`
`),m.length>0&&(m+=`
`)):(v=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),m=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ot.tonemapping_pars_fragment:"",t.toneMapping!==bi?S1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,b1("linearToOutputTexel",t.outputColorSpace),w1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=uu(o),o=Nf(o,t),o=Uf(o,t),a=uu(a),a=Nf(a,t),a=Uf(a,t),o=Ff(o),a=Ff(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,y=g+m+a,b=Lf(s,s.VERTEX_SHADER,_),S=Lf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,b),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",L=A.trim(),z=D.trim(),B=U.trim(),k=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,S);else{let V=If(s,b,"vertex"),J=If(s,S,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+J)}else L!==""?st("WebGLProgram: Program Info Log:",L):(z===""||B==="")&&($=!1);$&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(S),x=new Dr(s,p),E=A1(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,x1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=S,this}var B1=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=B1++,this.code=e,this.usedTimes=0}};function k1(i){return i===ls||i===Yo||i===Zo}function H1(i,e,t,n,s,r){let o=new gr,a=new du,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,P,C,A,D){let U=C.fog,L=A.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||z,B),$=d[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=J!==void 0?J.length:0,le=0;L.morphAttributes.position!==void 0&&(le=1),L.morphAttributes.normal!==void 0&&(le=2),L.morphAttributes.color!==void 0&&(le=3);let Ie,ne,ge,Te;if($){let Be=Si[$];Ie=Be.vertexShader,ne=Be.fragmentShader}else{Ie=x.vertexShader,ne=x.fragmentShader;let Be=a.getVertexShaderStage(x),St=a.getFragmentShaderStage(x);a.update(x,Be,St),ge=Be.id,Te=St.id}let Y=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),de=A.isInstancedMesh===!0,fe=A.isBatchedMesh===!0,xe=!!x.map,We=!!x.matcap,q=!!k,we=q&&k.isPMREMTexture===!0,Ze=!!x.aoMap,je=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,qe=!!x.normalMap,yt=!!x.displacementMap,bt=!!x.emissiveMap,tt=!!x.metalnessMap,on=!!x.roughnessMap,Kt=x.anisotropy>0,Z=x.clearcoat>0,an=x.diffuseRoughness>0,Pt=x.dispersion>0,Lt=x.retroreflectivity>0,De=x.iridescence>0,Dt=x.sheen>0,Ke=x.transmission>0,Je=Kt&&!!x.anisotropyMap,I=Z&&!!x.clearcoatMap,T=Z&&!!x.clearcoatNormalMap,ee=Z&&!!x.clearcoatRoughnessMap,be=an&&!!x.diffuseRoughnessMap,he=De&&!!x.iridescenceMap,Ae=De&&!!x.iridescenceThicknessMap,Le=Dt&&!!x.sheenColorMap,re=Dt&&!!x.sheenRoughnessMap,se=!!x.specularMap,Re=!!x.specularColorMap,H=!!x.specularIntensityMap,ce=Ke&&!!x.transmissionMap,oe=Ke&&!!x.thicknessMap,Ne=!!x.gradientMap,Ce=!!x.alphaMap,Ue=x.alphaTest>0,Qe=!!x.alphaHash,pt=!!x.extensions,ye=bi;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ye=i.toneMapping);let $e=we?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ut={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:ne,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:fe,batchingColor:fe&&A._colorsTexture!==null,instancing:de,instancingColor:de&&A.instanceColor!==null,instancingMorph:de&&A.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xe,matcap:We,envMap:q,envMapMode:q&&k.mapping,envMapPMREM:we,envMapMaxLod:we?$e.length-1:null,envMapSize:we?$e[0].width:null,aoMap:Ze,lightMap:je,bumpMap:ht,normalMap:qe,displacementMap:yt,emissiveMap:bt,normalMapObjectSpace:qe&&x.normalMapType===$d,normalMapTangentSpace:qe&&x.normalMapType===Lr,packedNormalMap:qe&&x.normalMapType===Lr&&k1(x.normalMap.format),metalnessMap:tt,roughnessMap:on,anisotropy:Kt,anisotropyMap:Je,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:an,diffuseRoughnessMap:be,dispersion:Pt,retroreflection:Lt,iridescence:De,iridescenceMap:he,iridescenceThicknessMap:Ae,sheen:Dt,sheenColorMap:Le,sheenRoughnessMap:re,specularMap:se,specularColorMap:Re,specularIntensityMap:H,transmission:Ke,transmissionMap:ce,thicknessMap:oe,gradientMap:Ne,opaque:x.transparent===!1&&x.blending===Ar&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ue,alphaHash:Qe,combine:x.combine,mapUv:xe&&f(x.map.channel),aoMapUv:Ze&&f(x.aoMap.channel),lightMapUv:je&&f(x.lightMap.channel),bumpMapUv:ht&&f(x.bumpMap.channel),normalMapUv:qe&&f(x.normalMap.channel),displacementMapUv:yt&&f(x.displacementMap.channel),emissiveMapUv:bt&&f(x.emissiveMap.channel),metalnessMapUv:tt&&f(x.metalnessMap.channel),roughnessMapUv:on&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(x.sheenRoughnessMap.channel),specularMapUv:se&&f(x.specularMap.channel),specularColorMapUv:Re&&f(x.specularColorMap.channel),specularIntensityMapUv:H&&f(x.specularIntensityMap.channel),transmissionMapUv:ce&&f(x.transmissionMap.channel),thicknessMapUv:oe&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(qe||Kt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(xe||Ce),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:xe&&x.map.isVideoTexture===!0&&Mt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:bt&&x.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let E=d[x.type],P;if(E){let C=Si[E];P=zn.clone(C.uniforms)}else P=x.uniforms;return P}function y(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new z1(i,E,x,s),c.push(P),h.set(E,P)),P}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function G1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let y=a(d,f,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,v,m,g){let _=a(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||V1),n.length>1&&n.sort(f||zf),s.length>1&&s.sort(f||zf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function W1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Y1=0;function Z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j1(i){let e=new X1,t=q1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ve,o=new Ve;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,y=0,b=0,S=0,w=0,x=0,E=0,P=0,C=0;c.sort(Z1);for(let D=0,U=c.length;D<U;D++){let L=c[D],z=L.color,B=L.intensity,k=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ls?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],B);C++}else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=$;let le=J.getViewportCount();for(let Ie=0;Ie<le;Ie++)n.sunShadowMatrix[v+Ie]=J.getMatrix(Ie),n.sunShadowCascade[v+Ie]=J._cascadeData[Ie];v+=le,p++}n.sun[f]=V,f++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=V,m++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(z).multiplyScalar(B),V.distance=k,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;let J=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,J.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=J.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=$,x++}_++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(z).multiplyScalar(B),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=V,y++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let J=L.shadow,Q=t.get(L);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=V,g++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(B),V.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[b]=V,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=C,n.version=Y1++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let b=c[_];if(b.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function kf(i){let e=new j1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kf(i),e.set(s,[a])):r>=o.length?(a=new kf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ey=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Hf=new Ve,Ko=new O,au=new O;function ty(i,e,t){let n=new is,s=new me,r=new me,o=new Rt,a=new fl,l=new pl,c={},h=t.maxTextureSize,u={[as]:Qt,[Qt]:as,[un]:un},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:J1,fragmentShader:Q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Vt;p.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(w,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ud&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Tn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let B=w[L],k=B.shadow;if(k===void 0){st("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Tr){if(B.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new At(s.x,s.y,{format:ls,type:kt,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new Pn(s.x,s.y,ni),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Gn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt}else B.isPointLight?(k.map=new Qo(s.x),k.map.depthTexture=new mo(s.x,Dn)):(k.map=new At(s.x,s.y),k.map.depthTexture=new Pn(s.x,s.y,Dn)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Gn,this.type===Rs?(k.map.depthTexture.compareFunction=V?Vh:Gh,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,E);let Q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let le=0;le<J;le++){let Ie=k.getCamera(le);if(B.isPointLight){let ne=k.camera,ge=k.matrix,Te=B.distance||ne.far;Te!==ne.far&&(ne.far=Te,ne.updateProjectionMatrix()),Ko.setFromMatrixPosition(B.matrixWorld),ne.position.copy(Ko),au.copy(ne.position),au.add($1[le]),ne.up.copy(ey[le]),ne.lookAt(au),ne.updateMatrixWorld(),ge.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Hf.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hf,ne.coordinateSystem,ne.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,le),i.clear();else{le===0&&(i.setRenderTarget(k.map),i.clear());let ne=k.getViewport(le);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),D.viewport(o)}n=k.getFrustum(le),b(x,E,Ie,B,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Tr&&_(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,A)};function _(w,x){let E=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(s.x,s.y,{format:ls,type:kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,E,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,E,f,v,null)}function y(w,x,E,P){let C=null,A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)C=A;else if(C=E.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=C.uuid,U=x.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let z=L[U];z===void 0&&(z=C.clone(),L[U]=z,x.addEventListener("dispose",S)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,P===Tr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=E}return C}function b(w,x,E,P,C,A){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Tr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let L=e.update(w),z=w.material;if(Array.isArray(z)){let B=L.groups;for(let k=0,$=B.length;k<$;k++){let V=B[k],J=z[V.materialIndex];if(J&&J.visible){let Q=y(w,J,P,A);w.onBeforeShadow(i,w,x,E,L,Q,V),i.renderBufferDirect(E,null,L,Q,w,V),w.onAfterShadow(i,w,x,E,L,Q,V)}}}else if(z.visible){let B=y(w,z,P,A);w.onBeforeShadow(i,w,x,E,L,B,null),i.renderBufferDirect(E,null,L,B,w,null),w.onAfterShadow(i,w,x,E,L,B,null)}}let U=w.children;for(let L=0,z=U.length;L<z;L++)b(U[L],x,E,P,C,A)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function ny(i,e){function t(){let H=!1,ce=new Rt,oe=null,Ne=new Rt(0,0,0,0);return{setMask:function(Ce){oe!==Ce&&!H&&(i.colorMask(Ce,Ce,Ce,Ce),oe=Ce)},setLocked:function(Ce){H=Ce},setClear:function(Ce,Ue,Qe,pt,ye){ye===!0&&(Ce*=pt,Ue*=pt,Qe*=pt),ce.set(Ce,Ue,Qe,pt),Ne.equals(ce)===!1&&(i.clearColor(Ce,Ue,Qe,pt),Ne.copy(ce))},reset:function(){H=!1,oe=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,ce=!1,oe=null,Ne=null,Ce=null;return{setReversed:function(Ue){if(ce!==Ue){let Qe=e.get("EXT_clip_control");Ue?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ce=Ue;let pt=Ce;Ce=null,this.setClear(pt)}},getReversed:function(){return ce},setTest:function(Ue){Ue?W(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Ue){oe!==Ue&&!H&&(i.depthMask(Ue),oe=Ue)},setFunc:function(Ue){if(ce&&(Ue=uf[Ue]),Ne!==Ue){switch(Ue){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ue}},setLocked:function(Ue){H=Ue},setClear:function(Ue){Ce!==Ue&&(Ce=Ue,ce&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){H=!1,oe=null,Ne=null,Ce=null,ce=!1}}}function s(){let H=!1,ce=null,oe=null,Ne=null,Ce=null,Ue=null,Qe=null,pt=null,ye=null;return{setTest:function($e){H||($e?W(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function($e){ce!==$e&&!H&&(i.stencilMask($e),ce=$e)},setFunc:function($e,ut,Be){(oe!==$e||Ne!==ut||Ce!==Be)&&(i.stencilFunc($e,ut,Be),oe=$e,Ne=ut,Ce=Be)},setOp:function($e,ut,Be){(Ue!==$e||Qe!==ut||pt!==Be)&&(i.stencilOp($e,ut,Be),Ue=$e,Qe=ut,pt=Be)},setLocked:function($e){H=$e},setClear:function($e){ye!==$e&&(i.clearStencil($e),ye=$e)},reset:function(){H=!1,ce=null,oe=null,Ne=null,Ce=null,Ue=null,Qe=null,pt=null,ye=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,b=null,S=null,w=null,x=null,E=new Oe(0,0,0),P=0,C=!1,A=null,D=null,U=null,L=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let J=null,Q={},le=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),ne=new Rt().fromArray(le),ge=new Rt().fromArray(Ie);function Te(H,ce,oe,Ne){let Ce=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(H,Ue),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<oe;Qe++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ce+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ue}let Y={};Y[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ur),ht(!1),qe(Rh),W(i.CULL_FACE),Ze(Tn);function W(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function de(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function fe(H,ce){return d[H]!==ce?(i.bindFramebuffer(H,ce),d[H]=ce,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function xe(H,ce){let oe=p,Ne=!1;if(H){oe=f.get(ce),oe===void 0&&(oe=[],f.set(ce,oe));let Ce=H.textures;if(oe.length!==Ce.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Qe=Ce.length;Ue<Qe;Ue++)oe[Ue]=i.COLOR_ATTACHMENT0+Ue;oe.length=Ce.length,Ne=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(oe)}function We(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let q={[On]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};q[zd]=i.MIN,q[Bd]=i.MAX;let we={[Cs]:i.ZERO,[ui]:i.ONE,[kd]:i.SRC_COLOR,[Ps]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[ko]:i.DST_COLOR,[Bo]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Gi]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(H,ce,oe,Ne,Ce,Ue,Qe,pt,ye,$e){if(H===Tn){m===!0&&(de(i.BLEND),m=!1);return}if(m===!1&&(W(i.BLEND),m=!0),H!==_i){if(H!==g||$e!==C){if((_!==On||S!==On)&&(i.blendEquation(i.FUNC_ADD),_=On,S=On),$e)switch(H){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",H);break}else switch(H){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",H);break}y=null,b=null,w=null,x=null,E.set(0,0,0),P=0,g=H,C=$e}return}Ce=Ce||ce,Ue=Ue||oe,Qe=Qe||Ne,(ce!==_||Ce!==S)&&(i.blendEquationSeparate(q[ce],q[Ce]),_=ce,S=Ce),(oe!==y||Ne!==b||Ue!==w||Qe!==x)&&(i.blendFuncSeparate(we[oe],we[Ne],we[Ue],we[Qe]),y=oe,b=Ne,w=Ue,x=Qe),(pt.equals(E)===!1||ye!==P)&&(i.blendColor(pt.r,pt.g,pt.b,ye),E.copy(pt),P=ye),g=H,C=!1}function je(H,ce){H.side===un?de(i.CULL_FACE):W(i.CULL_FACE);let oe=H.side===Qt;ce&&(oe=!oe),ht(oe),H.blending===Ar&&H.transparent===!1?Ze(Tn):Ze(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ne=H.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){A!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),A=H)}function qe(H){H!==Id?(W(i.CULL_FACE),H!==D&&(H===Rh?i.cullFace(i.BACK):H===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),D=H}function yt(H){H!==U&&(k&&i.lineWidth(H),U=H)}function bt(H,ce,oe){H?(W(i.POLYGON_OFFSET_FILL),(L!==ce||z!==oe)&&(L=ce,z=oe,o.getReversed()&&(ce=-ce,oe=-oe),i.polygonOffset(ce,oe))):de(i.POLYGON_OFFSET_FILL)}function tt(H){H?W(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function on(H){H===void 0&&(H=i.TEXTURE0+B-1),J!==H&&(i.activeTexture(H),J=H)}function Kt(H,ce,oe){oe===void 0&&(J===null?oe=i.TEXTURE0+B-1:oe=J);let Ne=Q[oe];Ne===void 0&&(Ne={type:void 0,texture:void 0},Q[oe]=Ne),(Ne.type!==H||Ne.texture!==ce)&&(J!==oe&&(i.activeTexture(oe),J=oe),i.bindTexture(H,ce||Y[H]),Ne.type=H,Ne.texture=ce)}function Z(){let H=Q[J];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function De(){try{i.texSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Je(){try{i.texStorage2D(...arguments)}catch(H){at("WebGLState:",H)}}function I(){try{i.texStorage3D(...arguments)}catch(H){at("WebGLState:",H)}}function T(){try{i.texImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function ee(){try{i.texImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function be(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function he(H,ce){u[H]!==ce&&(i.pixelStorei(H,ce),u[H]=ce)}function Ae(H){ne.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ne.copy(H))}function Le(H){ge.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ge.copy(H))}function re(H,ce){let oe=c.get(ce);oe===void 0&&(oe=new WeakMap,c.set(ce,oe));let Ne=oe.get(H);Ne===void 0&&(Ne=i.getUniformBlockIndex(ce,H.name),i.uniformBlockBinding(ce,Ne,Ne),oe.set(H,Ne))}function se(H,ce,oe){let Ce=c.get(ce).get(H);l[Ce]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,oe),l[Ce]=oe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,Q={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,b=null,S=null,w=null,x=null,E=new Oe(0,0,0),P=0,C=!1,A=null,D=null,U=null,L=null,z=null,ne.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:de,bindFramebuffer:fe,drawBuffers:xe,useProgram:We,setBlending:Ze,setMaterial:je,setFlipSided:ht,setCullFace:qe,setLineWidth:yt,setPolygonOffset:bt,setScissorTest:tt,activeTexture:on,bindTexture:Kt,unbindTexture:Z,compressedTexImage2D:an,compressedTexImage3D:Pt,texImage2D:T,texImage3D:ee,pixelStorei:he,getParameter:be,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Je,texStorage3D:I,texSubImage2D:Lt,texSubImage3D:De,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ke,scissor:Ae,viewport:Le,reset:Re}}function iy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):so("canvas")}function _(I,T,ee){let be=1,he=Je(I);if((he.width>ee||he.height>ee)&&(be=ee/Math.max(he.width,he.height)),be<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ae=Math.floor(be*he.width),Le=Math.floor(be*he.height);d===void 0&&(d=g(Ae,Le));let re=T?g(Ae,Le):d;return re.width=Ae,re.height=Le,re.getContext("2d").drawImage(I,0,0,Ae,Le),st("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+Le+")."),re}else return"data"in I&&st("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function y(I){return I.generateMipmaps}function b(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,T,ee,be,he,Ae=!1){if(I!==null){if(i[I]!==void 0)return i[I];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Le;be&&(Le=e.get("EXT_texture_norm16"),Le||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(ee===i.FLOAT&&(re=i.R32F),ee===i.HALF_FLOAT&&(re=i.R16F),ee===i.UNSIGNED_BYTE&&(re=i.R8),ee===i.UNSIGNED_SHORT&&Le&&(re=Le.R16_EXT),ee===i.SHORT&&Le&&(re=Le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.R8UI),ee===i.UNSIGNED_SHORT&&(re=i.R16UI),ee===i.UNSIGNED_INT&&(re=i.R32UI),ee===i.BYTE&&(re=i.R8I),ee===i.SHORT&&(re=i.R16I),ee===i.INT&&(re=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(re=i.RG32F),ee===i.HALF_FLOAT&&(re=i.RG16F),ee===i.UNSIGNED_BYTE&&(re=i.RG8),ee===i.UNSIGNED_SHORT&&Le&&(re=Le.RG16_EXT),ee===i.SHORT&&Le&&(re=Le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RG8UI),ee===i.UNSIGNED_SHORT&&(re=i.RG16UI),ee===i.UNSIGNED_INT&&(re=i.RG32UI),ee===i.BYTE&&(re=i.RG8I),ee===i.SHORT&&(re=i.RG16I),ee===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(re=i.RGB16UI),ee===i.UNSIGNED_INT&&(re=i.RGB32UI),ee===i.BYTE&&(re=i.RGB8I),ee===i.SHORT&&(re=i.RGB16I),ee===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),ee===i.UNSIGNED_INT&&(re=i.RGBA32UI),ee===i.BYTE&&(re=i.RGBA8I),ee===i.SHORT&&(re=i.RGBA16I),ee===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(ee===i.UNSIGNED_SHORT&&Le&&(re=Le.RGB16_EXT),ee===i.SHORT&&Le&&(re=Le.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let se=Ae?io:Mt.getTransfer(he);ee===i.FLOAT&&(re=i.RGBA32F),ee===i.HALF_FLOAT&&(re=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(re=se===It?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Le&&(re=Le.RGBA16_EXT),ee===i.SHORT&&Le&&(re=Le.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(I,T){let ee;return I?T===null||T===Dn||T===Vi?ee=i.DEPTH24_STENCIL8:T===ni?ee=i.DEPTH32F_STENCIL8:T===Cr&&(ee=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Dn||T===Vi?ee=i.DEPTH_COMPONENT24:T===ni?ee=i.DEPTH_COMPONENT32F:T===Cr&&(ee=i.DEPTH_COMPONENT16),ee}function E(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nt&&I.minFilter!==Ut?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),v.register(I,T,T)}function C(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function A(I){U(I.target)}function D(I){L(I.target)}function U(I){I.removeEventListener("dispose",A),C(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),C(I),$(I)}function z(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):U(T))}p.clear(),u.clear()}function B(I){let T=n.get(I);if(T.__webglInit===void 0)return;let ee=I.source,be=f.get(ee);if(be){let he=be[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&k(I),Object.keys(be).length===0&&f.delete(ee)}n.remove(I)}function k(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let ee=I.source,be=f.get(ee);delete be[T.__cacheKey],o.memory.textures--}function $(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ee=I.depthTexture;if(ee&&ee.renderTarget===I&&U(ee),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Ae=0;Ae<T.__webglFramebuffer[he].length;Ae++)i.deleteFramebuffer(T.__webglFramebuffer[he][Ae]);else i.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)i.deleteFramebuffer(T.__webglFramebuffer[he]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let be=I.textures;for(let he=0,Ae=be.length;he<Ae;he++){let Le=n.get(be[he]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(be[he])}n.remove(I)}let V=0;function J(){V=0}function Q(){return V}function le(I){V=I}function Ie(){let I=V;return I>=s.maxTextures&&st("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function ne(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ge(I,T){let ee=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){let be=I.image;if(be===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{je(ee,I,T);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function Te(I,T){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){je(ee,I,T);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){je(ee,I,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function W(I,T){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){ht(ee,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}let de={[Cn]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},fe={[Nt]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},xe={[tf]:i.NEVER,[Wh]:i.ALWAYS,[nf]:i.LESS,[Gh]:i.LEQUAL,[sf]:i.EQUAL,[Vh]:i.GEQUAL,[rf]:i.GREATER,[of]:i.NOTEQUAL};function We(I,T){if(T.type===ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ut||T.magFilter===Pl||T.magFilter===Go||T.magFilter===Xn||T.minFilter===Ut||T.minFilter===Pl||T.minFilter===Go||T.minFilter===Xn)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,de[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,de[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,de[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==Go&&T.minFilter!==Xn||T.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function q(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A),P(T));let be=T.source,he=f.get(be);he===void 0&&(he={},f.set(be,he));let Ae=ne(T);if(Ae!==I.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),he[Ae].usedTimes++;let Le=he[I.__cacheKey];Le!==void 0&&(he[I.__cacheKey].usedTimes--,Le.usedTimes===0&&k(T)),I.__cacheKey=Ae,I.__webglTexture=he[Ae].texture}return ee}function we(I,T,ee){return Math.floor(Math.floor(I/ee)/T)}function Ze(I,T,ee,be){let Ae=I.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ee,be,T.data);else{Ae.sort((H,ce)=>H.start-ce.start);let Le=0;for(let H=1;H<Ae.length;H++){let ce=Ae[Le],oe=Ae[H],Ne=ce.start+ce.count,Ce=we(oe.start,T.width,4),Ue=we(ce.start,T.width,4);oe.start<=Ne+1&&Ce===Ue&&we(oe.start+oe.count-1,T.width,4)===Ce?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++Le,Ae[Le]=oe)}Ae.length=Le+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let H=0,ce=Ae.length;H<ce;H++){let oe=Ae[H],Ne=Math.floor(oe.start/4),Ce=Math.ceil(oe.count/4),Ue=Ne%T.width,Qe=Math.floor(Ne/T.width),pt=Ce,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Qe,pt,ye,ee,be,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function je(I,T,ee){let be=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(be=i.TEXTURE_3D);let he=q(I,T),Ae=T.source;t.bindTexture(be,I.__webglTexture,i.TEXTURE0+ee);let Le=n.get(Ae);if(Ae.version!==Le.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ye=Mt.getPrimaries(Mt.workingColorSpace),$e=T.colorSpace===qn?null:Mt.getPrimaries(T.colorSpace),ut=T.colorSpace===qn||ye===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=_(T.image,!1,s.maxTextureSize);se=Ke(T,se);let Re=r.convert(T.format,T.colorSpace),H=r.convert(T.type),ce=w(T.internalFormat,Re,H,T.normalized,T.colorSpace,T.isVideoTexture);We(be,T);let oe,Ne=T.mipmaps,Ce=T.isVideoTexture!==!0,Ue=Le.__version===void 0||he===!0,Qe=Ae.dataReady,pt=E(T,se);if(T.isDepthTexture)ce=x(T.format===di,T.type),Ue&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,ce,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Re,H,null));else if(T.isDataTexture)if(Ne.length>0){Ce&&Ue&&t.texStorage2D(i.TEXTURE_2D,pt,ce,Ne[0].width,Ne[0].height);for(let ye=0,$e=Ne.length;ye<$e;ye++)oe=Ne[ye],Ce?Qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Re,H,oe.data):t.texImage2D(i.TEXTURE_2D,ye,ce,oe.width,oe.height,0,Re,H,oe.data);T.generateMipmaps=!1}else Ce?(Ue&&t.texStorage2D(i.TEXTURE_2D,pt,ce,se.width,se.height),Qe&&Ze(T,se,Re,H)):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Re,H,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ce,Ne[0].width,Ne[0].height,se.depth);for(let ye=0,$e=Ne.length;ye<$e;ye++)if(oe=Ne[ye],T.format!==fn)if(Re!==null)if(Ce){if(Qe)if(T.layerUpdates.size>0){let ut=eu(oe.width,oe.height,T.format,T.type);for(let Be of T.layerUpdates){let St=oe.data.subarray(Be*ut/oe.data.BYTES_PER_ELEMENT,(Be+1)*ut/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Be,oe.width,oe.height,1,Re,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,se.depth,Re,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,se.depth,0,oe.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,se.depth,Re,H,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ce,oe.width,oe.height,se.depth,0,Re,H,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&Ue&&t.texStorage2D(i.TEXTURE_2D,pt,ce,Ne[0].width,Ne[0].height);for(let ye=0,$e=Ne.length;ye<$e;ye++)oe=Ne[ye],T.format!==fn?Re!==null?Ce?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ce,oe.width,oe.height,0,oe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Re,H,oe.data):t.texImage2D(i.TEXTURE_2D,ye,ce,oe.width,oe.height,0,Re,H,oe.data)}else if(T.isDataArrayTexture)if(Ce){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,ce,se.width,se.height,se.depth),Qe)if(T.layerUpdates.size>0){let ye=eu(se.width,se.height,T.format,T.type);for(let $e of T.layerUpdates){let ut=se.data.subarray($e*ye/se.data.BYTES_PER_ELEMENT,($e+1)*ye/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,se.width,se.height,1,Re,H,ut)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Re,H,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,se.width,se.height,se.depth,0,Re,H,se.data);else if(T.isData3DTexture)Ce?(Ue&&t.texStorage3D(i.TEXTURE_3D,pt,ce,se.width,se.height,se.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Re,H,se.data)):t.texImage3D(i.TEXTURE_3D,0,ce,se.width,se.height,se.depth,0,Re,H,se.data);else if(T.isFramebufferTexture){if(Ue)if(Ce)t.texStorage2D(i.TEXTURE_2D,pt,ce,se.width,se.height);else{let ye=se.width,$e=se.height;for(let ut=0;ut<pt;ut++)t.texImage2D(i.TEXTURE_2D,ut,ce,ye,$e,0,Re,H,null),ye>>=1,$e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),se.parentNode!==ye){ye.appendChild(se),u.add(T),ye.onpaint=$e=>{let ut=$e.changedElements;for(let Be of u)ut.includes(Be.image)&&(Be.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let ut=i.RGBA,Be=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Be,St,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ce&&Ue){let ye=Je(Ne[0]);t.texStorage2D(i.TEXTURE_2D,pt,ce,ye.width,ye.height)}for(let ye=0,$e=Ne.length;ye<$e;ye++)oe=Ne[ye],Ce?Qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re,H,oe):t.texImage2D(i.TEXTURE_2D,ye,ce,Re,H,oe);T.generateMipmaps=!1}else if(Ce){if(Ue){let ye=Je(se);t.texStorage2D(i.TEXTURE_2D,pt,ce,ye.width,ye.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,H,se)}else t.texImage2D(i.TEXTURE_2D,0,ce,Re,H,se);y(T)&&T.mipmapsAutoUpdate===!0&&b(be),Le.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ht(I,T,ee){if(T.image.length!==6)return;let be=q(I,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ee);let Ae=n.get(he);if(he.version!==Ae.__version||be===!0){t.activeTexture(i.TEXTURE0+ee);let Le=Mt.getPrimaries(Mt.workingColorSpace),re=T.colorSpace===qn?null:Mt.getPrimaries(T.colorSpace),se=T.colorSpace===qn||Le===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,H=T.image[0]&&T.image[0].isDataTexture,ce=[];for(let Be=0;Be<6;Be++)!Re&&!H?ce[Be]=_(T.image[Be],!0,s.maxCubemapSize):ce[Be]=H?T.image[Be].image:T.image[Be],ce[Be]=Ke(T,ce[Be]);let oe=ce[0],Ne=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Ue=w(T.internalFormat,Ne,Ce,T.normalized,T.colorSpace),Qe=T.isVideoTexture!==!0,pt=Ae.__version===void 0||be===!0,ye=he.dataReady,$e=E(T,oe);We(i.TEXTURE_CUBE_MAP,T);let ut;if(T.isDepthTexture){if(Ue=x(T.format===di,T.type),pt)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,oe.width,oe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,oe.width,oe.height,0,Ne,Ce,null)}else if(Re){Qe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ue,oe.width,oe.height);for(let Be=0;Be<6;Be++){ut=ce[Be].mipmaps;for(let St=0;St<ut.length;St++){let Jt=ut[St];T.format!==fn?Ne!==null?Qe?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St,0,0,Jt.width,Jt.height,Ne,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St,Ue,Jt.width,Jt.height,0,Jt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St,0,0,Jt.width,Jt.height,Ne,Ce,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St,Ue,Jt.width,Jt.height,0,Ne,Ce,Jt.data)}}}else{if(ut=T.mipmaps,Qe&&pt){ut.length>0&&$e++;let Be=Je(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(H){Qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ce[Be].width,ce[Be].height,Ne,Ce,ce[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ce[Be].width,ce[Be].height,0,Ne,Ce,ce[Be].data);for(let St=0;St<ut.length;St++){let Jn=ut[St].image[Be].image;Qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St+1,0,0,Jn.width,Jn.height,Ne,Ce,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St+1,Ue,Jn.width,Jn.height,0,Ne,Ce,Jn.data)}}else{Qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ne,Ce,ce[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,Ne,Ce,ce[Be]);for(let St=0;St<ut.length;St++){let Jt=ut[St];Qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St+1,0,0,Ne,Ce,Jt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,St+1,Ue,Ne,Ce,Jt.image[Be])}}}y(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Ae.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function qe(I,T,ee,be,he,Ae){let Le=r.convert(ee.format,ee.colorSpace),re=r.convert(ee.type),se=w(ee.internalFormat,Le,re,ee.normalized,ee.colorSpace),Re=n.get(T),H=n.get(ee);if(H.__renderTarget=T,!Re.__hasExternalTextures){let ce=Math.max(1,T.width>>Ae),oe=Math.max(1,T.height>>Ae);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,se,ce,oe,T.depth,0,Le,re,null):t.texImage2D(he,Ae,se,ce,oe,0,Le,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),De(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,he,H.__webglTexture,0,Lt(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,he,H.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(I,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let be=T.depthTexture,he=be&&be.isDepthTexture?be.type:null,Ae=x(T.stencilBuffer,he),Le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;De(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),Ae,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),Ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,I)}else{let be=T.textures;for(let he=0;he<be.length;he++){let Ae=be[he],Le=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),se=w(Ae.internalFormat,Le,re,Ae.normalized,Ae.colorSpace);De(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(T),se,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(I,T,ee){let be=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(T.depthTexture);he.__renderTarget=T;let Ae=be?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Ae.width!==T.width||Ae.height!==T.height)&&(Ae.width=T.width,Ae.height=T.height,T.depthTexture.needsUpdate=!0),be?W(T.depthTexture,0):ge(T.depthTexture,0);let Le=he.__webglTexture,re=Lt(T),se=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Re=T.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gn)De(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,se,Le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Re,se,Le,0);else if(T.depthTexture.format===di)De(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,se,Le,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Re,se,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(I){let T=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let be=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),be){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,be.removeEventListener("dispose",he)};be.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=be}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let be=0;be<6;be++)bt(T.__webglFramebuffer[be],I,be);else I.texture.mipmaps.length>0?bt(T.__webglFramebuffer[0],I,0):bt(T.__webglFramebuffer,I,0);else if(ee){T.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[be]),T.__webglDepthbuffer[be]===void 0)T.__webglDepthbuffer[be]=i.createRenderbuffer(),yt(T.__webglDepthbuffer[be],I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),yt(T.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(I,T,ee){let be=n.get(I);T!==void 0&&qe(be.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&tt(I)}function Kt(I){let T=I.texture,ee=n.get(I),be=n.get(T);I.addEventListener("dispose",D),P(I);let he=I.textures,Ae=I.isWebGLCubeRenderTarget===!0,Le=he.length>1;if(Le||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=T.version,o.memory.textures++),Ae){ee.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){ee.__webglFramebuffer[re]=[];for(let se=0;se<T.mipmaps.length;se++)ee.__webglFramebuffer[re][se]=i.createFramebuffer()}else ee.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)ee.__webglFramebuffer[re]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let re=0,se=he.length;re<se;re++){let Re=n.get(he[re]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&De(I)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let se=he[re];ee.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[re]);let Re=r.convert(se.format,se.colorSpace),H=r.convert(se.type),ce=w(se.internalFormat,Re,H,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),oe=Lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ce,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,ee.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),We(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)qe(ee.__webglFramebuffer[re][se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else qe(ee.__webglFramebuffer[re],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let re=0,se=he.length;re<se;re++){let Re=he[re],H=n.get(Re),ce=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,H.__webglTexture),We(ce,Re),qe(ee.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+re,ce,0),y(Re)&&b(ce)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,be.__webglTexture),We(re,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)qe(ee.__webglFramebuffer[se],I,T,i.COLOR_ATTACHMENT0,re,se);else qe(ee.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,re,0);y(T)?b(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&tt(I)}function Z(I){let T=I.textures;for(let ee=0,be=T.length;ee<be;ee++){let he=T[ee];if(y(he)&&he.mipmapsAutoUpdate===!0){let Ae=S(I),Le=n.get(he).__webglTexture;t.bindTexture(Ae,Le),b(Ae),t.unbindTexture()}}}let an=[];function Pt(I){if(I.samples>0){if(De(I)===!1){let T=I.textures,ee=I.width,be=I.height,he=i.COLOR_BUFFER_BIT,Ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(I),re=T.length>1;if(re)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let H=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,ee,be,0,0,ee,be,he,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&an.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let H=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Lt(I){return Math.min(s.maxSamples,I.samples)}function De(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ke(I,T){let ee=I.colorSpace,be=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==zi&&ee!==qn&&(Mt.getTransfer(ee)===It?(be!==fn||he!==dn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",ee)),T}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=ge,this.setTexture2DArray=Te,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=on,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=De,this.dispose=z}function sy(i,e){function t(n,s=qn){let r,o=Mt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===kt)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===fn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Pr)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===zl||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yo||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Gl)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===jl||n===Kl||n===Jl||n===Ql||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===Zo||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:ry,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new pu,g={},_=t.getContextAttributes(),y=null,b=null,S=[],w=[],x=new me,E=null,P=null,C=new tn;C.viewport=new Rt;let A=new tn;A.viewport=new Rt;let D=[C,A],U=new El,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=S[ne];return ge===void 0&&(ge=new xr,S[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=S[ne];return ge===void 0&&(ge=new xr,S[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=S[ne];return ge===void 0&&(ge=new xr,S[ne]=ge),ge.getHandSpace()};function B(ne){let ge=w.indexOf(ne.inputSource);if(ge===-1)return;let Te=S[ge];Te!==void 0&&(Te.update(ne.inputSource,ne.frame,c||o),Te.dispatchEvent({type:ne.type,data:ne.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let ne=0;ne<S.length;ne++){let ge=w[ne];ge!==null&&(w[ne]=null,S[ne].disconnect(ge))}L=null,z=null,m.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,b=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),P!==null){let ne=P.camera;ne.fov=P.fov,ne.zoom=P.zoom,ne.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Y=null,W=null;_.depth&&(W=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=_.stencil?di:Gn,Y=_.stencil?Vi:Dn);let de={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new At(d.textureWidth,d.textureHeight,{format:fn,type:dn,depthTexture:new Pn(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new At(f.framebufferWidth,f.framebufferHeight,{format:fn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(ne){for(let ge=0;ge<ne.removed.length;ge++){let Te=ne.removed[ge],Y=w.indexOf(Te);Y>=0&&(w[Y]=null,S[Y].disconnect(Te))}for(let ge=0;ge<ne.added.length;ge++){let Te=ne.added[ge],Y=w.indexOf(Te);if(Y===-1){for(let de=0;de<S.length;de++)if(de>=w.length){w.push(Te),Y=de;break}else if(w[de]===null){w[de]=Te,Y=de;break}if(Y===-1)break}let W=S[Y];W&&W.connect(Te)}}function V(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ge=ne.near,Te=ne.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),U.near=A.near=C.near=ge,U.far=A.far=C.far=Te,(L!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,z=U.far),U.layers.mask=ne.layers.mask|6,C.layers.mask=U.layers.mask&-5,A.layers.mask=U.layers.mask&-3;let Y=ne.parent,W=U.cameras;V(U,Y);for(let de=0;de<W.length;de++)V(W[de],Y);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&ne.isPerspectiveCamera&&(P={camera:ne,fov:ne.fov,zoom:ne.zoom}),J(ne,U,Y)};function J(ne,ge,Te){Te===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Te.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=pr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ne){return g[ne]};let Q=null;function le(ne,ge){if(h=ge.getViewerPose(c||o),p=ge,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Y=!1;Te.length!==U.cameras.length&&(U.cameras.length=0,Y=!0);for(let xe=0;xe<Te.length;xe++){let We=Te[xe],q=null;if(f!==null)q=f.getViewport(We);else{let Ze=u.getViewSubImage(d,We);q=Ze.viewport,xe===0&&(e.setRenderTargetTextures(b,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(b))}let we=D[xe];we===void 0&&(we=new tn,we.layers.enable(xe),we.viewport=new Rt,D[xe]=we),we.matrix.fromArray(We.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(We.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(q.x,q.y,q.width,q.height),xe===0&&(U.matrix.copy(we.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Y===!0&&U.cameras.push(we)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let xe=u.getDepthInformation(Te[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<Te.length;xe++){let We=Te[xe].camera;if(We){let q=g[We];q||(q=new go,g[We]=q);let we=u.getCameraImage(We);q.sourceTexture=we}}}}for(let Te=0;Te<S.length;Te++){let Y=w[Te],W=S[Te];Y!==null&&W!==void 0&&W.update(Y,ge,c||o)}Q&&Q(ne,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Ie=new Gf;Ie.setAnimationLoop(le),this.setAnimationLoop=function(ne){Q=ne},this.dispose=function(){}}},ay=new Ve,Qf=new lt;Qf.set(-1,0,0,0,1,0,0,0,1);function ly(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,b=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,e,t,n){let s={},r={};function o(_,y){let b=y.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,y){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let y=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],b=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,x=b.length;w<x;w++){let E=b[w];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],w,P,S);else h(E,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,b,S){if(d(_,y,b,S)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){let C=x[P],A=v(C,!0);u(C,_.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function d(_,y,b,S){let w=_.value,x=y+"_"+b;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let E=S[x],P=!1;for(let C=0;C<w.length;C++)f(w[C],E,C)===!0&&(P=!0);return P}return f(w,S,x)}function f(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{let S=y[b];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,b=0,S=16;for(let x=0,E=y.length;x<E;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,A=P.length;C<A;C++){let D=P[C],U=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(y[x])||Array.isArray(D.value),z=b;for(let k=0,$=U.length;k<$;k++){let V=U[k],J=v(V,L),Q=b%S,le=Q%J.boundary,Ie=Q+le;b+=le,Ie!==0&&S-Ie<J.storage&&(b+=S-Ie),k===0&&(z=b),b+=J.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((b-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let w=b%S;return w>0&&(b+=S-w),_.__size=b,_.__cache={},this}function v(_,y){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):st("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function uy(){return Mi===null&&(Mi=new En(hy,16,16,ls,kt),Mi.name="DFG_LUT",Mi.minFilter=Ut,Mi.magFilter=Ut,Mi.wrapS=Sn,Mi.wrapT=Sn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var mc=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Fl,Ul,Nl]),g=new Set([dn,Dn,Cr,Vi,Dl,Il]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,w=null,x=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,A=!1,D=null,U=null,L=null,z=null;this._outputColorSpace=en;let B=0,k=0,$=null,V=-1,J=null,Q=new Rt,le=new Rt,Ie=null,ne=new Oe(0),ge=0,Te=t.width,Y=t.height,W=1,de=null,fe=null,xe=new Rt(0,0,Te,Y),We=new Rt(0,0,Te,Y),q=!1,we=new is,Ze=new nl,je=!1,ht=!1,qe=new Ve,yt=new O,bt=new Rt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function Kt(){return $===null?W:1}let Z=n;function an(M,N){return t.getContext(M,N)}let Pt,Lt,De,Dt,Ke,Je,I,T,ee,be,he,Ae,Le,re,se,Re,H,ce,oe,Ne,Ce,Ue,Qe;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Be,!1),Z===null){let N="webgl2";if(Z=an(N,M),Z===null)throw an(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(M){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),at("WebGLRenderer: "+M.message),M}function pt(){Pt=new Mv(Z),Pt.init(),Ce=new sy(Z,Pt),Lt=new uv(Z,Pt,e,Ce),De=new ny(Z,Pt),Lt.reversedDepthBuffer&&d&&De.buffers.depth.setReversed(!0),U=Z.createFramebuffer(),L=Z.createFramebuffer(),z=Z.createFramebuffer(),Dt=new Ev(Z),Ke=new G1,Je=new iy(Z,Pt,De,Ke,Lt,Ce,Dt),I=new bv(C),T=new Am(Z),Ue=new cv(Z,T),ee=new Sv(Z,T,Dt,Ue),be=new Av(Z,ee,T,Ue,Dt),ce=new Tv(Z,Lt,Je),se=new dv(Ke),he=new H1(C,I,Pt,Lt,Ue,se),Ae=new ly(C,Ke),Le=new W1,re=new K1(Pt),H=new lv(C,I,De,be,p,l),Re=new ty(C,be,Lt),Qe=new cy(Z,Dt,Lt,De),oe=new hv(Z,Pt,Dt),Ne=new wv(Z,Pt,Dt),Dt.programs=he.programs,C.capabilities=Lt,C.extensions=Pt,C.properties=Ke,C.renderLists=Le,C.shadowMap=Re,C.state=De,C.info=Dt}v!==dn&&(P=new Cv(v,t.width,t.height,a,s,r));let ye=new mu(C,Z);this.xr=ye,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let M=Pt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Pt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(Te,Y,!1))},this.getSize=function(M){return M.set(Te,Y)},this.setSize=function(M,N,G=!0){if(ye.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=M,Y=N,t.width=Math.floor(M*W),t.height=Math.floor(N*W),G===!0&&(t.style.width=M+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Te*W,Y*W).floor()},this.setDrawingBufferSize=function(M,N,G){Te=M,Y=N,W=G,t.width=Math.floor(M*G),t.height=Math.floor(N*G),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===dn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Q)},this.getViewport=function(M){return M.copy(xe)},this.setViewport=function(M,N,G,X){M.isVector4?xe.set(M.x,M.y,M.z,M.w):xe.set(M,N,G,X),De.viewport(Q.copy(xe).multiplyScalar(Kt()).round())},this.getScissor=function(M){return M.copy(We)},this.setScissor=function(M,N,G,X){M.isVector4?We.set(M.x,M.y,M.z,M.w):We.set(M,N,G,X),De.scissor(le.copy(We).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(M){De.setScissorTest(q=M)},this.setOpaqueSort=function(M){de=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,G=!0){let X=0;if(M){let K=!1;if($!==null){let _e=$.texture.format;K=m.has(_e)}if(K){let _e=$.texture.type,Ee=g.has(_e),Me=H.getClearColor(),Fe=H.getClearAlpha(),He=Me.r,nt=Me.g,mt=Me.b;Ee?(_[0]=He,_[1]=nt,_[2]=mt,_[3]=Fe,Z.clearBufferuiv(Z.COLOR,0,_)):(y[0]=He,y[1]=nt,y[2]=mt,y[3]=Fe,Z.clearBufferiv(Z.COLOR,0,y))}else X|=Z.COLOR_BUFFER_BIT}N&&(X|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(X|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&Z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),H.dispose(),Le.dispose(),re.dispose(),Je.dispose(),Ke.dispose(),I.dispose(),be.dispose(),ee.dispose(),Ue.dispose(),Qe.dispose(),he.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ms),ye.removeEventListener("sessionend",Wr),gi.stop()};function $e(M){M.preventDefault(),qh("WebGLRenderer: Context Lost."),A=!0}function ut(){qh("WebGLRenderer: Context Restored."),A=!1;let M=Dt.autoReset,N=Re.enabled,G=Re.autoUpdate,X=Re.needsUpdate,K=Re.type;pt(),Dt.autoReset=M,Re.enabled=N,Re.autoUpdate=G,Re.needsUpdate=X,Re.type=K}function Be(M){at("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function St(M){let N=M.target;N.removeEventListener("dispose",St),Jt(N)}function Jt(M){Jn(M),Ke.remove(M)}function Jn(M){let N=Ke.get(M).programs;N!==void 0&&(N.forEach(function(G){he.releaseProgram(G)}),M.isShaderMaterial&&he.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,G,X,K,_e){N===null&&(N=tt);let Ee=K.isMesh&&K.matrixWorld.determinantAffine()<0,Me=Se(M,N,G,X,K);De.setMaterial(X,Ee);let Fe=G.index,He=1;if(X.wireframe===!0){if(Fe=ee.getWireframeAttribute(G),Fe===void 0)return;He=2}let nt=G.drawRange,mt=G.attributes.position,Ge=nt.start*He,dt=(nt.start+nt.count)*He;_e!==null&&(Ge=Math.max(Ge,_e.start*He),dt=Math.min(dt,(_e.start+_e.count)*He)),Fe!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Fe.count)):mt!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,mt.count));let Bt=dt-Ge;if(Bt<0||Bt===1/0)return;Ue.setup(K,X,Me,G,Fe);let wt,Et=oe;if(Fe!==null&&(wt=T.get(Fe),Et=Ne,Et.setIndex(wt)),K.isMesh)X.wireframe===!0?(De.setLineWidth(X.wireframeLinewidth*Kt()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(K.isLine){let yn=X.linewidth;yn===void 0&&(yn=1),De.setLineWidth(yn*Kt()),K.isLineSegments?Et.setMode(Z.LINES):K.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else K.isPoints?Et.setMode(Z.POINTS):K.isSprite&&Et.setMode(Z.TRIANGLES);if(K.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let yn=K._multiDrawStarts,Ye=K._multiDrawCounts,Rn=K._multiDrawCount,Ct=Fe?T.get(Fe).bytesPerElement:1,gs=Ke.get(X).currentProgram.getUniforms();for(let _n=0;_n<Rn;_n++)gs.setValue(Z,"_gl_DrawID",_n),Et.render(yn[_n]/Ct,Ye[_n])}else if(K.isInstancedMesh)Et.renderInstances(Ge,Bt,K.count);else if(G.isInstancedBufferGeometry){let yn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ye=Math.min(G.instanceCount,yn);Et.renderInstances(Ge,Bt,Ye)}else Et.render(Ge,Bt)};function Vr(M,N,G,X){D!==null&&M.isNodeMaterial&&D.setObject(X,M),je===!0&&se.setState(M,G,!1),M.transparent===!0&&M.side===un&&M.forceSinglePass===!1?(M.side=Qt,M.needsUpdate=!0,ie(M,N,X),M.side=as,M.needsUpdate=!0,ie(M,N,X),M.side=un):ie(M,N,X)}this.compile=function(M,N,G=null){G===null&&(G=M),D!==null&&D.renderStart(M,N,G),w=re.get(G),w.init(N),E.push(w),G.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),M!==G&&M.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),ht=this.localClippingEnabled,je=se.init(this.clippingPlanes,ht),je===!0&&se.setGlobalState(this.clippingPlanes,N),D!==null&&Re.render(w.state.shadowsArray,G,N);let X=new Set;return M.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let _e=K.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let Me=_e[Ee];Vr(Me,G,N,K),X.add(Me)}else Vr(_e,G,N,K),X.add(_e)}),w=E.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(M,N,G=null){let X=this.compile(M,N,G);return new Promise(K=>{function _e(){if(X.forEach(function(Ee){let Fe=Ke.get(Ee).currentProgram;(Fe===void 0||Fe.isReady())&&X.delete(Ee)}),X.size===0){K(M);return}setTimeout(_e,10)}Pt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ys=null;function Wc(M){Ys&&Ys(M)}function ms(){gi.stop()}function Wr(){gi.start()}let gi=new Gf;gi.setAnimationLoop(Wc),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(M){Ys=M,ye.setAnimationLoop(M),M===null?gi.stop():gi.start()},ye.addEventListener("sessionstart",ms),ye.addEventListener("sessionend",Wr),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(M,N);let G=ye.enabled===!0&&ye.isPresenting===!0,X=P!==null&&($===null||G)&&P.begin(C,$);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(N),N=ye.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,N,$),w=re.get(M,E.length),w.init(N),w.state.textureUnits=Je.getTextureUnits(),E.push(w),qe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ze.setFromArrayCamera(N):we.setFromProjectionMatrix(qe,$n,N.reversedDepth),ht=this.localClippingEnabled,je=se.init(this.clippingPlanes,ht),S=Le.get(M,x.length),S.init(),x.push(S),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Ee=C.xr.getDepthSensingMesh();Ee!==null&&Ci(Ee,N,-1/0,C.sortObjects)}Ci(M,N,0,C.sortObjects),S.finish(),D!==null&&D.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(de,fe),on=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,on&&H.addToRenderList(S,M),this.info.autoReset===!0&&this.info.reset(),je===!0&&se.beginShadows();let K=w.state.shadowsArray;if(Re.render(K,M,N),je===!0&&se.endShadows(),(X&&P.hasRenderPass())===!1){let Ee=S.opaque,Me=S.transmissive;if(w.setupLights(),N.isArrayCamera){let Fe=N.cameras;if(Me.length>0)for(let He=0,nt=Fe.length;He<nt;He++){let mt=Fe[He];R(Ee,Me,M,mt)}on&&H.render(M);for(let He=0,nt=Fe.length;He<nt;He++){let mt=Fe[He];fa(S,M,mt,mt.viewport)}}else Me.length>0&&R(Ee,Me,M,N),on&&H.render(M),fa(S,M,N)}$!==null&&k===0&&(Je.updateMultisampleRenderTarget($),Je.updateRenderTargetMipmap($)),X&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,N),Ue.resetDefaultState(),V=-1,J=null,E.pop(),E.length>0?(w=E[E.length-1],Je.setTextureUnits(w.state.textureUnits),je===!0&&se.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function Ci(M,N,G,X){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ee=N.isArrayCamera?Ze:we;if(!M.frustumCulled||M.intersectsFrustum(Ee)){X&&bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(qe);let Me=be.update(M),Fe=M.material;Fe.visible&&S.push(M,Me,Fe,G,bt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ee=N.isArrayCamera?Ze:we;if(!M.frustumCulled||M.intersectsFrustum(Ee)){let Me=be.update(M),Fe=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),bt.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),bt.copy(Me.boundingSphere.center)),bt.applyMatrix4(M.matrixWorld).applyMatrix4(qe)),Array.isArray(Fe)){let He=Me.groups;for(let nt=0,mt=He.length;nt<mt;nt++){let Ge=He[nt],dt=Fe[Ge.materialIndex];dt&&dt.visible&&S.push(M,Me,dt,G,bt.z,Ge,N)}}else Fe.visible&&S.push(M,Me,Fe,G,bt.z,null,N)}}}let _e=M.children;for(let Ee=0,Me=_e.length;Ee<Me;Ee++)Ci(_e[Ee],N,G,X)}function fa(M,N,G,X){let{opaque:K,transmissive:_e,transparent:Ee}=M;w.setupLightsView(G),je===!0&&se.setGlobalState(C.clippingPlanes,G),X&&De.viewport(Q.copy(X)),K.length>0&&F(K,N,G),_e.length>0&&F(_e,N,G),Ee.length>0&&F(Ee,N,G),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function R(M,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ge=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new At(1,1,{generateMipmaps:!0,type:Ge?kt:dn,minFilter:Xn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[X.id],Ee=X.viewport||Q;_e.setSize(Ee.z*C.transmissionResolutionScale,Ee.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Fe=C.getActiveCubeFace(),He=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(ne),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),on&&H.render(G);let nt=C.toneMapping;C.toneMapping=bi;let mt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),je===!0&&se.setGlobalState(C.clippingPlanes,X),F(M,G,X),Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Bt=N.length;dt<Bt;dt++){let wt=N[dt],{object:Et,geometry:yn,material:Ye,group:Rn}=wt;if(Ye.side===un&&Et.layers.test(X.layers)){let Ct=Ye.side;Ye.side=Qt,Ye.needsUpdate=!0,j(Et,G,X,yn,Ye,Rn),Ye.side=Ct,Ye.needsUpdate=!0,Ge=!0}}Ge===!0&&(Je.updateMultisampleRenderTarget(_e),Je.updateRenderTargetMipmap(_e))}C.setRenderTarget(Me,Fe,He),C.setClearColor(ne,ge),mt!==void 0&&(X.viewport=mt),C.toneMapping=nt}function F(M,N,G){let X=N.isScene===!0?N.overrideMaterial:null;for(let K=0,_e=M.length;K<_e;K++){let Ee=M[K],{object:Me,geometry:Fe,group:He}=Ee,nt=Ee.material;nt.allowOverride===!0&&X!==null&&(nt=X),Me.layers.test(G.layers)&&j(Me,N,G,Fe,nt,He)}}function j(M,N,G,X,K,_e){D!==null&&K.isNodeMaterial&&D.setObject(M,K),M.onBeforeRender(C,N,G,X,K,_e),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),K.onBeforeRender(C,N,G,X,M,_e),K.transparent===!0&&K.side===un&&K.forceSinglePass===!1?(K.side=Qt,K.needsUpdate=!0,C.renderBufferDirect(G,N,X,K,M,_e),K.side=as,K.needsUpdate=!0,C.renderBufferDirect(G,N,X,K,M,_e),K.side=un):C.renderBufferDirect(G,N,X,K,M,_e),M.onAfterRender(C,N,G,X,K,_e)}function te(M){let N=0;for(let G of M)G.texture!==null&&N++;return N}function ie(M,N,G){N.isScene!==!0&&(N=tt);let X=Ke.get(M),K=w.state.lights,_e=w.state.shadowsArray,Ee=K.state.version,Me=he.getParameters(M,K.state,_e,N,G,w.state.lightProbeGridArray),Fe=he.getProgramCacheKey(Me),He=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,X.fog=N.fog;let nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=I.get(M.envMap||X.environment,nt),X.envMapRotation=X.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",St),He=new Map,X.programs=He,X.programVariants=new Map);let mt=He.get(Fe);if(mt!==void 0){if(X.currentProgram===mt&&X.lightsStateVersion===Ee)return ae(M,Me),mt}else Me.uniforms=he.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,G,Me),M.onBeforeCompile(Me,C),mt=he.acquireProgram(Me,Fe),He.set(Fe,mt),X.uniforms=Me.uniforms;let Ge=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ge.clippingPlanes=se.uniform),ae(M,Me),X.needsLights=ve(M),X.lightsStateVersion=Ee,X.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.lightProbe.value=K.state.probe,Ge.sunLights.value=K.state.sun,Ge.sunLightShadows.value=K.state.sunShadow,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.sunShadowMatrix.value=K.state.sunShadowMatrix,Ge.sunShadowCascade.value=K.state.sunShadowCascade,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=te(w.state.lightProbeGridArray),X.currentProgram=mt,X.uniformsList=null,mt}function pe(M,N,G,X,K){let _e=Ke.get(M),Ee=_e.currentProgram.id+","+X+","+K,Me=_e.programVariants.get(Ee);return Me===void 0?(Me=ie(M,N,G),_e.programVariants.set(Ee,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=X,_e.toneMapping=K),Me}function ue(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Dr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function ae(M,N){let G=Ke.get(M);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Se(M,N,G,X,K){N.isScene!==!0&&(N=tt),Je.resetTextureUnits();let _e=N.fog,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?N.environment:null,Me=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Mt.workingColorSpace,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,He=I.get(X.envMap||Ee,Fe),nt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,mt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ge=!!G.morphAttributes.position,dt=!!G.morphAttributes.normal,Bt=!!G.morphAttributes.color,wt=bi;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=C.toneMapping);let Et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yn=Et!==void 0?Et.length:0,Ye=Ke.get(X),Rn=w.state.lights;if(je===!0&&(ht===!0||M!==J)){let Xt=M===J&&X.id===V;se.setState(X,M,Xt)}let Ct=!1,gs=!1;X.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Rn.state.version||K.isBatchedMesh&&Ye.batching===!1||!K.isBatchedMesh&&Ye.batching===!0||K.isBatchedMesh&&Ye.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ye.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ye.instancing===!1||!K.isInstancedMesh&&Ye.instancing===!0||K.isSkinnedMesh&&Ye.skinning===!1||!K.isSkinnedMesh&&Ye.skinning===!0||K.isInstancedMesh&&Ye.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ye.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ye.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ye.instancingMorph===!1&&K.morphTexture!==null||Ye.envMap!==He||X.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==mt||Ye.morphTargets!==Ge||Ye.morphNormals!==dt||Ye.morphColors!==Bt||Ye.morphTargetsCount!==yn||Ye.numLightProbeGrids!==te(w.state.lightProbeGridArray)?Ct=!0:(Ye.outputColorSpace!==Me||Ye.toneMapping!==wt)&&(gs=!0):(Ct=!0,Ye.__version=X.version);let _n=Ye.currentProgram;(Ct===!0||gs===!0)&&(_n=gs===!0?pe(X,N,K,Me,wt):ie(X,N,K),D&&X.isNodeMaterial&&D.onUpdateProgram(X,_n,Ye));let pa=!1,Ji=!1,xs=!1,Tt=_n.getUniforms(),mn=Ye.uniforms;if(De.useProgram(_n.program)&&(pa=!0,Ji=!0,xs=!0),X.id!==V&&(V=X.id,Ji=!0),pa||J!==M){De.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Tt.setValue(Z,"projectionMatrix",M.projectionMatrix),Tt.setValue(Z,"viewMatrix",M.matrixWorldInverse);let ln=Tt.map.cameraPosition;ln!==void 0&&ln.setValue(Z,yt.setFromMatrixPosition(M.matrixWorld)),Lt.logarithmicDepthBuffer&&Tt.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),J!==M&&(J=M,Ji=!0,xs=!0)}if(Ye.needsLights&&(Rn.state.sunShadowMap.length>0&&Tt.setValue(Z,"sunShadowMap",Rn.state.sunShadowMap,Je),Rn.state.directionalShadowMap.length>0&&Tt.setValue(Z,"directionalShadowMap",Rn.state.directionalShadowMap,Je),Rn.state.spotShadowMap.length>0&&Tt.setValue(Z,"spotShadowMap",Rn.state.spotShadowMap,Je),Rn.state.pointShadowMap.length>0&&Tt.setValue(Z,"pointShadowMap",Rn.state.pointShadowMap,Je)),K.isSkinnedMesh){Tt.setOptional(Z,K,"bindMatrix"),Tt.setOptional(Z,K,"bindMatrixInverse");let Xt=K.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Tt.setValue(Z,"boneTexture",Xt.boneTexture,Je))}K.isBatchedMesh&&(Tt.setOptional(Z,K,"batchingTexture"),Tt.setValue(Z,"batchingTexture",K._matricesTexture,Je),Tt.setOptional(Z,K,"batchingIdTexture"),Tt.setValue(Z,"batchingIdTexture",K._indirectTexture,Je),Tt.setOptional(Z,K,"batchingColorTexture"),K._colorsTexture!==null&&Tt.setValue(Z,"batchingColorTexture",K._colorsTexture,Je));let ii=G.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ce.update(K,G,_n),(Ji||Ye.receiveShadow!==K.receiveShadow)&&(Ye.receiveShadow=K.receiveShadow,Tt.setValue(Z,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=uy()),Ji){if(Tt.setValue(Z,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&ze(mn,xs),_e&&X.fog===!0&&Ae.refreshFogUniforms(mn,_e),Ae.refreshMaterialUniforms(mn,X,W,Y,w.state.transmissionRenderTarget[M.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Xt=b,ln=0;for(let Pi of w.state.lightProbeGridArray)Pi.texture!==null&&(Xt.textures[ln]=Pi.texture,Xt.min[ln]=Pi.boundingBox.min,Xt.max[ln]=Pi.boundingBox.max,Xt.resolution[ln]=Pi.resolution,ln++);for(let Pi in Xt)Xt[Pi].length=ln;mn.probesSH.value=Xt.textures,mn.probesMin.value=Xt.min,mn.probesMax.value=Xt.max,mn.probesResolution.value=Xt.resolution}Dr.upload(Z,ue(Ye),mn,Je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Dr.upload(Z,ue(Ye),mn,Je),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(Z,"center",K.center),Tt.setValue(Z,"modelViewMatrix",K.modelViewMatrix),Tt.setValue(Z,"normalMatrix",K.normalMatrix),Tt.setValue(Z,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Xt=X.uniformsGroups;for(let ln=0,Pi=Xt.length;ln<Pi;ln++){let Yu=Xt[ln];Qe.update(Yu,_n),Qe.bind(Yu,_n)}}return _n}function ze(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function ve(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(M,N,G){let X=Ke.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ke.get(M.texture).__webglTexture=N,Ke.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let G=Ke.get(M);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,G=0){$=M,B=N,k=G;let X=null,K=!1,_e=!1;if(M){let Me=Ke.get(M);if(Me.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(Z.FRAMEBUFFER,Me.__webglFramebuffer),Q.copy(M.viewport),le.copy(M.scissor),Ie=M.scissorTest,De.viewport(Q),De.scissor(le),De.setScissorTest(Ie),V=-1;return}else if(Me.__webglFramebuffer===void 0)Je.setupRenderTarget(M);else if(Me.__hasExternalTextures)Je.rebindTextures(M,Ke.get(M.texture).__webglTexture,Ke.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(Me.__boundDepthTexture!==nt){if(nt!==null&&Ke.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(M)}}let Fe=M.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);let He=Ke.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[N])?X=He[N][G]:X=He[N],K=!0):M.samples>0&&Je.useMultisampledRTT(M)===!1?X=Ke.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[G]:X=He,Q.copy(M.viewport),le.copy(M.scissor),Ie=M.scissorTest}else Q.copy(xe).multiplyScalar(W).floor(),le.copy(We).multiplyScalar(W).floor(),Ie=q;if(G!==0&&(X=U),De.bindFramebuffer(Z.FRAMEBUFFER,X)&&De.drawBuffers(M,X),De.viewport(Q),De.scissor(le),De.setScissorTest(Ie),K){let Me=Ke.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,G)}else if(_e){let Me=N;for(let Fe=0;Fe<M.textures.length;Fe++){let He=Ke.get(M.textures[Fe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Fe,He.__webglTexture,G,Me)}}else if(M!==null&&G!==0){let Me=Ke.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Me.__webglTexture,G)}V=-1};function Xe(M){let N=Ke.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Lt.textureFormatReadable(M.format),N.__typeReadable=Lt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,G,X,K,_e,Ee,Me=0){if(!(M&&M.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(Fe=Fe[Ee],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){De.bindFramebuffer(Z.FRAMEBUFFER,Fe);try{let He=M.textures[Me],nt=He.format,mt=He.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Me);let Ge=Xe(He);if(Ge.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-X&&G>=0&&G<=M.height-K&&Z.readPixels(N,G,X,K,Ce.convert(nt),Ce.convert(mt),_e)}finally{let He=$!==null?Ke.get($).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,N,G,X,K,_e,Ee,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(Fe=Fe[Ee],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(N>=0&&N<=M.width-X&&G>=0&&G<=M.height-K){De.bindFramebuffer(Z.FRAMEBUFFER,Fe);let He=M.textures[Me],nt=He.format,mt=He.type;M.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Me);let Ge=Xe(He);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.bufferData(Z.PIXEL_PACK_BUFFER,_e.byteLength,Z.STREAM_READ),Z.readPixels(N,G,X,K,Ce.convert(nt),Ce.convert(mt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Bt=$!==null?Ke.get($).__webglFramebuffer:null;De.bindFramebuffer(Z.FRAMEBUFFER,Bt);let wt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await hf(Z,wt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,dt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,_e),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(dt),Z.deleteSync(wt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,G=0){let X=Math.pow(2,-G),K=Math.floor(M.image.width*X),_e=Math.floor(M.image.height*X),Ee=N!==null?N.x:0,Me=N!==null?N.y:0;Je.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,G,0,0,Ee,Me,K,_e),De.unbindTexture()},this.copyTextureToTexture=function(M,N,G=null,X=null,K=0,_e=0){let Ee,Me,Fe,He,nt,mt,Ge,dt,Bt,wt=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(G!==null)Ee=G.max.x-G.min.x,Me=G.max.y-G.min.y,Fe=G.isBox3?G.max.z-G.min.z:1,He=G.min.x,nt=G.min.y,mt=G.isBox3?G.min.z:0;else{let Tt=Math.pow(2,-K);Ee=Math.floor(wt.width*Tt),Me=Math.floor(wt.height*Tt),M.isDataArrayTexture?Fe=wt.depth:M.isData3DTexture?Fe=Math.floor(wt.depth*Tt):Fe=1,He=0,nt=0,mt=0}X!==null?(Ge=X.x,dt=X.y,Bt=X.z):(Ge=0,dt=0,Bt=0);let Et=Ce.convert(N.format),yn=Ce.convert(N.type),Ye;N.isData3DTexture?(Je.setTexture3D(N,0),Ye=Z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Je.setTexture2DArray(N,0),Ye=Z.TEXTURE_2D_ARRAY):(Je.setTexture2D(N,0),Ye=Z.TEXTURE_2D),De.activeTexture(Z.TEXTURE0),De.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,N.flipY),De.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),De.pixelStorei(Z.UNPACK_ALIGNMENT,N.unpackAlignment);let Rn=De.getParameter(Z.UNPACK_ROW_LENGTH),Ct=De.getParameter(Z.UNPACK_IMAGE_HEIGHT),gs=De.getParameter(Z.UNPACK_SKIP_PIXELS),_n=De.getParameter(Z.UNPACK_SKIP_ROWS),pa=De.getParameter(Z.UNPACK_SKIP_IMAGES);De.pixelStorei(Z.UNPACK_ROW_LENGTH,wt.width),De.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,wt.height),De.pixelStorei(Z.UNPACK_SKIP_PIXELS,He),De.pixelStorei(Z.UNPACK_SKIP_ROWS,nt),De.pixelStorei(Z.UNPACK_SKIP_IMAGES,mt);let Ji=M.isDataArrayTexture||M.isData3DTexture,xs=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let Tt=Ke.get(M),mn=Ke.get(N),ii=Ke.get(Tt.__renderTarget),Xt=Ke.get(mn.__renderTarget);De.bindFramebuffer(Z.READ_FRAMEBUFFER,ii.__webglFramebuffer),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ln=0;ln<Fe;ln++)Ji&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(M).__webglTexture,K,mt+ln),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ke.get(N).__webglTexture,_e,Bt+ln)),Z.blitFramebuffer(He,nt,He+Ee,nt+Me,Ge,dt,Ge+Ee,dt+Me,Z.DEPTH_BUFFER_BIT,Z.NEAREST);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(K!==0||M.isRenderTargetTexture||Ke.has(M)){let Tt=Ke.get(M),mn=Ke.get(N);De.bindFramebuffer(Z.READ_FRAMEBUFFER,L),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,z);for(let ii=0;ii<Fe;ii++)Ji?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Tt.__webglTexture,K,mt+ii):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Tt.__webglTexture,K),xs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,mn.__webglTexture,_e,Bt+ii):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,mn.__webglTexture,_e),K!==0?Z.blitFramebuffer(He,nt,He+Ee,nt+Me,Ge,dt,Ge+Ee,dt+Me,Z.COLOR_BUFFER_BIT,Z.NEAREST):xs?Z.copyTexSubImage3D(Ye,_e,Ge,dt,Bt+ii,He,nt,Ee,Me):Z.copyTexSubImage2D(Ye,_e,Ge,dt,He,nt,Ee,Me);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else xs?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(Ye,_e,Ge,dt,Bt,Ee,Me,Fe,Et,yn,wt.data):N.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ye,_e,Ge,dt,Bt,Ee,Me,Fe,Et,wt.data):Z.texSubImage3D(Ye,_e,Ge,dt,Bt,Ee,Me,Fe,Et,yn,wt):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,_e,Ge,dt,Ee,Me,Et,yn,wt.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,_e,Ge,dt,wt.width,wt.height,Et,wt.data):Z.texSubImage2D(Z.TEXTURE_2D,_e,Ge,dt,Ee,Me,Et,yn,wt);De.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),De.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ct),De.pixelStorei(Z.UNPACK_SKIP_PIXELS,gs),De.pixelStorei(Z.UNPACK_SKIP_ROWS,_n),De.pixelStorei(Z.UNPACK_SKIP_IMAGES,pa),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ye),De.unbindTexture()},this.initRenderTarget=function(M){Ke.get(M).__webglFramebuffer===void 0&&Je.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Je.setTextureCube(M,0):M.isData3DTexture?Je.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Je.setTexture2DArray(M,0):Je.setTexture2D(M,0),De.unbindTexture()},this.resetState=function(){B=0,k=0,$=null,De.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var vc=class extends li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new Ln({side:Qt}),n=new Ln,s=new As(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ws(e,n,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ft(e,Nr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ft(e,Nr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ft(e,Nr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ft(e,Nr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ft(e,Nr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ft(e,Nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nr(i){return new Io({color:0,emissive:16777215,emissiveIntensity:i})}var Yn=3.15,In=4.6,Fs=19,Os=26,Wi=.25,fi=2.6,pn=[{id:"A",name:"Portland",x:-32,z:32,rot:0,floors:16},{id:"B",name:"Purbeck",x:-32,z:-2,rot:0,floors:14},{id:"C",name:"Ketton",x:-32,z:-36,rot:0,floors:13},{id:"D",name:"Ancaster",x:0,z:-70,rot:-Math.PI/2,floors:13},{id:"E",name:"Clipsham",x:32,z:-36,rot:Math.PI,floors:13},{id:"F",name:"Chilmark",x:32,z:-2,rot:Math.PI,floors:15},{id:"G",name:"Hopton",x:32,z:32,rot:Math.PI,floors:17}];pn.forEach(i=>{i.height=In+i.floors*Yn});var gu=Object.fromEntries(pn.map(i=>[i.id,i])),ea=[{n:1,tpl:"3",sx:1,sz:1},{n:2,tpl:"2",sx:1,sz:-1},{n:3,tpl:"1",sx:-1,sz:-1},{n:4,tpl:"2",sx:-1,sz:1}],dy={key:"3",beds:3,label:"3 bed",w:14.5,d:8.5,rooms:[{id:"living",name:"Living room",kind:"living",rects:[[0,0,5.2,4.7]],view:[4.55,4.35],look:[-.86,-1],pin:[2.6,2.4]},{id:"kitchen",name:"Kitchen & dining",kind:"kitchen",rects:[[0,4.7,5.2,8.5]],view:[2.55,4.95],pin:[2.6,6.6]},{id:"bed1",name:"Main bedroom",kind:"bed",rects:[[11,0,14.5,5.4]],view:[12,4.4],pin:[12.2,4.3]},{id:"bed2",name:"Bedroom 2",kind:"bed",rects:[[5.2,0,8.1,4]],view:[7.5,3.1],pin:[7.3,3]},{id:"bed3",name:"Bedroom 3",kind:"bed",rects:[[8.1,0,11,4]],view:[8.8,3.1],pin:[8.9,3]},{id:"bath",name:"Bathroom",kind:"bath",rects:[[5.2,5.4,8.2,8.5]],view:[7.35,5.95],look:[-.62,.78],pin:[6.7,6.9]},{id:"ensuite",name:"Shower room",kind:"bath",rects:[[12,5.4,14.5,8.5]],view:[12.9,5.95],look:[.42,.9],pin:[13.2,6.8]},{id:"hall",name:"Entrance hall",kind:"hall",rects:[[5.2,4,11,5.4],[8.2,5.4,9.8,8.5]],view:[9,5.4],pin:[9,4.7]},{id:"utility",name:"Utility & storage",kind:"utility",rects:[[9.8,5.4,12,8.5]],view:[10.6,6.9],pin:[10.9,7]}],balcony:{rect:[.3,-1.7,5,0],view:[2.6,-.8],pin:[3.4,-.85]},openings:[{kind:"open",axis:"z",at:4.7,a:0,b:5.2},{kind:"open",axis:"x",at:5.2,a:4,b:5.4},{kind:"door",axis:"z",at:4,a:6.9,b:7.8,hinge:"b",into:-1},{kind:"door",axis:"z",at:4,a:8.5,b:9.4,hinge:"a",into:-1},{kind:"door",axis:"x",at:11,a:4.3,b:5.2,hinge:"b",into:1},{kind:"door",axis:"z",at:5.4,a:6.3,b:7.2,hinge:"a",into:1},{kind:"door",axis:"x",at:9.8,a:6.3,b:7.2,hinge:"a",into:1},{kind:"door",axis:"z",at:5.4,a:12.8,b:13.7,hinge:"b",into:1},{kind:"entrance",axis:"z",at:8.5,a:8.5,b:9.5,hinge:"a",into:-1},{kind:"slide",axis:"z",at:0,a:.7,b:4.5},{kind:"window",axis:"z",at:0,a:5.9,b:7.4},{kind:"window",axis:"z",at:0,a:8.8,b:10.3},{kind:"window",axis:"z",at:0,a:11.8,b:13.7},{kind:"window",axis:"x",at:0,a:1.3,b:3.5},{kind:"window",axis:"x",at:0,a:5.6,b:7.6}],furn:[{t:"rug",x:2.9,z:2.35,w:2.7,d:3.1,c:"sand"},{t:"sofa",x:1.55,z:2.35,r:1,w:2.5},{t:"coffee",x:3.05,z:2.35,w:.7,d:1.2},{t:"tv",x:4.93,z:2.1,r:3,w:2},{t:"armchair",x:3.2,z:4,r:2},{t:"lamp",x:.55,z:.55},{t:"plant",x:4.75,z:.5},{t:"run",x:2.95,z:8.18,r:2,w:4.3},{t:"island",x:3.75,z:6.75,r:2,w:1.8,d:.9},{t:"dining",x:1.4,z:6.3,w:.95,d:1.8,n:6},{t:"rug",x:13.3,z:2.3,w:2.6,d:2.8,c:"iris"},{t:"bed",x:13.42,z:2.3,r:3,w:1.8},{t:"bedside",x:14.22,z:1.08},{t:"bedside",x:14.22,z:3.52},{t:"wardrobe",x:11.32,z:2.2,r:1,w:2.6},{t:"art",x:14.41,z:2.3,r:3,w:1.5,c:0},{t:"art",x:5.28,z:1.6,r:1,w:1,c:1},{t:"art",x:10.92,z:1.6,r:3,w:1,c:2},{t:"bed",x:6.27,z:1.6,r:1,w:1.5,d:2},{t:"bedside",x:5.45,z:.55},{t:"wardrobe",x:5.5,z:3.28,r:1,w:1.3},{t:"desk",x:7.78,z:1,r:3,w:1.2},{t:"bed",x:9.98,z:1.6,r:3,w:1.4,d:2},{t:"bedside",x:10.75,z:.55},{t:"wardrobe",x:10.7,z:3.28,r:3,w:1.3},{t:"desk",x:8.42,z:1,r:1,w:1.2},{t:"tub",x:6.7,z:8.1,r:2,w:1.7},{t:"vanity",x:5.47,z:6.7,r:1,w:1.2},{t:"wc",x:7.9,z:6.6,r:3},{t:"shower",x:13.25,z:7.95,r:2,w:2.4,d:1},{t:"vanity",x:14.23,z:6.5,r:3,w:1.1},{t:"wc",x:12.3,z:6.6,r:1},{t:"console",x:10.4,z:5.21,r:2,w:1},{t:"rug",x:9,z:6.95,w:.95,d:2.3,c:"stone"},{t:"utilrun",x:11.7,z:6.95,r:3,w:2.9},{t:"outdoor",x:1.7,z:-.85},{t:"planter",x:4.45,z:-.85,w:.5,d:1.2}]},fy={key:"2",beds:2,label:"2 bed",w:10.9,d:8.5,rooms:[{id:"living",name:"Living room",kind:"living",rects:[[0,0,4.8,4.6]],view:[4.2,4.25],look:[-.86,-1],pin:[2.4,2.3]},{id:"kitchen",name:"Kitchen & dining",kind:"kitchen",rects:[[0,4.6,4.8,8.5]],view:[2.45,4.85],pin:[2.4,6.5]},{id:"bed1",name:"Main bedroom",kind:"bed",rects:[[7.6,0,10.9,5.4]],view:[8.6,4.4],pin:[8.7,4.3]},{id:"bed2",name:"Bedroom 2",kind:"bed",rects:[[4.8,0,7.6,4]],view:[7,3.1],pin:[6.8,3]},{id:"bath",name:"Bathroom",kind:"bath",rects:[[7.6,5.4,9.4,8.5]],view:[8.15,6.05],look:[.3,.95],pin:[8.4,6.9]},{id:"ensuite",name:"Shower room",kind:"bath",rects:[[9.4,5.4,10.9,8.5]],view:[9.95,5.95],look:[.22,.97],pin:[10.15,6.7]},{id:"hall",name:"Entrance hall",kind:"hall",rects:[[4.8,4,7.6,5.4],[6,5.4,7.6,8.5]],view:[6.8,5.4],pin:[6.6,4.7]},{id:"utility",name:"Storage",kind:"utility",rects:[[4.8,5.4,6,8.5]],view:[5.5,6.9],pin:[5.4,7]}],balcony:{rect:[.3,-1.6,4.6,0],view:[2.4,-.75],pin:[3.2,-.8]},openings:[{kind:"open",axis:"z",at:4.6,a:0,b:4.8},{kind:"open",axis:"x",at:4.8,a:4,b:5.4},{kind:"door",axis:"z",at:4,a:5.6,b:6.5,hinge:"a",into:-1},{kind:"door",axis:"x",at:7.6,a:4.3,b:5.2,hinge:"b",into:1},{kind:"door",axis:"x",at:7.6,a:6.3,b:7.2,hinge:"a",into:1},{kind:"door",axis:"x",at:6,a:6.3,b:7.2,hinge:"a",into:-1},{kind:"door",axis:"z",at:5.4,a:9.7,b:10.6,hinge:"b",into:1},{kind:"entrance",axis:"z",at:8.5,a:6.3,b:7.3,hinge:"a",into:-1},{kind:"slide",axis:"z",at:0,a:.6,b:4.2},{kind:"window",axis:"z",at:0,a:5.4,b:6.9},{kind:"window",axis:"z",at:0,a:8.3,b:10.2},{kind:"window",axis:"x",at:0,a:1.2,b:3.4},{kind:"window",axis:"x",at:0,a:5.5,b:7.5}],furn:[{t:"rug",x:2.75,z:2.3,w:2.5,d:2.9,c:"sand"},{t:"sofa",x:1.5,z:2.3,r:1,w:2.3},{t:"coffee",x:2.95,z:2.3,w:.65,d:1.1},{t:"tv",x:4.53,z:2,r:3,w:1.8},{t:"armchair",x:3,z:3.9,r:2},{t:"lamp",x:.55,z:.55},{t:"plant",x:4.35,z:.5},{t:"run",x:2.75,z:8.18,r:2,w:3.9},{t:"island",x:3.55,z:6.7,r:2,w:1.6,d:.85},{t:"dining",x:1.35,z:6.1,w:.9,d:1.6,n:4},{t:"rug",x:9.7,z:2.3,w:2.5,d:2.7,c:"iris"},{t:"bed",x:9.82,z:2.3,r:3,w:1.8},{t:"bedside",x:10.62,z:1.08},{t:"bedside",x:10.62,z:3.52},{t:"wardrobe",x:7.92,z:2.1,r:1,w:2.4},{t:"art",x:10.81,z:2.3,r:3,w:1.5,c:0},{t:"art",x:4.88,z:1.6,r:1,w:1,c:1},{t:"bed",x:5.87,z:1.6,r:1,w:1.5,d:2},{t:"bedside",x:5.05,z:.55},{t:"wardrobe",x:5.1,z:3.28,r:1,w:1.2},{t:"desk",x:7.28,z:1,r:3,w:1.1},{t:"tub",x:8.5,z:8.1,r:2,w:1.7},{t:"vanity",x:9.13,z:6.95,r:3,w:.9},{t:"wc",x:9.1,z:5.95,r:3},{t:"shower",x:10.15,z:7.95,r:2,w:1.4,d:1},{t:"vanity",x:10.65,z:6.65,r:3,w:.8,d:.42},{t:"console",x:5.4,z:5.22,r:2,w:.9},{t:"rug",x:6.8,z:6.95,w:.9,d:2.3,c:"stone"},{t:"utilrun",x:5.08,z:6.95,r:1,w:2.9,d:.5},{t:"outdoor",x:1.6,z:-.8},{t:"planter",x:4.1,z:-.8,w:.5,d:1.1}]},py={key:"1",beds:1,label:"1 bed",w:7.2,d:8.5,rooms:[{id:"living",name:"Living room",kind:"living",rects:[[0,0,4,4.4]],view:[3.5,4.05],look:[-.8,-1],pin:[2,2.2]},{id:"kitchen",name:"Kitchen & dining",kind:"kitchen",rects:[[0,4.4,4,8.5]],view:[2.7,4.7],look:[-.3,1],pin:[2.6,6.3]},{id:"bed1",name:"Bedroom",kind:"bed",rects:[[4,0,7.2,4.6]],view:[4.9,3.8],pin:[5,3.9]},{id:"bath",name:"Bathroom",kind:"bath",rects:[[5.6,4.6,7.2,8.5]],view:[6.15,5.35],look:[.2,.98],pin:[6.4,6.3]},{id:"hall",name:"Entrance hall",kind:"hall",rects:[[4,4.6,5.6,8.5]],view:[4.8,6],pin:[4.8,5.6]}],balcony:{rect:[.3,-1.5,3.8,0],view:[2,-.7],pin:[2.7,-.75]},openings:[{kind:"open",axis:"z",at:4.4,a:0,b:4},{kind:"open",axis:"x",at:4,a:4.9,b:6.3},{kind:"door",axis:"z",at:4.6,a:4.35,b:5.25,hinge:"a",into:-1},{kind:"door",axis:"x",at:5.6,a:5.6,b:6.5,hinge:"a",into:1},{kind:"entrance",axis:"z",at:8.5,a:4.3,b:5.3,hinge:"a",into:-1},{kind:"slide",axis:"z",at:0,a:.5,b:3.5},{kind:"window",axis:"z",at:0,a:4.8,b:6.5},{kind:"window",axis:"x",at:0,a:1.1,b:3.2},{kind:"window",axis:"x",at:0,a:5.3,b:7.2}],furn:[{t:"rug",x:2.45,z:2.2,w:2.2,d:2.7,c:"sand"},{t:"sofa",x:1.45,z:2.2,r:1,w:2.1},{t:"coffee",x:2.75,z:2.2,w:.6,d:1},{t:"tv",x:3.75,z:2,r:3,w:1.6},{t:"lamp",x:.55,z:.55},{t:"plant",x:3.6,z:.5},{t:"run",x:2.15,z:8.18,r:2,w:3.5},{t:"dining",x:1.4,z:5.9,w:.9,d:1.5,n:4},{t:"rug",x:6,z:2.3,w:2.3,d:2.5,c:"iris"},{t:"bed",x:6.12,z:2.3,r:3,w:1.6},{t:"bedside",x:6.92,z:1.18},{t:"bedside",x:6.92,z:3.42},{t:"wardrobe",x:4.32,z:1.75,r:1,w:2.2},{t:"art",x:7.11,z:2.3,r:3,w:1.4,c:0},{t:"shower",x:6.4,z:7.95,r:2,w:1.5,d:1},{t:"vanity",x:6.93,z:6.55,r:3,w:.9},{t:"wc",x:6.88,z:5.2,r:3},{t:"wardrobe",x:4.3,z:7.4,r:1,w:1.6,d:.55},{t:"outdoor",x:1.5,z:-.75},{t:"planter",x:3.4,z:-.75,w:.45,d:1}]},ta={1:py,2:fy,3:dy},$f=i=>(i[2]-i[0])*(i[3]-i[1]);for(let i of Object.values(ta)){for(let e of i.rooms)e.area=e.rects.reduce((t,n)=>t+$f(n),0);i.interior=i.rooms.reduce((e,t)=>e+t.area,0),i.balcony.area=$f(i.balcony.rect),i.balcony.id="balcony",i.balcony.name="Balcony",i.tour=[...i.rooms.filter(e=>e.kind!=="utility").map(e=>e.id),"balcony"]}var Xi=i=>`${i.toFixed(1)} m\xB2`;function qi(i,e){return e==="balcony"?i.balcony:i.rooms.find(t=>t.id===e)}function Yi(i,e,t){for(let n of i.rooms)for(let s of n.rects)if(e>s[0]&&e<s[2]&&t>s[1]&&t<s[3])return n;return null}var e0=Fs/2,t0=Os/2;function hs(i,e,t){let n=Math.cos(i.rot),s=Math.sin(i.rot);return[i.x+e*n+t*s,i.z-e*s+t*n]}function i0(i,e,t){let n=Math.cos(i.rot),s=Math.sin(i.rot),r=e-i.x,o=t-i.z;return[r*n-o*s,r*s+o*n]}var pi=i=>In+(i-1)*Yn;function yc(i){let e=ta[i.tpl].w,t=i.sz*t0,n=i.sz*(t0-Wi-e-.05);return[Math.min(0,i.sx*e0),Math.min(t,n),Math.max(0,i.sx*e0),Math.max(t,n)]}function s0(i,e){let t=ea[0],n=1/0;for(let s of ea){if(Math.sign(i||1)!==s.sx)continue;let r=yc(s),o=e<r[1]?r[1]-e:e>r[3]?e-r[3]:0;o<n&&(n=o,t=s)}return t}var my=["North","East","South","West"];function gy(i,e){let[t,n]=hs({x:0,z:0,rot:i.rot},e.sx,0),s=(Math.atan2(t,-n)*180/Math.PI+360)%360;return my[Math.round(s/90)%4]}var n0=i=>String(i).padStart(2,"0"),zs=[],Zi={};for(let i of pn)for(let e=1;e<=i.floors;e++)for(let t of ea){let n=ta[t.tpl],s={id:`${i.id}-${n0(e)}${n0(t.n)}`,tower:i,floor:e,slot:t,tpl:n,beds:n.beds,interior:n.interior,balcony:n.balcony.area,aspect:t.sx>0?"Garden":"City",facing:gy(i,t)};zs.push(s),Zi[s.id]=s}var na=(i,e)=>zs.filter(t=>t.tower.id===i&&t.floor===e);var Ei=[{id:"water-garden",title:"The water garden",file:"gallery/water-garden.webp"},{id:"garden-axis",title:"Seven towers, one garden",file:"gallery/garden-axis.webp"},{id:"from-above",title:"From above",file:"gallery/from-above.webp"},{id:"evening-walk",title:"The evening walk",file:"gallery/evening-walk.webp"},{id:"gatehouse",title:"The gatehouse",file:"gallery/gatehouse.webp"},{id:"stone-bronze",title:"Limestone and bronze",file:"gallery/stone-bronze.webp"}];function vn(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ht=(i,e,t)=>Math.min(t,Math.max(e,i)),r0=i=>i*i*(3-2*i),zt=class{constructor(e=1){this.p=[],this.n=[],this.uv=[],this.idx=[],this.col=null,this.s=e}_quad(e,t,n,s,r,o,a){let l=this.p.length/3;this.p.push(...e,...t,...n,...s);for(let c=0;c<4;c++)this.n.push(...r);if(this.uv.push(...o),a){this.col||(this.col=new Array(l*3).fill(1));for(let c=0;c<4;c++)this.col.push(a.r,a.g,a.b)}else if(this.col)for(let c=0;c<4;c++)this.col.push(1,1,1);this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,t,n,s,r,o,a,l=""){let c=this.s;return l.includes("+x")||this._quad([s,t,o],[s,t,n],[s,r,n],[s,r,o],[1,0,0],[-o*c,t*c,-n*c,t*c,-n*c,r*c,-o*c,r*c],a),l.includes("-x")||this._quad([e,t,n],[e,t,o],[e,r,o],[e,r,n],[-1,0,0],[n*c,t*c,o*c,t*c,o*c,r*c,n*c,r*c],a),l.includes("+z")||this._quad([e,t,o],[s,t,o],[s,r,o],[e,r,o],[0,0,1],[e*c,t*c,s*c,t*c,s*c,r*c,e*c,r*c],a),l.includes("-z")||this._quad([s,t,n],[e,t,n],[e,r,n],[s,r,n],[0,0,-1],[-s*c,t*c,-e*c,t*c,-e*c,r*c,-s*c,r*c],a),l.includes("+y")||this._quad([e,r,o],[s,r,o],[s,r,n],[e,r,n],[0,1,0],[e*c,-o*c,s*c,-o*c,s*c,-n*c,e*c,-n*c],a),l.includes("-y")||this._quad([e,t,n],[s,t,n],[s,t,o],[e,t,o],[0,-1,0],[e*c,n*c,s*c,n*c,s*c,o*c,e*c,o*c],a),this}rbox(e,t,n,s,r,o,a=0,l){if(!a)return this.box(e-s/2,t-r/2,n-o/2,e+s/2,t+r/2,n+o/2,l);let c=this.p.length/3;this.box(-s/2,t-r/2,-o/2,s/2,t+r/2,o/2,l);let h=Math.cos(a),u=Math.sin(a);for(let d=c;d<this.p.length/3;d++){let f=this.p[d*3],p=this.p[d*3+2];this.p[d*3]=e+f*h+p*u,this.p[d*3+2]=n-f*u+p*h;let v=this.n[d*3],m=this.n[d*3+2];this.n[d*3]=v*h+m*u,this.n[d*3+2]=-v*u+m*h}return this}poly(e,t,n){let s=new Mr(e.map(([c,h])=>new me(c,h))),r=new Co(s),o=r.attributes.position,a=r.index,l=this.p.length/3;for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c);this.p.push(h,t,u),this.n.push(0,1,0),this.uv.push(h*this.s,-u*this.s),n?(this.col||(this.col=new Array(l*3).fill(1)),this.col.push(n.r,n.g,n.b)):this.col&&this.col.push(1,1,1)}for(let c=0;c<a.count;c+=3)this.idx.push(l+a.getX(c),l+a.getX(c+2),l+a.getX(c+1));return r.dispose(),this}ribbon(e,t,n,s){let r=this.p.length/3,o=t/2;for(let a=0;a<e.length;a++){let l=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],h=c[0]-l[0],u=c[1]-l[1],d=Math.hypot(h,u)||1;h/=d,u/=d;let f=-u,p=h,v=[e[a][0]+f*o,e[a][1]+p*o],m=[e[a][0]-f*o,e[a][1]-p*o];this.p.push(v[0],n,v[1],m[0],n,m[1]),this.n.push(0,1,0,0,1,0),this.uv.push(v[0]*this.s,-v[1]*this.s,m[0]*this.s,-m[1]*this.s),s?(this.col||(this.col=new Array(r*3).fill(1)),this.col.push(s.r,s.g,s.b,s.r,s.g,s.b)):this.col&&this.col.push(1,1,1,1,1,1)}for(let a=0;a<e.length-1;a++){let l=r+a*2;this.idx.push(l,l+3,l+1,l,l+2,l+3)}return this}geo(e,t,n){let s=e.index?e.toNonIndexed():e,r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv,l=this.p.length/3,c=new O,h=new lt().getNormalMatrix(t);n&&!this.col&&(this.col=new Array(l*3).fill(1));for(let u=0;u<r.count;u++)c.fromBufferAttribute(r,u).applyMatrix4(t),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(o,u).applyMatrix3(h).normalize(),this.n.push(c.x,c.y,c.z),this.uv.push(a?a.getX(u):0,a?a.getY(u):0),n?this.col.push(n.r,n.g,n.b):this.col&&this.col.push(1,1,1),this.idx.push(l+u);return this}plane(e,t,n,s,r){return this._quad([e,r,s],[n,r,s],[n,r,t],[e,r,t],[0,1,0],[0,0,1,0,1,1,0,1]),this}build(){let e=new Vt;if(e.setAttribute("position",new rt(this.p,3)),e.setAttribute("normal",new rt(this.n,3)),e.setAttribute("uv",new rt(this.uv,2)),this.col){for(;this.col.length<this.p.length;)this.col.push(1);e.setAttribute("color",new rt(this.col,3))}return e.setIndex(this.idx),e.computeBoundingSphere(),e}get empty(){return this.idx.length===0}};function xu(i,e=1.2){let t=new br(i.map(([s,r])=>new O(s,0,r)),!1,"catmullrom",.5),n=Math.max(2,Math.ceil(t.getLength()/e));return t.getSpacedPoints(n).map(s=>[s.x,s.z])}function o0(i,e,t){let n=1/0;for(let s=0;s<i.length-1;s++){let r=i[s][0],o=i[s][1],a=i[s+1][0],l=i[s+1][1],c=a-r,h=l-o,u=Ht(((e-r)*c+(t-o)*h)/(c*c+h*h||1),0,1),d=Math.hypot(e-r-c*u,t-o-h*u);d<n&&(n=d)}return n}function Ur(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[s][0],a=i[s][1],l=i[r][0],c=i[r][1];a>t!=c>t&&e<(l-o)*(t-a)/(c-a)+o&&(n=!n)}return n}var Zt=class{constructor(e,t,n,{shadow:s=!0,receive:r=!0}={}){this.mesh=new ws(e,t,n),this.mesh.count=0,this.mesh.castShadow=s,this.mesh.receiveShadow=r,this._m=new Ve,this._q=new wn,this._e=new ei,this._p=new O,this._s=new O,this._c=new Oe}add(e,t,n,s=1,r=1,o=1,a=0,l){let c=this.mesh.count;return c>=this.mesh.instanceMatrix.count?-1:(this._e.set(0,a,0),this._q.setFromEuler(this._e),this._m.compose(this._p.set(e,t,n),this._q,this._s.set(s,r,o)),this.mesh.setMatrixAt(c,this._m),l!==void 0&&this.mesh.setColorAt(c,l.isColor?l:this._c.set(l)),this.mesh.count=c+1,c)}done(){return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.computeBoundingSphere(),this.mesh}};function us(i,e,t,{srgb:n=!0,aniso:s=16,scale:r=2}={}){let o=document.createElement("canvas");o.width=i*r,o.height=e*r;let a=o.getContext("2d");a.scale(r,r),t(a,i,e);let l=new po(o);return l.wrapS=l.wrapT=Cn,l.anisotropy=s,n&&(l.colorSpace=en),l}var xy=(i,e,t,n)=>`rgb(${Math.round(i*n)},${Math.round(e*n)},${Math.round(t*n)})`;function a0(i,e,t,n,s,r=.06,o=2){for(let a=0;a<n;a++){i.fillStyle=s()>.5?`rgba(255,255,255,${r})`:`rgba(0,0,0,${r})`;let l=1+s()*o;i.fillRect(s()*e,s()*t,l,l)}}function l0(i,e,t=5e3,n=.07,s=2){let r=vn(e);return us(256,256,(o,a,l)=>{o.fillStyle=i,o.fillRect(0,0,a,l),a0(o,a,l,t,r,n,s)})}function _c(i=[206,202,194],e=91,t="rgba(110,104,96,0.6)"){let n=vn(e);return us(256,256,(s,r,o)=>{for(let a=0;a<2;a++)for(let l=0;l<2;l++)s.fillStyle=xy(i[0],i[1],i[2],.96+n()*.07),s.fillRect(l*r/2,a*o/2,r/2,o/2);a0(s,r,o,1500,n,.03),s.fillStyle=t,s.fillRect(0,0,r,2),s.fillRect(0,o/2,r,2),s.fillRect(0,0,2,o),s.fillRect(r/2,0,2,o)})}function bc(i,e){let t=vn(e);return us(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<r;o+=2)for(let a=0;a<s;a+=2)n.fillStyle=t()>.5?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.07)",n.fillRect(a,o,2,2)})}function c0(){let i=vn(101),e=256,t=[];for(let s=0;s<14;s++)t.push({fx:Math.round(i()*9-4.5),fz:Math.round(i()*12-6),ph:i()*6.28,a:.4+i()*.6});let n=(s,r)=>t.reduce((o,a)=>o+a.a*Math.sin(6.2832*(a.fx*s+a.fz*r)/e+a.ph),0);return us(e,e,(s,r,o)=>{let a=s.createImageData(r,o);for(let l=0;l<o;l++)for(let c=0;c<r;c++){let h=n(c+1,l)-n(c-1,l),u=n(c,l+1)-n(c,l-1),d=-h*.9,f=-u*.9,p=1,v=Math.hypot(d,f,p),m=(l*r+c)*4;a.data[m]=(d/v*.5+.5)*255,a.data[m+1]=(f/v*.5+.5)*255,a.data[m+2]=(p/v*.5+.5)*255,a.data[m+3]=255}s.putImageData(a,0,0)},{srgb:!1,scale:1})}function h0(){let i=us(128,128,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,4,t/2,n/2,t/2);s.addColorStop(0,"rgba(0,0,0,0.55)"),s.addColorStop(.55,"rgba(0,0,0,0.28)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},{scale:1});return i.wrapS=i.wrapT=Sn,i}function u0(){let i=us(128,128,(e,t,n)=>{e.clearRect(0,0,t,n),e.filter="blur(10px)",e.fillStyle="rgba(0,0,0,0.6)",e.fillRect(22,22,t-44,n-44)},{scale:1});return i.wrapS=i.wrapT=Sn,i}function d0(){let i=vn(121);return us(256,256,(e,t,n)=>{e.fillStyle="#ece8e1",e.fillRect(0,0,t,n),e.strokeStyle="rgba(150,140,128,0.25)",e.lineWidth=1;for(let s=0;s<9;s++){e.beginPath();let r=i()*t,o=i()*n;e.moveTo(r,o);for(let a=0;a<6;a++)r+=i()*70-20,o+=i()*60-30,e.lineTo(r,o);e.stroke()}})}function f0(){let i=vn(203),e=[["#e9e2d4","#8f80c9","#2f2a28","#c9b48f"],["#e6e9e2","#a7b39c","#4a5a48","#d8c9a8"],["#ece4da","#c98f72","#3a3432","#9aa9b8"]],t=us(768,256,(n,s,r)=>{e.forEach((o,a)=>{let l=a*256;n.fillStyle=o[0],n.fillRect(l,0,256,r);for(let c=0;c<5;c++)n.fillStyle=o[1+c%3],n.globalAlpha=.55+i()*.4,n.beginPath(),c%2?n.ellipse(l+60+i()*136,60+i()*136,30+i()*50,26+i()*44,i()*3,0,7):n.rect(l+24+i()*120,24+i()*120,50+i()*70,40+i()*80),n.fill();n.globalAlpha=1})});return t.wrapS=t.wrapT=Sn,t}function p0(){let e=document.createElement("canvas");e.width=e.height=512*2;let t=e.getContext("2d"),n=vn(4242),s=(v,m,g,_,y,b,S)=>{t.save(),t.translate(v,m),t.rotate(g),t.fillStyle=`rgb(${Math.min(255,Math.round(b*(1+S*.06)))},${Math.round(b)},${Math.round(b*(.9-S*.1))})`,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(_*.2,-y*1.25,_*.75,-y*1.1,_,0),t.bezierCurveTo(_*.75,y*1.1,_*.2,y*1.25,0,0),t.fill(),t.fillStyle="rgba(0,0,0,0.13)",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(_*.2,y*1.25,_*.75,y*1.1,_,0),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,255,0.2)",t.lineWidth=1.2,t.beginPath(),t.moveTo(_*.06,0),t.lineTo(_*.94,0),t.stroke(),t.restore()};for(let v=0;v<4;v++){let m=v%2*512,g=Math.floor(v/2)*512,_=m+512/2,y=g+512/2,b=512/2-26;t.save(),t.beginPath(),t.rect(m+4,g+4,504,504),t.clip();for(let S=0;S<3;S++){let w=[96,158,222][S],x=v<3?5+S+(v===1?1:0):7+S;for(let E=0;E<x;E++){let P=E/x*6.2832+n()*.9+S*.7,C=b*(.62+n()*.38),A=(n()-.5)*.9,D=_+(n()-.5)*40,U=y+(n()-.5)*40,L=v<3?15+n()*6:5,z=[];for(let B=0;B<C;B+=L)P+=A*L/C,D+=Math.cos(P)*L,U+=Math.sin(P)*L,z.push([D,U,P,B/C]);t.strokeStyle=`rgb(${Math.round(w*.62)},${Math.round(w*.56)},${Math.round(w*.46)})`,t.lineWidth=v<3?2.6:2.2,t.beginPath(),t.moveTo(z[0][0],z[0][1]);for(let B of z)t.lineTo(B[0],B[1]);t.stroke();for(let[B,k,$,V]of z)if(v<3)for(let J of[-1,1]){if(n()<.16)continue;let Q=(v===2?26:31)*(1-V*.25)*(.8+n()*.5);s(B,k,$+J*(.7+n()*1.1),Q,Q*(v===2?.3:.36),w*(.84+n()*.3),n()*2-1)}else{t.strokeStyle=`rgb(${Math.round(w*(.8+n()*.3))},${Math.round(w*(.86+n()*.28))},${Math.round(w*.8)})`,t.lineWidth=1.7;for(let J of[-1,1]){let Q=20*(1-V*.4)*(.8+n()*.4),le=$+J*(.75+n()*.3);t.beginPath(),t.moveTo(B,k),t.lineTo(B+Math.cos(le)*Q,k+Math.sin(le)*Q),t.stroke()}}v<3&&s(D,U,P,30,11,w,0)}if(v<3)for(let E=0;E<34+v*6;E++){let P=n()*6.2832,C=Math.sqrt(n())*b*.9,A=22+n()*14;s(_+Math.cos(P)*C,y+Math.sin(P)*C,n()*6.2832,A,A*.36,w*(.84+n()*.3),n()*2-1)}}t.restore()}let r=t.getImageData(0,0,e.width,e.height),o=new Uint8Array(r.data.buffer),a=0,l=0,c=0,h=0;for(let v=0;v<o.length;v+=4)o[v+3]>200&&(a+=o[v],l+=o[v+1],c+=o[v+2],h++);let u=a/h,d=l/h,f=c/h;for(let v=0;v<o.length;v+=4)o[v+3]<48&&(o[v]=u,o[v+1]=d,o[v+2]=f);let p=new En(o,e.width,e.height,fn);return p.colorSpace=en,p.generateMipmaps=!0,p.minFilter=Xn,p.magFilter=Ut,p.anisotropy=8,p.needsUpdate=!0,p.userData.cover=h/(o.length/4),p}var Fr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vy=new ti(-1,1,1,-1,0,1),vu=class extends Vt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},yy=new vu,Ti=class{constructor(e){this._mesh=new ft(yy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _y=`
precision highp float;
varying vec2 vUv;
uniform vec2 tile; uniform float texel; uniform int mode;
#define S(r, g, b) pow(vec3(r, g, b) / 255.0, vec3(2.2))
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// value noise that wraps every per cells
float vn(vec2 x, vec2 per){ vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); vec2 a = mod(i, per), b = mod(i + 1.0, per);
  return mix(mix(h21(a), h21(vec2(b.x, a.y)), f.x), mix(h21(vec2(a.x, b.y)), h21(b), f.x), f.y); }
float fbm(vec2 x, vec2 per){ float a = 0.5, s = 0.0; for (int k = 0; k < 5; k++) { s += a * vn(x, per); x = x * 2.0 + 13.0; per *= 2.0; a *= 0.5; } return s / 0.96875; }
// cells: distance to the nearest point, to the second nearest, and a random number for the nearest
vec3 worley(vec2 x, vec2 per){ vec2 i = floor(x), f = fract(x); float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { vec2 g = vec2(float(a), float(b)); vec2 c = mod(i + g, per); vec2 r = g + h22(c) - f; float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = h21(c + 7.7); } else if (d < d2) d2 = d; }
  return vec3(sqrt(d1), sqrt(d2), id); }
// a row cut into pieces of uneven length: which piece, and how far to its left and right ends (in pieces)
vec3 cut1(float x, float per, float seed, float amt){ float k = floor(x), f = x - k;
  float lo = (h21(vec2(mod(k, per), seed)) - 0.5) * amt, hi = 1.0 + (h21(vec2(mod(k + 1.0, per), seed)) - 0.5) * amt;
  if (f < lo) { hi = lo; lo = -1.0 + (h21(vec2(mod(k - 1.0, per), seed)) - 0.5) * amt; k -= 1.0; }
  else if (f > hi) { lo = hi; hi = 2.0 + (h21(vec2(mod(k + 2.0, per), seed)) - 0.5) * amt; k += 1.0; }
  return vec3(mod(k, per), f - lo, hi - f); }
void surf(vec2 uv, out vec3 col, out float h, out float r);
`,by=`
void main(){
  vec3 c; float h, r;
  if (mode == 0) {
    // colour: four samples per pixel
    vec3 acc = vec3(0.0);
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { surf(vUv + (vec2(float(i), float(j)) - 0.5) * 0.5 * texel, c, h, r); acc += c; }
    gl_FragColor = vec4(acc * 0.25, 1.0);
    return;
  }
  surf(vUv, c, h, r);
  vec3 c2; float hx, hy, r2;
  surf(vUv + vec2(texel, 0.0), c2, hx, r2); surf(vUv + vec2(0.0, texel), c2, hy, r2);
  vec2 g = vec2(hx - h, hy - h) / (texel * tile);
  vec3 n = normalize(vec3(-g, 1.0));
  gl_FragColor = vec4(n.xy * 0.5 + 0.5, clamp(r, 0.0, 1.0), clamp(h * 30.0 + 0.5, 0.0, 1.0));
}`,g0=`
vec4 grass(vec2 uv, float k){
  float b1 = fbm(uv * vec2(512.0, 96.0) * k, vec2(512.0, 96.0) * k);
  float b2 = fbm(uv * vec2(160.0, 48.0) * k + 9.0, vec2(160.0, 48.0) * k);
  vec3 w = worley(uv * 220.0 * k, vec2(220.0 * k));
  float v = 0.5 * b1 + 0.3 * b2 + 0.2 * (1.0 - smoothstep(0.0, 0.7, w.x));
  vec3 c = mix(S(52.0, 90.0, 36.0), S(132.0, 172.0, 80.0), smoothstep(0.22, 0.8, v));
  return vec4(c, v);
}`,My={stone:{tile:[4.2,3.15],size:2048,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      vec2 p = uv * vec2(3.0, 4.0); float row = floor(p.y); p.x += 0.5 * mod(row, 2.0);
      vec2 id = vec2(mod(floor(p.x), 3.0), mod(row, 4.0)), f = fract(p);
      vec2 e = min(f, 1.0 - f) * vec2(1.4, 0.7875); float d = min(e.x, e.y);
      float joint = smoothstep(0.0012, 0.0036, d);
      float a = h21(id + 3.0), b = h21(id + 17.0); vec2 tl = h22(id + 29.0) - 0.5;
      vec2 own = vec2(id.x * 3.0 + id.y * 5.0, id.y * 7.0 + id.x);
      float grain = fbm(uv * vec2(256.0, 192.0) + own, vec2(256.0, 192.0));
      float cloud = fbm(uv * vec2(8.0, 6.0) + own, vec2(8.0, 6.0));
      float bed = fbm(uv * vec2(4.0, 96.0) + own, vec2(4.0, 96.0));
      vec3 w = worley(uv * vec2(128.0, 96.0) + own, vec2(128.0, 96.0));
      float fleck = smoothstep(0.2, 0.06, w.x) * step(0.7, w.z);
      float pit = smoothstep(0.1, 0.03, w.x) * step(w.z, 0.12);
      col = S(221.0, 210.0, 193.0) * (0.955 + 0.07 * a) * mix(vec3(1.0, 1.0, 1.015), vec3(1.025, 1.0, 0.96), b);
      col *= (0.95 + 0.1 * cloud) * (0.97 + 0.06 * bed) * (0.97 + 0.06 * grain);
      col = mix(col, col * vec3(0.88, 0.85, 0.8), fleck * 0.32);
      col *= 1.0 - 0.3 * pit;
      col *= 0.955 + 0.045 * smoothstep(0.0, 0.02, d);
      col = mix(S(158.0, 149.0, 136.0), col, joint);
      h = joint * 0.004 + grain * 0.0005 - pit * 0.0012 + joint * (dot(f - 0.5, tl) * 0.0025 + (a - 0.5) * 0.0012);
      r = mix(0.95, 0.66 + 0.12 * grain - 0.08 * fleck, joint);
    }`},paving:{tile:[2.4,2.4],size:2048,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 6.0, row = mod(floor(y), 6.0), fy = fract(y);
      vec3 c = cut1(uv.x * 3.0 + h21(vec2(row, 5.0)) * 3.0, 3.0, row + 11.0, 0.55);
      vec2 id = vec2(c.x, row);
      float d = min(min(c.y, c.z) * 0.8, min(fy, 1.0 - fy) * 0.4);
      float joint = smoothstep(0.002, 0.005, d);
      float a = h21(id + 1.3), b = h21(id + 8.1);
      vec2 own = id * vec2(3.0, 5.0);
      float grain = fbm(uv * 192.0 + own, vec2(192.0));
      float cloud = fbm(uv * 6.0 + own, vec2(6.0));
      float stain = smoothstep(0.55, 0.8, fbm(uv * 3.0 + 40.0, vec2(3.0)));
      vec3 w = worley(uv * 96.0, vec2(96.0));
      col = S(214.0, 205.0, 190.0) * (0.9 + 0.14 * a) * mix(vec3(1.0), vec3(1.03, 1.0, 0.95), b);
      col *= (0.92 + 0.16 * cloud) * (0.95 + 0.1 * grain);
      col *= 1.0 - 0.12 * stain;
      col = mix(col, col * 0.8, smoothstep(0.16, 0.05, w.x) * step(0.8, w.z) * 0.5);
      col *= 0.9 + 0.1 * smoothstep(0.0, 0.02, d);
      col = mix(S(120.0, 112.0, 100.0), col, joint);
      h = joint * 0.005 + grain * 0.0006 + joint * (a - 0.5) * 0.002;
      r = mix(0.95, 0.8 + 0.12 * grain, joint);
    }`},setts:{tile:[3.2,3.2],size:2048,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 24.0, row = mod(floor(y), 24.0), fy = fract(y);
      vec3 c = cut1(uv.x * 16.0 + 0.5 * mod(row, 2.0), 16.0, row + 3.0, 0.5);
      vec2 id = vec2(c.x, row);
      float d = min(min(c.y, c.z) * 0.2, min(fy, 1.0 - fy) * 0.1333);
      float joint = smoothstep(0.003, 0.008, d), top = smoothstep(0.004, 0.024, d);
      float a = h21(id + 2.0), b = h21(id + 19.0), pink = step(0.72, h21(id + 5.0));
      float grain = fbm(uv * 256.0, vec2(256.0));
      vec3 w = worley(uv * 400.0, vec2(400.0));
      col = mix(S(146.0, 140.0, 136.0), S(190.0, 180.0, 170.0), a) * (0.84 + 0.26 * b);
      col = mix(col, col * vec3(1.1, 0.95, 0.9), pink * 0.6);
      col *= 0.86 + 0.28 * grain;
      col = mix(col, col * mix(0.55, 1.3, step(0.5, w.z)), smoothstep(0.4, 0.1, w.x) * 0.45);
      col *= 0.8 + 0.2 * top;
      col = mix(S(84.0, 78.0, 70.0) * (0.75 + 0.5 * grain), col, joint);
      h = top * 0.012 + joint * 0.004 + grain * 0.0015 + (a - 0.5) * 0.004 * joint;
      r = mix(0.96, 0.6 + 0.28 * grain, joint);
    }`},lawn:{tile:[4.8,4.8],size:2048,glsl:g0+`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float t = fract(uv.x * 4.0), s = mod(floor(uv.x * 4.0), 2.0);
      s = mix(0.5, s, smoothstep(0.0, 0.04, t) * smoothstep(1.0, 0.96, t));
      vec4 g = grass(uv, 1.0);
      col = g.rgb * mix(0.86, 1.1, s) * (0.88 + 0.24 * fbm(uv * 5.0, vec2(5.0)));
      col = mix(col, S(150.0, 150.0, 90.0), smoothstep(0.72, 0.9, fbm(uv * 9.0 + 5.0, vec2(9.0))) * 0.22);
      h = g.a * 0.014;
      r = 0.92;
    }`},yard:{tile:[7,7],size:1024,glsl:g0+`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      vec4 g = grass(uv, 0.5);
      float patchy = fbm(uv * 6.0, vec2(6.0)), bare = smoothstep(0.66, 0.84, fbm(uv * 4.0 + 20.0, vec2(4.0)));
      col = g.rgb * vec3(0.92, 0.9, 0.86) * (0.72 + 0.5 * patchy);
      col = mix(col, S(112.0, 100.0, 74.0) * (0.8 + 0.4 * g.a), bare * 0.7);
      h = g.a * 0.02 * (1.0 - bare * 0.7);
      r = 0.95;
    }`},asphalt:{tile:[4,4],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      vec3 w = worley(uv * 200.0, vec2(200.0));
      float agg = smoothstep(0.5, 0.15, w.x);
      float grain = fbm(uv * 256.0, vec2(256.0));
      float patchy = fbm(uv * 4.0, vec2(4.0)), p2 = fbm(uv * 10.0 + 3.0, vec2(10.0));
      vec3 base = S(64.0, 66.0, 71.0);
      col = base * (0.82 + 0.3 * grain) * (0.86 + 0.28 * patchy);
      col = mix(col, col * mix(1.55, 0.7, w.z), agg * 0.5);
      vec3 w2 = worley(uv * 3.0 + 0.5 * fbm(uv * 8.0, vec2(8.0)), vec2(3.0));
      float crack = smoothstep(0.03, 0.0, w2.y - w2.x) * step(0.45, p2);
      col = mix(col, base * 0.42, crack * 0.8);
      h = agg * 0.002 + grain * 0.0012 - crack * 0.004;
      r = clamp(0.9 + 0.08 * grain - 0.25 * crack - 0.12 * smoothstep(0.6, 0.8, p2), 0.5, 1.0);
    }`},flags:{tile:[4.8,4.8],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 8.0, row = mod(floor(y), 8.0), fy = fract(y);
      float x = uv.x * 8.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 8.0), row);
      float d = min(min(fx, 1.0 - fx), min(fy, 1.0 - fy)) * 0.6;
      float joint = smoothstep(0.003, 0.007, d);
      float a = h21(id + 6.0), grain = fbm(uv * 256.0, vec2(256.0));
      vec3 w = worley(uv * 300.0, vec2(300.0));
      float stain = smoothstep(0.5, 0.85, fbm(uv * 5.0 + 11.0, vec2(5.0)));
      col = S(163.0, 159.0, 150.0) * (0.9 + 0.16 * a) * (0.9 + 0.2 * grain) * (1.0 - 0.14 * stain);
      col = mix(col, col * mix(0.7, 1.25, step(0.5, w.z)), smoothstep(0.35, 0.1, w.x) * 0.3);
      col = mix(S(92.0, 90.0, 84.0), col, joint);
      h = joint * 0.004 + grain * 0.0008 + (a - 0.5) * 0.003 * joint;
      r = mix(0.96, 0.86 + 0.1 * grain, joint);
    }`},pavers:{tile:[1.6,1.6],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 16.0, row = mod(floor(y), 16.0), fy = fract(y);
      float x = uv.x * 8.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 8.0), row);
      float d = min(min(fx, 1.0 - fx) * 0.2, min(fy, 1.0 - fy) * 0.1);
      float joint = smoothstep(0.002, 0.005, d), top = smoothstep(0.002, 0.012, d);
      float a = h21(id + 4.0), b = h21(id + 21.0), grain = fbm(uv * 192.0, vec2(192.0));
      col = S(176.0, 112.0, 84.0) * (0.76 + 0.36 * a);
      col = mix(col, S(124.0, 82.0, 72.0), step(0.8, b) * 0.6);
      col *= 0.88 + 0.24 * grain;
      col = mix(S(150.0, 130.0, 104.0) * (0.8 + 0.3 * grain), col, joint);
      h = top * 0.004 + joint * 0.003 + grain * 0.0008;
      r = mix(0.97, 0.82 + 0.12 * grain, joint);
    }`},gravel:{tile:[3,3],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      vec3 w = worley(uv * 110.0, vec2(110.0)), w2 = worley(uv * 300.0 + 5.0, vec2(300.0));
      float peb = smoothstep(0.02, 0.22, w.y - w.x);
      vec3 tint = mix(S(172.0, 164.0, 150.0), S(222.0, 214.0, 198.0), w.z);
      tint = mix(tint, S(120.0, 116.0, 112.0), step(0.82, fract(w.z * 91.7)));
      vec3 grit = mix(S(134.0, 127.0, 114.0), S(180.0, 171.0, 156.0), w2.z) * (0.7 + 0.4 * (1.0 - w2.x));
      col = mix(grit * 0.8, tint * (0.86 + 0.22 * (1.0 - w.x)), peb);
      h = peb * 0.012 * (1.0 - w.x * w.x) + (1.0 - w2.x) * 0.002;
      r = 0.8 + 0.15 * w.z;
    }`},soil:{tile:[3,3],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      vec3 w = worley(uv * 60.0, vec2(60.0)), w2 = worley(uv * 150.0 + 3.0, vec2(150.0));
      float n = fbm(uv * 8.0, vec2(8.0));
      vec3 leafc = mix(S(46.0, 66.0, 32.0), S(100.0, 126.0, 60.0), w.z);
      vec3 mulch = mix(S(66.0, 52.0, 38.0), S(104.0, 86.0, 60.0), w2.z);
      float cover = smoothstep(0.38, 0.58, n + (w.z - 0.5) * 0.3);
      col = mix(mulch * (0.65 + 0.5 * (1.0 - w2.x)), leafc * (0.55 + 0.65 * (1.0 - w.x)), cover);
      h = mix((1.0 - w2.x) * 0.01, (1.0 - w.x) * 0.03, cover);
      r = 0.95;
    }`},timber:{tile:[1.2,1.2],size:1024,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 8.0, bi = mod(floor(y), 8.0), fy = fract(y);
      float a = h21(vec2(bi, 3.0)), b = h21(vec2(bi, 9.0));
      float warp = fbm(vec2(uv.x * 3.0 + bi * 5.0, uv.y * 16.0), vec2(3.0, 16.0));
      float rings = fbm(vec2(uv.x * 4.0 + bi * 3.0, uv.y * 192.0 + warp * 8.0), vec2(4.0, 192.0));
      float fine = fbm(vec2(uv.x * 16.0 + bi * 7.0, uv.y * 512.0), vec2(16.0, 512.0));
      col = S(164.0, 116.0, 76.0) * (0.8 + 0.32 * a) * mix(vec3(1.0), vec3(1.05, 0.98, 0.9), b);
      col *= (0.78 + 0.44 * rings) * (0.92 + 0.16 * fine);
      float gap = smoothstep(0.0, 0.035, min(fy, 1.0 - fy));
      col = mix(vec3(0.02, 0.014, 0.01), col, gap);
      h = gap * 0.01 + rings * 0.0006 + fine * 0.0004 + smoothstep(0.0, 0.12, min(fy, 1.0 - fy)) * 0.0015;
      r = mix(0.9, 0.6 + 0.22 * fine, gap);
    }`},oak:{tile:[2.4,2.4],size:2048,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 12.0, row = mod(floor(y), 12.0), fy = fract(y);
      vec3 c = cut1(uv.x * 2.0 + h21(vec2(row, 1.0)) * 2.0, 2.0, row + 5.0, 0.6); vec2 id = vec2(c.x, row);
      float a = h21(id + 2.0), b = h21(id + 13.0);
      float warp = fbm(vec2(uv.x * 4.0 + id.x * 3.0 + id.y * 5.0, uv.y * 24.0), vec2(4.0, 24.0));
      float rings = fbm(vec2(uv.x * 3.0 + id.y * 7.0 + id.x * 11.0, uv.y * 288.0 + warp * 9.0), vec2(3.0, 288.0));
      float fine = fbm(vec2(uv.x * 24.0 + id.y * 3.0, uv.y * 768.0), vec2(24.0, 768.0));
      col = S(206.0, 184.0, 152.0) * (0.86 + 0.22 * a) * mix(vec3(1.0), vec3(1.04, 0.99, 0.92), b);
      col *= (0.84 + 0.3 * rings) * (0.94 + 0.12 * fine);
      float d = min(min(c.y, c.z) * 1.2, min(fy, 1.0 - fy) * 0.2);
      float edge = smoothstep(0.0006, 0.002, d);
      col = mix(S(92.0, 68.0, 44.0), col, 0.55 + 0.45 * edge);
      h = edge * 0.0012 + rings * 0.00015;
      r = mix(0.7, 0.42 + 0.16 * fine + 0.1 * rings, edge);
    }`},brickwork:{tile:[2.7,2.7],size:2048,data:!0,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 36.0, row = mod(floor(y), 36.0), fy = fract(y);
      float x = uv.x * 12.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 12.0), row);
      float d = min(min(fx, 1.0 - fx) * 0.225, min(fy, 1.0 - fy) * 0.075);
      float brick = smoothstep(0.004, 0.007, d);
      float a = h21(id + 2.0), b = h21(id + 31.0);
      float grain = fbm(uv * 256.0, vec2(256.0)), cloud = fbm(uv * 5.0, vec2(5.0));
      float tone = 0.5 + (a - 0.5) * 0.6 + (grain - 0.5) * 0.25 + (cloud - 0.5) * 0.3 - step(0.9, b) * 0.24;
      col = vec3(clamp(tone, 0.0, 1.0), 1.0 - brick, smoothstep(0.5, 0.8, fbm(uv * 3.0 + 7.0, vec2(3.0))));
      h = brick * 0.004 + grain * 0.0008 * brick + (a - 0.5) * 0.001 * brick;
      r = mix(0.97, 0.88, brick);
    }`},rooftile:{tile:[2.4,2.4],size:1024,data:!0,glsl:`
    void surf(vec2 uv, out vec3 col, out float h, out float r){
      float y = uv.y * 8.0, row = mod(floor(y), 8.0), fy = fract(y);
      float x = uv.x * 12.0 + 0.5 * mod(row, 2.0), fx = fract(x); vec2 id = vec2(mod(floor(x), 12.0), row);
      float a = h21(id + 4.0);
      float gap = 1.0 - smoothstep(0.0, 0.05, min(fx, 1.0 - fx));
      float line = smoothstep(0.88, 1.0, fy);
      float grain = fbm(uv * 128.0, vec2(128.0)), cloud = fbm(uv * 4.0, vec2(4.0));
      float tone = 0.5 + (a - 0.5) * 0.55 + (grain - 0.5) * 0.2 + (cloud - 0.5) * 0.3;
      col = vec3(clamp(tone, 0.0, 1.0), max(gap * 0.7, line), smoothstep(0.58, 0.85, fbm(uv * 6.0 + 3.0, vec2(6.0))));
      h = (1.0 - fy) * 0.016 - gap * 0.004 + grain * 0.001 + (a - 0.5) * 0.002;
      r = 0.84 + 0.12 * grain;
    }`}},Sy="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",yu=new WeakMap;function x0(i,{low:e=!1}={}){if(yu.has(i))return yu.get(i);let t={},n=new Ti(null),s=i.capabilities.getMaxAnisotropy(),r=i.capabilities.maxTextureSize,o=i.getRenderTarget(),a=(l,c)=>new At(l,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:Xn,magFilter:Ut,wrapS:Cn,wrapT:Cn,anisotropy:s,colorSpace:c?en:qn});for(let[l,c]of Object.entries(My)){let h=Math.min(r,e?c.size/2:c.size),u=c.data?h:h/2,d=new Ft({vertexShader:Sy,fragmentShader:_y+c.glsl+by,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tile:{value:new me(c.tile[0],c.tile[1])},texel:{value:1/h},mode:{value:0}}}),f=a(h,!c.data),p=a(u,!1);n.material=d,i.setRenderTarget(f),n.render(i),d.uniforms.mode.value=1,d.uniforms.texel.value=1/u,i.setRenderTarget(p),n.render(i),d.dispose(),t[l]={map:f.texture,nrm:p.texture,tile:c.tile}}return i.setRenderTarget(o),n.dispose(),yu.set(i,t),t}function Nn(i,e,t=e.tile){e.map.repeat.set(1/t[0],1/t[1]),e.nrm.repeat.set(1/t[0],1/t[1]),i.map=e.map,i.normalMap=e.nrm,i.roughness=1;let n=i.onBeforeCompile,s=i.customProgramCacheKey();return i.customProgramCacheKey=()=>s+"|surface",i.onBeforeCompile=(r,o)=>{n.call(i,r,o),r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness;
	vec4 nrmT = texture2D( normalMap, vNormalMapUv );
	roughnessFactor = clamp( roughnessFactor * nrmT.b, 0.04, 1.0 );`).replace("#include <normal_fragment_maps>",`vec3 mapN = vec3( nrmT.xy * 2.0 - 1.0, 0.0 );
	mapN.xy *= normalScale;
	mapN.z = sqrt( max( 1.0 - dot( mapN.xy, mapN.xy ), 0.04 ) );
	normal = normalize( tbn * mapN );`)},i.needsUpdate=!0,i}var Un={amb:new Oe().setRGB(.4,.52,.72),sun:new Oe().setRGB(.5,.45,.37)},ia=i=>.12+.064/Math.pow(1.36-1.2*i,1.5),Mc=`
  float airPhase(float c){ return 0.12 + 0.064 / pow(1.36 - 1.2 * c, 1.5); }
  vec3 airCol(float c, vec3 amb, vec3 sunC){ return amb + sunC * airPhase(c); }
`,sa=Un.amb.clone().add(Un.sun.clone().multiplyScalar(ia(0)));var v0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Bs={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},ks={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Hs={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Sc=class extends Fr{constructor(){super(),this._edgesRT=new At(1,1,{depthBuffer:!1,type:kt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new At(1,1,{depthBuffer:!1,type:kt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new hn,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Ut,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new hn,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Nt,this._searchTexture.minFilter=Nt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=zn.clone(Bs.uniforms),this._materialEdges=new Ft({defines:Object.assign({},Bs.defines),uniforms:this._uniformsEdges,vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader}),this._uniformsWeights=zn.clone(ks.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Ft({defines:Object.assign({},ks.defines),uniforms:this._uniformsWeights,vertexShader:ks.vertexShader,fragmentShader:ks.fragmentShader}),this._uniformsBlend=zn.clone(Hs.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Ft({uniforms:this._uniformsBlend,vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader}),this._fsQuad=new Ti(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var ra={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new me},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ve},cameraProjectionMatrixInverse:{value:new Ve},cameraWorldMatrix:{value:new Ve},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},oa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},wc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function y0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=wy(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new O(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new En(s,e,e);return r.wrapS=Cn,r.wrapT=Cn,r.needsUpdate=!0,r}function wy(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var aa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_u(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new me},cameraProjectionMatrixInverse:{value:new Ve},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function _u(i,e,t){let n=Ey(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Ey(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new O(Math.cos(r),Math.sin(r),o))}return n}var Ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,v=t-f,m,g;p>v?(m=1,g=0):(m=0,g=1);let _=p-m+h,y=v-g+h,b=p-1+2*h,S=v-1+2*h,w=l&255,x=c&255,E=this.perm[w+this.perm[x]]%12,P=this.perm[w+m+this.perm[x+g]]%12,C=this.perm[w+1+this.perm[x+1]]%12,A=.5-p*p-v*v;A<0?n=0:(A*=A,n=A*A*this._dot(this.grad3[E],p,v));let D=.5-_*_-y*y;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[P],_,y));let U=.5-b*b-S*S;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[C],b,S)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,v=h-p,m=u-p,g=d-p,_=e-v,y=t-m,b=n-g,S,w,x,E,P,C;_>=y?y>=b?(S=1,w=0,x=0,E=1,P=1,C=0):_>=b?(S=1,w=0,x=0,E=1,P=0,C=1):(S=0,w=0,x=1,E=1,P=0,C=1):y<b?(S=0,w=0,x=1,E=0,P=1,C=1):_<b?(S=0,w=1,x=0,E=0,P=1,C=1):(S=0,w=1,x=0,E=1,P=1,C=0);let A=_-S+f,D=y-w+f,U=b-x+f,L=_-E+2*f,z=y-P+2*f,B=b-C+2*f,k=_-1+3*f,$=y-1+3*f,V=b-1+3*f,J=h&255,Q=u&255,le=d&255,Ie=this.perm[J+this.perm[Q+this.perm[le]]]%12,ne=this.perm[J+S+this.perm[Q+w+this.perm[le+x]]]%12,ge=this.perm[J+E+this.perm[Q+P+this.perm[le+C]]]%12,Te=this.perm[J+1+this.perm[Q+1+this.perm[le+1]]]%12,Y=.6-_*_-y*y-b*b;Y<0?s=0:(Y*=Y,s=Y*Y*this._dot3(this.grad3[Ie],_,y,b));let W=.6-A*A-D*D-U*U;W<0?r=0:(W*=W,r=W*W*this._dot3(this.grad3[ne],A,D,U));let de=.6-L*L-z*z-B*B;de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[ge],L,z,B));let fe=.6-k*k-$*$-V*V;return fe<0?a=0:(fe*=fe,a=fe*fe*this._dot3(this.grad3[Te],k,$,V)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,v=(e+t+n+s)*l,m=Math.floor(e+v),g=Math.floor(t+v),_=Math.floor(n+v),y=Math.floor(s+v),b=(m+g+_+y)*c,S=m-b,w=g-b,x=_-b,E=y-b,P=e-S,C=t-w,A=n-x,D=s-E,U=P>C?32:0,L=P>A?16:0,z=C>A?8:0,B=P>D?4:0,k=C>D?2:0,$=A>D?1:0,V=U+L+z+B+k+$,J=o[V][0]>=3?1:0,Q=o[V][1]>=3?1:0,le=o[V][2]>=3?1:0,Ie=o[V][3]>=3?1:0,ne=o[V][0]>=2?1:0,ge=o[V][1]>=2?1:0,Te=o[V][2]>=2?1:0,Y=o[V][3]>=2?1:0,W=o[V][0]>=1?1:0,de=o[V][1]>=1?1:0,fe=o[V][2]>=1?1:0,xe=o[V][3]>=1?1:0,We=P-J+c,q=C-Q+c,we=A-le+c,Ze=D-Ie+c,je=P-ne+2*c,ht=C-ge+2*c,qe=A-Te+2*c,yt=D-Y+2*c,bt=P-W+3*c,tt=C-de+3*c,on=A-fe+3*c,Kt=D-xe+3*c,Z=P-1+4*c,an=C-1+4*c,Pt=A-1+4*c,Lt=D-1+4*c,De=m&255,Dt=g&255,Ke=_&255,Je=y&255,I=a[De+a[Dt+a[Ke+a[Je]]]]%32,T=a[De+J+a[Dt+Q+a[Ke+le+a[Je+Ie]]]]%32,ee=a[De+ne+a[Dt+ge+a[Ke+Te+a[Je+Y]]]]%32,be=a[De+W+a[Dt+de+a[Ke+fe+a[Je+xe]]]]%32,he=a[De+1+a[Dt+1+a[Ke+1+a[Je+1]]]]%32,Ae=.6-P*P-C*C-A*A-D*D;Ae<0?h=0:(Ae*=Ae,h=Ae*Ae*this._dot4(r[I],P,C,A,D));let Le=.6-We*We-q*q-we*we-Ze*Ze;Le<0?u=0:(Le*=Le,u=Le*Le*this._dot4(r[T],We,q,we,Ze));let re=.6-je*je-ht*ht-qe*qe-yt*yt;re<0?d=0:(re*=re,d=re*re*this._dot4(r[ee],je,ht,qe,yt));let se=.6-bt*bt-tt*tt-on*on-Kt*Kt;se<0?f=0:(se*=se,f=se*se*this._dot4(r[be],bt,tt,on,Kt));let Re=.6-Z*Z-an*an-Pt*Pt-Lt*Lt;return Re<0?p=0:(Re*=Re,p=Re*Re*this._dot4(r[he],Z,an,Pt,Lt)),27*(h+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Or=class i extends Fr{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=y0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new At(this.width,this.height,{type:kt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ft({defines:Object.assign({},ra.defines),uniforms:zn.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Do,this.normalMaterial.blending=Tn,this.pdMaterial=new Ft({defines:Object.assign({},aa.defines),uniforms:zn.clone(aa.uniforms),vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ft({defines:Object.assign({},oa.defines),uniforms:zn.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,blending:Tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ft({uniforms:zn.clone(Ec.uniforms),vertexShader:Ec.vertexShader,fragmentShader:Ec.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ko,blendDst:Cs,blendEquation:On,blendSrcAlpha:Bo,blendDstAlpha:Cs,blendEquationAlpha:On}),this.blendMaterial=new Ft({uniforms:zn.clone(wc.uniforms),vertexShader:wc.vertexShader,fragmentShader:wc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:_i,blendSrc:ko,blendDst:Cs,blendEquation:On,blendSrcAlpha:Bo,blendDstAlpha:Cs,blendEquationAlpha:On}),this._fsQuad=new Ti(null),this._originalClearColor=new Oe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Pn;s.format=di,s.type=Vi,this.normalRenderTarget=new At(this.width,this.height,{minFilter:Nt,magFilter:Nt,type:kt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_u(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Tn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Tc,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new En(s,e,e,fn,dn);return r.wrapS=Cn,r.wrapT=Cn,r.needsUpdate=!0,r}};Or.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};ot.tonemapping_pars_fragment=ot.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { return color / ( 1.0 + max( color.r, max( color.g, color.b ) ) ); }");var Ty="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Rc=`
  vec3 enc(vec3 c){ return c / (1.0 + max(c.r, max(c.g, c.b))); }
  vec3 dec(vec3 e){ return e / max(1.0 - max(e.r, max(e.g, e.b)), 0.004); }
`,Ay=`
  varying vec2 vUv; uniform sampler2D tSample, tAO, tAO2; uniform highp sampler2D tDepth; uniform highp sampler2DShadow tSunShadow;
  uniform float aoAmount, ao2Amount;
  uniform mat4 uProjInv, uCamWorld, uShadowM;
  uniform vec3 uSunDir, uAirAmb, uAirSun;
  uniform vec4 uFog;      // thickness per metre at the ground, height it thins over, distance it starts at, on or off
  uniform vec4 uShaft;    // strength per metre, reach in metres, steps, a new offset for every sample
  ${Rc}
  ${Mc}
  float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main(){
    vec3 c = dec(texture2D(tSample, vUv).rgb);
    float ao = mix(1.0, texture2D(tAO, vUv).r, aoAmount) * mix(1.0, texture2D(tAO2, vUv).r, ao2Amount);
    // occlusion belongs to the sky light, so it bites less where the sun is full on a surface
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float occ = mix(ao, 1.0, 0.42 * smoothstep(0.55, 1.5, lum));
    // light that does get into a crevice has bounced off the walls: it comes out a little warmer
    c *= mix(vec3(occ), pow(vec3(occ), vec3(0.86, 1.0, 1.14)), 0.5);
    if (uFog.w > 0.5) {
      float z = texture2D(tDepth, vUv).r;
      vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v /= v.w;
      vec3 C = uCamWorld[3].xyz, D = (uCamWorld * v).xyz - C;
      float L = length(D); D /= L;
      float cs = dot(D, uSunDir);
      if (z < 0.999999) {
        // the sky has its own air painted in; everything else is seen through the veil
        float s0 = min(uFog.z, L), k = D.y / uFog.y;
        float a = exp(-max(C.y + D.y * s0, -4.0) / uFog.y), b = exp(-max(C.y + D.y * L, -4.0) / uFog.y);
        float T = exp(-max(uFog.x * (abs(k) > 1e-4 ? (a - b) / k : (L - s0) * a), 0.0));
        // far out everything is air, so the land meets the sky without an edge
        T *= 1.0 - smoothstep(650.0, 1300.0, L);
        c = c * T + airCol(cs, uAirAmb, uAirSun) * (1.0 - T);
      }
      float reach = min(L, uShaft.y), ds = reach / uShaft.z, j = fract(ign(gl_FragCoord.xy) + uShaft.w), lit = 0.0;
      for (int i = 0; i < 24; i++) {
        if (float(i) >= uShaft.z) break;
        vec3 q = C + D * ((float(i) + j) * ds);
        vec4 sc = uShadowM * vec4(q, 1.0); vec3 p = sc.xyz / sc.w;
        float vis = 1.0;
        if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0 && p.z < 1.0) vis = texture(tSunShadow, vec3(p.xy, p.z - 0.0006));
        lit += vis * exp(-max(q.y, 0.0) / 80.0);
      }
      // sunlit air glows most looking towards the sun, so the shafts show against the light and fade side on
      c += uAirSun * (uShaft.x * lit * ds * (0.1 + 0.09 / pow(1.36 - 1.2 * cs, 1.5)));
    }
    // the average is kept in scene light, so the penumbras and the sky's shadows add up the way light does
    gl_FragColor = vec4(min(c, vec3(48.0)), 1.0);
  }`,Ry=`
  varying vec2 vUv; uniform sampler2D tCur, tPrev; uniform highp sampler2D tDepth;
  uniform mat4 uProjInv, uCamWorld, uVP, uPrevVP; uniform float w, taa, keep; uniform vec2 res;
  ${Rc}
  // the history is read with a sharp (Catmull-Rom) filter, so being moved a part of a pixel each frame does not blur it
  vec3 history(vec2 uv){
    vec2 sp = uv * res, t1 = floor(sp - 0.5) + 0.5, f = sp - t1;
    vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f);
    vec2 w12 = w1 + w2, t0 = (t1 - 1.0) / res, t3 = (t1 + 2.0) / res, t12 = (t1 + w2 / w12) / res;
    vec3 r = texture2D(tPrev, vec2(t12.x, t0.y)).rgb * (w12.x * w0.y) + texture2D(tPrev, vec2(t0.x, t12.y)).rgb * (w0.x * w12.y)
      + texture2D(tPrev, t12).rgb * (w12.x * w12.y) + texture2D(tPrev, vec2(t3.x, t12.y)).rgb * (w3.x * w12.y) + texture2D(tPrev, vec2(t12.x, t3.y)).rgb * (w12.x * w3.y);
    return max(r / (w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y), vec3(0.0));
  }
  void main(){
    vec3 c = texture2D(tCur, vUv).rgb;
    if (taa < 0.5) { gl_FragColor = vec4(mix(texture2D(tPrev, vUv).rgb, c, w), 1.0); return; }
    vec2 px = 1.0 / res;
    // the nearest thing in the pixel's surroundings decides how it moved, so the edge of a tower moves with the tower
    float z = 1.0; vec2 zo = vec2(0.0);
    vec3 m1 = vec3(0.0), m2 = vec3(0.0), lo = vec3(1e4), hi = vec3(-1e4);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      float d = texture2D(tDepth, vUv + o * px).r; if (d < z) { z = d; zo = o; }
      vec3 s = enc(texture2D(tCur, vUv + o * px).rgb);
      m1 += s; m2 += s * s; lo = min(lo, s); hi = max(hi, s);
    }
    vec4 v = uProjInv * vec4((vUv + zo * px) * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v /= v.w;
    vec4 wp = uCamWorld * v, a = uVP * wp, b = uPrevVP * wp;
    vec2 vel = (a.xy / a.w - b.xy / b.w) * 0.5, puv = vUv - vel;
    vec3 mu = m1 / 9.0, sg = sqrt(max(m2 / 9.0 - mu * mu, vec3(0.0)));
    lo = max(lo, mu - 1.3 * sg); hi = min(hi, mu + 1.3 * sg);
    vec3 h = clamp(enc(history(puv)), lo, hi);
    float ok = keep * step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0) * step(0.0, b.w);
    // a pixel moving fast across the screen leans more on the new frame
    float fresh = mix(1.0, clamp(0.09 + length(vel * res) * 0.012, 0.09, 0.3), ok);
    gl_FragColor = vec4(dec(mix(h, enc(c), fresh)), 1.0);
  }`,_0={down:`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float knee;
    ${Rc}
    vec3 pick(vec2 o){ vec3 c = texture2D(tMap, vUv + o * px).rgb; if (knee > 0.0) { float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c *= smoothstep(knee, knee * 2.4, l); c = min(c, vec3(8.0)); } return c; }
    void main(){
      vec3 a = pick(vec2(-2,2)), b = pick(vec2(0,2)), c = pick(vec2(2,2)), d = pick(vec2(-2,0)), e = pick(vec2(0,0)), f = pick(vec2(2,0));
      vec3 g = pick(vec2(-2,-2)), h = pick(vec2(0,-2)), i = pick(vec2(2,-2)), j = pick(vec2(-1,1)), k = pick(vec2(1,1)), l = pick(vec2(-1,-1)), m = pick(vec2(1,-1));
      gl_FragColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
    }`,up:`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
    void main(){
      vec3 s = texture2D(tMap, vUv).rgb * 4.0;
      s += (texture2D(tMap, vUv + vec2(px.x, 0.0)).rgb + texture2D(tMap, vUv - vec2(px.x, 0.0)).rgb + texture2D(tMap, vUv + vec2(0.0, px.y)).rgb + texture2D(tMap, vUv - vec2(0.0, px.y)).rgb) * 2.0;
      s += texture2D(tMap, vUv + px).rgb + texture2D(tMap, vUv - px).rgb + texture2D(tMap, vUv + vec2(px.x, -px.y)).rgb + texture2D(tMap, vUv + vec2(-px.x, px.y)).rgb;
      gl_FragColor = vec4(s / 16.0, 1.0);
    }`},Cy=`
  varying vec2 vUv;
  uniform sampler2D tAccum, tOver, tGlow;
  uniform vec2 px; uniform float spread, glowAmount, exposure, vignette, saturation, contrast, neutral, sharpen, grain, seed, overOn, agx, split, grainOn, cine, vibrance, rain, rainT;
  uniform vec3 lift, tint;
  #include <common>
  #include <tonemapping_pars_fragment>
  ${Rc}
  vec3 shade(vec2 uv){
    vec3 c = texture2D(tAccum, uv).rgb;
    if (overOn > 0.5) { vec4 o = texture2D(tOver, uv); c = mix(c, dec(o.rgb / max(o.a, 0.001)), o.a); }
    vec3 gl = texture2D(tGlow, uv).rgb;
    c += gl * glowAmount * vec3(1.1, 1.0, 0.86);        // the glow round bright things runs a little warm, as it does on film
    c += gl * glowAmount * cine * vec3(0.5, 0.1, 0.02);  // and on film the brightest lights bleed red into what is next to them
    c *= exposure;
    if (neutral > 0.5) return NeutralToneMapping(c);
    // two film curves: ACES for the warm, punchy highlights, AgX for a longer toe and truer colour in the shade
    c = mix(ACESFilmicToneMapping(c), AgXToneMapping(c), agx);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, saturation) * tint;
    // contrast as an S curve in display space: it pivots on mid grey and keeps 0 and 1 where they are, so the
    // shade gets deeper without ever being cut to flat black
    vec3 v = pow(max(c, 0.0), vec3(1.0 / 2.2));
    v = mix(v, v * v * (3.0 - 2.0 * v), clamp((contrast - 1.0) * 2.0, 0.0, 1.0));
    c = pow(v, vec3(2.2));
    // The cinema grade, as curves on each colour. Red gets a steeper curve and blue a flatter one, so the shade
    // drifts to teal and the lights to amber while mid grey stays grey; then a film toe and shoulder: blacks sit a
    // touch above zero and the lights roll off instead of cutting; and the strongest lights and deepest shade
    // lose a little colour, as they do on print stock.
    if (cine > 0.0) {
      vec3 g = pow(max(c, 0.0), vec3(1.0 / 2.2));
      vec3 bend = (g - 0.5) * 4.0 * g * (1.0 - g);
      g += bend * vec3(0.085, 0.01, -0.075) * cine;
      g = mix(g, 0.016 + 0.988 * g - 0.03 * g * g * g, cine);
      float gl2 = dot(g, vec3(0.2126, 0.7152, 0.0722));
      g = mix(vec3(gl2), g, 1.0 + cine * (0.1 - 0.2 * smoothstep(0.78, 1.0, gl2) - 0.14 * (1.0 - smoothstep(0.0, 0.12, gl2))));
      c = pow(clamp(g, 0.0, 1.0), vec3(2.2));
    }
    // Vibrance: colour is pushed away from grey most where it is weak, and hardly at all where it is already
    // strong, so stone, lawns, sky and water come up without brick, flowers or car paint turning garish.
    if (vibrance > 0.0) {
      vec3 g = pow(max(c, 0.0), vec3(1.0 / 2.2));
      float mx = max(g.r, max(g.g, g.b)), mn = min(g.r, min(g.g, g.b));
      float gl3 = dot(g, vec3(0.2126, 0.7152, 0.0722));
      // (what is all but grey, like stone and paving in shade, is left nearly alone, or it would turn pink)
      float weak = (1.0 - smoothstep(0.05, 0.62, mx - mn)) * (0.35 + 0.65 * smoothstep(0.04, 0.2, mx - mn));
      g = mix(vec3(gl3), g, 1.0 + vibrance * (0.25 + 0.75 * weak));
      c = pow(clamp(g, 0.0, 1.0), vec3(2.2));
    }
    // the shade leans to blue and the lights to gold
    c *= mix(vec3(1.0), mix(vec3(0.9, 1.0, 1.13), vec3(1.07, 1.0, 0.92), smoothstep(0.02, 0.55, l)), split);
    // a little cool light left in the deepest blacks, the way a camera sees haze in front of everything
    c += lift * (1.0 - smoothstep(0.0, 0.35, l)) * (1.0 - c);
    return max(c, 0.0);
  }
  void main(){
    // each screen pixel is the mean of four tone mapped sub-samples of the larger picture
    vec2 d = px * spread;
    vec3 c = 0.25 * (shade(vUv + d * vec2(-1.0, -1.0)) + shade(vUv + d * vec2(1.0, -1.0)) + shade(vUv + d * vec2(-1.0, 1.0)) + shade(vUv + d * vec2(1.0, 1.0)));
    if (cine > 0.0) {
      // a lens does not bring all colours to quite the same place: a trace of red and blue fringe out at the corners
      vec2 off = (vUv - 0.5) * dot(vUv - 0.5, vUv - 0.5) * 0.006 * cine;
      c.r = mix(c.r, shade(vUv + off).r, 0.8); c.b = mix(c.b, shade(vUv - off).b, 0.8);
    }
    if (sharpen > 0.0) {
      vec3 a = shade(vUv + vec2(px.x, 0.0)), b = shade(vUv - vec2(px.x, 0.0)), e = shade(vUv + vec2(0.0, px.y)), f = shade(vUv - vec2(0.0, px.y));
      vec3 lo = min(c, min(min(a, b), min(e, f))), hi = max(c, max(max(a, b), max(e, f)));
      c = clamp(c + (c - 0.25 * (a + b + e + f)) * sharpen, lo, hi);
    }
    if (rain > 0.0) {
      // rain: three sheets of fine slanting streaks at different distances, falling past the lens
      float fall = 0.0;
      for (int i = 0; i < 3; i++) {
        float fi = float(i), sc = 1.0 - fi * 0.24;
        vec2 p = gl_FragCoord.xy; p.x += p.y * 0.09; p /= vec2(11.0, 150.0) * sc;
        p.y += rainT * (7.0 + fi * 2.2) + fi * 3.7;
        vec2 id = floor(p), f = fract(p);
        float hh = rand(id * 1.31 + fi * 17.0), at = 0.2 + 0.6 * rand(id * 0.73 + fi * 5.0 + 3.0);
        fall += step(0.62, hh) * (1.0 - smoothstep(0.0, 0.11, abs(f.x - at))) * smoothstep(0.0, 0.25, f.y) * (1.0 - smoothstep(0.55, 1.0, f.y)) * (0.55 - fi * 0.13);
      }
      c += vec3(0.5, 0.55, 0.62) * fall * rain * 0.22;
    }
    vec2 q = vUv - 0.5;
    c *= 1.0 - vignette * smoothstep(0.2, 1.0, dot(q, q) * 2.0);
    c = sRGBTransferOETF(vec4(c, 1.0)).rgb;
    if (grainOn > 0.5) { float n = rand(gl_FragCoord.xy + seed) - 0.5; c += n * (grain * (1.0 - 0.6 * dot(c, vec3(0.333))) + 1.0 / 255.0); }
    gl_FragColor = vec4(c, 1.0);
  }`,Py=Hs.fragmentShader.replace("void main() {",`uniform float amount, grain, seed;
  float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 c = mix(texture2D(tColor, vUv).rgb, SMAANeighborhoodBlendingPS(vUv, vOffset, tColor, tDiffuse).rgb, amount);
    float n = rnd(gl_FragCoord.xy + seed) - 0.5;
    c += n * (grain * (1.0 - 0.6 * dot(c, vec3(0.333))) + 1.0 / 255.0);
    gl_FragColor = vec4(c, 1.0);
  }
  void unusedMain() {`),Ly=v0.fragmentShader.replace("void main() {",`uniform float amount, grain, seed;
  float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb;
    if (amount > 0.001) c = mix(c, ApplyFXAA(tDiffuse, resolution.xy, vUv).rgb, amount);
    float n = rnd(gl_FragCoord.xy + seed) - 0.5;
    c += n * (grain * (1.0 - 0.6 * dot(c, vec3(0.333))) + 1.0 / 255.0);
    gl_FragColor = vec4(c, 1.0);
  }
  void unusedMain() {`),Gs={tSceneDepth:{value:null},uOverRes:{value:new me(1,1)}};function Cc(i,e=!0){return e&&(i.customProgramCacheKey=()=>"overlay"),e&&(i.onBeforeCompile=t=>{t.uniforms.tSceneDepth=Gs.tSceneDepth,t.uniforms.uOverRes=Gs.uOverRes,t.fragmentShader=`uniform highp sampler2D tSceneDepth; uniform vec2 uOverRes;
`+t.fragmentShader.replace("void main() {",`void main() {
	if ( gl_FragCoord.z > texture2D( tSceneDepth, gl_FragCoord.xy / uOverRes ).r + 0.00002 ) discard;`)}),i.transparent&&(i.blending=_i,i.blendSrc=Ps,i.blendDst=Gi,i.blendSrcAlpha=ui,i.blendDstAlpha=Gi),i.needsUpdate=!0,i}var bu=(i,e)=>{let t=new At(1,1,{type:kt,samples:i,colorSpace:zi,...e?{depthTexture:e}:{}});return t.texture.generateMipmaps=!1,t.isXRRenderTarget=!0,t},Ac=class{constructor(e,{samples:t=4,glow:n=!0,ao:s=!0}={}){this.r=e,this.aoOn=s,this.glowOn=n,this.n=0;let r=new Pn(1,1);r.type=Dn,r.format=Gn,this.target=bu(t,r),this.over=bu(t),this.mirror=bu(t),Gs.tSceneDepth.value=r;let o=()=>{let l=new At(1,1,{type:kt,depthBuffer:!1});return l.texture.generateMipmaps=!1,l};this.acc=[o(),o()],this.cur=o(),this.prevVP=new Ve,this.frame=0,this.white=new En(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.black=new En(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.gtao=null,this.quad=new Ti(null);let a=(l,c)=>new Ft({vertexShader:Ty,fragmentShader:l,uniforms:c,depthTest:!1,depthWrite:!1,toneMapped:!1});this.accMat=a(Ay,{tSample:{value:null},tAO:{value:this.white},tAO2:{value:this.white},aoAmount:{value:1},ao2Amount:{value:.6},tDepth:{value:r},tSunShadow:{value:null},uProjInv:{value:new Ve},uCamWorld:{value:new Ve},uShadowM:{value:new Ve},uSunDir:{value:new O(0,1,0)},uAirAmb:{value:Un.amb},uAirSun:{value:Un.sun},uFog:{value:new Rt(0,100,0,0)},uShaft:{value:new Rt(0,500,14,0)}}),this.resMat=a(Ry,{tCur:{value:null},tPrev:{value:null},tDepth:{value:r},uProjInv:{value:new Ve},uCamWorld:{value:new Ve},uVP:{value:new Ve},uPrevVP:{value:new Ve},w:{value:1},taa:{value:0},keep:{value:0},res:{value:new me(1,1)}}),this.edgeMat=a(Ly,{tDiffuse:{value:null},resolution:{value:new me},amount:{value:1},grain:{value:0},seed:{value:0}}),this.ldr=new At(1,1,{depthBuffer:!1}),this.ldr.texture.generateMipmaps=!1;{let l=(h,u,d)=>new Ft({defines:Object.assign({},h.defines,d),uniforms:zn.clone(h.uniforms),vertexShader:h.vertexShader,fragmentShader:u||h.fragmentShader,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=()=>{let h=new At(1,1,{depthBuffer:!1});return h.texture.generateMipmaps=!1,h};this.smaa={edges:l(Bs,null,{SMAA_THRESHOLD:"0.07"}),weights:l(ks,null,{SMAA_MAX_SEARCH_STEPS:"16"}),blend:l(Hs,Py),e:c(),w:c(),ready:!1},Object.assign(this.smaa.blend.uniforms,{amount:{value:1},grain:{value:0},seed:{value:0}});try{let h=new Sc;this.smaa.area=h._areaTexture,this.smaa.search=h._searchTexture,this.smaa.weights.uniforms.tArea.value=this.smaa.area,this.smaa.weights.uniforms.tSearch.value=this.smaa.search}catch{this.smaa.area=null}}this.downMat=a(_0.down,{tMap:{value:null},px:{value:new me},knee:{value:0}}),this.upMat=a(_0.up,{tMap:{value:null},px:{value:new me}}),this.upMat.blending=zo,this.upMat.transparent=!0,this.mips=[],this.finalMat=a(Cy,{tAccum:{value:null},tOver:{value:this.black},tGlow:{value:this.black},px:{value:new me},spread:{value:0},glowAmount:{value:.05},exposure:{value:1},neutral:{value:0},overOn:{value:0},agx:{value:0},vignette:{value:.22},saturation:{value:1.06},contrast:{value:1.1},sharpen:{value:.3},grain:{value:.022},seed:{value:0},split:{value:0},cine:{value:0},vibrance:{value:0},rain:{value:0},rainT:{value:0},grainOn:{value:1},lift:{value:new O(.0075,.0095,.0125)},tint:{value:new O(1.01,1,.985)}})}setSize(e,t,n=1){e=Math.max(2,Math.floor(e)),t=Math.max(2,Math.floor(t));let s=Math.max(2,Math.round(e*n)),r=Math.max(2,Math.round(t*n));if(s===this.w&&r===this.h&&e===this.cw&&t===this.ch)return;this.w=s,this.h=r,this.cw=e,this.ch=t,this.scale=n,this.n=0,this.ldr.setSize(e,t),this.smaa.e.setSize(e,t),this.smaa.w.setSize(e,t),this.target.setSize(s,r),this.over.setSize(e,t),this.mirror.setSize(Math.max(2,s>>1),Math.max(2,r>>1));for(let l of this.acc)l.setSize(s,r);this.cur.setSize(s,r),this.resMat.uniforms.res.value.set(s,r),this._aoSize();for(let l of this.mips)l.dispose();this.mips=[];let o=s,a=r;for(let l=0;l<6;l++){o=Math.max(2,o>>1),a=Math.max(2,a>>1);let c=new At(o,a,{type:kt,depthBuffer:!1});c.texture.generateMipmaps=!1,this.mips.push(c)}this.finalMat.uniforms.px.value.set(1/e,1/t),this.finalMat.uniforms.spread.value=.25*Math.min(1,Math.max(0,n-1)*1.4)}_aoSize(){if(this.gtao)for(let e of this.gtao)e.setSize(Math.ceil(this.w/2),Math.ceil(this.h/2))}_ao(e){return this.gtao?this.gtao:(this.gtao=[0,1].map(t=>{let n=new Or(null,e,4,4,{depthTexture:this.target.depthTexture});n.output=Or.OUTPUT.Off,n.updateGtaoMaterial({radius:3,distanceExponent:t?1.2:1.5,thickness:6,distanceFallOff:1,scale:t?1:1.2,samples:16,screenSpaceRadius:!1}),n.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:t?9:5,radiusExponent:1.5,rings:2,samples:12});let s=n.gtaoMaterial;return s.fragmentShader=s.fragmentShader.replace("uniform float scale;","uniform float scale; uniform vec2 noiseOffset;").replace("vec2 noiseUv = vUv * resolution / noiseResolution;","vec2 noiseUv = vUv * resolution / noiseResolution + noiseOffset;"),s.uniforms.noiseOffset={value:new me},s.needsUpdate=!0,n}),this._aoSize(),this.gtao)}sample(e,t,n,s,r=null,o=null){let a=this.r,l=this.accMat.uniforms,c=this.n>0;this.frame++;let h=a.toneMapping,u=a.toneMappingExposure,d=a.autoClear;if(a.toneMapping=Ls,a.toneMappingExposure=1,a.setRenderTarget(this.target),e(),a.setRenderTarget(null),a.toneMapping=h,a.toneMappingExposure=u,this.aoOn&&n.ao!==0){let[g,_]=this._ao(t),y=t.isPerspectiveCamera?1:0;for(let S of[g,_])S.camera=t,S.gtaoMaterial.defines.PERSPECTIVE_CAMERA!==y&&(S.gtaoMaterial.defines.PERSPECTIVE_CAMERA=y,S.gtaoMaterial.needsUpdate=!0),S.gtaoMaterial.uniforms.noiseOffset.value.set(s||o?Math.random():0,s||o?Math.random():0);g.gtaoMaterial.uniforms.radius.value=n.aoRadius,g.gtaoMaterial.uniforms.thickness.value=n.aoThickness,g.render(a,null,null),l.tAO.value=g.gtaoMap,l.aoAmount.value=n.ao??1;let b=s===0?n.ao2:n.ao2Still??n.ao2;b?(_.gtaoMaterial.uniforms.radius.value=n.ao2Radius,_.gtaoMaterial.uniforms.thickness.value=n.ao2Radius*1.6,_.render(a,null,null),l.tAO2.value=_.gtaoMap,l.ao2Amount.value=b):(l.tAO2.value=this.white,l.ao2Amount.value=0)}else l.tAO.value=this.white,l.tAO2.value=this.white,l.aoAmount.value=0,l.ao2Amount.value=0;r&&r.shadow&&r.shadow.map?(l.uProjInv.value.copy(t.projectionMatrixInverse),l.uCamWorld.value.copy(t.matrixWorld),l.tSunShadow.value=r.shadow.map.depthTexture,l.uShadowM.value.copy(r.shadow.matrix),l.uSunDir.value.copy(r.sunDir),l.uFog.value.set(n.fog??0,n.fogHeight??120,r.start,1),l.uShaft.value.set(n.shaft??0,n.shaftReach??520,r.steps,s?s*.61803398875%1:o?this.frame*.61803398875%1:0)):l.uFog.value.w=0;let[f,p]=this.acc;l.tSample.value=this.target.texture,a.autoClear=!1,this.quad.material=this.accMat,a.setRenderTarget(this.cur),this.quad.render(a);let v=this.resMat.uniforms,m=s===0&&!!o;m&&(this.taaN=(this.taaN||0)+1),v.tCur.value=this.cur.texture,v.tPrev.value=f.texture,v.w.value=s===0?1:1/(s+1),v.taa.value=m?1:0,v.keep.value=c?1:0,m&&(v.uProjInv.value.copy(t.projectionMatrixInverse),v.uCamWorld.value.copy(t.matrixWorld),v.uVP.value.copy(o.vp),v.uPrevVP.value.copy(this.prevVP),this.prevVP.copy(o.vp)),this.quad.material=this.resMat,a.setRenderTarget(p),this.quad.render(a),a.setRenderTarget(null),a.autoClear=d,this.acc.reverse(),this.n=s+1}reflect(e){let t=this.r,n=t.toneMapping,s=t.toneMappingExposure;t.toneMapping=Ls,t.toneMappingExposure=1,t.setRenderTarget(this.mirror),e(),t.setRenderTarget(null),t.toneMapping=n,t.toneMappingExposure=s}overlay(e){if(this.hasOver=!!e,!e)return;let t=this.r,n=t.toneMapping,s=t.toneMappingExposure,r=t.getClearColor(new Oe),o=t.getClearAlpha();Gs.uOverRes.value.set(this.cw,this.ch),t.toneMapping=Ls,t.toneMappingExposure=1,t.setClearColor(0,0),t.setRenderTarget(this.over),e(),t.setRenderTarget(null),t.setClearColor(r,o),t.toneMapping=n,t.toneMappingExposure=s}present(e){let t=this.r,n=this.finalMat.uniforms,s=t.autoClear,r=this.acc[0];if(this.glowOn){let c=r.texture,h=this.w,u=this.h;t.autoClear=!1;for(let d=0;d<this.mips.length;d++){let f=this.mips[d];this.downMat.uniforms.tMap.value=c,this.downMat.uniforms.px.value.set(1/h,1/u),this.downMat.uniforms.knee.value=d===0?e.glowKnee||.9:0,this.quad.material=this.downMat,t.setRenderTarget(f),this.quad.render(t),c=f.texture,h=f.width,u=f.height}for(let d=this.mips.length-1;d>0;d--){let f=this.mips[d],p=this.mips[d-1];this.upMat.uniforms.tMap.value=f.texture,this.upMat.uniforms.px.value.set(1/f.width,1/f.height),this.quad.material=this.upMat,t.setRenderTarget(p),this.quad.render(t)}n.tGlow.value=this.mips[0].texture,n.glowAmount.value=e.glow??.05}else n.tGlow.value=this.black,n.glowAmount.value=0;n.tAccum.value=r.texture,n.tOver.value=this.hasOver?this.over.texture:this.black,n.overOn.value=this.hasOver?1:0,n.exposure.value=e.exposure??1,n.neutral.value=e.neutral?1:0,n.split.value=e.split??0,n.cine.value=e.cine??0,n.vibrance.value=e.vibrance??0,n.rain.value=e.rain??0,n.rainT.value=performance.now()/1e3%600,n.agx.value=e.agx??0,n.contrast.value=e.contrast??1.1,n.saturation.value=e.saturation??1.06,n.vignette.value=e.vignette??.22,n.sharpen.value=e.sharpen??.3,n.grain.value=e.grain??.022,n.seed.value=(n.seed.value+7.31)%97,t.autoClear=s;let o=e.edges??1,a=this.edgeMat.uniforms;n.grainOn.value=o?0:1,t.setRenderTarget(o?this.ldr:null);let l=t.toneMappingExposure;if(t.toneMappingExposure=1,this.quad.material=this.finalMat,this.quad.render(t),o){let c=o*(1-.75*Math.min(1,Math.max(0,(this.n-3)/12))),h=this.smaa,u=d=>d&&d.image&&d.image.complete&&d.image.naturalWidth>0;if(!h.ready&&u(h.area)&&u(h.search)&&(h.area.needsUpdate=!0,h.search.needsUpdate=!0,h.ready=!0),h.ready){let d=m=>m.uniforms.resolution.value.set(1/this.cw,1/this.ch),f=t.getClearColor(new Oe),p=t.getClearAlpha();t.setClearColor(0,0),h.edges.uniforms.tDiffuse.value=this.ldr.texture,d(h.edges),t.setRenderTarget(h.e),t.clear(!0,!1,!1),this.quad.material=h.edges,this.quad.render(t),h.weights.uniforms.tDiffuse.value=h.e.texture,d(h.weights),t.setRenderTarget(h.w),t.clear(!0,!1,!1),this.quad.material=h.weights,this.quad.render(t),t.setClearColor(f,p);let v=h.blend.uniforms;v.tDiffuse.value=h.w.texture,v.tColor.value=this.ldr.texture,d(h.blend),v.amount.value=c,v.grain.value=n.grain.value,v.seed.value=n.seed.value,t.setRenderTarget(null),this.quad.material=h.blend,this.quad.render(t)}else a.tDiffuse.value=this.ldr.texture,a.resolution.value.set(1/this.cw,1/this.ch),a.amount.value=c,a.grain.value=n.grain.value,a.seed.value=n.seed.value,t.setRenderTarget(null),this.quad.material=this.edgeMat,this.quad.render(t)}t.toneMappingExposure=l}dispose(){this.target.dispose(),this.cur.dispose(),this.ldr.dispose(),this.over.dispose(),this.mirror.dispose();for(let e of this.acc)e.dispose();for(let e of this.mips)e.dispose();if(this.gtao)for(let e of this.gtao)e.dispose()}};var ji=i=>new Oe(i);function w0(i,e){let t=i.length,n=i[0].length,s=e?n:n-1,r=i.map(l=>l.map(()=>[0,0,0]));for(let l=0;l<t-1;l++)for(let c=0;c<s;c++){let h=(c+1)%n,u=i[l][c],d=i[l][h],f=i[l+1][h],p=i[l+1][c],v=f[0]-u[0],m=f[1]-u[1],g=f[2]-u[2],_=p[0]-d[0],y=p[1]-d[1],b=p[2]-d[2],S=[m*b-g*y,g*_-v*b,v*y-m*_];for(let w of[r[l][c],r[l][h],r[l+1][h],r[l+1][c]])w[0]+=S[0],w[1]+=S[1],w[2]+=S[2]}let o=0;for(let l=0;l<t;l++){let c=0,h=0,u=0;for(let f of i[l])c+=f[0],h+=f[1],u+=f[2];if(c/=n,h/=n,u/=n,Math.abs(i[l][0][0]-i[l][1][0])+Math.abs(i[l][0][1]-i[l][1][1])+Math.abs(i[l][0][2]-i[l][1][2])<1e-7){let f=[0,0,0];for(let p of r[l])f[0]+=p[0],f[1]+=p[1],f[2]+=p[2];for(let p of r[l])p[0]=f[0],p[1]=f[1],p[2]=f[2]}for(let f=0;f<n;f++){let p=i[l][f],v=r[l][f];o+=v[0]*(p[0]-c)+v[1]*(p[1]-h)+v[2]*(p[2]-u)}}let a=o<0?-1:1;for(let l of r)for(let c of l){let h=Math.hypot(c[0],c[1],c[2])||1;c[0]*=a/h,c[1]*=a/h,c[2]*=a/h}return{nor:r,flip:a<0}}function E0(i,e,t,n,s,r){let o=e[0].length,a=(s+1)%o,l=i.p.length/3;i.col||(i.col=new Array(l*3).fill(1));for(let[c,h]of[[n,s],[n,a],[n+1,a],[n+1,s]])i.p.push(e[c][h][0],e[c][h][1],e[c][h][2]),i.n.push(t.nor[c][h][0],t.nor[c][h][1],t.nor[c][h][2]),i.uv.push(0,0),i.col.push(r.r,r.g,r.b);t.flip?i.idx.push(l,l+2,l+1,l,l+3,l+2):i.idx.push(l,l+1,l+2,l,l+2,l+3)}function Wt(i,e,t=10,n=null){let s=new O,r=(c,h)=>{let u=[];for(let d=0;d<t;d++){let f=d/t*Math.PI*2;s.set(c[0]+(h?0:c[3]*Math.cos(f)),c[1],c[2]+(h?0:c[4]*Math.sin(f))),n&&s.applyMatrix4(n),u.push([s.x,s.y,s.z])}return u},o=[r(e[0],!0),...e.map(c=>r(c,!1)),r(e[e.length-1],!0)],a=[e[0][5],...e.map(c=>c[5]),e[e.length-1][5]],l=w0(o,!0);for(let c=0;c<o.length-1;c++)for(let h=0;h<t;h++)E0(i,o,l,c,h,a[c])}var Dy=[14268576,12885122,10253658,7623487,14863030,5849653,12095866],Iy=[2760987,1512207,5059876,8018484,11117466,10246700,13481098],b0=[15328990,15987180,2502719,1842722,7305088,10238768,3690815,13215321,9416904,13209487,4874109,12174e3,5914450,14209216],Ny=[1842722,2765890,4934208,7035461,3753018,8073004,9080726,11904908],Uy=[3886955,2766928,7308963,1909808,4873592],Fy=[1710878,2961720,12036490,2370618,4869949,7038560,9075298],Oy=[1710878,8073018,3099226,14208440,4872762,12745298,2765890],zy=[15329250,1447188,5913896,14473940,2303531,9058862],By=[1842722,3819096,8018490,9056042,4870720,12169890];function ky(i,{child:e=!1,woman:t}={}){let n=vn(i*7919+101),s=q=>ji(q[Math.floor(n()*q.length)]);for(let q=0;q<4;q++)n();let r=t??n()>.5,o=s(Dy),a=s(Iy),l=s(zy),c=.93+n()*.2,h=n()<.42?0:n()<.55?1:n()<.75?2:3,u=n()<.36?1:n()<.6?0:2;if(r){let q=n();q<.22?u=3:q<.4&&(u=4),n()<.15&&h===0&&(h=4)}u===4&&h>1&&(h=0);let d=h>=2&&h<4?s(Ny):s(b0),f=u===1?s(Uy):u>=3?u===4?d:s(Oy):s(Fy),p=h===2||h===3?1.1:1,v=u>=3,m=u===2,g=r?n()<.5?1:n()<.6?2:0:n()<.14?3:0,_=n()<.2,y=!_&&n()<.18,b=s(By),S=.168*c*(r?1.03:1),w=.148*c*(r?.85:1),x=.183*c*(r?.9:1),E=.19*c*(r?.88:1),P=c*(r?.95:1),C=h===2?.87:h===3?.92:.99,A=new zt,D=new zt,U=new zt,L=new zt,z=new zt,B=[[0,.8,0,.09,.08],[0,.86,0,S*.95,.105*P],[0,.93,-.006,S,.116*P],[0,1,0,(S+w)/2,.108*P],[0,1.08,.006+(c-1)*.12,w,(.1+Math.max(0,c-1)*.12)*P],[0,1.2,.008,(w+x)/2+.005,.108*P],[0,1.32,r?.02:.012,x,(r?.128:.118)*P],[0,1.4,.005,E+.005,.105*P],[0,1.455,0,E*.93,.085*P],[0,1.49,-.003,.1,.07],[0,1.505,-.003,.056,.056],[0,1.56,0,.05,.053]];for(let q of B){let we=q[1]>=C&&q[1]<1.5;we&&(q[3]=q[3]*p+(p>1?.008:0),q[4]=q[4]*p+(p>1?.008:0)),q[5]=q[1]>=1.5?o:we?d:f}if(C<.99&&B.splice(B.findIndex(q=>q[1]>=C),0,[0,C,0,S*p+.012,.115*P*p+.012,d]),Wt(A,B,18),Wt(A,[[0,1.492,-.003,.068,.066,d],[0,1.522,-.003,.061,.061,d]],14),h===2){let q=s(b0);Wt(A,B.filter(we=>we[1]>C+.03&&we[1]<1.47).map(we=>[0,we[1],we[2]+we[4]-.006,.022+.03*(we[1]-C),.012,q]),8)}let k=e?1.22:1,$=q=>1.545+(q-1.545)*k;Wt(A,[[0,1.545,.03,.028,.03],[0,1.57,.018,.052,.066],[0,1.605,.008,.066,.084],[0,1.655,0,.074,.094],[0,1.705,-.003,.075,.097],[0,1.745,-.005,.062,.082],[0,1.772,-.006,.03,.04]].map(q=>[0,$(q[1]),q[2]*k,q[3]*k,q[4]*k,o]),18);{let q=(qe,yt,bt=8)=>Wt(A,qe.map(tt=>[tt[0]*k,$(tt[1]),tt[2]*k,tt[3]*k,tt[4]*k,yt]),bt),we=ji(1511951),Ze=o.clone().multiplyScalar(.9),je=o.clone().lerp(ji(9058868),.45),ht=a.clone().multiplyScalar(.7);q([[0,1.63,.094,.008,.006],[0,1.646,.1,.014,.013],[0,1.672,.095,.009,.008],[0,1.692,.091,.007,.005]],Ze);for(let qe of[-1,1])q([[qe*.074,1.628,-.006,.008,.012],[qe*.078,1.655,-.009,.012,.021],[qe*.076,1.686,-.008,.008,.014]],Ze),q([[qe*.03,1.662,.0855,.006,.003],[qe*.03,1.668,.0865,.011,.005],[qe*.03,1.674,.0855,.006,.003]],we,6),q([[qe*.031,1.684,.0865,.013,.004],[qe*.031,1.689,.0855,.014,.004]],ht,6);q([[0,1.597,.0885,.015,.004],[0,1.602,.0895,.019,.004],[0,1.607,.0885,.014,.004]],je,6)}let V=new Ve().makeTranslation(0,$(1.67),0).multiply(new Ve().makeRotationX(-.3)).multiply(new Ve().makeScale(k,k,k));g!==3?Wt(A,[[0,-.032,-.004,.079,.101],[0,.02,-.004,.082,.104],[0,.062,-.005,.073,.093],[0,.097,-.006,.05,.064],[0,.114,-.006,.02,.026]].map(q=>[...q,a]),18,V):Wt(A,[[0,0,-.01,.076,.097],[0,.06,-.008,.07,.09],[0,.103,-.006,.03,.04]].map(q=>[...q,a.clone().lerp(o,.45)]),12,V),g===1&&Wt(A,[[0,$(1.36),-.07,.08,.028],[0,$(1.48),-.088,.096,.04],[0,$(1.62),-.07,.088,.06],[0,$(1.71),-.04,.07,.07]].map(q=>[...q,a]),10),g===2&&Wt(A,[[0,$(1.5),-.135,.018,.018],[0,$(1.59),-.128,.032,.03],[0,$(1.67),-.105,.03,.036]].map(q=>[...q,a]),8),h===3&&Wt(A,[[0,1.4,-.1,.1,.03],[0,1.47,-.105,.11,.05],[0,1.53,-.085,.08,.04]].map(q=>[...q,d]),8),v&&Wt(A,[[0,.56,0,u===4?.2:.19,.17],[0,.8,0,.19,.15],[0,.95,-.003,S+.012,.125*P],[0,1.04,0,w+.008,.106*P]].map(q=>[...q,f]),12),_&&Wt(A,[[0,1.06,-.15,.1,.05],[0,1.12,-.175,.135,.085],[0,1.36,-.17,.13,.08],[0,1.45,-.14,.09,.05]].map(q=>[...q,b]),8);let J=(r?.94:1)*(.96+(c-1)*.5),Q=u===0?1.14:u===1?1.07:1,le=v?o:f;Wt(D,[[0,.03,0,.07,.075],[0,-.03,0,.082,.088],[0,-.18,0,.073,.078],[0,-.32,0,.058,.062],[0,-.4,0,.052,.054]].map(q=>[q[0],q[1],q[2],q[3]*J*(m&&q[1]>-.3?1.12:v?.95:Q),q[4]*J*(m&&q[1]>-.3?1.12:v?.95:Q),m&&q[1]<=-.3?o:le]),12);let Ie=m||v?o:f,ne=m||v?.95:Q*1.04;Wt(U,[[0,.02,0,.05,.053],[0,-.05,0,.05,.052],[0,-.14,-.012,.05,.056],[0,-.28,-.006,.04,.042],[0,-.4,0,.034,.037],[0,-.445,0,.036,.04]].map(q=>[q[0],q[1],q[2],Math.max(q[3]*J*ne,ne>1?.046:0),Math.max(q[4]*J*ne,ne>1?.048:0),Ie]),12);let ge=new Ve().makeTranslation(0,-.5,0).multiply(new Ve().makeRotationX(Math.PI/2));Wt(U,[[0,-.075,-.04,.03,.028],[0,-.04,-.047,.04,.042],[0,.03,-.045,.045,.042],[0,.1,-.035,.047,.032],[0,.165,-.026,.04,.024],[0,.195,-.018,.02,.012]].map(q=>[...q,l]),12,ge);let Te=l.r*.3+l.g*.5+l.b*.2,Y=Te>.5?ji(12171186):ji(789517);Wt(U,[[0,-.078,-.011,.031,.011],[0,.03,-.011,.047,.011],[0,.165,-.011,.041,.011],[0,.198,-.011,.02,.009]].map(q=>[...q,Y]),10,ge);let W=(r?.88:1)*(.97+(c-1)*.5),de=h===0?-.17:h===4?.1:-9;Wt(L,[[0,.045,0,.03,.035],[0,.02,0,.05,.052],[0,-.05,0,.05,.052],[0,-.16,0,.044,.046],[0,-.2,0,.042,.044],[0,-.29,0,.037,.039]].map(q=>{let we=q[1]>de;return[q[0],q[1],q[2],q[3]*W*(we?p*1.06:1),q[4]*W*(we?p*1.06:1),we?d:o]}),12);let fe=de<-1;Wt(z,[[0,.015,0,.036,.038],[0,-.06,0,.04,.041],[0,-.16,0,.033,.034],[0,-.245,0,.026,.028]].map(q=>[q[0],q[1],q[2],q[3]*W*(fe?p*1.08:1),q[4]*W*(fe?p*1.08:1),fe?d:o]),8),Wt(z,[[0,-.245,0,.02,.03],[0,-.3,0,.019,.042],[0,-.355,.004,.016,.036],[0,-.4,.008,.01,.022]].map(q=>[...q,o]),10),Wt(z,[[0,-.268,.03,.008,.012],[0,-.305,.046,.009,.011],[0,-.342,.05,.006,.008]].map(q=>[...q,o]),6);let xe=new zt;y&&(Wt(xe,[[0,.015,0,.036,.038],[0,-.06,0,.04,.041],[0,-.16,0,.033,.034],[0,-.245,0,.026,.028]].map(q=>[q[0],q[1],q[2],q[3]*W*(fe?p*1.08:1),q[4]*W*(fe?p*1.08:1),fe?d:o]),8),Wt(xe,[[0,-.245,0,.02,.03],[0,-.3,0,.019,.042],[0,-.355,.004,.016,.036],[0,-.4,.008,.01,.022]].map(q=>[...q,o]),8),Wt(xe,[[0,-.268,.03,.008,.012],[0,-.305,.046,.009,.011],[0,-.342,.05,.006,.008]].map(q=>[...q,o]),6),xe.box(.01,-.44,-.008,.016,-.3,.008,b),Wt(xe,[[.03,-.71,0,.04,.11],[.03,-.68,0,.055,.13],[.03,-.47,0,.04,.125],[.03,-.44,0,.015,.115]].map(q=>[...q,b]),8));let We=(e?.66+n()*.08:r?.93:1)*(.96+n()*.08);return{body:A.build(),thigh:D.build(),shin:U.build(),upper:L.build(),fore:z.build(),foreBag:y?xe.build():null,hx:.086*J*(r?1.04:1),sx:E*p+.03,h:We,woman:r,tote:y,stride:.9+n()*.2,swing:y?.55:.75+n()*.5}}function Su(i,e,t,n){let s=ky(i,n),r=new Yt,o=(l,c,h,u)=>{let d=new ft(l,e);return d.position.set(h,u,0),d.castShadow=t,c.add(d),d},a={fig:s,body:o(s.body,r,0,0)};for(let[l,c]of[["L",-1],["R",1]])a["leg"+l]=o(s.thigh,r,c*s.hx,.9),a["shin"+l]=o(s.shin,a["leg"+l],0,-.4),a["arm"+l]=o(s.upper,r,c*s.sx,1.435),a["fore"+l]=o(l==="R"&&s.foreBag?s.foreBag:s.fore,a["arm"+l],0,-.29),a["arm"+l].rotation.z=c*.07;return r.userData=a,r.scale.setScalar(s.h),r}var Mu=(i,e)=>.4*Math.cos(i)+.5*Math.cos(i-e);function T0(i,e){let t=i.fig,n=.4*t.stride,s=9;for(let[r,o]of[["L",0],["R",Math.PI]]){let a=e+o,l=.08+n*Math.sin(a),c=.07+.95*Math.pow(Math.max(0,Math.cos(a+.6)),1.6);i["leg"+r].rotation.x=-l,i["shin"+r].rotation.x=c,s=Math.min(s,.9-Mu(l,c));let h=Math.sin(a+Math.PI)*.36*t.swing*(r==="R"&&t.tote?.35:1);i["arm"+r].rotation.x=-.03-h,i["fore"+r].rotation.x=-(.16+.34*Math.max(0,h)+.1*t.swing)}return i.body.rotation.y=Math.sin(e)*.05,i.body.rotation.z=Math.cos(e)*.012,s}function A0(i,e){let t=vn(e*31+500),n=i.fig,s=t()>.5?1:-1;i.legL.rotation.x=s>0?-.1-t()*.08:.02,i.legR.rotation.x=s>0?.02:-.1-t()*.08,i.shinL.rotation.x=s>0?.2+t()*.1:.03,i.shinR.rotation.x=s>0?.03:.2+t()*.1,i.legL.rotation.z=-.03,i.legR.rotation.z=.03,i.armL.rotation.x=(t()-.5)*.16,i.armR.rotation.x=(t()-.5)*.16,i.foreL.rotation.x=-.12-t()*.2,i.foreR.rotation.x=-.12-t()*.2;let r=t();return r<.3&&!n.tote?(i.armR.rotation.x=-.28,i.armR.rotation.z=-.1,i.foreR.rotation.x=-1.95,i.body.rotation.x=.03):r<.5?(i.armL.rotation.x=-.35,i.foreL.rotation.x=-1.1):r<.62&&(i.armL.rotation.x=.25,i.foreL.rotation.x=-.5,i.armR.rotation.x=.25,i.foreR.rotation.x=-.5),i.body.rotation.y=(t()-.5)*.2,.9-Math.max(Mu(-i.legL.rotation.x,i.shinL.rotation.x),Mu(-i.legR.rotation.x,i.shinR.rotation.x))}var R0={hatch:{keys:[[2.14,.3,.56,.54,.63,.46],[2.08,.21,.76,.62,.71,.62],[1.94,.18,.85,.67,.76,.69],[1.66,.17,.89,.73,.82,.73],[1.2,.17,.895,.8,.89,.74],[.92,.17,.895,.84,.93,.73],[.18,.17,.895,.88,1.43,.6],[-.45,.17,.895,.89,1.46,.6],[-1.32,.17,.895,.92,1.42,.59],[-1.9,.17,.885,.96,1.05,.72],[-2.06,.2,.84,.82,.9,.68],[-2.13,.28,.68,.64,.72,.54]],screen:[.18,.92],back:[-1.9,-1.32],side:[-1.32,.92],pillars:[[-.36,-.28]],axles:[1.32,-1.3],wheel:.32},saloon:{keys:[[2.35,.3,.58,.54,.63,.48],[2.29,.21,.78,.62,.71,.64],[2.14,.18,.87,.67,.76,.71],[1.85,.17,.91,.73,.82,.75],[1.3,.17,.915,.8,.89,.76],[.95,.17,.915,.84,.93,.75],[.15,.17,.915,.88,1.41,.6],[-.5,.17,.915,.89,1.44,.6],[-1.05,.17,.915,.91,1.4,.59],[-1.75,.17,.915,.94,1.04,.72],[-2.2,.18,.9,.93,1.02,.72],[-2.3,.21,.84,.8,.9,.66],[-2.36,.28,.68,.62,.72,.54]],screen:[.15,.95],back:[-1.75,-1.05],side:[-1.05,.95],pillars:[[-.38,-.3]],axles:[1.48,-1.38],wheel:.32},suv:{keys:[[2.3,.36,.6,.66,.76,.5],[2.24,.27,.8,.74,.84,.66],[2.1,.24,.89,.8,.9,.74],[1.8,.23,.93,.86,.96,.78],[1.25,.23,.94,.94,1.03,.79],[.98,.23,.94,.98,1.07,.78],[.3,.23,.94,1.02,1.62,.64],[-.6,.23,.94,1.03,1.66,.64],[-1.6,.23,.94,1.06,1.63,.63],[-2.1,.23,.93,1.1,1.2,.76],[-2.24,.26,.88,.94,1.03,.72],[-2.3,.34,.72,.74,.83,.58]],screen:[.3,.98],back:[-2.1,-1.6],side:[-1.6,.98],pillars:[[-.3,-.22],[-1.3,-1.22]],axles:[1.42,-1.36],wheel:.36,clad:!0},van:{keys:[[2.45,.36,.62,.7,.8,.52],[2.4,.26,.84,.8,.9,.7],[2.26,.23,.93,.88,.98,.78],[2,.22,.96,.98,1.07,.8],[1.7,.22,.97,1.05,1.14,.8],[1.05,.22,.97,1.08,1.86,.8],[0,.22,.97,1.08,1.92,.82],[-2.3,.22,.97,1.08,1.92,.82],[-2.42,.24,.95,1.08,1.88,.8],[-2.45,.3,.9,1.05,1.8,.74]],screen:[1.05,1.7],back:null,side:[.35,1.7],pillars:[],axles:[1.55,-1.45],wheel:.34}},Pc=Object.keys(R0),Ai=new Oe(.022,.024,.027),Hy=new Oe(.02,.02,.021),ds=new Oe(.62,.63,.65),M0=new Oe(.95,.95,.9),Gy=new Oe(.5,.02,.02),S0=new Oe(1,1,1),Vy=new Oe(.92,.92,.9),Wy=new Oe(.9,.72,.08);function wu(i="hatch",e=!0){let t=R0[i],n=new zt,s=new zt,r=new zt,o=t.keys.map(A=>A.slice()),a=A=>{for(let D=0;D<o.length-1;D++)if(A<=o[D][0]&&A>=o[D+1][0]){let U=o[D],L=o[D+1],z=(U[0]-A)/(U[0]-L[0]||1);return U.map((B,k)=>B+(L[k]-B)*z)}return o[o.length-1].slice()};if(e){let A=o.map(U=>U.slice()),D=[];for(let U=0;U<A.length-1;U++){let L=A[Math.max(0,U-1)],z=A[U],B=A[U+1],k=A[Math.min(A.length-1,U+2)],$=Math.abs(z[0]-B[0])>.3?3:Math.abs(z[0]-B[0])>.1?2:1;for(let V=0;V<$;V++){let J=V/$;D.push(z.map((Q,le)=>{if(V===0)return Q;if(le===0)return Q+(B[0]-Q)*J;let Ie=z[0]+(B[0]-z[0])*J,ne=B[0]-z[0],ge=(B[le]-L[le])/(B[0]-L[0]||1)*ne,Te=(k[le]-z[le])/(k[0]-z[0]||1)*ne,Y=J*J,W=Y*J,de=(2*W-3*Y+1)*z[le]+(W-2*Y+J)*ge+(-2*W+3*Y)*B[le]+(W-Y)*Te;return Math.min(Math.max(de,Math.min(z[le],B[le])),Math.max(z[le],B[le]))}))}}D.push(A[A.length-1]),o.length=0,o.push(...D)}for(let A of[...t.side,...t.pillars.flat()])if(!o.some(D=>Math.abs(D[0]-A)<.012)){let D=a(A);o.splice(o.findIndex(U=>U[0]<A),0,D)}let l=([A,D,U,L,z,B])=>[[A,D,0],[A,D,U-.12],[A,D+.08,U-.02],[A,D+(L-D)*.5,U],[A,L-.04,U-.012],[A,L,U-.05],[A,z-.055,B+.035],[A,z-.008,B-.04],[A,z+.012,B*.5],[A,z+.02,0]],c=o.map(A=>{let D=l(A);return[...D,...D.slice(1,9).reverse().map(([U,L,z])=>[U,L,-z])]}),h=w0(c,!0),u=(A,D)=>D&&A>D[0]&&A<D[1],d=o[0][0],f=o[o.length-1][0];for(let A=0;A<c.length-1;A++){let D=(o[A][0]+o[A+1][0])/2;for(let U=0;U<18;U++){let L=U<9?U:17-U,z=n,B=S0;L===0?(z=r,B=Ai):L===5&&u(D,t.side)?t.pillars.some(k=>u(D,k))?(z=r,B=Ai):z=s:(L===7||L===8)&&(u(D,t.screen)||u(D,t.back))?z=s:(L===3||L===4)&&D>d-.22?(z=r,B=M0):(L===3||L===4)&&D<f+.24?(z=r,B=Gy):(L===1&&t.clad||(L===1||L===2)&&(D>d-.07||D<f+.08))&&(z=r,B=Ai),E0(z,c,h,A,U,B)}}let p=(A,D,U,L)=>{let z=0;for(let k of A)z+=k[1]/A.length;let B=U.p.length/3;U.col||(U.col=new Array(B*3).fill(1)),U.p.push(A[0][0],z,0),U.n.push(D,0,0),U.uv.push(0,0),U.col.push(L.r,L.g,L.b);for(let k of A)U.p.push(k[0],k[1],k[2]),U.n.push(D,0,0),U.uv.push(0,0),U.col.push(L.r,L.g,L.b);for(let k=0;k<A.length;k++){let $=B+1+k,V=B+1+(k+1)%A.length;D>0?U.idx.push(B,V,$):U.idx.push(B,$,V)}},v=c[0],m=c[c.length-1],g=o[0],_=o[o.length-1];p(v,1,r,Ai),p(m,-1,n,S0);let y=(A,D,U,L,z,B,k,$)=>{let V=A.p.length/3;A.col||(A.col=new Array(V*3).fill(1));for(let[J,Q]of[[U,z],[U,B],[L,B],[L,z]])A.p.push(D,J,Q),A.n.push(k,0,0),A.uv.push(0,0),A.col.push($.r,$.g,$.b);k>0?A.idx.push(V,V+2,V+1,V,V+3,V+2):A.idx.push(V,V+1,V+2,V,V+2,V+3)};y(r,g[0]+.006,g[1]+.05,g[1]+.16,-.26,.26,1,Vy),y(r,_[0]-.006,_[1]+.16,_[1]+.27,-.26,.26,-1,Wy);let b=t.screen[1],S=a(b-.14);for(let A of[-1,1])r.box(b-.2,S[3]+.02,Math.min(A*(S[2]-.06),A*(S[2]+.15)),b-.12,S[3]+.13,Math.max(A*(S[2]-.06),A*(S[2]+.15)),Ai);if(e){let A=(L,z)=>{let B=a(L),k=B[1]+(B[3]-B[1])*.5;return z>=k?B[2]-.012*Math.min(1,(z-k)/Math.max(.01,B[3]-.04-k)):B[2]-.02*Math.min(1,(k-z)/Math.max(.01,k-B[1]-.08))},D=t.pillars[0]?(t.pillars[0][0]+t.pillars[0][1])/2:b-1.25,U=i==="van"?[b-.25,b-1.4]:[b-.12,D,D-(i==="suv"?.98:.95)];for(let L of[-1,1]){for(let z of U){let B=a(z);for(let k=0;k<4;k++){let $=B[1]+.1+(B[3]-B[1]-.14)*k/4,V=B[1]+.1+(B[3]-B[1]-.14)*(k+1)/4,J=Math.max(A(z,$),A(z,V))+.004;r.box(z-.006,$,Math.min(L*(J-.02),L*J),z+.006,V,Math.max(L*(J-.02),L*J),Ai)}}for(let z=0;z<U.length-1;z++){let B=U[z+1]+.16,k=a(B),$=k[3]-.13,V=A(B,$)+.012;r.box(B-.08,$-.014,Math.min(L*(V-.03),L*V),B+.08,$+.014,Math.max(L*(V-.03),L*V),i==="van"?Ai:ds)}}for(let L of[-1,1])y(r,g[0]+.004,g[1]+.02,g[1]+.07,L>0?.28:-.42,L>0?.42:-.28,1,M0);for(let L=0;L<3;L++)y(r,g[0]+.004,g[1]+.18+L*.035,g[1]+.192+L*.035,-g[2]*.72,g[2]*.72,1,ds);if(y(r,g[0]+.007,g[3]-.01,g[3]+.05,-.05,.05,1,ds),t.back){let L=a(t.back[1]+.25);r.box(t.back[1]+.12,L[4]+.012,-.022,t.back[1]+.34,L[4]+.06,.022,Ai)}r.box(f-.03,_[1]-.02,.38,f+.12,_[1]+.035,.46,ds)}let w=t.wheel,x=e?22:10,E=(A,D,U,L,z,B,k,$=0,V=Math.PI*2,J=x)=>{let Q=A.p.length/3;A.col||(A.col=new Array(Q*3).fill(1));for(let le=0;le<=J;le++){let Ie=$+(V-$)*le/J,ne=Math.cos(Ie),ge=Math.sin(Ie);for(let Te of[z,B])A.p.push(D+ne*Te,w+ge*Te,U),A.n.push(0,0,L),A.uv.push(0,0),A.col.push(k.r,k.g,k.b)}for(let le=0;le<J;le++){let Ie=Q+le*2;L>0?A.idx.push(Ie,Ie+1,Ie+2,Ie+1,Ie+3,Ie+2):A.idx.push(Ie,Ie+2,Ie+1,Ie+1,Ie+2,Ie+3)}},P=[[w*.6,-.1],[w*.94,-.105],[w,-.07],[w,.07],[w*.94,.105],[w*.6,.1]].map(([A,D])=>new me(A,D)),C=new Ro(P,x);for(let A of t.axles){let D=a(A)[2];for(let U of[-1,1]){let L=U*(D-.085);if(E(r,A,U*(D+.004),U,0,w*1.19,Ai,-.3,Math.PI+.3,Math.max(8,x>>1)),r.geo(C,new Ve().makeTranslation(A,w,L).multiply(new Ve().makeRotationX(Math.PI/2)),Hy),E(r,A,L+U*.094,U,0,w*.63,e?Ai:ds),e){E(r,A,L+U*.1,U,w*.55,w*.64,ds),E(r,A,L+U*.1,U,0,w*.16,ds);for(let z=0;z<5;z++){let B=z*Math.PI*2/5+.3;E(r,A,L+U*.1,U,w*.12,w*.58,ds,B-.16,B+.16,2)}}}}return C.dispose(),{paint:n.build(),glass:s.build(),trim:r.build(),length:g[0]-_[0]}}function C0({flocks:i=3,low:e=!1}={}){let t=new Ln({roughness:.8,vertexColors:!0,side:un}),n=ji(15131870),s=ji(11120568),r=ji(1842464),o=ji(14263338),a=new zt,l=new Ve().makeRotationX(Math.PI/2);Wt(a,[[0,-.3,0,.012,.006,n],[0,-.2,-.005,.07,.012,n],[0,-.1,0,.05,.045,n],[0,.02,.01,.075,.07,n],[0,.13,.005,.065,.06,n],[0,.2,-.015,.04,.04,n],[0,.245,-.02,.036,.036,n],[0,.275,-.012,.018,.017,o],[0,.32,0,.006,.006,o]],8,l);let c=(P,C,A)=>{let D=P.p.length/3;P.col||(P.col=new Array(D*3).fill(1)),C.forEach(([U,L],z)=>{P.p.push(U,0,L),P.n.push(0,1,0),P.uv.push(0,0),P.col.push(A[z].r,A[z].g,A[z].b)});for(let U=1;U<C.length-1;U++)P.idx.push(D,D+U+1,D+U)},h=new zt,u=new zt;c(h,[[0,.11],[.36,.13],[.36,-.07],[0,-.1]],[s,s,s,s]),c(u,[[0,.13],[.2,.09],[.4,-.02],[.39,-.06],[.18,-.08],[0,-.07]],[s,s,r,r,s,s]);let d=a.build(),f=h.build(),p=u.build(),v=new Yt,m=[],g=vn(4242),_=P=>{let C=new Yt,A=new ft(d,t);C.add(A);let D={};for(let[U,L]of[["L",-1],["R",1]]){let z=new Yt;z.position.set(L*.05,.03,.03),z.scale.x=L;let B=new ft(f,t),k=new ft(p,t);k.position.x=.36,B.add(k),z.add(B),C.add(z),D["in"+U]=B,D["out"+U]=k}return C.traverse(U=>{U.castShadow=!1,U.receiveShadow=!1,U.frustumCulled=!1}),C.scale.setScalar(P),C.userData=D,v.add(C),C},y=[];for(let P=0;P<i;P++)y.push({cx:(g()-.5)*50,cz:(g()-.5)*60,rx:95+g()*70,rz:90+g()*70,w:(.075+g()*.03)*(P%2?-1:1),w2:1.31+g()*.3,ph:g()*6.28,y:70+P*6+g()*5,n:e?4:8+Math.floor(g()*5),spread:10});y.push({cx:0,cz:4,rx:13,rz:38,w:.24,w2:1,ph:1.2,y:22,n:1,spread:0},{cx:0,cz:-2,rx:12,rz:30,w:-.2,w2:1,ph:4,y:36,n:e?1:2,spread:3});for(let P of y)for(let C=0;C<P.n;C++)m.push({m:_(1.15+g()*.25),t:P,lag:C*(.55+g()*.5),ox:(g()-.5)*P.spread*2,oy:(g()-.5)*P.spread*.7,oz:(g()-.5)*P.spread*2,f:2.6+g()*.7,ph:g()*6.28,gl:g()*6.28});let b=new O,S=new O,w=new O,x=(P,C,A)=>{let D=P.t,U=C-P.lag,L=U*D.w+D.ph;return A.set(D.cx+Math.sin(L)*D.rx+P.ox+Math.sin(U*.31+P.ph)*1.6,D.y+P.oy+Math.sin(L*.7+P.ph)*5+Math.sin(U*.47+P.gl)*.8,D.cz+Math.cos(L*D.w2)*D.rz+P.oz+Math.cos(U*.27+P.ph)*1.6)};return{group:v,update:P=>{for(let C of m){x(C,P,b),x(C,P+.12,S),x(C,P+.6,w);let A=S.x-b.x,D=S.y-b.y,U=S.z-b.z,L=Math.atan2(A,U),B=Math.atan2(w.x-S.x,w.z-S.z)-L;B>Math.PI&&(B-=Math.PI*2),B<-Math.PI&&(B+=Math.PI*2),C.m.position.copy(b),C.m.rotation.set(-Math.atan2(D,Math.hypot(A,U))*.8,L,Math.max(-.7,Math.min(.7,-B*3.2)),"YXZ");let k=Math.sin(P*.33+C.gl)+Math.sin(P*.19+C.ph)*.6,$=Math.min(1,Math.max(.06,.5-k*1.4)),V=P*C.f*Math.PI*2+C.ph,J=Math.sin(V)*.62*$+.1+(1-$)*.12,Q=Math.sin(V-1)*.5*$-.2+$*.05,le=C.m.userData;le.inL.rotation.z=J,le.inR.rotation.z=J,le.outL.rotation.z=Q,le.outR.rotation.z=Q,C.m.position.y+=-Math.sin(V)*.05*$}},material:t}}var Zn=new O(.26,.66,.96).normalize(),Lc={uDusk:{value:0}},fs={tWet:{value:null},uWetM:{value:new Ve},uWet:{value:0}};var et=Fs/2,_t=Os/2,Xy=.62,mi=1.6,D0=ot.tonemapping_fragment+`
`+ot.colorspace_fragment;ot.tonemapping_fragment="";ot.colorspace_fragment="";ot.fog_fragment=`
#ifdef USE_FOG
  float fogD = max(vFogDepth - fogNear, 0.0) / fogFar;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
${D0}`;var qy=1.5,I0=`
  float sH3(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float sN3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(sH3(i), sH3(i + vec3(1,0,0)), f.x), mix(sH3(i + vec3(0,1,0)), sH3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(sH3(i + vec3(0,0,1)), sH3(i + vec3(1,0,1)), f.x), mix(sH3(i + vec3(0,1,1)), sH3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,la=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 wpC = vec4(transformed,1.0);
#ifdef USE_INSTANCING
 wpC = instanceMatrix * wpC;
#endif
 wpC = modelMatrix * wpC; vWp = wpC.xyz; vUp = abs(normal.y);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vUp;`+I0)};function Tu(i=!1){let e=new Ft({side:Qt,depthWrite:!1,fog:!1,uniforms:{sun:{value:Zn.clone()},soft:{value:i?1:0},amb:{value:Un.amb},sunC:{value:Un.sun},wx:{value:new me(0,0)},tod:{value:new me(1,0)}},vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`
      varying vec3 d; uniform vec3 sun; uniform float soft; uniform vec3 amb, sunC;
      uniform vec2 wx;    // how overcast, how dark with rain
      uniform vec2 tod;   // how much daylight is left, how golden the hour is
      ${Mc}
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1,0)), f.x), mix(h2(i + vec2(0,1)), h2(i + vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * n2(p); p = p * 2.03 + vec2(17.1, 3.7); a *= 0.5; } return s; }
      void main(){
        vec3 n = normalize(d), sn = normalize(sun);
        float h = max(n.y, 0.0), s = dot(n, sn), sp = max(s, 0.0);
        float day = 0.05 + 0.95 * tod.x, gold = tod.y * (1.0 - wx.x);
        vec3 sunTint = mix(vec3(1.0, 0.94, 0.82), vec3(1.0, 0.56, 0.24), gold);
        // a clear day: deep blue overhead, paler towards the horizon, whiter round the sun
        vec3 c = mix(vec3(0.42, 0.6, 0.92), vec3(0.08, 0.22, 0.62), smoothstep(0.0, 0.75, h));
        // towards sunrise and sunset the high sky deepens and the low sky turns gold and rose, most on the sun's side
        c = mix(c, c * vec3(0.5, 0.6, 0.92), gold * smoothstep(0.1, 0.8, h));
        c = mix(c, mix(vec3(0.95, 0.5, 0.36), vec3(1.0, 0.7, 0.36), sp) * (0.55 + 0.75 * sp), gold * exp(-h * 3.6) * (0.35 + 0.65 * sp * sp));
        c = mix(c, vec3(0.75, 0.84, 1.0), pow(sp, 6.0) * 0.35 * (1.0 - gold));
        c += sunTint * (pow(sp, 32.0) * 0.3 + pow(sp, 600.0) * 2.0) * (1.0 + gold);
        c = c * day + vec3(0.004, 0.007, 0.016);
        // fair-weather cloud: scattered white heaps with grey-blue bases and clear sky between them
        vec2 uv = n.xz / (h + 0.12) * vec2(0.62, 0.7) + vec2(3.1, 1.7);
        float f = fbm(uv), f2 = fbm(uv * 2.9 + 9.0);
        float cover = smoothstep(0.54, 0.7, f * 0.78 + f2 * 0.22) * smoothstep(0.02, 0.14, n.y);
        vec2 toSun = normalize(sn.xz + 1e-4) * 0.1;
        float lit = clamp((f - fbm(uv + toSun)) * 5.0 + 0.6, 0.0, 1.0);
        vec3 cloud = mix(vec3(0.5, 0.56, 0.68), vec3(1.5, 1.47, 1.42) * mix(vec3(1.0), vec3(1.12, 0.74, 0.56), gold), lit);
        // seen against the sun a cloud is darker in the body, with a bright silver edge
        cloud = mix(cloud, mix(vec3(2.4, 2.3, 2.1) * sunTint, vec3(0.6, 0.64, 0.74), smoothstep(0.1, 0.7, cover)), smoothstep(0.55, 0.97, sp));
        c = mix(c, cloud * day, cover * 0.95);
        // overcast: one grey deck from edge to edge, with slow folds in it, a little brighter overhead and where the sun is
        if (wx.x > 0.0) {
          float f3 = fbm(uv * 0.42 + 4.0), f4 = fbm(uv * 1.7 + 11.0);
          vec3 deck = mix(vec3(0.6, 0.64, 0.7), vec3(1.2, 1.22, 1.25), smoothstep(0.3, 0.75, f3 * 0.7 + f4 * 0.3)) * (0.72 + 0.4 * h);
          deck += vec3(0.4, 0.38, 0.34) * pow(sp, 6.0);
          deck *= (1.0 - 0.5 * wx.y) * day;
          c = mix(c, deck, wx.x * smoothstep(-0.02, 0.06, n.y));
        }
        // the sky sinks into the air towards the horizon, and the ground side of the dome is air too
        vec3 air = airCol(s, amb, sunC);
        c = mix(c, air, exp(-h * 9.0));
        if (n.y < 0.0) c = mix(air, air * vec3(0.62, 0.6, 0.56), smoothstep(0.0, -0.35, n.y));
        // the sun's own disc: only in the picture, the light it gives comes from the sun lamp
        c += sunTint * (smoothstep(0.99962, 0.9998, s) * 60.0 + pow(sp, 3000.0) * 5.0 + pow(sp, 260.0) * 0.5) * (1.0 - soft) * (1.0 - wx.x) * smoothstep(-0.01, 0.03, n.y);
        // for lighting: a little less blue, so shade is cool without going ink blue
        c = mix(c, vec3(dot(c, vec3(0.3, 0.5, 0.2))), soft * 0.06);
        gl_FragColor = vec4(c, 1.0);
        ${D0}
      }`}),t=new ft(new Po(2200,48,24),e);return t.frustumCulled=!1,t.renderOrder=-10,t}function N0(){let i=new Yt,e=vn(53),t=new xn(1,1,1).translate(0,.5,0),n=[13483944,9337448,10721934,7301734,12168602,8347212];for(let r=0;r<46;r++){let o=r/46*6.2832+e()*.1,a=260+e()*160,l=new ft(t,new gn({color:n[Math.floor(e()*n.length)]}));l.position.set(Math.sin(o)*a,-3,Math.cos(o)*a),l.scale.set(40+e()*50,26+e()*e()*90,40+e()*50),l.rotation.y=o,i.add(l)}let s=new ft(new hi(240,240,16,40,1,!0),new gn({color:4151852,side:un}));return s.position.y=5,i.add(s),i}function Yy(i,e){let t=(l,c,h=c)=>(l.repeat.set(1/c,1/h),l),n=l=>new Ln({roughness:.9,metalness:0,...l}),s={stone:n({}),metal:n({color:4342598,roughness:.4,metalness:.6,envMapIntensity:1.2}),glass:n({color:16777215,roughness:.03,metalness:0,envMapIntensity:1.5}),balustrade:n({color:10335920,roughness:.04,metalness:.1,transparent:!0,opacity:.2,depthWrite:!1,envMapIntensity:2.2}),gravel:n({}),plant:n({color:9277326,roughness:.6,metalness:.3}),paving:n({color:13815237}),setts:n({}),lawn:n({color:14212299}),soil:n({}),brick:n({}),sand:n({map:t(l0("#cdb48a",5,7e3,.07,2),2),roughness:1}),timber:n({}),asphalt:n({}),line:n({color:14276300}),ground:n({color:6713435,roughness:1}),block:n({}),yard:n({}),hedge:n({color:3099943,roughness:1}),water:n({color:16777215,roughness:.05,metalness:0,envMapIntensity:1}),leafCard:n({map:p0(),alphaTest:.36,alphaToCoverage:!0,side:un,vertexColors:!0,roughness:.74}),trunk:n({color:5062451,roughness:1}),paint:new Lo({color:16777215,roughness:.38,metalness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,vertexColors:!0}),person:n({color:16777215,roughness:.9,vertexColors:!1}),ctx:n({color:16777215,roughness:.92}),ctxRoof:n({color:16777215,roughness:.85}),pot:n({color:3815478,roughness:.7}),ctxBit:n({color:16777215,roughness:.85}),gloss:n({color:5263700,roughness:.24,metalness:.4,envMapIntensity:1.1}),pv:n({color:660516,roughness:.12,metalness:.55,envMapIntensity:1.2}),carGlass:n({color:725011,roughness:.06,envMapIntensity:1.35}),carTrim:n({color:16777215,roughness:.55,metalness:.15,vertexColors:!0})};s.water.normalMap=c0(),s.water.normalMap.repeat.set(1/7,1/7),s.water.normalScale.set(.22,.22),s.water.userData.uniforms={tRefl:{value:null},uReflM:{value:new Ve},uReflOn:{value:0},uStill:{value:0},tEdge:{value:null},uEdgeBox:{value:new Rt(0,0,1,1)}};let r=(l,c)=>{la(l),Object.assign(l.uniforms,s.water.userData.uniforms),c&&(l.uniforms.uStill=i,l.uniforms.tSceneDepth=Gs.tSceneDepth,l.uniforms.uOverRes=Gs.uOverRes),l.fragmentShader=l.fragmentShader.replace("void main() {",`uniform sampler2D tRefl; uniform mat4 uReflM; uniform float uReflOn, uStill;
      uniform sampler2D tEdge; uniform vec4 uEdgeBox;
      // how far a point is inside the basin, in metres (negative outside it)
      float edgeW(vec2 p){ return (texture2D(tEdge, (p - uEdgeBox.xy) * uEdgeBox.zw).r - 0.5) * 3.2 - 0.25; }   // the coping overhangs the edge by 0.25
      ${c?"uniform highp sampler2D tSceneDepth; uniform vec2 uOverRes;":""}
      vec3 decW(vec3 e){ return e / max(1.0 - max(e.r, max(e.g, e.b)), 0.004); }
      float netW(vec2 p, float t){
        float c = 0.0;
        for (int i = 0; i < 3; i++) {
          float fi = float(i);
          vec2 q = p * (1.0 + fi * 0.55) + vec2(t * (0.3 + fi * 0.17), -t * 0.21) + fi * 7.3;
          float n = sN3(vec3(q, t * 0.25 + fi * 3.1));
          c += pow(1.0 - abs(n * 2.0 - 1.0), 7.0);
        }
        return c;
      }
      // the surface: a slow swell, the ripples the wind makes on it and a fine chop, each drifting its own way
      vec2 slopeW(vec2 p, float t){
        vec2 a = texture2D(normalMap, p / 6.3 + t * vec2(0.011, 0.019)).xy * 2.0 - 1.0;
        vec2 b = texture2D(normalMap, p.yx / 2.9 + t * vec2(-0.027, 0.014)).xy * 2.0 - 1.0;
        vec2 c = texture2D(normalMap, p / 1.1 + t * vec2(0.04, -0.055)).xy * 2.0 - 1.0;
        return a * 0.5 + b * 0.36 + c * 0.2;
      }
      void main() {
        vec2 slW = slopeW(vWp.xz, uStill);
        vec3 nW = normalize(vec3(slW.x * 0.2, 1.0, slW.y * 0.2));
        float coverW = 1.0;
        ${c?`{
          // the live water only shows where the settled picture has water too: tested at four points of the pixel,
          // so whatever stands in front of it keeps a smooth edge
          float zb = gl_FragCoord.z - 0.00002 - 1.2 * fwidth(gl_FragCoord.z); coverW = 0.0;
          coverW += step(zb, texture2D(tSceneDepth, (gl_FragCoord.xy + vec2(-0.25, -0.25)) / uOverRes).r);
          coverW += step(zb, texture2D(tSceneDepth, (gl_FragCoord.xy + vec2(0.25, -0.25)) / uOverRes).r);
          coverW += step(zb, texture2D(tSceneDepth, (gl_FragCoord.xy + vec2(-0.25, 0.25)) / uOverRes).r);
          coverW += step(zb, texture2D(tSceneDepth, (gl_FragCoord.xy + vec2(0.25, 0.25)) / uOverRes).r);
          if (coverW < 0.5) discard;
          coverW *= 0.25;
        }`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 wV = normalize(cameraPosition - vWp);
        vec3 wR = refract(-wV, nW, 0.75);
        // The basin is over a metre deep. The bent line of sight is followed down through it: it either reaches the
        // floor or, near an edge, meets the wall first, part of the way down.
        const float DEEP = 1.7;
        vec2 run = wR.xz / max(-wR.y, 0.2);
        float d0 = edgeW(vWp.xz), d1 = edgeW(vWp.xz + run * DEEP);
        float hitT = d1 < 0.0 ? clamp(d0 / max(d0 - d1, 1e-3), 0.0, 1.0) : 1.0;
        float depthW = DEEP * hitT;
        vec2 fl = vWp.xz + run * depthW;
        vec3 under;
        if (d1 < 0.0) {
          // the wall: courses of dark stone, greener and dimmer the further down
          float course = smoothstep(0.42, 0.48, abs(fract(depthW / 0.3) - 0.5));
          float along = sH3(vec3(floor((fl.x + fl.y) / 0.6 + floor(depthW / 0.3) * 0.5), floor(depthW / 0.3), 2.0));
          under = mix(vec3(0.11, 0.112, 0.1), vec3(0.075, 0.085, 0.075), along) * (1.0 - 0.45 * course);
          under = mix(under, vec3(0.05, 0.09, 0.06), smoothstep(0.1, DEEP, depthW) * 0.7);
        } else {
          // the floor: big slabs of dark stone under a thin drift of silt, lit by the net of light the ripples gather
          vec2 tl = fl / vec2(0.9, 0.6), tf = abs(fract(tl + vec2(0.5 * mod(floor(tl.y), 2.0), 0.0)) - 0.5);
          float joint = smoothstep(0.46, 0.49, max(tf.x, tf.y));
          float tv = sH3(vec3(floor(tl + vec2(0.5 * mod(floor(tl.y), 2.0), 0.0)), 3.0));
          under = mix(vec3(0.042, 0.052, 0.052), vec3(0.07, 0.078, 0.072), tv) * (1.0 - 0.4 * joint);
          under *= 0.8 + 0.4 * sN3(vec3(fl * 1.7, 1.0));
          float net = netW(fl * 3.4 + slW * 0.5, uStill * 0.6);
          under *= 0.82 + 0.26 * net + 0.06 * net * net;
          // the walls keep the light off the floor beside them
          under *= 0.45 + 0.55 * smoothstep(0.0, 0.7, d1);
        }
        // water takes the light out on the way down and back: red first, so what is deep goes dark green-blue
        float pathW = depthW / max(-wR.y, 0.2) + depthW;
        vec3 through = exp(-pathW * vec3(1.25, 0.66, 0.6));
        vec3 body = vec3(0.008, 0.026, 0.034);
        diffuseColor.rgb = mix(body, under, through);
        // a darker line where the water meets the stone
        diffuseColor.rgb *= 0.75 + 0.25 * smoothstep(0.0, 0.06, d0);
        diffuseColor.a *= coverW;`).replace("#include <normal_fragment_maps>",`
 normal = normalize(mat3(viewMatrix) * nW);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.specularColor = vec3(0.02); material.specularColorBlended = vec3(0.02);`).replace("#include <opaque_fragment>",`
        {
          vec4 rc = uReflM * vec4(vWp, 1.0);
          // the mirror picture is pushed about by the slope of the surface, more so far off where the view is flat
          vec2 ruv = clamp(rc.xy / rc.w + nW.xz * 0.09, 0.002, 0.998);
          vec3 refl = decW(texture2D(tRefl, ruv).rgb);
          float fr = 0.02 + 0.98 * pow(1.0 - saturate(dot(nW, wV)), 5.0);
          outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + totalEmissiveRadiance
            + mix(reflectedLight.indirectSpecular, refl * fr, uReflOn);
        }
        #include <opaque_fragment>`)};s.water.onBeforeCompile=l=>r(l,!1),s.waterLive=n({color:16777215,roughness:.05,metalness:0,envMapIntensity:1,transparent:!0}),s.waterLive.normalMap=s.water.normalMap,s.waterLive.normalScale.copy(s.water.normalScale),s.waterLive.blending=_i,s.waterLive.blendSrc=Ps,s.waterLive.blendDst=Gi,s.waterLive.blendSrcAlpha=ui,s.waterLive.blendDstAlpha=Gi,s.waterLive.onBeforeCompile=l=>r(l,!0),s.waterLive.customProgramCacheKey=()=>"water-live",s.water.customProgramCacheKey=()=>"water-still";let o=(l,c,h)=>{l.customProgramCacheKey=()=>`worn${c}/${h}`,l.onBeforeCompile=u=>{la(u),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= ${(1-c*.55).toFixed(3)} + ${c.toFixed(3)} * (sN3(vWp * ${h.toFixed(4)}) * 0.6 + sN3(vWp * ${(h*5.3).toFixed(4)} + 4.0) * 0.4);`)}};o(s.asphalt,.3,.05),o(s.block,.2,.08),o(s.yard,.36,.035),o(s.paving,.12,.06),o(s.ground,.4,.012),o(s.lawn,.14,.18),o(s.setts,.14,.12),o(s.gravel,.16,.3),s.stone.onBeforeCompile=l=>{la(l),l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float sm = sN3(vWp * 0.21) * 0.6 + sN3(vWp * vec3(1.9, 0.5, 1.9) + 7.0) * 0.4;
      diffuseColor.rgb *= (0.945 + 0.1 * sm) * mix(0.95, 1.0, smoothstep(0.0, 5.0, vWp.y));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, 0.995, 0.965), sN3(vWp * 0.07 + 3.0));`)},Nn(s.stone,e.stone),Nn(s.paving,e.paving),Nn(s.setts,e.setts),Nn(s.lawn,e.lawn),Nn(s.soil,e.soil),Nn(s.brick,e.pavers),Nn(s.timber,e.timber),Nn(s.asphalt,e.asphalt),Nn(s.gravel,e.gravel),Nn(s.block,e.flags),Nn(s.yard,e.yard),s.lawn.normalScale.set(1.6,1.6),s.yard.normalScale.set(1.4,1.4);let a=l=>{let c=l.onBeforeCompile,h=l.customProgramCacheKey();l.customProgramCacheKey=()=>h+"|wet",l.onBeforeCompile=(u,d)=>{c&&c.call(l,u,d),Object.assign(u.uniforms,fs),u.fragmentShader=`uniform sampler2D tWet; uniform mat4 uWetM; uniform float uWet;
        float wetH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wetN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(wetH(i), wetH(i + vec2(1.0, 0.0)), f.x), mix(wetH(i + vec2(0.0, 1.0)), wetH(i + vec2(1.0, 1.0)), f.x), f.y); }
        `+u.fragmentShader.replace("#include <opaque_fragment>",`
        if ( uWet > 0.0 ) {
          vec3 wetP = ( vec4( - vViewPosition - viewMatrix[ 3 ].xyz, 0.0 ) * viewMatrix ).xyz;
          vec3 wetNw = inverseTransformDirection( normal, viewMatrix );
          if ( wetNw.y > 0.8 && wetP.y < 0.5 ) {
            float pud = smoothstep( 0.5, 0.68, 0.65 * wetN( wetP.xz * 0.13 ) + 0.35 * wetN( wetP.xz * 0.41 + 7.0 ) );
            float film = mix( 0.4, 1.0, pud );
            // in a puddle the surface is flat; on the film it follows the grain of the ground
            vec3 wetS = normalize( mix( wetNw, vec3( 0.0, 1.0, 0.0 ), 0.55 + 0.45 * pud ) );
            vec4 rc = uWetM * vec4( wetP.x, 0.0, wetP.z, 1.0 );
            vec2 ruv = clamp( rc.xy / rc.w + wetS.xz * 0.06, 0.002, 0.998 );
            vec3 wr = texture2D( tWet, ruv ).rgb; wr = wr / max( 1.0 - max( wr.r, max( wr.g, wr.b ) ), 0.004 );
            float wf = 0.02 + 0.98 * pow( 1.0 - saturate( dot( wetS, normalize( cameraPosition - wetP ) ) ), 4.5 );
            outgoingLight = mix( outgoingLight, outgoingLight * ( 1.0 - 0.25 * pud ) - reflectedLight.indirectSpecular + wr * wf, film * uWet );
          }
        }
        #include <opaque_fragment>`)},l.needsUpdate=!0};for(let l of["asphalt","paving","setts","block","brick"])s[l]&&a(s[l]);return s.glass.onBeforeCompile=l=>{l.uniforms.uDusk=Lc.uDusk,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGp; varying vec3 vGv; varying vec3 vGn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec4 gpL = instanceMatrix * vec4(position, 1.0);
      #else
        vec4 gpL = vec4(position, 1.0);
      #endif
      vGp = gpL.xyz; vGn = normal;
      vGv = gpL.xyz - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGp; varying vec3 vGv; varying vec3 vGn; vec3 roomGlow; uniform float uDusk;`+I0+`
      float rb(vec2 p, vec2 c, vec2 h, float r){ vec2 q = abs(p - c) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      // What stands in a room, seen side on: p is in metres from the room's left corner on the floor. Gives colour and
      // cover, and the light of any lamp that is on.
      vec4 furnish(vec2 p, float W, float kind, vec3 rnd, float lampOn, out vec3 glow){
        glow = vec3(0.0); vec3 col = vec3(0.0); float a = 0.0;
        float x0 = 0.25 + rnd.x * max(W - 2.85, 0.1);
        if (kind < 0.28) {
          // a sofa with cushions and a floor lamp beside it
          vec3 fab = mix(mix(vec3(0.46, 0.44, 0.41), vec3(0.2, 0.26, 0.33), step(0.45, rnd.y)), vec3(0.5, 0.33, 0.24), step(0.8, rnd.y));
          float seat = rb(p, vec2(x0 + 1.05, 0.3), vec2(1.05, 0.2), 0.08), back = rb(p, vec2(x0 + 1.05, 0.6), vec2(0.98, 0.22), 0.1);
          if (min(seat, back) < 0.0) { a = 1.0; col = fab * (seat < 0.0 ? 1.0 : 0.8); }
          if (min(rb(p, vec2(x0 + 0.45, 0.62), vec2(0.2, 0.17), 0.07), rb(p, vec2(x0 + 1.6, 0.62), vec2(0.2, 0.17), 0.07)) < 0.0) { a = 1.0; col = mix(vec3(0.78, 0.72, 0.6), vec3(0.62, 0.42, 0.28), rnd.z); }
          float lx = x0 + 2.42;
          if (abs(p.x - lx) < 0.014 && p.y < 1.42) { a = 1.0; col = vec3(0.1); }
          if (rb(p, vec2(lx, 1.54), vec2(0.17, 0.13), 0.02) < 0.0) { a = 1.0; col = vec3(0.8, 0.74, 0.62); glow = vec3(1.0, 0.72, 0.42) * lampOn * 1.8; }
        } else if (kind < 0.52) {
          // a dining table with chairs, and a pendant lamp over it
          vec3 wood = mix(vec3(0.4, 0.28, 0.18), vec3(0.64, 0.53, 0.4), rnd.y);
          float cx = x0 + 1.25;
          if (rb(p, vec2(cx, 0.74), vec2(0.85, 0.028), 0.0) < 0.0 || (abs(abs(p.x - cx) - 0.74) < 0.03 && p.y < 0.74)) { a = 1.0; col = wood; }
          float sx = abs(p.x - cx);
          if (rb(vec2(sx, p.y), vec2(1.1, 0.7), vec2(0.025, 0.27), 0.0) < 0.0 || rb(vec2(sx, p.y), vec2(0.9, 0.45), vec2(0.21, 0.025), 0.0) < 0.0 || (abs(sx - 0.72) < 0.018 && p.y < 0.45) || (abs(sx - 1.1) < 0.018 && p.y < 0.45)) { a = 1.0; col = mix(vec3(0.16, 0.16, 0.17), wood * 0.8, step(0.5, rnd.z)); }
          if (abs(p.x - cx) < 0.007 && p.y > 1.8) { a = 1.0; col = vec3(0.08); }
          if (rb(p, vec2(cx, 1.72), vec2(0.2, 0.1), 0.09) < 0.0) { a = 1.0; col = mix(vec3(0.14), vec3(0.75, 0.6, 0.35), step(0.5, rnd.x)); glow = vec3(1.0, 0.74, 0.44) * lampOn * 1.5; }
        } else if (kind < 0.74) {
          // a bed: headboard, linen, pillows, and a lamp on the bedside table
          vec3 linen = mix(vec3(0.82, 0.8, 0.76), vec3(0.62, 0.68, 0.72), step(0.6, rnd.y));
          if (rb(p, vec2(x0 + 1.1, 0.18), vec2(1.02, 0.1), 0.02) < 0.0) { a = 1.0; col = vec3(0.3, 0.22, 0.16); }
          if (rb(p, vec2(x0 + 1.1, 0.4), vec2(1.0, 0.14), 0.06) < 0.0) { a = 1.0; col = p.x > x0 + 1.5 ? mix(vec3(0.45, 0.33, 0.3), vec3(0.3, 0.36, 0.42), rnd.z) : linen; }
          if (rb(p, vec2(x0 + 0.07, 0.62), vec2(0.06, 0.5), 0.03) < 0.0) { a = 1.0; col = mix(vec3(0.38, 0.36, 0.36), vec3(0.42, 0.3, 0.2), rnd.z); }
          if (rb(p, vec2(x0 + 0.42, 0.61), vec2(0.24, 0.09), 0.07) < 0.0) { a = 1.0; col = vec3(0.9, 0.89, 0.86); }
          if (rb(p, vec2(x0 + 2.45, 0.25), vec2(0.2, 0.25), 0.02) < 0.0) { a = 1.0; col = vec3(0.36, 0.26, 0.18); }
          if (rb(p, vec2(x0 + 2.45, 0.74), vec2(0.12, 0.1), 0.02) < 0.0 || (abs(p.x - x0 - 2.45) < 0.012 && p.y > 0.5 && p.y < 0.66)) { a = 1.0; col = vec3(0.82, 0.76, 0.64); glow = vec3(1.0, 0.72, 0.42) * lampOn * 1.6; }
        } else {
          // a big plant in a pot, and a sideboard with a screen on it
          if (rb(p, vec2(x0 + 0.35, 0.22), vec2(0.17, 0.22), 0.04) < 0.0) { a = 1.0; col = mix(vec3(0.6, 0.36, 0.25), vec3(0.8, 0.79, 0.76), step(0.5, rnd.y)); }
          if (abs(p.x - x0 - 0.35) < 0.02 && p.y > 0.4 && p.y < 1.0) { a = 1.0; col = vec3(0.2, 0.16, 0.1); }
          float leaf = length((p - vec2(x0 + 0.35, 1.2)) * vec2(1.0, 0.8)) - (0.34 + 0.16 * sN3(vec3(p * 7.0, rnd.x * 9.0)));
          if (leaf < 0.0) { a = 1.0; col = mix(vec3(0.1, 0.24, 0.1), vec3(0.24, 0.4, 0.16), sN3(vec3(p * 13.0, 2.0))); }
          if (rb(p, vec2(x0 + 1.8, 0.3), vec2(0.72, 0.28), 0.02) < 0.0) { a = 1.0; col = mix(vec3(0.44, 0.32, 0.22), vec3(0.8, 0.78, 0.74), step(0.6, rnd.z)); }
          if (rb(p, vec2(x0 + 1.8, 1.0), vec2(0.58, 0.33), 0.02) < 0.0) { a = 1.0; col = vec3(0.02, 0.025, 0.035); glow = vec3(0.25, 0.4, 0.6) * lampOn * 0.5 * (0.6 + 0.4 * sN3(vec3(p * 3.0, rnd.y * 7.0))); }
        }
        return vec4(col, a);
      }
`).replace("#include <color_fragment>",`
      {
        vec3 gn = normalize(vGn);
        vec3 gt = abs(gn.x) > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        float face = abs(gn.x) > 0.5 ? (gn.x > 0.0 ? 1.0 : 2.0) : (gn.z > 0.0 ? 3.0 : 4.0);
        vec3 rd = normalize(vGv);
        vec3 d3 = vec3(dot(rd, gt), rd.y, max(-dot(rd, gn), 0.04));
        const float W = 3.4, D = 4.4;
        float u = dot(vGp, gt) + 40.0;
        float fy = (vGp.y - ${In.toFixed(2)}) / ${Yn.toFixed(2)};
        float fl = floor(fy), ry = fract(fy) * ${Yn.toFixed(2)}, Hc = 2.72;
        if (vGp.y < ${In.toFixed(2)}) { fl = -1.0; ry = vGp.y; Hc = ${(In-.5).toFixed(2)}; }
        float cell = floor(u / W);
        vec3 rp = vec3(u - cell * W, min(ry, Hc - 0.02), 0.0), size = vec3(W, Hc, D);
        vec3 seed = vec3(cell, fl, face * 7.0);
        float r1 = sH3(seed), r2 = sH3(seed + 3.1), r3 = sH3(seed + 9.7);
        vec3 dd = d3 + vec3(1e-4);
        vec3 tt = (step(vec3(0.0), dd) * size - rp) / dd;
        float t = min(tt.x, min(tt.y, tt.z));
        vec3 hp = rp + dd * t;
        vec3 wall = mix(vec3(0.66, 0.62, 0.56), vec3(0.78, 0.77, 0.74), r1), rc;
        float roomLamp = 0.0;
        if (t == tt.z) {
          vec2 q = hp.xy / size.xy;
          rc = wall * 0.86;
          float door = step(0.6, q.x) * step(q.x, 0.84) * step(q.y, 0.78);
          rc = mix(rc, vec3(0.30, 0.22, 0.16), door * step(0.45, r2));
          if (r3 > 0.5 && r3 < 0.78) {
            // shelves of books
            float inS = step(0.07, q.x) * step(q.x, 0.5) * step(0.04, q.y) * step(q.y, 0.82);
            vec2 bk = vec2(floor(hp.x / 0.055), floor(hp.y / 0.34));
            vec3 book = mix(vec3(0.5, 0.2, 0.16), mix(vec3(0.82, 0.78, 0.68), vec3(0.16, 0.26, 0.36), sH3(vec3(bk, 5.0))), sH3(vec3(bk, 1.0))) * step(fract(hp.y / 0.34), 0.62 + 0.2 * sH3(vec3(bk, 9.0)));
            rc = mix(rc, mix(book + vec3(0.03), vec3(0.3, 0.22, 0.15), step(0.9, fract(hp.y / 0.34))), inS);
          } else {
            float pic = step(0.16, q.x) * step(q.x, 0.42) * step(0.42, q.y) * step(q.y, 0.7);
            vec3 art = mix(vec3(0.2, 0.3, 0.38), vec3(0.7, 0.5, 0.3), sN3(vec3(hp.xy * 4.0, r3 * 20.0))) * (0.5 + r3);
            float frame = step(0.175, q.x) * step(q.x, 0.405) * step(0.44, q.y) * step(q.y, 0.68);
            rc = mix(rc, mix(vec3(0.12), art, frame), pic * step(r2, 0.75));
          }
          // a kitchen run in some: worktop, cupboards above
          float kit = step(0.9, r1) * step(q.x, 0.56);
          rc = mix(rc, mix(vec3(0.82, 0.81, 0.78), vec3(0.24, 0.26, 0.28), r3), kit * (step(q.y, 0.33) + step(0.52, q.y) * step(q.y, 0.8)));
        } else if (t == tt.y) {
          if (dd.y > 0.0) {
            // ceiling, with downlights
            vec2 sp = fract(hp.xz / 1.13) - 0.5;
            float spot = step(length(sp), 0.07);
            rc = vec3(0.8); roomLamp = spot * 3.0;
          } else {
            rc = mix(vec3(0.4, 0.29, 0.2), vec3(0.5, 0.47, 0.42), step(0.5, r3)) * (0.92 + 0.08 * step(0.5, fract(hp.x / 0.28)));
            float rug = step(0.45, hp.x) * step(hp.x, W - 0.45) * step(0.7, hp.z) * step(hp.z, 3.1) * step(0.35, r1);
            vec3 rugC = mix(vec3(0.62, 0.57, 0.5), mix(vec3(0.45, 0.24, 0.2), vec3(0.24, 0.3, 0.38), step(0.5, r3)), step(0.5, r2)) * (0.9 + 0.1 * step(0.5, fract(hp.z / 0.22)));
            rc = mix(rc, rugC, rug);
          }
        } else rc = wall * 0.74;
        // furniture on two planes at different depths, so it slides against the walls as the view moves, and now and
        // then somebody standing in the room
        float hz = hp.z; vec3 lampGlow = vec3(0.0);
        float lamp = step(mix(0.66, 0.24, uDusk), r2);   // a third have the lamps on by day, most by dusk
        {
          float zf = 2.5 + r1;
          if (zf < hp.z) {
            vec3 pf = rp + dd * (zf / dd.z); vec3 g;
            vec4 fu = furnish(pf.xy, W, fract(r2 * 7.31), vec3(fract(r1 * 5.7), r3, r2), lamp, g);
            if (fu.a > 0.5) { rc = fu.rgb; hz = zf; lampGlow = g; roomLamp = 0.0; }
          }
          if (r1 > 0.84 && 1.75 < hp.z) {
            vec3 pp = rp + dd * (1.75 / dd.z); float px = 0.6 + r2 * (W - 1.2);
            if (min(rb(pp.xy, vec2(px, 0.74), vec2(0.17, 0.74), 0.15), length(pp.xy - vec2(px, 1.61)) - 0.105) < 0.0) {
              rc = pp.y > 1.49 ? vec3(0.56, 0.42, 0.34) : pp.y < 0.82 ? vec3(0.1, 0.11, 0.15) : mix(vec3(0.16, 0.2, 0.28), vec3(0.6, 0.56, 0.5), r3);
              hz = 1.75; lampGlow = vec3(0.0); roomLamp = 0.0;
            }
          }
          zf = 0.8 + r3 * 0.8;
          if (zf < hp.z) {
            vec3 pf = rp + dd * (zf / dd.z); vec3 g;
            vec4 fu = furnish(pf.xy, W, fract(r3 * 9.17 + 0.37), vec3(fract(r2 * 3.3 + 0.5), r1, r3), lamp, g);
            if (fu.a > 0.5) { rc = fu.rgb; hz = zf; lampGlow = g; roomLamp = 0.0; }
          }
        }
        // daylight falls off into the room; a third of them have the lamps on
        float fall = mix(1.0, 0.26, smoothstep(0.0, D, hz));
        roomGlow = rc * fall * (0.15 + 0.07 * r1) * (1.0 - 0.75 * uDusk) + (rc * vec3(1.0, 0.74, 0.46) * lamp * 0.34 + lampGlow + vec3(1.0, 0.8, 0.55) * roomLamp * lamp) * (1.0 + 0.35 * uDusk);
        // seen through body-tinted glass
        roomGlow *= vec3(0.8, 0.95, 0.93);
        // curtains at the sides, or a blind right down
        float x01 = rp.x / W, cur = 0.0; vec3 cc = vec3(0.62, 0.61, 0.58);
        if (r3 < 0.26) cur = max(step(x01, 0.08 + r1 * 0.16), step(1.0 - 0.06 - r2 * 0.18, x01)) * 0.82;
        else if (r3 > 0.94) { cur = step(ry, 2.72) * step(0.3 + r1 * 1.4, ry) * 0.96; cc = vec3(0.6, 0.59, 0.57) * (0.9 + 0.1 * step(0.5, fract(ry * 9.0))); }
        cc *= 0.82 + 0.18 * sin(u * 34.0 + r1 * 6.0);
        diffuseColor.rgb = cc * cur * 0.7;
        roomGlow *= 1.0 - cur;
      }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      #ifdef USE_COLOR
        // no two panes sit quite flat, which is what breaks the reflection up
        normal = normalize(normal + (vec3(vColor.r, vColor.g, vColor.b) - 0.5) * 0.045);
      #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += roomGlow;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.specularColor = vec3(0.19, 0.2, 0.215); material.specularColorBlended = vec3(0.19, 0.2, 0.215);`)},s.leafCard.color.setScalar(qy),s.leafCard.userData.uniforms={uSunM:{value:new Ve},uSunCol:{value:new Oe(0,0,0)},uSunDirW:{value:Zn.clone()},uThru:{value:new me(.3,1.1)}},s.leafCard.onBeforeCompile=l=>{l.uniforms.uTime=i,Object.assign(l.uniforms,s.leafCard.userData.uniforms),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vWpL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.29;
        float sway = (sin(uTime * 1.25 + ph + position.y * 3.0) * 0.006 + sin(uTime * 2.3 + ph * 1.7 + position.x * 9.0) * 0.003) * smoothstep(0.25, 1.0, position.y);
        transformed.x += sway; transformed.z += sway * 0.6;
      #endif
      vec4 wpL = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wpL = instanceMatrix * wpL;
      #endif
      vWpL = (modelMatrix * wpL).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWpL; uniform mat4 uSunM; uniform vec3 uSunCol, uSunDirW; uniform vec2 uThru;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      {
        float open = 1.0;
        #if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_PCF ) && NUM_DIR_LIGHT_SHADOWS > 0
          vec4 sc = uSunM * vec4(vWpL + uSunDirW * 5.0, 1.0); sc.xyz /= sc.w;
          if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) open = texture(directionalShadowMap[0], vec3(sc.xy, sc.z - 0.0008));
        #endif
        vec3 Ls = normalize((viewMatrix * vec4(uSunDirW, 0.0)).xyz);
        float thru = pow(saturate(dot(geometryViewDir, -Ls)), 3.0), away = saturate(-dot(geometryNormal, Ls));
        reflectedLight.directDiffuse += uSunCol * material.diffuseColor * vec3(1.25, 1.05, 0.3) * (open * (uThru.x * away + uThru.y * thru) * RECIPROCAL_PI);
        // and skylight gets passed from leaf to leaf, so the shaded depth of a crown is dim, not black
        reflectedLight.indirectDiffuse += vec3(0.3, 0.42, 0.6) * material.diffuseColor * RECIPROCAL_PI;
      }`)},s}function Zy(i){let e=i.height,t={px:[],nx:[],pz:[],nz:[]},n=e-.35;for(let s of ea){let r=ta[s.tpl];for(let o of r.openings)if(!(o.at!==0||o.kind!=="window"&&o.kind!=="slide"))if(o.axis==="z"){let a=o.a,l=o.b;o.kind==="slide"&&(a=r.balcony.rect[0],l=r.balcony.rect[2]);let c=s.sz*(_t-Wi-a),h=s.sz*(_t-Wi-l);t[s.sx>0?"px":"nx"].push({s0:Math.min(c,h),s1:Math.max(c,h),y0:o.kind==="slide"?.3:In-.2,y1:n,kind:o.kind==="slide"?"bay":"window"})}else{let a=s.sx*(et-Wi-o.a),l=s.sx*(et-Wi-o.b);t[s.sz>0?"pz":"nz"].push({s0:Math.min(a,l),s1:Math.max(a,l),y0:In-.2,y1:n,kind:"window"})}}return t.nx.push({s0:-3.6,s1:-2.5,y0:In-.2,y1:n,kind:"window"}),t.nx.push({s0:-1.5,s1:-.4,y0:In-.2,y1:n,kind:"window"}),t.px.push({s0:-3.5,s1:-.1,y0:0,y1:3.5,kind:"door"}),t}function jy(i,e,t){let n=new Yt;n.position.set(i.x,0,i.z),n.rotation.y=i.rot,n.name=`tower-${i.id}`;let s=i.height,r=s+1.1,o=Xy,a=new zt,l=new zt,c=new zt,h=new zt;l.box(-(et-o),0,-(_t-o),et-o,s,_t-o,null,"-y"),c.box(-(et-o),s,-(_t-o),et-o,s+.12,_t-o,null,"-y");let u=new zt,d=new zt,f=new zt,p=new zt,v=new xn(1,1,1),m=new Zt(v,e.plant,420),g=new Zt(new hi(.5,.5,1,16).translate(0,.5,0),e.metal,24,{shadow:!1}),_=new Zt(new xn(1,.04,1).rotateX(.2).translate(0,.42,0),e.pv,60),y=new Zt(Eu(),e.leafCard,90,{shadow:!1}),b=new Oe,S=s+.12;for(let[Y,W,de,fe]of[[-et-.05,-_t-.05,et+.05,-_t+o+.05],[-et-.05,_t-o-.05,et+.05,_t+.05],[-et-.05,-_t,-et+o+.05,_t],[et-o-.05,-_t,et+.05,_t]])l.box(Y,r,W,de,r+.07,fe);for(let[Y,W,de,fe]of[[-et+1.1,-_t+1.1,et-1.1,-_t+1.18],[-et+1.1,_t-1.18,et-1.1,_t-1.1],[-et+1.1,-_t+1.1,-et+1.18,_t-1.1],[et-1.18,-_t+1.1,et-1.1,_t-1.1]])l.box(Y,S+.16,W,de,S+.22,fe);for(let Y=0;Y<9;Y++)for(let W of[-1,1])l.box(W*(et-1.14)-.04,S,-_t+1.2+Y*(2*_t-2.4)/8-.04,W*(et-1.14)+.04,S+.16,-_t+1.2+Y*(2*_t-2.4)/8+.04);a.box(-4.3,s,-4.7,-.3,s+2.75,1.3,null,"-y"),l.box(-4.6,s+2.75,-5,0,s+2.9,1.6),l.box(-2.9,S,1.3,-1.9,S+2.1,1.36),l.box(-4,S+.5,1.3,-3.3,S+1.9,1.35),l.box(-3.75,s+2.9,-4.25,-3.65,s+6.4,-4.15),l.box(-4.15,s+5.6,-4.22,-3.25,s+5.66,-4.18),l.box(-3.72,s+5,-4.6,-3.68,s+5.06,-3.8);{for(let q=0;q<15;q++){let we=S+.25+q*1.8/14;m.add((-7.7+.6)/2,we,3.4,.6- -7.7,.09,.05),m.add((-7.7+.6)/2,we,11.3,.6- -7.7,.09,.05),m.add(-7.7,we,(3.4+11.3)/2,.05,.09,11.3-3.4),m.add(.6,we,(3.4+11.3)/2,.05,.09,11.3-3.4)}for(let[q,we]of[[-7.7,3.4],[.6,3.4],[-7.7,11.3],[.6,11.3],[(-7.7+.6)/2,3.4],[(-7.7+.6)/2,11.3],[-7.7,(3.4+11.3)/2],[.6,(3.4+11.3)/2]])l.box(q-.05,S,we-.05,q+.05,S+2.1+.1,we+.05);let We=(q,we,Ze,je,ht,qe)=>{h.box(q,S+.25,we,q+Ze,S+.25+ht,we+je,null,"-y"),l.box(q+.1,S,we+.1,q+Ze-.1,S+.25,we+je-.1,null,"-y");for(let yt=0;yt<qe;yt++)g.add(q+Ze*(yt+.5)/qe,S+.25+ht,we+je/2,Math.min(je,Ze/qe)*.72,.18,Math.min(je,Ze/qe)*.72);l.box(q+.15,S+.6,we-.03,q+Ze-.15,S+ht,we,null,"")};We(-7.7+.7,3.4+.8,3.2,1.7,1.5,3),We(-7.7+.7,3.4+3.4,2.4,1.6,1.3,2),We(-7.7+4.6,3.4+.9,2.2,2.6,1.6,2),We(-7.7+.9,3.4+5.8,4.2,1.4,1.1,4),h.box(-7.7+3.9,S+.9,3.4+1.3,-7.7+4.6,S+1.4,3.4+1.9),h.box(-7.7+5.2,S+.5,1.3,-7.7+5.9,S+1.1,3.4+.9);for(let q=0;q<3;q++)l.box(-7.7+5+q*.16,S+.3,3.4+3.9,-7.7+5.08+q*.16,S+.38,11.3-.5);for(let q=3.4+4.2;q<11.3-.6;q+=1.4)l.box(-7.7+4.95,S,q,-7.7+5.45,S+.3,q+.12)}for(let[Y,W,de,fe,xe]of[[3.2,-9.6,2.6,1.4,1.1],[5.2,-3.4,1.6,1.6,.9],[3,5.2,3.4,1.8,1.2],[-6.6,-9.4,1.8,1.2,.8],[5.6,9.2,1.4,1.4,1]])h.box(Y,S+.2,W,Y+de,S+.2+xe,W+fe,null,"-y"),l.box(Y+.1,S,W+.1,Y+de-.1,S+.2,W+fe-.1,null,"-y"),g.add(Y+de/2,S+.2+xe,W+fe/2,Math.min(de,fe)*.7,.14,Math.min(de,fe)*.7);for(let Y=0;Y<13;Y++)p.box(.9,s+.1,-10.4+Y*1.62,1.9,S+.03,-10.4+Y*1.62+1.5,null,"-y");for(let[Y,W]of[[-6.2,-3],[6.6,-7.4],[6.8,2.4],[-2.2,-9.6]])l.box(Y-.12,S,W-.12,Y+.12,S+.7,W+.12,null,"-y"),l.box(Y-.2,S+.7,W-.2,Y+.2,S+.78,W+.2);let w=Zy(i),x={px:(Y,W,de,fe)=>a.box(et-o,de,Y,et,fe,W,null,"-y"),nx:(Y,W,de,fe)=>a.box(-et,de,Y,-(et-o),fe,W,null,"-y"),pz:(Y,W,de,fe)=>a.box(Y,de,_t-o,W,fe,_t,null,"-y"),nz:(Y,W,de,fe)=>a.box(Y,de,-_t,W,fe,-(_t-o),null,"-y")},E=(Y,W,de,fe,xe,We,q,we,Ze="")=>{W==="px"?Y.box(et-we,xe,de,et-q,We,fe,null,Ze):W==="nx"?Y.box(-et+q,xe,de,-et+we,We,fe,null,Ze):W==="pz"?Y.box(de,xe,_t-we,fe,We,_t-q,null,Ze):Y.box(de,xe,-_t+q,fe,We,-_t+we,null,Ze)},P=w.px.filter(Y=>Y.kind!=="door"),C=Math.min(...P.map(Y=>Y.s0)),A=Math.max(...P.map(Y=>Y.s1)),D=In-.2,U=s-.25;x.pxDark=(Y,W,de,fe)=>{de<D&&a.box(et-o,de,Y,et,Math.min(fe,D),W,null,"-y"),fe>U&&a.box(et-o,Math.max(de,U),Y,et,fe,W,null,"-y");let xe=Math.max(de,D),We=Math.min(fe,U);We>xe&&u.box(et-o,xe,Y,et-.13,We,W,null,"-y")};for(let Y=1;Y<=i.floors;Y++)E(u,"px",C-.02,A+.02,pi(Y)-.58,pi(Y)+.08,.05,o-.02);E(u,"px",C-.02,A+.02,U-.3,U,.05,o-.02);for(let Y of["px","nx","pz","nz"]){let W=Y[1]==="x"?_t+.05:et+.05;E(a,Y,-W,W,s-.05,s+.2,-.05,.02),E(a,Y,-W,W,0,.55,-.05,.02,"-y")}for(let Y of["px","nx","pz","nz"])for(let W of w[Y]){if(W.kind==="door")continue;let de=Y==="px";if(E(de?u:l,Y,W.s0,W.s0+.07,W.y0,W.y1,.1,o-.02),E(de?u:l,Y,W.s1-.07,W.s1,W.y0,W.y1,.1,o-.02),W.kind==="window"&&!de)for(let fe=1;fe<=i.floors;fe++)E(l,Y,W.s0,W.s1,pi(fe)+.04,pi(fe)+.1,.02,o-.02)}for(let Y of["px","nx","pz","nz"]){let W=Y[1]==="x"?_t:et-o,de=new Set([-W,W]);for(let xe of w[Y])de.add(Ht(xe.s0,-W,W)),de.add(Ht(xe.s1,-W,W));let fe=[...de].sort((xe,We)=>xe-We);for(let xe=0;xe<fe.length-1;xe++){let We=fe[xe],q=fe[xe+1];if(q-We<1e-4)continue;let we=(We+q)/2,Ze=w[Y].filter(qe=>qe.s0<=we&&qe.s1>=we).map(qe=>[qe.y0,qe.y1]).sort((qe,yt)=>qe[0]-yt[0]),je=0,ht=Y==="px"&&We>=C-.001&&q<=A+.001?x.pxDark:x[Y];for(let[qe,yt]of Ze)qe>je+.001&&ht(We,q,je,qe),je=Math.max(je,yt);je<r&&ht(We,q,je,r)}}let L=3200,z=new xn(1,1,1),B=new Zt(z,e.glass,L,{shadow:!1}),k=new Zt(z,e.metal,4*i.floors+8),$=new Zt(z,e.balustrade,12*i.floors+8,{shadow:!1,receive:!1}),V=new Oe,J=()=>V.setRGB(t(),t(),t()),Q=new Zt(Eu(),e.leafCard,90*i.floors+16,{shadow:!1}),le=new Zt(z,e.pot,26*i.floors+16,{shadow:!1}),Ie=[5010486,5734203,4088881,6786117,9076662,11698076],ne=(Y,W,de,fe,xe)=>{let We=et-o+.03,q=_t-o+.03;Y==="px"?B.add(We,de,W,.06,xe,fe,0,J()):Y==="nx"?B.add(-We,de,W,.06,xe,fe,0,J()):Y==="pz"?B.add(W,de,q,fe,xe,.06,0,J()):B.add(W,de,-q,fe,xe,.06,0,J())},ge=(Y,W,de,fe,xe,We)=>{let q=de-W,we=Math.max(1,Math.round(q/We)),Ze=.07,je=(q-Ze*(we+1))/we;for(let ht=0;ht<we;ht++)ne(Y,W+Ze+je/2+ht*(je+Ze),fe,je,xe)};for(let Y of["px","nx","pz","nz"])for(let W of w[Y]){if(W.kind==="door"){ge(Y,W.s0,W.s1,1.7,3.2,1.1),l.box(et-.2,3.5,W.s0-.5,et+2.6,3.68,W.s1+.5);continue}W.kind==="bay"&&ge(Y,W.s0,W.s1,.4+(In-1.1)/2,In-1.1,1.2);for(let de=1;de<=i.floors;de++){let fe=pi(de);if(ge(Y,W.s0,W.s1,fe+.1+1.225,2.45,W.kind==="bay"?1.15:.95),W.kind!=="bay")continue;let xe=Y==="px"?1:-1,We=W.s1-W.s0+.3,q=(W.s0+W.s1)/2;k.add(xe*(et-o+(mi+o)/2),fe-.1,q,mi+o,.2,We),$.add(xe*(et+mi-.03),fe+.55,q,.03,1.1,We),$.add(xe*(et+mi/2),fe+.55,W.s0-.135,mi,1.1,.03),$.add(xe*(et+mi/2),fe+.55,W.s1+.135,mi,1.1,.03);{let Ze=et+mi,je=xe>0?Ze-.06:-Ze,ht=xe>0?Ze:-Ze+.06,qe=xe>0?et-o:-Ze,yt=xe>0?Ze:-(et-o);l.box(je,fe+1.1,W.s0-.17,ht,fe+1.15,W.s1+.17),l.box(qe,fe+1.1,W.s0-.17,yt,fe+1.15,W.s0-.11),l.box(qe,fe+1.1,W.s1+.11,yt,fe+1.15,W.s1+.17)}if(t()<.72&&W.s1-W.s0>1.6){let Ze=W.s1-W.s0,je=Ze*(.45+t()*.45),ht=W.s0+.15+t()*(Ze-je-.3),qe=xe*(et+mi-.24);le.add(qe,fe+.2,ht+je/2,.3,.4,je);let yt=Ie[Math.floor(t()*4)];for(let bt=ht+.22;bt<ht+je-.1;bt+=.42+t()*.22){let tt=.5+t()*.3;Q.add(qe,fe+.36,bt,tt,tt*(.7+t()*.4),tt,t()*6.28,V.set(yt).multiplyScalar(.7+t()*.35)),t()<.5&&Q.add(xe*(et+mi+.07),fe+.2-t()*.4,bt,.26,.6+t()*.5,tt*.9,t()*6.28,V.set(yt).multiplyScalar(.62+t()*.3))}}let we=t();if(we<.8){let Ze=1+Math.floor(t()*4);for(let je=0;je<Ze;je++){let ht=W.s0+.35+t()*(W.s1-W.s0-.7),qe=xe*(et+mi-.32-t()*.25),yt=.32+t()*.2;le.add(qe,fe+yt*.5,ht,yt,yt,yt);let bt=.55+t()*.55;Q.add(qe,fe+yt*.9,ht,bt,bt*(.9+t()*.7),bt,t()*6.28,V.set(Ie[Math.floor(t()*Ie.length)]).multiplyScalar(.8+t()*.3))}}if(we>.4&&W.s1-W.s0>2.4){let Ze=q+(t()-.5)*(W.s1-W.s0-2.2),je=xe*(et+.72);le.add(je,fe+.7,Ze,.66,.05,.66),le.add(je,fe+.35,Ze,.07,.7,.07);for(let ht of[-.62,.62])le.add(je,fe+.42,Ze+ht,.42,.05,.42),le.add(je,fe+.66,Ze+ht*1.3,.4,.5,.04)}}}let Te=(Y,W,de=!0)=>{let fe=new ft(Y.build(),W);return fe.castShadow=de,fe.receiveShadow=!0,n.add(fe),fe};return Te(a,e.stone),Te(l,e.metal),Te(c,e.gravel,!1),Te(h,e.plant),Te(u,e.gloss),d.empty||Te(d,e.timber),f.empty||Te(f,e.lawn,!1),Te(p,e.paving,!1),n.add(B.done(),k.done(),$.done(),Q.done(),le.done(),m.done(),g.done(),_.done(),y.done()),$.mesh.renderOrder=2,n}function Ky(i,e,t=0){let n=vn(i*97+e*13+t*7+5),s=(b=0,S=0,w=0)=>new O(b,S,w),r=[],o=[],a=[],l=[],c=[],h=[],u=s(0,1,0),d=new wn,f=new Ve,p=s(1,1,1),v=(b,S,w,x,E=5)=>{let P=s().subVectors(S,b),C=P.length();if(C<1e-4||t>1)return;let A=new hi(x,w,C,t?4:E,1,!0).toNonIndexed();A.applyMatrix4(f.compose(s().addVectors(b,S).multiplyScalar(.5),d.setFromUnitVectors(u,P.normalize()),p));for(let D of A.attributes.position.array)c.push(D);for(let D of A.attributes.normal.array)h.push(D);A.dispose()},m=(b,S,w,x,E,P)=>{let C=s(n()-.5,n()-.5,n()-.5).cross(S).normalize(),A=s().crossVectors(S,C),D=E%2*.5,U=Math.floor(E/2)*.5,L=n()>.5?-1:1,z=x*(.93+n()*.15),B=x*(.82+n()*.22);for(let[k,$]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let V=C.x*k+A.x*$,J=C.y*k+A.y*$,Q=C.z*k+A.z*$;r.push(b.x+V*w,b.y+J*w,b.z+Q*w);let le=P.x+V*.28,Ie=P.y+J*.28,ne=P.z+Q*.28,ge=Math.hypot(le,Ie,ne)||1;o.push(le/ge,Ie/ge,ne/ge),a.push(z,x,B),l.push(D+(L*k*.5+.5)*.5,U+($*.5+.5)*.5)}},g=(b,S,w,x,E,P)=>{for(let C=0;C<w;C++){let A,D,U,L;do A=n()*2-1,D=n()*2-1,U=n()*2-1,L=A*A+D*D+U*U;while(L>1||L<.04||D<-.6*Math.sqrt(L));let z=Math.sqrt(L);A/=z,D/=z,U/=z;let B=.42+.58*Math.sqrt(n()),k=S*B,$=s(b.x+A*k,b.y+D*k*.86,b.z+U*k),V=s(A+(n()-.5),D+.4+(n()-.5),U+(n()-.5)).normalize(),J=s().subVectors($,E).normalize(),Q=s(A*.55+J.x*.45,D*.55+J.y*.45+.25,U*.55+J.z*.45).normalize(),le=(B-.42)/.58,Ie=Ht(.55+D*.45+($.y-E.y)*1.3,0,1);m($,V,x*(.8+n()*.45),(.4+.6*le)*(.48+.52*Ie)*(.86+n()*.28),typeof P=="function"?P():P,Q)}};if(e!==2){let b=e===1,S=b?.26:.3,w=b?.63:.62,x=b?.24:.33,E=b?.34:.28,P=t===0?b?14:17:t===1?9:5,C=t===0?24:t===1?11:6,A=t===0?.086:t===1?.125:.19,D=s((n()-.5)*.07,0,(n()-.5)*.07),U=s(D.x,w,D.z),L=s(D.x*.6,S,D.z*.6),z=s(D.x*1.3,w+E*(b?.6:.15),D.z*1.3);v(s(),s(L.x*.4,S*.5,L.z*.4),.026,.02,7),v(s(L.x*.4,S*.5,L.z*.4),L,.02,.016,7),v(L,z,.016,.005);let B=()=>Math.floor(n()*3);for(let k=0;k<P;k++){let $=1-(k+.5)/P*1.55,V=Math.sqrt(Math.max(0,1-$*$)),J=k*2.39996+n()*.7,Q=.6+n()*.32,le=s(U.x+Math.cos(J)*V*x*Q,w+$*E*Q,U.z+Math.sin(J)*V*x*Q),Ie=(t===2?.2:t===1?.165:.132)*(.82+n()*.42)*(b?.9:1);g(le,Ie,C,A,U,B);let ne=s().lerpVectors(L,z,Ht((le.y-S)/(z.y-S)-.32,0,.8)),ge=s().lerpVectors(ne,le,.55);ge.y-=.025,ge.x+=(n()-.5)*.04,ge.z+=(n()-.5)*.04,v(ne,ge,.0105,.007),v(ge,le,.007,.003,4)}}else{let b=s(0,.5,0);v(s(),s(0,.5,0),.021,.012,6),v(s(0,.5,0),s(0,.97,0),.012,.003);let S=t===0?9:t===1?5:3,w=t===0?6:t===1?5:4,x=t===0?6:t===1?4:3;for(let E=0;E<S;E++){let P=E/(S-1),C=.15+P*.77,A=.21*(1-P*.88)+.014,D=Math.max(3,Math.round(w*(1-P*.5)));for(let U=0;U<D;U++){let L=U/D*6.2832+E*1.3+n()*.5;g(s(Math.cos(L)*A*.6,C-A*.3,Math.sin(L)*A*.6),A*.62+.02,x,(t===0?.062:t===1?.09:.15)*(1-P*.45),b,3)}}g(s(0,.95,0),.03,3,t===0?.035:.06,b,3)}let _=new Vt;_.setAttribute("position",new rt(r,3)),_.setAttribute("normal",new rt(o,3)),_.setAttribute("color",new rt(a,3)),_.setAttribute("uv",new rt(l,2));let y=null;return c.length&&(y=new Vt,y.setAttribute("position",new rt(c,3)),y.setAttribute("normal",new rt(h,3))),{leaves:_,wood:y}}function U0(i){let e=vn(i?61:53),t=(c=0,h=0,u=0)=>new O(c,h,u),n=[],s=[],r=[],o=[],a=i?7:11;for(let c=0;c<a;c++){let h=c/a*6.2832+e()*.6,u=i?.25+e()*.3:e()*1.25,d=t(Math.cos(h)*Math.cos(u),Math.sin(u),Math.sin(h)*Math.cos(u)),f=i?.12+e()*.1:.2+e()*.16,p=t(d.x*f,i?.36:.26+d.y*f*.9,d.z*f),v=i?t(d.x+(e()-.5)*.5,.35,d.z+(e()-.5)*.5).normalize():t(d.x+(e()-.5)*.9,d.y+.3+(e()-.5)*.9,d.z+(e()-.5)*.9).normalize(),m=i?t(0,1,0).cross(v).normalize():t(e()-.5,e()-.5,e()-.5).cross(v).normalize(),g=t().crossVectors(v,m),_=i?.36:.27*(.8+e()*.4),y=t(d.x*.7,d.y*.7+.6,d.z*.7).normalize(),b=(i?.75:.5+.5*Ht(d.y*1.4+.2,0,1))*(.86+e()*.28),S=i?3:Math.floor(e()*3),w=S%2*.5,x=Math.floor(S/2)*.5;for(let[E,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let C=m.x*E+g.x*P,A=m.y*E+g.y*P,D=m.z*E+g.z*P;n.push(p.x+C*_,p.y+A*_,p.z+D*_);let U=y.x+C*.3,L=y.y+A*.3,z=y.z+D*.3,B=Math.hypot(U,L,z)||1;s.push(U/B,L/B,z/B);let k=b*(i?.55+.45*(P*.5+.5):1);r.push(k,k,k*.94),o.push(w+(E*.5+.5)*.5,x+(P*.5+.5)*.5)}}let l=new Vt;return l.setAttribute("position",new rt(n,3)),l.setAttribute("normal",new rt(s,3)),l.setAttribute("color",new rt(r,3)),l.setAttribute("uv",new rt(o,2)),l}var P0=null,L0=null,Eu=()=>P0||(P0=U0(!1)),Jy=()=>L0||(L0=U0(!0));function F0({lowDetail:i=!1,surfaces:e}={}){let t=vn(7),n={value:0},s=Yy(n,e),r=new li,o=new Yt;r.add(o);let a={};for(let R of pn){let F=jy(R,s,t);a[R.id]=F,o.add(F)}let l={};for(let R of["paving","setts","lawn","soil","brick","sand","timber","asphalt","line","stone","metal","gravel","hedge","water","ground","block","yard"])l[R]=new zt;l.ground.box(-1500,-.6,-1500,1500,-.14,1500,null,"-y");let c=[-45,-83,45,57.5];l.paving.box(c[0],-.3,c[1],c[2],0,c[3],null,"-y"),l.paving.box(-58,-.3,57.5,58,.02,66,null,"-y"),l.paving.box(-58,-.3,-91,58,.02,-83,null,"-y"),l.paving.box(-58,-.3,-83,-45,.02,57.5,null,"-y"),l.paving.box(45,-.3,-83,58,.02,57.5,null,"-y");let h=i?5:9,u=[0],d=[],f=[],p=[64],v=[72],m=[-97];for(let R=1;R<h;R++)u.push(22+R*98),p.push(71+R*98);for(let R=0;R<h-1;R++)d.push(123+R*86),v.push(166+R*86),f.push(-144-R*86),m.push(-187-R*86);let g=p[h-1]+7,_=300;for(let R of p)for(let F of[-1,1])l.asphalt.box(F*R-6,-.3,-g,F*R+6,-.11,g,null,"-y");for(let R of[...v,...m])l.asphalt.box(-g,-.3,R-6,g,-.108,R+6,null,"-y");for(let R of[...v,...m])if(Math.abs(R)<_)for(let F=-_;F<_;F+=9)l.line.box(F,-.105,R-.1,F+4,-.1,R+.1,null,"-y");for(let R of p)if(R<_)for(let F of[-1,1])for(let j=-_;j<_;j+=9)l.line.box(F*R-.1,-.105,j,F*R+.1,-.1,j+4,null,"-y");l.paving.box(-_,-.3,78,_,0,82,null,"-y");let y=[-22.5,-60.5,22.5,54];l.soil.box(y[0],0,y[1],y[2],.04,y[3],null,"-y"),l.soil.box(-45,0,-83,-41.5,.04,54,null,"-y"),l.soil.box(41.5,0,-83,45,.04,54,null,"-y"),l.soil.box(-45,0,-83,45,.04,-79.5,null,"-y");let b=[[-6,24],[-1.2,24],[-1.2,6],[1.6,-14],[-6,-14]],S=[[-6,31.5],[-1.2,31.5],[-1.2,27.2],[-6,27.2]],w=[];for(let R=0;R<20;R++){let F=R/20*6.2832;w.push([-1.5+Math.cos(F)*2.3,-27.5+Math.sin(F)*4.2])}let x=[b,S,w],E=.07;{let ie=i?.1:.06,pe=Math.ceil((3.2- -7.6)/ie),ue=Math.ceil(66/ie),ae=1.6,Se=new Uint8Array(pe*ue),ze=[];for(let N of x)for(let G=0;G<N.length;G++)ze.push([N[G],N[(G+1)%N.length]]);let ve=x.map(N=>[Math.min(...N.map(G=>G[0]))-ae,Math.max(...N.map(G=>G[0]))+ae,Math.min(...N.map(G=>G[1]))-ae,Math.max(...N.map(G=>G[1]))+ae]);for(let N=0;N<ue;N++)for(let G=0;G<pe;G++){let X=-7.6+(G+.5)*ie,K=-33+(N+.5)*ie,_e=ae;if(ve.some(Ee=>X>Ee[0]&&X<Ee[1]&&K>Ee[2]&&K<Ee[3])){for(let[Ee,Me]of ze){let Fe=Me[0]-Ee[0],He=Me[1]-Ee[1],nt=Ht(((X-Ee[0])*Fe+(K-Ee[1])*He)/(Fe*Fe+He*He||1),0,1);_e=Math.min(_e,Math.hypot(X-Ee[0]-Fe*nt,K-Ee[1]-He*nt))}x.some(Ee=>Ur(Ee,X,K))||(_e=-_e)}else _e=-ae;Se[N*pe+G]=Math.round((_e/ae*.5+.5)*255)}let Xe=new En(Se,pe,ue,Pr,dn);Xe.minFilter=Xe.magFilter=Ut,Xe.unpackAlignment=1,Xe.needsUpdate=!0;let M=s.water.userData.uniforms;M.tEdge.value=Xe,M.uEdgeBox.value.set(-7.6,-33,1/(3.2- -7.6),1/66)}for(let R of x){l.water.poly(R,E);for(let F=0;F<R.length;F++){let j=R[F],te=R[(F+1)%R.length],ie=te[0]-j[0],pe=te[1]-j[1],ue=Math.hypot(ie,pe);l.paving.rbox((j[0]+te[0])/2,.16,(j[1]+te[1])/2,ue+.5,.32,.5,Math.atan2(-pe,ie))}}let P=[{pts:xu([[12,54],[11.6,47],[8.2,39],[3.4,31.5],[1.2,24],[1,10],[2.3,-2],[3.9,-14],[4.6,-21],[6.8,-30],[7.6,-40],[5,-50],[1.5,-56],[0,-60.5]]),w:3.2},{pts:xu([[-12,54],[-12,45],[-9.8,35],[-8.7,24],[-8.7,-13],[-7.2,-21],[-7.8,-30],[-8.4,-40],[-5.4,-50],[-1.5,-56],[0,-60.5]]),w:2.4},{pts:[[-19.6,54],[-19.6,-58.5]],w:2.6},{pts:[[19.6,54],[19.6,-58.5]],w:2.6},{pts:[[-19.6,-19.5],[19.6,-19.5]],w:2.4},{pts:[[-19.6,39.5],[-11,39.5]],w:2},{pts:[[-19.6,3],[-8.7,3]],w:2},{pts:[[-19.6,-47.5],[19.6,-47.5]],w:2.2},{pts:[[-19.6,-58],[19.6,-58]],w:2.6},{pts:[[10,22],[19.6,22]],w:2}];for(let R of P)l.paving.ribbon(R.pts,R.w,.14);let C=(R,F,j,te,ie=28)=>{let pe=[];for(let ue=0;ue<ie;ue++){let ae=ue/ie*6.2832;pe.push([R+Math.cos(ae)*j,F+Math.sin(ae)*te])}return pe},A=[[[5,47.5],[12.6,47.5],[12.6,25],[4.6,25],[3.6,30],[7,38]],[[-17.9,48],[-11.2,48],[-11.2,29],[-17.9,29]],C(.3,-39.5,5.6,7.2),[[-17.9,-50],[-10,-50],[-10,-56],[-17.9,-56]],[[10,-50],[17.9,-50],[17.9,-56],[10,-56]],[[14.6,14],[17.9,14],[17.9,-12],[14.6,-12]],[[-17.9,-24],[-12,-24],[-12,-42],[-17.9,-42]]];for(let R of A)l.lawn.poly(R,.09);for(let R=0;R<4;R++)l.paving.box(12.7+R*.55,0,25.5,12.95+R*.55,.16+R*.02,37,null,"-y");let D=[[14.9,25.5,18.2,37.5],[-4.5,-24.5,7.2,-15.2]];for(let R of pn){let[F,j]=hs(R,et+2.6,-1.8);R.id==="D"?D.push([F-4,j-2.6,F+4,j+1.2]):D.push([F-2.6,j-4,F+2.6,j+4])}for(let[R,F,j,te]of D)l.brick.box(R,0,F,j,.11,te,null,"-y");let U=C(9.4,5,5.6,9.2);l.sand.poly(U,.1),l.timber.box(-8.4,0,24,.9,.36,27.2,null,"-y"),l.setts.box(5.8,0,47.5,16.2,.05,57.5,null,"-y"),l.setts.box(5.8,0,57.5,17.5,.06,66,null,"-y"),l.setts.box(-16.2,0,50,-5.8,.05,57.5,null,"-y"),l.setts.box(-17.5,0,57.5,-5.8,.06,66,null,"-y"),l.stone.box(-4.6,0,48.6,4.6,3.3,54.2,null,"-y"),l.metal.box(-4.9,3.3,48.3,4.9,3.55,54.5),l.gravel.box(-4.5,3.55,48.7,4.5,3.6,54.1,null,"-y"),l.metal.box(-4.66,.9,51.6,-2.2,2.75,54.26),l.timber.box(-.9,.05,54.2,.4,2.5,54.28);for(let R of[-16.3,-5.7,5.7,16.3])l.stone.box(R-.6,0,53.4,R+.6,2.7,54.6,null,"-y");for(let R=6.5;R<15.6;R+=.22)l.metal.box(R,.12,53.95,R+.07,2.35,54.05);l.metal.box(6.3,2.3,53.92,15.7,2.42,54.08),l.timber.box(9.2,.15,53.9,10.7,2.3,54.1),l.timber.box(11.1,.15,53.9,12.6,2.3,54.1);for(let R=-15.6;R<-6.5;R+=.22)l.metal.box(R,.12,53.95,R+.07,2.35,54.05);l.metal.box(-15.7,2.3,53.92,-6.3,2.42,54.08),l.timber.box(-12.4,.15,53.9,-9.6,2.3,54.1),l.stone.box(-45,0,53.6,-16.9,2.1,54.2,null,"-y"),l.stone.box(16.9,0,53.6,45,2.1,54.2,null,"-y");let L=[[-44,54.6,-18.5,57.3],[18.5,54.6,44,57.3],[-4.6,54.6,-1.4,56.8],[1,54.6,4.6,56.8]];for(let[R,F,j,te]of L)l.stone.box(R,0,F,j,.6,te,null,"-y"),l.soil.box(R+.25,.6,F+.25,j-.25,.64,te-.25,null,"-y");for(let R of[-1,1])for(let F=-57;F<52;F+=8.5){let j=Math.min(F+6.8,52);D.some(([ie,pe,ue,ae])=>R*17.6>ie-1&&R*17.6<ue+1&&!(j<pe-.5||F>ae+.5))||l.hedge.box(R*17.6-.45,0,F,R*17.6+.45,1.15,j,null,"-y"),l.hedge.box(R*21.7-.4,0,F,R*21.7+.4,.9,j,null,"-y")}let z=(R,F,j,te)=>{for(let ie of[R,j])for(let pe=F;pe<=te+.01;pe+=(te-F)/3)l.timber.box(ie-.09,.1,pe-.09,ie+.09,2.7,pe+.09);l.timber.box(R-.2,2.7,F-.1,R+.1,2.9,te+.1),l.timber.box(j-.1,2.7,F-.1,j+.2,2.9,te+.1);for(let ie=F;ie<=te;ie+=.34)l.timber.box(R-.35,2.9,ie,j+.35,3.04,ie+.07)};z(15.3,27,17.8,36.5),z(-3.6,-23.6,.6,-21.4),((R,F)=>{for(let[j,te]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])l.timber.box(R+j-.07,.1,F+te-.07,R+j+.07,3,F+te+.07);l.timber.box(R-.9,1.35,F-.9,R+.9,1.45,F+.9),l.timber.box(R-1.05,2.95,F-1.05,R+1.05,3.08,F+1.05),l.timber.box(R-.9,1.45,F-.9,R+.9,2.1,F-.84),l.timber.rbox(R+2,.75,F,2.6,.08,.7,0)})(8.6,9.4);for(let R of[-1.6,1.6])l.timber.rbox(10.4,1.25,1+R,.1,2.6,.1),l.timber.rbox(11,1.25,1+R,.1,2.6,.1);l.timber.box(10.6,2.5,-.8,10.8,2.62,2.8),l.timber.rbox(7.4,.25,-.5,3.2,.22,.22,.5),l.timber.rbox(11.6,.25,11.5,2.6,.22,.22,-.7);let k=[[-2.5,-17.2,0],[3.5,-17.2,0],[5.9,-21,1.57],[16.5,30,1.57],[16.5,34,1.57],[-10.4,8,1.57],[-10.4,-6,1.57],[3.4,2,1.57],[-13,39.5,0],[.3,-48.8,0]];for(let[R,F,j]of k){let te=Math.cos(j),ie=Math.sin(j),pe=(ue,ae,Se,ze,ve,Xe,M)=>ue.rbox(R+te*ae+ie*ze,Se,F-ie*ae+te*ze,ve,Xe,M,j);for(let ue=0;ue<5;ue++)pe(l.timber,0,.46,-.19+ue*.1,1.9,.035,.085);for(let ue=0;ue<3;ue++)pe(l.timber,0,.62+ue*.125,-.27-ue*.022,1.9,.095,.03);for(let ue of[-.82,0,.82])pe(l.metal,ue,.22,.2,.05,.44,.05),pe(l.metal,ue,.45,-.3,.05,.9,.05),pe(l.metal,ue,.42,-.04,.05,.04,.5),ue&&pe(l.metal,ue,.66,-.03,.06,.04,.54)}for(let R of[.3,1.7]){l.timber.box(10.52,.5,R-.24,10.88,.55,R+.24);for(let F of[-.21,.21])l.metal.box(10.69,.55,R+F-.012,10.714,2.5,R+F+.012)}l.metal.box(-1.7,2.62,54.2,1.2,2.74,55.4),l.metal.box(-1.62,2.5,55.28,-1.54,2.62,55.36),l.metal.box(1.04,2.5,55.28,1.12,2.62,55.36);for(let R of[-3.95,-3.4,-2.85])l.metal.box(R-.03,.9,54.25,R+.03,2.75,54.34);l.metal.box(-4.6,1.78,54.25,-2.2,1.84,54.33);let $=(R,F,[j,te,ie,pe],ue=0)=>R>j-ue&&R<ie+ue&&F>te-ue&&F<pe+ue,V=(R,F,j=.5)=>{if(!$(R,F,y,-.6))return!1;for(let te of P)if(o0(te.pts,R,F)<te.w/2+j)return!1;for(let te of x)if(Ur(te,R,F))return!1;for(let te of A)if(Ur(te,R,F))return!1;for(let te of D)if($(R,F,te,j))return!1;return!(Ur(U,R,F)||$(R,F,[-8.4,24,.9,27.2],j)||$(R,F,[-16.5,47,16.5,54],0)||$(R,F,[12.5,25,15,37.2],0)||Math.abs(Math.abs(R)-17.6)<.9||Math.abs(Math.abs(R)-21.7)<.8)},J=[],Q=(R,F,j,te,ie=0)=>{J.push({x:R,z:F,h:j,kind:te,base:ie})};for(let R=-12;R<=22;R+=3.6)Q(-10.9+t()*.5,R+t(),6.5+t()*2.2,2);let le=[[-4,40,9],[.5,37,7.5],[-6.5,44,8],[3,43.5,6.5],[-2,33.5,7],[9,44,7],[7.5,31,6.5],[-14.5,33,8],[-14.8,44,7],[-15.5,22,8],[-14.5,12,7],[-15,-4,8.5],[-14.5,-13,7],[3.6,19,6],[4.5,-8,7],[14,18.5,7.5],[15.8,9,6],[16,-3,7],[12,-10,6.5],[-2.6,-12,0],[9.5,-17.5,7],[-9,-17.5,7.5],[12.5,-27,8],[14,-37,7],[12,-44,7.5],[-13.5,-30,7.5],[-12,-45.5,7],[6.5,-53.5,7],[-6.5,-53.5,7.5],[-15,-52.5,6.5],[15,-52.5,6.5],[1.5,-19.8,6],[-9.5,51,6],[3.5,28,6.5],[-3.5,28.5,0],[15.5,44,7],[14.5,50.5,6.5],[-14.8,51,6]];for(let[R,F,j]of le)j&&Q(R,F,j*.86,t()>.5?0:1);for(let R=0,F=0;R<1200&&F<58;R++){let j=-17+t()*34,te=-58+t()*106;V(j,te,1.4)&&(J.some(ie=>Math.hypot(ie.x-j,ie.z-te)<3.7)||(Q(j,te,4.2+t()*3,t()>.72?2:t()>.5?0:1),F++))}for(let R of[-41,-35,-29,-23,23,29,35,41])Q(R,56,6+t()*1.5,0,.6);Q(-3,55.7,5,1,.6),Q(2.8,55.7,5.2,0,.6);for(let R=-50;R<=50;R+=12.5)Math.abs(R)>6&&Q(R+t()*2,80.2,7+t()*2,1);for(let R=-76;R<50;R+=11)Q(-43.3,R+t()*3,6+t()*2.5,0),Q(43.3,R+t()*3,6+t()*2.5,1);for(let R=-40;R<=40;R+=10)Q(R+t()*3,-81.2,6+t()*2,t()>.5?0:1);let Ie=[[52.6,-80,57,55],[-57,-80,-52.6,55],[-56,-90.3,56,-86.9],[19,64.3,56,65.7],[-56,64.3,-19,65.7],[-56,79.7,56,81.8]];for(let[R,F,j,te]of Ie)l.lawn.box(R,0,F,j,.075,te,null,"-y");for(let R=-74;R<52;R+=10.5)Q(54.8+(t()-.5),R+t()*2,7+t()*3,t()>.5?0:1),Q(-54.8+(t()-.5),R+t()*2,7+t()*3,t()>.5?0:1);for(let R=-50;R<=50;R+=11)Q(R+t()*2,-88.6,7+t()*3,t()>.5?0:1);for(let R=24;R<=54;R+=10)Q(R+t(),65,6+t()*2,0),Q(-R-t(),65,6+t()*2,1);let ne=new Zt(new xn(1,1,1).translate(0,.5,0),s.ctx,i?1600:6800),ge=new Vt;{let R=[-.5,0,.5,.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0];ge.setAttribute("position",new rt(R,3)),ge.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,11,12,13]),ge.computeVertexNormals()}let Te=new Zt(ge,s.ctxRoof,i?1e3:5200);s.ctxBit.onBeforeCompile=R=>{R.uniforms.uDusk=Lc.uDusk,R.fragmentShader=`uniform float uDusk;
`+R.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(1.0, 0.8, 0.5) * (step(0.97, diffuseColor.r) * step(diffuseColor.b, 0.7) * uDusk * 7.0);`)};let Y=new Zt(new xn(1,1,1).translate(0,.5,0),s.ctxBit,i?2500:6e4),W=new Zt(new hi(.055,.1,1,12).translate(0,.5,0),s.ctxBit,i?64:2400),de=(R,F,j,te,ie,pe=3)=>{Y.add(R,te,F-ie/2+.15,j,.55,.3,0,11776170),Y.add(R,te,F+ie/2-.15,j,.55,.3,0,11776170),Y.add(R-j/2+.15,te,F,.3,.55,ie,0,11776170),Y.add(R+j/2-.15,te,F,.3,.55,ie,0,11776170);for(let ae=0;ae<pe;ae++)Y.add(R+(t()-.5)*(j-5),te,F+(t()-.5)*(ie-5),1.4+t()*2.2,.8+t()*1,1.2+t()*2,0,t()>.5?9409172:7567227)},fe=[7822416,8349531,7099723,9074792,7561048,8550252],xe=[12894390,12170667,11710118,10855326,13223615,11115660,10131346],We=[4277064,3619134,4932158,4606029,5326399],q=R=>R[Math.floor(t()*R.length)],we=new Oe,Ze=[9413552,8295331,10135988,8822952],je=(R,F,j,te,ie,pe,ue,ae,Se)=>{Y.add(R,ie-.9,F,j+.7,.9,te+.7,0,ae);for(let M of[-1,1])for(let N of[-1,1])Y.add(R+M*j/2,0,F+N*te/2,1.3,ie+.4,1.3,0,pe?ue:ae);let ze=pe?1:2;for(let M=Math.ceil((R-j/2+1)/3.4);M*3.4<R+j/2-1;M++)if(M%ze===0)for(let N of[-1,1])Y.add(M*3.4,0,F+N*(te/2+.12),pe?.22:.5,ie,.36,0,ue);for(let M=Math.ceil((F-te/2+1)/3.4);M*3.4<F+te/2-1;M++)if(M%ze===0)for(let N of[-1,1])Y.add(R+N*(j/2+.12),0,M*3.4,.36,ie,pe?.22:.5,0,ue);if(pe||!Se)return;let ve=Math.floor((ie-4)/3.1),Xe=Math.floor(t()*3);if(j>=te){for(let M=Math.ceil((R-j/2+2.2)/3.4);(M+1)*3.4<R+j/2-2.2;M++)if((M+Xe)%3===0)for(let N of[-1,1])for(let G=1;G<=ve;G++)Y.add((M+.5)*3.4,G*3.1+.55,F+N*(te/2+.7),3,.16,1.4,0,11118756),Y.add((M+.5)*3.4,G*3.1+.7,F+N*(te/2+1.37),3,1,.06,0,12831952)}else for(let M=Math.ceil((F-te/2+2.2)/3.4);(M+1)*3.4<F+te/2-2.2;M++)if((M+Xe)%3===0)for(let N of[-1,1])for(let G=1;G<=ve;G++)Y.add(R+N*(j/2+.7),G*3.1+.55,(M+.5)*3.4,1.4,.16,3,0,11118756),Y.add(R+N*(j/2+1.37),G*3.1+.7,(M+.5)*3.4,.06,1,3,0,12831952)},ht=(R,F,j,te,ie,pe)=>{let ue=t(),ae=ue<.3,Se=ae?q(Ze):ue<.82?q(xe):q(fe),ze=pe<620&&!i,ve=pe<470&&!i,Xe=we.set(Se).multiplyScalar(ae?.55:.8).getHex(),M=ae?12107199:13617855;if(t()<.7){let K=4.4+t()*2.6,_e=j+5,Ee=te+5;ne.add(R,0,F,_e,K,Ee,0,ae?10198428:q(xe)),ze&&(de(R,F,_e,K,Ee,0),Y.add(R,K-.7,F,_e+.5,.5,Ee+.5,0,4934992))}ne.add(R,0,F,j,ie,te,0,Se);let N=ie,G=j,X=te;if(t()<.6){let K=3.4+Math.floor(t()*3)*3.1;G=j-4.5,X=te-4.5,ne.add(R,ie,F,G,K,X,0,t()<.5?Se:q(xe)),ze&&de(R,F,j,ie,te,0),N=ie+K}if(ne.add(R+(t()-.5)*(G-8),N,F+(t()-.5)*(X-9),5+t()*2,2.8,6+t()*2,0,9210502),!!ze){if(de(R,F,G,N,X,5),ae||t()<.3){let K=7+t()*12;Y.add(R+G*.3,N,F-X*.3,.28,K,.28,0,5593180),Y.add(R+G*.3,N+K*.7,F-X*.3,1.6,.1,.1,0,5593180)}je(R,F,j,te,ie,ae,Xe,M,ve)}},qe=[[-120,-230],[-218,-144],[218,-144],[-218,123],[120,295],[0,-316],[316,24],[-316,-54],[218,209]],yt=[2898506,5909287,2310188,1974050,4016727,6969900,15000024],bt=(R,F,j,te,ie,pe,ue,ae,Se,ze)=>{let ve=(X,K,_e,Ee,Me,Fe,He)=>R?Y.add(X,K,_e,Ee,Me,Fe,0,He):Y.add(_e,K,X,Fe,Me,Ee,0,He),Xe=t()<.5?1:-1,M=F-Xe*pe*.2,N=F+Xe*pe*.29,G=ue>8.3?2:1;ve(M,.25,j+ie*.42,pe*.44,2.75*G+.2,.84,14473163);for(let X=0;X<G;X++)ve(M,.95+X*2.9,j+ie*.85,pe*.36,1.55,.05,1909802),ve(M,.95+X*2.9,j+ie*.87,.07,1.55,.03,14473163),ve(M,1.75+X*2.9,j+ie*.87,pe*.36,.06,.03,14473163);if(ve(M,2.75*G+.45,j+ie*.47,pe*.48,.14,1.02,3948098),ve(N,0,j+ie*.45,1.3,.16,.9,11116949),ve(N,.16,j+ie*.03,.95,2.05,.09,q(yt)),ve(N,2.21,j+ie*.03,.95,.4,.07,1909802),ve(N,2.68,j+ie*.38,1.5,.09,.78,15131352),ve(N-.68,.16,j+ie*.7,.07,2.52,.07,15131352),ve(N+.68,.16,j+ie*.7,.07,2.52,.07,15131352),ve(F,0,j+ie*1.28,pe-.25,.55,.13,ze),ve(F-pe/2+.12,0,j+ie*.66,.13,.55,1.3,ze),t()<.38){let X=te+ie*Se*.24,K=ue+ae*.28;ve(F,K,X,1.7,1.25,1.9,14078405),ve(F,K+.3,X+ie*.96,1.2,.75,.04,1909802),ve(F,K+1.25,X,1.95,.1,2.1,3948098)}},tt=86,on=74,Kt=[];for(let R of u)for(let F of R?[-1,1]:[1]){let j=F*R;for(let te of[...d,...f])Kt.push([j,te,on]);R&&(Kt.push([j,24,70]),Kt.push([j,-54,70]))}for(let[R,F,j]of Kt){let te=Math.hypot(R,F),ie=te>430?.4:1;l.block.box(R-tt/2,-.3,F-j/2,R+tt/2,0,F+j/2,null,"-y");let pe=t(),ue=(ae,Se,ze,ve,Xe)=>{for(let M=0;M<Math.ceil(ae*ie*(i?.4:1));M++)Q(R+(t()-.5)*Se,F+(t()-.5)*ze,ve+t()*Xe,t()>.5?0:1)};if(te<520&&!i){for(let ae=R-tt/2+6;ae<R+tt/2-4;ae+=13+t()*5)for(let Se of[-1,1])t()>.1&&Q(ae,F+Se*(j/2-.9),6.5+t()*3.5,t()>.5?0:1);for(let ae=F-j/2+8;ae<F+j/2-6;ae+=14+t()*5)for(let Se of[-1,1])t()>.14&&Q(R+Se*(tt/2-.9),ae,6.5+t()*3.5,t()>.5?0:1)}if(qe.some(([ae,Se])=>ae===R&&Se===F)||pe>.86&&te>250&&te<780){l.yard.box(R-tt/2+3,0,F-j/2+3,R+tt/2-3,.03,F+j/2-3,null,"-y");let ae=2+Math.floor(t()*2);for(let Se=0;Se<ae;Se++){let ze=Math.min(18+t()*7,tt/ae-8),ve=18+t()*10,Xe=Math.min(te<330?80:130,46+t()*t()*84);ht(R+(Se-(ae-1)/2)*(tt/ae)*.9,F+(t()-.5)*(j-ve-16),ze,ve,Math.round(Xe/3.1)*3.1+.4,te)}ue(24,tt*.92,j*.92,7,6)}else if(pe<.15&&te<700){l.yard.box(R-tt/2+4,0,F-j/2+4,R+tt/2-4,.03,F+j/2-4,null,"-y");let ae=2+Math.floor(t()*2);for(let Se=0;Se<ae;Se++){let ze=15+t()*8,ve=30+t()*22,Xe=13+t()*16,M=R+(Se-(ae-1)/2)*(tt/ae)*.86,N=F+(t()-.5)*12,G=Math.min(ve,j-10),X=t()>.45?q(xe):q(fe);ne.add(M,0,N,ze,Xe,G,0,X),ne.add(M+(t()-.5)*4,Xe,N+(t()-.5)*8,5+t()*3,2.2,6+t()*4,0,9210502),te<520&&!i&&(de(M,N,ze,Xe,G,4),je(M,N,ze,G,Xe,!1,we.set(X).multiplyScalar(.8).getHex(),13617855,te<420))}ue(36,tt*.92,j*.92,7,6)}else if(pe<.27){l.yard.box(R-tt/2+2,0,F-j/2+2,R+tt/2-2,.03,F+j/2-2,null,"-y");let ae=te<560&&t()>.3,Se=R+15,ze=44,ve=Math.min(28,j-22);if(ae){l.lawn.box(Se-ze/2-2,.03,F-ve/2-2,Se+ze/2+2,.06,F+ve/2+2,null,"-y");let Xe=(M,N,G,X)=>l.line.box(Math.min(M,G)-.07,.06,Math.min(N,X)-.07,Math.max(M,G)+.07,.075,Math.max(N,X)+.07,null,"-y");Xe(Se-ze/2,F-ve/2,Se+ze/2,F-ve/2),Xe(Se-ze/2,F+ve/2,Se+ze/2,F+ve/2),Xe(Se-ze/2,F-ve/2,Se-ze/2,F+ve/2),Xe(Se+ze/2,F-ve/2,Se+ze/2,F+ve/2),Xe(Se,F-ve/2,Se,F+ve/2);for(let M of[-1,1]){let N=Se+M*ze/2;Xe(N,F-8,N-M*7,F-8),Xe(N,F+8,N-M*7,F+8),Xe(N-M*7,F-8,N-M*7,F+8);for(let G of[-3.2,3.2])Y.add(N,0,F+G,.1,2.3,.1,0,15855593),Y.add(N+M*.7,0,F+G,1.4,.06,.06,0,15855593),Y.add(N+M*1.4,0,F+G,.06,1.1,.06,0,15855593);Y.add(N,2.25,F,.1,.1,6.5,0,15855593),Y.add(N+M*1.4,1.05,F,.06,.06,6.5,0,15855593)}for(let M=0;M<20;M++){let N=M/20*6.2832;l.line.rbox(Se+Math.cos(N)*4.5,.068,F+Math.sin(N)*4.5,1.5,.015,.14,-N+Math.PI/2)}}for(let Xe=0;Xe<Math.ceil(52*ie*(i?.4:1));Xe++){let M=R+(t()-.5)*tt*.9,N=F+(t()-.5)*j*.9;ae&&Math.abs(M-Se)<ze/2+4&&Math.abs(N-F)<ve/2+4||Q(M,N,8+t()*8,t()>.5?0:1)}{let Xe=20+t()*8,M=16+t()*8,N=7+t()*4,G=R-tt/2+8+Xe/2,X=F+(t()-.5)*12;ne.add(G,0,X,Xe,N,M,0,q(xe)),te<520&&!i&&(de(G,X,Xe,N,M,3),je(G,X,Xe,M,N,!1,9276036,13617855,!1),Y.add(G,0,X+M/2+1.2,6,3.1,2.4,0,14210250),Y.add(G,3.1,X+M/2+1.3,6.6,.16,2.9,0,4934992))}}else{let ae=7+t()*3.5,Se=q(fe),ze=q(We),ve=9.5;l.yard.box(R-tt/2+ve+2,0,F-j/2+ve+2,R+tt/2-ve-2,.03,F+j/2-ve-2,null,"-y");for(let Xe of[-1,1]){let M=F+Xe*(j/2-ve/2-1.5),N=te>430?1:2+Math.floor(t()*2),G=(tt-8)/N;for(let _e=0;_e<N;_e++){let Ee=R-(tt-8)/2+G*(_e+.5),Me=ae+(t()-.5)*1.6,Fe=t()>.6?q(fe):Se,He=3.2+t()*.8;if(ne.add(Ee,0,M,G-.6,Me,ve,0,Fe),Te.add(Ee,Me,M,G-.6,He,ve+.6,0,t()>.7?q(We):ze),te<430&&!i){let nt=Math.max(2,Math.round((G-.6)/5.6)),mt=(G-.6)/nt,Ge=Math.min(12,j/2-ve-6);for(let dt=0;dt<=nt;dt++){let Bt=Ee-(G-.6)/2+dt*mt;if(dt>0&&dt<nt){let wt=M+(t()-.5)*1.2;Y.add(Bt,Me+He*.62,wt,.6,He*.38+1.1,1.05,0,we.set(Fe).multiplyScalar(.86));for(let Et of[-.27,.27])Y.add(Bt,Me+He+1.1,wt+Et,.24,.34,.24,0,10246716)}if(te<330&&dt<nt&&bt(!0,Bt+mt/2,M+Xe*ve/2,M,Xe,mt,Me,He,ve,we.set(Fe).multiplyScalar(.9).getHex()),te<330&&Ge>5){if(Y.add(Bt,0,M-Xe*(ve/2+Ge/2),.09,1.55,Ge,0,t()>.3?6641222:3426604),dt<nt&&t()<.42){let wt=Bt+mt*(.3+t()*.4),Et=M-Xe*(ve/2+Ge-1.5);Y.add(wt,0,Et,1.9,1.9,2.4,0,t()>.5?5000008:7035461),Te.add(wt,1.9,Et,2.1,.55,2.7,0,3619134),Y.add(wt-.3,.1,Et+Xe*1.21,.7,1.6,.03,0,3092012)}dt<nt&&t()<.5&&Y.add(Bt+mt/2,0,M-Xe*(ve/2+1.7),mt-1,.06,3,0,11116949)}}te<330&&Ge>5&&Y.add(Ee,0,M-Xe*(ve/2+Ge),G-.6,1.55,.09,0,6641222)}}let X=R+Xe*(tt/2-ve/2-1.5),K=q(fe);if(ne.add(X,0,F,ve,ae+.6,j-34,0,K),Te.add(X,ae+.6,F,j-34,3.4,ve+.6,Math.PI/2,ze),te<430&&!i){let _e=Math.max(2,Math.round((j-34)/5.6)),Ee=(j-34)/_e;for(let Me=0;Me<_e;Me++)Me&&Y.add(X+(t()-.5)*1.2,ae+.6+3.4*.62,F-(j-34)/2+Me*Ee,1.05,3.4*.38+1.1,.6,0,we.set(K).multiplyScalar(.86)),te<330&&bt(!1,F-(j-34)/2+(Me+.5)*Ee,X+Xe*ve/2,X,Xe,Ee,ae+.6,3.4,ve,we.set(K).multiplyScalar(.9).getHex())}}ue(46,tt-24,j-24,6,7),t()>.4&&ne.add(R+(t()-.5)*20,0,F+(t()-.5)*8,22+t()*16,4+t()*3,8+t()*5,0,q(fe))}if(te<430&&(!i||te<300))for(let ae=0;ae<6;ae++)Q(R-tt/2+5+ae*(tt-10)/5,F+j/2+2.2,6+t()*3,t()>.5?0:1)}for(let R=0;R<(i?16:40);R++){let F=t()*6.2832,j=420+t()*420;ht(Math.sin(F)*j,Math.cos(F)*j,18+t()*12,18+t()*12,Math.round((34+t()*t()*80)/3.1)*3.1+.4,1e4)}if(!i){let F=(te,ie,pe,ue)=>{W.add(te,0,ie,1,7.5,1,0,3816768),W.add(te,0,ie,1.8,1.1,1.8,0,3356218),Y.add(te+pe*.45,7.42,ie+ue*.45,pe?.95:.09,.09,ue?.95:.09,0,3816768),Y.add(te+pe*1.15,7.5,ie+ue*1.15,pe?.6:.09,.08,ue?.6:.09,0,3816768),Y.add(te+pe*1.75,7.47,ie+ue*1.75,pe?.78:.3,.13,ue?.78:.3,0,3093046),Y.add(te+pe*1.78,7.43,ie+ue*1.78,pe?.56:.22,.05,ue?.56:.22,0,16773840)},j=[...v,...m];for(let te of p)if(te<300)for(let ie of[-1,1])for(let pe of[-1,1])for(let ue=-300+(pe>0?14:0);ue<300;ue+=28)j.some(ae=>Math.abs(ue-ae)<9)||F(ie*te+pe*6.7,ue,-pe,0);for(let te of j)if(Math.abs(te)<300)for(let ie of[-1,1])for(let pe=-300+(ie>0?14:0);pe<300;pe+=28)p.some(ue=>Math.abs(Math.abs(pe)-ue)<9)||te===72&&ie<0&&Math.abs(pe)<16||F(pe,te+ie*6.7,0,-ie);for(let te of p)if(te<300){for(let ie of[-1,1])for(let pe of j)if(Math.abs(pe)<300){let ue=ie*te;for(let ae of[-1,1])for(let Se=-5;Se<=5;Se++)l.line.box(ue+ae*8.6-1.3,-.105,pe+Se*1.02-.27,ue+ae*8.6+1.3,-.098,pe+Se*1.02+.27,null,"-y"),l.line.box(ue+Se*1.02-.27,-.105,pe+ae*8.6-1.3,ue+Se*1.02+.27,-.098,pe+ae*8.6+1.3,null,"-y")}}}e.brickwork.map.repeat.set(1,1),e.rooftile.map.repeat.set(1,1),s.ctx.onBeforeCompile=R=>{la(R),R.uniforms.tBrick={value:e.brickwork.map},R.uniforms.tBrickN={value:e.brickwork.nrm},R.fragmentShader=`uniform sampler2D tBrick, tBrickN;
`+R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 wn = inverseTransformDirection(normalize(vNormal), viewMatrix);
        vec3 tW = abs(wn.x) > abs(wn.z) ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        float along = dot(vWp, tW);
        vec3 wallC = diffuseColor.rgb;
        float lumC = dot(wallC, vec3(0.2126, 0.7152, 0.0722));
        float brickness = (1.0 - smoothstep(0.28, 0.34, lumC)) * smoothstep(0.03, 0.07, wallC.r - wallC.b) * (1.0 - vUp);
        vec2 buv = vec2(along, vWp.y) / 2.7;
        vec4 bk = texture2D(tBrick, buv); vec2 bkn = texture2D(tBrickN, buv).xy * 2.0 - 1.0;
        vec3 brickC = mix(wallC * (0.6 + 0.8 * bk.r), mix(wallC, vec3(0.5, 0.47, 0.42), 0.7), bk.g);
        vec3 plainC = wallC * (0.93 + 0.14 * bk.r) * (1.0 - 0.1 * bk.b);
        diffuseColor.rgb = mix(plainC, brickC, brickness) * (0.9 + 0.16 * sN3(vWp * 0.3));
        // rain streaks below the roof line and soot near the ground
        diffuseColor.rgb *= 1.0 - 0.16 * bk.b * sN3(vec3(along * 1.7, vWp.y * 0.12, 3.0)) * (1.0 - vUp);
        // windows: two to a bay in brick houses, one wide one in the pale blocks
        float bays = mix(1.0, 2.0, step(0.5, brickness));
        // blue-grey walls are curtain walling: glass from floor to ceiling with a thin spandrel at each floor
        float curtain = smoothstep(0.015, 0.04, wallC.b - wallC.r);
        float fy = fract(vWp.y / 3.1), fu = fract(along / 3.4 * bays), winHalf = mix(mix(0.37, 0.27, step(0.5, brickness)), 0.485, curtain);
        float win = smoothstep(mix(0.3, 0.1, curtain), mix(0.34, 0.13, curtain), fy) * (1.0 - smoothstep(mix(0.74, 0.93, curtain), mix(0.78, 0.96, curtain), fy)) * smoothstep(0.5 - winHalf, 0.5 - winHalf + 0.035, fu) * (1.0 - smoothstep(0.5 + winHalf - 0.035, 0.5 + winHalf, fu)) * (1.0 - vUp) * step(0.4, vWp.y);
        vec3 wid = vec3(floor(vWp.y / 3.1), floor(along / 3.4 * bays), dot(tW, vec3(1.0, 0.0, 2.0)));
        float wr = sH3(wid), wr2 = sH3(wid + 5.3);
        vec3 glassC = mix(vec3(0.07, 0.09, 0.11), vec3(0.2, 0.24, 0.27), wr2);
        glassC = mix(glassC, vec3(0.5, 0.5, 0.48), step(mix(0.8, 0.93, curtain), wr));    // a blind down
        glassC = mix(glassC, glassC * vec3(0.8, 1.0, 1.25) + vec3(0.01, 0.025, 0.04), curtain);
        glassC *= mix(0.55, 1.0, smoothstep(0.74, 0.6, fy));                               // shade under the lintel
        diffuseColor.rgb = mix(diffuseColor.rgb, glassC, win * 0.9);
        // a pale sill and lintel in the brick ones
        float sill = smoothstep(0.26, 0.275, fy) * (1.0 - smoothstep(0.3, 0.315, fy)) * smoothstep(0.5 - winHalf - 0.03, 0.5 - winHalf, fu) * (1.0 - smoothstep(0.5 + winHalf, 0.5 + winHalf + 0.03, fu));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.6, 0.55), sill * brickness * step(0.4, vWp.y) * 0.8);
        // flat roofs are grey felt, whatever the walls are
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.25, 0.26, 0.27) * (0.85 + 0.3 * sN3(vWp * 0.5)) * (0.9 + 0.2 * bk.r), vUp * step(6.0, vWp.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 0.16, win * 0.85);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal = normalize(normal + mat3(viewMatrix) * (tW * bkn.x + vec3(0.0, 1.0, 0.0) * bkn.y) * brickness * (1.0 - win));`)},s.ctxRoof.onBeforeCompile=R=>{la(R),R.uniforms.tRoof={value:e.rooftile.map},R.uniforms.tRoofN={value:e.rooftile.nrm},R.fragmentShader=`uniform sampler2D tRoof, tRoofN;
`+R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 wn = inverseTransformDirection(normalize(vNormal), viewMatrix);
        vec3 tW = abs(wn.x) > abs(wn.z) ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 bW = normalize(cross(wn, tW)); if (bW.y < 0.0) bW = -bW;
        vec2 ruv = vec2(dot(vWp, tW), dot(vWp, bW)) / 2.4;
        vec4 rt = texture2D(tRoof, ruv); vec2 rtn = texture2D(tRoofN, ruv).xy * 2.0 - 1.0;
        diffuseColor.rgb *= (0.68 + 0.64 * rt.r) * (1.0 - 0.5 * rt.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.17, 0.07), rt.b * 0.32);
        diffuseColor.rgb *= 0.84 + 0.28 * sN3(vWp * vec3(0.5, 2.0, 0.5));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal = normalize(normal + mat3(viewMatrix) * (tW * rtn.x + bW * rtn.y));`)};let Z=R=>Math.max(i?1:0,Math.abs(R.x)<60&&R.z>-95&&R.z<86?0:Math.hypot(R.x,R.z)<300?1:2),an=[5208622,4352553,6130230,3825191,7115840,5010998,5931052,4550456],Pt=[3298860,3825716,2837289],Lt=[9215032,9062966,9845818,10127934],De=new Oe,Dt=new Map;for(let R of J){let F=Z(R),j=Math.floor(t()*(F===2?2:4)),te=R.kind+F*3+j*9;Dt.has(te)||Dt.set(te,{kind:R.kind,lod:F,variant:j,list:[]}),Dt.get(te).list.push(R)}let Ke=[];for(let R of Dt.values()){let F=Ky(R.variant+1,R.kind,R.lod),j=new Zt(F.leaves,s.leafCard,R.list.length),te=F.wood?new Zt(F.wood,s.trunk,R.list.length):null;for(let ie of R.list){let pe=ie.kind===2,ue=ie.h*(pe?.95:.8+t()*.22),ae=t()*6.28;De.set(q(pe?Pt:an)).multiplyScalar(.85+t()*.3),!pe&&t()<.06&&De.set(q(Lt)).multiplyScalar(.8+t()*.3),j.add(ie.x,ie.base,ie.z,ue,ie.h,ue,ae,De),te&&te.add(ie.x,ie.base,ie.z,ue,ie.h,ue,ae)}Ke.push(j.done()),te&&Ke.push(te.done())}let Je=new Zt(Eu(),s.leafCard,i?2600:15e3,{shadow:!i}),I=new Zt(Jy(),s.leafCard,i?1100:5200,{shadow:!1}),T=(R,F)=>Math.sin(R*.31+1.7)*Math.cos(F*.23-.4)+Math.sin((R+F)*.17)*.6,ee=[5010486,5734203,4088881,6786117,4614714,8032082],be=[9076662,9931970,8221608,10853323],he=[12757622,13416068,12099434,14075031],Ae=[11698076,12686507,14472934],Le=i?16e3:7e4;for(let R=0;R<Le;R++){let F=y[0]+t()*45,j=y[1]+t()*114.5;if(!V(F,j,.25))continue;let te=T(F,j)+(t()-.5)*.5;if(te>.75)I.add(F,.04,j,.5+t()*.45,.6+t()*.6,.5+t()*.45,t()*6.28,q(he));else if(te>.3){let ie=.32+t()*.3;Je.add(F,.04,j,ie,ie*(.9+t()*.5),ie,t()*6.28,q(be))}else if(te<-1.05){let ie=.3+t()*.3;Je.add(F,.04,j,ie,ie*.9,ie,t()*6.28,q(Ae))}else{let ie=.4+t()*.75;Je.add(F,.04,j,ie,ie*(.8+t()*.5),ie,t()*6.28,q(ee))}}let re=(R,F,j,te,ie,pe)=>{for(let ue=0;ue<pe;ue++){let ae=R+t()*(j-R),Se=F+t()*(te-F),ze=t(),ve=.4+t()*.6;ze>.8?I.add(ae,ie,Se,.6,.7+t()*.5,.6,t()*6.28,q(he)):Je.add(ae,ie,Se,ve,ve*.85,ve,t()*6.28,q(ze>.62?be:ee))}};for(let[R,F,j,te]of L)re(R+.5,F+.5,j-.5,te-.5,.64,Math.round((j-R)*6));if(re(-44.5,-82,-42,53,.04,760),re(42,-82,44.5,53,.04,760),re(-44,-82.6,44,-80,.04,500),!i){re(52.8,-80,56.8,55,.07,620),re(-56.8,-80,-52.8,55,.07,620),re(-56,-90.1,56,-87.1,.07,420),re(19,64.4,56,65.6,.07,150),re(-56,64.4,-19,65.6,.07,150),re(-56,79.9,56,81.6,.07,300);for(let R of[-1,1])for(let F=18;F<44.5;F+=.55+t()*.5){if(t()<.3)continue;let j=.5+t()*1.5,te=.9+t()*.8;Je.add(R*F,j-.3,54.26,te,te*(.7+t()*.5),.3,0,q(ee)),Je.add(R*F,j-.3,53.54,te,te*(.7+t()*.5),.3,0,q(ee)),t()<.5&&Je.add(R*F,2,53.9,te,.5,.8,t()*6.28,q(ee))}}let se=(R,F,{cast:j=!0,receive:te=!0}={})=>{if(l[R].empty)return null;let ie=new ft(l[R].build(),F);return ie.castShadow=j,ie.receiveShadow=te,o.add(ie),ie};se("ground",s.ground,{cast:!1}),se("block",s.block,{cast:!1}),se("yard",s.yard,{cast:!1}),se("paving",s.paving),se("setts",s.setts,{cast:!1}),se("lawn",s.lawn,{cast:!1}),se("soil",s.soil,{cast:!1}),se("brick",s.brick,{cast:!1}),se("sand",s.sand,{cast:!1}),se("timber",s.timber),se("asphalt",s.asphalt,{cast:!1}),se("line",s.line,{cast:!1}),se("stone",s.stone),se("metal",s.metal),se("gravel",s.gravel,{cast:!1}),se("hedge",s.hedge);let Re=se("water",s.water,{cast:!1});if(!i)for(let R of[0,1]){let F=P[R].pts,j=P[R].w/2+.28,te=3;for(let ie=1;ie<F.length;ie++){let pe=F[ie][0]-F[ie-1][0],ue=F[ie][1]-F[ie-1][1],ae=Math.hypot(pe,ue)||1;for(;te<ae;te+=6.5)for(let Se of[-1,1]){let ze=F[ie-1][0]+pe/ae*te+ue/ae*j*Se,ve=F[ie-1][1]+ue/ae*te-pe/ae*j*Se;x.some(Xe=>Ur(Xe,ze,ve))||$(ze,ve,[-9,23.5,1.5,27.7])||(W.add(ze,.1,ve,1.5,.8,1.5,0,3027252),Y.add(ze,.9,ve,.2,.05,.2,0,3027252),Y.add(ze,.83,ve,.15,.07,.15,0,16773840))}te-=ae}}o.add(...Ke,Je.done(),I.done(),ne.done(),Te.done(),Y.done(),W.done());let H=new zt;H.box(-4.7,1,51.8,-4.62,2.65,54.1),H.box(-4.5,1,54.22,-2.3,2.65,54.3);let ce=new ft(H.build(),new Ln({color:1054491,roughness:.06,envMapIntensity:1.9}));o.add(ce);let oe=new Yt;o.add(oe);let Ne={};for(let R of Pc)Ne[R]=wu(R,!0);let Ce=[13225168,9409948,2829875,15131871,7043204,8204074,1842722,3493998,14211546,4869973],Ue=s.carGlass.clone(),Qe=s.carTrim.clone(),pt=[Ue,Qe],ye=(R,F,j,te,ie="hatch")=>{let pe=new Yt,ue=Ne[ie],ae=s.paint.clone();ae.color.set(te);for(let[Se,ze]of[[ue.paint,ae],[ue.glass,Ue],[ue.trim,Qe]]){let ve=new ft(Se,ze);ve.castShadow=!1,pe.add(ve)}return pt.push(ae),pe.position.set(R,-.11,F),pe.rotation.y=j,oe.add(pe),pe};{let R=i?130:215,F=new Oe,j={hatch:.42,saloon:.2,suv:.28,van:.1},te=i?260:760,ie={};for(let ae of Pc){let Se=i?wu(ae,!1):Ne[ae],ze=Math.ceil(te*j[ae]*1.5);ie[ae]=[new Zt(Se.paint,s.paint,ze),new Zt(Se.glass,s.carGlass,ze),new Zt(Se.trim,s.carTrim,ze)]}let pe=(ae,Se,ze)=>{let ve=t(),Xe=ve<j.hatch?"hatch":ve<j.hatch+j.saloon?"saloon":ve<1-j.van?"suv":"van";t()<.12&&(ze+=Math.PI);let M=.95+t()*.08;F.set(Xe==="van"&&t()<.7?15131871:q(Ce)).multiplyScalar(.78+t()*.3),ie[Xe][0].add(ae,-.11,Se,M,M,M,ze,F),ie[Xe][1].add(ae,-.11,Se,M,M,M,ze),ie[Xe][2].add(ae,-.11,Se,M,M,M,ze)},ue=[...v,...m];for(let ae of p)if(ae<R)for(let Se of[-1,1])for(let ze of[-1,1])for(let ve=-R;ve<R;ve+=5.7+t()*1.6)t()>.55||ue.some(Xe=>Math.abs(ve-Xe)<13)||pe(Se*ae+ze*4.75,ve,ze>0?-Math.PI/2:Math.PI/2);for(let ae of ue)if(Math.abs(ae)<R)for(let Se of[-1,1])for(let ze=-R;ze<R;ze+=5.7+t()*1.6)t()>.55||p.some(ve=>Math.abs(Math.abs(ze)-ve)<13)||ae===72&&Se<0&&Math.abs(ze)<20||pe(ze,ae+Se*4.75,Se>0?Math.PI:0);for(let ae of Pc)for(let Se of ie[ae])oe.add(Se.done())}let $e=[{m:ye(0,70,0,14014168,"hatch"),from:-260,to:260,z:70,speed:9,dir:1,off:0},{m:ye(0,74,Math.PI,3817544,"suv"),from:-260,to:260,z:74,speed:7.5,dir:-1,off:190},{m:ye(120,70,0,8204074,"saloon"),from:-260,to:260,z:70,speed:8.2,dir:1,off:300},{m:ye(0,-99,0,9409948,"hatch"),from:-260,to:260,z:-99,speed:8.6,dir:1,off:120},{m:ye(0,-95,Math.PI,15131871,"van"),from:-260,to:260,z:-95,speed:9.4,dir:-1,off:40},{m:ye(66,0,-Math.PI/2,2829875,"suv"),from:-260,to:260,x:66,speed:8.8,dir:1,off:210},{m:ye(62,0,Math.PI/2,13225168,"hatch"),from:-260,to:260,x:62,speed:7.9,dir:-1,off:330},{m:ye(-62,0,-Math.PI/2,7043204,"saloon"),from:-260,to:260,x:-62,speed:9.1,dir:1,off:80},{m:ye(-66,0,Math.PI/2,3493998,"hatch"),from:-260,to:260,x:-66,speed:8.3,dir:-1,off:400}],ut=new gn({map:h0(),transparent:!0,depthWrite:!1,opacity:.6}),Be=new ki(1,1).rotateX(-Math.PI/2);for(let R of $e){let F=new ft(Be,ut);F.scale.set(5.9,1,2.9),F.position.y=.02,R.m.add(F)}let St=[],Jt=new Ln({roughness:.82,vertexColors:!0}),Jn=[[-52,61.5],[52,61.5]],Vr=[[52,63],[-52,63]],Ys=[[P[0].pts,.5,.12,1],[P[0].pts,-.25,.12,1],[P[0].pts,.2,.55,-1],[P[0].pts,-.6,.83,1],[P[1].pts,.3,.3,-1],[P[1].pts,-.4,.3,-1,1],[P[1].pts,0,.72,1],[P[2].pts,.3,.2,1],[P[2].pts,-.4,.66,-1],[P[3].pts,.2,.4,1],[P[3].pts,-.5,.4,1],[P[3].pts,0,.85,-1],[P[4].pts,0,.5,1],[P[7].pts,.3,.3,-1],[P[8].pts,0,.6,1],[Jn,0,.2,1],[Jn,.7,.2,1,1],[Jn,0,.7,-1],[Vr,0,.45,1],[Vr,-.6,.9,-1]];Ys.slice(0,i?10:Ys.length).forEach(([R,F,j,te,ie],pe)=>{let ue=Su(pe+1,Jt,!1,{child:!!ie}),ae=new ft(Be,ut);ae.scale.set(1,1,.8),ue.add(ae),oe.add(ue);let Se=0,ze=[0];for(let ve=1;ve<R.length;ve++)Se+=Math.hypot(R[ve][0]-R[ve-1][0],R[ve][1]-R[ve-1][1]),ze.push(Se);St.push({m:ue,blob:ae,pts:R,cum:ze,len:Se,side:F,off:j*Se,speed:1.15+Math.round(j*100)%5*.06,dir:te})});let Wc=(R,F)=>{let j=(R.off+F*R.speed*R.dir)%(2*R.len);j<0&&(j+=2*R.len);let te=!1;j>R.len&&(j=2*R.len-j,te=!0);let ie=1;for(;ie<R.cum.length-1&&R.cum[ie]<j;)ie++;let pe=R.pts[ie-1],ue=R.pts[ie],ae=R.cum[ie]-R.cum[ie-1]||1,Se=(j-R.cum[ie-1])/ae,ze=(ue[0]-pe[0])/ae,ve=(ue[1]-pe[1])/ae,Xe=Math.abs(pe[1])>60?.02:.14,M=R.m.userData,N=M.fig.h,G=T0(M,(R.off+F*R.speed)*(Math.PI*2/(1.5*N*M.fig.stride)));R.m.position.set(pe[0]+(ue[0]-pe[0])*Se+ve*R.side,Xe-G*N,pe[1]+(ue[1]-pe[1])*Se-ze*R.side),R.m.rotation.y=Math.atan2(ze,ve)+(te!==R.dir<0?Math.PI:0),R.blob.position.y=.02/N+G};if(s.person.vertexColors=!0,s.person.roughness=.82,!i){let R=(te,ie,pe,ue,ae=.14)=>{let Se=Su(100+te,s.person,!0);Se.position.set(ie,ae-A0(Se.userData,te)*Se.userData.fig.h,pe),Se.rotation.y=ue,o.add(Se)},F=(te,ie,pe,ue,ae)=>{R(te,ie+Math.sin(ue)*.45,pe+Math.cos(ue)*.45,ue+Math.PI,ae),R(te+1,ie-Math.sin(ue)*.45,pe-Math.cos(ue)*.45,ue+.2,ae)},j=(te,ie,pe=.6)=>{let ue=P[te].pts,ae=Math.min(ue.length-2,Math.floor(ie*(ue.length-1))),Se=ue[ae+1][0]-ue[ae][0],ze=ue[ae+1][1]-ue[ae][1],ve=Math.hypot(Se,ze)||1;return[ue[ae][0]+ze/ve*pe,ue[ae][1]-Se/ve*pe]};F(1,...j(0,.34),.6),F(3,...j(1,.52,-.5),2.2),F(5,...j(0,.68,.8),4),R(7,...j(2,.45,.5),1.2),R(8,...j(3,.62,-.5),-1.9),F(9,...j(8,.4,.4),1),F(11,-18,61.8,.4,.02),R(13,24,62.6,-2.2,.02),R(14,6,58.5,2.8,.02)}let ms=C0({flocks:i?2:4,low:i});oe.add(ms.group);let Wr=R=>{n.value=R;for(let F of $e){let j=F.to-F.from,te=((F.off+R*F.speed)%j+j)%j;F.x!==void 0?F.m.position.z=F.dir>0?F.from+te:F.to-te:F.m.position.x=F.dir>0?F.from+te:F.to-te}for(let F of St)Wc(F,R);ms.update(R)};Wr(0);let gi={objects:[...$e.map(R=>R.m),...St.map(R=>R.m),ms.group],materials:[ut,Jt,ms.material,...pt]},Ci=new ft(Re.geometry,s.waterLive);Ci.receiveShadow=!0,Ci.renderOrder=5,o.add(Ci),gi.objects.push(Ci);let fa={y:E,mesh:Re,live:Ci,uniforms:s.water.userData.uniforms,setTime(R){this.uniforms.uStill.value=R}};return{scene:r,root:o,towerGroups:a,update:Wr,materials:s,life:oe,overlay:gi,water:fa}}var O0={phone:{nx:56,ny:24,nz:72,dirs:16,depth:384,vpl:18,steps:4,dirsPerFrame:2,layersPerFrame:6},desktop:{nx:96,ny:40,nz:128,dirs:40,depth:768,vpl:28,steps:6,dirsPerFrame:3,layersPerFrame:4}},Dc=new O(-66,0,-96),z0=new O(66,62,72),Qy="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",$y=`
  precision highp float;
  uniform highp sampler2D tDepth;
  uniform mat4 uM;
  uniform vec3 uMin, uSize, uRes, uDir;
  uniform float uZ, uBias, uW;
  void main(){
    vec3 p = uMin + vec3(gl_FragCoord.xy, uZ + 0.5) / uRes * uSize;
    vec4 h = uM * vec4(p, 1.0);
    vec3 s = h.xyz / h.w * 0.5 + 0.5;
    float lit = step(s.z - uBias, texture2D(tDepth, s.xy).r);
    gl_FragColor = vec4(uDir * lit, lit) * uW;
  }`,e2=`
  uniform mat4 uCamW;
  varying vec3 vW;
  #include <common>
  void main(){
    #include <begin_vertex>
    #include <project_vertex>
    vW = (uCamW * mvPosition).xyz;
  }`,t2=`
  uniform vec3 uL, uC;
  varying vec3 vW;
  void main(){
    vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
    if (dot(n, uL) < 0.0) n = -n;
    gl_FragColor = vec4(n, dot(vW - uC, uL));
  }`,n2=`
  precision highp float;
  uniform sampler2D tSrc; uniform vec2 uTexel, uRes;
  void main(){
    vec2 uv = gl_FragCoord.xy / uRes;
    vec4 c = texture2D(tSrc, uv + uTexel * vec2(-1.0, -1.0)) + texture2D(tSrc, uv + uTexel * vec2(1.0, -1.0))
           + texture2D(tSrc, uv + uTexel * vec2(-1.0, 1.0)) + texture2D(tSrc, uv + uTexel * vec2(1.0, 1.0));
    c *= 0.25;
    // one mirror-bright patch must not light the whole courtyard
    gl_FragColor = vec4(min(c.rgb, vec3(3.5)), c.a);
  }`,i2=(i,e)=>`
  precision highp float;
  precision highp sampler3D;
  layout(location = 1) out highp vec4 outDir;
  uniform highp sampler2D tGeo; uniform sampler2D tRad; uniform highp sampler3D tVis;
  uniform vec3 uMin, uSize, uRes, uO, uU, uV, uL;
  uniform float uZ, uArea, uR0, uReach;
  void main(){
    vec3 p = uMin + vec3(gl_FragCoord.xy, uZ + 0.5) / uRes * uSize;
    vec3 E = vec3(0.0), D = vec3(0.0); float S = 0.0;
    for (int j = 0; j < ${i}; j++) for (int i = 0; i < ${i}; i++) {
      vec2 uv = (vec2(float(i), float(j)) + 0.5) / ${i}.0;
      vec4 g = texture2D(tGeo, uv);
      if (dot(g.xyz, g.xyz) < 0.25) continue;
      vec3 q = uO + uU * (uv.x * 2.0 - 1.0) + uV * (uv.y * 2.0 - 1.0) + uL * g.a;
      vec3 d = q - p; float r2 = dot(d, d), r = sqrt(r2);
      if (r > uReach) continue;
      vec3 w = d / max(r, 0.001);
      float ce = max(dot(g.xyz, -w), 0.0);
      float fall = 1.0 - r / uReach; fall *= fall;
      float k = uArea * ce / max(dot(g.xyz, uL), 0.2) / max(r2, uR0 * uR0) * fall;
      if (k < 0.0004) continue;
      // nothing gets through a tower: the first volume is zero inside anything solid
      float t0 = 2.6, span = r - 5.2, open = 1.0;
      if (span > 0.5) for (int s = 0; s < ${e}; s++) {
        vec3 x = p + w * (t0 + span * (float(s) + 0.5) / ${e}.0);
        open *= smoothstep(0.0, 0.05, texture(tVis, (x - uMin) / uSize).a);
      }
      vec3 c = texture2D(tRad, uv).rgb * (k * open);
      float l = dot(c, vec3(0.3, 0.6, 0.1));
      E += c; D += w * l; S += l;
    }
    gl_FragColor = vec4(E, 1.0);
    outDir = vec4(D / max(S, 1e-6), 1.0);
  }`,Fn={tGiVis:{value:null},tGiE:{value:null},tGiD:{value:null},uGiMin:{value:Dc.clone()},uGiInv:{value:new O(1,1,1)},uGiBias:{value:1.6},uGiAmt:{value:new O(0,0,0)}},s2=`
  precision highp sampler3D;
  uniform highp sampler3D tGiVis; uniform highp sampler3D tGiE; uniform highp sampler3D tGiD;
  uniform vec3 uGiMin, uGiInv, uGiAmt; uniform float uGiBias;
`,r2=`
  if ( uGiAmt.x + uGiAmt.y > 0.0 ) {
    vec3 giN = inverseTransformDirection( normal, viewMatrix );
    vec3 giP = ( vec4( - vViewPosition - viewMatrix[ 3 ].xyz, 0.0 ) * viewMatrix ).xyz;
    vec3 giC = ( giP + giN * uGiBias - uGiMin ) * uGiInv;
    float giW = clamp( min( min( giC.x, 1.0 - giC.x ), min( 1.0 - giC.y, min( giC.z, 1.0 - giC.z ) ) ) * 14.0, 0.0, 1.0 );
    if ( giW > 0.0 ) {
      vec4 giV = texture( tGiVis, giC );
      // the share of the sky's light this way-facing surface still gets
      float giR = ( giV.a + 2.0 * dot( giN, giV.rgb ) ) / max( 1.0 + giN.y, 0.25 );
      giR = clamp( mix( giV.a, giR, smoothstep( - 0.6, 0.0, giN.y ) ), 0.0, 1.0 );
      giR = mix( 1.0, giR, uGiAmt.x * giW );
      reflectedLight.indirectDiffuse *= giR;
      reflectedLight.indirectSpecular *= mix( 1.0, giR, 0.7 * material.roughness );
      vec3 giD = texture( tGiD, giC ).xyz;
      float giL = length( giD );
      float giF = mix( 0.25, max( dot( giN, giD / max( giL, 1e-4 ) ), 0.0 ), min( giL, 1.0 ) );
      reflectedLight.indirectDiffuse += texture( tGiE, giC ).rgb * ( giF * uGiAmt.y * giW * RECIPROCAL_PI ) * material.diffuseContribution;
    }
  }
`;function B0(i){if(!i||!i.isMeshStandardMaterial||i.userData.gi)return;i.userData.gi=!0;let e=i.onBeforeCompile,t=i.customProgramCacheKey?i.customProgramCacheKey():"";i.onBeforeCompile=(s,r)=>{e&&e.call(i,s,r),s.fragmentShader.includes("#include <aomap_fragment>")&&(Object.assign(s.uniforms,Fn),s.fragmentShader=s2+s.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+r2))};let n=e?String(e):"";i.customProgramCacheKey=()=>t+"|gi|"+n,i.needsUpdate=!0}var Ic=class{constructor(e,{tier:t="desktop"}={}){let n=this.r=e,s=this.T=O0[t]||O0.desktop;this.tier=t,this.size=z0.clone().sub(Dc),this.centre=Dc.clone().add(z0).multiplyScalar(.5),this.res=new O(s.nx,s.ny,s.nz),this.cell=Math.max(this.size.x/s.nx,this.size.y/s.ny,this.size.z/s.nz),Fn.uGiInv.value.set(1/this.size.x,1/this.size.y,1/this.size.z),Fn.uGiBias.value=this.cell*1.15;let r=(u=1)=>{let d=new oo(s.nx,s.ny,s.nz,{type:kt,format:fn,depthBuffer:!1,count:u,minFilter:Ut,magFilter:Ut,generateMipmaps:!1});for(let f=0;f<u;f++){let p=d.textures[f];p.isData3DTexture||(p=new Ss(null,s.nx,s.ny,s.nz),p.isRenderTargetTexture=!0,d.textures[f]=p),p.type=kt,p.format=fn,p.minFilter=Ut,p.magFilter=Ut,p.wrapS=p.wrapT=p.wrapR=Sn,p.generateMipmaps=!1,p.colorSpace=qn}return d};this.vis=r(1),this.front=r(2),this.back=r(2);let o=new Pn(s.depth,s.depth);o.type=Dn,o.format=Gn,o.minFilter=o.magFilter=Nt,this.depthRT=new At(s.depth,s.depth,{depthTexture:o,generateMipmaps:!1}),this.depthMat=new gn({colorWrite:!1,side:un}),this.geoRT=new At(s.vpl,s.vpl,{type:kt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),this.radRT=new At(s.vpl*4,s.vpl*4,{type:kt,samples:4,minFilter:Ut,magFilter:Ut,generateMipmaps:!1,colorSpace:zi}),this.vplRT=new At(s.vpl,s.vpl,{type:kt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1,depthBuffer:!1}),this.cam=new ti(-1,1,1,-1,1,1e3),this.cam.layers.set(0);let a=(u,d,f={})=>new Ft({vertexShader:Qy,fragmentShader:u,uniforms:d,depthTest:!1,depthWrite:!1,...f}),l=()=>({uMin:{value:Dc},uSize:{value:this.size},uRes:{value:this.res},uZ:{value:0}});this.visMat=a($y,{...l(),tDepth:{value:o},uM:{value:new Ve},uDir:{value:new O},uBias:{value:0},uW:{value:1/s.dirs}},{blending:_i,blendEquation:On,blendSrc:ui,blendDst:ui,blendSrcAlpha:ui,blendDstAlpha:ui}),this.rsmMat=new Ft({vertexShader:e2,fragmentShader:t2,side:un,uniforms:{uCamW:{value:this.cam.matrixWorld},uL:{value:new O},uC:{value:this.centre}}}),this.downMat=a(n2,{tSrc:{value:this.radRT.texture},uTexel:{value:new me(1/(s.vpl*4),1/(s.vpl*4))},uRes:{value:new me(s.vpl,s.vpl)}}),this.gatherMat=a(i2(s.vpl,s.steps),{...l(),tGeo:{value:this.geoRT.texture},tRad:{value:this.vplRT.texture},tVis:{value:this.vis.texture},uO:{value:this.centre},uU:{value:new O},uV:{value:new O},uL:{value:new O},uArea:{value:1},uR0:{value:4},uReach:{value:70}}),this.mesh=new ft(new ki(2,2),this.visMat),this.mesh.frustumCulled=!1,this.qcam=new ti(-1,1,1,-1,0,1),this.dir=0,this.layer=-1,this.want=!1,this.ready=!1,this.failed=!1,this.amount={sky:.74,bounce:1.25},Fn.tGiVis.value=this.vis.texture,Fn.tGiE.value=this.front.textures[0],Fn.tGiD.value=this.front.textures[1],this._col=new Oe,this._hid=[];let c=n.getContext(),h=n.getRenderTarget();for(let u of[this.vis,this.back,this.front])if(n.setRenderTarget(u,0),c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE)throw n.setRenderTarget(h),new Error("3D render targets are not supported here");n.setRenderTarget(h)}_sane(){let e=this.r,t=e.getContext(),n=this.T,s=new Float32Array(4);try{for(;t.getError()!==t.NO_ERROR;);return e.setRenderTarget(this.vis,n.nz>>1),t.readPixels(n.nx>>1,n.ny-1,1,1,t.RGBA,t.FLOAT,s),t.getError()!==t.NO_ERROR?!0:s[3]>.5}catch{return!0}}_fail(e){this.failed=!0,Fn.uGiAmt.value.set(0,0,0),console.warn("baked lighting is off:",e)}refresh(){this.want=!0}_state(){let e=this.r;return{rt:e.getRenderTarget(),auto:e.autoClear,a:e.getClearAlpha(),c:e.getClearColor(this._col).getHex(),tm:e.toneMapping,ex:e.toneMappingExposure}}_restore(e){let t=this.r;t.setRenderTarget(e.rt),t.autoClear=e.auto,t.setClearColor(e.c,e.a),t.toneMapping=e.tm,t.toneMappingExposure=e.ex}_hide(e){let t=this._hid;t.length=0,e.traverse(n=>{if(!n.visible||!(n.isMesh||n.isLine||n.isPoints))return;let s=Array.isArray(n.material)?n.material[0]:n.material;(!n.isMesh||!s||s.transparent||s.alphaTest>0||s.isShaderMaterial&&s.side===Qt||n.userData.sky)&&(n.visible=!1,t.push(n))})}_show(){for(let e of this._hid)e.visible=!0;this._hid.length=0}_aim(e,t){let n=this.cam,s=this.centre,r=this.size;n.position.copy(s).addScaledVector(e,t),n.up.set(0,1,0),n.lookAt(s),n.updateMatrixWorld();let o=new O().setFromMatrixColumn(n.matrixWorld,0),a=new O().setFromMatrixColumn(n.matrixWorld,1),l=d=>.5*(Math.abs(d.x)*r.x+Math.abs(d.y)*r.y+Math.abs(d.z)*r.z),c=l(o)+1,h=l(a)+1,u=l(e)+1;return n.left=-c,n.right=c,n.top=h,n.bottom=-h,n.near=4,n.far=t+u+4,n.updateProjectionMatrix(),{ux:o,uy:a,hu:c,hv:h}}_layers(e,t,n){let s=this.r;this.mesh.material=t;for(let r=0;r<this.T.nz;r++)s.setRenderTarget(e,r),n&&s.clear(!0,!1,!1),t.uniforms.uZ.value=r,s.render(this.mesh,this.qcam)}_visDir(e,t){let n=this.r,s=this.T,r=(t+.5)/s.dirs,o=t*2.39996323,a=Math.sqrt(1-r*r),l=new O(Math.cos(o)*a,r,Math.sin(o)*a);this._aim(l,520);let c=e.overrideMaterial;e.overrideMaterial=this.depthMat,n.setRenderTarget(this.depthRT),n.autoClear=!0,n.render(e,this.cam),e.overrideMaterial=c;let h=this.visMat.uniforms;h.uM.value.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),h.uDir.value.copy(l),h.uBias.value=this.cell*.62/(this.cam.far-this.cam.near),n.autoClear=!1,t===0&&n.setClearColor(0,0),this._layers(this.vis,this.visMat,t===0)}_capture(e){let t=this.r,n=e.site.scene,s=this.T,r=e.lightDir,{ux:o,uy:a,hu:l,hv:c}=this._aim(r,320),h=n.fog,u=h?h.near:0;h&&(h.near=1e7),t.setClearColor(0,0),t.autoClear=!0,this.rsmMat.uniforms.uL.value.copy(r);let d=n.overrideMaterial;n.overrideMaterial=this.rsmMat,t.setRenderTarget(this.geoRT),t.render(n,this.cam),n.overrideMaterial=d;let f=Fn.uGiAmt.value.y;Fn.uGiAmt.value.y=0,e._sun(0),t.shadowMap.needsUpdate=!0,t.setRenderTarget(this.radRT),t.render(n,this.cam),Fn.uGiAmt.value.y=f,h&&(h.near=u),this.mesh.material=this.downMat,t.setRenderTarget(this.vplRT),t.render(this.mesh,this.qcam);let p=this.gatherMat.uniforms,v=2*l/s.vpl,m=2*c/s.vpl;p.uU.value.copy(o).multiplyScalar(l),p.uV.value.copy(a).multiplyScalar(c),p.uL.value.copy(r),p.uArea.value=v*m,p.uR0.value=.62*Math.sqrt(v*m),p.uReach.value=78}_gather(e){let t=this.r,n=this.gatherMat;this.mesh.material=n,t.autoClear=!1;for(let r=0;r<e&&this.layer<this.T.nz;r++,this.layer++)t.setRenderTarget(this.back,this.layer),n.uniforms.uZ.value=this.layer,t.render(this.mesh,this.qcam);if(this.layer<this.T.nz)return!1;let s=this.front;return this.front=this.back,this.back=s,this.layer=-1,Fn.tGiE.value=this.front.textures[0],Fn.tGiD.value=this.front.textures[1],!0}step(e,t=!1){if(this.failed)return!1;let n=this.T,s=e.site.scene;if(this.dir>=n.dirs&&this.layer<0&&!this.want)return!1;let r=this._state(),o=!1;try{if(this.dir<n.dirs){this._hide(s);for(let a=0;a<(t?n.dirs:n.dirsPerFrame)&&this.dir<n.dirs;a++)this._visDir(s,this.dir++);if(this._show(),this.dir>=n.dirs)if(o=!0,this._sane())Fn.uGiAmt.value.x=this.amount.sky;else return this._fail("the sky volume came back empty"),this._restore(r),!0}if(this.dir>=n.dirs&&(t||!o)){if(this.layer<0&&this.want&&(this.want=!1,this._hide(s),this._capture(e),this._show(),this.layer=0,!t))return this._restore(r),o;this.layer>=0&&this._gather(t?n.nz:n.layersPerFrame)&&(Fn.uGiAmt.value.y=this.amount.bounce,this.ready=!0,o=!0)}}catch(a){this._show(),this._fail(a&&a.message),o=!0}return this._restore(r),o}start(e){if(this.failed||this.dir>=this.T.dirs)return;let t=this._state(),n=e.site.scene;try{for(this._hide(n);this.dir<this.T.dirs;)this._visDir(n,this.dir++);this._show(),this._sane()?Fn.uGiAmt.value.x=this.amount.sky:this._fail("the sky volume came back empty")}catch(s){this._show(),this._fail(s&&s.message)}this._restore(t)}finish(e){let t=0;for(;(this.dir<this.T.dirs||this.layer>=0||this.want)&&t++<4&&!this.failed;)this.step(e,!0);return e.dirty=!0,{ready:this.ready,failed:this.failed,tier:this.tier}}};function Nc(i){if(i._layout)return i._layout;let e=new Set,t=new Set;for(let h of i.rooms)for(let u of h.rects)e.add(u[0]),e.add(u[2]),t.add(u[1]),t.add(u[3]);let n=[...e].sort((h,u)=>h-u),s=[...t].sort((h,u)=>h-u),r=[],o=(h,u,d,f,p,v)=>{let m=r[r.length-1];m&&m.axis===h&&m.at===u&&Math.abs(m.b-d)<1e-6&&m.A===p&&m.B===v?m.b=f:r.push({axis:h,at:u,a:d,b:f,A:p,B:v})};for(let h of n)for(let u=0;u<s.length-1;u++){let d=(s[u]+s[u+1])/2,f=Yi(i,h-.01,d),p=Yi(i,h+.01,d);f!==p&&o("x",h,s[u],s[u+1],f,p)}for(let h of s)for(let u=0;u<n.length-1;u++){let d=(n[u]+n[u+1])/2,f=Yi(i,d,h-.01),p=Yi(i,d,h+.01);f!==p&&o("z",h,n[u],n[u+1],f,p)}let a=[];for(let h of r){let u=!h.A||!h.B,d=h.A?h.B?0:1:-1,f=i.openings.filter(m=>m.axis===h.axis&&Math.abs(m.at-h.at)<1e-6&&m.b>h.a+1e-6&&m.a<h.b-1e-6).sort((m,g)=>m.a-g.a),p=h.a,v=!1;for(let m of f){let g=Math.max(m.a,h.a),_=Math.min(m.b,h.b);g>p+1e-6&&a.push({axis:h.axis,at:h.at,a:p,b:g,ext:u,out:d,A:h.A,B:h.B,endA:v,endB:!0}),p=_,v=!0}p<h.b-1e-6&&a.push({axis:h.axis,at:h.at,a:p,b:h.b,ext:u,out:d,A:h.A,B:h.B,endA:v,endB:!1})}let l=i.openings.map(h=>{let u=(h.a+h.b)/2+.013,d=h.axis==="x"?Yi(i,h.at-.05,u):Yi(i,u,h.at-.05),f=h.axis==="x"?Yi(i,h.at+.05,u):Yi(i,u,h.at+.05);return{...h,A:d,B:f,ext:!d||!f,out:d?f?0:1:-1}}),c=[];for(let h of l){if(h.kind==="window"||h.kind==="entrance")continue;let u=(h.a+h.b)/2,d=h.axis==="x"?[h.at,u]:[u,h.at];if(h.kind==="slide"){let f=h.A||h.B;c.push({a:f.id,b:"balcony",pos:d});continue}h.A&&h.B&&c.push({a:h.A.id,b:h.B.id,pos:d})}return i._layout={walls:a,openings:l,links:c},i._layout}function Ri(i,e,t){switch(((i||0)%4+4)%4){case 1:return[t,-e];case 2:return[-e,-t];case 3:return[-t,e];default:return[e,t]}}function Au(i){switch(i.t){case"sofa":return[i.w,.95];case"armchair":return[.85,.85];case"tv":return[i.w,.42];case"lamp":return[.36,.36];case"plant":return[.5,.5];case"run":return[i.w,.62];case"bed":return[i.w+.1,i.d||2.1];case"bedside":return[.45,.45];case"wardrobe":return[i.w,i.d||.6];case"desk":return[i.w,.56];case"tub":return[i.w,.75];case"vanity":return[i.w,i.d||.5];case"wc":return[.38,.56];case"console":return[i.w,.35];case"utilrun":return[i.w,i.d||.6];case"outdoor":return[1.7,.8];case"art":return[i.w,0];default:return[i.w,i.d]}}function k0(i){let[e,t]=Au(i),[n,s]=Ri(i.r,-e/2,-t/2),[r,o]=Ri(i.r,e/2,t/2);return[i.x+Math.min(n,r),i.z+Math.min(s,o),i.x+Math.max(n,r),i.z+Math.max(s,o)]}function Vs(i){return[-.8,i.balcony.rect[1]-.6,i.w+.8,i.d+.8]}var Ru=1.5,o2=Fs/2,a2=Os/2;function l2(i){let e=(n,s,r=s)=>(n.repeat.set(1/s,1/r),n),t=(n,s=.9,r={})=>new Ln({color:n,roughness:s,...r});return{wall:t(15855078,.95),ceil:t(16447732,1),oak:Nn(t(16777215,1),i.oak),tile:t(16777215,.3,{map:e(_c(),1.2)}),deck:t(16777215,.7,{map:e(_c([150,142,132],93),1.2)}),stone:Nn(t(16777215,1),i.stone),metal:t(4143414,.45,{metalness:.5}),glass:t(13952744,.03,{transparent:!0,opacity:.13,depthWrite:!1,envMapIntensity:1.2}),fabric:t(11774363,1),fabric2:t(13616824,1),accent:t(9404617,1),sage:t(10990492,1),wood:t(11832674,.55),dark:t(4865331,.6),white:t(15987181,.45),cab:t(7432030,.55),quartz:t(16777215,.25,{map:d0()}),ceramic:t(16514041,.12),chrome:t(14014939,.18,{metalness:1}),mirror:t(14936812,.04,{metalness:1}),green:t(5603386,1),bedding:t(16184302,1),linen:t(15130578,1),screen:t(723982,.2),shade:t(16774108,.9,{emissive:16769712,emissiveIntensity:.9}),rugSand:t(16777215,1,{map:e(bc("#d9cdb8",131),.5)}),rugIris:t(16777215,1,{map:e(bc("#a79dc8",132),.5)}),rugStone:t(16777215,1,{map:e(bc("#b8b0a3",133),.5)}),pot:t(5984843,.6,{metalness:.3}),head:t(12168862,1),door:t(7230012,.55),btile:t(16777215,.35,{map:e(_c([190,192,184],97,"rgba(150,150,142,0.45)"),1.2,1.2)}),art:t(16777215,.9,{map:f0()}),spot:new gn({color:16774884}),cap:new gn({color:2762019}),shadow:new gn({map:u0(),transparent:!0,depthWrite:!1,opacity:.42,toneMapped:!1})}}var c2=new Ao(1,1);function h2(i,e){let t=e.r||0,n=new Ve;return{box(s,r,o,a,l,c,h){let[u,d]=Ri(t,r,a),[f,p]=Ri(t,l,h);i[s].box(e.x+Math.min(u,f),o,e.z+Math.min(d,p),e.x+Math.max(u,f),c,e.z+Math.max(d,p))},cyl(s,r,o,a,l,c,h=18,u=a){let[d,f]=Ri(t,r,o),p=new hi(u,a,c-l,h);i[s].geo(p,n.makeTranslation(e.x+d,(l+c)/2,e.z+f)),p.dispose()},face(s,r,o,a,l,c,h,u){let[d,f]=Ri(t,r,c),[p,v]=Ri(t,a,c),[m,g]=Ri(t,0,1);i[s]._quad([e.x+d,o,e.z+f],[e.x+p,o,e.z+v],[e.x+p,l,e.z+v],[e.x+d,l,e.z+f],[m,0,g],[h,0,u,0,u,1,h,1])},blob(s,r,o,a,l,c=l,h=l){let[u,d]=Ri(t,r,a);i[s].geo(c2,n.compose(new O(e.x+u,o,e.z+d),new wn,new O(l,c,h)))}}}var H0={rug(i,e){i.box({sand:"rugSand",iris:"rugIris",stone:"rugStone"}[e.c]||"rugSand",-e.w/2,0,-e.d/2,e.w/2,.012,e.d/2)},sofa(i,e,t="fabric"){let n=e.w,s=.95,r=n/2,o=s/2;i.box(t,-r,.12,-o,r,.42,o),i.box(t,-r,.42,-o,r,.82,-o+.22),i.box(t,-r,.42,-o+.22,-r+.18,.64,o),i.box(t,r-.18,.42,-o+.22,r,.64,o);let a=Math.max(1,Math.round((n-.36)/.78)),l=(n-.36)/a;for(let c=0;c<a;c++){let h=-r+.18+c*l;i.box("fabric2",h+.015,.42,-o+.24,h+l-.015,.56,o-.02),i.box("fabric2",h+.03,.56,-o+.22,h+l-.03,.88,-o+.4)}n>1.2&&(i.box("accent",-r+.22,.56,-o+.4,-r+.62,.92,-o+.52),i.box("sage",r-.62,.56,-o+.4,r-.22,.9,-o+.52));for(let c of[-1,1])for(let h of[-1,1])i.box("dark",c*(r-.1)-.025,0,h*(o-.1)-.025,c*(r-.1)+.025,.12,h*(o-.1)+.025)},armchair(i){H0.sofa(i,{w:.85},"linen")},coffee(i,e){let t=e.w/2,n=e.d/2;i.box("wood",-t,.3,-n,t,.36,n);for(let s of[-1,1])for(let r of[-1,1])i.box("dark",s*(t-.07)-.02,0,r*(n-.07)-.02,s*(t-.07)+.02,.3,r*(n-.07)+.02);i.box("linen",-.14,.36,-.2,.1,.4,.1),i.box("accent",-.12,.4,-.18,.08,.425,.08),i.cyl("ceramic",.08,.28,.12,.36,.42,18,.16)},tv(i,e){let t=e.w/2;i.box("wood",-t,.14,-.2,t,.5,.2),i.box("dark",-t+.03,0,-.17,t-.03,.14,.14),i.box("screen",-.68,.78,-.2,.68,1.56,-.16),i.cyl("ceramic",t-.25,0,.07,.5,.74,14,.04),i.box("linen",-t+.12,.5,-.12,-t+.42,.56,.1)},lamp(i){i.cyl("metal",0,0,.15,0,.03),i.cyl("metal",0,0,.012,.03,1.46,6),i.cyl("shade",0,0,.2,1.44,1.74,20,.16)},plant(i){i.cyl("pot",0,0,.17,0,.42,16,.21),i.cyl("dark",0,0,.02,.42,.9,6),i.blob("green",0,1.05,0,.34,.4,.34),i.blob("green",.16,1.32,.05,.24),i.blob("green",-.14,1.28,-.1,.22),i.blob("green",.02,1.52,.02,.2,.26,.2)},run(i,e){let t=e.w/2,n=.31,s=Math.min(1.25,e.w*.3);i.box("cab",-t,0,-n,-t+s,2.3,n),i.box("screen",-t+.32,.95,n,-t+.92,1.5,n+.012),i.box("dark",-t+s,0,-n,t,.1,n-.06),i.box("cab",-t+s,.1,-n,t,.88,n),i.box("quartz",-t+s,.88,-n,t,.92,n+.02),i.box("quartz",-t+s,.92,-n,t,1.46,-n+.02),i.box("cab",-t+s,1.46,-n,t,2.3,-n+.36);let r=(-t+s+t)/2;i.box("screen",r-.62,.92,-.2,r-.02,.926,.22),i.box("chrome",r+.5,.905,-.2,r+1,.925,.18),i.box("dark",r+.53,.9,-.17,r+.97,.927,.15),i.cyl("chrome",r+.75,-.25,.014,.92,1.2,8)},island(i,e){let t=e.w/2,n=e.d/2;i.box("dark",-t+.04,0,-n+.04,t-.04,.1,n-.3),i.box("cab",-t,.1,-n,t,.88,n-.26),i.box("quartz",-t-.03,.88,-n-.03,t+.03,.93,n+.03);let s=e.w>1.7?3:2;for(let r=0;r<s;r++){let o=-t+(r+.5)*(e.w/s);i.cyl("linen",o,n+.22,.17,.62,.67),i.cyl("metal",o,n+.22,.015,.02,.62,6),i.cyl("metal",o,n+.22,.15,0,.02)}for(let r of[-t*.45,t*.45])i.cyl("shade",r,0,.13,1.62,1.84,18,.05),i.cyl("metal",r,0,.004,1.84,fi,4);i.cyl("ceramic",t*.5,-.05,.13,.93,.99,18,.17),i.blob("green",t*.5,1.02,-.05,.08)},dining(i,e){let t=e.w/2,n=e.d/2;i.box("wood",-t,.71,-n,t,.75,n);for(let r of[-1,1])for(let o of[-1,1])i.box("wood",r*(t-.08)-.03,0,o*(n-.1)-.03,r*(t-.08)+.03,.71,o*(n-.1)+.03);let s=e.n/2;for(let r=0;r<s;r++){let o=-n+(r+.5)*(e.d/s);for(let a of[-1,1]){let l=a*(t+.16);i.box("linen",l-.21,.42,o-.21,l+.21,.47,o+.21),i.box("dark",l+a*.17,.47,o-.21,l+a*.21,.86,o+.21);for(let c of[-1,1])for(let h of[-1,1])i.box("dark",l+c*.18-.015,0,o+h*.18-.015,l+c*.18+.015,.42,o+h*.18+.015)}}i.cyl("ceramic",0,0,.07,.75,.97,14,.045),i.blob("green",0,1.1,0,.14,.17,.14),i.blob("accent",.06,1.18,.04,.06)},bed(i,e){let t=e.w,n=e.d||2.1,s=t/2,r=n/2;i.box("head",-s-.05,0,-r,s+.05,1.15,-r+.08),i.box("head",-s,.08,-r+.08,s,.3,r),i.box("bedding",-s+.02,.3,-r+.08,s-.02,.54,r-.02),i.box("linen",-s-.012,.36,-r+.78,s+.012,.585,r-.005),i.box(e.w>1.7?"accent":"sage",-s-.018,.38,r-.72,s+.018,.6,r-.22);let o=t>1.3?2:1,a=t/o;for(let l=0;l<o;l++)i.box("bedding",-s+l*a+.08,.54,-r+.14,-s+(l+1)*a-.08,.68,-r+.58);o===2&&i.box("linen",-.24,.6,-r+.5,.24,.72,-r+.72)},bedside(i){i.box("wood",-.22,.06,-.22,.22,.5,.22),i.box("dark",-.2,0,-.2,.2,.06,.2),i.cyl("ceramic",0,0,.05,.5,.68,12),i.cyl("shade",0,0,.12,.68,.88,16,.09)},wardrobe(i,e){let t=e.w/2,n=(e.d||.6)/2;i.box("white",-t,0,-n,t,2.4,n);let s=Math.max(2,Math.round(e.w/.55));for(let r=1;r<s;r++)i.box("dark",-t+r*e.w/s-.004,.05,n,-t+r*e.w/s+.004,2.36,n+.004)},desk(i,e){let t=e.w/2;i.box("wood",-t,.72,-.28,t,.75,.28);for(let n of[-1,1])for(let s of[-1,1])i.box("metal",n*(t-.04)-.015,0,s*.24-.015,n*(t-.04)+.015,.72,s*.24+.015);i.box("screen",-.17,.75,-.2,.17,.765,.04),i.box("screen",-.17,.765,-.21,.17,.98,-.195),i.cyl("metal",t-.16,-.14,.05,.75,.77),i.cyl("shade",t-.16,-.14,.07,1.02,1.14,14,.04),i.cyl("metal",t-.16,-.14,.006,.77,1.02,5),i.box("linen",-.2,.44,.34,.2,.49,.74),i.box("dark",-.2,.49,.7,.2,.88,.74);for(let n of[-1,1])for(let s of[.38,.7])i.box("dark",n*.17-.015,0,s-.015,n*.17+.015,.44,s+.015)},tub(i,e){let t=e.w/2,n=.375;i.box("ceramic",-t,0,-n,t,.56,n),i.box("tile",-t+.07,.5,-n+.07,t-.07,.563,n-.07),i.cyl("chrome",-t+.12,0,.015,.56,.74,8),i.box("chrome",-t+.1,.72,-.02,-t+.28,.745,.02),i.box("glass",t-.85,.56,n-.02,t-.03,2,n)},shower(i,e){let t=e.w/2,n=e.d/2;i.box("ceramic",-t,0,-n,t,.035,n),i.box("glass",-t+.02,.035,n-.02,t-.72,2.05,n),i.box("chrome",-t+.02,2.05,n-.025,t-.72,2.07,n+.005),i.cyl("chrome",0,-n+.06,.012,1,2.1,8),i.cyl("chrome",0,-n+.22,.11,2.08,2.1,16),i.box("chrome",-.012,2.09,-n+.06,.012,2.11,-n+.22)},vanity(i,e){let t=e.w/2,n=(e.d||.5)/2;i.box("wood",-t,.36,-n,t,.82,n),i.box("quartz",-t,.82,-n,t,.86,n+.01),i.cyl("ceramic",0,.02,.15,.86,.98,20,.2),i.cyl("chrome",0,-n+.07,.012,.86,1.1,8),i.box("chrome",-.012,1.08,-n+.07,.012,1.1,-n+.2),i.box("mirror",-t+.04,1.12,-n,t-.04,1.95,-n+.02)},wc(i){i.box("ceramic",-.18,.12,-.26,.18,.4,.26),i.box("ceramic",-.19,.4,-.24,.19,.43,.27),i.box("chrome",-.12,.98,-.28,.12,1.12,-.268)},console(i,e){let t=e.w/2;i.box("wood",-t,.78,-.17,t,.82,.17);for(let n of[-1,1])i.box("metal",n*(t-.03)-.012,0,-.15,n*(t-.03)+.012,.78,.15);i.cyl("ceramic",-t*.45,0,.06,.82,1.06,14,.04),i.blob("green",-t*.45,1.2,0,.13,.18,.13),i.box("mirror",-.36,1.08,-.172,.36,1.84,-.155),i.box("linen",t*.25,.82,-.1,t*.7,.86,.08)},utilrun(i,e){let t=e.w/2,n=(e.d||.6)/2;i.box("white",-t,0,-n,0,2.3,n),i.box("dark",-t/2-.004,.05,n,-t/2+.004,2.25,n+.004),i.box("white",0,0,-n,t,.9,n),i.box("quartz",0,.9,-n,t,.94,n+.02),i.box("screen",t*.25,.25,n,t*.75,.7,n+.01),i.box("white",0,1.5,-n,t,2.3,-n+.34)},outdoor(i){i.cyl("metal",0,0,.32,.69,.715,20),i.cyl("metal",0,0,.02,.02,.69,6),i.cyl("metal",0,0,.2,0,.02);for(let e of[-1,1]){let t=e*.63;i.box("linen",t-.2,.4,-.2,t+.2,.45,.2),i.box("metal",t+e*.17,.45,-.2,t+e*.2,.82,.2);for(let n of[-1,1])for(let s of[-1,1])i.box("metal",t+n*.18-.012,0,s*.18-.012,t+n*.18+.012,.4,s*.18+.012)}i.cyl("ceramic",.05,.03,.05,.715,.8,12)},art(i,e){let t=e.w/2,n=1.32,s=n+e.w*.62,r=e.c||0;i.box("dark",-t,n,-.03,t,s,0),i.face("art",-t+.035,n+.035,t-.035,s-.035,.002,r/3,(r+1)/3)},planter(i,e){let t=e.w/2,n=e.d/2;i.box("pot",-t,0,-n,t,.46,n);let s=Math.max(2,Math.round(e.d/.4));for(let r=0;r<s;r++){let o=-n+(r+.5)*e.d/s;i.blob(r%2?"green":"sage",0,.58+r%2*.05,o,.24,.26,.24)}}};function u2(i,e){let t=Nc(i),n=()=>Object.fromEntries(Object.keys(e).map(y=>[y,new zt])),s=n(),r=n(),o=n();for(let y of i.rooms){let b=y.kind==="bath"?"tile":"oak";for(let S of y.rects)s[b].box(S[0],-.12,S[1],S[2],0,S[3],null,"-y")}let a=i.balcony.rect;s.deck.box(a[0],-.06,a[1],a[2],0,a[3],null,"-y"),s.metal.box(a[0]-.02,-.22,a[1]-.02,a[2]+.02,-.06,a[3]);let l=(y,b,S,w)=>{s.glass.box(y,0,b,S,1.1,w),s.metal.box(y-.01,1.1,b-.01,S+.01,1.13,w+.01)};l(a[0],a[1],a[2],a[1]+.025),l(a[0],a[1],a[0]+.025,a[3]-.3),l(a[2]-.025,a[1],a[2],a[3]-.3),r.ceil.box(-.3,fi,-.3,i.w+.3,Yn-.25,i.d+.3,null,"+y"),r.metal.box(a[0]-.02,Yn-.22,a[1]-.02,a[2]+.02,Yn-.06,a[3]);let c=(y,b,S,w,{grow:x=!0,caps:E=!1}={})=>{let{axis:P,at:C,a:A,b:D,ext:U,out:L}=b,z=x&&!b.endA,B=x&&!b.endB,k=(J,Q,le,Ie,ne,ge,Te=S,Y=w)=>{let W=A-ne,de=D+ge;P==="x"?J[Q].box(le,Te,W,Ie,Y,de):J[Q].box(W,Te,le,de,Y,Ie)},$,V;if(!U)k(y,"wall",C-.05,C+.05,z?.05:0,B?.05:0),E&&k(o,"cap",C-.05,C+.05,z?.05:0,B?.05:0,fi,fi+.03),$=C-.05,V=C+.05;else{let J=L<0?[C-.02,C+.06]:[C-.06,C+.02],Q=L<0?[C-.3,C-.02]:[C+.02,C+.3];k(y,"wall",J[0],J[1],z?.05:0,B?.05:0),k(y,"stone",Q[0],Q[1],z?.3:0,B?.3:0),E&&k(o,"cap",Math.min(J[0],Q[0]),Math.max(J[1],Q[1]),z?.3:0,B?.3:0,fi,fi+.03),L<0?V=C+.06:$=C-.06}for(let[J,Q,le]of[[b.A,$,-1],[b.B,V,1]]){if(!J||Q===void 0)continue;let Ie=Math.min(Q,Q+le*.012),ne=Math.max(Q,Q+le*.012);J.kind==="bath"?k(y,"btile",Ie,ne,0,0):S===0&&k(y,"white",Ie,ne,0,0,0,.09)}};for(let y of t.walls)c(s,y,0,fi,{caps:!0});let h=(y,b,S,w,x,E,P,C,A,D)=>{S==="x"?y[b].box(w+x,A,P,w+E,D,C):y[b].box(P,A,w+x,C,D,w+E)};for(let y of t.openings){if(y.kind==="open")continue;if(y.kind==="door"||y.kind==="entrance"){if(c(r,y,2.1,fi,{grow:!1}),y.kind==="entrance"){h(s,"door",y.axis,y.at,-.03,.03,y.a+.02,y.b-.02,0,2.08);continue}let S=y.hinge==="a"?y.a+.03:y.b-.03,w=y.into*.84,x=Math.min(y.at,y.at+w),E=Math.max(y.at,y.at+w);y.axis==="x"?s.white.box(x,0,S-.02,E,2.06,S+.02):s.white.box(S-.02,0,x,S+.02,2.06,E);continue}c(r,{...y,ext:!0},2.45,fi,{grow:!1}),h(s,"glass",y.axis,y.at,-.012,.012,y.a+.05,y.b-.05,.06,2.4),h(s,"metal",y.axis,y.at,-.05,.05,y.a,y.b,0,.06),h(s,"metal",y.axis,y.at,-.05,.05,y.a,y.b,2.4,2.45);let b=y.kind==="slide"?Math.max(2,Math.round((y.b-y.a)/1)):y.b-y.a>1.3?2:1;for(let S=0;S<=b;S++){let w=y.a+(y.b-y.a)*S/b;h(s,"metal",y.axis,y.at,-.05,.05,Math.max(y.a,w-.03),Math.min(y.b,w+.03),.06,2.4)}h(s,"bedding",y.axis,y.at,y.out<0?.1:-.16,y.out<0?.16:-.1,y.a-.05,y.a+.22,.03,2.52)}let u=new hi(.045,.045,.012,14),d=new Ve;for(let y of i.rooms)for(let b of y.rects){let S=b[2]-b[0],w=b[3]-b[1],x=Math.max(1,Math.round(S/1.9)),E=Math.max(1,Math.round(w/1.9));for(let P=0;P<x;P++)for(let C=0;C<E;C++)r.spot.geo(u,d.makeTranslation(b[0]+(P+.5)*S/x,fi-.004,b[1]+(C+.5)*w/E))}let f=new Yt;for(let y of t.openings){if(y.kind!=="window"&&y.kind!=="slide")continue;let b=(y.a+y.b)/2,S=-y.out*1.1,w=y.kind==="slide",x=new As(16774112,w?2:1.1,w?9:6.5,1.6);y.axis==="x"?x.position.set(y.at+S,2.15,b):x.position.set(b,2.15,y.at+S),f.add(x)}for(let y of i.furn){if(H0[y.t](h2(s,y),y),y.t==="rug"||y.t==="lamp"||y.t==="art")continue;let[b,S,w,x]=k0(y),E=.16,P=y.z<0?.004:.016;s.shadow.plane(b-E,S-E,w+E,x+E,P)}let p=(y,b=!0)=>{let S=new Yt;for(let w of Object.keys(y)){if(y[w].empty)continue;let x=new ft(y[w].build(),e[w]),E=w==="shadow"||w==="glass"||w==="cap"||w==="shade"||w==="spot";x.castShadow=b&&!E,x.receiveShadow=!E,w==="glass"&&(x.renderOrder=3),w==="shadow"&&(x.renderOrder=1),S.add(x)}return S},v=new Yt,m=p(s),g=p(r),_=p(o,!1);return _.visible=!1,v.add(m,g,_,f),{group:v,main:m,upper:g,caps:_,lights:f,links:t.links}}var Uc=class{constructor(e,t){this.scene=new li,this.M=l2(t),this.holder=new Yt,this.holder.matrixAutoUpdate=!1,this.scene.add(this.holder),this.sunDir=e.clone(),this.sun=new Hi(16773340,3.6),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-12,n.right=12,n.top=12,n.bottom=-12,n.near=1,n.far=80,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),this.fill=new Ts(16054267,15852751,.8),this.scene.add(this.fill),this.cache={},this.current=null,this.tpl=null}setEnvironment(e){this.scene.environment=e,this.scene.environmentIntensity=.72}use(e){this.cache[e.key]||(this.cache[e.key]=u2(e,this.M)),this.current&&this.holder.remove(this.current.group),this.current=this.cache[e.key],this.tpl=e,this.holder.add(this.current.group)}setMode(e){this.current.upper.visible=e==="tour",this.current.caps.visible=e==="plan",this.current.lights.visible=e==="tour",this.fill.intensity=e==="plan"?.7:.8,this.M.shadow.opacity=e==="plan"?.34:.6}_aimSun(e){let t=new O(this.tpl.w/2,1,this.tpl.d/2-.5).applyMatrix4(this.holder.matrix);this.sun.position.copy(t).addScaledVector(e,40),this.sun.target.position.copy(t),this.sun.target.updateMatrixWorld()}place(e){this.use(e.tpl);let t=e.slot,n=e.tower,s=new Ve().set(0,0,-t.sx,t.sx*(o2-Wi),0,1,0,pi(e.floor)+.02,-t.sz,0,0,t.sz*(a2-Wi),0,0,0,1),r=new Ve().makeRotationY(n.rot).setPosition(n.x,0,n.z);this.holder.matrix.multiplyMatrices(r,s),this.holder.matrixWorldNeedsUpdate=!0,this.holder.updateMatrixWorld(!0),this.setMode("tour"),this._aimSun(this.sunDir)}placeNeutral(e,t){this.use(e),this.holder.matrix.identity(),this.holder.matrixWorldNeedsUpdate=!0,this.holder.updateMatrixWorld(!0),this.setMode(t),this._aimSun(t==="plan"?new O(-.42,1,-.5).normalize():new O(-.5,.62,-.6).normalize())}eye(e){let t=qi(this.tpl,e);return new O(t.view[0],Ru,t.view[1]).applyMatrix4(this.holder.matrix)}look(e){let t=qi(this.tpl,e),n=t.look||{living:[-.75,-1],kitchen:[.12,1],bed:[.35,-1],bath:[0,1],hall:[-1,-.12]}[t.kind]||[.15,-1];return new O(n[0],0,n[1]).transformDirection(this.holder.matrix)}tilt(e){return e==="balcony"?-.2:qi(this.tpl,e).kind==="bath"?-.16:-.07}waypoints(e){let t=[];for(let n of this.current.links){let s=n.a===e?n.b:n.b===e?n.a:null;!s||!this.tpl.tour.includes(s)||t.push({to:s,name:qi(this.tpl,s).name,pos:new O(n.pos[0],1.05,n.pos[1]).applyMatrix4(this.holder.matrix),door:new O(n.pos[0],Ru,n.pos[1]).applyMatrix4(this.holder.matrix)})}return t}doorBetween(e,t){let n=this.current.links.find(s=>s.a===e&&s.b===t||s.a===t&&s.b===e);return n?new O(n.pos[0],Ru,n.pos[1]).applyMatrix4(this.holder.matrix):null}};var zr=Fs/2,Fc=Os/2,jn={az:.6,el:.4,dist:205,tx:0,ty:14,tz:-8,fov:46,lift:.055},G0={fov:34,lift:0},d2=.7,ca={site:{exposure:.92,agx:.25,contrast:1.18,saturation:1.17,vibrance:.27,vignette:.36,split:0,cine:1,ao:1,aoRadius:2.6,aoThickness:6,ao2:.7,ao2Still:d2,ao2Radius:15,glow:.085,glowKnee:1.15,sharpen:.3,grain:.016,neutral:0,bounce:.62,dof:0,fog:55e-5,fogHeight:90,fogStart:.9,shaft:7e-4,shaftReach:560},tour:{exposure:1.04,ao:.75,aoRadius:.45,aoThickness:.7,ao2:.4,ao2Radius:1.8,glow:.03,sharpen:.2,grain:.008,neutral:1}},f2=72,p2=20,m2=Math.tan(1.15*Math.PI/180),Ki=.76,Cu=.7,Pu=.1,Lu=!0,g2=new Oe().setRGB(.75,.84,1),x2=new Oe().setRGB(1,1,1.02),v2=new Oe,y2=(i,e)=>{let t=Math.max(i.y,0),n=jo.smoothstep(t,0,.75),s=i.dot(Zn),r=Math.max(s,0),o=Math.pow(r,32)*.3;e.setRGB(.42+(.08-.42)*n,.6+(.22-.6)*n,.92+(.62-.92)*n),e.lerp(g2,Math.pow(r,6)*.35),e.r+=o,e.g+=.94*o,e.b+=.82*o,e.lerp(x2,.18),e.lerp(v2.copy(Un.sun).multiplyScalar(ia(s)).add(Un.amb),Math.exp(-t*9));let a=.3*e.r+.5*e.g+.2*e.b;return e.r+=(a-e.r)*.1,e.g+=(a-e.g)*.1,e.b+=(a-e.b)*.1,e},Du={sunny:{cover:0,dark:0,sun:1,exposure:1,sat:1,fog:1,shaft:1,wet:0,rain:0,amb:[.4,.52,.72],air:[.5,.45,.37]},overcast:{cover:1,dark:0,sun:.05,exposure:1.75,sat:.9,fog:1.6,shaft:0,wet:0,rain:0,amb:[.62,.65,.69],air:[.1,.1,.095]},rainy:{cover:1,dark:1,sun:.02,exposure:2,sat:.84,fog:4.6,shaft:0,wet:1,rain:1,amb:[.43,.46,.51],air:[.05,.05,.05]}},_2=[["asphalt",.45,.8],["paving",.3,.68],["setts",.35,.7],["block",.3,.66],["brick",.3,.6],["ground",.3,.5],["timber",.3,.55],["line",.15,.6],["gravel",.25,.3],["stone",.1,.25]],Oc=51.5*Math.PI/180,ha=-3.5*Math.PI/180,b2=780,Br=(i,e,t)=>jo.smoothstep(t,i,e),ps=(i,e)=>{let t=1,n=0;for(;i>0;)t/=e,n+=t*(i%e),i=Math.floor(i/e);return n};var M2=new Oe(.9,.92,.95),V0=new Oe,zc=new O,Iu=new O,S2=new Hn,w2=new Rt,E2=new Rt,kr=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Bc=class{constructor({canvas:e,markers:t,chips:n,on:s={}}){this.canvas=e,this.markerHost=t,this.chipHost=n,this.on=s,this.mobile=matchMedia("(max-width: 720px), (pointer: coarse)").matches,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;let r=this.renderer=new mc({canvas:e,antialias:!0,powerPreference:"high-performance"});r.outputColorSpace=en,r.toneMapping=Ds,r.toneMappingExposure=1.04,r.shadowMap.enabled=!0;let o=r.extensions;this.post=o.has("EXT_color_buffer_float")||o.has("EXT_color_buffer_half_float")?new Ac(r,{ao:!this.mobile,samples:this._msaa()}):null,this.still=this.mobile?p2:f2,this.refine=0,this.look={site:{...ca.site},tour:ca.tour},this.minutes=730,this.weather="sunny",r.shadowMap.type=Rs;let a=x0(r,{low:this.mobile});this.site=F0({lowDetail:this.mobile,surfaces:a});let l=this.site.scene;this.sky=Tu(),l.add(this.sky),l.fog=new ao(sa,200,700);let c=new cs(r),h=new li;this.envSky=Tu(!0),this.envScene=h,h.add(this.envSky);let u=new ft(new xo(2e3,24).rotateX(-Math.PI/2),new gn({color:9078402}));u.position.y=-3,h.add(u,N0()),l.environment=c.fromScene(h,0,1,5e3).texture,l.environmentIntensity=Ki;let d=c.fromScene(new vc,.03).texture;c.dispose();let f=this.sun=new Hi(16773340,9.5);f.position.copy(Zn).multiplyScalar(430).add(new O(0,0,-8)),f.target.position.set(0,0,-8),f.castShadow=!0;let p=this.mobile?190:250;f.shadow.mapSize.setScalar(Math.min(r.capabilities.maxTextureSize,this.mobile?2048:4096));let v=f.shadow.camera;v.left=-p,v.right=p,v.top=p,v.bottom=-p,v.near=90,v.far=800,v.updateProjectionMatrix(),f.shadow.bias=-5e-4,f.shadow.normalBias=.3,f.shadow.radius=1.7,f.layers.enableAll(),this.lightDir=Zn.clone(),this.sunU=new O(0,1,0).cross(Zn).normalize(),this.sunV=Zn.clone().cross(this.sunU).normalize();let m=this.site.materials.leafCard.userData.uniforms;m.uSunM.value=f.shadow.matrix,m.uSunCol.value.copy(f.color).multiplyScalar(f.intensity);let g=this.fill=new Hi(16771536,.16);g.position.set(.45,-.52,-.6).multiplyScalar(300),g.layers.enableAll(),l.add(g);let _=this.skyL=new Hi(16777215,0);_.position.set(0,430,-8),_.target.position.set(0,0,-8),_.castShadow=!this.mobile,_.layers.enableAll(),_.shadow.mapSize.setScalar(this.mobile?1024:2048);let y=_.shadow.camera;y.left=-p,y.right=p,y.top=p,y.bottom=-p,y.near=90,y.far=800,y.updateProjectionMatrix(),_.shadow.bias=-8e-4,_.shadow.normalBias=.5,_.shadow.radius=2;let b=this.groundL=new Ts(0,9144980,Math.PI*Ki*ca.site.bounce);if(b.layers.enableAll(),l.add(_,_.target,b),l.traverse(w=>{for(let x of Array.isArray(w.material)?w.material:w.material?[w.material]:[])x.isMeshStandardMaterial&&!x.envMap&&(x.roughness<.45||x.metalness>.3)&&(x.envMap=l.environment,x.envMapIntensity=Ki*Math.min(x.envMapIntensity,1.8))}),l.add(f,f.target),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,this.interior=new Uc(Zn,a),this.interior.setEnvironment(d),this.cam=new tn(jn.fov,1,3,6e3),this.tcam=new tn(72,1,.05,120),this.xcam=new tn(72,1,1.2,6e3),this.cur={...jn},this.goal={...jn},this.vaz=0,this.inset={x:0,y:0},this.insetGoal={x:0,y:0},this.mode="site",this.view={type:"overview"},this.motion=!this.reduced,this.time=0,this.dirty=!0,this.last=performance.now(),this.acc=0,this.sel=null,this.hov=null,this.ray=new Oo,this.tour=null,this.cache={plan:{},thumb:{}},this.hiSel=this._makeBox(8020735,.5,1),this.hiHov=this._makeBox(13616895,.2,.7),this.post){for(let w of this.site.overlay.objects)w.traverse(x=>x.layers.set(1));for(let w of this.site.overlay.materials)Cc(w);this.cam.layers.set(0)}else this.cam.layers.enableAll(),this.site.water.live.visible=!1;this.sky.userData.sky=!0;let S=new URLSearchParams(location.search).get("gi");if(this.post&&S!=="off")try{this.gi=new Ic(r,{tier:S==="phone"||S==="desktop"?S:this.mobile?"phone":"desktop"});let w=new Set(Object.values(this.site.materials));l.traverse(x=>{for(let E of Array.isArray(x.material)?x.material:x.material?[x.material]:[])w.add(E)});for(let x of w)B0(x);this.gi.refresh(),this.gi.start(this)}catch{this.gi=null}this._bakeSurroundings(),this._buildMarkers(),this._bind(),this.resize(),this._tick=this._tick.bind(this),requestAnimationFrame(this._tick)}_makeBox(e,t,n){let s=new xn(1,1,1),r=new ft(s,new gn({color:e,transparent:!0,opacity:t,depthWrite:!1,fog:!1})),o=new uo(new vo(s),new yr({color:e,transparent:!0,opacity:n,depthTest:!1,fog:!1}));return r.add(o),r.renderOrder=6,o.renderOrder=7,r.visible=!1,this.post&&(Cc(r.material),Cc(o.material,!1),r.layers.set(1),o.layers.set(1)),r}_placeBox(e,t){if(!t){e.visible=!1,e.parent&&e.parent.remove(e);return}let n=pi(t.floor),s=-(zr+1.75),r=zr+1.75,o=-(Fc+.15),a=Fc+.15;if(t.slot){let l=yc(t.slot);s=t.slot.sx>0?0:-(zr+1.75),r=t.slot.sx>0?zr+1.75:0,o=l[1]-(t.slot.sz<0?.15:0),a=l[3]+(t.slot.sz>0?.15:0)}e.position.set((s+r)/2,n+Yn/2-.2,(o+a)/2),e.scale.set(r-s,Yn-.04,a-o),this.site.towerGroups[t.tower.id].add(e),e.visible=!0}setSelection(e){this.sel=e,this._placeBox(this.hiSel,e),this.redraw=!0}setHover(e){((n,s)=>!n&&!s||n&&s&&n.tower===s.tower&&n.floor===s.floor&&n.slot===s.slot)(e,this.hov)||(this.hov=e,this._placeBox(this.hiHov,e),this.redraw=!0)}_buildMarkers(){this.markers=pn.map(e=>{let t=document.createElement("button");return t.className="marker",t.type="button",t.innerHTML=`<span class="marker-id">${e.id}</span><span class="marker-name">${e.name}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`,t.setAttribute("aria-label",`${e.name}, tower ${e.id}, ${e.floors} floors`),t.addEventListener("click",()=>this.on.marker&&this.on.marker(e)),this.markerHost.appendChild(t),{el:t,t:e,p:new O(e.x,e.height+7,e.z)}})}_layoutMarkers(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=new O,s=this.cam.position,r=this.mode==="site",o=this.view.type!=="overview",a=o?30:0,l=o?30:34,c=[],h=this.markers.slice().sort((u,d)=>Math.hypot(u.t.x-s.x,u.t.z-s.z)-Math.hypot(d.t.x-s.x,d.t.z-s.z));for(let u of h){n.copy(u.p).project(this.cam);let d=r&&n.z<1&&this.site.towerGroups[u.t.id].visible;if(u.el.style.display=d?"":"none",!d)continue;let f=(n.x*.5+.5)*e,p=(-n.y*.5+.5)*t;u.el.classList.toggle("is-current",o&&this.view.tower===u.t),u.el.classList.toggle("is-compact",o);let v=a||u.w||(u.w=u.el.offsetWidth||120),m=0;for(let g=0;g<7;g++){let _=c.find(y=>Math.abs(y.x-f)<(y.w+v)/2+4&&p-m>y.y-y.h-4&&p-m-l<y.y+4);if(!_)break;m=p-(_.y-_.h-5)}c.push({x:f,y:p-m,w:v,h:l}),u.el.style.setProperty("--lift",`${m.toFixed(1)}px`),u.el.classList.toggle("is-lifted",m>1),u.el.style.transform=`translate(${f.toFixed(1)}px, ${(p-m).toFixed(1)}px) translate(-50%, -100%)`}}setView(e,t=!1){this.view=e;let n=this.goal;if(e.type==="overview")Object.assign(n,{el:jn.el,dist:jn.dist*this._fit(),tx:jn.tx,ty:jn.ty,tz:jn.tz,fov:jn.fov,lift:jn.lift*Ht(this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight),.4,1)}),n.az=this.cur.az+kr(jn.az-this.cur.az);else{let s=e.tower,r=pi(e.floor||Math.ceil(s.floors/2)),o=0,a=0,l=140,c;if(e.slot){let v=yc(e.slot);o=(v[0]+v[2])/2*.6,a=(v[1]+v[3])/2*.6,l=108,c=hs({x:0,z:0,rot:s.rot},e.slot.sx*.72,e.slot.sz*.7)}else{let v=hs({x:0,z:0,rot:s.rot},.74,.67),m=hs({x:0,z:0,rot:s.rot},.74,-.67),g=_=>Math.hypot(s.x+_[0]*120,s.z+8+_[1]*120);c=g(v)>g(m)?v:m}let[h,u]=hs(s,o,a),d=Math.atan2(c[0],c[1]),f=this._prevTower===s&&Math.cos(d-this.cur.az)>.45,p=e.slot?r*.8+s.height*.1:r*.5+s.height*.25;Object.assign(n,{tx:h,ty:p,tz:u,dist:l*Math.max(1,this._fit()*.82),el:e.slot?.4:.42,fov:G0.fov,lift:G0.lift}),n.az=f?this.goal.az:this.cur.az+kr(d-this.cur.az),this._prevTower=s}e.type==="overview"&&(this._prevTower=null),this.vaz=0,t&&Object.assign(this.cur,this.goal),this.dirty=!0}_fit(){let e=this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight);return Math.max(1,1.02/e)}setInset(e,t){this.insetGoal={x:e,y:t},this.dirty=!0}zoomBy(e){if(this.mode==="tour"){this.tour.fovGoal=Ht(this.tour.fovGoal*e,34,88);return}let t=this.view.type==="overview"?[80,380*this._fit()]:[40,230];this.goal.dist=Ht(this.goal.dist*e,t[0],t[1]),this.dirty=!0}reset(){if(this.mode==="tour"){let e=this.interior.look(this.tour.room);this.tour.yawGoal=this.tour.yaw+kr(Math.atan2(e.x,-e.z)-this.tour.yaw),this.tour.pitchGoal=this.interior.tilt(this.tour.room),this.tour.fovGoal=72;return}this.setView(this.view)}_msaa(){let e=this.renderer.getContext(),t=e.getParameter(e.MAX_SAMPLES)||4;if(this.mobile)return Math.min(4,t);let n=Math.min(window.devicePixelRatio||1,2),s=Math.min((this.canvas.clientWidth||innerWidth)*(this.canvas.clientHeight||innerHeight)*n*n,84e5);return Math.min(Math.sqrt(95e5/s)<1.45?8:4,t)}setMotion(e){this.motion=e,this.dirty=!0}setTime(e){this.minutes=jo.clamp(+e||0,300,1320),this._env()}setWeather(e){this.weather=Du[e]?e:"sunny",this._env()}_env(){let e=Du[this.weather],t=this.site.scene,n=ca.site,s=this.look.site,r=(this.minutes-b2)/60*15*Math.PI/180,o=Math.sin(Oc)*Math.sin(ha)+Math.cos(Oc)*Math.cos(ha)*Math.cos(r);Zn.set(-Math.cos(ha)*Math.sin(r),o,-(Math.cos(Oc)*Math.sin(ha)-Math.sin(Oc)*Math.cos(ha)*Math.cos(r))).normalize();let a=Br(-.09,.1,o),l=(1-Br(.06,.38,o))*(1-e.cover),c=Br(-.02,.22,o),h=1-Br(-.02,.16,o);this.lightDir.copy(Zn),this.lightDir.y=Math.max(this.lightDir.y,.075),this.lightDir.normalize(),this.sunU.set(0,1,0).cross(this.lightDir).normalize(),this.sunV.copy(this.lightDir).cross(this.sunU).normalize(),this._sunIdx=-1;let u=Br(.02,.4,o);this.sun.color.setRGB(1,.5+.38*u,.2+.52*u).lerp(M2,e.cover*.85),this.sun.intensity=9.5*c*e.sun,this.fill.intensity=.16*c*e.sun;let d=this.site.materials.leafCard.userData.uniforms;d.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),d.uSunDirW.value.copy(this.lightDir);let f=.05+.95*a;Un.amb.setRGB(e.amb[0]*f,e.amb[1]*f,e.amb[2]*f).lerp(V0.setRGB(.5*f,.42*f,.5*f),l*.35),Un.sun.setRGB(e.air[0],e.air[1],e.air[2]).lerp(V0.setRGB(.8,.36,.14),l*.8).multiplyScalar(f),sa.copy(Un.sun).multiplyScalar(ia(0)).add(Un.amb),t.fog&&t.fog.color.copy(sa);for(let p of[this.sky,this.envSky]){let v=p.material.uniforms;v.sun.value.copy(Zn),v.wx.value.set(e.cover,e.dark),v.tod.value.set(a,l)}Lc.uDusk.value=Math.max(h,e.dark*.35),s.exposure=n.exposure*e.exposure*(1+1.5*(1-Br(0,.32,o))),s.saturation=n.saturation*e.sat,s.vibrance=n.vibrance*e.sat,s.fog=n.fog*e.fog,s.shaft=n.shaft*e.shaft*(1+1.2*l),s.rain=e.rain,s.glow=n.glow*(1+.8*h),s.bounce=n.bounce*f*(.3+.7*c*(e.cover?.35:1)),this._bounce0=s.bounce,this._giLook(),this._dry||(this._dry=_2.map(([p,v,m])=>{let g=this.site.materials[p];return g?{m:g,c:g.color.clone(),r:g.roughness,dk:v,sm:m}:null}).filter(Boolean));for(let p of this._dry)p.m.color.copy(p.c).multiplyScalar(1-p.dk*e.wet),p.m.roughness=p.r*(1-p.sm*e.wet);this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0,clearTimeout(this._envT),this._envT=setTimeout(()=>this._envBake(),260)}_giLook(){let e=!!this.gi&&this.gi.ready&&!this.gi.failed,t=ca.site,n=this.look.site;n.bounce=(this._bounce0??t.bounce)*(e?.5:1),n.ao2=t.ao2*(e?.5:1),n.ao2Still=t.ao2Still*(e?.5:1)}_envBake(){if(!this.renderer||!this.envScene)return;let e=this.site.scene,t=e.environment,n=new cs(this.renderer),s=n.fromScene(this.envScene,0,1,5e3).texture;n.dispose(),e.environment=s,e.traverse(r=>{for(let o of Array.isArray(r.material)?r.material:r.material?[r.material]:[])o.envMap===t&&(o.envMap=s)}),t&&t.dispose&&t.dispose(),this._bakeSurroundings(),this.gi&&this.gi.refresh(),this._sunIdx=-1,this.renderer.shadowMap.needsUpdate=!0,this.dirty=!0}pick(e,t){if(this.mode!=="site")return null;let n=this.canvas.getBoundingClientRect(),s=new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.ray.setFromCamera(s,this.cam);let r=this.ray.ray.origin,o=this.ray.ray.direction,a=null;for(let p of pn){if(!this.site.towerGroups[p.id].visible)continue;let v=this._rayTower(p,r,o,0);v!==null&&(!a||v<a.k)&&(a={k:v,t:p})}if(!a)return null;let l=a.k+.08,c=a.t,[h,u]=i0(c,r.x+o.x*l,r.z+o.z*l),d=r.y+o.y*l,f=Ht(Math.floor((d-In)/Yn)+1,1,c.floors);return{tower:c,floor:f,slot:s0(h,u)}}_focus(){let e=this.cam,t=this.cur,n=e.position.distanceTo(zc.set(t.tx,t.ty+t.lift*t.dist,t.tz)),s=e.position;for(let[r,o]of[[0,0],[-.22,0],[.22,0],[0,.22],[0,-.22]]){let a=Iu.set(r,o,.5).unproject(e).sub(s).normalize();for(let l of pn){if(!this.site.towerGroups[l.id].visible)continue;let c=this._rayTower(l,s,a,0);c!==null&&c>4&&c<n&&(n=c)}}return n}_rayTower(e,t,n,s){let r=Math.cos(e.rot),o=Math.sin(e.rot),a=(t.x-e.x)*r-(t.z-e.z)*o,l=(t.x-e.x)*o+(t.z-e.z)*r,c=n.x*r-n.z*o,h=n.x*o+n.z*r,u=-1/0,d=1/0,f=(p,v,m,g)=>{if(Math.abs(v)<1e-9)return p>=m&&p<=g;let _=(m-p)/v,y=(g-p)/v;return _>y&&([_,y]=[y,_]),u=Math.max(u,_),d=Math.min(d,y),u<=d};return!f(a,c,-zr-s,zr+s)||!f(t.y,n.y,0,e.height+s)||!f(l,h,-Fc-s,Fc+s)||d<0?null:Math.max(0,u)}_ghost(){this._ghostSet();let e="";for(let t of pn)e+=this.site.towerGroups[t.id].visible?"1":"0";e!==this._ghostKey&&(this._ghostKey=e,this.renderer.shadowMap.needsUpdate=!0)}_ghostSet(){let e=this.site.towerGroups;if(this.mode==="tour"){for(let o of pn)e[o.id].visible=o!==this.tour.unit.tower;return}if(this.view.type==="overview"){for(let o of pn)e[o.id].visible=!0;return}let t=this.cam.position,s=new O(this.cur.tx,this.cur.ty,this.cur.tz).clone().sub(t),r=s.length();s.normalize();for(let o of pn){if(o===this.view.tower){e[o.id].visible=!0;continue}let a=this._rayTower(o,t,s,3);e[o.id].visible=!(a!==null&&a<r-8)}}_bind(){let e=this.canvas,t=new Map,n=null,s=null;e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("pointerdown",o=>{if(e.setPointerCapture(o.pointerId),t.set(o.pointerId,{x:o.clientX,y:o.clientY}),t.size===1)n={x:o.clientX,y:o.clientY,moved:0,pan:o.button===2||o.shiftKey,t:o.timeStamp};else if(t.size===2){let[a,l]=[...t.values()];s={d:Math.hypot(a.x-l.x,a.y-l.y),mx:(a.x+l.x)/2,my:(a.y+l.y)/2},n&&(n.moved=99)}this.vaz=0,this.setHover(null)}),e.addEventListener("pointermove",o=>{if(!t.has(o.pointerId)){o.pointerType==="mouse"&&(this._hoverAt={x:o.clientX,y:o.clientY});return}let a=t.get(o.pointerId),l=o.clientX-a.x,c=o.clientY-a.y;if(t.set(o.pointerId,{x:o.clientX,y:o.clientY}),t.size===2&&s){let[u,d]=[...t.values()],f=Math.hypot(u.x-d.x,u.y-d.y),p=(u.x+d.x)/2,v=(u.y+d.y)/2;this.zoomBy(s.d/Math.max(1,f)),this.mode==="site"&&this._pan(p-s.mx,v-s.my),s={d:f,mx:p,my:v};return}if(!n)return;if(n.moved+=Math.abs(l)+Math.abs(c),this.mode==="tour"){let u=.0042*(this.tour.fov/72);this.tour.yawGoal-=l*u,this.tour.pitchGoal=Ht(this.tour.pitchGoal+c*u,-1.35,1.35),n.moved>6&&this.on.interact&&this.on.interact();return}if(n.pan){this._pan(l,c);return}let h=-l*.0052;this.goal.az+=h,this.vaz=h/.016,this.goal.el=Ht(this.goal.el+c*.0032,-.5,1.2),n.moved>6&&this.on.interact&&this.on.interact(),this.dirty=!0});let r=o=>{t.has(o.pointerId)&&(t.delete(o.pointerId),t.size<2&&(s=null),t.size===0&&n&&(n.moved<7&&o.timeStamp-n.t<600?(this.vaz=0,this.mode==="site"&&this.on.pick&&this.on.pick(this.pick(o.clientX,o.clientY))):Math.abs(this.vaz)<.25&&(this.vaz=0),n=null))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{this._hoverAt=null,this.setHover(null),this.on.hover&&this.on.hover(null)}),e.addEventListener("wheel",o=>{if(o.preventDefault(),Math.abs(o.deltaX)>Math.abs(o.deltaY)&&this.mode==="site"){this.goal.az+=o.deltaX*.0022,this.dirty=!0;return}this.zoomBy(Math.exp(o.deltaY*(o.ctrlKey?.01:.0014))),this.on.interact&&this.on.interact()},{passive:!1})}_pan(e,t){let n=this.cur.dist*.0011,s=this.cur.az;this.goal.tx=Ht(this.goal.tx-(Math.cos(s)*e-Math.sin(s)*t*1.6)*n,-70,70),this.goal.tz=Ht(this.goal.tz-(-Math.sin(s)*e-Math.cos(s)*t*1.6)*n,-110,90),this.dirty=!0}faceNorth(){if(this.mode==="tour"){this.tour.yawGoal=this.tour.yaw+kr(-this.tour.yaw);return}this.goal.az=this.cur.az+kr(-this.cur.az),this.vaz=0,this.dirty=!0}rotateBy(e){this.mode==="tour"?this.tour.yawGoal+=e:(this.goal.az+=e,this.dirty=!0)}enterTour(e,t){if(!this.tour||this.tour.unit!==e){this.interior.place(e);let s=this.interior.look(t),r=Math.atan2(s.x,-s.z),o=this.interior.tilt(t);this.tour={unit:e,room:t,pos:this.interior.eye(t),yaw:r,yawGoal:r,pitch:o,pitchGoal:o,fov:72,fovGoal:72,path:null},this.mode="tour",this.setHover(null)}else this.tour.room!==t&&this._walk(t);this._buildChips(),this.dirty=!0}exitTour(){this.mode==="tour"&&(this.mode="site",this.tour=null,this.chipHost.innerHTML="",this.chips=[],this.dirty=!0)}_walk(e){let t=this.tour,n=this.interior.current.links,s={[t.room]:null},r=[t.room];for(;r.length;){let u=r.shift();if(u===e)break;for(let d of n){let f=d.a===u?d.b:d.b===u?d.a:null;f&&!(f in s)&&(s[f]=u,r.push(f))}}let o=[];for(let u=e;u;u=s[u])o.unshift(u);let a=[t.pos.clone()];if(o[0]===t.room)for(let u=0;u<o.length-1;u++){let d=this.interior.doorBetween(o[u],o[u+1]);d&&a.push(d)}a.push(this.interior.eye(e));let l=0,c=[0];for(let u=1;u<a.length;u++)l+=a[u].distanceTo(a[u-1]),c.push(l);t.path={pts:a,cum:c,len:l,t:0,dur:Ht(l/3.4,.7,2.6)},t.room=e;let h=this.interior.look(e);t.yawGoal=t.yaw+kr(Math.atan2(h.x,-h.z)-t.yaw),t.pitchGoal=this.interior.tilt(e)}_buildChips(){this.chipHost.innerHTML="",this.chips=this.interior.waypoints(this.tour.room).map(e=>{let t=document.createElement("button");return t.type="button",t.className="chip-way",t.innerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span>${e.name}</span>`,t.setAttribute("aria-label",`Move to ${e.name}`),t.addEventListener("click",()=>this.on.waypoint&&this.on.waypoint(e.to)),this.chipHost.appendChild(t),{el:t,w:e}})}_layoutChips(){if(!this.chips)return;let e=this.canvas.clientWidth,t=this.canvas.clientHeight,n=new O,s=!!this.tour.path;for(let r of this.chips){n.copy(r.w.pos).project(this.tcam);let o=!s&&n.z<1&&Math.abs(n.x)<.94&&Math.abs(n.y)<.8;r.el.style.opacity=o?1:0,r.el.style.pointerEvents=o?"":"none",r.el.style.transform=`translate(${((n.x*.5+.5)*e).toFixed(1)}px, ${((-n.y*.5+.5)*t).toFixed(1)}px) translate(-50%, -50%)`}}_snapshot(e,t,n){let s=this.renderer,r=s.getSize(new me),o=s.getPixelRatio();s.setPixelRatio(1),s.setSize(e,t,!1),n();let a=this.canvas.toDataURL("image/webp",.9);return a.startsWith("data:image/webp")||(a=this.canvas.toDataURL("image/jpeg",.9)),s.setPixelRatio(o),s.setSize(r.x,r.y,!1),s.setRenderTarget(null),this.tour&&this.interior.place(this.tour.unit),this._render(),a}planImage(e){if(this.cache.plan[e.key])return this.cache.plan[e.key];let[t,n,s,r]=Vs(e),o=s-t,a=r-n,l=Math.min(118,1900/o),c=new ti(-o/2,o/2,a/2,-a/2,.1,60);c.position.set((t+s)/2,25,(n+r)/2),c.up.set(0,0,-1),c.lookAt((t+s)/2,0,(n+r)/2);let h=this._snapshot(Math.round(o*l),Math.round(a*l),()=>{this.interior.placeNeutral(e,"plan"),this.interior.scene.background=new Oe(16052974),this.interior.sun.intensity=2.1,this.renderer.render(this.interior.scene,c),this.interior.scene.background=null,this.interior.sun.intensity=3.6});return this.cache.plan[e.key]=h}roomThumbs(e){if(this.cache.thumb[e.key])return this.cache.thumb[e.key];let t={},n=new tn(78,168/120,.05,80);for(let s of e.tour)t[s]=this._snapshot(336,240,()=>{this.interior.placeNeutral(e,"tour"),this.interior.scene.background=new Oe(12046566);let r=this.interior.eye(s),o=this.interior.look(s);if(s==="balcony"){let a=e.balcony.rect;r.set(a[2]-.3,1.5,(a[1]+a[3])/2-.15),o.set(-1,0,.1).normalize()}n.position.copy(r),n.lookAt(r.clone().add(o).add(new O(0,-.12,0))),this.renderer.render(this.interior.scene,n),this.interior.scene.background=null});return this.cache.thumb[e.key]=t}resize(){let e=this.canvas.clientWidth||1,t=this.canvas.clientHeight||1,n=Math.min(window.devicePixelRatio||1,2,Math.sqrt((this.mobile?2e6:84e5)/(e*t)));this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1);let s=this.renderer.getDrawingBufferSize(new me);if(this.post){let r=this.scaleDown||1,o=(this.mobile?24e5:95e5)*r;this.post.setSize(s.x,s.y,Ht(Math.sqrt(o/(s.x*s.y)),1,2))}for(let r of[this.cam,this.tcam,this.xcam])r.aspect=e/t,r.updateProjectionMatrix();this.view.type==="overview"&&(this.goal.dist=Ht(this.goal.dist,80,380*this._fit())),this.view.type==="overview"&&Math.abs(this.goal.dist-jn.dist*(this._lastFit||1))<1&&(this.goal.dist=jn.dist*this._fit()),this._lastFit=this._fit(),this.dirty=!0}_updateRig(e){let t=this.cur,n=this.goal,s=1-Math.exp(-e*7);Math.abs(this.vaz)>.002&&!this._dragging?(n.az+=this.vaz*e,this.vaz*=Math.exp(-e*3.2)):this.vaz=0;let r=0;for(let c of["az","el","dist","tx","ty","tz","fov","lift"]){let h=(n[c]-t[c])*s;t[c]+=h,r+=Math.abs(h)*(c==="az"||c==="el"||c==="lift"?200:1)}for(let c of["x","y"]){let h=(this.insetGoal[c]-this.inset[c])*s;this.inset[c]+=h,r+=Math.abs(h)}let o=Math.max(t.el,.07),a=Math.max(0,.07-t.el),l=Math.cos(o);return this.cam.position.set(t.tx+Math.sin(t.az)*l*t.dist,t.ty+Math.sin(o)*t.dist,t.tz+Math.cos(t.az)*l*t.dist),this.cam.lookAt(t.tx,t.ty+(t.lift+a*1.15)*t.dist,t.tz),Math.abs(this.cam.fov-t.fov)>.01&&(this.cam.fov=t.fov,this.cam.updateProjectionMatrix()),this._shift(this.cam,0,0,!0),r>.004||Math.abs(this.vaz)>.002}_updateTour(e){let t=this.tour,n=1-Math.exp(-e*9),s=Math.abs(t.yawGoal-t.yaw)+Math.abs(t.pitchGoal-t.pitch)+Math.abs(t.fovGoal-t.fov)*.01;if(t.yaw+=(t.yawGoal-t.yaw)*n,t.pitch+=(t.pitchGoal-t.pitch)*n,t.fov+=(t.fovGoal-t.fov)*n,t.path){let a=t.path;a.t=Math.min(1,a.t+(this.realDt||e)/a.dur);let l=r0(a.t)*a.len,c=1;for(;c<a.cum.length-1&&a.cum[c]<l;)c++;let h=(l-a.cum[c-1])/(a.cum[c]-a.cum[c-1]||1);t.pos.lerpVectors(a.pts[c-1],a.pts[c],h),a.t>=1&&(t.path=null),s+=1}let r=Math.cos(t.pitch),o=new O(Math.sin(t.yaw)*r,Math.sin(t.pitch),-Math.cos(t.yaw)*r);for(let a of[this.tcam,this.xcam])a.position.copy(t.pos),a.lookAt(t.pos.clone().add(o)),Math.abs(a.fov-t.fov)>.01&&(a.fov=t.fov,a.updateProjectionMatrix());return s>4e-4}_sun(e){let t=this.site.scene,n=!Lu&&this.post&&e>0&&!this.mobile;if(t.environmentIntensity=n?Ki*(1-Cu):Ki,this.groundL.intensity=Math.PI*Ki*((n?Cu:0)+this.look.site.bounce),this.skyL.intensity=n?2*Math.PI*(1-Pu)*Ki*Cu:0,e===this._sunIdx)return;let s=this._sunIdx===void 0||this._sunIdx<0;if(this._sunIdx=e,Lu&&e>0&&!s)return;let r=e===0||Lu?0:Math.sqrt((e+.5)/this.still)*m2,o=e*2.39996,a=this.lightDir.clone().addScaledVector(this.sunU,Math.cos(o)*r).addScaledVector(this.sunV,Math.sin(o)*r).normalize();if(this.sun.position.copy(a).multiplyScalar(430).add(this.sun.target.position),n){let l=Pu+(1-Pu)*ps(e,5),c=6.2832*ps(e,7),h=Math.sqrt(1-l*l);a.set(Math.cos(c)*h,l,Math.sin(c)*h),y2(a,this.skyL.color),this.skyL.position.copy(a).multiplyScalar(430).add(this.skyL.target.position)}this.renderer.shadowMap.needsUpdate=!0}_mirror(e){let t=this.site.water,n=this.cam;if(!t||!t.mesh)return;if(n.updateMatrixWorld(),this._wet=0,!e||!this.post||this.mobile||n.position.y<=t.y+.1){t.uniforms.uReflOn.value=0;return}let s=this.wetMirror===!1?0:Du[this.weather].wet||0,r=s>0?0:t.y,o=this.mcam||(this.mcam=new tn),a=n.position,l=zc.set(0,0,-1).transformDirection(n.matrixWorld),c=Iu.set(0,1,0).transformDirection(n.matrixWorld);o.position.set(a.x,2*r-a.y,a.z),o.up.set(c.x,-c.y,c.z),o.lookAt(a.x+l.x,2*r-(a.y+l.y),a.z+l.z),o.updateMatrixWorld(),o.projectionMatrix.copy(n.projectionMatrix),t.uniforms.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let h=S2.set(zc.set(0,1,0),-r).applyMatrix4(o.matrixWorldInverse),u=w2.set(h.normal.x,h.normal.y,h.normal.z,h.constant),d=E2,f=o.projectionMatrix.elements;d.set((Math.sign(u.x)+f[8])/f[0],(Math.sign(u.y)+f[9])/f[5],-1,(1+f[10])/f[14]),u.multiplyScalar(2/u.dot(d)),f[2]=u.x,f[6]=u.y,f[10]=u.z+1-.003,f[14]=u.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.layers.set(0),t.mesh.visible=!1,fs.uWet.value=0,fs.tWet.value=null,this.post.reflect(()=>this.renderer.render(this.site.scene,o)),t.mesh.visible=!0,t.uniforms.tRefl.value=this.post.mirror.texture,t.uniforms.uReflOn.value=1,fs.tWet.value=this.post.mirror.texture,fs.uWetM.value.copy(t.uniforms.uReflM.value),this._wet=s}_shift(e,t,n,s){let r=this.canvas.clientWidth,o=this.canvas.clientHeight,a=s?-this.inset.x/2:0,l=s?this.inset.y/2:0;Math.abs(a)>.5||Math.abs(l)>.5||t||n?e.setViewOffset(r,o,a+t,l+n,r,o):e.view&&e.clearViewOffset()}_render(){let e=this.renderer,t=this.post,n=this.mode==="tour",s=this.site.scene.fog,r=n?this.look.tour:this.look.site;this._ghost(),this.hiSel.visible=!n&&!!this.sel,this.hiHov.visible=!n&&!!this.hov,s.near=n?60:t?1e7:this.cur.dist*.72;let o=n?()=>{e.render(this.site.scene,this.xcam),e.autoClear=!1,e.clearDepth(),e.render(this.interior.scene,this.tcam),e.autoClear=!0}:()=>e.render(this.site.scene,this.cam);if(!t)e.toneMapping=r.neutral?Ds:Ho,e.toneMappingExposure=r.exposure,o(),e.toneMapping=Ds,e.toneMappingExposure=1.04;else{if(this.refine<this.still){let a=this.refine,l=this.canvas.clientWidth/t.w,c=!n&&r.taa!==0&&this.taa!==!1,h=1+(this._taaK=((this._taaK||0)+1)%8),u=a?(ps(a,2)-.5)*l:c?(ps(h,2)-.5)*l:0,d=a?(ps(a,3)-.5)*l:c?(ps(h,3)-.5)*l:0,f=null;this._sun(a),a===0&&!n&&(this._shift(this.cam,0,0,!0),c&&(this.cam.updateMatrixWorld(),f={vp:(this._vp||(this._vp=new Ve)).multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse)})),a===0&&(this.site.water.setTime(this.time),this._mirror(!n));let p=!1;if(!n&&r.dof&&!this.mobile&&a>0&&a<this.still-1){let m=this.cam,g=this.cur,_=this._focus(),y=6.2832*ps(a,11),b=Math.sqrt(ps(a,13))*r.dof*_,S=Math.cos(y)*b,w=Math.sin(y)*b,x=this.canvas.clientHeight/(2*Math.tan(m.fov*Math.PI/360))/_;u-=S*x,d+=w*x,this._camHome=(this._camHome||new O).copy(m.position),m.position.addScaledVector(zc.setFromMatrixColumn(m.matrixWorld,0),S).addScaledVector(Iu.setFromMatrixColumn(m.matrixWorld,1),w),m.updateMatrixWorld(),p=!0}n?(this._shift(this.tcam,u,d),this._shift(this.xcam,u,d)):this._shift(this.cam,u,d,!0);let v=n?null:{shadow:this.sun.shadow,sunDir:Zn,start:this.cur.dist*(r.fogStart??.55),steps:this.mobile?8:a?14:24};fs.uWet.value=n?0:this._wet||0,t.sample(o,n?this.tcam:this.cam,r,a,v,f),fs.uWet.value=0,p&&(this.cam.position.copy(this._camHome),this.cam.updateMatrixWorld()),n?(this._shift(this.tcam,0,0),this._shift(this.xcam,0,0)):this._shift(this.cam,0,0,!0),this.refine++}if(n)t.overlay(null);else{let a=this.site.scene.environmentIntensity,l=this.skyL.intensity,c=this.groundL.intensity;this.site.scene.environmentIntensity=Ki,this.skyL.intensity=0,this.groundL.intensity=Math.PI*Ki*r.bounce,this.cam.layers.set(1),t.overlay(()=>e.render(this.site.scene,this.cam)),this.cam.layers.set(0),this.site.scene.environmentIntensity=a,this.skyL.intensity=l,this.groundL.intensity=c}t.present(r)}n?(this._layoutChips(),this.on.camera&&this.on.camera(-this.tour.yaw)):this.on.camera&&this.on.camera(this.cur.az),this._layoutMarkers()}_bakeSurroundings(){let e=this.renderer,t=this.site.scene,n=t.environment,s=this.surround,r=this.sky.material.uniforms.soft;s&&t.traverse(l=>{for(let c of Array.isArray(l.material)?l.material:l.material?[l.material]:[])c.envMap===s&&(c.envMap=n)});let o=new cs(e),a=null;r.value=1,e.shadowMap.needsUpdate=!0;try{a=o.fromScene(t,0,2,5e3,{size:this.mobile?256:512,position:new O(0,66,-8)}).texture}catch{a=null}r.value=0,o.dispose(),e.shadowMap.needsUpdate=!0,s&&s.dispose(),this.surround=a,a&&t.traverse(l=>{for(let c of Array.isArray(l.material)?l.material:l.material?[l.material]:[])c.envMap===n&&(c.envMap=a,s||(c.needsUpdate=!0))})}_tick(e){requestAnimationFrame(this._tick);let t=Math.min(.4,(e-this.last)/1e3),n=Math.min(.05,t);if(this.last=e,this.realDt=t,document.hidden)return;let s=this.mode==="tour"?this._updateTour(n):this._updateRig(n);if(this._hoverAt&&this.mode==="site"){let a=this._hoverAt;this._hoverAt=null,this.on.hover&&this.on.hover(this.pick(a.x,a.y))}let r=!1;this.motion&&(this.acc+=n,(!this.mobile||this.acc>=1/31)&&(this.time+=this.acc,this.acc=0,this.site.update(this.time),r=!0)),this.gi&&this.gi.step(this)&&(this._giLook(),this.dirty=!0),(s||this.dirty)&&(this.refine=0);let o=!!this.post&&this.refine<this.still;s||this.dirty||this.redraw||r||o?(this.dirty=!1,this.redraw=!1,this._render(),s&&this._ran&&!this.lockQuality&&this.post&&(this.ft=this.ft===void 0?t:this.ft*.9+t*.1,this.slow=this.ft>.11?(this.slow||0)+1:0,this.slow>24&&(this.slow=0,this.ft=void 0,this.step=(this.step||0)+1,this.step===1?(this.scaleDown=.5,this.resize()):this.step===2&&(this.scaleDown=.2,this.resize()))),this._ran=s):this._ran=!1}};var aw={wide:{n:12,az0:Math.PI/12,home:0,el:.42,dist:200,fov:50,aspect:1.7777777777777777,target:[0,15,-14],aim:[0,30,-14],w:2752,h:1536},tall:{n:8,az0:Math.PI/8,home:0,el:.46,dist:250,fov:72,aspect:.5625,target:[0,10,-14],aim:[0,16,-14],w:1536,h:2752}};function T2(i,e){if(e==="balcony")return"balcony";let t=i.rooms.find(n=>n.id===e);return t?e==="living"?`living-${i.key}`:e==="kitchen"?"kitchen":e==="bed1"?"bed1":t.kind==="bed"?"bed2":e==="ensuite"?"shower":t.kind==="bath"?"bath":null:null}var W0=i=>i.tour.filter(e=>T2(i,e));var X0="#2a2523",vt=i=>+i.toFixed(3),xt=(i,e,t,n,s="")=>`<rect x="${vt(Math.min(i,t))}" y="${vt(Math.min(e,n))}" width="${vt(Math.abs(t-i))}" height="${vt(Math.abs(n-e))}" ${s}/>`,q0={rug(i){let e={sand:"#e4d9c5",iris:"#d5cfea",stone:"#d9d3c9"}[i.c]||"#e4d9c5";return xt(-i.w/2,-i.d/2,i.w/2,i.d/2,`rx="0.04" fill="${e}" stroke="none"`)+xt(-i.w/2+.1,-i.d/2+.1,i.w/2-.1,i.d/2-.1,'fill="none" stroke-opacity="0.25"')},sofa(i,e=i.w){let t=e/2,n=.475,s=Math.max(1,Math.round((e-.36)/.78)),r=(e-.36)/s,o=xt(-t,-n,t,n,'rx="0.08"')+xt(-t,-n,t,-n+.22,'rx="0.06"')+xt(-t,-n+.22,-t+.18,n,'rx="0.05"')+xt(t-.18,-n+.22,t,n,'rx="0.05"');for(let a=1;a<s;a++)o+=`<line x1="${vt(-t+.18+a*r)}" y1="${vt(-n+.22)}" x2="${vt(-t+.18+a*r)}" y2="${n}"/>`;return o},armchair(){return q0.sofa({},.85)},coffee(i){return xt(-i.w/2,-i.d/2,i.w/2,i.d/2,'rx="0.06" fill="#e9dcc6"')},tv(i){return xt(-i.w/2,-.2,i.w/2,.2,'fill="#e9dcc6"')+'<line x1="-0.68" y1="-0.19" x2="0.68" y2="-0.19" stroke-width="0.07"/>'},lamp(){return'<circle r="0.19"/><circle r="0.05" fill="#2a2523"/>'},plant(){return'<circle r="0.24" fill="#cfdcc3"/><path d="M0-.2V.2M-.2 0H.2M-.14-.14l.28.28M.14-.14l-.28.28" stroke-opacity=".5"/>'},run(i){let e=i.w/2,t=.31,n=Math.min(1.25,i.w*.3),s=(-e+n+e)/2;return xt(-e,-t,e,t,'fill="#e6ded2"')+xt(-e,-t,-e+n,t,'fill="#cfc6b8"')+[[-.48,-.1],[-.18,-.1],[-.48,.14],[-.18,.14]].map(([r,o])=>`<circle cx="${vt(s+r)}" cy="${o}" r="0.085"/>`).join("")+xt(s+.5,-.2,s+1,.18,'rx="0.05"')+`<circle cx="${vt(s+.75)}" cy="-0.01" r="0.035" fill="#2a2523"/>`},island(i){let e=i.w/2,t=i.d/2,n=i.w>1.7?3:2,s=xt(-e-.03,-t-.03,e+.03,t+.03,'fill="#e6ded2"');for(let r=0;r<n;r++)s+=`<circle cx="${vt(-e+(r+.5)*i.w/n)}" cy="${vt(t+.22)}" r="0.17"/>`;return s},dining(i){let e=i.w/2,t=i.d/2,n=i.n/2,s="";for(let r=0;r<n;r++){let o=-t+(r+.5)*i.d/n;for(let a of[-1,1])s+=xt(a*(e+.16)-.21,o-.21,a*(e+.16)+.21,o+.21,'rx="0.07"')}return s+xt(-e,-t,e,t,'rx="0.05" fill="#e9dcc6"')},bed(i){let e=i.w,t=i.d||2.1,n=e/2,s=t/2,r=e>1.3?2:1,o=e/r,a=xt(-n-.05,-s,n+.05,s,'rx="0.04"')+xt(-n-.05,-s,n+.05,-s+.08,'fill="#cfc6b8"');a+=xt(-n,s-.72,n,s-.22,`fill="${e>1.7?"#cfc8e6":"#d3dccb"}" stroke="none"`),a+=`<line x1="${-n}" y1="${vt(-s+.78)}" x2="${n}" y2="${vt(-s+.78)}"/>`;for(let l=0;l<r;l++)a+=xt(-n+l*o+.08,-s+.14,-n+(l+1)*o-.08,-s+.58,'rx="0.08"');return a},bedside(){return xt(-.22,-.22,.22,.22,'fill="#e9dcc6"')+'<circle r="0.1"/>'},wardrobe(i){let e=i.w/2,t=(i.d||.6)/2,n=Math.max(2,Math.round(i.w/.55)),s=xt(-e,-t,e,t,'fill="#ece6dc"');for(let r=0;r<n;r++){let o=-e+r*i.w/n,a=o+i.w/n;s+=`<path d="M${vt(o)} ${-t}L${vt(a)} ${t}M${vt(a)} ${-t}L${vt(o)} ${t}" stroke-opacity=".35"/>`}return s},desk(i){return xt(-.2,.34,.2,.74,'rx="0.07"')+xt(-i.w/2,-.28,i.w/2,.28,'fill="#e9dcc6"')},tub(i){let e=i.w/2;return xt(-e,-.375,e,.375)+xt(-e+.07,-.3,e-.07,.3,'rx="0.22"')+`<circle cx="${vt(-e+.2)}" cy="0" r="0.035" fill="#2a2523"/>`},shower(i){let e=i.w/2,t=i.d/2;return xt(-e,-t,e,t)+`<path d="M${-e} ${-t}L${e} ${t}M${e} ${-t}L${-e} ${t}" stroke-opacity=".3"/><circle r="0.06"/><line x1="${-e}" y1="${t}" x2="${vt(e-.72)}" y2="${t}" stroke-width="0.05" stroke="#7fa3a8"/>`},vanity(i){let e=i.w/2,t=(i.d||.5)/2;return xt(-e,-t,e,t,'fill="#e9dcc6"')+'<ellipse rx="0.2" ry="0.15" cy="0.02"/>'},wc(){return xt(-.19,-.28,.19,-.14)+'<ellipse rx="0.18" ry="0.2" cy="0.06"/>'},console(i){return xt(-i.w/2,-.17,i.w/2,.17,'fill="#e9dcc6"')},utilrun(i){let e=i.w/2,t=(i.d||.6)/2;return xt(-e,-t,e,t,'fill="#ece6dc"')+`<line x1="0" y1="${-t}" x2="0" y2="${t}"/><circle cx="${vt(e/2)}" cy="0" r="0.2"/>`},outdoor(){return xt(-.83,-.2,-.43,.2,'rx="0.06"')+xt(.43,-.2,.83,.2,'rx="0.06"')+'<circle r="0.32" fill="#ddd8ce"/>'},planter(i){let e=i.w/2,t=i.d/2,n=Math.max(2,Math.round(i.d/.4)),s=xt(-e,-t,e,t,'fill="#d9d3c9"');for(let r=0;r<n;r++)s+=`<circle cx="0" cy="${vt(-t+(r+.5)*i.d/n)}" r="0.2" fill="#c3d3b5"/>`;return s}};function A2(i){let e="";for(let t of i.walls){let n=t.endA?0:t.ext?.3:.05,s=t.endB?0:t.ext?.3:.05,r=t.ext?t.out<0?[-.3,.06]:[-.06,.3]:[-.05,.05];e+=t.axis==="x"?xt(t.at+r[0],t.a-n,t.at+r[1],t.b+s):xt(t.a-n,t.at+r[0],t.b+s,t.at+r[1])}return e}function R2(i){let e="";for(let t of i.openings){if(t.kind==="open")continue;if(t.kind==="window"||t.kind==="slide"){let o=t.out<0?[-.3,.06]:[-.06,.3],a=(o[0]+o[1])/2,l='fill="#fbfaf7" stroke="#2a2523" stroke-width="0.03"';t.axis==="x"?e+=xt(t.at+o[0],t.a,t.at+o[1],t.b,l)+`<line x1="${vt(t.at+a)}" y1="${t.a}" x2="${vt(t.at+a)}" y2="${t.b}" stroke="#7fa3a8" stroke-width="0.05"/>`:e+=xt(t.a,t.at+o[0],t.b,t.at+o[1],l)+`<line x1="${t.a}" y1="${vt(t.at+a)}" x2="${t.b}" y2="${vt(t.at+a)}" stroke="#7fa3a8" stroke-width="0.05"/>`;continue}let n=.84,s=t.hinge==="a"?t.a+.03:t.b-.03,r=t.hinge==="a"?1:-1;if(t.axis==="z"){let o=t.into*r>0?0:1;e+=`<path d="M${vt(s)} ${t.at}L${vt(s)} ${vt(t.at+t.into*n)}A${n} ${n} 0 0 ${o} ${vt(s+r*n)} ${t.at}" fill="rgba(42,37,35,0.04)" stroke="#2a2523" stroke-width="0.025"/>`}else{let o=t.into*r>0?1:0;e+=`<path d="M${t.at} ${vt(s)}L${vt(t.at+t.into*n)} ${vt(s)}A${n} ${n} 0 0 ${o} ${t.at} ${vt(s+r*n)}" fill="rgba(42,37,35,0.04)" stroke="#2a2523" stroke-width="0.025"/>`}if(t.kind==="entrance"){let o=(t.a+t.b)/2,a=t.at+.52;e+=`<path d="M${vt(o)} ${vt(a-.2)}l0.17 0.3h-0.34z" fill="#2a2523"/>`}}return e}function Nu(i){let e=Nc(i),[t,n,s,r]=Vs(i),o=i.balcony.rect,a="";for(let c of i.rooms){let h=c.kind==="bath"?"url(#p-tile)":"url(#p-oak)";for(let u of c.rects)a+=xt(u[0],u[1],u[2],u[3],`fill="${h}"`)}let l="";for(let c of i.furn){let[h,u]=Au(c);!h||!u||(l+=`<g transform="translate(${c.x} ${c.z}) rotate(${-90*(c.r||0)})">${q0[c.t](c)}</g>`)}return`<svg class="plan-svg" viewBox="${t} ${n} ${vt(s-t)} ${vt(r-n)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${i.label} floor plan drawing">
<defs>
<pattern id="p-oak" width="0.36" height="1.2" patternUnits="userSpaceOnUse"><rect width="0.36" height="1.2" fill="#f1e8d8"/><path d="M0 0V1.2M.18 0V1.2M0 .5H.18M.18 1H.36" stroke="#d9c9ac" stroke-width="0.012"/></pattern>
<pattern id="p-tile" width="0.6" height="0.6" patternUnits="userSpaceOnUse"><rect width="0.6" height="0.6" fill="#e6eaea"/><path d="M0 0H.6M0 0V.6" stroke="#c5cfd0" stroke-width="0.015"/></pattern>
<pattern id="p-deck" width="0.3" height="0.3" patternUnits="userSpaceOnUse"><rect width="0.3" height="0.3" fill="#e3ded5"/><path d="M0 0H.3" stroke="#c9c2b6" stroke-width="0.015"/></pattern>
</defs>
<g>${a}${xt(o[0],o[1],o[2],o[3],'fill="url(#p-deck)"')}</g>
<g fill="#fbf9f5" stroke="${X0}" stroke-width="0.022" stroke-linejoin="round">${l}</g>
<path d="M${o[0]} ${o[3]-.3}V${o[1]}H${o[2]}V${o[3]-.3}" fill="none" stroke="#7fa3a8" stroke-width="0.06"/>
<g fill="${X0}">${A2(e)}</g>
${R2(e)}
</svg>`}function Y0(i){let[e,t,n,s]=Vs(i),r=i.balcony.rect,o="";for(let a of i.rooms)o+=`<g class="room" data-room="${a.id}">${a.rects.map(l=>xt(l[0],l[1],l[2],l[3])).join("")}</g>`;return o+=`<g class="room" data-room="balcony">${xt(r[0],r[1],r[2],r[3])}</g>`,`<svg class="plan-overlay" viewBox="${e} ${t} ${vt(n-e)} ${vt(s-t)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${o}</svg>`}function Z0(i){let[e,t,n,s]=Vs(i);return[...i.rooms,i.balcony].map((r,o)=>({n:o+1,id:r.id,name:r.name,area:r.area,left:(r.pin[0]-e)/(n-e)*100,top:(r.pin[1]-t)/(s-t)*100}))}function j0(i){let[e,t,n,s]=Vs(i);return(n-e)/(s-t)}var it=(i,e=document)=>e.querySelector(i),Gr=(i,e=document)=>[...e.querySelectorAll(i)],Kn=i=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,Ot={heart:Kn('<path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>'),close:Kn('<path d="M6 6l12 12M18 6 6 18"/>'),chev:Kn('<path d="m9 6 6 6-6 6"/>'),back:Kn('<path d="m15 6-6 6 6 6"/>'),up:Kn('<path d="m6 15 6-6 6 6"/>'),down:Kn('<path d="m6 9 6 6 6-6"/>'),link:Kn('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'),plan:Kn('<path d="M4 4h16v16H4zM4 11h7M11 4v10M11 17v3M15 11h5"/>'),door:Kn('<path d="M6 20V4h9l3 1.500V20M4 20h16M15 4v16M12 12h.1"/>'),search:Kn('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/>'),pause:Kn('<path d="M9 6v12M15 6v12"/>'),play:Kn('<path d="M8 5.500v13l10-6.500z"/>'),full:Kn('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')},Vu=!1,kc=i=>Vu?W0(i):i.tour,Q0=()=>it(Vu?"#photo":"#scene"),C2=()=>matchMedia("(max-width: 720px)").matches,$0={get(i,e){try{let t=localStorage.getItem(i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}},P2={"water-garden":"Limestone towers with glass balconies rising above a long canal garden planted with grasses and lavender.","garden-axis":"View down the garden with three towers on each side and one closing the far end.","from-above":"Aerial view of the seven towers, the canal, play area, pergola, lawns and the gatehouse on the street.","evening-walk":"Garden path at eye level beside the canal, with planting, benches and the play area beyond.",gatehouse:"The gatehouse with slatted timber gates and a stone forecourt in front of the towers.","stone-bronze":"Close view of pale limestone panels, dark bronze window frames and a glass balcony."},Pe={route:{name:"overview"},saved:new Set($0.get("sinter.saved",[]).filter(i=>Zi[i])),filters:{q:"",tower:"",beds:0,aspect:"",sort:"tower"},planMode:"furnished",planBack:null,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,hidden:!1,guide:!1,hintDone:{}},qs=it("#app"),ct=null,Ou={x:0,y:0},Wu=i=>Math.round(i.floors*.62);function ep(i){let e=(i||"").replace(/^#/,""),t;if(t=/^tower-([A-G])(?:-(\d{1,2}))?$/.exec(e)){let n=gu[t[1]];return{name:"tower",tower:n,floor:Ht(+t[2]||Wu(n),1,n.floors)}}if((t=/^(home|plan)-([A-G]-\d{4})$/.exec(e))&&Zi[t[2]])return{name:t[1],unit:Zi[t[2]]};if((t=/^tour-([A-G]-\d{4})(?:-([a-z0-9]+))?$/.exec(e))&&Zi[t[1]]){let n=Zi[t[1]];return{name:"tour",unit:n,room:kc(n.tpl).includes(t[2])?t[2]:"living"}}return e==="residences"||e==="saved"?{name:e}:(t=/^gallery(?:-([a-z-]+))?$/.exec(e))?{name:"gallery",photo:Math.max(0,Ei.findIndex(n=>n.id===t[1]))}:{name:"overview"}}function zu(i){switch(i.name){case"tower":return`tower-${i.tower.id}-${i.floor}`;case"home":case"plan":return`${i.name}-${i.unit.id}`;case"tour":return`tour-${i.unit.id}-${i.room}`;case"gallery":return`gallery-${Ei[i.photo].id}`;default:return i.name}}function tp(i,e){let t=`#${zu(i)}`;try{if(location.hash===t)return;e?history.replaceState(null,"",t):location.hash=t}catch{}}function jt(i,e=!1){Pe.route=i,Xu(),tp(i,e)}window.addEventListener("hashchange",()=>{let i=ep(location.hash);zu(i)!==zu(Pe.route)&&(Pe.route=i,Xu())});function Bu(){let i=Pe.route;if(Pe.guide){Pe.guide=!1,ua();return}if(Pe.hidden){Gu(!1);return}switch(i.name){case"plan":{let e=Pe.planBack;Pe.planBack=null,jt(e&&e.unit===i.unit?e:{name:"home",unit:i.unit});break}case"tour":jt({name:"home",unit:i.unit});break;case"home":jt({name:"tower",tower:i.unit.tower,floor:i.unit.floor});break;case"overview":break;default:jt({name:"overview"})}}function Xu(){let i=Pe.route;if(qs.dataset.view=i.name,qs.classList.toggle("is-photo",Vu),i.name!=="plan"&&(Pe.planBack=null),i.name==="tour"){let e=i.unit;ct.setSelection({tower:e.tower,floor:e.floor,slot:e.slot}),ct.enterTour(e,i.room)}else if(ct.exitTour(),i.name==="tower")ct.setSelection({tower:i.tower,floor:i.floor}),ct.setView({type:"tower",tower:i.tower,floor:i.floor});else if(i.name==="home"||i.name==="plan"){let e={tower:i.unit.tower,floor:i.unit.floor,slot:i.unit.slot};ct.setSelection(e),ct.setView({type:"unit",...e})}else i.name!=="gallery"&&(ct.setSelection(null),ct.setView({type:"overview"}));ct.setHover(null),it("#tip").hidden=!0,N2(),O2(),H2(),G2(),ua(),Gc(),qu()}function qu(){let i=Pe.route,e=it("#panel"),t=it("#list");if(Pe.hidden||i.name==="tour"||i.name==="gallery"){ct.setInset(0,0);return}if(C2()){let n=e.hidden?null:e;ct.setInset(0,n?Math.min(n.offsetHeight,qs.clientHeight*.6):0)}else ct.setInset(e.hidden?t.hidden?0:-(t.offsetWidth+28):e.offsetWidth+28,0)}function Gc(){let i=Pe.route;for(let s of Gr(".dock-b")){let r=s.dataset.dock===i.name||s.dataset.dock==="overview"&&["tower","home","plan"].includes(i.name);s.classList.toggle("is-on",r),r?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")}let e=Pe.saved.size,t=it("#saved-count");t.textContent=e,t.hidden=e===0,it("#btn-saved").classList.toggle("is-on",i.name==="saved"),it("#btn-saved").setAttribute("aria-label",`Saved residences, ${e}`);let n=it("#btn-motion");n.innerHTML=Pe.motion?Ot.pause:Ot.play,n.setAttribute("aria-label",Pe.motion?"Pause motion":"Play motion"),n.title=Pe.motion?"Pause motion":"Play motion",n.setAttribute("aria-pressed",String(!Pe.motion)),qs.classList.toggle("is-clean",Pe.hidden),np()}function np(){let i=Pe.route,e=it("#hint"),t=matchMedia("(pointer: coarse)").matches,n={overview:t?"Drag to turn. Pinch to zoom. Tap a tower to open it.":"Drag to turn the view. Scroll to zoom. Click a tower to open it.",tower:t?"Tap a floor, then tap a home on it.":"Click a floor to select it, then click a home on that floor.",tour:t?"Drag to look around. Tap a room label to go there.":"Drag to look around. Click a room label to go there."}[i.name],s=!!n&&!Pe.hintDone[i.name]&&!Pe.hidden;e.textContent=s?n:"",e.classList.toggle("is-on",s)}function ip(i,e=""){let t=Pe.saved.has(i.id);return`<button class="heart${t?" is-on":""} ${e}" data-act="save" data-save="${i.id}" data-key="s${i.id}" aria-pressed="${t}" aria-label="${t?"Remove":"Save"} ${i.id}" title="${t?"Remove from saved":"Save"}">${Ot.heart}</button>`}function ku(i,e){let t=e==="floor"?`${i.aspect} side \xB7 ${i.facing}`:`${i.tower.name} \xB7 Floor ${i.floor} \xB7 ${i.aspect} side`;return`<li class="row" data-row="${i.id}">
    <button class="row-main" data-act="home" data-unit="${i.id}" data-key="u${i.id}">
      <span class="row-id">${i.id}</span>
      <span class="row-meta"><b>${i.beds} bed \xB7 ${Xi(i.interior)}</b><small>${t}</small></span>
      ${Ot.chev}
    </button>
    ${ip(i)}
  </li>`}function L2(i,e){let t=na(i.id,e),n="";for(let s=i.floors;s>=1;s--)n+=`<button class="lift-b${s===e?" is-on":""}" data-act="floor" data-floor="${s}" data-key="f${s}" aria-pressed="${s===e}" aria-label="Floor ${s}">${s}</button>`;return`
  <header class="p-head">
    <div>
      <p class="eyebrow">Tower ${i.id} \xB7 ${i.floors} floors \xB7 ${i.floors*4} residences</p>
      <h2 class="p-title">${i.name}</h2>
    </div>
    <button class="icon-b" data-act="overview" aria-label="Close ${i.name} and return to the overview">${Ot.close}</button>
  </header>
  <nav class="tabs" aria-label="Towers">
    ${pn.map(s=>`<button class="tab${s===i?" is-on":""}" data-act="tower" data-tower="${s.id}" data-key="t${s.id}" aria-pressed="${s===i}" aria-label="${s.name}, tower ${s.id}" title="${s.name}">${s.id}</button>`).join("")}
  </nav>
  <div class="p-scroll">
    <section class="floors">
      <div class="sec-head">
        <h3>Floor <b>${e}</b></h3>
        <div class="stepper">
          <button class="icon-b" data-act="step" data-step="-1" data-key="step-1" aria-label="Floor below" ${e<=1?"disabled":""}>${Ot.down}</button>
          <button class="icon-b" data-act="step" data-step="1" data-key="step1" aria-label="Floor above" ${e>=i.floors?"disabled":""}>${Ot.up}</button>
        </div>
      </div>
      <div class="lift" role="group" aria-label="Floors, top floor first">${n}</div>
    </section>
    <section class="units">
      <div class="sec-head"><h3>Homes on this floor</h3><span class="muted">${t.length}</span></div>
      <ul class="rows">${t.map(s=>ku(s,"floor")).join("")}</ul>
    </section>
  </div>`}function D2(i){let e=ct.planImage(i.tpl);return e?`<img src="${e}" alt="" draggable="false">`:Nu(i.tpl)}function I2(i){let e=i.tower,t=i.tpl,n=t.rooms.filter(r=>r.kind==="bath").length,s=na(e.id,i.floor);return`
  <header class="p-head">
    <nav class="crumbs" aria-label="Breadcrumb">
      <button data-act="tower" data-tower="${e.id}" data-floor="${i.floor}" data-key="crumb">${Ot.back}<span>${e.name} \xB7 Floor ${i.floor}</span></button>
    </nav>
    <div class="p-tools">
      <button class="icon-b" data-act="copy" data-key="copy" aria-label="Copy a link to ${i.id}" title="Copy link">${Ot.link}</button>
      ${ip(i,"icon-b")}
      <button class="icon-b" data-act="tower" data-tower="${e.id}" data-floor="${i.floor}" aria-label="Close ${i.id}">${Ot.close}</button>
    </div>
  </header>
  <div class="p-scroll">
    <div class="p-titleblock">
      <p class="eyebrow">${t.beds} bedroom residence</p>
      <h2 class="p-title">${i.id}</h2>
      <p class="p-sub">${i.aspect} side, facing ${i.facing.toLowerCase()}. Floor ${i.floor} of ${e.floors} in ${e.name}.</p>
    </div>
    <button class="plan-thumb" data-act="plan" data-key="thumb" aria-label="Open the floor plan of ${i.id}">
      ${D2(i)}
      <span class="plan-thumb-cta">${Ot.plan}Floor plan</span>
    </button>
    <dl class="facts">
      <div><dt>Interior</dt><dd>${Xi(i.interior)}</dd></div>
      <div><dt>Balcony</dt><dd>${Xi(i.balcony)}</dd></div>
      <div><dt>Bedrooms</dt><dd>${t.beds}</dd></div>
      <div><dt>Bathrooms</dt><dd>${n}</dd></div>
    </dl>
    <div class="cta">
      <button class="btn btn-primary" data-act="tour" data-key="tour">${Ot.door}Explore interior</button>
      <button class="btn" data-act="plan" data-key="plan">${Ot.plan}Floor plan</button>
    </div>
    <div class="sibs">
      <span class="muted">Floor ${i.floor}</span>
      ${s.map(r=>`<button class="sib${r===i?" is-on":""}" data-act="home" data-unit="${r.id}" data-key="sib${r.id}" aria-pressed="${r===i}" aria-label="${r.id}, ${r.beds} bed">${r.id.slice(-2)}<small>${r.beds} bed</small></button>`).join("")}
    </div>
    <p class="fine">Illustrative layouts and dimensions.</p>
  </div>`}function N2(){let i=Pe.route,e=it("#panel");if(!(i.name==="tower"||i.name==="home"||i.name==="plan")){e.hidden=!0,e.innerHTML="";return}let n=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.key:null,s=it(".p-scroll",e),r=s?s.scrollTop:0,o=i.name==="tower"?"tower":"home";if(e.innerHTML=o==="tower"?L2(i.tower,i.floor):I2(i.unit),e.hidden=!1,e.dataset.kind===o&&it(".p-scroll",e)&&(it(".p-scroll",e).scrollTop=r),e.dataset.kind=o,n){let a=e.querySelector(`[data-key="${n}"]`);a&&a.focus({preventScroll:!0})}}function U2(){let i=Pe.filters,e=i.q.trim().toUpperCase().replace(/[\s-]+/g,""),t=zs.filter(n=>(!i.tower||n.tower.id===i.tower)&&(!i.beds||n.beds===i.beds)&&(!i.aspect||n.aspect===i.aspect)&&(!e||n.id.replace("-","").includes(e)||n.tower.name.toUpperCase().startsWith(e)));return i.sort==="high"&&t.sort((n,s)=>s.floor-n.floor||n.id.localeCompare(s.id)),i.sort==="large"&&t.sort((n,s)=>s.interior-n.interior||n.id.localeCompare(s.id)),i.sort==="small"&&t.sort((n,s)=>n.interior-s.interior||n.id.localeCompare(s.id)),t}var Ws=(i,e,t,n)=>`<button class="chip${n===e?" is-on":""}" data-act="filter" data-f="${i}" data-v="${e}" aria-pressed="${n===e}">${t}</button>`;function F2(i){return i==="saved"?`
    <header class="p-head">
      <div><p class="eyebrow">Your shortlist</p><h2 class="p-title">Saved</h2></div>
      <button class="icon-b" data-act="overview" aria-label="Close saved residences">${Ot.close}</button>
    </header>
    <div class="list-body"></div>`:`
  <header class="p-head">
    <div><p class="eyebrow">${pn.length} towers \xB7 ${zs.length} homes</p><h2 class="p-title">Residences</h2></div>
    <button class="icon-b" data-act="overview" aria-label="Close residences">${Ot.close}</button>
  </header>
  <div class="filters">
    <label class="search">${Ot.search}<input id="q" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Search a number or tower, like B-1201" aria-label="Search residences" value="${Pe.filters.q.replace(/"/g,"&quot;")}"></label>
    <div class="filter-rows"></div>
  </div>
  <div class="list-meta"></div>
  <div class="list-body"></div>`}function Hu(){let i=Pe.filters,e=it("#list .filter-rows");e&&(e.innerHTML=`
    <div class="filter"><span class="filter-l" id="fl-t">Tower</span><div class="chips" role="group" aria-labelledby="fl-t">${Ws("tower","","All",i.tower)}${pn.map(t=>Ws("tower",t.id,t.id,i.tower)).join("")}</div></div>
    <div class="filter"><span class="filter-l" id="fl-b">Bedrooms</span><div class="chips" role="group" aria-labelledby="fl-b">${Ws("beds",0,"Any",i.beds)}${[1,2,3].map(t=>Ws("beds",t,t,i.beds)).join("")}</div></div>
    <div class="filter"><span class="filter-l" id="fl-a">Outlook</span><div class="chips" role="group" aria-labelledby="fl-a">${Ws("aspect","","Any",i.aspect)}${Ws("aspect","Garden","Garden",i.aspect)}${Ws("aspect","City","City",i.aspect)}</div></div>`)}function Hr(){let i=Pe.route,e=it("#list"),t=it(".list-body",e);if(!t)return;if(i.name==="saved"){let o=zs.filter(a=>Pe.saved.has(a.id));t.innerHTML=o.length?`<ul class="rows">${o.map(a=>ku(a,"list")).join("")}</ul><p class="fine">Saved on this device only.</p>`:`<div class="empty">${Ot.heart}<h3>Nothing saved yet</h3><p>Use the heart on any residence to keep it here while you compare.</p><button class="btn" data-act="residences">Browse residences</button></div>`;return}let n=U2(),s=Pe.filters,r=s.q||s.tower||s.beds||s.aspect;it(".list-meta",e).innerHTML=`
    <span><b>${n.length}</b> ${n.length===1?"home":"homes"}${r?` of ${zs.length}`:""}</span>
    ${r?'<button class="text-b" data-act="clear">Clear filters</button>':""}
    <label class="sort">Sort
      <select id="sort" aria-label="Sort residences">
        <option value="tower"${s.sort==="tower"?" selected":""}>By tower</option>
        <option value="high"${s.sort==="high"?" selected":""}>Highest floor</option>
        <option value="large"${s.sort==="large"?" selected":""}>Largest</option>
        <option value="small"${s.sort==="small"?" selected":""}>Smallest</option>
      </select>
    </label>`,t.innerHTML=n.length?`<ul class="rows">${n.map(o=>ku(o,"list")).join("")}</ul>`:`<div class="empty">${Ot.search}<h3>No homes match</h3><p>Try a different number, or remove a filter.</p><button class="btn" data-act="clear">Clear filters</button></div>`,t.scrollTop=0}function O2(){let i=Pe.route,e=it("#list");if(!(i.name==="residences"||i.name==="saved")){e.hidden=!0,e.innerHTML="",e.dataset.mode="";return}e.dataset.mode!==i.name&&(e.innerHTML=F2(i.name),e.dataset.mode=i.name,e.setAttribute("aria-label",i.name==="saved"?"Saved residences":"Residences"),Hu()),e.hidden=!1,Hr()}function z2(i){let e=!Pe.saved.has(i);e?Pe.saved.add(i):Pe.saved.delete(i),$0.set("sinter.saved",[...Pe.saved]);for(let t of Gr(`[data-save="${i}"]`))t.classList.toggle("is-on",e),t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-label",`${e?"Remove":"Save"} ${i}`),t.title=e?"Remove from saved":"Save";Pe.route.name==="saved"&&Hr(),Gc(),Xs(e?`${i} saved`:`${i} removed from saved`)}function B2(i){let e=i.tpl,t=Z0(e),n=Pe.planMode==="furnished"?ct.planImage(e):null,s=n?"furnished":"drawing";return`
  <div class="sheet plan slab" role="dialog" aria-modal="true" aria-labelledby="plan-title">
    <header class="p-head">
      <div>
        <p class="eyebrow">${i.id} \xB7 ${i.tower.name}, floor ${i.floor}</p>
        <h2 class="p-title" id="plan-title">${e.beds} bedroom floor plan</h2>
      </div>
      <div class="seg" role="group" aria-label="Plan style">
        <button class="seg-b${s==="furnished"?" is-on":""}" data-act="plan-mode" data-mode="furnished" data-key="pm-f" aria-pressed="${s==="furnished"}">Furnished</button>
        <button class="seg-b${s==="drawing"?" is-on":""}" data-act="plan-mode" data-mode="drawing" data-key="pm-d" aria-pressed="${s==="drawing"}">Drawing</button>
      </div>
      <button class="icon-b" data-act="back" data-key="close" aria-label="Close floor plan">${Ot.close}</button>
    </header>
    <div class="plan-body">
      <div class="plan-stage">
        <div class="plan-frame is-${s}" style="--ar:${j0(e).toFixed(4)}">
          ${n?`<img src="${n}" alt="Furnished plan of ${i.id} seen from above" draggable="false">`:Nu(e)}
          ${Y0(e)}
          ${t.map(r=>`<button class="pin" style="left:${r.left.toFixed(2)}%;top:${r.top.toFixed(2)}%" data-act="plan-room" data-room="${r.id}" aria-label="${r.name}, ${Xi(r.area)}">${r.n}</button>`).join("")}
          <span class="plan-side" aria-hidden="true">${i.aspect} side</span>
        </div>
      </div>
      <aside class="plan-rooms">
        <ol class="rooms">
          ${t.map(r=>`<li><button class="room-row" data-act="plan-room" data-room="${r.id}"><span class="room-n">${r.n}</span><span class="room-name">${r.name}</span><span class="room-a">${Xi(r.area)}</span></button></li>`).join("")}
        </ol>
        <dl class="totals">
          <div><dt>Interior</dt><dd>${Xi(i.interior)}</dd></div>
          <div><dt>Balcony</dt><dd>${Xi(i.balcony)}</dd></div>
        </dl>
        <button class="btn btn-primary" data-act="tour">${Ot.door}Explore interior</button>
        <p class="fine">Illustrative layouts and dimensions. Select a room to step inside it.</p>
      </aside>
    </div>
  </div>`}function k2(){let i=matchMedia("(pointer: coarse)").matches,e=t=>t.map(([n,s])=>`<div><dt>${n}</dt><dd>${s}</dd></div>`).join("");return`
  <div class="sheet guide slab" role="dialog" aria-modal="true" aria-labelledby="guide-title">
    <header class="p-head">
      <div><p class="eyebrow">Viewer guide</p><h2 class="p-title" id="guide-title">Finding your way around</h2></div>
      <button class="icon-b" data-act="help-close" data-key="close" aria-label="Close guide">${Ot.close}</button>
    </header>
    <div class="guide-body">
      <section>
        <h3>The model</h3>
        <dl class="keys">${e(i?[["Drag","Turn the view"],["Pinch","Zoom in and out"],["Two fingers","Slide the view"],["Tap a tower","Open its floors"]]:[["Drag","Turn the view"],["Scroll","Zoom in and out"],["Right drag","Slide the view"],["Click a tower","Open its floors"]])}</dl>
      </section>
      <section>
        <h3>Choosing a home</h3>
        <dl class="keys">${e([["Floor buttons","Step up and down a tower"],["Selected floor",`${i?"Tap":"Click"} a corner to open that home`],["Heart","Keep a home in Saved"],["Residences","Search and filter all 404 homes"]])}</dl>
      </section>
      <section>
        <h3>Inside a home</h3>
        <dl class="keys">${e([["Drag","Look around the room"],["Room labels","Move to the next room"],["Room strip","Jump to any room"],["Floor plan","See the layout with room sizes"]])}</dl>
      </section>
      ${i?"":`<section>
        <h3>Keyboard</h3>
        <dl class="keys">${e([["Arrow keys","Turn the view, change floor"],["+ and -","Zoom"],["0","Reset the view"],["Esc","Go back one step"]])}</dl>
      </section>`}
    </div>
  </div>`}function ua(){let i=it("#modal"),e=Pe.route,t=Pe.guide?"guide":e.name==="plan"?"plan":"";if(!t){i.hidden=!0,i.innerHTML="",i.dataset.kind="";return}let n=i.contains(document.activeElement)?document.activeElement.dataset.key:null;i.innerHTML=t==="guide"?k2():B2(e.unit),i.hidden=!1;let s=i.dataset.kind!==t;i.dataset.kind=t;let r=n&&i.querySelector(`[data-key="${n}"]`)||s&&i.querySelector('[data-key="close"]');r&&r.focus({preventScroll:!0})}function Uu(i){for(let e of Gr("#modal [data-room]"))e.classList.toggle("is-hot",!!i&&e.dataset.room===i)}function H2(){let i=Pe.route,e=it("#tour");if(i.name!=="tour"){e.hidden=!0,e.innerHTML="",e.dataset.unit="";return}let t=i.unit,n=t.tpl,s=kc(n),r=s.indexOf(i.room);if(e.dataset.unit!==t.id){let o=ct.roomThumbs(n)||{};e.innerHTML=`
    <div class="tour-top">
      <button class="pill" data-act="back" aria-label="Leave the interior and return to ${t.id}">${Ot.back}<span>${t.id}</span></button>
      <span class="tour-gap"></span>
      <button class="pill" data-act="plan">${Ot.plan}<span>Floor plan</span></button>
      <button class="pill is-icon" data-act="full" aria-label="Full screen">${Ot.full}</button>
    </div>
    <div class="tour-bar">
      <div class="tour-now slab">
        <button class="icon-b" data-act="room-step" data-step="-1" aria-label="Previous room">${Ot.back}</button>
        <div class="tour-title"><p class="eyebrow"></p><h2 class="p-title"></h2></div>
        <button class="icon-b" data-act="room-step" data-step="1" aria-label="Next room">${Ot.chev}</button>
      </div>
      <div class="strip" role="group" aria-label="Rooms">
        ${s.map(a=>`<button class="thumb" data-act="room" data-room="${a}" aria-label="${qi(n,a).name}">${o[a]?`<img src="${o[a]}" alt="" draggable="false">`:""}<span>${qi(n,a).name}</span></button>`).join("")}
      </div>
    </div>`,e.dataset.unit=t.id}e.hidden=!1,it(".tour-title .eyebrow",e).textContent=`${t.id} \xB7 Room ${r+1} of ${s.length}`,it(".tour-title .p-title",e).textContent=qi(n,i.room).name;for(let o of Gr(".thumb",e)){let a=o.dataset.room===i.room;o.classList.toggle("is-on",a),o.setAttribute("aria-pressed",String(a)),a&&o.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}}function G2(){let i=Pe.route,e=it("#gallery");if(i.name!=="gallery"){e.hidden=!0,e.innerHTML="";return}if(!e.innerHTML){e.innerHTML=`
    <div class="g-top">
      <div><p class="eyebrow">Gallery</p><h2 class="p-title g-title"></h2></div>
      <span class="g-count"></span>
      <button class="icon-b on-dark" data-act="overview" data-key="close" aria-label="Close gallery">${Ot.close}</button>
    </div>
    <div class="g-track" tabindex="0" aria-label="Photographs. Swipe or use the arrow keys.">
      ${Ei.map((s,r)=>`<figure class="g-slide" data-i="${r}"><div class="g-bg" style="background-image:url(${s.file.replace(".webp","-s.webp")})"></div><img src="${s.file}" alt="${P2[s.id]}" ${r?'loading="lazy"':""} decoding="async" draggable="false"></figure>`).join("")}
    </div>
    <button class="g-arrow is-prev" data-act="g-step" data-step="-1" aria-label="Previous photograph">${Ot.back}</button>
    <button class="g-arrow is-next" data-act="g-step" data-step="1" aria-label="Next photograph">${Ot.chev}</button>
    <div class="g-thumbs" role="group" aria-label="All photographs">
      ${Ei.map((s,r)=>`<button class="g-thumb" data-act="g-go" data-i="${r}" aria-label="${s.title}"><img src="${s.file.replace(".webp","-s.webp")}" alt="" draggable="false"></button>`).join("")}
    </div>`,e.hidden=!1;let t=it(".g-track",e);t.scrollLeft=i.photo*t.clientWidth;let n=0;t.addEventListener("scroll",()=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>{if(Pe.route.name!=="gallery")return;let s=Ht(Math.round(t.scrollLeft/Math.max(1,t.clientWidth)),0,Ei.length-1);s!==Pe.route.photo&&(Pe.route={name:"gallery",photo:s},tp(Pe.route,!0),K0())})},{passive:!0}),it('[data-key="close"]',e).focus({preventScroll:!0})}e.hidden=!1,K0()}function K0(){let i=it("#gallery"),e=Pe.route.photo;it(".g-title",i).textContent=Ei[e].title,it(".g-count",i).textContent=`${e+1} / ${Ei.length}`;for(let t of Gr(".g-thumb",i)){let n=+t.dataset.i===e;t.classList.toggle("is-on",n),t.setAttribute("aria-pressed",String(n))}it(".g-arrow.is-prev",i).disabled=e===0,it(".g-arrow.is-next",i).disabled=e===Ei.length-1}function Hc(i){let e=it("#gallery .g-track");if(!e)return;i=Ht(i,0,Ei.length-1);let t=matchMedia("(prefers-reduced-motion: reduce)").matches;e.scrollTo({left:i*e.clientWidth,behavior:t?"auto":"smooth"})}var J0=0;function Xs(i){let e=it("#toast");e.textContent=i,e.classList.add("is-on"),clearTimeout(J0),J0=setTimeout(()=>e.classList.remove("is-on"),2200)}function Gu(i){Pe.hidden=i,Gc(),qu(),i&&it(".show").focus({preventScroll:!0})}function sp(){let i=it("#tip"),e=i.offsetWidth,t=Ht(Ou.x+16,8,qs.clientWidth-e-8),n=Math.max(8,Ou.y-38);i.style.transform=`translate(${t}px, ${n}px)`}function Vc(){let i=Pe.route;return i.name==="tower"?{tower:i.tower,floor:i.floor}:i.name==="home"||i.name==="plan"?{tower:i.unit.tower,floor:i.unit.floor}:null}function V2(i){let e=Pe.route,t=it("#tip"),n=Q0();if(!i||!["overview","tower","home","residences","saved"].includes(e.name)){ct.setHover(null),t.hidden=!0,n.classList.remove("is-hit");return}let s=Vc();if(s&&i.tower===s.tower&&i.floor===s.floor){let r=na(i.tower.id,i.floor).find(o=>o.slot===i.slot);ct.setHover({tower:i.tower,floor:i.floor,slot:i.slot}),t.innerHTML=`<b>${r.id}</b>${r.beds} bed \xB7 ${Xi(r.interior)}`}else ct.setHover({tower:i.tower,floor:i.floor}),t.innerHTML=`<b>${i.tower.name}</b>Floor ${i.floor}`;t.hidden=!1,n.classList.add("is-hit"),sp()}function W2(i){let e=Pe.route;if(!i||!["overview","tower","home","residences","saved"].includes(e.name))return;let t=Vc();if(t&&i.tower===t.tower&&i.floor===t.floor){let n=na(i.tower.id,i.floor).find(s=>s.slot===i.slot);jt({name:"home",unit:n})}else jt({name:"tower",tower:i.tower,floor:i.floor},e.name==="tower"&&e.tower===i.tower)}function da(){let i=Pe.route.name;Pe.hintDone[i]||(Pe.hintDone[i]=!0,np())}var Fu={overview:()=>jt({name:"overview"}),residences:()=>jt(Pe.route.name==="residences"?{name:"overview"}:{name:"residences"}),saved:()=>jt(Pe.route.name==="saved"?{name:"overview"}:{name:"saved"}),gallery:()=>jt({name:"gallery",photo:0}),back:Bu,tower(i){let e=gu[i.dataset.tower],t=Vc(),n=+i.dataset.floor||(t?Math.min(t.floor,e.floors):Wu(e));jt({name:"tower",tower:e,floor:n})},floor(i){jt({name:"tower",tower:Pe.route.tower,floor:+i.dataset.floor},!0)},step(i){let e=Pe.route;jt({name:"tower",tower:e.tower,floor:Ht(e.floor+ +i.dataset.step,1,e.tower.floors)},!0)},home(i){jt({name:"home",unit:Zi[i.dataset.unit]},Pe.route.name==="home")},plan(){let i=Pe.route,e=i.name==="tour"?i:null;jt({name:"plan",unit:i.unit}),Pe.planBack=e},tour(i){let e=Pe.route;jt({name:"tour",unit:e.unit,room:i.dataset.room||"living"})},room(i){jt({name:"tour",unit:Pe.route.unit,room:i.dataset.room},!0)},"room-step"(i){let e=Pe.route,t=kc(e.unit.tpl),n=(t.indexOf(e.room)+ +i.dataset.step+t.length)%t.length;jt({name:"tour",unit:e.unit,room:t[n]},!0)},"plan-room"(i){let e=Pe.route,t=i.dataset.room;kc(e.unit.tpl).includes(t)?jt({name:"tour",unit:e.unit,room:t}):Xs("This room has no interior view")},"plan-mode"(i){Pe.planMode=i.dataset.mode,ua()},save(i){z2(i.dataset.save)},async copy(){try{await navigator.clipboard.writeText(location.href),Xs("Link copied")}catch{Xs("Copying is not available here")}},filter(i){let e=i.dataset.f;Pe.filters[e]=e==="beds"?+i.dataset.v:i.dataset.v,Hu(),Hr()},clear(){Object.assign(Pe.filters,{q:"",tower:"",beds:0,aspect:""});let i=it("#q");i&&(i.value=""),Hu(),Hr()},"turn-left":()=>{ct.rotateBy(-.5),da()},"turn-right":()=>{ct.rotateBy(.5),da()},"zoom-in":()=>ct.zoomBy(.8),"zoom-out":()=>ct.zoomBy(1.25),reset:()=>ct.reset(),north:()=>ct.faceNorth(),motion(){Pe.motion=!Pe.motion,ct.setMotion(Pe.motion),Gc(),Xs(Pe.motion?"Motion on":"Motion paused")},sky(){let i=it("#sky"),e=it("#btn-sky");i.hidden=!i.hidden,e.setAttribute("aria-expanded",String(!i.hidden)),i.hidden||it("#tod").focus({preventScroll:!0})},weather(i){ct.setWeather(i.dataset.w);for(let e of document.querySelectorAll('[data-act="weather"]')){let t=e===i;e.classList.toggle("is-on",t),e.setAttribute("aria-pressed",String(t))}},hide:()=>Gu(!0),show:()=>Gu(!1),help(){Pe.guide=!0,ua()},"help-close"(){Pe.guide=!1,ua(),it("#btn-help").focus({preventScroll:!0})},full(){try{if(document.fullscreenElement)document.exitFullscreen();else{let i=document.documentElement.requestFullscreen();i&&i.catch&&i.catch(()=>Xs("Full screen is not available here"))}}catch{Xs("Full screen is not available here")}},"g-step"(i){Hc(Pe.route.photo+ +i.dataset.step)},"g-go"(i){Hc(+i.dataset.i)}};function X2(){document.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n||n.disabled){t.target.id==="modal"&&Bu();return}n.tagName==="A"&&t.preventDefault();let s=Fu[n.dataset.act];s&&s(n,t)}),document.addEventListener("input",t=>{t.target.id==="q"&&(Pe.filters.q=t.target.value,Hr())}),document.addEventListener("change",t=>{t.target.id==="sort"&&(Pe.filters.sort=t.target.value,Hr())}),document.addEventListener("pointerover",t=>{if(t.pointerType!=="mouse")return;let n=t.target.closest("[data-row]"),s=t.target.closest(".lift-b"),r=t.target.closest("#modal [data-room]");if(n){let o=Zi[n.dataset.row];ct.setHover({tower:o.tower,floor:o.floor,slot:o.slot})}else s&&Pe.route.name==="tower"&&ct.setHover({tower:Pe.route.tower,floor:+s.dataset.floor});r&&Uu(r.dataset.room)}),document.addEventListener("pointerout",t=>{t.pointerType==="mouse"&&(t.target.closest("[data-row], .lift-b")&&ct.setHover(null),t.target.closest("#modal [data-room]")&&Uu(null))}),document.addEventListener("focusin",t=>{let n=t.target.closest("#modal [data-room]");Uu(n?n.dataset.room:null)});let i=Q0();i.addEventListener("pointermove",t=>{Ou={x:t.clientX,y:t.clientY},it("#tip").hidden||sp()}),i.addEventListener("pointerdown",()=>{it("#tip").hidden=!0}),document.addEventListener("keydown",t=>{if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.altKey)return;let n=Pe.route,s=t.target.tagName;if(t.key==="Escape"){if(s==="INPUT"&&t.target.value)return;t.preventDefault(),Bu();return}if(!(s==="INPUT"||s==="SELECT"||s==="TEXTAREA")&&!(Pe.guide||n.name==="plan")){if(n.name==="gallery"){t.key==="ArrowLeft"&&(t.preventDefault(),Hc(n.photo-1)),t.key==="ArrowRight"&&(t.preventDefault(),Hc(n.photo+1));return}if(!(t.target.closest&&t.target.closest(".list-body")&&t.key.startsWith("Arrow")))switch(t.key){case"ArrowLeft":t.preventDefault(),ct.rotateBy(-.22),da();break;case"ArrowRight":t.preventDefault(),ct.rotateBy(.22),da();break;case"ArrowUp":case"ArrowDown":{let r=t.key==="ArrowUp"?1:-1;n.name==="tower"?(t.preventDefault(),jt({name:"tower",tower:n.tower,floor:Ht(n.floor+r,1,n.tower.floors)},!0)):n.name==="tour"&&(t.preventDefault(),Fu["room-step"]({dataset:{step:String(r)}}));break}case"+":case"=":ct.zoomBy(.8);break;case"-":case"_":ct.zoomBy(1.25);break;case"0":case"Home":ct.reset();break;case"?":Fu.help();break;default:}}});let e=()=>{if(ct.resize(),qu(),Pe.route.name==="gallery"){let t=it("#gallery .g-track");t&&(t.scrollLeft=Pe.route.photo*t.clientWidth)}};if(window.addEventListener("resize",e),"ResizeObserver"in window&&new ResizeObserver(e).observe(qs),document.addEventListener("fullscreenchange",()=>{it("#btn-full").classList.toggle("is-on",!!document.fullscreenElement)}),!document.fullscreenEnabled)for(let t of Gr('[data-act="full"]'))t.hidden=!0}function q2(){let i=it("#needle");try{ct=new Bc({host:it("#photo"),canvas:it("#scene"),markers:it("#markers"),chips:it("#chips"),on:{hover:V2,pick:W2,marker(t){let n=Vc();jt({name:"tower",tower:t,floor:n?Math.min(n.floor,t.floors):Wu(t)})},waypoint(t){Pe.route.name==="tour"&&jt({name:"tour",unit:Pe.route.unit,room:t},!0)},camera(t){i.style.transform=`rotate(${t.toFixed(4)}rad)`},interact:da}}),ct.setMotion(Pe.motion),window.sinter=ct;{let t=it("#tod"),n=it("#tod-v"),s=()=>{let r=+t.value;n.textContent=`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`,t.setAttribute("aria-valuetext",n.textContent)};t.addEventListener("input",()=>{s(),ct.setTime(+t.value)}),s()}}catch(t){console.error(t),ct=new Proxy({},{get:()=>()=>null}),it("#fallback").hidden=!1,qs.classList.add("no-gl")}if(X2(),Pe.route=ep(location.hash),Xu(),ct.setView&&Pe.route.name!=="tour"&&Pe.route.name!=="gallery"){let t=Pe.route;t.name==="tower"?ct.setView({type:"tower",tower:t.tower,floor:t.floor},!0):(t.name==="home"||t.name==="plan")&&ct.setView({type:"unit",tower:t.unit.tower,floor:t.unit.floor,slot:t.unit.slot},!0)}let e=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{let t=it("#loader");t.classList.add("is-done"),setTimeout(()=>t.remove(),700)}));ct.ready&&ct.ready.then?Promise.race([ct.ready,new Promise(t=>setTimeout(t,6e3))]).then(e):e()}requestAnimationFrame(()=>setTimeout(q2,30));})();
