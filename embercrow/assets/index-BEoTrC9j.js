(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=`attached`,Ss=1e3,wu=1001,Tu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,L(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:z,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new V,gn=new mn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new H,vn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new V,rr=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wu,i=wu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x-=Math.floor(e.x);break;case wu:e.x=e.x<0?0:1;break;case Tu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y-=Math.floor(e.y);break;case wu:e.y=e.y<0?0:1;break;case Tu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=wu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=wu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,ur=new U,dr=new V(0,0,0),fr=new V(1,1,1),pr=new V,mr=new V,hr=new V,gr=new U,_r=new mn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new V,Sr=new mn,Cr=new U,wr=new V,Tr=new V,Er=new V,ei=new mn,ti=new V(1,0,0),ni=new V(0,1,0),ri=new V(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new vr,r=new mn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new V(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=sn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=mi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return bn.workingToColorSpace(vi.copy(this),e),Math.round(z(vi.r*255,0,255))*65536+Math.round(z(vi.g*255,0,255))*256+Math.round(z(vi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ht){bn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=cn(hi.h,gi.h,t),r=cn(hi.s,gi.s,t),i=cn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new W;W.NAMES=mi;var yi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},bi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new ir,aa=new ir,oa=new ir,sa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new V,new V,new V,new V,new V,new V,new V,new V],ua=new V,da=new ca,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new V,Ta=new B,Ea=0,eo=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ca,ao=new V,oo=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new U,uo=new ui,fo=new V,po=new ca,mo=new ca,ho=new V,go=new V,_o=new V,vo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xo=new V,So=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix4(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyNormalMatrix(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.transformDirection(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},Co=new V,wo=new V,To=new H,Eo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs,is=new V,as=new V,os=new V,ss=new B,cs=new B,ls=new U,us=new V,ds=new V,fs=new V,ps=new B,ms=new B,hs=new B,gs=class extends ui{constructor(e=new ns){if(super(),this.isSprite=!0,this.type=`Sprite`,rs===void 0){rs=new vo;let e=new yo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute(`position`,new So(e,3,0,!1)),rs.setAttribute(`uv`,new So(e,2,3,!1))}this.geometry=rs,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),as.setFromMatrixScale(this.matrixWorld),ls.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_s(us.set(-.5,-.5,0),os,a,as,r,i),_s(ds.set(.5,-.5,0),os,a,as,r,i),_s(fs.set(.5,.5,0),os,a,as,r,i),ps.set(0,0),ms.set(1,0),hs.set(1,1);let o=e.ray.intersectTriangle(us,ds,fs,!1,is);if(o===null&&(_s(ds.set(-.5,.5,0),os,a,as,r,i),ms.set(0,1),(o=e.ray.intersectTriangle(us,fs,ds,!1,is))===null))return;let s=e.ray.origin.distanceTo(is);s<e.near||s>e.far||t.push({distance:s,point:is.clone(),uv:sa.getInterpolation(is,us,ds,fs,ps,ms,hs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _s(e,t,n,r,i,a){ss.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?cs.copy(ss):(cs.x=a*ss.x-i*ss.y,cs.y=i*ss.x+a*ss.y),e.copy(t),e.x+=cs.x,e.y+=cs.y,e.applyMatrix4(ls)}var vs=new V,ys=new V,bs=new V,xs=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ys.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(ys);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bs),o=xs.dot(this.direction),s=-xs.dot(bs),c=xs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ys).addScaledVector(bs,d),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),r=vs.dot(vs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=ee-M*k,oe=O-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ws=new U,Ts=new t,Es=new so,ec=new V,tc=new V,nc=new V,rc=new V,ic=new V,ac=new V,oc=new V,sc=new B,cc=new B,lc=new B,uc=new ir,dc=new ir,fc=new V,pc=new V,G=class extends ui{constructor(e=new vo,t=new Cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){dc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(uc.fromBufferAttribute(a[e],t),o?dc.addScaledVector(uc,r):dc.addScaledVector(uc.sub(n),r))}n.add(dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Ts.copy(e.ray).recast(e.near),Es.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Es,ec)===null||Ts.origin.distanceToSquared(ec)>(e.far-e.near)**2)||(ws.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(ws),(n.boundingBox===null||Ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=mc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=mc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=mc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=mc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,tc),e.getVertexAttribute(`position`,c,nc),e.getVertexAttribute(`position`,l,rc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;pc.copy(s),pc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pc);return c<n.near||c>n.far?null:{distance:c,point:pc.clone(),object:e}}(e,t,n,r,tc,nc,rc,fc);if(u){let t=new V;sa.getBarycoord(fc,tc,nc,rc,t),i&&(e.getVertexAttribute(`uv`,s,sc),e.getVertexAttribute(`uv`,c,cc),e.getVertexAttribute(`uv`,l,lc),u.uv=new B().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,sc),e.getVertexAttribute(`uv1`,c,cc),e.getVertexAttribute(`uv1`,l,lc),u.uv1=new B().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ic),e.getVertexAttribute(`normal`,c,ac),e.getVertexAttribute(`normal`,l,oc),u.normal=new V().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};sa.getNormal(tc,nc,rc,n.normal),u.face=n,u.barycoord=t}return u}var hc=new ir,gc=new ir,_c=new ir,vc=new ir,yc=new ir,bc=new V,xc=new so,Sc=new U,Cc=new t,wc=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=cr,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ca),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bc),this.boundingSphere.expandByPoint(bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(r),e.ray.intersectsSphere(xc)!==!1&&(Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc),this.boundingBox===null||Cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(yc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yc),n.x=yc.x,n.y=yc.y,n.z=yc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gc.fromBufferAttribute(r.attributes.skinIndex,e),_c.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hc.copy(t),t.set(0,0,0,0)):(hc.set(t.x,t.y,t.z,1),t.set(0,0,0)),hc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_c.getComponent(e);if(r!==0){let i=gc.getComponent(e);vc.copy(hc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(vc,r)}}return t.isVector4&&(t.w=hc.w),t.applyMatrix4(this.bindMatrixInverse)}},Tc=class extends ui{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ec=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},el=new U,tl=new U,nl=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tl;el.multiplyMatrices(i,t[r]),el.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ec(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new Tc),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rl=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},il=new U,al=new U,ol=[],sl=new ca,cl=new U,ll=new G,ul=new so,dl=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),sl.copy(e.boundingBox).applyMatrix4(il),this.boundingBox.union(sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,il),ul.copy(e.boundingSphere).applyMatrix4(il),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),e.ray.intersectsSphere(ul)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,il),al.multiplyMatrices(n,il),ll.matrixWorld=al,ll.raycast(e,ol);for(let e=0,n=ol.length;e<n;e++){let n=ol[e];n.instanceId=i,n.object=this,t.push(n)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fl=new so,pl=new B(.5,.5),ml=new V,hl=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fl)}intersectsSprite(e){return fl.center.set(0,0,0),fl.radius=.7071067811865476+pl.distanceTo(e.center),fl.applyMatrix4(e.matrixWorld),this.intersectsSphere(fl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gl=new U,_l=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hl),n[e].setFromProjectionMatrix(gl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vl=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new V,bl=new V,xl=new U,Sl=new t,Cl=new so,wl=new V,Tl=new V,El=class extends ui{constructor(e=new vo,t=new vl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yl.fromBufferAttribute(t,e-1),bl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yl.distanceTo(bl);e.setAttribute(`lineDistance`,new ro(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=i,e.ray.intersectsSphere(Cl)===!1)return;xl.copy(r).invert(),Sl.copy(e.ray).applyMatrix4(xl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=eu(this,e,Sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=eu(this,e,Sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=eu(this,e,Sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=eu(this,e,Sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yl.fromBufferAttribute(s,i),bl.fromBufferAttribute(s,a),n.distanceSqToSegment(yl,bl,wl,Tl)>r)return;wl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wl);if(!(c<t.near||c>t.far))return{distance:c,point:Tl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var tu=new V,nu=new V,ru=class extends El{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)tu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+tu.distanceTo(nu);e.setAttribute(`lineDistance`,new ro(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},iu=class extends El{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},au=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ou=new U,su=new t,cu=new so,lu=new V,uu=class extends ui{constructor(e=new vo,t=new au){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(r),cu.radius+=i,e.ray.intersectsSphere(cu)===!1)return;ou.copy(r).invert(),su.copy(e.ray).applyMatrix4(ou);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);lu.fromBufferAttribute(l,n),du(lu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)lu.fromBufferAttribute(l,a),du(lu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function du(e,t,n,r,i,a,o){let s=su.distanceSqToPoint(e);if(s<n){let n=new V;su.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fu=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pu=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mu=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hu=class extends mu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_u=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vu=class e extends vo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`normal`,new ro(o,3)),this.setAttribute(`uv`,new ro(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yu=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bu=class e extends yu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xu=class e extends vo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ro(i,3)),this.setAttribute(`normal`,new ro(i.slice(),3)),this.setAttribute(`uv`,new ro(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Su=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cu=class extends Su{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Cu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Eu=new V,ed=new V,td=new r,nd=new r,rd=new r,id=class extends Su{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ed.subVectors(n[0],n[1]).add(n[0]),s=ed);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Eu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Eu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),td.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),rd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(td.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),rd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(td.calc(o),nd.calc(o),rd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ad(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function od(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function sd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var cd=class extends Su{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sd(e,n.x,r.x,i.x,a.x),sd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ld=class extends Su{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sd(e,n.x,r.x,i.x,a.x),sd(e,n.y,r.y,i.y,a.y),sd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ud=class extends Su{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends Su{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fd=class extends Su{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(od(e,n.x,r.x,i.x),od(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class extends Su{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(od(e,n.x,r.x,i.x),od(e,n.y,r.y,i.y),od(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},md=class extends Su{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ad(a,o.x,s.x,c.x,l.x),ad(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},hd=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:id,CubicBezierCurve:cd,CubicBezierCurve3:ld,EllipseCurve:Cu,LineCurve:ud,LineCurve3:dd,QuadraticBezierCurve:fd,QuadraticBezierCurve3:pd,SplineCurve:md}),gd=class extends Su{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new hd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new hd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_d=class extends gd{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ud(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fd(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new cd(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new md([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vd=class extends _d{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _d().fromJSON(n))}return this}};function yd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(af(o))}i.sort(ef);for(let e=0;e<i.length;e++)n=tf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sd(a,o,n,s,c,l,0),o}function bd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gf(i/r|0,e[i],e[i+1],a);return a&&uf(a,a.next)&&(_f(a),a=a.next),a}function xd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(uf(n,n.next)||lf(n.prev,n,n.next)===0)){if(_f(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=rf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wd(e,r,i,a):Cd(e))t.push(c.i,e.i,l.i),_f(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Td(xd(e),t),Sd(e,t,n,r,i,a,2)):o===2&&Ed(e,t,n,r,i,a):Sd(xd(e),t,n,r,i,a,1);break}}}function Cd(e){let t=e.prev,n=e.next;if(lf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&sf(r,o,i,s,a,c,p.x,p.y)&&lf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wd(e,t,n,r){let i=e.prev,a=e.next;if(lf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=rf(f,p,t,n,r),_=rf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sf(o,l,s,u,c,d,v.x,v.y)&&lf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sf(o,l,s,u,c,d,y.x,y.y)&&lf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sf(o,l,s,u,c,d,v.x,v.y)&&lf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sf(o,l,s,u,c,d,y.x,y.y)&&lf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Td(e,t){let n=e;do{let r=n.prev,i=n.next.next;!uf(r,i)&&df(r,n,n.next,i)&&mf(r,i)&&mf(i,r)&&(t.push(r.i,n.i,i.i),_f(n),_f(n.next),n=e=i),n=n.next}while(n!==e);return xd(n)}function Ed(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cf(o,e)){let s=hf(o,e);o=xd(o,o.next),s=xd(s,s.next),Sd(o,t,n,r,i,a,0),Sd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ef(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(uf(e,n))return n;do{if(uf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&of(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=hf(n,e);return xd(r,r.next),xd(n,n.next)}function nf(e,t){return lf(e.prev,e,t.prev)<0&&lf(t.next,e,e.next)<0}function rf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function af(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function of(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function sf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&of(e,t,n,r,i,a,o,s)}function cf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&df(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(mf(e,t)&&mf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(lf(e.prev,e,t.prev)||lf(e,t.prev,t))||uf(e,t)&&lf(e.prev,e,e.next)>0&&lf(t.prev,t,t.next)>0)}function lf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function uf(e,t){return e.x===t.x&&e.y===t.y}function df(e,t,n,r){let i=pf(lf(e,t,n)),a=pf(lf(e,t,r)),o=pf(lf(n,r,e)),s=pf(lf(n,r,t));return!!(i!==a&&o!==s||i===0&&ff(e,n,t)||a===0&&ff(e,r,t)||o===0&&ff(n,e,r)||s===0&&ff(n,t,r))}function ff(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pf(e){return e>0?1:e<0?-1:0}function mf(e,t){return lf(e.prev,e,e.next)<0?lf(e,t,e.next)>=0&&lf(e,e.prev,t)>=0:lf(e,t,e.prev)<0||lf(e,e.next,t)<0}function hf(e,t){let n=vf(e.i,e.x,e.y),r=vf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gf(e,t,n,r){let i=vf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _f(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var yf=class{static triangulate(e,t,n=2){return yd(e,t,n)}},bf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xf(e),Sf(n,e);let a=e.length;t.forEach(xf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Sf(n,t[e]);let o=yf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Sf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cf=class e extends vo{constructor(e=new vd([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ro(r,3)),this.setAttribute(`uv`,new ro(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?wf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;bf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];bf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],j,M=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=bf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],A[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=bf.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<O;e++){let t=l?ee(C[e],M[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?ee(C[t],M[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],A[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<re;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];oe(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;N(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];N(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function N(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hd[i.type]().fromJSON(i)),new e(r,t.options)}},wf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},Tf=class e extends xu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ef=class e extends vo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ro(a,3)),this.setAttribute(`uv`,new ro(o,2)),this.setAttribute(`normal`,new ro(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ep=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=class e extends vo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ro(s,3)),this.setAttribute(`normal`,new ro(c,3)),this.setAttribute(`uv`,new ro(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},np=class e extends vo{constructor(e=new vd([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ro(r,3)),this.setAttribute(`normal`,new ro(i,3)),this.setAttribute(`uv`,new ro(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;bf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];bf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=bf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},rp=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ip=class e extends vo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ap=class e extends vo{constructor(e=new pd(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ro(u,3)),this.setAttribute(`normal`,new ro(d,3)),this.setAttribute(`uv`,new ro(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new hd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function op(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cp(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sp(e){let t={};for(let n=0;n<e.length;n++){let r=op(e[n]);for(let e in r)t[e]=r[e]}return t}function cp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var up={clone:op,merge:sp},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pp=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=op(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mp=class extends pp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hp=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gp=class extends hp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_p=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vp=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function xp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Sp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ep=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},em=class extends Cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rm(n,t,g,y,r);i[p]=tm(x,o,_,b,m)}return i}};function tm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var im=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yp(t,this.TimeBufferType),this.values=yp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yp(e.times,Array),values:yp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bp(e.settings)&&(n.settings={inTangents:yp(e.settings.inTangents,Array),outTangents:yp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new em(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bp(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function am(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}im.prototype.ValueTypeName=``,im.prototype.TimeBufferType=Float32Array,im.prototype.ValueBufferType=Float32Array,im.prototype.DefaultInterpolation=lt;var sm=class extends im{constructor(e,t,n){super(e,t,n)}};sm.prototype.ValueTypeName=`bool`,sm.prototype.ValueBufferType=Array,sm.prototype.DefaultInterpolation=ct,sm.prototype.InterpolantFactoryMethodLinear=void 0,sm.prototype.InterpolantFactoryMethodSmooth=void 0;var cm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`color`;var lm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`number`;var um=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},dm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}};dm.prototype.ValueTypeName=`quaternion`,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends im{constructor(e,t,n){super(e,t,n)}};fm.prototype.ValueTypeName=`string`,fm.prototype.ValueBufferType=Array,fm.prototype.DefaultInterpolation=ct,fm.prototype.InterpolantFactoryMethodLinear=void 0,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`vector`;var mm=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(hm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(im.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=xp(o);o=Sp(o,1,c),s=Sp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new lm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return lm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return pm;case`color`:return cm;case`quaternion`:return dm;case`bool`:case`boolean`:return sm;case`string`:return fm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),bp(e.settings)&&(n.settings={inTangents:yp(e.settings.inTangents,Float32Array),outTangents:yp(e.settings.outTangents,Float32Array)}),n}var gm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_m(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_m(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _m(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var vm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ym=class{constructor(e){this.manager=e===void 0?vm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ym.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bm={},xm=class extends Error{constructor(e,t){super(e),this.response=t}},Sm=class extends ym{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=gm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(bm[e]!==void 0){bm[e].push({onLoad:t,onProgress:n,onError:r});return}bm[e]=[],bm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=bm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new xm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{gm.add(`file:${e}`,t);let n=bm[e];delete bm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=bm[e];if(n===void 0)throw this.manager.itemError(e),t;delete bm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cm=new WeakMap,wm=class extends ym{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Cm.get(a);e===void 0&&(e=[],Cm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=Cm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Cm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gm.remove(`image:${e}`);let n=Cm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Cm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Tm=class extends ym{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new wm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Em=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eh=class extends Em{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new U,nh=new V,rh=new V,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new V,oh=new mn,sh=new V,ch=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lh=new V,uh=new B,dh=new B,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ih{constructor(){super(new fh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mh=class extends Em{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends ih{constructor(){super(new fh(90,1,.5,500)),this.isPointLightShadow=!0}},gh=class extends Em{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_h=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends ih{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yh=class extends Em{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xh=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Sh=new WeakMap,Ch=class extends ym{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Sh.has(a)===!0?(r&&r(Sh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return gm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Sh.set(s,t),gm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});gm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wh=-90,Th=1,Eh=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(wh,Th,e,t);r.layers=this.layers,this.add(r);let i=new fh(wh,Th,e,t);i.layers=this.layers,this.add(i);let a=new fh(wh,Th,e,t);a.layers=this.layers,this.add(a);let o=new fh(wh,Th,e,t);o.layers=this.layers,this.add(o);let s=new fh(wh,Th,e,t);s.layers=this.layers,this.add(s);let c=new fh(wh,Th,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eg=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ng=`[^\\[\\]\\.:\\/]`,rg=`((?:WC+[\\/:])*)`.replace(`WC`,ng),ig=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ng),ag=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ng),og=RegExp(`^`+rg+`([^\\[\\]:\\/]+)?`+ig+ag+`$`),sg=[`material`,`materials`,`bones`,`map`],cg=[`__proto__`,`constructor`,`prototype`],lg=class{constructor(e,t,n){let r=n||ug.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ug=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tg,``)}static parseTrackName(e){let t=og.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cg.includes(r)||cg.includes(n.objectIndex)||cg.includes(i)||cg.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function dg(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ug.Composite=lg,ug.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ug.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ug.prototype.GetterByBindingType=[ug.prototype._getValue_direct,ug.prototype._getValue_array,ug.prototype._getValue_arrayElement,ug.prototype._getValue_toArray],ug.prototype.SetterByBindingTypeAndVersioning=[[ug.prototype._setValue_direct,ug.prototype._setValue_direct_setNeedsUpdate,ug.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_array,ug.prototype._setValue_array_setNeedsUpdate,ug.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_arrayElement,ug.prototype._setValue_arrayElement_setNeedsUpdate,ug.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_fromArray,ug.prototype._setValue_fromArray_setNeedsUpdate,ug.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var mg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},hg=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _u(5,5,5),i=new pp({name:`CubemapFromEquirect`,uniforms:op(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Eh(1,10,null),this._boxMesh=new G(new _u(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _g(e,t,n){return new hg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function vg(e,t,n){return new pp({name:e,uniforms:t,vertexShader:mg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yg(e){return vg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bg(e){return vg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xg=256,Sg=256,Cg=512,wg=class{constructor(e){this._cubeMapGenerator=new gg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),xg),o=Math.min(2*a,Sg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_g(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),Sg),Cg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_g(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Tg={basic:{uniforms:sp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:mg.meshbasic_vert,fragmentShader:mg.meshbasic_frag},lambert:{uniforms:sp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:mg.meshlambert_vert,fragmentShader:mg.meshlambert_frag},phong:{uniforms:sp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mg.meshphong_vert,fragmentShader:mg.meshphong_frag},standard:{uniforms:sp([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mg.meshphysical_vert,fragmentShader:mg.meshphysical_frag},toon:{uniforms:sp([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:mg.meshtoon_vert,fragmentShader:mg.meshtoon_frag},matcap:{uniforms:sp([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:mg.meshmatcap_vert,fragmentShader:mg.meshmatcap_frag},points:{uniforms:sp([K.points,K.fog]),vertexShader:mg.points_vert,fragmentShader:mg.points_frag},dashed:{uniforms:sp([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mg.linedashed_vert,fragmentShader:mg.linedashed_frag},depth:{uniforms:sp([K.common,K.displacementmap]),vertexShader:mg.depth_vert,fragmentShader:mg.depth_frag},normal:{uniforms:sp([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:mg.meshnormal_vert,fragmentShader:mg.meshnormal_frag},sprite:{uniforms:sp([K.sprite,K.fog]),vertexShader:mg.sprite_vert,fragmentShader:mg.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mg.background_vert,fragmentShader:mg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:mg.backgroundCube_vert,fragmentShader:mg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mg.cube_vert,fragmentShader:mg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mg.equirect_vert,fragmentShader:mg.equirect_frag},distance:{uniforms:sp([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mg.distance_vert,fragmentShader:mg.distance_frag},shadow:{uniforms:sp([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:mg.shadow_vert,fragmentShader:mg.shadow_frag}};Tg.physical={uniforms:sp([Tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:mg.meshphysical_vert,fragmentShader:mg.meshphysical_frag};var Eg={r:0,b:0,g:0},e_=new U,t_=new H;t_.set(-1,0,0,0,1,0,0,0,1);function n_(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Eg,lp(e)),n.buffers.color.setClear(Eg.r,Eg.g,Eg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new _u(1,1,1),new pp({name:`BackgroundCubeMaterial`,uniforms:op(Tg.backgroundCube.uniforms),vertexShader:Tg.backgroundCube.vertexShader,fragmentShader:Tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(t_),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new ep(2,2),new pp({name:`BackgroundMaterial`,uniforms:op(Tg.background.uniforms),vertexShader:Tg.background.vertexShader,fragmentShader:Tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function r_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function i_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function a_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function o_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var s_=256,c_=3,l_=20,u_=256,d_=16,f_=3,p_=new V,m_=new W,h_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(m_));let h=new Eh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(s_,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?s_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_g(e,!1,!1),n=Math.log2(e)-c_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_g(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u_}u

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
	`),this._integrationMaterial=vg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/d_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-f_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(u_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function g_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function __(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function v_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function y_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function b_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function x_(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function S_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var C_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function w_(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new mp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new _h(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new mu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=C_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var T_=new rr,E_=new mu(1,1),e1=new hu(1),t1=new sr,n1=new e,r1=new fu,i1=[],a1=[],o1=new Float32Array(16),s1=new Float32Array(9),c1=new Float32Array(4);function l1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i1[i];if(a===void 0&&(a=new Float32Array(i),i1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f1(e,t){let n=a1[t];n===void 0&&(n=new Int32Array(t),a1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2fv(this.addr,t),d1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u1(n,t))return;e.uniform3fv(this.addr,t),d1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4fv(this.addr,t),d1(n,t)}}function _1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;c1.set(r),e.uniformMatrix2fv(this.addr,!1,c1),d1(n,r)}}function v1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;s1.set(r),e.uniformMatrix3fv(this.addr,!1,s1),d1(n,r)}}function y1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;o1.set(r),e.uniformMatrix4fv(this.addr,!1,o1),d1(n,r)}}function b1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2iv(this.addr,t),d1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3iv(this.addr,t),d1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4iv(this.addr,t),d1(n,t)}}function w1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2uiv(this.addr,t),d1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3uiv(this.addr,t),d1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4uiv(this.addr,t),d1(n,t)}}function t0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_,n.setTexture2D(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n1,i)}function i0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1,n.setTextureCube(t||a,i)}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t1,i)}function o0(e,t){e.uniform1fv(this.addr,t)}function s0(e,t){let n=l1(t,this.size,2);e.uniform2fv(this.addr,n)}function c0(e,t){let n=l1(t,this.size,3);e.uniform3fv(this.addr,n)}function l0(e,t){let n=l1(t,this.size,4);e.uniform4fv(this.addr,n)}function u0(e,t){let n=l1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d0(e,t){let n=l1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f0(e,t){let n=l1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p0(e,t){e.uniform1iv(this.addr,t)}function m0(e,t){e.uniform2iv(this.addr,t)}function h0(e,t){e.uniform3iv(this.addr,t)}function g0(e,t){e.uniform4iv(this.addr,t)}function _0(e,t){e.uniform1uiv(this.addr,t)}function v0(e,t){e.uniform2uiv(this.addr,t)}function y0(e,t){e.uniform3uiv(this.addr,t)}function b0(e,t){e.uniform4uiv(this.addr,t)}function x0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n1,a[e])}function C0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t1,a[e])}var T0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return p1;case 35664:return m1;case 35665:return h1;case 35666:return g1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return x1;case 35668:case 35672:return S1;case 35669:case 35673:return C1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}(t.type)}},E0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return o0;case 35664:return s0;case 35665:return c0;case 35666:return l0;case 35674:return u0;case 35675:return d0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return h0;case 35669:case 35673:return g0;case 5125:return _0;case 36294:return v0;case 36295:return y0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return w0}}(t.type)}},ev=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tv=/(\w+)(\])?(\[|\.)?/g;function nv(e,t){e.seq.push(t),e.map[t.id]=t}function rv(e,t,n){let r=e.name,i=r.length;for(tv.lastIndex=0;;){let a=tv.exec(r),o=tv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nv(n,l===void 0?new T0(s,e,t):new E0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ev(s),nv(n,e)),n=e}}}var iv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function av(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ov=37297,sv=0,cv=new H;function lv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var uv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dv=new V;function fv(e){return e!==``}function pv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gv(e){return e.replace(hv,_v)}function _v(e,t){let n=mg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gv(n)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(e){return e.replace(vv,bv)}function bv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cv={302:`ENVMAP_MODE_REFRACTION`},wv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(g+=`
`)):(h=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fv).join(`
`),g=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uv[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mg.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(cv,bn.workingColorSpace,e);let t=`mat3( ${cv.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(dv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dv.x.toFixed(4)}, ${dv.y.toFixed(4)}, ${dv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fv).join(`
`)),o=gv(o),o=pv(o,n),o=mv(o,n),s=gv(s),s=pv(s,n),s=mv(s,n),o=yv(o),s=yv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=av(i,i.VERTEX_SHADER,v),x=av(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lv(i,b,`vertex`),n=lv(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new iv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ov)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ev=0,ey=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ty(e),t.set(e,n)),n}},ty=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function ny(e,t,n,r,i,a){let o=new yr,s=new ey,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tg[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tg[t];n=up.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ry(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function iy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ay(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||iy),r.length>1&&r.sort(t||ay),i.length>1&&i.sort(t||ay)}}}function sy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new oy,e.set(t,[i])):n>=r.length?(i=new oy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var ly=0;function uy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dy(e){let t=new cy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(uy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ly++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fy(e){let t=new dy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function py(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fy(e),t.set(n,[a])):r>=i.length?(a=new fy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],_y=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],vy=new U,yy=new V,by=new V;function xy(e,t,n){let r=new hl,a=new B,o=new B,c=new ir,l=new _p,u=new vp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new pp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:my,fragmentShader:hy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new mu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new hg(a.x),p.map.depthTexture=new hu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new mu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yy.setFromMatrixPosition(d.matrixWorld),e.position.copy(yy),by.copy(e.position),by.add(gy[t]),e.up.copy(_y[t]),e.lookAt(by),e.updateMatrixWorld(),n.makeTranslation(-yy.x,-yy.y,-yy.z),vy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(vy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sy(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ir().fromArray(ne),N=new ir().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Cy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[Ss]:e.REPEAT,[wu]:e.CLAMP_TO_EDGE,[Tu]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=Se(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=dg(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=dg(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}b.clear(),_.clear()}}function wy(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,e2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pp({vertexShader:Ty,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new ep(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t2=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new e2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new fh;A.viewport=new ir;let te=new fh;te.viewport=new ir;let j=[A,te],M=new eg,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new mu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new fg;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new ir,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new gu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},n2=new U,r2=new H;r2.set(-1,0,0,0,1,0,0,0,1);function i2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(r2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function a2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var o2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),s2=null,c2=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ir,ge=new ir,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new ir(0,0,be,xe),Ee=new ir(0,0,be,xe),et=!1,tt=new hl,nt=new _l,rt=!1,it=!1,at=new U,ot=new V,st=new ir,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,z,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,B,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new __(P),ft.init(),sn=new wy(P,ft),pt=new a_(P,ft,e,sn),F=new Sy(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new b_(P),I=new ry,gt=new Cy(P,ft,F,I,pt,sn,mt),_t=new g_(N),vt=new pg(P),cn=new r_(P,vt),yt=new v_(P,vt,mt,cn),St=new S_(P,yt,vt,cn,mt),an=new x_(P,pt,gt),tn=new o_(I),wt=new ny(N,_t,ft,pt,cn,tn),Tt=new i2(N,I),Et=new sy,en=new py(ft),rn=new n_(N,_t,F,St,S,c),nn=new xy(N,St,pt),ln=new a2(P,mt,pt,F),on=new i_(P,ft,mt),z=new y_(P,ft,mt),mt.programs=wt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(ie=new w_(C,t.width,t.height,o,r,i));let dn=new t2(N,P);function fn(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){Ct(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function B(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),St.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,H),dn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(s2===null&&(s2=new Ec(o2,16,16,k,_),s2.name=`DFG_LUT`,s2.minFilter=s,s2.magFilter=s,s2.wrapS=wu,s2.wrapT=wu,s2.generateMipmaps=!1,s2.needsUpdate=!0),s2)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}iv.upload(P,er(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(iv.upload(P,er(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=z).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function H(){vn.stop()}function _n(){vn.start()}let vn=new fg;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=iv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?vn.stop():vn.start()},dn.addEventListener(`sessionstart`,H),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,bt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&rn.render(e),xn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},l2={menu:{bpm:74,root:38,riff:[0,null,null,null,7,null,null,8,null,null,5,null,null,null,7,null],bass:[0,0,-4,-5],lead:[12,null,null,null,null,13,null,17,null,null,19,null,null,null,null,null,20,null,19,null,17,null,null,13,null,null,12,null,null,null,null,null],soft:1},village:{bpm:104,root:38,riff:[0,null,7,null,8,7,null,5,null,7,null,1,0,null,5,null],bass:[0,0,1,-4],lead:[null,null,null,null,19,null,20,19,null,17,null,13,null,null,12,null,null,null,null,null,17,null,19,null,20,null,24,null,19,null,null,null],soft:1,drum:1},fight:{bpm:132,root:38,riff:[0,0,7,0,8,0,7,5,0,0,7,0,12,8,7,5],bass:[0,0,1,-2],lead:[12,null,null,13,null,null,17,null,19,null,20,19,17,null,13,null,12,null,null,19,null,null,24,null,20,null,19,null,17,13,12,null],soft:1,drum:1},forest:{bpm:92,root:40,riff:[0,null,null,3,null,7,null,null,10,null,7,null,3,null,5,null],bass:[0,0,-2,3],lead:[12,null,null,15,null,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,null,12,null,null,10,null,12,null,null,null,null,null],soft:1,drum:1},river:{bpm:98,root:37,riff:[0,null,7,3,null,7,0,null,8,null,7,3,null,5,3,null],bass:[0,-4,3,-2],lead:[null,null,15,null,14,null,12,null,null,null,19,null,null,null,20,null,19,null,15,null,null,null,14,null,12,null,null,null,null,null,null,null],soft:1,drum:1},market:{bpm:112,root:38,riff:[0,null,4,5,null,7,null,8,7,null,5,4,null,1,0,null],bass:[0,1,0,-2],lead:[12,null,13,16,null,17,null,16,13,null,12,null,null,null,19,null,20,null,19,17,null,16,null,13,16,null,12,null,null,null,null,null],soft:1,drum:1},snow:{bpm:80,root:42,riff:[0,null,null,null,5,null,7,null,null,null,12,null,7,null,null,null],bass:[0,-5,-3,-7],lead:[null,null,12,null,null,null,14,null,17,null,null,null,19,null,null,null,24,null,null,21,null,null,19,null,17,null,14,null,12,null,null,null],soft:1},cave:{bpm:86,root:35,riff:[0,null,null,6,null,null,5,null,null,1,null,null,0,null,null,null],bass:[0,0,1,6],lead:[null,null,null,null,13,null,null,null,12,null,null,18,null,null,null,null,17,null,null,null,13,null,null,12,null,null,null,null,6,null,null,null],soft:1,drum:1},desert:{bpm:108,root:40,riff:[0,null,1,4,null,5,4,1,0,null,7,null,8,7,5,4],bass:[0,1,0,-2],lead:[12,null,13,null,16,17,16,null,13,null,12,null,null,null,null,null,19,null,20,19,17,null,16,null,17,16,13,null,12,null,null,null],soft:1,drum:1},storm:{bpm:122,root:38,riff:[0,null,7,0,null,10,7,null,0,null,7,0,12,null,10,7],bass:[0,-4,-2,3],lead:[12,null,null,null,15,null,17,null,19,null,null,null,null,null,null,null,22,null,null,20,null,null,19,null,17,null,15,null,14,null,12,null],soft:1,drum:1},lord:{bpm:152,root:33,riff:[0,0,0,12,0,0,11,0,0,8,0,0,7,0,6,1],bass:[0,1,-2,-4],lead:[12,null,null,13,null,null,12,null,19,null,null,18,null,null,19,null,24,null,23,null,20,null,19,null,17,null,13,null,12,null,null,null],drum:1},boss:{bpm:142,root:35,riff:[0,0,12,0,1,0,0,8,0,0,7,0,5,7,8,1],bass:[0,0,1,-4],lead:[12,null,13,null,12,null,8,null,7,null,null,null,null,null,null,null,19,null,20,null,19,null,17,null,13,null,12,null,null,null,13,null],drum:1}},u2=class{out;c;amp;cab;song=null;name=``;n=0;next=0;noise;muted=!1;loud=1;level=0;rush=1;constructor(e,t){this.c=e,this.out=e.createGain(),this.out.gain.value=0,this.out.connect(t),this.amp=e.createWaveShaper();let n=new Float32Array(1024);for(let e=0;e<1024;e++){let t=e/511.5-1;n[e]=Math.tanh(t*9)*.6}this.amp.curve=n,this.cab=e.createBiquadFilter(),this.cab.type=`lowpass`,this.cab.frequency.value=2600,this.cab.Q.value=.9;let r=e.createGain();r.gain.value=.2,this.amp.connect(this.cab).connect(r).connect(this.out),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}volume(e){this.loud=e,this.muted=e<=0,this.fade()}fade(){this.out.gain.setTargetAtTime(this.level*this.loud,this.c.currentTime,.25)}start(e,t){e!==this.name&&(this.name=e,this.song=l2[e]??null,this.n=0,this.next=this.c.currentTime+.1),this.level=t,this.fade()}tick(){let e=this.song;if(!e||this.muted){this.next=this.c.currentTime+.05;return}this.next<this.c.currentTime-.3&&(this.next=this.c.currentTime+.05);let t=60/e.bpm/this.rush/4;for(;this.next<this.c.currentTime+.25;)this.step(e,this.n++,this.next,t),this.next+=t}step(e,t,n,r){let i=Math.floor(t/16),a=t%16,o=e.root+e.bass[Math.floor(i/2)%e.bass.length],s=e=>440*2**((e-69)/12),c=e.riff[a],l=r*(e.riff[(a+1)%16]===null?1.7:.85);if(c!=null){if(e.soft)this.pluck(s(e.root+12+c),n,.42,.16),a%8==0&&this.pluck(s(o),n,.7,.16);else for(let e of[0,7,12])this.saw(s(o+c+e),n,l,.34)}(a%4==0||a===10)&&this.bass(s(o-12+(a===10?7:0)),n,r*2.2),e.drum===1?((a===0||a===6||a===10)&&this.kick(n),[3,4,7,11,12,14].includes(a)&&this.tap(n,a%4==0?.3:.17,a%3?290:210),a%2==0&&this.hat(n,.03)):e.drum===2?(a%4==0&&this.kick(n),(a===4||a===12)&&this.snare(n,.7),a%4==2?this.hat(n,.09):a%2&&this.hat(n,.03)):((a===0||a===8||a===10&&i%2)&&this.kick(n),(a===4||a===12)&&this.snare(n),a%2==0&&this.hat(n,a%4==2?.09:.05)),i%4==3&&a>12&&this.snare(n,.5);let u=e.lead.length&&i%4>1?e.lead[t%e.lead.length]:null;u!=null&&(e.soft?this.flute(s(e.root+12+u),n,r*2.2):this.lead(s(e.root+12+u),n,r*1.8))}env(e,t,n,r){let i=this.c.createGain();return i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+.006),i.gain.setTargetAtTime(1e-4,e+t*.55,t*.2),i.connect(r),i}osc(e,t,n,r,i,a=0){let o=this.c.createOscillator();return o.type=e,o.frequency.value=t,o.detune.value=a,o.connect(i),o.start(n),o.stop(n+r*1.6),o}saw(e,t,n,r){let i=this.env(t,n,r,this.amp);this.osc(`sawtooth`,e,t,n,i,-6),this.osc(`sawtooth`,e,t,n,i,7)}bass(e,t,n){let r=this.env(t,n,.26,this.out);this.osc(`triangle`,e,t,n,r)}pluck(e,t,n,r){let i=this.c.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(r,t+.004),i.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(this.out),this.osc(`triangle`,e,t,n,i),this.osc(`sawtooth`,e*2,t,n*.3,this.env(t,n*.2,r*.16,this.out))}flute(e,t,n){let r=this.env(t,n,.1,this.out);this.osc(`sine`,e,t,n,r),this.osc(`triangle`,e,t,n,r,6)}tap(e,t,n){let r=this.osc(`sine`,n,e,.12,this.env(e,.12,t,this.out));r.frequency.setValueAtTime(n*1.35,e),r.frequency.exponentialRampToValueAtTime(n,e+.05)}lead(e,t,n){let r=this.env(t,n,.055,this.out);this.osc(`square`,e,t,n,r,4),this.osc(`sawtooth`,e,t,n,r,-5)}kick(e){let t=this.env(e,.2,.75,this.out),n=this.osc(`sine`,120,e,.2,t);n.frequency.setValueAtTime(130,e),n.frequency.exponentialRampToValueAtTime(42,e+.12)}hiss(e,t,n,r,i){let a=this.c.createBufferSource(),o=this.c.createBiquadFilter();a.buffer=this.noise,o.type=r,o.frequency.value=i,a.connect(o).connect(this.env(e,t,n,this.out)),a.start(e,Math.random()*.5),a.stop(e+t*1.6)}snare(e,t=1){this.hiss(e,.16,.34*t,`bandpass`,1900),this.osc(`triangle`,190,e,.09,this.env(e,.09,.3*t,this.out))}hat(e,t){this.hiss(e,.05,t,`highpass`,7500)}},d2=[[560,.6,.03,.7,.3],[230,.6,.11,.5,.9]],f2=class{c=null;out;mouth;master;noise;bed;tint;roar;band=null;vol={music:2,effects:3,voices:3};held=!1;beat=0;unlock(){if(this.c)this.c.state===`suspended`&&!this.held&&this.c.resume();else try{let e=this.c=new AudioContext;this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=6,this.master.connect(t).connect(e.destination),this.out=e.createGain(),this.out.connect(this.master),this.mouth=e.createGain(),this.mouth.connect(this.master),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=(t,n)=>{let r=e.createBufferSource();r.buffer=this.noise,r.loop=!0;let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=t,i.Q.value=n;let a=e.createGain();return a.gain.value=0,r.connect(i).connect(a).connect(this.out),r.start(0,Math.random()*2),[a,i]};[this.bed,this.tint]=r(500,.5),[this.roar]=r(950,.8),this.band=new u2(e,this.master),this.set(this.vol)}catch{this.c=null}}set(e){if(this.vol={...e},this.c){let t=this.c.currentTime;this.out.gain.setTargetAtTime(e.effects/3,t,.05),this.mouth.gain.setTargetAtTime(e.voices/3,t,.05),this.band?.volume(e.music/3)}}hold(e){this.held=e,this.c&&(e?this.c.suspend():this.c.resume())}mood(e,t,n){if(!this.c)return;let r=this.c.currentTime,[i,a,o,s,c]=d2[e];this.tint.frequency.setTargetAtTime(i,r,.4),this.tint.Q.setTargetAtTime(a,r,.4),this.bed.gain.setTargetAtTime(n?o*(1-s*.5+s*.5*Math.sin(r*c*2.2)+.12*Math.sin(r*3.7)):0,r,.3),this.roar.gain.setTargetAtTime(n&&e===4?.15*t*t:0,r,.25)}heart(e,t){if(!e||!this.c||this.c.state!==`running`)this.beat=0;else if(this.beat-=t,this.beat<=0){this.beat=.8;let e=this.c.currentTime;this.tone(e,.16,.42,66,40),this.tone(e+.17,.2,.32,58,36),this.tone(e,.75,.03,98,132,`sawtooth`)}}hiss(e,t,n,r,i,a,o=.8){let s=this.c,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.noise,l.type=r,l.Q.value=o,l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(Math.max(30,a),e+t),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(n,e+Math.min(.02,t*.2)),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(l).connect(u).connect(this.out),c.start(e,Math.random()*2),c.stop(e+t+.02)}tone(e,t,n,r,i,a=`sine`){let o=this.c,s=o.createOscillator(),c=o.createGain();s.type=a,s.frequency.setValueAtTime(r,e),s.frequency.exponentialRampToValueAtTime(i,e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(n,e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c).connect(this.out),s.start(e),s.stop(e+t+.02)}voice(e,t){let n=this.c;if(!n||n.state!==`running`)return;let r=n.currentTime+.004,[i,a,o,s,c]={light:[.13,1.25,.16,700,1250],heavy:[.27,.8,.24,780,1200],pain:[.24,.62,.22,620,1050],win:[.62,1.3,.2,820,1500],roar:[.85,.72,.3,640,1100]}[t],l=150*e*(.93+Math.random()*.14),u=e>1.2?1.18:.94,d=n.createOscillator(),f=n.createGain(),p=n.createBufferSource(),m=n.createGain();d.type=`sawtooth`,d.frequency.setValueAtTime(l*(t===`pain`?1.35:1),r),d.frequency.exponentialRampToValueAtTime(l*a,r+i),p.buffer=this.noise,m.gain.value=.14,f.gain.setValueAtTime(1e-4,r),f.gain.exponentialRampToValueAtTime(o,r+.018),f.gain.setTargetAtTime(1e-4,r+i*.5,i*.18),p.connect(m);for(let[e,t]of[[s*u,1],[c*u,.6],[2500*u,.25]]){let r=n.createBiquadFilter(),i=n.createGain();r.type=`bandpass`,r.frequency.value=e,r.Q.value=6,i.gain.value=t*2.4,d.connect(r),m.connect(r),r.connect(i).connect(f)}f.connect(this.mouth),d.start(r),d.stop(r+i+.25),p.start(r,Math.random()*2),p.stop(r+i+.25)}play(e,t=.6){let n=this.c;if(!n||n.state!==`running`)return;let r=n.currentTime+.004,i=.82+Math.random()*.36;t=Math.min(1.3,t);let a=(e,t,n)=>{for(let[a,o]of[[1,1],[1.51,.7],[2.32,.55],[3.17,.35],[4.6,.2]])this.tone(r,n*(1.1-.12*a),t*o,e*a*i,e*a*i*.995,`triangle`)};if(e===`whoosh`)this.hiss(r,.17,.24+.12*t,`bandpass`,900*i,3400*i,1.6),this.hiss(r+.03,.12,.12,`highpass`,5200,7800);else if(e===`slice`)this.hiss(r,.1,.5+.25*t,`bandpass`,4200*i,900,.9),this.tone(r,.14,.4+.4*t,160*i,44),this.tone(r,.09,.07,2600*i,1900,`triangle`);else if(e===`clash`)a(1450,.12,.5),this.hiss(r,.07,.6,`highpass`,4200,6500),this.tone(r,.12,.4,220,80);else if(e===`parry`)a(1980,.2,1.1),this.hiss(r,.1,.8,`highpass`,3600,7e3),this.tone(r,.3,.7,150,40);else if(e===`jump`)this.hiss(r,.16,.16,`bandpass`,500,1700,1.2);else if(e===`land`)this.tone(r,.1,.25*t,120,50),this.hiss(r,.08,.18*t,`lowpass`,900,200);else if(e===`step`)this.hiss(r,.05,.05,`bandpass`,900*i,400,1.2),this.tone(r,.04,.05,130*i,70);else if(e===`dash`)this.hiss(r,.26,.34,`bandpass`,420,3e3,1.1),this.tone(r,.18,.18,90,210);else if(e===`dodge`)this.tone(r,.3,.13,740,1480,`triangle`),this.hiss(r,.35,.2,`bandpass`,3e3,700,1.6);else if(e===`warn`)this.tone(r,.16,.12,1250,1300,`triangle`),this.tone(r,.16,.07,1880,1890,`triangle`);else if(e===`danger`)this.tone(r,.32,.2,196,185,`sawtooth`),this.tone(r,.32,.16,277,262,`sawtooth`);else if(e===`arrow`)this.hiss(r,.22,.24,`bandpass`,2600,900,3),this.tone(r,.07,.3,300,110,`triangle`);else if(e===`feathers`){for(let e=0;e<7;e++)this.hiss(r+e*.045,.1,.11,`bandpass`,700+Math.random()*900,400,1.4);this.tone(r,.55,.2,180,45)}else if(e===`power`)this.tone(r,.62,.4,70,330,`sawtooth`),this.hiss(r,.62,.35,`bandpass`,260,3600,1);else if(e===`burst`)this.tone(r,.9,1,130,25),this.hiss(r,.7,.8,`bandpass`,2600,160,.6),a(620,.09,1.2);else if(e===`warp`)this.hiss(r,.14,.4,`bandpass`,3800,700,1.4),this.tone(r,.1,.16,900,240,`triangle`);else if(e===`orb`)for(let[e,t]of[[523,0],[784,.07],[1047,.14]])this.tone(r+t,.35,.12,e,e,`triangle`);else if(e===`shrine`){for(let[e,t]of[[294,0],[440,.12],[587,.24],[622,.36]])this.tone(r+t,1.3,.13,e,e*.999,`triangle`);this.hiss(r,.6,.12,`bandpass`,500,2200)}else if(e===`gong`){for(let[e,t]of[[62,.7],[93,.4],[131,.3],[187,.2],[262,.13],[371,.09],[533,.05]])this.tone(r,3.6-e/220,t,e*1.02,e);this.hiss(r,1.6,.16,`bandpass`,900,260)}else if(e===`slam`){this.tone(r,.7,1,100,24),this.hiss(r,.45,.75,`lowpass`,1600,90);for(let e=0;e<6;e++)this.hiss(r+.05+Math.random()*.3,.08,.3,`bandpass`,500+Math.random()*1200,300,1.4)}else if(e===`crash`){this.tone(r,.4,.9,110,30);for(let e=0;e<9;e++)this.tone(r+e*.035,.07,.26,380+Math.random()*420,170,`triangle`),this.hiss(r+e*.035,.07,.4,`bandpass`,900+Math.random()*1e3,400,2)}else if(e===`gate`){for(let e=0;e<5;e++)this.tone(r+e*.16,.2,.16,90+Math.random()*50,70,`sawtooth`);this.tone(r+.9,.5,.8,80,30)}else if(e===`fall`)this.hiss(r,.8,.45,`bandpass`,1800,200,.8);else if(e===`thunder`)this.hiss(r,.09,.9,`highpass`,2600,6e3),this.hiss(r+.03,.8,.6,`lowpass`,1500,90),this.tone(r,.5,.6,90,30);else if(e===`evolve`){for(let[e,t]of[[147,0],[220,.25],[294,.5],[440,.75],[587,1],[880,1.25]])this.tone(r+t,1.8-t*.5,.15,e,e*1.003,`triangle`);this.tone(r,1.3,.35,50,210,`sawtooth`),this.hiss(r,1.3,.35,`bandpass`,250,4200,1),this.tone(r+1.28,1,.9,130,26)}else e===`gas`?this.hiss(r,.9,.35,`bandpass`,1800,420,1.3):e===`click`?this.tone(r,.06,.12,420,640,`triangle`):e===`good`?(this.tone(r,.12,.14,660,660,`triangle`),this.tone(r+.09,.2,.14,990,990,`triangle`)):e===`bad`?this.tone(r,.2,.12,220,140,`triangle`):e===`cut`&&this.hiss(r,.22,.15,`bandpass`,3e3,400,1)}},p2=[{id:`kage`,name:`Kage`,title:`The gold blade`,about:`Strong and steady. Wears the clan's old armour.`,weapon:`katana`,hands:`one`,damage:13,quick:1,reach:1.95,run:6,hp:115,power:`wave`,powerName:`Crow Wave`,color:0xffc23a,voice:.9,look:{who:`kenji`,sex:`male`,scale:1.02,main:2434605,trim:0xd9a52c,plate:0xc8942a,dark:1710624,top:0,mask:1,hair:723469,bun:!0,shoulder:0xd8a22c,guards:0xd8a22c,sheath:3809090,rim:0xffc65a,cloth:[`sash`],clothColor:1710624}},{id:`tetsu`,name:`Tetsu`,title:`The iron claw`,about:`Very fast, short reach. Fights with iron claws.`,weapon:`claws`,hands:`two`,damage:9.5,quick:1.18,reach:1.7,run:6.4,hp:100,power:`chain`,powerName:`Nine Shadows`,color:0xdfe6f2,voice:.75,look:{who:`zed`,sex:`male`,scale:1.03,main:3356223,trim:0x9aa3b2,plate:5001564,dark:2500655,top:1,mask:2,guards:4869720,spikes:!0,buckle:!0,rim:0xc8d8f0,cloth:[`ribbons`,`sash`],clothColor:3816775}},{id:`yuki`,name:`Yuki`,title:`The winter sword`,about:`The longest sword. Slow, but nothing gets close.`,weapon:`long`,hands:`one`,damage:14,quick:.92,reach:2.35,run:5.9,hp:105,power:`ring`,powerName:`Winter Circle`,color:0x9fdcff,voice:1,look:{who:`arjun`,sex:`male`,scale:1,main:2764858,trim:5857387,plate:0xb3201c,dark:2040619,top:2,mask:1,hood:2106411,straps:!0,guards:3812392,sheath:2366492,rim:0x9fd0ff,cloth:[`ribbons`,`sash`],clothColor:0xb3201c}},{id:`suzu`,name:`Suzu`,title:`The moon walker`,about:`Light and quick. Her blade shines like the moon.`,weapon:`moon`,hands:`one`,damage:11,quick:1.12,reach:1.95,run:6.5,hp:95,power:`chain`,powerName:`Moonstep`,color:0xb9a8ff,voice:1.6,look:{who:`mei`,sex:`female`,scale:.99,main:3752026,trim:0xc3cbe6,plate:8358315,dark:1711403,top:1,mask:1,hood:4410216,shoulder:3752026,sheath:2892856,rim:0xbcd0ff,cloth:[`robe`],clothColor:3488853}},{id:`ren`,name:`Ren`,title:`The twin ember`,about:`Two burning blades and the fastest combo.`,weapon:`twin`,hands:`two`,damage:10,quick:1.12,reach:1.8,run:6.2,hp:100,power:`ring`,powerName:`Ember Storm`,color:0xff6a35,voice:.95,look:{who:`bruno`,sex:`male`,scale:1.02,main:2827559,trim:8218197,plate:6967622,dark:2038300,top:2,mask:1,hood:2761510,shoulder:9278622,straps:!0,guards:2893091,sheath:2826268,eyes:0xffb060,rim:0xff8a4a,cloth:[`coat`,`scarf`],clothColor:2761253}}],m2={sword:{name:`Bandit`,hp:38,run:3.6,damage:11,reach:2,weapon:`sabre`,radius:.4,voice:.85,xp:8,look:{who:`zed`,sex:`male`,scale:.99,main:4861734,trim:8014384,plate:8202782,dark:2300440,top:1,mask:1,hat:!0,rim:0xff6a3a,cloth:[`sash`],clothColor:8202782}},archer:{name:`Bandit archer`,hp:26,run:3.4,damage:10,reach:14,weapon:`bow`,radius:.4,voice:1.05,xp:8,look:{who:`arjun`,sex:`male`,scale:.96,main:3882284,trim:6972736,plate:5067062,dark:2105112,top:2,mask:2,straps:!0,sheath:3811868,rim:0xff6a3a,cloth:[`scarf`],clothColor:8006687}},brute:{name:`Brute`,hp:105,run:2.7,damage:22,reach:2.4,weapon:`club`,radius:.55,voice:.6,xp:18,look:{who:`goran`,sex:`male`,scale:1.14,main:3812136,trim:9067060,plate:5978666,dark:1971732,top:3,mask:1,shoulder:4866112,guards:4866112,rim:0xff6a3a,cloth:[`sash`],clothColor:6957598}},ganzo:{name:`Ganzo, the bandit chief`,hp:430,run:3.4,damage:17,reach:2.7,weapon:`cleaver`,radius:.62,voice:.52,xp:60,trick:`chief`,moves:[[`cut`,`heavy`,`cut`,`charge`],[`cut`,`heavy`,`cut`,`charge`]],tip:`Dash away from the red flash, then strike`,look:{who:`vargo`,sex:`male`,scale:1.22,main:3350558,trim:0xb0492a,plate:8003350,dark:1708561,top:3,mask:0,hair:5919566,shoulder:8003350,guards:4142644,rim:0xff5a2a,eyes:0xffc070,cloth:[`coat`,`sash`],clothColor:5904916}},guard:{name:`Shield guard`,hp:52,run:3.1,damage:12,reach:2.4,weapon:`shield`,radius:.45,voice:.8,xp:14,blocks:!0,look:{who:`goran`,sex:`male`,scale:1.02,main:3816e3,trim:9080728,plate:5988458,dark:1842208,top:0,mask:1,shoulder:6975352,guards:6975352,rim:0xff6a3a,cloth:[`sash`],clothColor:6957598}},ninja:{name:`Shadow ninja`,hp:34,run:5.4,damage:11,reach:1.9,weapon:`sabre`,radius:.38,voice:1.1,xp:14,tempo:.78,look:{who:`arjun`,sex:`male`,scale:.97,main:2367534,trim:5917304,plate:5910410,dark:1380892,top:1,mask:2,hood:1906982,eyes:0xb06bff,rim:0xb06bff,cloth:[`scarf`],clothColor:5910410}},bearer:{name:`Banner guard`,hp:70,run:2.6,damage:13,reach:2.4,weapon:`spear`,radius:.45,voice:.75,xp:16,look:{who:`goran`,sex:`male`,scale:1.06,main:6965796,trim:0xd8a22c,plate:9054742,dark:2759698,top:0,mask:1,hat:!0,shoulder:0xa87424,rim:0xffb45a,cloth:[`sash`,`ribbons`],clothColor:0xb3301c}},hayame:{name:`Hayame, the archer master`,hp:420,run:4.6,damage:13,reach:2,weapon:`bow`,radius:.45,voice:1.5,xp:80,trick:`archer`,keep:9,tip:`Tap block just before the arrows land: they fly back`,moves:[[`volley`,`volley`,`blink`],[`volley`,`blink`,`volley`,`volley`]],look:{who:`tara`,sex:`female`,scale:1.05,main:9056036,trim:0xe8d8a0,plate:3820074,dark:1841172,top:2,mask:1,hair:1709074,shoulder:4876858,guards:4876858,straps:!0,eyes:0xc8ff7a,rim:0xb8ff8a,cloth:[`ribbons`,`coat`],clothColor:0xb8b09a}},doran:{name:`Doran, the spear captain`,hp:340,run:3.6,damage:13,reach:2.9,weapon:`spear`,radius:.55,voice:.7,xp:90,trick:`guard`,tip:`His guard is closed. Parry the gold flash to open it`,moves:[[`cut`,`cut`,`charge`],[`cut`,`heavy`,`cut`,`charge`]],look:{who:`goran`,sex:`male`,scale:1.16,main:2372682,trim:0x9ab4d0,plate:4156058,dark:1317928,top:0,mask:0,hat:!0,shoulder:4880552,guards:4880552,eyes:9097471,rim:9097471,cloth:[`coat`,`sash`],clothColor:2046554}},miasma:{name:`Miasma, the poison dancer`,hp:460,run:5,damage:13,reach:2.1,weapon:`twin`,radius:.42,voice:1.7,xp:100,tempo:.86,trick:`poison`,tip:`Stay out of the green clouds and strike after her dance`,moves:[[`gas`,`cut`,`blink`,`cut`],[`gas`,`cut`,`gas`,`blink`,`cut`]],look:{who:`mei`,sex:`female`,scale:1.04,main:3810128,trim:9101402,plate:6958986,dark:1839654,top:1,mask:1,hair:1183254,guards:4860522,eyes:0x9aff5a,rim:0x9aff6a,cloth:[`robe`,`ribbons`,`sash`],clothColor:5909114}},tetsujin:{name:`Tetsujin, the iron giant`,hp:560,run:2.6,damage:21,reach:3,weapon:`club`,radius:.8,voice:.42,xp:120,tempo:1.15,trick:`iron`,tip:`Iron in front, nothing behind. Dash past and cut his back`,moves:[[`heavy`,`cut`,`charge`],[`heavy`,`charge`,`heavy`,`cut`]],look:{who:`goran`,sex:`male`,scale:1.42,main:4869718,trim:0xc87a3a,plate:6975608,dark:2369067,top:0,mask:2,shoulder:9080984,spikes:!0,guards:9080984,buckle:!0,eyes:0xff8a3a,rim:0xffa86a,cloth:[`sash`],clothColor:8010268}},monka:{name:`The twin monks`,hp:300,run:4,damage:15,reach:2.6,weapon:`staff`,radius:.48,voice:.7,xp:70,trick:`twins`,tip:`Side by side they shield each other. Pull one away`,moves:[[`cut`,`heavy`,`charge`],[`cut`,`charge`,`heavy`]],look:{who:`bruno`,sex:`male`,scale:1.1,main:0xc8702a,trim:0xffd27a,plate:9054746,dark:3809300,top:1,mask:0,guards:0xa87424,eyes:0xffd27a,rim:0xffd27a,cloth:[`robe`,`sash`],clothColor:0xc05a20}},monkb:{name:`The twin monks`,hp:300,run:4,damage:15,reach:2.6,weapon:`staff`,radius:.48,voice:.6,xp:70,trick:`twins`,moves:[[`cut`,`charge`,`heavy`],[`heavy`,`cut`,`charge`]],look:{who:`zed`,sex:`male`,scale:1.1,main:2775690,trim:0xbfe6ff,plate:2046554,dark:1318956,top:1,mask:0,guards:6983856,eyes:0x9fe0ff,rim:0x9fe0ff,cloth:[`robe`,`sash`],clothColor:2775690}},rask:{name:`Rask, the pirate gunner`,hp:560,run:4.2,damage:9,reach:2.2,weapon:`gun`,radius:.52,voice:.62,xp:130,trick:`gunner`,keep:8,tip:`Block or dash five shots, then strike while he reloads`,moves:[[`gun`,`heavy`,`blink`],[`gun`,`charge`,`blink`,`gun`]],look:{who:`vargo`,sex:`male`,scale:1.14,main:2046532,trim:0xd8a22c,plate:9054754,dark:1316892,top:2,mask:0,hair:2759186,hat:!0,straps:!0,guards:3811868,eyes:0xffd27a,rim:8052960,cloth:[`coat`,`sash`,`scarf`],clothColor:2050644}},mugen:{name:`Mugen, master of shadow clones`,hp:480,run:4.8,damage:14,reach:2.1,weapon:`sabre`,radius:.44,voice:.9,xp:140,tempo:.88,trick:`clones`,tip:`Only the real one has a shadow on the ground`,moves:[[`split`,`cut`,`cut`,`cut`],[`split`,`cut`,`cut`,`blink`,`cut`],[`split`,`cut`,`heavy`,`cut`]],look:{who:`arjun`,sex:`male`,scale:1.08,main:1713200,trim:5955808,plate:2054762,dark:922650,top:1,mask:1,hood:1317926,eyes:7008511,shoulder:2377818,rim:7008511,cloth:[`ribbons`,`coat`],clothColor:1454140}},kaan:{name:`Kaan, the banner lord`,hp:560,run:3.6,damage:18,reach:2.8,weapon:`cleaver`,radius:.6,voice:.55,xp:150,trick:`banner`,tip:`Nothing hurts him while his banner guards stand`,moves:[[`cut`,`heavy`,`charge`],[`heavy`,`cut`,`charge`],[`cut`,`heavy`,`heavy`,`charge`]],look:{who:`vargo`,sex:`male`,scale:1.24,main:9067044,trim:0xffc84a,plate:0xb3301c,dark:2759184,top:0,mask:1,hair:2759184,shoulder:0xd8a22c,guards:0xd8a22c,eyes:0xffd27a,rim:0xffc84a,cloth:[`coat`,`sash`,`ribbons`],clothColor:0xa82a18}},raijo:{name:`Raijo, the storm caller`,hp:540,run:4.2,damage:17,reach:2.6,weapon:`staff`,radius:.46,voice:.85,xp:160,trick:`storm`,keep:8,tip:`Leave the bright circles before the lightning. Then he is tired`,moves:[[`bolts`,`bolts`,`blink`],[`bolts`,`wave`,`bolts`,`blink`]],look:{who:`kenji`,sex:`male`,scale:1.12,main:2764650,trim:0xa0c0ff,plate:4865952,dark:1316410,top:1,mask:1,hair:0xd8dcf0,bun:!0,shoulder:5922752,guards:5922752,eyes:0xa0d0ff,rim:0xa0c8ff,cloth:[`robe`,`ribbons`,`scarf`],clothColor:3092352,glow:.7}},kuro:{name:`Kuro, the rival`,hp:540,run:5.4,damage:12,reach:2.2,weapon:`long`,radius:.44,voice:.95,xp:180,tempo:.82,chain:3,trick:`rival`,tip:`Three quick cuts. Parry them, then answer`,moves:[[`cut`,`blink`,`cut`,`wave`],[`cut`,`blink`,`cut`,`heavy`,`blink`]],look:{who:`kenji`,sex:`male`,scale:1.07,main:1184278,trim:0xc02020,plate:9049108,dark:657932,top:1,mask:1,hood:1052692,shoulder:2759198,guards:2759198,straps:!0,sheath:1314836,eyes:0xff3a2a,rim:0xff4a3a,cloth:[`ribbons`,`coat`,`scarf`],clothColor:0x9a1414,glow:.5}},kurogane:{name:`Kurogane, the warlord`,hp:1150,run:4.2,damage:19,reach:2.9,weapon:`blade`,radius:.62,voice:.48,xp:400,chain:2,trick:`lord`,tip:`Three parts: steel, storm and shadow. Use everything you know`,moves:[[`cut`,`heavy`,`cut`,`charge`],[`bolts`,`cut`,`wave`,`heavy`,`blink`],[`split`,`cut`,`wave`,`bolts`,`heavy`,`blink`]],look:{who:`goran`,sex:`male`,scale:1.32,main:1709080,trim:0xff5a20,plate:5903376,dark:920333,top:0,mask:1,shoulder:4856340,spikes:!0,guards:4856340,buckle:!0,eyes:0xff4a1a,rim:0xff5a2a,cloth:[`coat`,`sash`,`scarf`],clothColor:6951436,glow:1}}},h2=e=>p2.filter(t=>t.id!==e),g2=[{name:`Easy`,hurt:.6,parry:.3,orbs:.5,pace:1.25,together:1,extra:!1},{name:`Medium`,hurt:1,parry:.22,orbs:.3,pace:1,together:2,extra:!1},{name:`Hard`,hurt:1.45,parry:.14,orbs:.14,pace:.82,together:3,extra:!0}],_2=(e,t,n,r,i=3.1)=>({x:e,z:t,w:n,d:r,y1:i,kind:`house`}),v2={earth:[`#5a4a40`,`#443832`,`#6d5a4b`,`#3a302c`,`#7a6654`],stone:0xffffff,wood:0xffffff,tile:0xffffff,wall:6969932,sky:[1712435,263955],moon:1,hills:[`#2b3650`,`#141b2c`],fog:[2761776,.0115],hemi:[9414364,4860962,1.25],light:[0xbfd2ff,2.1],fill:0xffb98a,pit:[328710,0xbf2905,1],flames:!0,weather:`ember`,shine:0xffc27a,red:.45,jet:0,floor:`soil`},y2={n:0,theme:v2,band:{},hard:1,swords:[],path:[[0,17],[0,50],[0,58],[0,66.5],[0,75],[0,80],[0,86],[1,95],[0,102],[-1,110],[-2,120],[-13,128],[-20.6,128],[-27.5,128],[-36,128],[-46,128],[-60,128]],start:{x:0,z:-2,h:0},floors:[{x:0,z:22,w:26,d:60,y:0,kind:`earth`},{x:0,z:58.5,w:9,d:7,y:0,kind:`stone`},{x:0,z:66,w:5,d:4,y:1.3,kind:`wood`},{x:0,z:75,w:9,d:13,y:3.1,kind:`roof`,slope:.24},{x:1,z:91,w:9,d:12,y:3.5,kind:`roof`,slope:.24},{x:-1,z:106,w:9,d:11,y:3.1,kind:`roof`,slope:.24},{x:-2,z:127,w:30,d:32,y:0,kind:`stone`},{x:-32,z:128,w:30,d:11,y:0,kind:`stone`},{x:-63,z:128,w:32,d:32,y:0,kind:`stone`}],walls:[_2(-9.6,4,7,9),_2(9.6,6,7,10),_2(-9.6,17,7,10),_2(9.6,20,7,9),_2(-9.6,31,7,11),_2(9.6,33,7,10),_2(-9.6,45,7,9),_2(9.8,46,7,9),{x:-3.6,z:13,w:1.8,d:1.3,y1:1,kind:`crate`},{x:3.4,z:37,w:2,d:1.4,y1:1,kind:`crate`},{x:0,z:-8.4,w:26,d:1,y1:4,kind:`rock`},{x:-13.4,z:22,w:1,d:60,y1:4,kind:`none`},{x:13.4,z:22,w:1,d:60,y1:4,kind:`none`},_2(-10,144,14,4,3.4),_2(8,144,13,4,3.4),_2(14.4,127,4,26,3.4),{x:-1,z:143.4,w:6,d:1,y1:2.4,kind:`fence`},{x:0,z:110.6,w:40,d:1,y1:2,y0:-5,kind:`none`},{x:-10,z:113,w:12,d:1,y1:2.4,kind:`fence`},{x:9,z:113,w:10,d:1,y1:2.4,kind:`fence`},{x:-17,z:117.6,w:1,d:9.6,y1:2.4,kind:`fence`},{x:-17,z:138.4,w:1,d:9.6,y1:2.4,kind:`fence`},{x:-17,z:128,w:.8,d:11,y1:5,kind:`gate`,fight:3},{x:-32,z:122,w:30,d:1,y1:2,kind:`fence`},{x:-32,z:134,w:30,d:1,y1:2,kind:`fence`},{x:-63,z:111.6,w:34,d:1,y1:3,kind:`fence`},{x:-63,z:144.4,w:34,d:1,y1:3,kind:`fence`},{x:-79.4,z:128,w:1,d:34,y1:4,kind:`rock`},{x:-47,z:117,w:1,d:11,y1:3,kind:`fence`},{x:-47,z:139,w:1,d:11,y1:3,kind:`fence`}],fires:[{x:-24,z:128,w:1,d:11},{x:-31,z:128,w:1,d:11}],fights:[{at:{x:0,z:20,r:0},waves:[[{k:`sword`,x:.6,z:20,h:0,asleep:!0}]]},{at:{x:0,z:37,r:11},waves:[[{k:`sword`,x:-2,z:40,h:3.1},{k:`sword`,x:2.4,z:43,h:3.1}]]},{at:{x:0,z:89,r:12},waves:[[{k:`archer`,x:1,z:95,h:3.1,y:3.5},{k:`archer`,x:-1,z:110,h:3.1,y:3.1}]]},{at:{x:-2,z:125,r:9},waves:[[{k:`sword`,x:-5,z:132},{k:`sword`,x:2,z:134},{k:`sword`,x:7,z:129}],[{k:`sword`,x:-12,z:134},{k:`sword`,x:9,z:136},{k:`archer`,x:0,z:139}],[{k:`brute`,x:-4,z:137},{k:`sword`,x:8,z:133}]]},{at:{x:-38,z:128,r:9},waves:[[{k:`sword`,x:-39,z:126},{k:`sword`,x:-40,z:130},{k:`archer`,x:-44,z:128}]]},{at:{x:-60,z:128,r:9.5},waves:[[{k:`ganzo`,x:-67,z:128,h:1.57}]],door:{x:-46.8,z:128,w:1,d:12},end:!0}],shrines:[{x:0,z:48.5},{x:0,z:58.5},{x:-2,z:117},{x:-46.4,z:128}],orbs:[{x:3.4,z:30},{x:0,z:78,y:3.1},{x:8,z:118},{x:-20,z:131},{x:-46,z:125}],props:[[`torii`,0,50,6.4,4.6,0],[`torii`,-49.5,128,8.6,5.8,Math.PI/2],[`torii`,-1,114.2,6.6,4.4,0],...[[-5.4,9],[5.4,14],[-5.4,25],[5.4,27],[-5.4,38],[5.4,41],[-14,118],[9.6,120],[-14,137],[10,136],[-24,123.4],[-32,132.6],[-40,123.4]].map(([e,t])=>[`lamp`,e,t,Math.sign(e+(t>110?2:0))]),...[[-76,118],[-76,138],[-51,115],[-51,141]].map(([e,t])=>[`brazier`,e,t]),[`drum`,-78,124],[`drum`,-78,132],...[[-5.8,0],[5.9,28],[-12,121],[7.6,139],[-74,142],[-55,114]].map(([e,t])=>[`tree`,e,t]),...Array.from({length:46},(e,t)=>{let n=t*.618%1,r=t*.383%1,i=t%2?1:-1;return t<26?[`bamboo`,i*(14.6+n*3),r*50]:[`bamboo`,-18-n*28,t%2?120-r*2.4:136+r*2.4]}),...[[-3.8,13,.9,.9],[3.6,37,.8,1],[-6.2,26,0,1.2],[6.2,44,0,1.4],[-6.1,47,0,1.1],[11,124,0,1.6],[-15,141,0,1.8]].map(([e,t,n,r])=>[`fire`,e,t,n,r])],view:(e,t,n)=>t<110?0:e<-15||n?-Math.PI/2:0},b2=[{id:`own`,name:`Clan weapon`,about:`The weapon your master gave you.`,from:0,damage:1,quick:1,reach:0,effects:[]},{id:`fang`,name:`Ember Fang`,about:`Enemies keep burning after the cut.`,from:2,damage:1.06,quick:1,reach:0,effects:[`burn`],blade:{len:.8,w:.036,bend:.13,steel:0xff9a5a,glow:1.3,shine:0xff5a1a,grip:3806224,guard:9054740}},{id:`crows`,name:`Twin Crows`,about:`Two short swords. The fastest cuts of all.`,from:3,damage:.92,quick:1.2,reach:-.05,effects:[],blade:{len:.6,w:.03,bend:.06,steel:0xffe0a0,glow:.35,shine:0xffc23a,grip:1710626,guard:0xd8a22c,two:!0}},{id:`river`,name:`River Edge`,about:`Very long. Reaches enemies others cannot.`,from:4,damage:1.08,quick:.98,reach:.45,effects:[],blade:{len:1.18,w:.034,bend:.1,steel:0xc8f0ff,glow:.35,shine:3852512,grip:1325130,guard:8048864}},{id:`moth`,name:`Moth Wing`,about:`Every hit gives back a little health.`,from:5,damage:1.08,quick:1.06,reach:0,effects:[`heal`],blade:{len:.78,w:.05,bend:.2,steel:0xd8ffd0,glow:.5,shine:5955706,grip:2375722,guard:0xb8e08a}},{id:`frost`,name:`Frost Needle`,about:`Slows down everyone it touches.`,from:6,damage:1.12,quick:1.08,reach:.1,effects:[`frost`],blade:{len:.92,w:.022,bend:0,steel:0xe0f6ff,glow:.8,shine:6998271,grip:2767450,guard:0xd0e8ff}},{id:`thunder`,name:`Thunder Split`,about:`Every fourth hit jumps to other enemies.`,from:8,damage:1.16,quick:1.05,reach:.1,effects:[`spark`],blade:{len:.9,w:.036,bend:.03,steel:0xd0d8ff,glow:1.2,shine:5929727,grip:1842250,guard:9083647}},{id:`sun`,name:`Sun Cleaver`,about:`Slow and huge. Breaks every guard.`,from:9,damage:1.5,quick:.86,reach:.25,effects:[`break`],blade:{len:1.05,w:.1,bend:.12,steel:0xffd88a,glow:.7,shine:0xffa020,grip:4858896,guard:0xffc23a}},{id:`dawn`,name:`Dawnbreaker`,about:`Forged from the ember itself. Burns, heals and breaks guards.`,from:11,damage:1.4,quick:1.08,reach:.25,effects:[`burn`,`heal`,`break`],blade:{len:1,w:.046,bend:.08,steel:0xfff4d8,glow:1.6,shine:0xffd060,grip:6953492,guard:0xffe08a}}],x2={top:1,mask:1,straps:!0,bun:!1,hair:void 0,hat:!1,buckle:!1,spikes:!1,shoulder:void 0,eyes:void 0},S2=[{id:`own`,name:`Clan dress`,about:`The dress each student chose.`,from:0,look:{}},{id:`night`,name:`Night assassin`,about:`Black hood, black mask, red sash.`,from:0,look:{...x2,main:1645089,trim:4672344,plate:0xb01a1c,dark:1052950,hood:1316123,guards:2764087,sheath:1577754,rim:0xa8bcf0,cloth:[`ribbons`,`sash`],clothColor:0xb01a1c}},{id:`silent`,name:`Silent shadow`,about:`Wrapped from head to foot. Only the eyes shine.`,from:1,look:{...x2,mask:2,main:1842724,trim:3422274,plate:2369070,dark:1250329,hood:void 0,guards:2040362,sheath:1381658,eyes:0xe8f0ff,rim:0xc0d0ff,cloth:[`scarf`,`ribbons`,`sash`],clothColor:1381916}},{id:`crimson`,name:`Crimson assassin`,about:`A torn red coat over black armour.`,from:3,look:{...x2,top:2,main:4854294,trim:0xc8982e,plate:1839638,dark:1575950,hood:5903384,shoulder:2759198,guards:2759198,sheath:1707536,rim:0xff7a5a,cloth:[`coat`,`scarf`],clothColor:8001050}},{id:`snow`,name:`Snow fox`,about:`White on white. Good luck finding you.`,from:6,look:{...x2,main:0xb8c0cc,trim:0xe8eef6,plate:4881072,dark:5923440,hood:0xd0d8e2,guards:9082536,sheath:4870752,rim:0xd8ecff,cloth:[`ribbons`,`sash`,`scarf`],clothColor:4881072}},{id:`storm`,name:`Storm walker`,about:`Night blue, with lines that shine.`,from:9,look:{...x2,top:0,main:1449018,trim:6992127,plate:2767498,dark:922150,hood:1317428,shoulder:3096720,guards:3096720,sheath:1053738,eyes:9097471,rim:9093375,glow:.9,cloth:[`coat`,`ribbons`],clothColor:1845866}},{id:`king`,name:`Crow master`,about:`For the one who brought the clan home.`,from:12,look:{...x2,top:0,main:1315608,trim:0xffc840,plate:0xd8a22c,dark:789263,hood:1052436,shoulder:0xe8b434,guards:0xe8b434,sheath:1709072,eyes:0xffd060,rim:0xffd27a,glow:1,cloth:[`robe`,`scarf`,`ribbons`],clothColor:1512732}}],C2=[{id:`step`,name:`Shadow Step`,about:`Vanish, and strike each enemy from behind.`,from:5,color:0x9a7aff},{id:`bolt`,name:`Lightning Blades`,about:`Lightning jumps from enemy to enemy.`,from:7,color:6992127},{id:`dragon`,name:`Fire Dragon`,about:`A dragon of flame clears the way.`,from:9,color:0xff6a20},{id:`storm`,name:`Spirit Storm`,about:`Giant spirit swords fall on everything around you.`,from:10,color:0xffd060}],w2=[{name:`Student`,xp:0,hp:0,damage:1,about:``},{name:`Night Crow`,xp:90,hp:10,damage:1.08,about:`Steel plates. More health, stronger cuts.`},{name:`Storm Crow`,xp:750,hp:22,damage:1.17,about:`Shining eyes and a long scarf.`},{name:`Ember Crow`,xp:1900,hp:36,damage:1.28,about:`Your armour burns from inside.`},{name:`Spirit Crow`,xp:3300,hp:52,damage:1.42,about:`The wings of the first crow.`}],T2=e=>w2.reduce((t,n,r)=>e>=n.xp?r:t,0),E2={body:{name:`Health`,about:`+12 health`},blade:{name:`Blade`,about:`+5% damage`},breath:{name:`Breath`,about:`Power fills 12% faster`}},e4=e=>[1,1,2,2,3][e]??0,t4=[{name:`The burning village`,boss:`ganzo`,intro:[],end:[`Ganzo drops a black feather. It is still warm.`,`“They are not dead,” he laughs. “Kurogane took their shadows.”`,`So this is no longer revenge. {me} is going to bring them home.`],theme:{},band:{}},{name:`The bamboo forest`,boss:`hayame`,intro:[`The warm feather points north, into the bamboo.`,`Somebody is watching from between the stems.`],end:[`“One of your friends waits at the river,” Hayame says. “You will not like how.”`],theme:{floor:`moss`,earth:[`#4a4a38`,`#383a2a`,`#5e6244`,`#2e2e22`,`#777650`],sky:[1849914,266255],hills:[`#24443f`,`#12241f`],fog:[2046518,.02],hemi:[0x9fd8c0,2767394,1.3],light:[0xc8f0dc,1.9],fill:0x9ad87a,pit:[396556,1923656,.4],flames:!1,weather:`fly`,shine:0xd8ff8a,red:0},band:{main:3358762,trim:8030794,plate:5925418,dark:1712150,clothColor:4872738},plan:{wall:`grove`,cam:[6.4,8.2],land:!0,goals:`AhwBkXhF`,legend:{A:{fight:`sword,sword`},B:{fight:`sword,archer|sword,archer,archer`},F:{fight:`hayame`,r:10,door:`d`},k:{key:1},w:{sword:`fang`},X:{lock:`k`,task:`Find the key in the bamboo`},z:{sleeper:`sword`,h:0},y:{sleeper:`sword`,h:90},T:{prop:`torii`},r:{prop:`rock`,solid:1.1}},map:`
      ###########      
     ##.........##     
     #...........#     
     #.r.......r.#     
     #.....F.....#     
     #...........#     
     #...........#     
     ##.........##     
      #####d#####      
          #h#          
 ##########X########## 
 #.........T.........# 
 #.#######.#.#######.# 
 #.#o....#.#.#.....#.# 
 #.#####.#.#.#.###.#.# 
 #.....#.#.#.#.#k#...# 
 #####.#.###.#.#.###.# 
 #...#.#.....#.#...#.# 
 #.#.#.###.###.###.#.# 
 #.#.y.#.....#...#.#.# 
 #.#####.....###.#.#.# 
 #.#o..#..B..z...#...# 
 #.###.#.....#####.### 
 #...#.#.....#...#...# 
 ###.#.###.###.#.###.# 
 #...#...#.#...#...#.# 
 #.#####.#.#.#####.#.# 
 #...w.#...#.....#...# 
 #####.#####.###.##### 
     #...h.....#       
     ###.....###       
     #.........#       
     #....A....#       
     #.........#       
     ###.....###       
       ##.S.##         
        #####          `}},{name:`The river bridge`,boss:`doran`,intro:[`Rain. A long bridge, and below it a river that takes everything.`,`{lost} stands in the middle. The eyes are not {lost}’s eyes.`],end:[`The captain lowers his spear. “The night market sells everything. Even shadows.”`],theme:{floor:`soil`,sky:[2568767,659224],moon:.35,hills:[`#2a3846`,`#17212c`],fog:[2634559,.017],hemi:[0xa8bcd4,2764856,1.35],light:[0xc8d8ec,1.7],fill:0xffb070,pit:[660509,3103348,.55],flames:!1,weather:`rain`,shine:0xffc27a,red:0,wood:0xd8c0a8},band:{main:2767434,trim:8033450,plate:3103360,dark:1449512,clothColor:2771560},plan:{wall:`crag`,cam:[5.6,3],drop:-2.3,goals:`AhBstwhEhF`,legend:{A:{fight:`guard,sword`},B:{fight:`guard,sword|guard,archer,archer`},E:{fight:`lost0`,door:`e`,frees:0},F:{fight:`doran`,r:10,door:`d`},R:{move:[0,3,0,8]},L:{move:[4,0,0,7]},N:{move:[-4,0,0,8]},s:{hit:`lever`},t:{hit:`lever`},I:{need:`s`,kind:`wood`},J:{need:`t`,kind:`wood`},X:{lock:`st`,task:`Two levers lower the bridge. Ride the rafts`},z:{sleeper:`sword`,h:180},w:{sword:`crows`},l:{prop:`lamp`},p:{prop:`pine`},r:{prop:`rock`,solid:1.1}},map:`
          =======          
         =========         
         =========         
         ====F====         
         =========         
         =========         
          =======          
             d             
             h             
             =             
           =====           
          =======          
          =======          
          ===E===          
          =======          
          =======          
           =====           
             e             
             h             
             X             
             J             
             J             
  ..         J             
 .w..        I         ..  
 ....        I        .pl. 
  ..         I         ..  
           =====           
  ..      =======      ..  
 ....     =======     .z.. 
.....     ===B===     .....
..s..L    =======    N..t..
.l...     =======     .....
 ...       =====       ... 
             =             
                           
                           
                           
             R             
             =             
          r..h..p          
         ........r         
         .........         
         ....A....         
         .........         
          .......          
           p.S.p           `}},{name:`The night market`,boss:`miasma`,intro:[`A thousand lamps, and nobody behind the counters.`,`The air smells sweet. Too sweet.`],end:[`“He keeps the strong ones in the mountains,” Miasma whispers.`],theme:{floor:`cobble`,earth:[`#4a4048`,`#383038`,`#5f525c`,`#2c262e`,`#75656e`],stone:0xe8d0dc,sky:[3809084,788246],hills:[`#40264a`,`#22142c`],fog:[3285050,.014],hemi:[0xd0a8dc,4860464,1.3],light:[0xe0c8ff,1.7],fill:0xff8a5a,pit:[656910,8006250,.5],flames:!1,weather:`petal`,shine:0xff9a5a,red:.15},band:{main:3811912,trim:0xb07a3a,plate:8006234,dark:1840164,clothColor:9056090},plan:{wall:`house`,cam:[6.6,7.6],land:!0,goals:`AhBsCtuwXhF`,legend:{A:{fight:`ninja,sword`},B:{fight:`ninja,archer|ninja,ninja,sword`,r:6},C:{fight:`guard,ninja,archer|brute,ninja`,r:6},F:{fight:`miasma`,r:10,door:`d`},s:{hit:`lantern`},t:{hit:`lantern`},u:{hit:`lantern`},X:{lock:`stu`,task:`Strike the three red lanterns`},w:{sword:`river`},c:{prop:`stall`},l:{prop:`lamp`},z:{sleeper:`ninja`,h:0}},map:`
    ###########    
   ##.........##   
   #...........#   
   #...........#   
   #.....F.....#   
   #...........#   
   #...........#   
   ##.........##   
    #####d#####    
  #######h#######  
 ##......X......## 
 #................#
 #..###......###..#
 #s.###..C...###.t#
 #..###......###..#
 #.....c.....c....#
 ####.......l..####
 #..####..#####...#
 #..####..#####...#
 #..........o.#...#
 #..l...c.....#.z.#
 ###..#####...##..#
 ###..#####...##..#
 #....#####.......#
 #.w..#####..c....#
 #...........B....#
 ####..#####......#
 ####..#####..#####
 #........l....#   
 #.u.#####....##   
 #...#####.h..#    
 ##### ##...##     
      ##.....##    
      #.......#    
      #...A...#    
      #.......#    
      ##..S..##    
       #######     `}},{name:`The mountain pass`,boss:`tetsujin`,intro:[`Above the clouds the path is one cart wide.`,`Something heavy is walking up there. And {lost}, without a sound.`],end:[`The giant falls. Far below, a temple bell rings by itself.`],theme:{floor:`slab`,earth:[`#54504c`,`#3e3b39`,`#6a655f`,`#33302f`,`#837c74`],stone:0xdcd4cc,sky:[3686479,659488],moon:.8,hills:[`#3a4456`,`#222a38`],fog:[3752014,.016],hemi:[0xb8c8e4,3814446,1.35],light:[0xd8e4ff,2],fill:0xffb888,pit:[2765118,5595514,.8],flames:!1,weather:`dust`,shine:0xffb070,red:.05,jet:1},band:{main:4866618,trim:0x9a8a74,plate:6969924,dark:2367516,clothColor:5916210},plan:{wall:`crag`,cam:[6.4,4.4],rise:1.2,goals:`AwXhEYhF`,legend:{A:{fight:`brute,sword|guard,archer,sword`},E:{fight:`lost1`,frees:1,r:8},F:{fight:`tetsujin`,r:10,door:`d`,y:9},w:{sword:`moth`},X:{lock:`A`,y:2},Y:{lock:`E`,y:8},O:{roll:[-11,0,4.2,0],y:3},Q:{roll:[-12,0,3.6,0],y:9},V:{roll:[-12,0,3.6,1.8],y:9},p:{prop:`pine`}},map:`
 ############### 
 ###999999999### 
 ###999999999### 
 ###999999999### 
 ###9999F9999### 
 ###999999999### 
 ###999999999### 
 ###999999999### 
 #######d####### 
 #o999999999999# 
 #9999999999999Q 
 #h999999999999V 
 #Y%%%%%%%%%%%%# 
 #776666666666## 
 #666666666666## 
 #666666666666## 
 #66666E666666## 
 #666666666666## 
 #66666666666h## 
 %%%%%%%%%%%%5## 
 #3333333333344# 
 #333333333333O# 
 #33o3333333333# 
 #X%%%%%%%%%%%%# 
 #11......p...## 
 #............## 
 #......A.....## 
 #............## 
 #..........w.## 
 ###.......##### 
 #####...####    
     #hS#        
     ####        `}},{name:`The snow temple`,boss:`monka`,intro:[`Snow covers every footprint but yours.`,`Two monks guard the bell. They have never lost, because they have never been alone.`],end:[`The bell stops. Far away, a ship’s horn answers.`],theme:{floor:`snow`,earth:[`#c8d2e0`,`#b0bccd`,`#dfe7f2`,`#9fabbd`,`#f2f6fb`],stone:0xf0f4ff,wood:0xd0d0dc,tile:0xffffff,wall:8022626,sky:[3820134,791594],hills:[`#5a6c8a`,`#34435e`],fog:[4608876,.017],hemi:[0xd0e0ff,8029336,1.2],light:[0xdce8ff,1.6],fill:0xffa868,pit:[2766152,6256022,.7],flames:!1,weather:`snow`,shine:0xffc27a,red:0},band:{main:9082020,trim:0xd8e2f0,plate:4151930,dark:3818064,clothColor:3099242},plan:{wall:`hall`,cam:[6.8,6.8],goals:`AhwstuvBXhF`,legend:{A:{fight:`ninja,ninja|guard,archer,archer`},B:{fight:`guard,guard,ninja|brute,brute`,r:6},F:{fight:`monka+monkb`,r:10,door:`d`},w:{sword:`frost`},s:{hit:`bell`,order:1},t:{hit:`bell`,order:2},u:{hit:`bell`,order:3},v:{hit:`bell`,order:4},X:{lock:`stuv`,task:`Ring the bells: one lamp first, four lamps last`},l:{prop:`lamp`},p:{prop:`pine`}},map:`
    ###########    
   ##.........##   
   #...........#   
   #...........#   
   #.....F.....#   
   #...........#   
   #...........#   
   ##.........##   
    #####d#####    
        #h#        
 ########X#########
 #...~~~~.~~~~~...#
 #.u.~~~~~~~  ~.s.#
 #...~  ~~~~  ~...#
 #~~~~  ~~~~~~~~~~#
 #~~~~~~~~~~~~~~~~#
 #  ~~~~~~~~~~~~  #
 #  ~~~~~~B~~~~~  #
 #~~~~~~~~~~~~~~~~#
 #~~~~~~~~~~~  ~~~#
 #...~~  ~~~~  ~..#
 #.t.~~  ~~~~~~~v.#
 #...~~~~~~~~~~~..#
 ######~~~~~~######
      #l.h..#      
   ####..w..####   
   #p.........p#   
   #...........#   
   #.....A.....#   
   #...........#   
   #p.........p#   
   #####.S.#####   
       #####       `}},{name:`The harbour ships`,boss:`rask`,intro:[`Kurogane sends the shadows south by sea.`,`{lost} is on the last ship. So is a man with five shots.`],end:[`Rask’s map shows a cave under the cliffs. It is drawn in black.`],theme:{floor:`soil`,sky:[2047818,397852],hills:[`#264652`,`#142a34`],fog:[2046019,.014],hemi:[0x9fd0dc,3813416,1.35],light:[0xc8ecf4,1.9],fill:0xffa060,pit:[463900,3111562,.55],flames:!1,weather:`mist`,shine:0xffc27a,red:0,wood:0xe8d0b4},band:{main:2376266,trim:0xc8a050,plate:9056038,dark:1318434,clothColor:9056038},plan:{wall:`hall`,cam:[6.8,3.4],drop:-2.9,ground:`wood`,rise:1.4,turns:[[0,0,33,7,90]],goals:`AhBkEXhF`,ships:[[1,1,9,7],[14,1,20,7],[26,1,32,7]],legend:{A:{fight:`sword,sword,archer`},B:{fight:`guard,archer,archer|brute,sword,sword`,r:9},E:{fight:`lost2`,frees:2,r:9,door:`e`},F:{fight:`rask`,r:11,door:`d`},G:{lock:`A`},R:{move:[-2,0,0,6]},k:{key:1,y:5},X:{lock:`kE`,task:`The captain keeps the key at the top of the mast`},c:{prop:`crate`,solid:1},m:{prop:`mast`},l:{prop:`lamp`}},map:`
                                     
  =======     =======     k4321==    
 =========    ==m====     ===m===    
 =========    =======     ==c====    
 =========    =======     =======    
 ====F====dhX====E===eh  R===B===G.. 
 =========    =======     =======  . 
 =========    ==c====     c====c=  h 
  =======     =======     =======  . 
                                 ..l..
                                 .....
                                 ..A..
                                 .....
                                 c...c
                                   . 
                                     
                                   . 
                                 .....
                                 ..S.. `}},{name:`The cave shrine`,boss:`mugen`,intro:[`No moon down here. Only the stones are shining.`,`Count the shadows, not the men.`],end:[`Mugen’s last clone looks at you with your own face, and is gone.`],theme:{floor:`vein`,earth:[`#4c5160`,`#383c49`,`#636a7c`,`#2c2f39`,`#7a8297`],stone:0x9aa4c0,sky:[526866,131848],moon:0,hills:null,fog:[1057327,.02],hemi:[0x9ad0ea,3816028,2.1],light:[0xb8e8ff,2.3],fill:8018687,pit:[132618,0xf6a7a,.6],flames:!1,weather:`spark`,shine:5959935,red:0,jet:1},band:{main:2042422,trim:4890800,plate:2050650,dark:1054238,clothColor:1724512,rim:7008511},plan:{wall:`crag`,cam:[5.4,6.2],goals:`AqmkwMQrXBhF`,legend:{A:{fight:`ninja,ninja,sword`},B:{fight:`brute,ninja,ninja|guard,guard,ninja,ninja`,r:9},F:{fight:`mugen`,r:10,door:`d`},k:{key:1},w:{sword:`thunder`},X:{lock:`k`,task:`Three lights, three ways. One leads to the key`},p:{warp:`P`,color:5959935},P:{warp:`p`,color:5959935},q:{warp:`Q`,color:0xb06bff},Q:{warp:`q`,color:0xb06bff},m:{warp:`M`,color:0xffc050},M:{warp:`m`,color:0xffc050},r:{warp:`R`,color:7012250},R:{warp:`r`,color:7012250},n:{warp:`N`,color:0xff6a8a},N:{warp:`n`,color:0xff6a8a},z:{sleeper:`ninja`,h:180},b:{sleeper:`brute`,h:0},c:{prop:`crystal`},C:{prop:`crystal`}},map:`
 ########################### 
 ###.........######.....#### 
 ##...........####.......### 
 ##...........####...k...### 
 ##.....F.....####.c...C.### 
 ##...........####.......### 
 ##...........#####.z.M.#### 
 ###.........############### 
 #######d######.....##.....# 
 #######h######.n.m.##.w.o.# 
 ####.......###..   ##...b.# 
 ###.........##...  ##.....# 
 ###.c.......##.Q...##.P..N# 
 ###....B....##.....##.....# 
 ###.........############### 
 ###.......C.####.......#### 
 ####.......####.........### 
 #######X######..c......r.## 
 ######...#####...  .  ...## 
 ######.R.#####..   A   ..## 
 ######.h.#####p.. ... ..q## 
 ######...#####............# 
 ################........### 
 #################..h..##### 
 ##################.S.#      
                  #####      `}},{name:`The desert fort`,boss:`kaan`,intro:[`Sand to the end of the world, and one red fort.`,`{lost} is the last of the four. After this, only Kurogane is left to fear.`],end:[`Four friends are free. They look up. The way to the palace is in the sky.`],theme:{floor:`sand`,earth:[`#a07a4c`,`#866440`,`#b98f5c`,`#745535`,`#d0a870`],stone:0xf0cc9c,wood:0xe0b88c,wall:0xa87a4a,sky:[8010274,1839664],moon:.7,hills:[`#7a4430`,`#4a2824`],fog:[6961706,.013],hemi:[0xffc89a,6963240,1.3],light:[0xffd8a8,1.9],fill:0xff7a4a,pit:[3809302,9065520,.7],flames:!1,weather:`dust`,shine:0xffb45a,red:.3},band:{main:9069624,trim:0xd8a850,plate:0xa8381c,dark:3810838,clothColor:0xa8381c,rim:0xffb45a},plan:{wall:`keep`,cam:[6.6,6],land:!0,goals:`AhBkwsXCEYhF`,legend:{A:{fight:`guard,guard,archer`,r:7},B:{fight:`bearer,sword,archer`,r:5},C:{fight:`brute,guard,archer`,r:5},E:{fight:`lost3`,frees:3,r:7},F:{fight:`kaan`,r:10,door:`d`},k:{key:1},w:{sword:`sun`},s:{hit:`plate`,secs:9},J:{fire:`z`},X:{lock:`s`,task:`Step on the stone, then run to the gate before it closes`},Y:{lock:`kE`,task:`The inner gate needs the key from the far tower`},b:{prop:`banner`},t:{prop:`tent`}},map:`
 ####################### 
 #......J.....J.......s# 
 #......J.....J........# 
 #..########X########..# 
 #b.#...............#.h# 
 #..#...C...........#..# 
 #..#..###########..#..# 
 #..#..#.........#..#..# 
 #o.#..#.........#..#..# 
 #k.#..#.........#..#B.# 
 ####..#....F....#..#..# 
 #t.#..#.........#..#..# 
 #w.#..#.........#..#..# 
 #..#..#.........#..#..# 
 #..#..#####d#####..#..# 
 #..#..#####h#####..#b.# 
 #..#..#####Y#####..#..# 
 #..#...............#..# 
 #..#.......E.......#..# 
 #..#...............#..# 
 #..#..............b#..# 
 #..#################..# 
 #.....................# 
 #..........A..........# 
 #t.........h.........t# 
 ##########...########## 
          #.S.#          
          #####          `}},{name:`The sky bridge`,boss:`raijo`,intro:[`Stones hang in the clouds, held up by nothing but a storm.`,`Do not look down. Look for the light, then move.`],end:[`The storm goes quiet. Behind it: red lamps, gold roofs. The palace.`],theme:{floor:`ring`,earth:[`#565a78`,`#424660`,`#6c7194`,`#363a50`,`#878dae`],stone:0xc8d0ff,sky:[3816056,789030],moon:.9,hills:null,fog:[3552874,.013],hemi:[0xb8b8ff,3814496,1.35],light:[0xd0d8ff,2],fill:0xc08aff,pit:[3092320,8026824,.95],flames:!1,weather:`spark`,shine:0xa8c8ff,red:0,jet:1},band:{main:3093088,trim:0x9aa8f0,plate:4868768,dark:1579572,clothColor:4865952,rim:0xa8c0ff},plan:{wall:`crag`,cam:[6.4,3.6],rise:1.5,turns:[[5,19,40,26,90],[6,13,13,17,-90]],goals:`hAhBXhF`,legend:{A:{fight:`ninja,ninja,archer`,r:7},B:{fight:`brute,guard,ninja|ninja,ninja,ninja,archer`},F:{fight:`raijo`,r:10,door:`d`,y:3},L:{move:[0,1,3,7],y:0},M:{move:[6,0,0,9],y:3},N:{move:[0,2,0,7],y:3},a:{blink:[4,.76,0]},b:{blink:[4,.76,2]},X:{lock:`B`,y:3},c:{prop:`crystal`},C:{prop:`crystal`,y:3},i:{blink:[4,.76,0],y:3},j:{blink:[4,.76,2],y:3}},map:`
              3333333              
             333333333             
             333333333             
             3333F3333             
             333333333             
             333333333             
              3333333              
                 d                 
                 h                 
                 j                 
                 i                 
                 X                 
              3333333              
  C333C       3333333              
  33333       3333333              
  33h33M      333B333              
  33333       3333333              
  3o333       3333333              
               33333               
    L                              
  .....                            
  .....     ...                    
  ..A..abab.h.babab..S             
  .....     .c.     ..             
  .....                            `}},{name:`The palace roofs`,boss:`kuro`,intro:[`There was a sixth student. The master never spoke of him.`,`Kuro opened the gate that night. He is waiting on the highest roof.`],end:[`“He promised me the flame,” says Kuro. “He never meant to share it.” He gives you the key.`],theme:{floor:`palace`,sky:[4200490,787990],hills:[`#4a1f34`,`#280f20`],fog:[3414056,.012],hemi:[0xe0a8c0,4860458,1.3],light:[0xffd8dc,2],fill:0xffb050,pit:[787721,9051946,.7],flames:!1,weather:`petal`,shine:0xffc050,red:.4,tile:0xffd8c0,wall:8006178},band:{main:2757656,trim:0xd8a22c,plate:9050650,dark:1313292,clothColor:0xa81c1c,shoulder:0xa87424,guards:0xa87424},plan:{wall:`hall`,cam:[8.6,3.4],rise:1,turns:[[0,9,40,60,62]],goals:`AhkwBXhF`,legend:{A:{fight:`guard,ninja,ninja`},B:{fight:`brute,brute,archer|guard,ninja,ninja,archer`},F:{fight:`kuro`,r:10,door:`d`},a:{roof:1.4},b:{roof:2.8},c:{roof:4.2},e:{roof:9.4},f:{roof:6.4},g:{roof:3.4},L:{move:[0,0,5.2,6],y:3.6},k:{key:1,roof:9.4},z:{sleeper:`ninja`,h:0,roof:9.4},y:{sleeper:`archer`,h:0,roof:6.4},w:{sword:`dawn`},X:{lock:`kB`,task:`The gold key hangs above the highest roof`},l:{prop:`lamp`}},map:`
  #########  
 ##.......## 
 #.........# 
 #.........# 
 #....F....# 
 #.........# 
 #.........# 
 ##.......## 
  ####d####  
     #h#     
     #X#     
     ...     
   .......   
   .......   
   ...B...   
   .......   
   .......   
     .w.     
             
     gg      
     gg      
     gg      
             
     ff      
     yf      
     ff      
             
     ee      
     ke      
     ee      
     ez      
     ee      
     L       
     cc      
     cc      
     cc      
             
     bb      
     bb      
             
     aa      
     aa      
     aa      
             
     .h.     
   .......   
   .......   
   ...A...   
   .......   
   .......   
     .S.     `}},{name:`The dark throne`,boss:`kurogane`,intro:[`The flame of the Crow clan burns behind the throne. It has turned red.`,`Four friends stand behind you. {me} goes in first.`],end:[`Kurogane falls, and every shadow in the hall gets up and goes home.`,`The flame turns gold again.`],theme:{floor:`ember`,earth:[`#2c2426`,`#1f191b`,`#3d3234`,`#171213`,`#4c3e40`],stone:9075328,sky:[3804170,525062],moon:.25,hills:[`#3a1412`,`#1c0a0a`],fog:[2756112,.015],hemi:[0xe09088,3807766,1.3],light:[0xffc8b8,1.8],fill:0xff5a2a,pit:[524803,0xff3a08,1.1],flames:!0,weather:`ember`,shine:0xff7a3a,red:.8},band:{main:1840152,trim:0xff6a2a,plate:6951952,dark:920076,clothColor:8000526,shoulder:4856342,guards:4856342},plan:{wall:`hall`,cam:[6.6,5.6],goals:`AhusBtChvXhF`,legend:{A:{fight:`guard,ninja,archer`,r:7},B:{fight:`bearer,brute,ninja|guard,guard,archer`,r:7},C:{fight:`ninja,ninja,ninja,ninja|brute,brute`,r:7},F:{fight:`kurogane`,r:11,door:`d`},s:{hit:`flame`},t:{hit:`flame`},u:{hit:`flame`},v:{hit:`flame`},X:{lock:`stuv`,task:`Light the four flames of your lost friends`},G:{lock:`B`},H:{lock:`C`},J:{fire:`z`},a:{blink:[3.6,.74,0]},b:{blink:[3.6,.74,1.8]},T:{prop:`throne`},i:{prop:`pillar`,solid:1.2},n:{prop:`brazier`,solid:.8}},map:`
        ###########        
       ##....T....##       
       #...........#       
       #n.........n#       
       #...........#       
       #.....F.....#       
       #...........#       
       #n.........n#       
       ##.........##       
        #####d#####        
 #####      #h#      ##### 
 #.t.########X########.v.# 
 #...##.............##...# 
 #...##.i.........i.##...# 
 ##G###.............###H## 
 #....#....     ....#....# 
 #....#....     ....#....# 
 #.B........ h ........C.# 
 #....#....  .  ....#....# 
 #....#....     ....#....# 
 ######.............###### 
      #.i...A.....i.#      
 ######.............###### 
 #...J...J...............# 
 #.u.J.###.......###..a..# 
 #...J.# #...h...# #  b  # 
 ####### ###...### #  a  # 
           #.S.#   #  b  # 
           #####   # .s. # 
                   ####### `}}],n4=4,r4=/[.=~0-9]/,i4={S:{},h:{shrine:1},o:{orb:1},d:{},e:{}},a4=new Map;function o4(e,t,n,r=99){let i=new Set,a=e.cells.length,o=e.cells[0].length,s=(n,r,a)=>{let o=e.at(n,r);return!!o&&!i.has(o)&&t(o,n,r)===a};for(let c=0;c<a;c++)for(let a=0;a<o;a++){let o=e.at(a,c),l=i.has(o)?null:t(o,a,c);if(l===null)continue;let u=1,d=1;for(;u<r&&s(a+u,c,l);)u++;for(;d<r&&Array.from({length:u},(e,t)=>s(a+t,c+d,l)).every(Boolean);)d++;for(let t=0;t<u;t++)for(let n=0;n<d;n++)i.add(e.at(a+t,c+n));n(l,o.x-(u-1)*n4/2,o.z-(d-1)*n4/2,u*n4,d*n4,o)}}var s4=new Map;function c4(e){if(!e)return y2;let t=s4.get(e);return t||s4.set(e,t=function(e){let t=t4[e],n=t.plan,r=function(e){let t=a4.get(e);if(t)return t;let n=t4[e].plan,r=n.map.slice(1).replace(/ $/,``).split(`
`),i=Math.max(...r.map(e=>e.length)),a=r.length,o=n.rise??1,s={...i4,...n.legend},c=(e,t)=>r[t]?.[e]??` `,l=r.map((e,t)=>Array.from({length:i},(e,n)=>r4.test(c(n,t))?c(n,t):``));for(let e=0;e<9;e++)l.forEach((e,t)=>e.forEach((n,r)=>{!n&&!/[ #%]/.test(c(r,t))&&(e[r]=e[r-1]||e[r+1]||l[t-1]?.[r]||l[t+1]?.[r]||``)}));let u=r.map((e,t)=>Array.from({length:i},(e,r)=>{let u=c(r,t),d=s[u]??{},f=l[t][r]||`.`,p=d.roof===void 0?d.kind??(d.move?`wood`:d.blink?`stone`:f===`=`?`wood`:f===`~`?`ice`:n.ground??`earth`):`roof`;return{ch:u,t:d,x:((i-1)/2-r)*n4,z:(a-1-t)*n4,y:d.roof??(d.y??(/\d/.test(f)?+f:0))*o,on:u===` `?null:u===`#`||u===`%`?`wall`:p}})),d={cells:u,goals:n.goals,at:(e,t)=>u[t]?.[e]};return a4.set(e,d),d}(e),i=r.cells.length,a=r.cells.flat(),o=e=>a.find(t=>t.ch===e),s=e=>a.map(e).filter(e=>e!==void 0&&e!==!1&&e!==``&&e!==0),c=[],l=[],u=[],d=[],f=[],p=[],m=o(`S`),h=(e,t)=>{let n=-99;for(let i=-1;i<2;i++)for(let a=-1;a<2;a++){let o=r.at(e+i,t+a);o?.on&&o.on!==`wall`&&(n=Math.max(n,o.y))}return n},g=e=>e.t.move||e.t.blink||e.t.need;o4(r,e=>!e.on||e.on===`wall`?null:g(e)?e.ch+`|`+e.y:e.on+`|`+e.y,(e,t,r,i,a,o)=>{let s={x:t,z:r,w:i,d:a,y:o.y,kind:o.on};if(o.on===`roof`&&(s.slope=.24),o.t.move){let[e,t,r,i]=o.t.move;s.move=[-e*n4,r*(n.rise??1),t*n4,i]}o.t.blink&&(s.blink=o.t.blink),o.t.need&&(s.need=o.t.need),c.push(s)});let _=e=>{let t=c.find(t=>Math.abs(e.x-t.x)<t.w/2&&Math.abs(e.z-t.z)<t.d/2&&t.y===e.y);return t?.slope?e.y-t.slope*Math.abs(e.x-t.x):e.y};for(let e of a)(e.on===`wall`||e.on===null)&&(e.y=e.on?h(a.indexOf(e)%r.cells[0].length,Math.floor(a.indexOf(e)/r.cells[0].length)):0);let v=n.wall===`keep`?4.2:3.4;o4(r,e=>e.on===`wall`&&e.y>-50?e.ch+`|`+e.y:null,(e,t,r,i,a,o)=>{l.push({x:t,z:r,w:i,d:a,y1:o.y+(e[0]===`%`?0:v),kind:e[0]===`%`?`cliff`:n.wall})},n.wall===`house`?5:12);let y=(e,t=n4)=>{let n=r.cells[0].length/2-.5-e.x/n4,a=i-1-e.z/n4,o=(e,t)=>{let i=r.at(n+e,a+t);return!!i?.on&&i.on!==`wall`},s=o(0,-1)||o(0,1),c=e.y;return{x:e.x,z:e.z,w:s?t:.8,d:s?.8:t,y:c}};for(let e of a){let t=e.t;if(t.lock!==void 0){let{y:n,...r}=y(e),i={...r,y0:n,y1:n+6,kind:`gate`,need:t.lock};l.push(i),t.task&&p.push({lock:i,text:t.task})}if(t.solid&&l.push({x:e.x,z:e.z,w:t.solid*1.6,d:t.solid*1.6,y0:e.y,y1:e.y+4,kind:`none`}),t.fire){let n=t.fire===`z`,r=f.find(t=>n?t.x===e.x&&Math.abs(t.z-e.z)===t.d/2+n4/2:t.z===e.z&&Math.abs(t.x-e.x)===t.w/2+n4/2);r?n?(r.z=(r.z+e.z)/2,r.d+=n4):(r.x=(r.x+e.x)/2,r.w+=n4):f.push({x:e.x,z:e.z,w:n?1:n4,d:n?n4:1,y:e.y})}t.prop&&d.push([t.prop,e.x,e.z,...t.prop===`torii`?[6.4,5,0]:[e.x>0?1:-1,(e.x*7+e.z*13)%10/10+.05]])}for(let[e,t]of Object.entries(n.legend).sort(([e],[t])=>e<t?-1:1))if(t.fight){let n=o(e),i=t.r??8,c=(e,t)=>a.some(r=>r.on&&r.on!==`wall`&&!r.t.solid&&r.y===n.y&&Math.abs(r.x-e)<n4/2&&Math.abs(r.z-t)<n4/2),d=t.fight.split(`|`).map((e,t)=>{let r=e.split(/[,+]/);return r.map((e,i)=>{let a=r.length>1?(i+.5)/r.length*6.283+t*.7:0,o=5.4;for(;o>.5&&!c(n.x+Math.sin(a)*o,n.z+Math.cos(a)*o);)o-=.6;return{k:e,x:n.x+Math.sin(a)*o,z:n.z+Math.cos(a)*o,y:n.y,...e.startsWith(`lost`)||m2[e]?.trick?{h:Math.PI}:{}}})}),f={id:e,at:{x:n.x,z:n.z,r:i,y:n.y},waves:d};if(t.door){let{y:e,...n}=y(o(t.door),6);f.door=n}t.frees!==void 0&&(f.frees=t.frees),e===`F`&&(f.end=!0),u.push(f);let p=new Set(s(e=>e.t.move&&`${e.x-e.t.move[0]*n4},${e.z+e.t.move[1]*n4}`));for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])o4(r,(a,o,s)=>{let c=r.at(o+e,s+t),l=r.at(o+2*e,s+2*t);return a.on&&a.on!==`wall`&&a.on!==`roof`&&!g(a)&&a.y===n.y&&Math.max(Math.abs(a.x-n.x),Math.abs(a.z-n.z))<i+6&&!c?.on&&!l?.on&&!p.has(`${a.x-e*n4},${a.z-t*n4}`)?`rail`:null},(r,i,a,o,s)=>{if(e?o>n4:s>n4)return;let c={x:i-e*(n4/2-.2),z:a-t*(n4/2-.2),w:e?.3:o,d:e?s:.3,y0:n.y};l.push({...c,y1:n.y+9,kind:`none`},{...c,y1:n.y+1.1,kind:`fence`})})}let b=a.filter(e=>e.t.warp),x=e=>({x:e.x,z:e.z,y:_(e)}),S=u.at(-1).at;for(let e of[-1,1])for(let t of[-1,1]){let n=S.x+e*13,r=S.z+t*8.5;a.some(e=>e.on&&e.on!==`wall`&&Math.abs(e.x-n)<2&&Math.abs(e.z-r)<2)&&d.push([`brazier`,n,r])}let C=(e,t)=>[r.cells[0].length/2-.5-e/n4,i-1-t/n4],w=(e,t)=>{let[r,i]=C(e,t);return n.turns?.find(e=>r>=e[0]-.5&&r<=e[2]+.5&&i>=e[1]-.5&&i<=e[3]+.5)};return{n:e,theme:{...v2,...t.theme,land:!!n.land},band:t.band,hard:1+e*.1,swords:s(e=>e.t.sword&&{...x(e),id:e.t.sword}),path:[],start:{...x(m),h:(w(m.x,m.z)?.[4]??0)*Math.PI/180},floors:c,walls:l,fires:f,fights:u,shrines:s(e=>e.t.shrine&&x(e)),orbs:s(e=>e.t.orb&&x(e)),props:d,drop:n.drop??-5,tasks:p,keys:s(e=>e.t.key&&{...x(e),id:e.ch}),switches:s(e=>e.t.hit&&{...x(e),id:e.ch,kind:e.t.hit,...e.t.order?{order:e.t.order}:{},...e.t.secs?{secs:e.t.secs}:{}}),warps:b.map(e=>({...x(e),id:e.ch,color:e.t.color??5959935,to:b.findIndex(t=>t.ch===e.t.warp)})),rocks:s(e=>e.t.roll&&{...x(e),dx:-Math.sign(e.t.roll[0]),dz:Math.sign(e.t.roll[1]),len:Math.hypot(e.t.roll[0],e.t.roll[1])*n4,every:e.t.roll[2],phase:e.t.roll[3]}),sleepers:s(e=>e.t.sleeper&&{k:e.t.sleeper,...x(e),h:(e.t.h??0)*Math.PI/180,asleep:!0}),ships:(n.ships??[]).map(([e,t,n,i])=>{let a=r.at(e,t),o=r.at(n,i);return{x:(a.x+o.x)/2,z:(a.z+o.z)/2,w:a.x-o.x+n4,d:a.z-o.z+n4}}),view:(e,t)=>(w(e,t)?.[4]??0)*Math.PI/180,shot:()=>n.cam}}(e)),t}var l4=`embercrow`,u4=(e,t,n)=>typeof e==`number`&&Number.isFinite(e)?Math.min(t,Math.max(0,Math.floor(e))):n,d4=e=>e&&typeof e==`object`?e:{},f4=e=>e.grades.reduce((e,t)=>e+t,0)-Object.values(e.skills).reduce((e,t)=>{for(let n=0;n<t;n++)e+=e4(n);return e},0);function p4(e){let t=d4(e),n=d4(t.volume),r=d4(t.skills),i=e=>Array.isArray(e)?e:[],a=u4(t.open,t4.length,+(t.story===!0)),o=b2.filter(e=>e.from&&i(t.swords).includes(e.id)).map(e=>e.id),s=(e,t,n)=>e.find(e=>e.id===t&&n(e))?.id??`own`,c={volume:{music:u4(n.music,3,2),effects:u4(n.effects,3,3),voices:u4(n.voices,3,3)},level:u4(t.level,2,0),hero:p2.some(e=>e.id===t.hero)?t.hero:`kage`,story:t.story===!0,open:a,at:Math.min(u4(t.at,t4.length-1,a),a),grades:t4.map((e,n)=>n<a?Math.max(1,u4(i(t.grades)[n],4,1)):0),times:t4.map((e,n)=>u4(i(t.times)[n],99999,0)),xp:u4(t.xp,1e6,0),swords:o,sword:s(b2,t.sword,e=>o.includes(e.id)),outfit:s(S2,t.outfit,e=>e.from<=a),art:s(C2,t.art,e=>e.from<=a),skills:Object.fromEntries(Object.keys(E2).map(e=>[e,u4(r[e],5,0)]))};return f4(c)<0&&(c.skills={body:0,blade:0,breath:0}),c}function m4(e){try{localStorage.setItem(l4,JSON.stringify(e))}catch{}}var h4=(...e)=>e,g4={L:[.25,.5,.36],R:[-.21,.44,.31]},_4={lw:[.17,.09,.16],rw:[-.2,.09,-.22]},v4={L:[.52,.12,-.04],R:[-.5,.3,-.04],lf:[.2,-.84,-.02],rf:[-.24,-.7,.08],s:[0,0,0],n:[0,14,0],g:.3},y4={lw:[.17,.09,.05],rw:[-.2,.09,-.3]},b4={down:{dur:2.4,k:h4({t:0,p:[0,.13,0],r:[-90,0,0],...v4},{t:1.2,p:[0,.135,0],r:[-90,0,0],...v4,s:[3,0,0],n:[4,4,0],R:[-.46,.34,0],rf:[-.24,-.68,.12]},{t:2.4,p:[0,.13,0],r:[-90,0,0],...v4})},rise:{dur:1.35,k:h4({t:0,p:[0,.13,0],r:[-90,0,0],...v4},{t:.35,p:[.02,.16,.04],r:[-48,14,-16],s:[30,0,0],n:[20,0,0],RW:[-.42,.06,-.3],L:[.3,.4,.4],lf:[.16,-.62,.42],rf:[-.2,-.5,.36]},{t:.7,p:[0,.34,.22],r:[22,22,-14],s:[28,0,0],n:[-6,0,0],RW:[-.4,.06,.16],LW:[.24,.5,.52],lw:[.2,.09,.44],rw:[-.26,.12,-.12]},{t:1.02,p:[0,.64,.3],r:[36,6,0],s:[28,0,0],n:[-20,0,0],RW:[-.24,.36,.6],LW:[.22,.56,.5],lw:[.18,.09,.44],rw:[-.2,.1,.02]},{t:1.35,p:[0,.885,.3],r:[10,-14,0],s:[14,8,0],n:[-12,6,0],...g4,lw:[.17,.09,.46],rw:[-.2,.09,.08],g:.45})},dazed:{dur:1.8,k:h4({t:0,p:[.03,.88,0],r:[6,0,4],s:[14,0,6],n:[22,10,8],L:[.3,0,.16],R:[-.32,.05,.1],..._4,g:.2},{t:.45,p:[.05,.86,.05],r:[10,5,0],s:[18,6,0],n:[26,-6,0]},{t:.9,p:[-.05,.87,.01],r:[4,0,-4],s:[10,-4,-7],n:[16,-12,-8]},{t:1.35,p:[-.02,.86,-.05],r:[-1,-5,0],s:[6,-6,0],n:[4,4,0]},{t:1.8,p:[.03,.88,0],r:[6,0,4],s:[14,0,6],n:[22,10,8]})},hit:{dur:.42,k:h4({t:0,p:[0,.885,0],r:[8,-10,0],s:[10,6,0],n:[-8,0,0],...g4,..._4,g:.4},{t:.08,p:[0,.87,-.06],r:[-4,-14,0],s:[-8,-26,0],n:[-22,-34,6],L:[.34,.4,.24],R:[-.36,.34,.1]},{t:.2,p:[0,.86,-.07],s:[0,-14,0],n:[-6,-16,0]},{t:.42,p:[0,.885,0],r:[10,-14,0],s:[14,8,0],n:[-12,6,0],...g4})},gut:{dur:.6,k:h4({t:0,p:[0,.885,0],r:[8,0,0],s:[10,0,0],n:[-8,0,0],...g4,..._4,g:.4},{t:.1,p:[0,.84,-.14],r:[26,0,0],s:[38,0,0],n:[-10,0,0],L:[.2,.1,.3],R:[-.2,.1,.3],...y4},{t:.32,p:[0,.82,-.12],r:[30,0,0],s:[34,0,0],n:[14,0,0],L:[.1,.1,.2],R:[-.1,.08,.2]},{t:.6,p:[0,.88,-.02],r:[12,-10,0],s:[16,6,0],n:[-8,0,0],...g4,..._4})}},x4={j:1,p:[0,.83,0],r:[8,-26,0],s:[10,10,0],n:[-8,14,0],R:[-.14,.14,.36],L:[.06,.06,.36],b:[.12,.72,.68],c:[.3,.5,.8],eL:[.8,-.7,-.3],eR:[-.8,-.7,-.3],lw:[.17,.09,.26],rw:[-.2,.09,-.26],kL:[.3,.05,1],kR:[-.3,.05,1],g:1},S4={...x4,j:void 0,p:[0,.77,0],r:[14,-20,0],s:[16,8,0],R:[-.36,.12,.22],L:[.26,.26,.42],b:[-.3,.35,.88],c:[-.1,.5,.86]},C4=e=>({dur:2.2,k:h4({t:0,...e},{t:1.1,j:e.j,p:[.01,e.p[1]-.025,.01],s:[e.s[0]+3,e.s[1],0],R:[e.R[0],e.R[1]+.02,e.R[2]],L:[e.L[0],e.L[1]+.02,e.L[2]]},{t:2.2,...e})}),w4=(e,t,n,...r)=>({dur:t,hit:n,k:h4({t:0,...e},...r,{t,...e})}),T4=(e,t,n,r,...i)=>({dur:t,hit:n,k:h4({t:0,...e},...i,{t,...e,r:[e.r[0],e.r[1]+r,0]})}),E4={lw:[.2,.09,.56],rw:[-.18,.12,-.22]},e3={lw:[.18,.12,-.24],rw:[-.2,.09,.56]};Object.assign(b4,{one:C4(x4),two:C4(S4),one1:w4(x4,.46,.15,{t:.06,p:[0,.84,-.02],r:[4,-44,0],s:[0,-26,0],n:[-4,50,0],R:[-.34,.76,0],b:[-.35,.7,-.62],L:[-.1,.6,.24]},{t:.15,p:[.02,.76,.2],r:[16,12,0],s:[14,18,0],n:[-14,-16,0],R:[-.04,.34,.62],b:[.3,.1,.95],L:[.24,.2,.3],...E4},{t:.24,p:[.03,.73,.22],r:[20,40,0],s:[18,34,0],n:[-16,-40,0],R:[.36,.02,.34],b:[.8,-.45,-.3],L:[.36,.1,.1]},{t:.32,p:[.02,.76,.16],r:[16,32,0]}),one2:w4(x4,.48,.16,{t:.06,p:[0,.74,.02],r:[20,44,0],s:[18,30,0],n:[-14,-40,0],R:[.38,0,.2],b:[.7,-.4,-.58],L:[.4,.1,.1]},{t:.16,p:[-.02,.8,.2],r:[8,-4,0],s:[6,-6,0],n:[-8,10,0],R:[-.02,.36,.64],b:[-.25,.2,.95],L:[.3,.2,.1],...e3},{t:.25,p:[-.03,.86,.22],r:[0,-40,0],s:[-6,-32,0],n:[-4,44,0],R:[-.5,.66,.16],b:[-.75,.6,-.25]},{t:.34,r:[2,-36,0]}),one3:w4(x4,.62,.24,{t:.11,j:1,p:[0,.92,0],r:[-6,-8,0],s:[-14,0,0],n:[6,4,0],R:[-.08,.98,.02],b:[.05,.5,-.86],lf:[.14,-.72,.3],rf:[-.14,-.86,-.1]},{t:.24,p:[0,.7,.32],r:[26,0,0],s:[22,0,0],n:[-22,0,0],R:[-.05,.3,.62],b:[.02,0,1],lw:[.2,.09,.62],rw:[-.2,.12,-.2]},{t:.33,p:[0,.64,.34],r:[32,0,0],R:[-.05,.02,.52],b:[0,-.5,.86]},{t:.44}),one4:T4(x4,.82,.36,360,{t:.1,p:[0,.76,0],r:[14,-60,0],s:[8,-30,0],n:[-6,60,0],R:[-.44,.3,-.1],b:[-.6,.1,-.8],L:[.2,.3,.3]},{t:.2,p:[0,.8,.08],r:[12,50,0],s:[8,10,0],n:[-6,0,0],R:[-.5,.36,.34],b:[-.7,0,.7],L:[.5,.36,0],lf:[.14,-.78,.12],rf:[-.16,-.72,-.2]},{t:.3,p:[0,.82,.14],r:[12,170,0]},{t:.4,p:[0,.8,.2],r:[12,285,0],R:[-.4,.34,.46],b:[-.3,0,.95]},{t:.52,p:[0,.68,.22],r:[18,384,0],s:[14,26,0],n:[-14,-30,0],R:[.34,.12,.4],b:[.9,-.2,-.1],L:[.4,.2,-.1],lw:[.22,.09,.6],rw:[-.2,.1,-.24]},{t:.64}),two1:w4(S4,.36,.12,{t:.05,p:[0,.8,0],r:[6,-46,0],s:[2,-20,0],n:[-4,50,0],R:[-.36,.68,0],b:[-.35,.7,-.62]},{t:.12,p:[.02,.72,.2],r:[20,16,0],s:[16,18,0],n:[-18,-20,0],R:[-.04,.34,.64],b:[.25,.1,.95],L:[.36,.1,0],c:[.4,.3,-.85],...E4},{t:.19,r:[22,38,0],s:[18,28,0],n:[-18,-40,0],R:[.3,.04,.38],b:[.85,-.4,0]},{t:.26}),two2:w4(S4,.36,.12,{t:.05,p:[0,.76,.04],r:[8,46,0],s:[4,20,0],n:[-4,-50,0],L:[.38,.68,0],c:[.35,.7,-.62],R:[-.3,.1,.1]},{t:.12,p:[-.02,.72,.22],r:[20,-16,0],s:[16,-18,0],n:[-18,20,0],L:[.04,.34,.64],c:[-.25,.1,.95],R:[-.4,.1,-.05],b:[-.4,.3,-.85],...e3},{t:.19,r:[22,-38,0],s:[18,-28,0],n:[-18,40,0],L:[-.26,.04,.42],c:[-.85,-.4,0]},{t:.26}),two3:w4(S4,.52,.19,{t:.09,p:[0,.88,0],r:[-4,0,0],s:[-12,0,0],n:[2,0,0],R:[-.44,.84,-.02],L:[.44,.84,-.02],b:[-.4,.75,-.5],c:[.4,.75,-.5]},{t:.19,p:[0,.7,.3],r:[24,0,0],s:[20,0,0],n:[-20,0,0],R:[-.1,.3,.62],L:[.1,.36,.6],b:[.45,-.1,.88],c:[-.45,-.1,.88],lw:[.2,.09,.6],rw:[-.2,.12,-.2]},{t:.27,p:[0,.66,.32],R:[.16,.06,.44],L:[-.16,.12,.46],b:[.85,-.5,.1],c:[-.85,-.5,.1]},{t:.36}),two4:T4(S4,.76,.32,360,{t:.08,p:[0,.72,0],r:[16,-50,0],s:[10,-20,0],n:[-6,50,0]},{t:.17,p:[0,.86,.1],r:[10,60,0],s:[4,0,0],n:[-4,0,0],R:[-.62,.36,.16],L:[.62,.36,0],b:[-.95,0,.3],c:[.95,0,-.3],lf:[.14,-.7,.16],rf:[-.16,-.62,-.26]},{t:.27,p:[0,.9,.16],r:[10,180,0]},{t:.37,p:[0,.84,.22],r:[10,290,0]},{t:.48,p:[0,.66,.24],r:[22,370,0],s:[16,10,0],n:[-20,-10,0],R:[-.4,.2,.3],L:[.4,.2,.3],b:[-.6,-.2,.75],c:[.6,-.2,.75],lw:[.24,.09,.6],rw:[-.22,.1,-.2]},{t:.6}),aircut:{dur:.5,hit:.18,k:h4({t:0,...x4,lf:[.14,-.5,.2],rf:[-.14,-.6,-.2]},{t:.08,p:[0,.95,0],r:[-14,-20,0],s:[-16,-16,0],R:[-.24,.96,-.02],L:[.2,.8,.1],b:[-.1,.5,-.86],c:[.1,.5,-.86],lf:[.14,-.4,.3],rf:[-.14,-.6,-.3]},{t:.18,p:[0,.95,.1],r:[34,14,0],s:[30,14,0],n:[-30,-10,0],R:[-.02,.3,.6],L:[.12,.3,.56],b:[.1,-.1,.98],c:[-.1,-.1,.98],lf:[.14,-.62,-.1],rf:[-.14,-.56,-.36]},{t:.28,R:[.14,0,.4],b:[.4,-.75,.4],L:[.2,0,.4],c:[.2,-.8,.4]},{t:.5,r:[10,0,0],s:[10,0,0],n:[-8,0,0],R:[-.3,.2,.2],L:[.3,.3,.2],b:[-.3,.3,.9],c:[.3,.3,.9]})},dash:{dur:.3,k:h4({t:0,p:[0,.62,0],r:[52,0,0],s:[14,0,0],n:[-46,0,0],R:[-.3,.3,-.42],L:[.3,.3,-.42],b:[-.15,.55,-.8],c:[.15,.55,-.8],lw:[.14,.14,.42],rw:[-.14,.34,-.72],g:1},{t:.3,p:[0,.64,0],lw:[.14,.12,.3],rw:[-.14,.4,-.66]})},guard1:{dur:1,k:h4({t:0,...x4,p:[0,.76,-.04],r:[8,-14,0],s:[12,6,0],R:[-.24,.5,.4],b:[.94,.28,.14],L:[.2,.56,.42],c:[.3,.9,.1],eR:[-1,-.5,.1]})},guard2:{dur:1,k:h4({t:0,...S4,p:[0,.74,-.04],r:[8,0,0],s:[14,0,0],R:[.03,.44,.42],L:[-.03,.52,.4],b:[.62,.75,.1],c:[-.62,.75,.1],eR:[-1,-.6,0],eL:[1,-.6,0]})},parry:{dur:.4,k:h4({t:0,...x4,r:[6,-20,0],R:[-.24,.5,.42],b:[.9,.3,.2]},{t:.09,p:[0,.8,.12],r:[4,24,0],s:[4,24,0],n:[-6,-30,0],R:[.16,.72,.5],b:[.75,.6,-.1],L:[.3,.4,.3],...E4},{t:.4,...x4})},leap:{dur:.5,k:h4({t:0,p:[0,.8,0],r:[16,0,0],s:[18,0,0],n:[-14,0,0],R:[-.34,.1,-.2],L:[.34,.1,-.2],b:[-.2,.4,-.88],c:[.2,.4,-.88],lf:[.14,-.6,.2],rf:[-.14,-.88,-.14],g:1},{t:.16,p:[0,.94,0],r:[8,0,0],s:[4,0,0],R:[-.48,.5,.04],L:[.48,.56,.06],b:[-.6,.6,-.5],c:[.6,.6,-.5],lf:[.13,-.44,.34],rf:[-.13,-.8,-.26]},{t:.5,p:[0,.94,0],r:[12,0,0],s:[10,0,0],n:[-14,0,0],R:[-.52,.42,0],L:[.52,.46,.02],lf:[.14,-.6,.24],rf:[-.14,-.72,-.12]})},flip:{dur:.46,k:h4({t:0,p:[0,.95,0],r:[10,0,0],s:[20,0,0],n:[10,0,0],R:[-.4,.4,.1],L:[.4,.4,.1],b:[-.5,.5,-.6],c:[.5,.5,-.6],lf:[.13,-.6,.2],rf:[-.13,-.6,.1],g:1},{t:.1,p:[0,1,0],r:[95,0,0],s:[46,0,0],n:[30,0,0],R:[-.28,.1,.36],L:[.28,.1,.36],lf:[.13,-.24,.42],rf:[-.13,-.22,.4]},{t:.21,p:[0,1.04,0],r:[200,0,0]},{t:.32,p:[0,1,0],r:[300,0,0]},{t:.46,p:[0,.94,0],r:[372,0,0],s:[10,0,0],n:[-14,0,0],R:[-.52,.42,0],L:[.52,.46,.02],b:[-.6,.6,-.5],c:[.6,.6,-.5],lf:[.14,-.6,.24],rf:[-.14,-.72,-.12]})},sweep:{dur:1,k:h4({t:0,p:[0,.86,0],r:[22,0,0],s:[20,0,0],n:[-26,0,0],R:[-.3,.12,-.36],L:[.3,.12,-.36],b:[-.12,.28,-.95],c:[.12,.28,-.95],eR:[-.7,.2,-.6],eL:[.7,.2,-.6],g:1})},stab:{dur:1,hit:.34,k:h4({t:0,...x4},{t:.16,p:[0,.8,.02],r:[4,-36,0],s:[0,-20,0],n:[-6,40,0],R:[-.36,.36,-.1],b:[.1,.02,.99],L:[.1,.62,.5],c:[.4,.8,.3]},{t:.34,p:[0,.74,.3],r:[18,16,0],s:[14,16,0],n:[-16,-20,0],R:[-.08,.26,.6],b:[.02,.16,.98],L:[.14,.5,.56],lw:[.2,.09,.6],rw:[-.18,.12,-.14]},{t:.62,p:[0,.72,.28]},{t:.8,p:[0,.82,.02],r:[4,-30,0],R:[-.44,.1,0],b:[-.7,-.4,.5],L:[.3,.2,.2]},{t:1,...x4})},power:{dur:1.1,hit:.62,k:h4({t:0,...x4},{t:.2,p:[0,.66,0],r:[20,0,0],s:[20,0,0],n:[4,0,0],R:[-.16,0,.34],L:[.16,0,.34],b:[.3,-.5,.8],c:[-.3,-.5,.8]},{t:.42,p:[0,.96,0],r:[-8,0,0],s:[-16,0,0],n:[-14,0,0],R:[-.14,1.04,.06],L:[.14,1.04,.06],b:[.05,.99,-.1],c:[-.05,.99,-.1],lw:[.14,.12,.08],rw:[-.14,.12,-.08]},{t:.52,p:[0,.98,0]},{t:.62,p:[0,.64,.3],r:[30,0,0],s:[24,0,0],n:[-24,0,0],R:[-.06,.2,.62],L:[.08,.2,.6],b:[0,-.2,.98],c:[0,-.2,.98],lw:[.24,.09,.62],rw:[-.22,.1,-.24]},{t:.86},{t:1.1,...x4})},bow:{dur:1.3,hit:.92,k:h4({t:0,...x4,r:[2,-60,0],s:[0,-10,0],n:[0,66,0],L:[.4,.2,.3],R:[-.2,.2,.2],c:[0,.9,.4]},{t:.3,p:[0,.86,0],r:[0,-70,0],s:[0,-12,0],n:[0,76,0],LW:[.06,1.42,.66],RW:[0,1.4,.4],c:[0,1,0],b:[0,0,1],eR:[-.4,.4,-1]},{t:.75,RW:[-.06,1.46,-.02]},{t:.92,RW:[-.06,1.46,-.04]},{t:.98,RW:[-.14,1.4,-.26]},{t:1.3,...x4,r:[2,-60,0],n:[0,66,0]})},aim:{dur:1.1,hit:.7,k:h4({t:0,...x4},{t:.28,p:[0,.88,0],r:[0,-34,0],s:[0,-16,0],n:[0,46,0],R:[-.1,.6,.62],b:[0,.04,1],L:[.3,.1,-.1]},{t:1.1,p:[0,.88,0]})},raise:{dur:1.3,k:h4({t:0,...x4},{t:.35,p:[0,.84,0],r:[10,0,0],s:[8,0,0],R:[-.1,.3,.5],L:[.1,.3,.5],b:[0,.3,.95]},{t:.7,p:[0,.95,0],r:[-4,0,0],s:[-10,0,0],n:[-16,0,0],R:[-.16,1.02,.14],b:[.06,1,0],L:[.36,0,.1]},{t:1.05},{t:1.3,...x4})},rise2:{dur:2.6,k:h4({t:0,...x4},{t:.5,p:[0,.6,0],r:[30,0,0],s:[30,0,0],n:[14,0,0],R:[-.14,.1,.36],L:[.14,.1,.36],b:[.3,-.6,.7],c:[-.3,-.6,.7]},{t:1,p:[0,.58,0]},{t:1.25,p:[0,1.02,0],r:[-10,0,0],s:[-20,0,0],n:[-20,0,0],R:[-.72,.5,.02],L:[.72,.5,.02],b:[-.7,.7,.1],c:[.7,.7,.1],eL:[.6,-1,0],eR:[-.6,-1,0],lw:[.17,.1,.06],rw:[-.17,.1,-.06]},{t:2.1,p:[0,1,0]},{t:2.6,...x4})},heavy:{dur:1.5,hit:.8,k:h4({t:0,...x4},{t:.3,p:[0,.84,-.06],r:[-4,-40,0],s:[-8,-20,0],n:[0,50,0],R:[-.34,.86,-.1],b:[-.3,.6,-.75]},{t:.66,p:[0,.93,-.06],r:[-14,-36,0],s:[-18,-14,0],R:[-.22,1.02,-.12],b:[-.2,.3,-.93]},{t:.8,p:[0,.6,.36],r:[36,0,0],s:[28,0,0],n:[-30,0,0],R:[-.06,.12,.62],b:[0,-.3,.95],lw:[.24,.09,.66],rw:[-.22,.12,-.24]},{t:1.2},{t:1.5,...x4})},ecut:{dur:1.2,hit:.6,k:h4({t:0,...x4},{t:.26,p:[0,.82,-.08],r:[0,-50,0],s:[-4,-26,0],n:[-2,62,0],R:[-.4,.78,-.08],L:[-.14,.66,.16],b:[-.3,.75,-.58]},{t:.5,p:[0,.84,-.1],R:[-.42,.82,-.12]},{t:.6,p:[.02,.72,.28],r:[20,14,0],s:[16,18,0],n:[-18,-18,0],R:[-.04,.32,.64],b:[.3,.05,.95],L:[.26,.2,.3],...E4},{t:.7,r:[24,42,0],s:[20,34,0],n:[-16,-44,0],R:[.36,0,.34],b:[.8,-.45,-.3]},{t:.9},{t:1.2,...x4})},back:{dur:1,hit:.42,k:h4({t:0,...x4},{t:.28,p:[0,.74,.02],r:[20,46,0],s:[18,32,0],n:[-14,-46,0],R:[.4,.02,.18],b:[.7,-.3,-.62],L:[.44,.1,.1]},{t:.42,p:[-.02,.8,.24],r:[8,-6,0],s:[6,-8,0],n:[-8,10,0],R:[-.02,.36,.64],b:[-.25,.15,.95],...e3},{t:.52,r:[0,-44,0],s:[-6,-34,0],n:[-4,48,0],R:[-.52,.6,.12],b:[-.75,.5,-.35]},{t:.7},{t:1,...x4})},charge:{dur:1,k:h4({t:0,...x4,p:[0,.7,0],r:[38,14,0],s:[14,10,0],n:[-36,-10,0],L:[.24,.44,.4],R:[-.4,.1,-.3],b:[-.3,.3,-.9],eL:[.8,.2,.6]})},roar:{dur:1.7,k:h4({t:0,...x4},{t:.4,p:[0,.76,0],r:[18,0,0],s:[24,0,0],n:[8,0,0],R:[-.3,.1,.4],L:[.3,.1,.4],b:[-.3,-.5,.8]},{t:.75,p:[0,.94,0],r:[-8,0,0],s:[-18,0,0],n:[-18,0,0],R:[-.7,.66,.06],L:[.7,.66,.06],b:[-.5,.85,.1],eL:[.6,-1,0],eR:[-.6,-1,0]},{t:1.35},{t:1.7,...x4})},watch:{dur:3,k:h4({t:0,p:[0,.91,0],r:[2,0,0],s:[4,0,0],n:[0,-16,0],R:[-.3,-.02,.1],L:[.3,0,.06],b:[-.1,-.5,.85],lw:[.15,.09,.04],rw:[-.16,.09,-.04],g:.9},{t:1.5,p:[.01,.905,0],s:[6,0,0],n:[4,18,0]},{t:3,p:[0,.91,0],s:[4,0,0],n:[0,-16,0]})},fold:{dur:3,k:h4({t:0,p:[0,.92,0],r:[0,-10,0],s:[2,-6,0],n:[0,14,0],R:[-.32,0,.14],L:[.3,.04,.1],b:[-.25,-.62,.74],c:[.25,-.62,.74],lw:[.16,.09,.08],rw:[-.17,.09,-.08],g:1},{t:1.5,p:[.005,.914,0],s:[4,-6,0],n:[2,14,0]},{t:3,p:[0,.92,0],s:[2,-6,0],n:[0,14,0]})},calm:{dur:3,k:h4({t:0,p:[0,.92,0],r:[2,-8,0],s:[2,-4,0],n:[0,10,0],R:[-.3,-.02,.1],L:[.3,0,.08],lw:[.15,.09,.08],rw:[-.16,.09,-.08],g:.35},{t:1.5,p:[.005,.913,0],s:[5,-4,0],n:[3,12,0]},{t:3,p:[0,.92,0],s:[2,-4,0],n:[0,10,0]})},kneel:{dur:2,k:h4({t:0,p:[0,.5,0],r:[20,-20,0],s:[20,0,0],n:[6,0,0],RW:[-.24,.72,.42],L:[.3,.1,.3],b:[0,-.99,.1],lw:[.2,.09,.36],rw:[-.16,.13,-.3],g:1})}});var t3=1/60,n3=class{id;hero;foe;kind;x=0;y=0;z=0;vx=0;vy=0;vz=0;h=0;hp;max;radius;act=`free`;anim=``;t=0;len=0;seq=0;struck=!1;rate=1;combo=0;queued=0;jumps=0;safe=0;dashWait=0;energy=0;guard=0;flip=!1;climbed=!1;victim=null;sheathed=!0;calm=9;awake=!0;wait=0;token=!1;side=1;plan=0;rage=!1;flash=0;gone=0;red=!1;stage=0;burn=0;cold=0;fake=!1;count=0;move=null;constructor(e,t,n){this.id=e,this.kind=n,this.hero=n?null:t,this.foe=n?t:null,this.hp=this.max=t.hp,this.radius=this.foe?.radius??.38}get big(){return!!this.foe?.trick}set(e,t=0,n=``,r=1){this.act=e,this.t=0,this.len=t,this.anim=n,this.rate=r,this.struck=!1,this.seq++}},r3=23,i3=e=>Math.atan2(Math.sin(e),Math.cos(e)),a3=(e,t,n)=>Math.min(n,Math.max(t,e)),o3=1.35,s3=class{hero;foes=[];shots=[];orbs;level;map;zones=[];xp=0;form=0;swords=[];events=[];time=0;freeze=0;phase=`play`;phaseT=0;done;now=-1;wave=0;spawnT=0;shrine=-1;combo=0;comboT=0;best=0;kills=0;hurts=0;parries=0;falls=0;deaths=0;takes=0;next=1;have=new Set;open=new Set;floors;lock=null;timers=new Map;rung=0;warped=!1;trips=new Set;lit=new Set;told=0;chain=null;seed;constructor(e,t,n=7,r=y2,i=0){this.map=r,this.floors=r.floors.map(e=>e.move?{...e}:e),this.xp=i,this.form=T2(i),this.level=t,this.seed=n,this.hero=new n3(0,e,null),this.done=this.map.fights.map(()=>!1),this.orbs=this.map.orbs.map(e=>({x:e.x,y:e.y??0,z:e.z,taken:!1}));let a=this.map.start;Object.assign(this.hero,{x:a.x,z:a.z,h:a.h}),this.map.fights.forEach((e,t)=>{e.at.r||this.spawn(e,t,0)});for(let e of r.sleepers??[])this.add(e.k,e.x,e.z,e.y??0,e.h,!1)}rnd(){return this.seed=this.seed*0x41c64e6d+12345&0x7fffffff,this.seed/0x7fffffff}say(e,t,n=0,r=1.1){this.events.push({type:e,x:t.x,y:t.y+r,z:t.z,power:n,id:typeof t.id==`number`?t.id:-1})}get boss(){return this.foes.find(e=>e.big&&!e.fake&&e.hp>0)??this.foes.find(e=>e.big&&!e.fake)}has(e){return!!this.hero.hero.effects?.includes(e)}alive(){return this.foes.filter(e=>e.hp>0)}floor(e,t,n){let r=null;for(let i of this.floors)if(Math.abs(e-i.x)<=i.w/2&&Math.abs(t-i.z)<=i.d/2&&this.solid(i)){let t=i.y-(i.slope??0)*Math.abs(e-i.x);t<=n+.45&&(r===null||t>r)&&(r=t)}for(let i of this.map.walls)(i.kind===`crate`||i.kind===`fence`||i.kind===`cliff`)&&Math.abs(e-i.x)<=i.w/2&&Math.abs(t-i.z)<=i.d/2&&i.y1<=n+.25&&(r===null||i.y1>r)&&(r=i.y1);return r}solid(e){return(!e.need||this.has_(e.need))&&(!e.blink||this.stays(e)>0)}stays(e){if(!e.blink)return 99;let[t,n,r]=e.blink;return t*n-(this.time+r)%t}has_(e){for(let t of e)if(!this.have.has(t))return!1;return!0}kindAt(e){for(let t of this.floors)if(t.kind===`ice`&&Math.abs(e.x-t.x)<=t.w/2&&Math.abs(e.z-t.z)<=t.d/2&&Math.abs(e.y-t.y)<.1)return`ice`;return null}carry(){this.floors.forEach((e,t)=>{if(!e.move)return;let n=this.map.floors[t],[r,i,a,o]=e.move,s=.5-.5*Math.cos(this.time/o*Math.PI*2),c=n.x+r*s-e.x,l=n.y+i*s-e.y,u=n.z+a*s-e.z;for(let t of[this.hero,...this.foes])t.act!==`air`&&t.act!==`aircut`&&Math.abs(t.y-e.y)<.12&&Math.abs(t.x-e.x)<=e.w/2&&Math.abs(t.z-e.z)<=e.d/2&&(t.x+=c,t.y+=l,t.z+=u);e.x+=c,e.y+=l,e.z+=u})}rock(e){let t=this.map.rocks[e],n=(this.time+t.phase)%t.every,r=Math.max(0,n-.55)*7.5;return r>t.len?null:{x:t.x+t.dx*r,z:t.z+t.dz*r,y:t.y+Math.max(0,7*(1-(n/.55)**2)),go:r}}ledge(e,t,n){for(let r of this.floors)if(Math.abs(e-r.x)<=r.w/2&&Math.abs(t-r.z)<=r.d/2&&this.solid(r)){let t=r.y-(r.slope??0)*Math.abs(e-r.x);if(t>n+.2&&t<n+2.4)return t}return null}shut(e){return e.need===void 0?e.fight===void 0||!this.done[e.fight]:!this.open.has(e)}push(e){let t=!1;for(let n of this.map.walls)!this.shut(n)||e.y>n.y1-.25||e.y+1.7<(n.y0??0)||(t=this.box(e,n.x,n.z,n.w,n.d)||t);for(let n of this.map.floors)n.kind===`roof`&&e.y<n.y-.5-n.slope*Math.abs(e.x-n.x)&&(t=this.box(e,n.x,n.z,n.w-1.2,n.d-1.2)||t);if(this.now>=0&&this.map.fights[this.now].door){let n=this.map.fights[this.now].door;t=this.box(e,n.x,n.z,n.w,n.d)||t}return t}box(e,t,n,r,i){let a=e.x-t,o=e.z-n,s=r/2+e.radius-Math.abs(a),c=i/2+e.radius-Math.abs(o);return s<=0||c<=0?!1:(s<c?(e.x+=Math.sign(a||1)*s,e.vx=0):(e.z+=Math.sign(o||1)*c,e.vz=0),!0)}move(e){let t=e.x,n=e.z;e.x+=e.vx*t3,e.z+=e.vz*t3;let r=this.push(e),i=this.floor(e.x,e.z,e.y);if(e.kind&&(i===null||i<e.y-1)&&e.y>=-.1&&(e.x=t,e.z=n,e.vx=e.vz=0,i=this.floor(t,n,e.y)),e.vy<=0&&i!==null&&e.y<=i+(e.act===`air`||e.act===`aircut`||e.vy<-1?.02:.3)){let t=-e.vy;e.y=i,e.vy=0,(e.act===`air`||e.act===`aircut`)&&(e.act===`air`&&e.set(`free`),e.jumps=0,e.climbed=!1,this.say(`land`,e,t,0))}else e.vy-=r3*t3,e.y+=e.vy*t3,i!==null&&e.y<i&&e.vy<=0&&(e.y=i),e===this.hero&&[`free`,`block`,`cut`].includes(e.act)&&i===null&&(e.set(`air`),e.jumps=Math.max(e.jumps,1));return r}slow(e,t){let n=Math.exp(-.016666666666666666*t);e.vx*=n,e.vz*=n}face(e,t,n){let r=i3(t-e.h);e.h=i3(e.h+a3(r,-n*t3,n*t3))}step(e){if(this.events.length=0,this.freeze>0)this.freeze-=t3,e.attack&&(this.hero.queued=.3);else{this.time+=t3,this.phaseT+=t3,this.carry();for(let[e,t]of this.timers)Math.ceil(t)!==Math.ceil(t-.016666666666666666)&&this.say(`tick`,this.hero,t),t-.016666666666666666<=0?(this.timers.delete(e),this.have.delete(e)):this.timers.set(e,t-t3);this.comboT>0&&(this.comboT-=.016666666666666666)<=0&&(this.combo=0),this.play(e);for(let e of this.foes)this.think(e);this.fly(),this.burnt(),this.apart(),this.places(),this.foes=this.foes.filter(e=>e.gone<1.6)}}play(e){let t=this.hero,n=t.hero,r=Math.hypot(e.x,e.z);if(t.t+=t3,t.safe-=t3,t.dashWait-=t3,t.queued-=t3,t.flash-=t3,t.guard=e.block?t.guard+t3:0,this.phase===`over`){this.slow(t,6),this.move(t);return}if(this.phase===`won`){this.slow(t,8),t.act!==`win`&&t.y===(this.floor(t.x,t.z,t.y)??0)&&t.t>t.len&&t.set(`win`),this.move(t);return}this.watch(e),e.attack&&(t.queued=.28);let i=t.act===`free`||t.act===`block`||t.act===`parry`||t.act===`cut`&&t.struck||t.act===`cut`&&t.t<.06;switch(e.dash&&t.dashWait<=0&&(i||t.act===`air`)?(r>.2&&(t.h=Math.atan2(e.x,e.z)),t.set(`dash`,.28),t.dashWait=.55,t.safe=.3,t.vy=0,this.say(`dash`,t),this.foes.some(e=>e.hp>0&&[`cut`,`heavy`,`charge`].includes(e.act)&&!e.struck&&Math.hypot(e.x-t.x,e.z-t.z)<3.4)&&(this.gain(9),this.say(`dodge`,t))):e.power&&t.energy>=100&&i?(t.energy=0,t.safe=1.6,this.aim(t,e,9),t.set(`power`,b4.power.dur,`power`),t.vx=t.vz=0,this.say(`power`,t)):e.jump&&(i||t.act===`air`)&&t.jumps<2&&(t.flip=t.jumps===1,t.jumps++,t.vy=t.flip?7.8:8.6,t.set(`air`),this.say(`jump`,t,t.jumps,0),r>.2&&(t.vx=e.x*n.run,t.vz=e.z*n.run)),t.act){case`free`:case`block`:case`parry`:{if(t.climbed=!1,t.act===`parry`&&t.t<.3&&t.queued<=0){this.slow(t,8);break}if(t.queued>0){this.strike(e);break}e.block&&t.act!==`block`?t.set(`block`,0,n.hands===`one`?`guard1`:`guard2`):!e.block&&t.act!==`free`&&t.set(`free`);let i=this.kindAt(t)===`ice`,a=this.lock&&Math.hypot(this.lock.x-t.x,this.lock.z-t.z)<7?this.lock:null,o=n.run*(t.act===`block`?.35:a?.92:1),s=1-Math.exp(-.016666666666666666*(i?r>.1?2.6:.9:r>.1?13:16));if(t.vx+=(e.x*o-t.vx)*s,t.vz+=(e.z*o-t.vz)*s,t.act===`block`){let n=a??this.near(t,7);this.face(t,n?Math.atan2(n.x-t.x,n.z-t.z):r>.1?Math.atan2(e.x,e.z):t.h,12)}else a?this.face(t,Math.atan2(a.x-t.x,a.z-t.z),13):r>.1&&this.face(t,Math.atan2(e.x,e.z),13);break}case`air`:{let i=1-Math.exp(-.08333333333333333);if(t.vx+=(e.x*n.run-t.vx)*i,t.vz+=(e.z*n.run-t.vz)*i,r>.1&&this.face(t,Math.atan2(e.x,e.z),9),r>.3&&!t.climbed&&t.vy<3){let n=this.ledge(t.x+e.x/r*1.1,t.z+e.z/r*1.1,t.y);if(n!==null){t.climbed=!0,t.flip=!1,t.vy=Math.sqrt(46*(n-t.y+.35)),t.set(`air`),this.say(`jump`,t,1,0);break}}t.queued>0&&(t.queued=0,this.aim(t,e,4),t.set(`aircut`,b4.aircut.dur,`aircut`),t.vy=Math.max(t.vy,1.5),this.say(`cut`,t,1.2));break}case`aircut`:!t.struck&&t.t>=b4.aircut.hit&&(t.struck=!0,t.vy=-9,this.sweep(t,n.reach+.35,2,n.damage*1.25,!0)),t.t>=t.len&&t.set(this.floor(t.x,t.z,t.y)===t.y?`free`:`air`);break;case`dash`:t.vx=Math.sin(t.h)*14.5,t.vz=Math.cos(t.h)*14.5,t.vy=Math.max(t.vy,0),t.t>=t.len&&(t.vx*=.35,t.vz*=.35,t.set(this.floor(t.x,t.z,t.y)===t.y?`free`:`air`));break;case`cut`:{let r=b4[t.anim];if(!t.struck&&t.t*t.rate>=r.hit){t.struck=!0;let e=t.combo===3;this.sweep(t,n.reach+(e?.3:0),e?3.2:1.35,n.damage*[1,1.05,1.3,1.6][t.combo],t.combo>=2)}this.slow(t,t.struck?10:2.5),t.queued>0&&t.struck&&t.t*t.rate>r.hit+.12?this.strike(e):t.t>=t.len&&t.set(`free`);break}case`take`:{let e=t.victim;!t.struck&&t.t>=b4.stab.hit&&(t.struck=!0,this.harm(e,999,t,!0),this.takes++,this.say(`take`,e,1),this.freeze=.1),this.slow(t,14),t.t>=t.len&&t.set(`free`);break}case`power`:this.power(t);break;case`evolve`:this.slow(t,12),t.safe=1,t.t>=t.len&&t.set(`free`);break;case`hurt`:this.slow(t,6),t.t>=t.len&&t.set(`free`);break;case`down`:this.slow(t,4),t.t>=.9&&(t.set(`rise`,.75,`rise`),t.safe=1.3);break;case`rise`:t.t>=t.len&&t.set(`free`)}this.move(t),t.y<(this.map.drop??-5)&&(this.falls++,this.say(`fall`,t),t.hp=Math.max(1,t.hp-15),this.back())}back(){let e=this.hero,t=this.shrine<0?this.map.start:this.map.shrines[this.shrine];Object.assign(e,{x:t.x,z:t.z-(`h`in t||this.map.n?0:1.2),y:`y`in t&&t.y||0,vx:0,vy:0,vz:0,jumps:0,safe:1.5}),e.h=this.map.view(t.x,t.z,!1),e.set(`free`)}retry(){this.deaths++,this.zones=[],this.foes=this.foes.filter(e=>!e.awake),this.now>=0&&(this.now=-1),this.shots=[],this.chain=null,this.lock=null,this.phase=`play`,this.phaseT=0,this.hero.hp=this.hero.max,this.hero.energy=Math.max(this.hero.energy,50),this.combo=0,this.back(),this.map.fights[0].at.r||this.done[0]||this.foes.length||this.spawn(this.map.fights[0],0,0)}refit(e){let t=this.hero,n=t.hp/t.max;t.hero=e,t.max=e.hp,t.hp=Math.min(t.max,Math.max(1,t.max*n))}near(e,t,n){let r=null,i=t;for(let a of this.foes){if(a.hp<=0||Math.abs(a.y-e.y)>1.8)continue;let o=Math.hypot(a.x-e.x,a.z-e.z),s=o+(n===void 0?0:Math.abs(i3(Math.atan2(a.x-e.x,a.z-e.z)-n)))*.9;o<t&&s<i+(n===void 0?0:1.2)&&(i=s,r=a)}return r}watch(e){let t=this.hero,n=this.lock,r=e=>Math.hypot(e.x-t.x,e.z-t.z),i=(e,n)=>this.foes.filter(i=>i.hp>0&&i.awake&&i!==n&&r(i)<e&&Math.abs(i.y-t.y)<3).sort((e,t)=>r(e)-r(t))[0]??null;n&&(n.hp<=0||!this.foes.includes(n)||r(n)>15)&&(this.lock=n.hp<=0?i(9):null),e.lock&&(this.lock=i(15,this.lock??void 0),this.lock&&this.say(`lock`,this.lock)),t.act!==`free`&&t.act!==`air`&&t.act!==`dash`?(t.calm=0,t.sheathed=!1):i(4.5)?(t.calm=.4,t.sheathed=!1):(t.calm+=t3,(t.calm>5||t.calm>.7&&Math.hypot(t.vx,t.vz)>3)&&(t.sheathed=!0))}aim(e,t,n){let r=Math.hypot(t.x,t.z)>.2,i=r?Math.atan2(t.x,t.z):e.h,a=this.lock,o=a&&a.hp>0&&Math.hypot(a.x-e.x,a.z-e.z)<n&&Math.abs(a.y-e.y)<1.8&&(!r||Math.abs(i3(Math.atan2(a.x-e.x,a.z-e.z)-i))<1.1)?a:this.near(e,n,i);if(!o){let t=this.map.switches?.find(t=>!this.have.has(t.id)&&t.kind!==`plate`&&Math.abs(t.y-e.y)<1.5&&Math.hypot(t.x-e.x,t.z-e.z)<3);if(t)return e.h=Math.atan2(t.x-e.x,t.z-e.z),null}return o?e.h=Math.atan2(o.x-e.x,o.z-e.z):r&&(e.h=Math.atan2(t.x,t.z)),o}strike(e){let t=this.hero,n=t.hero,r=t.act===`cut`;t.queued=0,t.combo=r?(t.combo+1)%4:0;let i=this.aim(t,e,4.6);if(i&&!i.awake&&Math.hypot(i.x-t.x,i.z-t.z)<2.6&&Math.abs(i3(t.h-i.h))<1.3){t.victim=i,t.x=i.x-Math.sin(i.h)*1.2,t.z=i.z-Math.cos(i.h)*1.2,t.h=i.h,t.vx=t.vz=0,t.set(`take`,b4.stab.dur,`stab`),t.safe=1.1;return}i?.awake&&(this.lock=i),t.anim=n.hands+(t.combo+1);let a=b4[t.anim],o=n.quick,s=a.hit/o;t.set(`cut`,a.dur/o,t.anim,o);let c=2.6;i&&(c=a3((Math.hypot(i.x-t.x,i.z-t.z)-i.radius-.85)/s,-1,13)),t.vx=Math.sin(t.h)*c,t.vz=Math.cos(t.h)*c,this.say(`cut`,t,t.combo===3?1.5:1)}sweep(e,t,n,r,i){for(let r of this.map.switches??[])r.kind!==`plate`&&!this.have.has(r.id)&&Math.abs(r.y-e.y)<2&&Math.hypot(r.x-e.x,r.z-e.z)<t+1&&Math.abs(i3(Math.atan2(r.x-e.x,r.z-e.z)-e.h))<n+.3&&this.press(r);let a=!1;for(let o of this.foes){if(o.hp<=0)continue;let s=o.x-e.x,c=o.z-e.z,l=Math.hypot(s,c);l-o.radius>t||Math.abs(o.y-e.y)>1.9||l>.7&&Math.abs(i3(Math.atan2(s,c)-e.h))>n||(this.harm(o,r*(o.act===`stun`?1.6:1),e,i),a=!0)}for(let n of this.shots)!n.mine&&Math.hypot(n.x-e.x,n.z-e.z)<t+.3&&(n.life=0,this.say(`block`,n,.4,0),this.gain(3));a&&(this.freeze=Math.max(this.freeze,i?.065:.04))}press(e){if(e.order&&e.order!==this.rung+1){this.rung=0;for(let e of this.map.switches)e.order&&this.have.delete(e.id);this.say(`wrong`,e)}else e.order&&(this.rung=e.order),e.secs&&this.timers.set(e.id,e.secs),this.have.has(e.id)||this.say(`switch`,e,e.order??1),this.have.add(e.id)}gain(e){let t=this.hero;t.energy=Math.min(100,t.energy+e*(t.hp<t.max*.3?2:1)*(t.hero.breath??1))}power(e){let t=e.hero;if(e.vx=e.vz=0,!e.struck&&e.t>=b4.power.hit){if(e.struck=!0,this.say(`burst`,e,1),t.power===`wave`||t.power===`dragon`)this.shots.push({dragon:t.power===`dragon`,x:e.x,y:e.y+1,z:e.z,vx:Math.sin(e.h)*17,vz:Math.cos(e.h)*17,h:e.h,life:1,mine:!0,wave:!0,hit:new Set,from:e}),this.say(`wave`,e);else if(t.power===`ring`)for(let t of this.foes)t.hp>0&&Math.hypot(t.x-e.x,t.z-e.z)<5.6&&Math.abs(t.y-e.y)<3&&this.harm(t,62*this.might,e,!0,!0);else if(t.power===`storm`)for(let t of this.foes)t.hp>0&&Math.hypot(t.x-e.x,t.z-e.z)<9.5&&Math.abs(t.y-e.y)<4&&(this.say(`strike`,t,1,0),this.harm(t,105*this.might,e,!0,!0));else if(t.power===`bolt`){let t=e,n=78*this.might,r=this.alive();for(let i=0;i<7;i++){r.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));let a=r[0];if(!a||Math.hypot(a.x-t.x,a.z-t.z)>(i?7:10)||(r.length>1&&r.shift(),this.say(`bolt`,t,a.id),this.harm(a,n,e,!0,!0),a.hp>0&&!a.big&&a.set(`stun`,1.6,`dazed`),t=a,n*=.86,a.hp<=0&&r[0]===a))break}}else{let n=this.alive().filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<9.5&&Math.abs(t.y-e.y)<2).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z)),r=[];for(let e=0;e<(t.power===`step`?Math.min(6,n.length*2):Math.min(6,n.length*3));e++)r.push(n[e%n.length]);this.chain={list:r,t:0}}}if(this.chain){let n=this.chain;if((n.t-=.016666666666666666)<=0){let r=n.list.shift();for(;r&&r.hp<=0;)r=n.list.shift();if(!r)this.chain=null,e.t=Math.max(e.t,e.len-.25);else{n.t=.15,this.say(`warp`,e);let i=t.power===`step`?r.h:this.rnd()*6.28,a=r.x-Math.sin(i)*1.15,o=r.z-Math.cos(i)*1.15;this.floor(a,o,e.y)===null&&(a=r.x,o=r.z),e.x=a,e.z=o,this.push(e),e.h=Math.atan2(r.x-e.x,r.z-e.z),e.anim=t.hands+(1+n.list.length%3),e.t=.7,e.seq++,this.harm(r,(t.power===`step`?46:27)*this.might,e,!0,!0),this.say(`warp`,e,1)}}if(e.safe=.6,this.chain)return}e.t>=e.len&&e.set(`free`)}get might(){return 1+.16*this.form}harm(e,t,n,r,i=!1){let a=e.big,o=e.kind===`brute`||e.kind===`bearer`,s=e.hp;if(e.hp<=0)return;if(e.fake){this.vanish(e);return}let c=t>900?1:this.shield(e,n,r,i);if(c<=.05){if(this.say(`block`,e,1,1.3),this.hero.act===`cut`){let t=Math.atan2(this.hero.x-e.x,this.hero.z-e.z);this.hero.vx=Math.sin(t)*3,this.hero.vz=Math.cos(t)*3}e.awake||=!0;return}t*=c,e.awake||(e.awake=!0,t*=1.5),a&&e.act===`roar`&&(t*=.3),e.hp-=t,e.flash=.12;let l=Math.atan2(e.x-n.x,e.z-n.z);if(this.combo++,this.comboT=2.4,this.best=Math.max(this.best,this.combo),this.hero.act!==`power`&&this.gain(r?6:4.5),this.say(`hit`,e,r?1:.5,1.15*e.foe.look.scale),this.touch(e,t),e.hp<=0&&s>0){if(e.hp=0,e.token=!1,e.set(`dead`),e.vx=Math.sin(l)*(r?4.5:3),e.vz=Math.cos(l)*(r?4.5:3),e.h=l+Math.PI,this.kills++,this.xp+=e.foe.xp,this.gain(12),this.say(`die`,e,1),!a&&this.rnd()<this.level.orbs&&this.orbs.push({x:e.x,y:e.y,z:e.z,taken:!1}),a&&!this.foes.some(e=>e.big&&!e.fake&&e.hp>0)){for(let e of this.foes)if(e.hp>0){if(e.fake){this.vanish(e);continue}e.hp=0,e.set(`dead`),this.say(`die`,e,1)}}return}if(e.act===`stun`){e.vx=Math.sin(l)*1.2,e.vz=Math.cos(l)*1.2;return}if(a&&!i||o&&!i&&!r||e.act===`roar`||a&&e.act!==`free`)return;e.token=!1,e.set(`hurt`,r?.62:.42,r?`gut`:`hit`),e.h=l+Math.PI;let u=o||a?.5:1;e.vx=Math.sin(l)*(r?5:2.6)*u,e.vz=Math.cos(l)*(r?5:2.6)*u,e.wait=Math.max(e.wait,.3)}get mercy(){return Math.max(.5,1-.08*this.deaths)}vanish(e){e.hp=0,e.gone=.75,e.set(`dead`),this.say(`warp`,e)}touch(e,t){let n=this.hero;if(this.has(`burn`)&&(e.burn=2.6),this.has(`frost`)&&(e.cold=1.8),this.has(`heal`)&&(n.hp=Math.min(n.max,n.hp+1.1)),this.has(`spark`)&&this.combo%4==0)for(let n of this.alive())n!==e&&!n.fake&&Math.hypot(n.x-e.x,n.z-e.z)<5&&(n.hp=Math.max(1,n.hp-t*.7),n.flash=.12,this.say(`bolt`,e,n.id))}shield(e,t,n,r){if(e.act===`stun`||e.act===`watch`)return 1;let i=Math.abs(i3(Math.atan2(t.x-e.x,t.z-e.z)-e.h))<1.25,a=e.struck&&(e.act===`cut`||e.act===`heavy`);if(e.foe.blocks||e.foe.trick===`guard`)return!i||a?1:this.has(`break`)||r?.75:n&&e.foe.blocks?(e.token=!1,e.set(`stun`,1.2,`dazed`),this.say(`parry`,e,.5,1.2),.4):0;switch(e.foe.trick){case`iron`:return i?r||this.has(`break`)?.5:.14:1.35;case`twins`:return this.foes.some(t=>t!==e&&t.big&&t.hp>0&&Math.hypot(t.x-e.x,t.z-e.z)<4.6)?.25:1;case`gunner`:return .6;case`rival`:return a?1:.5;case`banner`:return+!this.foes.some(e=>e.kind===`bearer`&&e.hp>0);default:return 1}}wound(e,t,n,r){let i=this.hero;if(i.safe>0||this.phase!==`play`||i.act===`down`||i.act===`power`||i.act===`evolve`)return`miss`;t*=(1+(this.map.hard-1)*.35)*this.mercy;let a=Math.atan2(e.x-i.x,e.z-i.z),o=Math.abs(i3(a-i.h))<1.9;if(!n&&o&&(i.act===`block`||i.guard>0&&i.act===`free`))return i.guard<=this.level.parry?(i.h=a,i.set(`parry`,.4,`parry`),i.safe=.35,this.parries++,this.gain(20),this.say(`parry`,i,1,1.3),this.freeze=.11,`parry`):(i.vx=-Math.sin(a)*3.4,i.vz=-Math.cos(a)*3.4,i.hp=Math.max(1,i.hp-t*this.level.hurt*.12),this.gain(3),this.say(`block`,i,1,1.25),`block`);i.hp-=t*this.level.hurt,i.flash=.16,this.hurts++,this.combo=0,this.chain=null,this.gain(5),this.say(`hurt`,i,r?1:.6),this.freeze=.05,i.h=a,i.hp<=0?(i.hp=0,i.set(`dead`),this.phase=`over`,this.phaseT=0,this.say(`over`,i)):r?(i.set(`down`,0,`down`),i.safe=1):(i.set(`hurt`,.34,`hit`),i.safe=.55);let s=r?6:e.kind===`archer`||e.foe?.keep?1:3;return i.vx=-Math.sin(a)*s,i.vz=-Math.cos(a)*s,`hit`}spawn(e,t,n){for(let t of e.waves[n])this.add(t.k,t.x,t.z,t.y??0,t.h,!t.asleep);e.at.r&&(this.now=t,this.wave=n,e.door||e.frees!==void 0)&&this.say(`boss`,this.foes[this.foes.length-1])}add(e,t,n,r,i,a=!0){var o;let s=new n3(this.next++,e.startsWith(`lost`)?(o=h2(this.hero.hero.id)[+e.slice(4)],{name:`${o.name}, taken by the shadow`,hp:300,run:o.run*.8,damage:13,reach:o.reach+.25,weapon:o.weapon,radius:.42,voice:o.voice,xp:90,tempo:.9,trick:`lost`,chain:2,tip:`Do not give up on ${o.name}. Parry, dash and set ${o.name} free`,moves:[[`cut`,`blink`,`cut`,`heavy`],[`cut`,o.power===`wave`?`wave`:`blink`,`cut`,`charge`]],look:{...o.look,scale:o.look.scale*1.03,main:1709348,trim:8011712,plate:3809880,dark:1051928,hood:o.look.hood===void 0?void 0:1577506,shoulder:o.look.shoulder===void 0?void 0:4861816,guards:3810656,eyes:0xc07aff,rim:0xa05cff,clothColor:2890312,glow:.8}}):m2[e],e);return s.hp=s.max*=s.big?(1+(this.map.hard-1)*.5)*this.mercy:this.map.hard,Object.assign(s,{x:t,y:r,z:n,h:i??Math.atan2(this.hero.x-t,this.hero.z-n),awake:a,side:this.rnd()<.5?-1:1,wait:.7+this.rnd()*.8}),s.set(a?`free`:`watch`),s.big&&s.set(`roar`,1.7,`roar`),this.foes.push(s),s.foe.trick===`banner`&&this.call(s),s}pace(e){return this.level.pace*(e.rage?.82:1)*(e.foe.tempo??1)}warn(e,t,n,r){let i=this.pace(e),a=b4[n];e.red=r,e.set(t,a.dur*i,n,1/i),this.say(`warn`,e,+!!r,2*e.foe.look.scale)}think(e){if(e.y<(this.map.drop??-5)-1&&e.hp>0){if(e.big&&!e.fake){let t=this.map.fights[Math.max(0,this.now)].at;Object.assign(e,{x:t.x,z:t.z,y:t.y??0,vx:0,vy:0,vz:0}),this.say(`warp`,e)}else e.hp=0,e.gone=1,this.kills++,this.xp+=e.foe.xp,e.set(`dead`);return}e.cold>0&&(e.cold-=t3),e.burn>0&&e.hp>0&&(e.burn-=t3,e.hp=Math.max(1,e.hp-t3*7*this.might)),e.t+=t3*(e.cold>0&&e.act!==`dead`&&e.act!==`stun`?.66:1),e.flash-=t3;let t=this.hero,n=e.foe,r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||.01,o=Math.atan2(r,i),s=this.pace(e),c=n.trick;if(e.act===`dead`)this.slow(e,5),this.move(e),(!e.big||c===`lost`||e.fake||this.now>=0)&&e.t>(c===`lost`?1.6:.75)&&(e.gone+=t3);else if(e.act===`watch`)(a<8&&Math.abs(i3(o-e.h))<1||e.awake)&&(e.awake=!0,e.set(`free`),e.wait=.5,this.say(`alert`,e,0,2));else if(this.phase!==`play`)this.slow(e,8),e.act!==`free`&&e.t>e.len&&e.set(`free`),this.move(e);else{switch(e.act){case`free`:{e.wait-=t3,this.face(e,o,c===`iron`?1.7:c===`guard`?3.4:7);let s=this.foes.filter(e=>e.token&&e.hp>0).length;e.wait<=0&&!e.token&&(c===`twins`?!this.foes.some(e=>e.big&&e.token&&e.hp>0):s<this.level.together||e.big&&!e.fake)&&(e.token=!0);let l=0,u=0;if(e.kind===`archer`){if(l=a<5?-1:+(a>13),u=e.y>1?0:.35,e.token&&a<19&&this.sight(e)){this.warn(e,`bow`,`bow`,!1);break}e.token&&a>=19&&(e.token=!1)}else if(c===`twins`&&!e.token)l=a>9?1:a<7?-.8:0,u=.5;else if(n.keep&&e.token){if(this.boss_(e,a))break;l=a<n.keep-2.5?-1:+(a>n.keep+3),u=.5,(e.move===`heavy`||e.move===`cut`)&&(l=+(a>n.reach-.35),u=0)}else if(e.token){let r=n.reach-.35;if(l=+(a>r),e.big){if(this.boss_(e,a))break}else if(a<=r+.15&&Math.abs(t.y-e.y)<1.5){let t=e.kind===`brute`||e.kind===`bearer`&&this.rnd()<.4;this.warn(e,t?`heavy`:`cut`,t?`heavy`:e.kind===`ninja`&&this.rnd()<.5?`back`:`ecut`,t);break}}else l=a>4.4?1:a<3.1?-.7:0,u=.45;let d=n.run*(e.rage?1.2:1)*(e.cold>0?.5:1),f=r/a,p=i/a,m=1-Math.exp(-.11666666666666667);e.vx+=((f*l+p*u*e.side)*d-e.vx)*m,e.vz+=((p*l-f*u*e.side)*d-e.vz)*m,this.move(e)&&(e.side=-e.side);return}case`cut`:{let r=b4[e.anim].hit*s;if(e.t<r-.12&&this.face(e,o,5),!e.struck&&e.t>r-.16){let t=a3((a-e.radius-.9)/.16,0,7);e.vx=Math.sin(e.h)*t,e.vz=Math.cos(e.h)*t}else this.slow(e,9);if(!e.struck&&e.t>=r&&(e.struck=!0,this.say(`cut`,e,.8),a<n.reach+.45&&Math.abs(i3(o-e.h))<1&&Math.abs(t.y-e.y)<1.4&&this.wound(e,n.damage,!1,!1)===`parry`)){e.token=!1,e.big&&c!==`guard`&&++e.combo<(n.chain??2)?(e.vx=-Math.sin(e.h)*3,e.vz=-Math.cos(e.h)*3):(e.combo=0,e.set(`stun`,e.big?c===`guard`?2.8:2.2:1.8,`dazed`));break}let i=e.big&&!e.fake&&e.count+1<(n.chain??2);if(e.t>=e.len*(i?.72:1)){if(i){let t=e.count+1;this.warn(e,`cut`,t%2?`back`:`ecut`,!1),e.count=t}else e.count=0,e.combo=0,this.rest(e,.7)}break}case`heavy`:{let r=b4.heavy.hit*s;if(e.t<r-.2&&this.face(e,o,3.4),!e.struck&&e.t>r-.22){let t=a3((a-1.5)/.22,0,e.big?14:7);e.vx=Math.sin(e.h)*t,e.vz=Math.cos(e.h)*t}else this.slow(e,10);if(!e.struck&&e.t>=r){e.struck=!0;let r=e.big?3.3:2.1,i=e.x+Math.sin(e.h)*1.3,a=e.z+Math.cos(e.h)*1.3;this.say(`slam`,{x:i,y:e.y,z:a,id:e.id},e.big?1:.6,0),Math.hypot(t.x-i,t.z-a)<r&&t.y-e.y<.7&&this.wound(e,n.damage*(e.big?1.35:1),!0,!0)}e.t>=e.len+(e.big?.7:.35)&&this.rest(e,.8);break}case`charge`:if(e.t<.75*s){this.face(e,o,6),this.slow(e,10);break}if(e.struck||(e.struck=!0,e.wait=1.5,this.say(`dash`,e,1)),e.wait-=t3,this.face(e,o,.55),e.vx=Math.sin(e.h)*11.5,e.vz=Math.cos(e.h)*11.5,a<1.35&&Math.abs(t.y-e.y)<1.2&&this.wound(e,n.damage*1.2,!0,!0)===`hit`){this.rest(e,1.1);break}this.move(e)?(this.say(`crash`,e,1,.4),e.vx=-Math.sin(e.h)*3,e.vz=-Math.cos(e.h)*3,e.set(`stun`,2.4,`dazed`),e.token=!1):e.wait<=0&&this.rest(e,.9);return;case`bow`:{let n=b4.bow.hit*s;if(e.t<n-.12&&this.face(e,o,5),this.slow(e,12),!e.struck&&e.t>=n){e.struck=!0;let n=(t.y+1.1-e.y-1.4)/a;for(let t of e.big?e.rage?[-.36,-.18,0,.18,.36]:[-.2,0,.2]:[0])this.shots.push({x:e.x+Math.sin(e.h+t)*.7,y:e.y+1.42,z:e.z+Math.cos(e.h+t)*.7,vx:Math.sin(e.h+t)*17,vz:Math.cos(e.h+t)*17,h:n,life:1.6,mine:!1,wave:!1,hit:new Set,from:e});this.say(`arrow`,e)}e.t>=e.len&&this.rest(e,e.big?.4:1.6);break}case`gun`:{this.face(e,o,4),this.slow(e,12);let n=.75*s+e.count*.34*s;if(e.count<5&&e.t>=n){e.count++,e.struck=!0;let n=(t.y+1.1-e.y-1.4)/a;this.shots.push({x:e.x+Math.sin(e.h)*.9,y:e.y+1.42,z:e.z+Math.cos(e.h)*.9,vx:Math.sin(e.h)*21,vz:Math.cos(e.h)*21,h:n,life:1.4,mine:!1,wave:!1,hit:new Set,from:e}),this.say(`crash`,{x:e.x+Math.sin(e.h)*1.1,y:e.y,z:e.z+Math.cos(e.h)*1.1},.3,1.4)}e.count>=5&&e.t>=n+.2&&(e.count=0,e.token=!1,e.set(`stun`,2.9,`reload`));break}case`cast`:{let t=b4[e.anim].hit*s;e.t<t&&this.face(e,o,6),this.slow(e,12),!e.struck&&e.t>=t&&(e.struck=!0,this.cast(e,o)),e.t>=e.len&&(c===`storm`&&++e.count>=2?(e.count=0,e.token=!1,e.set(`stun`,2.4,`dazed`)):this.rest(e,.4));break}case`roar`:this.slow(e,10),this.face(e,o,5),e.t>.7&&!e.struck&&(e.struck=!0,this.say(`roar`,e,1,1.8),e.rage&&a<4&&(t.vx=r/a*8,t.vz=i/a*8)),e.t>=e.len&&this.rest(e,.3);break;case`hurt`:case`stun`:this.slow(e,6),e.t>=e.len&&this.rest(e,.35);break;default:e.set(`free`)}this.move(e)}}rest(e,t){e.token=!1,e.wait=(t+this.rnd()*.7)*this.level.pace*(e.rage?.7:1),e.side=this.rnd()<.5?-1:1,e.set(`free`)}boss_(e,t){let n=e.foe,r=n.moves,i=Math.min(r.length-1,Math.floor((1-e.hp/e.max)*r.length));if(e.fake)return e.move=`cut`,t<=n.reach-.2&&(this.warn(e,`cut`,`ecut`,!1),!0);if(i>e.stage){if(e.stage=i,e.rage=!0,e.plan=0,e.wait=0,e.set(`roar`,1.7,`roar`),n.trick===`chief`){let t=this.level.extra?3:2;for(let n=0;n<t;n++)this.add(n===2?`archer`:`sword`,e.x+(n===2?-4:0),e.z+(n%2?7:-7),0)}return n.trick===`banner`&&this.call(e),!0}let a=r[e.stage],o=e.move=a[e.plan%a.length],s=()=>(e.plan++,e.count=n.trick===`storm`?e.count:0,e.wait=0,!0);switch(o){case`cut`:if(t<=n.reach-.2)return this.warn(e,`cut`,`ecut`,!1),s();break;case`heavy`:if(t<7)return this.warn(e,`heavy`,`heavy`,!0),s();break;case`charge`:if(t>3.5)return this.warn(e,`charge`,`charge`,!0),s();if(t<=n.reach)return this.warn(e,`heavy`,`heavy`,!0),s();break;case`volley`:return this.warn(e,`bow`,`bow`,!1),s();case`gun`:return this.warn(e,`gun`,`aim`,!1),s();case`gas`:case`bolts`:case`wave`:return this.warn(e,`cast`,o===`gas`?`back`:`power`,!0),e.move=o,s();case`split`:{let t=this.foes.filter(e=>e.fake&&e.hp>0).length;this.say(`split`,e);for(let n=t;n<(this.level.extra?3:2);n++){let t=this.add(e.kind,e.x,e.z,e.y);t.fake=!0,t.hp=t.max=e.max,t.wait=.8+n*.5,t.set(`free`)}let n=this.foes.filter(e=>e.big&&e.hp>0),r=this.rnd()*6.28;return n.sort(()=>this.rnd()-.5).forEach((e,t)=>this.put(e,r+t/n.length*6.28,5)),s()}case`blink`:{this.say(`warp`,e);let t=this.hero,r=n.keep?Math.atan2(t.x-e.x,t.z-e.z)+(this.rnd()-.5):t.h+Math.PI;return this.put(e,r,n.keep?n.keep-1:2.6),this.say(`warp`,e,1),s(),e.wait=0,!1}}return e.wait<-3.2&&(e.wait=0,e.plan++),!1}put(e,t,n){let r=this.hero,i=this.map.fights[Math.max(0,this.now)].at,a=r.x+Math.sin(t)*n,o=r.z+Math.cos(t)*n;this.now>=0&&(a=a3(a,i.x-11,i.x+11),o=a3(o,i.z-11,i.z+11)),this.floor(a,o,e.y)!==null&&(e.x=a,e.z=o,e.vx=e.vz=0,e.h=Math.atan2(r.x-a,r.z-o),this.push(e))}call(e){for(let t of[-1,1])this.add(`bearer`,e.x+t*4,e.z+1.5,0)}cast(e,t){let n=this.hero,r=e.foe.damage,i=(t,n,i,a,o,s)=>{this.floor(t,n,e.y)!==null&&this.zones.push({x:t,z:n,y:e.y,r:i,t:0,warm:o,life:s,kind:a,hit:0,damage:a===`gas`?6:r})};if(e.move===`gas`)this.say(`gas`,e),i(n.x,n.z,2.3,`gas`,.7,6),i(e.x,e.z,2,`gas`,.3,4),e.rage&&i(n.x+n.vx*.8,n.z+n.vz*.8+3,2.1,`gas`,.9,6);else if(e.move===`bolts`){let t=e.rage?7:5;for(let e=0;e<t;e++){let t=this.rnd()*6.28,r=e?2.4+this.rnd()*4.5:0;i(n.x+Math.sin(t)*r,n.z+Math.cos(t)*r,1.7,`bolt`,(.85+e*.16)*this.level.pace,.2)}}else{this.say(`wave`,e);for(let n of e.rage?[-.35,0,.35]:[0])this.shots.push({x:e.x,y:e.y+.7,z:e.z,vx:Math.sin(t+n)*11,vz:Math.cos(t+n)*11,h:0,life:1.5,mine:!1,wave:!0,hit:new Set,from:e})}}burnt(){let e=this.hero;for(let t of this.zones)t.t+=t3,t.t<t.warm||(t.kind===`bolt`&&!t.hit&&this.say(`strike`,t,0,0),t.hit-=t3,Math.hypot(e.x-t.x,e.z-t.z)<t.r&&e.y-t.y<(t.kind===`gas`?1.6:3)&&t.hit<=0&&this.wound({x:t.x+.01,z:t.z},t.damage,!0,t.kind===`bolt`),t.hit<=0&&(t.hit=t.kind===`bolt`?9:.6));this.zones=this.zones.filter(e=>e.t<e.warm+e.life)}sight(e){let t=this.hero;for(let n=1;n<12;n++){let r=e.x+(t.x-e.x)*n/12,i=e.z+(t.z-e.z)*n/12,a=e.y+1.4+(t.y+1.1-e.y-1.4)*n/12;for(let e of this.map.walls)if(this.shut(e)&&a<e.y1&&Math.abs(r-e.x)<e.w/2&&Math.abs(i-e.z)<e.d/2)return!1}return!0}fly(){let e=this.hero;for(let t of this.shots){t.life-=t3,t.x+=t.vx*t3,t.z+=t.vz*t3,!t.wave&&!t.mine&&(t.y+=t.h*17*t3);for(let e of this.map.walls)!t.wave&&this.shut(e)&&t.y<e.y1&&Math.abs(t.x-e.x)<e.w/2&&Math.abs(t.z-e.z)<e.d/2&&(t.life=0);if(t.mine)for(let e of this.foes)e.hp>0&&!t.hit.has(e)&&Math.hypot(e.x-t.x,e.z-t.z)<(t.dragon?2.6:t.wave?1.7:.8)&&Math.abs(e.y+1.1-t.y)<1.9&&(t.hit.add(e),this.harm(e,t.dragon?118*this.might:t.wave?68*this.might:e.foe.trick===`archer`?46:60,this.hero,!0,!0),e.foe.trick===`archer`&&e.hp>0&&e.act!==`stun`&&(e.token=!1,e.set(`stun`,2.4,`dazed`)),t.dragon&&e.hp>0&&(e.burn=3),t.wave||(t.life=0));else if(t.wave)!t.hit.has(e)&&Math.hypot(e.x-t.x,e.z-t.z)<1.25&&e.y<t.y+.3&&e.safe<=0&&(t.hit.add(e),this.wound(t.from,t.from.foe.damage,!0,!0));else if(Math.hypot(e.x-t.x,e.z-t.z)<.5&&t.y>e.y&&t.y<e.y+1.9&&t.life>0){let e=this.wound(t.from,t.from.foe.damage,!1,!1);if(e===`parry`){t.mine=!0,t.life=1.6,t.from.hp>0&&(t.y=t.from.y+1.2);let e=Math.atan2(t.from.x-t.x,t.from.z-t.z);t.vx=Math.sin(e)*24,t.vz=Math.cos(e)*24}else e!==`miss`&&(t.life=0)}}this.shots=this.shots.filter(e=>e.life>0)}apart(){let e=[this.hero,...this.foes].filter(e=>e.hp>0);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(Math.abs(r.y-i.y)>1.5||r.act===`dash`||r.act===`take`)continue;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||.01,c=r.radius+i.radius-s;if(c<=0)continue;let l=i.big?.1:.5;r.x-=a/s*c*(1-l),r.z-=o/s*c*(1-l),i.x+=a/s*c*l,i.z+=o/s*c*l,this.push(r),this.push(i)}}fireOn(e){return(this.time+e*1.55)%3.1<1.45}places(){let e=this.hero;if(this.phase!==`play`)return;this.map.shrines.forEach((t,n)=>{!this.lit.has(n)&&Math.hypot(e.x-t.x,e.z-t.z)<2.6&&Math.abs(e.y-(t.y??0))<1&&(this.shrine=n,this.lit.add(n),e.hp=Math.min(e.max,e.hp+e.max*.4),this.say(`shrine`,{x:t.x,y:t.y??0,z:t.z}))});for(let t of this.orbs)!t.taken&&e.hp>0&&Math.hypot(e.x-t.x,e.z-t.z)<1.4&&Math.abs(e.y-t.y)<1.5&&(t.taken=!0,e.hp<e.max?e.hp=Math.min(e.max,e.hp+24):this.gain(25),this.say(`orb`,e));for(let t of this.map.swords)!this.swords.includes(t.id)&&Math.hypot(e.x-t.x,e.z-t.z)<1.3&&Math.abs(e.y-(t.y??0))<1.5&&(this.swords.push(t.id),e.set(`evolve`,1.3,`raise`),e.vx=e.vz=0,this.say(`sword`,e));this.map.fires.forEach((t,n)=>{this.fireOn(n)&&Math.abs(e.x-t.x)<t.w/2+.3&&Math.abs(e.z-t.z)<t.d/2+(this.map.n?.2:0)&&Math.abs(e.y-(t.y??0))<1.7&&this.wound({x:e.x+Math.sign(e.x-t.x||1)*-1,z:e.z},12,!0,!1)});for(let t of this.map.keys??[])!this.have.has(t.id)&&Math.hypot(e.x-t.x,e.z-t.z)<1.4&&Math.abs(e.y-t.y)<1.5&&(this.have.add(t.id),this.say(`key`,e));for(let t of this.map.switches??[])t.kind===`plate`&&Math.hypot(e.x-t.x,e.z-t.z)<1.3&&Math.abs(e.y-t.y)<.3&&this.press(t);this.map.rocks?.forEach((t,n)=>{let r=this.rock(n);r&&Math.hypot(e.x-r.x,e.z-r.z)<1.55&&e.y<r.y+2.7&&e.y>r.y-1.6&&this.wound({x:r.x,z:r.z},16,!0,!0)});let t=this.map.warps?.find(t=>Math.hypot(e.x-t.x,e.z-t.z)<1.1&&Math.abs(e.y-t.y)<1.5);if(!t)this.warped=!1;else if(!this.warped&&this.now<0){let n=this.map.warps[t.to];this.warped=!0,this.trips.add(t.id),this.lock=null,Object.assign(e,{x:n.x,y:n.y,z:n.z,vx:0,vz:0}),this.say(`warped`,e)}this.told-=t3;for(let t of this.map.walls)if(t.need!==void 0&&!this.open.has(t)){let n=Math.hypot(Math.max(0,Math.abs(e.x-t.x)-t.w/2),Math.max(0,Math.abs(e.z-t.z)-t.d/2));if(n>6||this.now>=0)continue;this.has_(t.need)?(this.open.add(t),this.say(`gate`,{x:t.x,y:e.y,z:t.z})):n<1.6&&this.told<=0&&(this.told=5,this.say(`shut`,e,this.map.walls.indexOf(t)))}if(this.now<0){let t=this.map.fights.findIndex((t,n)=>!this.done[n]&&t.at.r>0&&Math.hypot(e.x-t.at.x,e.z-t.at.z)<t.at.r&&Math.abs(e.y-(t.at.y??0))<2);t>=0&&(this.spawn(this.map.fights[t],t,0),this.spawnT=0)}else if(this.foes.some(e=>e.hp>0&&e.awake))this.spawnT=0;else{this.spawnT+=t3;let t=this.map.fights[this.now];if(this.wave+1<t.waves.length)this.spawnT>.7&&(this.spawnT=0,this.spawn(t,this.now,this.wave+1));else{let n=this.now;this.done[n]=!0,t.id&&this.have.add(t.id),this.now=-1,this.say(`last`,this.foes[this.foes.length-1]??e,t.door||t.frees!==void 0?1:0),t.frees!==void 0&&this.say(`freed`,e,t.frees),this.map.walls.some(e=>e.fight===n)&&this.say(`gate`,e),t.end&&(this.phase=`won`,this.phaseT=0,this.say(`won`,e))}}this.now<0&&this.form+1<w2.length&&this.xp>=w2[this.form+1].xp&&e.act===`free`&&e.y===this.floor(e.x,e.z,e.y)&&(this.form++,e.set(`evolve`,2.6,`rise2`),e.vx=e.vz=0,this.say(`evolve`,e,this.form)),this.now<0&&this.map.fights[0].at.r===0&&!this.done[0]&&!this.foes.some(e=>!e.awake)&&this.time>.1&&this.kills&&(this.done[0]=!0)}};function c3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function u3(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function d3(e){let t=new Map,n=new Map,r=e.clone();return f3(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function f3(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)f3(e.children[r],t.children[r],n)}var p3=class extends ym{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new b3(e)}),this.register(function(e){return new x3(e)}),this.register(function(e){return new S3(e)}),this.register(function(e){return new i6(e)}),this.register(function(e){return new a6(e)}),this.register(function(e){return new o6(e)}),this.register(function(e){return new w3(e)}),this.register(function(e){return new T3(e)}),this.register(function(e){return new E3(e)}),this.register(function(e){return new e6(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new t6(e)}),this.register(function(e){return new C3(e)}),this.register(function(e){return new r6(e)}),this.register(function(e){return new n6(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new s6(e,g3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new s6(e,g3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new c6(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=bh.extractUrlBase(e);a=bh.resolveURL(t,this.path)}else a=bh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Sm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===l6){try{a[g3.KHR_BINARY_GLTF]=new f6(e)}catch(e){r&&r(e);return}i=JSON.parse(a[g3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new lb(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case g3.KHR_MATERIALS_UNLIT:a[t]=new v3;break;case g3.KHR_DRACO_MESH_COMPRESSION:a[t]=new p6(i,this.dracoLoader);break;case g3.KHR_TEXTURE_TRANSFORM:a[t]=new m6;break;case g3.KHR_MESH_QUANTIZATION:a[t]=new h6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function m3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function h3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var g3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_3=class{constructor(e){this.parser=e,this.name=g3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],I);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new yh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new gh(s),o.distance=c;break;case`spot`:o=new mh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rb(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},v3=class{constructor(){this.name=g3.KHR_MATERIALS_UNLIT}getMaterialType(){return Cs}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],I),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},y3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},b3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},x3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},S3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},C3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},w3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_SHEEN}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],I)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},T3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},E3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_VOLUME}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],I),Promise.all(r)}},e6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_IOR}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},t6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],I),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},n6=class{constructor(e){this.parser=e,this.name=g3.EXT_MATERIALS_BUMP}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},r6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:gp}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},i6=class{constructor(e){this.parser=e,this.name=g3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},a6=class{constructor(e){this.parser=e,this.name=g3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},o6=class{constructor(e){this.parser=e,this.name=g3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s6=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},c6=class{constructor(e){this.name=g3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==y6.TRIANGLES&&e.mode!==y6.TRIANGLE_STRIP&&e.mode!==y6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new V,a=new mn,s=new V(1,1,1),c=new dl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new rl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new vo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new rl(t.array,t.itemSize,t.normalized))}ui.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},l6=`glTF`,u6=12,d6={JSON:0x4e4f534a,BIN:5130562},f6=class{constructor(e){this.name=g3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,u6),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l6)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-u6,i=new DataView(e,u6),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===d6.JSON){let r=new Uint8Array(e,u6+a,t);this.content=n.decode(r)}else if(r===d6.BIN){let n=u6+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},p6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=g3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=w6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=w6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=b6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,I,n)})})}},m6=class{constructor(){this.name=g3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},h6=class{constructor(){this.name=g3.KHR_MESH_QUANTIZATION}},g6=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},_6=new mn,v6=class extends g6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return _6.fromArray(i).normalize().toArray(i),i}},y6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},b6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x6={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},S6={33071:wu,33648:Tu,10497:Ss},C6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},w6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},T6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},E6={CUBICSPLINE:void 0,LINEAR:lt,STEP:ct},eb={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tb(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new hp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nb(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rb(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ib(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ab(e){let t,n=e.extensions&&e.extensions[g3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ob(n.attributes):e.indices+`:`+ob(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ob(e.targets[n]);return t}function ob(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function sb(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var cb=new U,lb=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Tm(this.options.manager):new Ch(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nb(i,a,r),rb(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[g3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(bh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=C6[r.type],t=b6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new eo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=C6[r.type],o=b6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yo(f,u/s),t.cache.add(n,c)),p=new So(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new eo(f,a,d);if(r.sparse!==void 0){let t=C6.SCALAR,n=b6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new eo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=x6[n.magFilter]||1006,t.minFilter=x6[n.minFilter]||1008,t.wrapS=S6[n.wrapS]||1e3,t.wrapT=S6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new rr(e);t.needsUpdate=!0,n(t)}),t.load(bh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),rb(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[g3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[g3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[g3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new au,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vl,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return hp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[g3.KHR_MATERIALS_UNLIT]){let e=r[g3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],I),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||eb.OPAQUE;if(l===eb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===eb.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Cs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Cs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Cs){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],I)}return i.emissiveTexture!==void 0&&a!==Cs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rb(n,i),t.associations.set(n,{materials:e}),i.extensions&&nb(r,n,i),n})}createUniqueName(e){let t=ug.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[g3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ub(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ab(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[g3.KHR_DRACO_MESH_COMPRESSION]?i(o):ub(new vo,o,t),o.mode===y6.TRIANGLE_STRIP?e=e.then(e=>u3(e,1)):o.mode===y6.TRIANGLE_FAN&&(e=e.then(e=>u3(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tb(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===y6.TRIANGLES||u.mode===y6.TRIANGLE_STRIP||u.mode===y6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new wc(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===y6.LINES)d=new ru(l,f);else if(u.mode===y6.LINE_STRIP)d=new El(l,f);else if(u.mode===y6.LINE_LOOP)d=new iu(l,f);else if(u.mode===y6.POINTS)d=new uu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ib(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rb(d,i),u.extensions&&nb(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nb(r,c[0],i),c[0];let l=new di;i.extensions&&nb(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new fh(pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _h(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rb(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new U;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new nl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new mm(i,void 0,l);return rb(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,cb)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Tc:t.length>1?new di:t.length===1?t[0]:new ui)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rb(o,i),i.extensions&&nb(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new di;n.name&&(i.name=r.createUniqueName(n.name)),rb(i,n),n.extensions&&nb(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(d3(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ts||e instanceof rr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(T6[i.path]===T6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),T6[i.path]){case T6.weights:c=lm;break;case T6.rotation:c=dm;break;case T6.translation:case T6.scale:c=pm;break;default:c=n.itemSize===1?lm:pm}let u=r.interpolation===void 0?lt:E6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+T6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=sb(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof dm?v6:g6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ub(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=w6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bn.workingColorSpace}" not supported.`),rb(e,t),function(e,t,n){let r=t.attributes,i=new ca;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=sb(b6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=sb(b6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new so;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var db=[`pelvis`,`spine_01`,`spine_02`,`spine_03`,`neck_01`,`Head`,`clavicle_l`,`upperarm_l`,`lowerarm_l`,`hand_l`,`clavicle_r`,`upperarm_r`,`lowerarm_r`,`hand_r`,`thigh_l`,`calf_l`,`foot_l`,`ball_l`,`thigh_r`,`calf_r`,`foot_r`,`ball_r`],fb=[-1,0,1,2,3,4,3,6,7,8,3,10,11,12,0,14,15,16,0,18,19,20],pb=db.length,mb=3+4*pb+2,hb=mb-2,gb=e=>db.indexOf(e),_b=V,vb=mn,yb=Math.PI/180,bb=[],xb=[],Sb=new Map,Cb={l:{axis:new _b,at:new _b},r:{axis:new _b,at:new _b}},wb=new vb().setFromAxisAngle(new _b(1,0,0),-Math.PI/2);function Tb(){let e=new Float32Array(mb);if(bb.length){bb[0].toArray(e,0);for(let t=0;t<pb;t++)xb[t].toArray(e,3+t*4)}return e[hb]=e[hb+1]=.35,e}var Eb=e=>Sb.get(e).dur;function e8(e,t,n,r,i){if(!i||i[0])for(let i=0;i<3;i++)e[i]=t[i]+(n[i]-t[i])*r;else for(let n=0;n<3;n++)e[n]=t[n];for(let a=0;a<pb;a++){let o=3+a*4,s=i&&!i[a]?0:r,c=0;for(let e=0;e<4;e++)c+=t[o+e]*n[o+e];let l=c<0?-s:s,u=0;for(let r=0;r<4;r++){let i=t[o+r]*(1-s)+n[o+r]*l;e[o+r]=i,u+=i*i}u=Math.sqrt(u)||1;for(let t=0;t<4;t++)e[o+t]/=u}for(let i=hb;i<mb;i++)e[i]=t[i]+(n[i]-t[i])*r}function t8(e,t,n,r=!1){let i=Sb.get(t),a=i.frames.length-1,o=n*30;o=r?(o%a+a)%a:Math.min(Math.max(o,0),a);let s=Math.min(Math.floor(o),a-1);e8(e,i.frames[s],i.frames[s+1],o-s)}var n8=new vb,r8=new vb,i8=new vb,a8=new U,o8=new _b,s8=new _b,c8=new _b,l8=new _b,u8=new _b,d8=new _b,f8=new vr,p8=(e,t)=>e.setFromEuler(f8.set(t[0]*yb,t[1]*yb,t[2]*yb,`YXZ`)),m8=class{p=db.map(()=>new _b);q=db.map(()=>new vb);set(e,t=1,n=0){for(let r=n;r<pb;r++){let n=n8.fromArray(e,3+r*4);if(r===0)this.p[0].fromArray(e,0),this.q[0].copy(n);else{let e=fb[r];this.p[r].copy(bb[r]).multiplyScalar(t).applyQuaternion(this.q[e]).add(this.p[e]),this.q[r].multiplyQuaternions(this.q[e],n)}}return this}};function h8(e,t,n,r,i,a,o=1){let s=t.p[n],c=bb[n+1].length()*a,l=bb[n+2].length()*a,u=o8.subVectors(r,s),d=Math.min(Math.max(u.length(),Math.abs(c-l)+.02),(c+l)*.996),f=u.normalize(),p=s8.copy(i).addScaledVector(f,-i.dot(f));p.lengthSq()<1e-5&&p.set(0,0,1).addScaledVector(f,-f.z),p.normalize();let m=(c*c+d*d-l*l)/(2*c*d),h=Math.sqrt(Math.max(0,1-m*m)),g=c8.copy(f).multiplyScalar(m).addScaledVector(p,h),_=l8.copy(f).multiplyScalar(d).addScaledVector(g,-c).normalize(),v=u8.crossVectors(p,f).normalize(),y=t.q[fb[n]];r8.setFromRotationMatrix(a8.makeBasis(v,g,d8.crossVectors(v,g))),i8.copy(y).invert().multiply(r8),_8(e,n,i8,o);let b=r8.clone();r8.setFromRotationMatrix(a8.makeBasis(v,_,d8.crossVectors(v,_))),i8.copy(b).invert().multiply(r8),_8(e,n+1,i8,o)}var g8=new vb;function _8(e,t,n,r){r<1&&(g8.fromArray(e,3+t*4),n.copy(g8.slerp(n,r))),n.toArray(e,3+t*4)}var v8=new m8,y8=new _b,b8=new _b,x8={l:7,r:11},S8={l:14,r:18};function C8(e){let t=Tb(),n=e.s??[0,0,0],r=e.n??[0,0,0];t.set(e.p,0),p8(r8,e.r??[0,0,0]),i8.copy(wb).multiply(xb[0]),r8.multiply(i8).toArray(t,3);for(let e=1;e<=3;e++)ex(t,e,[n[0]/3,n[1]/3,n[2]/3]);for(let e of[4,5])ex(t,e,[r[0]/2,r[1]/2,r[2]/2]);v8.set(t);let i=p8(new vb,e.r??[0,0,0]),a=i.clone().multiply(p8(new vb,n)),o=new _b().fromArray(e.p);for(let n of[`l`,`r`]){let r=n===`l`?1:-1,s=n===`l`?`L`:`R`,c=e[`${s}W`],l=e[s]??[.3*r,.02,.1];c?y8.fromArray(c):y8.fromArray(l).applyQuaternion(i).add(o),n===`l`&&e.j&&e.b&&y8.fromArray(e.b).normalize().multiplyScalar(-.15).add(b8.fromArray(e.R)).applyQuaternion(i).add(o),b8.fromArray(e[`e${s}`]??[.7*r,-.6,-.6]).applyQuaternion(a),h8(t,v8,x8[n],y8.clone(),b8,1);let u=e[`${n}w`],d=e[`${n}f`]??[.13*r,-.86,0];u?y8.fromArray(u):y8.fromArray(d).applyQuaternion(i).add(o),b8.fromArray(e[`k${s}`]??[.28*r,.05,1]).applyQuaternion(i),h8(t,v8,S8[n],y8.clone(),b8,1)}v8.set(t);for(let[n,r]of[[`r`,e.b],[`l`,e.c]])r&&E8(t,v8,n,y8.fromArray(r).normalize().applyQuaternion(i));return t[hb]=t[hb+1]=e.g??.5,t}var w8=new _b,T8=new vb;function E8(e,t,n,r){let i=x8[n]+2;r8.copy(t.q[i]),w8.copy(Cb[n].axis).applyQuaternion(r8),T8.setFromUnitVectors(w8,r);let a=w8.angleTo(r);a>2&&T8.slerp(i8.identity(),1-2/a),r8.premultiply(T8),i8.copy(t.q[i-1]).invert().multiply(r8).toArray(e,3+i*4)}function ex(e,t,n){n8.fromArray(e,3+t*4),n8.multiply(p8(r8,n)).toArray(e,3+t*4)}var tx=new Map;function nx(e,t,n){let r=tx.get(t);if(!r){let e=t[0];r={t:[],p:[],stop:[]};for(let n of t){e={...e,...n},n.L&&(delete e.LW,n.j||delete e.j),n.R&&delete e.RW,n.lf&&delete e.lw,n.rf&&delete e.rw,n.stop===void 0&&delete e.stop,r.t.push(n.t);let t=C8(e);r.p.length&&rx(r.p[r.p.length-1],t),r.p.push(t),r.stop.push(!!n.stop)}tx.set(t,r)}let i=r.t.length;if(i===1||n<=r.t[0]){e.set(r.p[0]);return}if(n>=r.t[i-1]){e.set(r.p[i-1]);return}let a=0;for(;n>r.t[a+1];)a++;let o=r.t[a],s=r.t[a+1],c=s-o,l=(n-o)/c,u=r.p[a],d=r.p[a+1],f=r.p[a-1],p=r.p[a+2],m=l*l,h=m*l,g=2*h-3*m+1,_=h-2*m+l,v=3*m-2*h,y=h-m,b=f&&!r.stop[a]?c/(s-r.t[a-1]):0,x=p&&!r.stop[a+1]?c/(r.t[a+2]-o):0;for(let t=0;t<mb;t++){let n=b?(d[t]-f[t])*b:0,i=r.stop[a+1]&&!x?d[t]-u[t]:x?(p[t]-u[t])*x:0;e[t]=g*u[t]+_*n+v*d[t]+y*i}for(let t=0;t<pb;t++){let n=3+t*4,r=Math.hypot(e[n],e[n+1],e[n+2],e[n+3])||1;for(let t=0;t<4;t++)e[n+t]/=r}}function rx(e,t){for(let n=0;n<pb;n++){let r=3+n*4,i=0;for(let n=0;n<4;n++)i+=e[r+n]*t[r+n];if(i<0)for(let e=0;e<4;e++)t[r+e]*=-1}}function ix(e,t,n,r,i,a=0){let o=Math.sin(r),s=Math.cos(r),c=e[0],l=e[2];e[0]=t+c*s+l*o,e[2]=n-c*o+l*s,e[1]=e[1]*i+a,n8.setFromAxisAngle(o8.set(0,1,0),r),r8.fromArray(e,3).premultiply(n8).toArray(e,3)}var ax=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e);function ox(){let e=Tb();return i8.copy(wb).multiply(xb[0]).toArray(e,3),new m8().set(e)}var sx=new vb;new _b,new _b;var cx=new vb,lx=new _b,ux=new _b;function dx(e,t){ux.subVectors(e.p[t+2],e.p[t]).normalize(),b8.subVectors(e.p[t+1],e.p[t]),b8.addScaledVector(ux,-b8.dot(ux)),b8.addScaledVector(lx.set(0,0,-1).applyQuaternion(e.q[t]),.03)}function fx(e,t,n,r=0){t.set(e,n);let i=0,a=(e,a)=>{i=Math.max(i,r+a*n-t.p[e].y)};a(0,.115),a(3,.12),a(5,.1),a(2,.1),i>0&&(e[1]+=i,t.set(e,n));for(let i of[`l`,`r`]){let a=S8[i],o=t.p[a+2],s=r+.088*n;o.y<s&&(dx(t,a),y8.copy(o),y8.y=s,h8(e,t,a,y8.clone(),b8,n),t.set(e,n,a));let c=ax((r+.2*n-t.p[a+2].y)/(.1*n))*ax((-new _b(0,1,0).applyQuaternion(t.q[a+1]).y-.35)/.4)*ax((Math.hypot(lx.set(0,1,0).applyQuaternion(t.q[a+2]).x,lx.z)-.3)/.4);c>0&&(cx.setFromAxisAngle(o8.set(0,1,0),Math.atan2(lx.x,lx.z)),r8.copy(cx).multiply(px),i8.copy(t.q[a+1]).invert().multiply(r8),_8(e,a+2,i8,c),t.set(e,n,a+2));let l=x8[i]+2,u=r+.05*n;t.p[l].y<u&&(dx(t,x8[i]),y8.copy(t.p[l]),y8.y=u,h8(e,t,x8[i],y8.clone(),b8,n),t.set(e,n,x8[i]))}}var px=new vb,mx={arms:db.map((e,t)=>t>=6&&t<14),upper:db.map((e,t)=>t>=1&&t<14)},hx=[...p2,...Object.values(m2)].map(e=>e.look.who),gx={},_x={},vx=new Map,yx,bx,xx=0;async function Sx(e,t=`models/`){let n=new p3,r=new Tm,i=0,a=5,o=t=>t.then(t=>(e(++i/a),t)),s=fetch(`${t}people.bin`).then(e=>{if(!e.ok)throw Error(`people.bin`);return e.arrayBuffer()}).then(async e=>{bx=e;let n=new Uint32Array(e,0,1)[0];yx=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),xx=4+n;let i=new Set(hx.flatMap(e=>{let t=yx.people[e];return[t.skin,...t.parts.map(e=>e.pic)]}));a+=i.size,await Promise.all([...i].map(async e=>{let n=await o(r.loadAsync(`${t}${e}.webp`));n.flipY=!1,n.colorSpace=ht,n.anisotropy=8,gx[e]=n}))}),[c,l,u,d]=await Promise.all([...[`male`,`female`,`moves1`,`moves2`].map(e=>o(n.loadAsync(`models/${e}.glb`))),o(s)]);_x.male=c.scene,_x.female=l.scene,function(e,t){for(let t of db){let n=e.getObjectByName(t);bb.push(n.position.clone()),xb.push(n.quaternion.clone())}for(let t of[`l`,`r`]){let n=e.getObjectByName(`index_01_${t}`).position,r=e.getObjectByName(`pinky_01_${t}`).position;Cb[t].axis.subVectors(n,r).normalize(),Cb[t].at.addVectors(n,r).multiplyScalar(.5),Cb[t].at.z+=.03}for(let e of t){let t=Math.max(2,Math.round(e.duration*30)+1),n=Array.from({length:t},()=>Tb());for(let r of e.tracks){let[e,i]=r.name.split(`.`),a=gb(e);if(a<0)continue;let o=r.createInterpolant();for(let e=0;e<t;e++){let t=o.evaluate(e/30);i===`quaternion`?n[e].set(t,3+a*4):a===0&&n[e].set(t,0)}}let r=new _b,i=new vb;for(let e of n)r.fromArray(e,0).applyQuaternion(wb).toArray(e,0),i.fromArray(e,3).premultiply(wb).toArray(e,3);Sb.set(e.name,{frames:n,dur:e.duration})}}(_x.male,[...u.animations,...d.animations]),function(){let e=ox();sx.copy(e.q[3]).invert()}(),function(){let e=ox();px.copy(e.q[16]),lx.set(0,1,0).applyQuaternion(px),n8.setFromAxisAngle(o8.set(0,1,0),-Math.atan2(lx.x,lx.z)),px.premultiply(n8)}()}function Cx(e,t,n){let r=vx.get(e);if(r)return r;let i=new Uint16Array(bx,xx+n.at,n.n*3),a=new Float32Array(n.n*3),o=new Uint16Array(bx,xx+t.src,t.n),s=new Uint16Array(bx,xx+t.index,t.faces),c=new Uint8Array(bx,xx+t.joints,n.n*4),l=new Uint8Array(bx,xx+t.weights,n.n*4);for(let e=0;e<a.length;e++)a[e]=n.lo[e%3]+i[e]/65535*(n.hi[e%3]-n.lo[e%3]);let u=new vo;u.setAttribute(`position`,new eo(a,3)),u.setIndex(new eo(s.map(e=>o[e]),1)),u.computeVertexNormals();let d=u.getAttribute(`normal`).array,f=new Float32Array(n.n),p=new Float32Array(n.n),m=u.index.array;for(let e=0;e<m.length;e+=3)for(let t=0;t<3;t++){let n=m[e+t],r=m[e+(t+1)%3],i=[0,1,2].map(e=>a[r*3+e]-a[n*3+e]),o=Math.hypot(...i)||1;f[n]+=(i[0]*d[n*3]+i[1]*d[n*3+1]+i[2]*d[n*3+2])/o,f[r]-=(i[0]*d[r*3]+i[1]*d[r*3+1]+i[2]*d[r*3+2])/o,p[n]++,p[r]++}f=f.map((e,t)=>e/(p[t]||1));for(let e=0;e<2;e++){let e=f.slice(),t=new Float32Array(n.n).fill(1);for(let n=0;n<m.length;n+=3)for(let r=0;r<3;r++){let i=m[n+r],a=m[n+(r+1)%3];e[i]+=f[a],e[a]+=f[i],t[i]++,t[a]++}f=e.map((e,n)=>e/t[n])}let h=new vo,g=new Float32Array(t.n*3),_=new Float32Array(t.n*3),v=new Uint8Array(t.n*4),y=new Uint8Array(t.n*4);return o.forEach((e,t)=>{for(let n=0;n<3;n++)g[t*3+n]=a[e*3+n],_[t*3+n]=d[e*3+n];for(let n=0;n<4;n++)v[t*4+n]=c[e*4+n],y[t*4+n]=l[e*4+n]}),h.setAttribute(`position`,new eo(g,3)),h.setAttribute(`normal`,new eo(_,3)),h.setAttribute(`uv`,new eo(new Float32Array(bx,xx+t.uv,t.n*2),2)),h.setAttribute(`skinIndex`,new eo(v,4)),h.setAttribute(`skinWeight`,new eo(y,4,!0)),h.setAttribute(`deep`,new eo(Float32Array.from(o,e=>f[e]),1)),h.setIndex(new eo(s,1)),vx.set(e,h),h}var wx=`
varying vec3 vBind; varying float vDeep; uniform vec3 uMain, uTrim, uPlate, uDark, uSkin, uRim, uEyes; uniform vec4 uStyle; uniform vec3 uEye; uniform float uGone, uFlash, uGlow; float gCloth = 0.0; float gRough = 0.6; float gGlow = 0.0; float gTrim = 0.0;
float band(float v, float a, float b) { return smoothstep(a - 0.002, a + 0.002, v) * (1.0 - smoothstep(b - 0.002, b + 0.002, v)); }
float folds(vec3 p) { return 0.8 + 0.2 * sin(p.y * 34.0 + sin(p.x * 26.0 + p.z * 19.0) * 1.7) * sin(p.x * 31.0 - p.y * 9.0 + p.z * 23.0); }
void dress(inout vec3 c) {
  vec3 p = vBind; float ax = abs(p.x), top = uStyle.x, mask = uStyle.y, fem = uStyle.z, guards = uStyle.w; float eyeY = p.y - uEye.y; p.y *= mix(1.0, 1.026, fem); float front = step(0.0, p.z + 0.02), torso = 1.0 - smoothstep(0.215, 0.219, ax);
  c *= uSkin; { float k = clamp(vDeep * 4.0, -0.35, 1.0) * smoothstep(-0.11, -0.16, eyeY); c *= mix(vec3(1.0), vec3(0.42, 0.3, 0.27), max(k, 0.0)); }
  float weave = 0.94;
  // trousers, wrapped shins, boots
  float legs = step(p.y, 1.06 + p.z * 0.12) * step(ax, 0.3); vec3 cloth = uMain * folds(p) * weave; c = mix(c, cloth, legs); gCloth = legs;
  float shin = band(p.y, 0.1, 0.44) * legs; float w = fract(p.y * 26.0 + sign(p.x) * p.z * 3.0); c = mix(c, uDark * (0.9 + 0.7 * smoothstep(0.0, 0.25, w) * smoothstep(1.0, 0.8, w)), shin); c = mix(c, uTrim * 0.8, max(band(p.y, 0.425, 0.445), band(p.y, 0.1, 0.115)) * legs); if (guards > 0.5) c = mix(c, uPlate * (0.7 + 0.3 * step(0.15, fract(p.y * 18.0))), shin * step(0.03, p.z + 0.02) * step(abs(ax - 0.11), 0.03));
  float boot = step(p.y, 0.1); c = mix(c, uDark * 0.8, boot); c = mix(c, vec3(0.02), step(p.y, 0.014)); gRough = mix(gRough, 0.85, legs);
  // the body
  float neck = 1.5, sleeve = top > 2.5 ? -1.0 : 0.47, inT = step(1.0, p.y) * step(p.y, neck + smoothstep(0.06, 0.1, ax)) * step(ax, sleeve); vec3 shirt = uMain * folds(p.yxz) * weave; float rough = 0.85;
  if (top < 0.5) { float row = fract(p.y * 21.0), col = fract((p.x + 0.5) * 17.0 + 0.5 * mod(floor(p.y * 21.0), 2.0)); shirt = uDark * (1.4 + 0.9 * smoothstep(0.0, 0.3, row)); shirt = mix(shirt, uTrim, band(row, 0.0, 0.1) * step(p.y, 1.44)); shirt = mix(shirt, uTrim * 0.8, step(length(vec2(col - 0.5, (row - 0.5) * 0.8)), 0.1)); float edge = max(band(abs(ax - 0.05 - (p.y - 1.2) * 0.2), 0.0, 0.007) * front, band(ax, 0.155, 0.17)); shirt = mix(shirt, uTrim, edge * step(ax, 0.2)); shirt = mix(uMain * folds(p.yxz), shirt, step(ax, 0.17)); rough = mix(0.8, 0.45, step(ax, 0.17)); }
  else if (top < 1.5) { float lap = p.x * 0.9 + (p.y - 1.2) * 0.62, inner = band(lap, -0.004, 0.012); shirt *= 1.0 + 0.35 * step(lap, 0.0) * front; shirt = mix(shirt, uTrim, front * inner * step(ax, 0.15)); shirt = mix(shirt, uTrim * 0.6, band(p.y, 1.44, 1.5) * step(ax, 0.11)); shirt = mix(shirt, uDark, band(ax, 0.2, 0.235) * 0.7); }
  else if (top < 2.5) { shirt = uMain; float seam = max(band(ax, 0.0, 0.006) * front, max(band(fract(p.y * 9.0), 0.0, 0.05), band(ax, 0.09, 0.096))); shirt = mix(shirt, uDark * 0.6, seam * step(ax, 0.17)); shirt = mix(shirt, uTrim * 0.55, band(abs(ax * 0.9 + (p.y - 1.34) * 0.5), 0.0, 0.014) * step(ax, 0.17)); rough = 0.5; }
  c = mix(c, shirt, inT); gCloth = max(gCloth, inT); gRough = mix(gRough, rough, inT);
  // belt
  float belt = band(p.y, 1.0, 1.085) * step(ax, 0.26); c = mix(c, uPlate * (0.6 + 0.4 * step(0.12, fract(p.y * 24.0))), belt); gCloth = max(gCloth, belt);
  // wrapped forearms and gloves
  float arm = step(0.45, ax) * step(1.2, p.y), glove = step(0.715, ax) * arm, tip = step(0.835, ax) * arm; float aw = fract(ax * 30.0 + p.y * 9.0); vec3 wrap = uDark * (0.9 + 0.9 * smoothstep(0.0, 0.2, aw)); wrap = mix(wrap, uTrim, max(band(ax, 0.45, 0.462), band(ax, 0.70, 0.715))); c = mix(c, wrap, arm * (1.0 - tip)); c = mix(c, uDark, glove * (1.0 - tip)); gCloth = max(gCloth, arm * (1.0 - tip)); if (top > 2.5) { float ink = step(0.3, sin(ax * 60.0 + sin(p.y * 80.0) * 1.7 + p.z * 40.0)); c = mix(c, c * vec3(0.3, 0.34, 0.38), ink * band(ax, 0.2, 0.42) * 0.8); }
  // face cloth
  float head = step(-0.21, eyeY) * step(ax, 0.14); if (mask > 0.5) { float up = -0.022 + 0.016 * smoothstep(0.0, 0.03, 0.03 - ax) - 0.25 * max(0.0, 0.02 - p.z) , low = 1.0 - smoothstep(up - 0.002, up + 0.002, eyeY); float on = head * low; if (mask > 1.5) on = head * (1.0 - band(eyeY, -0.017, 0.027) * step(0.03, p.z) * step(ax, 0.075)); vec3 m = uDark * (1.0 + 0.6 * sin(eyeY * 160.0 + ax * 45.0 + sin(p.x * 30.0))) + uMain * 0.25; c = mix(c, m, on); gCloth = max(gCloth, on); gRough = mix(gRough, 0.9, on); c *= 1.0 - 0.55 * step(-0.02, eyeY) * smoothstep(0.05, 0.02, eyeY) * (1.0 - on) * step(length(vec2(ax - uEye.x, eyeY * 1.6)), 0.034) * head; }
  gTrim = (1.0 - smoothstep(0.2, 0.5, distance(c, uTrim) / (length(uTrim) + 0.01))) * step(eyeY, -0.12);
  if (uEyes.r > 0.0) { vec2 e = vec2(ax - uEye.x, eyeY); float g = smoothstep(0.022, 0.004, length(e * vec2(1.0, 1.9))) * step(0.03, p.z); gGlow = g; }
}`,Tx=`{ vec3 p = vBind; float ax = abs(p.x), leg = step(p.y, 1.02) * step(0.44, p.y), h = 0.0; vec3 q = p + 0.03 * sin(p.yzx * 23.0) + 0.012 * sin(p.zxy * 61.0);
 h += leg * (0.5 * sin(q.y * 46.0 + q.x * 38.0 * sign(p.x)) + 0.35 * sin(q.y * 83.0 - q.z * 47.0)) * (0.5 + 0.5 * smoothstep(0.7, 0.48, p.y)); float bodyC = step(1.08, p.y) * step(ax, 0.47) * step(p.y - uEye.y, -0.16); h += bodyC * (uStyle.x < 0.5 ? 0.35 * step(0.17, ax) * sin(q.x * 95.0 + q.y * 20.0) : (0.42 * sin(q.x * 52.0 * sign(p.x) + q.y * 61.0) + 0.32 * sin(q.x * 90.0 - q.y * 34.0 + q.z * 40.0)));
 float w = step(0.45, ax) * step(1.2, p.y); h += w * 0.55 * abs(sin(ax * 94.0 + p.y * 28.0)); h += step(p.y, 0.44) * step(0.1, p.y) * 0.55 * abs(sin(p.y * 82.0 + sign(p.x) * p.z * 9.0)); float ey = p.y - uEye.y; h += step(0.5, uStyle.y) * step(ax, 0.14) * step(-0.2, ey) * step(uStyle.y > 1.5 ? -9.0 : ey, -0.02) * 0.5 * abs(sin(ey * 88.0 + ax * 26.0 + p.z * 15.0)); h *= 0.0075 * gCloth;
 vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); normal = normalize(abs(det) * normal + g); }`,Ex=`{ float n = fract(sin(dot(floor(vWhere * 46.0), vec3(12.99, 78.23, 37.7))) * 43758.5) * 0.7 + 0.3 * (0.5 + 0.5 * sin(vWhere.x * 9.0 + vWhere.y * 7.0)); if (uGone > 0.0 && n < uGone) discard; if (uGone > 0.0 && n < uGone + 0.08) totalEmissiveRadiance += uRim * 2.5; }`,e5=`{ vec3 v = normalize(vViewPosition); float f = smoothstep(0.62, 1.0, 1.0 - clamp(dot(normal, v), 0.0, 1.0)); totalEmissiveRadiance += uRim * f * smoothstep(-0.1, 0.9, normal.y * 0.75 + normal.x * 0.6) * 0.62 + vec3(1.0, 0.85, 0.7) * uFlash; }`;function t5(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWhere;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWhere = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWhere; uniform vec3 uRim; uniform float uGone, uFlash;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${e5}
${Ex}`)},e}var n5=new mn().setFromAxisAngle(new V(1,0,0),Math.PI/2),r5=new mn,i5=new mn,a5=new V(1,0,0),o5=class{root=new di;g;bones;fingers=[];shared;scale;arms=[];skeleton;look;bow=null;nocked=null;wings=[];made;backs=[];away=!1;cases=[];covers=[];constructor(e,t,n=0xffffff,r){this.made=r,this.look=e;let i=this.g=d3(_x[e.sex]),a=yx.people[e.who],o=Cx(e.who,yx.body,a.body),s=(e=>new V(e.hi[0]-(e.hi[1]-e.lo[1])/2,(e.hi[1]+e.lo[1])/2,e.hi[2]))(a.parts.find(e=>e.kind===`eye`).at),c=this.shared={uRim:{value:new W(e.rim)},uGone:{value:0},uFlash:{value:0},uGlow:{value:e.glow??0}};this.scale=e.scale;let l=[];i.traverse(e=>{e.isSkinnedMesh&&(this.skeleton=e.skeleton,l.push(e))}),l.forEach(e=>e.removeFromParent());let u=(e,t,n)=>{let r=new wc(e,t);r.bind(this.skeleton,new U),r.frustumCulled=!1,r.castShadow=n,r.receiveShadow=n,i.add(r)};u(o,function(e,t,n,r){let i=new hp({map:gx[yx.people[e.who].skin]}),a=e=>({value:new W(e)}),o={...r,uMain:a(e.main),uTrim:a(e.trim),uPlate:a(e.plate),uDark:a(e.dark),uSkin:a(e.skin??0xffffff),uEyes:a(e.eyes??0),uStyle:{value:new ir(e.top,e.mask,+(e.sex===`female`),+!!e.guards)},uEye:{value:n},uFoot:{value:t}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBind, vWhere; varying float vDeep; attribute float deep; uniform vec4 uStyle, uFoot; uniform vec3 uEye;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
  vec3 footC = vec3(sign(position.x) * uFoot.x, 0.035, uFoot.y), footR = vec3(uFoot.z, 0.06, uFoot.w), footD = position - footC; float footK = smoothstep(0.105, 0.07, position.y) * smoothstep(-0.02, 0.05, position.z); { vec3 q = footD / footR; vec3 n = normalize(q * q * q / footR + vec3(0.0, 1e-4, 0.0)); objectNormal = normalize(mix(objectNormal, n, footK)); }`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vBind = vWhere = position; vDeep = deep; if (footK > 0.0) { vec3 q = abs(footD / footR); float l = pow(q.x * q.x * q.x * q.x + q.y * q.y * q.y * q.y + q.z * q.z * q.z * q.z, 0.25); vec3 shell = footC + footD / max(l, 0.35); shell.y = max(shell.y, -0.002); transformed = mix(transformed, shell, footK); }
  { float ax = abs(position.x), y = position.y, wave = 0.75 + 0.25 * sin(y * 27.0 + sin(position.x * 24.0 + position.z * 17.0) * 1.6), loose = smoothstep(0.38, 0.46, y) * smoothstep(1.04, 0.86, y) * step(ax, 0.3), coat = step(uStyle.x, 2.5) * smoothstep(1.0, 1.05, y) * step(y, 1.49 + step(0.09, ax)) * smoothstep(0.48, 0.44, ax), quilt = step(uStyle.x, 0.5) * smoothstep(0.18, 0.15, ax);
    transformed += normal * (0.006 * step(y, 0.44) * step(ax, 0.3) + loose * wave * mix(0.062, 0.028, smoothstep(0.42, 0.95, y)) + coat * mix(wave * mix(0.014, 0.034, smoothstep(0.2, 0.4, ax)), 0.02 + 0.006 * smoothstep(0.1, 0.5, fract(y * 21.0)), quilt) + 0.016 * smoothstep(0.99, 1.0, y) * smoothstep(1.09, 1.08, y) * step(ax, 0.27) + 0.007 * step(0.45, ax) * step(ax, 0.72)); float ey = y - uEye.y; if (uStyle.y > 0.5) transformed += normal * 0.007 * step(-0.2, ey) * step(ax, 0.14) * (uStyle.y > 1.5 ? 1.0 : smoothstep(-0.012, -0.03, ey)); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWhere;
`+wx).replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 cc = diffuseColor.rgb; dress(cc); diffuseColor.rgb = cc; }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${Tx}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(0.45, gRough, gCloth);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += uEyes * gGlow * 1.8 + uRim * gTrim * uGlow * 0.9;
${e5}
${Ex}`)},i}(e,function(e){let t=9,n=-9,r=9,i=-9,a=e.getAttribute(`position`);for(let e=0;e<a.count;e++)a.getY(e)<.06&&a.getX(e)>.02&&(t=Math.min(t,a.getX(e)),n=Math.max(n,a.getX(e)),r=Math.min(r,a.getZ(e)),i=Math.max(i,a.getZ(e)));return new ir((t+n)/2,(Math.max(r,-.02)+i)/2,(n-t)/2+.004,(i-Math.max(r,-.02))/2+.006)}(o),s,c),!0);for(let t of a.parts){if(t.kind===`hair`&&(e.hair===void 0||e.hood!==void 0||e.mask===2)||t.kind!==`eye`&&t.kind!==`hair`&&e.mask===2)continue;let n=t.kind!==`eye`,r=t5(new hp({map:gx[t.pic],roughness:n?.5:.12,side:t.kind===`hair`?2:0}),c);t.kind===`hair`?(r.color.set(e.hair).multiplyScalar(2.2),r.alphaTest=.35,r.alphaToCoverage=!0):n?(r.transparent=!0,r.depthWrite=!1,r.polygonOffset=!0,r.polygonOffsetFactor=r.polygonOffsetUnits=-6):r.alphaTest=.5,u(Cx(e.who+t.kind,yx.shapes[t.shape],t.at),r,t.kind===`hair`)}this.bones=db.map(e=>i.getObjectByName(e)),i.traverse(e=>{let t=/^(index|middle|ring|pinky|thumb)_0([123])_([lr])$/.exec(e.name);t&&this.fingers.push({b:e,rest:e.quaternion.clone(),hand:t[3]===`l`?0:1,amount:t[1]===`thumb`?.55:1.45})}),this.wear(s),this.weapon(t,n),[`katana`,`long`,`moon`,`twin`,`blade`].includes(t)&&this.arms.forEach((e,t)=>{let n=t?-1:1,r=new V(.66*n,-.75,0).normalize(),i=new V(0,0,-1),a=new V(-.226*n,this.joint(`spine_03`).y+.3,-.165-t*.022).addScaledVector(r,-.08);this.backs.push({hand:e.g.parent,at:e.g.position.clone(),turn:e.g.quaternion.clone(),back:this.bind(`spine_03`).clone().multiply(new U().makeBasis(i,r,new V().crossVectors(i,r)).setPosition(a))})}),this.root.add(i),this.root.scale.setScalar(e.scale),this.root.updateMatrixWorld(!0)}bone(e){return this.g.getObjectByName(e)}bind(e){return this.skeleton.boneInverses[this.skeleton.bones.findIndex(t=>t.name===e)]}joint(e){return new V().setFromMatrixPosition(this.bind(e).clone().invert())}add(e,t,n,r={}){t.applyMatrix4(this.bind(e));let i=new G(t,t5(new hp({color:n,roughness:r.rough??.8,metalness:r.metal??0,side:r.both?2:0,emissive:n,emissiveIntensity:r.glow??0}),this.shared));return i.castShadow=!0,i.frustumCulled=!1,this.bone(e).add(i),i}wear(e){let t=this.look,n=e=>c3(e.map(e=>e.index?e.toNonIndexed():e)),r=new V(0,e.y+.012,.005),i={rough:.32,metal:.75};if(t.hood!==void 0){let e=[],n=[],i=new V(0,.12,-1).normalize(),a=new V,o=new V;for(let t=0;t<=22;t++)for(let s=0;s<=44;s++){let c=s/44*Math.PI*2,l=.74*Math.cos(c),u=-.36+.7*Math.sin(c);o.set(l,u,Math.sqrt(Math.max(.02,1-l*l-u*u))).normalize();let d=Math.max(0,(t-3)/19),f=o.angleTo(i)*d;a.copy(o).applyAxisAngle(new V().crossVectors(o,i).normalize(),f);let p=t<3?1-(3-t)*.045:1+.03*Math.exp(-(t-3)*.6),m=Math.max(0,-a.z),h=Math.max(0,a.y),g=Math.max(0,-a.y),_=p*(1+.016*Math.sin(c*7+t*.5)*d);if(e.push(a.x*(.114+.022*g)*_,a.y*(.142+.018*m)*_+.02+.03*h*m-.05*g+r.y,a.z*.13*_-.012-.05*m*h+(a.z>0?.03*h:0)+r.z),t<22&&s<44){let e=t*45+s;n.push(e,e+44+1,e+1,e+1,e+44+1,e+44+2)}}let s=new vo;s.setAttribute(`position`,new ro(e,3)),s.setIndex(n),s.computeVertexNormals(),this.add(`Head`,s,t.hood,{both:!0,rough:.95});let c=this.joint(`neck_01`),l=new ip(.088,.036,12,30).rotateX(Math.PI/2-.22),u=l.getAttribute(`position`);for(let e=0;e<u.count;e++){let t=Math.atan2(u.getX(e),u.getZ(e));u.setY(e,u.getY(e)+.008*Math.sin(t*5)+c.y+.028),u.setZ(e,u.getZ(e)+c.z+.012),u.setX(e,u.getX(e)*1.12)}l.computeVertexNormals(),this.add(`spine_03`,l,t.hood,{rough:.95})}if(t.bun){let e=new bu(.026,.15,10).rotateX(-2.3).translate(0,r.y+.115,-.155),i=new rp(.04,16,12).scale(1,.85,1.1).translate(0,r.y+.125,-.085);this.add(`Head`,n([e,i]),t.hair??723469,{rough:.5}),this.add(`Head`,new ip(.03,.009,8,18).rotateX(.7).translate(0,r.y+.112,-.112),2759188)}if(t.hat){let e=new bu(.27,.15,26,3,!0),t=new rp(.018,8,6).translate(0,.075,0);this.add(`Head`,n([e,t]).rotateX(.1).translate(0,r.y+.115,0),9071164,{both:!0,rough:.95}),this.add(`Head`,new ip(.268,.007,6,40).rotateX(Math.PI/2+.1).translate(0,r.y+.042,0),4863008)}for(let e of[`l`,`r`]){let r=e===`l`?1:-1,a=this.joint(`upperarm_`+e),o=this.joint(`lowerarm_`+e),s=this.joint(`hand_`+e);if(t.shoulder!==void 0){let o=[],s=[];for(let e=0;e<4;e++){let t=.11-e*.008,n=a.x+r*(-.02+e*.047),i=new yu(t*.94,t,.062,18,1,!0,-1.25,2.5).clone().rotateZ(r*Math.PI/2).rotateX(-Math.PI/2);r>0&&i.rotateX(0),i.translate(n,a.y-.012+.003*(3-e),a.z),o.push(i);let c=new ip(t+.001,.0045,6,20,2.5).rotateZ(Math.PI/2-1.25).rotateY(Math.PI/2).translate(n+r*.031,a.y-.012+.003*(3-e),a.z);s.push(c)}this.add(`upperarm_`+e,n(o),t.shoulder,{...i,both:!0}),this.add(`upperarm_`+e,n(s),t.top===0?6963984:t.trim,i)}if(t.spikes){let t=[new rp(.1,20,12,0,6.3,0,1.75).scale(1.1,.95,1).rotateZ(-r*.55).translate(a.x+r*.02,a.y-.022,a.z)];for(let e=0;e<7;e++){let n=e/6*2.6-1.3;t.push(new bu(.02,.13-Math.abs(n)*.02,7).translate(0,.145,0).rotateX(n).rotateZ(-r*(.35+e%2*.5)).translate(a.x+r*.02,a.y-.025,a.z))}this.add(`upperarm_`+e,n(t),3817031,{rough:.45,metal:.55})}if(t.guards!==void 0){let a=[];for(let e=0;e<3;e++){let t=Math.abs(s.x-o.x);a.push(new yu(.05-e*.0045,.054-e*.0045,t*.25,16,1,!0,-1.2,2.4).rotateZ(r*Math.PI/2).rotateX(-Math.PI/2).translate(o.x+r*t*(.3+e*.235),(o.y+s.y)/2+.002,(o.z+s.z)/2))}this.add(`lowerarm_`+e,n(a),t.guards,{...i,both:!0})}}this.joint(`pelvis`);let a=this.joint(`spine_03`);if(t.buckle&&this.add(`pelvis`,n([new ip(.042,.008,8,26),new yu(.04,.04,.01,24).rotateX(Math.PI/2),new _u(.07,.009,.022).rotateZ(.78),new _u(.07,.009,.022).rotateZ(-.78)]).translate(0,1.045,.135),0xaab0bb,i),t.straps)for(let e of[1,-1]){let t=new id([[-.13*e,1.44,.05],[-.05*e,1.33,.142],[.07*e,1.2,.128],[.155*e,1.09,.03],[.07*e,1.2,-.115],[-.06*e,1.34,-.135],[-.13*e,1.44,-.06]].map(e=>new V(e[0]*1.04,e[1],e[2])),!0);this.add(`spine_02`,new ap(t,50,.011,5,!0),4863530,{rough:.6})}if(t.sheath!==void 0){let e=this.look.straps&&t.hood?[1,-1]:[1];for(let r of e){let e=n([new _u(.044,.74,.024),new yu(.034,.034,.01,14).translate(0,.378,0)]).rotateZ(.72*r).translate(.02*r,a.y+.02,-.165-(r<0?.022:0));this.cases.push(this.add(`spine_03`,e,t.sheath,{rough:.45}))}}if(t.wings!==void 0)for(let e of[1,-1]){let r=[];for(let e=0;e<2;e++)for(let t=0;t<9;t++){let n=(e?.34:.62)*(.6+.4*Math.sin((t+1)/9*2.6)),i=new vd;i.moveTo(0,0),i.quadraticCurveTo(.075,n*.55,.03,n),i.quadraticCurveTo(-.055,n*.75,0,0);let a=t/8;r.push(new np(i,5).rotateZ(-(.15+a*1.9)).translate(.08+a*.34*(e?.8:1),.2-a*a*.1,-.01*e))}let i=n(r);e<0&&i.scale(-1,1,1);let o=new G(i,new Cs({color:t.wings,transparent:!0,opacity:.26,side:2,depthWrite:!1,blending:2})),s=new di;o.frustumCulled=!1,s.add(o),s.applyMatrix4(this.bind(`spine_03`).clone().multiply(new U().makeTranslation(e*.03,a.y+.06,-.14))),this.bone(`spine_03`).add(s),o.userData.side=e,this.wings.push(o)}}weapon(e,t){let n={rough:.22,metal:.85},r=(e,n={})=>t5(new hp({color:e,roughness:n.rough??.6,metalness:n.metal??0,emissive:n.glow?t:0,emissiveIntensity:n.glow??0,side:2}),this.shared),i=(e,t)=>{let n=new di,r=Cb[e].axis.clone(),i=new V(0,1,0).addScaledVector(r,-r.y).normalize(),a=new V().crossVectors(r,i);return n.quaternion.setFromRotationMatrix(new U().makeBasis(a,r,i)),n.position.copy(Cb[e].at),n.position.y+=.02,this.bone(`hand_`+e).add(n),this.arms.push({g:n,len:t,d:e}),n},a=(e,t,n)=>{let r=new G(t,n);return r.castShadow=!0,r.frustumCulled=!1,e.add(r),r},o=(e,t,n,r=.006)=>{let i=new vd,a=e=>-n*e*e;i.moveTo(a(0)-t/2,0);for(let n=1;n<=14;n++)i.lineTo(a(n/14)-t/2*(n===14?-.6:1),e*n/14);for(let n=13;n>=0;n--)i.lineTo(a(n/14)+t/2,e*n/14*(n===13?.985:1));let o=new Cf(i,{depth:r,bevelEnabled:!1});return o.translate(0,0,-r/2),o.rotateY(-Math.PI/2)},s=(e,t,s)=>{let c=i(e,t+.1),l=s.hold??.25,u=a(c,o(t+.03,(s.w??.03)+.018,s.bend??.07,.026).translate(0,.08,0),r(this.look.sheath??2366492));u.visible=!1,this.covers.push(u),a(c,o(t,s.w??.03,s.bend??.07).translate(0,.08,0),r(s.steel??0xdfe6ee,{...n,glow:s.glow})),a(c,new yu(.013,.014,l,10).translate(0,.07-l/2,0),r(s.grip??2759726));let d=Array.from({length:Math.round(l/.03)},(e,t)=>new ip(.0145,.0028,5,10).rotateX(Math.PI/2+(t%2?.5:-.5)).translate(0,.055-t*.03,0));return a(c,c3(d),r(1118228)),a(c,new yu(.036,.036,.008,18).translate(0,.075,0),r(s.guard??0xd8a22c,n)),c},c=(e,t)=>{let n=i(`r`,e);return a(n,new yu(.017,.017,e*1.35,10).translate(0,e*.28,0),r(t)),n};if(e===`blade`){let e=this.made??{len:1.24,w:.085,bend:.1,steel:3813172,glow:.55,shine:0xff3a10,grip:1708564,guard:9050640};t=(this.made,e.shine);for(let t of e.two?[`r`,`l`]:[`r`])s(t,e.len,{w:e.w,bend:e.bend,steel:e.steel,glow:e.glow,grip:e.grip,guard:e.guard,hold:e.len>1?.34:.24})}else if(e===`spear`){let e=c(1.5,4861984);a(e,o(.34,.06,0,.012).translate(0,1.27,0),r(0xd5dde6,n)),a(e,new ip(.03,.012,6,14).rotateX(Math.PI/2).translate(0,1.27,0),r(0xa8281c))}else if(e===`staff`){let e=c(1.35,5913124);for(let t of[-.6,1.16])a(e,new yu(.026,.026,.2,12).translate(0,t,0),r(0xd8a840,n));a(e,new rp(.05,14,10).translate(0,1.31,0),r(this.look.rim,{rough:.3}))}else if(e===`shield`){s(`r`,.6,{grip:2759702,w:.042,bend:.03,steel:0xaeb2b8,guard:4864556});let e=i(`l`,0),t=new di;t.rotation.x=-.2,e.add(t);let n=new di;for(let[e,t,i]of[[new rp(.9,28,8,0,6.3,0,.44).rotateX(Math.PI/2).translate(0,0,-.76),this.look.plate,.5],[new ip(.383,.022,8,36).translate(0,0,.052),this.look.trim,.8],[new rp(.085,16,10).translate(0,0,.12),this.look.trim,.8]]){let a=new G(e,r(t,{rough:.4,metal:i}));a.castShadow=!0,a.frustumCulled=!1,n.add(a)}n.position.set(0,0,.09),t.add(n)}else if(e===`gun`){let e=i(`r`,.55);a(e,new yu(.026,.02,.5,12).translate(0,.3,.02),r(9080728,n)),a(e,new yu(.036,.026,.05,12).translate(0,.55,.02),r(0xd8a22c,n)),a(e,new _u(.036,.3,.05).translate(0,.1,0),r(5911584)),a(e,new _u(.034,.05,.16).rotateX(.35).translate(0,-.03,-.05),r(5911584));let t=i(`l`,.62);a(t,o(.56,.036,.12).translate(0,.08,0),r(0xc8ced6,n)),a(t,new yu(.014,.014,.2,8).translate(0,-.02,0),r(2759702))}else if(e===`katana`)s(`r`,.78,{grip:8007558});else if(e===`long`)s(`r`,1.08,{grip:5905436,hold:.34,w:.034,bend:.05,steel:0xcfe6ff,glow:.12,guard:3817288});else if(e===`moon`)s(`r`,.8,{grip:3880294,bend:.12,steel:0xdfe4ff,glow:.55,guard:0xc3cbe6});else if(e===`sabre`)s(`r`,.66,{grip:3810327,w:.044,bend:.12,steel:0xaeb2b8,guard:4864556});else if(e===`twin`)for(let e of[`r`,`l`])s(e,.52,{grip:2759190,hold:.16,w:.03,bend:.03,steel:e===`r`?0xffb27a:0xffe6c8,glow:e===`r`?1.5:1,guard:3813164});else if(e===`claws`)for(let e of[`r`,`l`]){let t=i(e,.46),s=r(0xd5dbe4,n);for(let e=-1;e<=1;e++)a(t,o(.42,.024,.09,.005).rotateX(.32).rotateZ(e*.09).translate(e*.032,.03,.05),s);a(t,new _u(.1,.04,.03).translate(0,.045,.05),r(3356222,n)),a(t,new yu(.012,.012,.12,8),r(1381914))}else if(e===`club`){let e=i(`r`,1.15);a(e,new yu(.075,.03,.95,8).translate(0,.62,0),r(4863270,{rough:.8})),a(e,new yu(.022,.022,.5,8).translate(0,-.05,0),r(2891028));let t=[];for(let e=0;e<5;e++)for(let n=0;n<6;n++)t.push(new bu(.014,.05,6).rotateX(Math.PI/2).translate(0,0,.066+e*.005).rotateY(n*Math.PI/3+e*.5).translate(0,.5+e*.13,0));a(e,c3(t),r(0x9a9ea6,n))}else if(e===`cleaver`){let e=i(`r`,1.2),t=new vd;t.moveTo(-.05,0),t.lineTo(-.07,.85),t.lineTo(-.02,1.08),t.lineTo(.13,.96),t.quadraticCurveTo(.17,.6,.06,0),a(e,new Cf(t,{depth:.014,bevelEnabled:!0,bevelSize:.008,bevelThickness:.005,bevelSegments:1}).translate(0,.1,-.007).rotateY(-Math.PI/2),r(9278105,{rough:.35,metal:.8})),a(e,new yu(.018,.02,.44,10).translate(0,-.1,0),r(4856852)),a(e,c3([0,1,2].map(e=>new ip(.028,.005,6,14).translate(0,.35+e*.22,-.085).rotateY(0))),r(0xd8a22c,n))}else{let e=i(`l`,.1);a(e,new ap(new id([[0,.78,-.14],[0,.62,-.02],[0,.3,.03],[0,0,0],[0,-.3,.03],[0,-.62,-.02],[0,-.78,-.14]].map(e=>new V(...e))),40,.012,7),r(5913122)),this.bow=new El(new vo().setFromPoints([new V(0,.78,-.14),new V(0,0,-.14),new V(0,-.78,-.14)]),new vl({color:0xe8dcc4})),this.bow.frustumCulled=!1,e.add(this.bow);let t=i(`r`,0),n=s5();this.nocked=n,n.position.y=.36,t.add(n)}}sheathe(e){if(e!==this.away&&this.backs.length){this.away=e;for(let t of this.covers)t.visible=e;for(let t of this.cases)t.visible=!e;this.backs.forEach((t,n)=>{let r=this.arms[n].g;e?(this.bone(`spine_03`).add(r),t.back.decompose(r.position,r.quaternion,r.scale)):(t.hand.add(r),r.position.copy(t.at),r.quaternion.copy(t.turn),r.scale.setScalar(1))})}}get empty(){return this.away}string(e){if(!this.bow)return;let t=this.bow.geometry.getAttribute(`position`);if(e){this.root.updateMatrixWorld(!0);let e=this.arms[1].g.getWorldPosition(new V);this.bow.worldToLocal(e),e.length()<.9&&t.setXYZ(1,e.x,e.y,e.z)}else t.setXYZ(1,0,0,-.14);t.needsUpdate=!0,this.nocked.visible=e}edge(e,t,n){let r=this.arms[e];r.g.updateWorldMatrix(!0,!1),r.g.localToWorld(t.set(0,r.len*.3,0)),r.g.localToWorld(n.set(0,r.len,0))}spot(e,t){return t.clone().applyMatrix4(this.bind(e))}world(e){return this.bone(e).matrixWorld}set flash(e){this.shared.uFlash.value=e}set gone(e){this.shared.uGone.value=e;for(let t of this.wings)t.visible=e<=0}set glow(e){this.shared.uGlow.value=e}flap(e,t){for(let n of this.wings){let r=n.userData.side;n.rotation.y=r*(.5-t*.55+Math.sin(e*(1.6+t*5))*(.07+t*.16)),n.scale.setScalar(.85+t*.4)}}dispose(){this.root.traverse(e=>{if(e.isMesh){e.isSkinnedMesh||e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}}),this.skeleton.dispose(),this.root.removeFromParent()}apply(e){let t=this.bones;t[0].position.set(e[0],e[1],e[2]).multiplyScalar(1/this.scale).applyQuaternion(n5),t[0].quaternion.copy(n5).multiply(r5.fromArray(e,3));for(let n=1;n<t.length;n++)t[n].quaternion.fromArray(e,3+n*4);for(let t of this.fingers)t.b.quaternion.copy(t.rest).multiply(i5.setFromAxisAngle(a5,t.amount*e[hb+t.hand]))}};function s5(){let e=new di,t=new hp({color:9071168}),n=new hp({color:0xd84a2a,side:2,emissive:0xd84a2a,emissiveIntensity:.4});return e.add(new G(new yu(.007,.007,.74,6),t),new G(new bu(.018,.07,6).translate(0,.4,0),new hp({color:0xcfd6de,metalness:.7,roughness:.3})),new G(new ep(.06,.12).translate(0,-.3,0),n),new G(new ep(.06,.12).rotateY(1.57).translate(0,-.3,0),n)),e}var c5=new V,l5=new V,u5=new V,d5=new V,f5=class{group=new di;nets=[];body;t=Math.random()*9;fresh=!0;mat;gone={uRim:{value:new W},uGone:{value:0},uFlash:{value:0},uGlow:{value:0}};constructor(e){this.body=e;let t=e.look;this.gone.uRim.value.set(t.rim).multiplyScalar(.7),this.mat=t5(new hp({color:t.clothColor,roughness:.9,side:2}),this.gone);let n=(e,t,n)=>new V(e,t,n),r=(e,t,r,i,a,o)=>Array.from({length:e},(s,c)=>{let l=t+(r-t)*c/(e-1);return n(Math.sin(l)*i,o,Math.cos(l)*a)});for(let e of t.cloth){if(e===`sash`&&(this.net(`pelvis`,[n(.1,1.05,.13),n(.165,1.05,.085)],8,.62),this.net(`pelvis`,[n(.13,1.05,.115),n(.175,1.05,.055)],7,.44)),e===`ribbons`){this.net(`Head`,[n(.03,1.665,-.105),n(-.005,1.665,-.11)],9,.62),this.net(`Head`,[n(-.03,1.66,-.105),n(.005,1.66,-.11)],8,.5);for(let e of[1,-1])this.net(e>0?`upperarm_l`:`upperarm_r`,[n(.25*e,1.4,-.06),n(.29*e,1.4,-.06)],6,.32)}e===`scarf`&&this.net(`spine_03`,[n(.03,1.5,-.1),n(.12,1.49,-.08)],10,.85),e===`coat`&&(this.net(`pelvis`,r(5,.95,2.95,.19,.155,1.03),8,.72),this.net(`pelvis`,r(5,3.33,5.33,.19,.155,1.03),8,.72)),e===`robe`&&this.net(`pelvis`,r(13,.42,5.86,.185,.155,1.04),8,.74)}}net(e,t,n,r){let i=t.length,a=i*n,o=new vo,s=[];o.setAttribute(`position`,new eo(new Float32Array(a*3),3));for(let e=0;e<n-1;e++)for(let t=0;t<i-1;t++){if(e===n-2&&(t*7+i)%3==0&&i>2){let n=e*i+t;s.push(n,n+1,n+i);continue}let r=e*i+t;s.push(r,r+1,r+i,r+1,r+i+1,r+i)}o.setIndex(s);let c=new G(o,this.mat);c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,this.group.add(c);let l=t.slice(1).map((e,n)=>e.distanceTo(t[n]));this.nets.push({cols:i,rows:n,bone:e,tops:t.map(t=>this.body.spot(e,t)),wide:i>2,gap:r/(n-1),p:new Float32Array(a*3),o:new Float32Array(a*3),was:new Float32Array(a*3),is:new Float32Array(a*3),mesh:c,rest:0,side:l})}dispose(){for(let e of this.nets)e.mesh.geometry.dispose();this.mat.dispose(),this.group.removeFromParent()}set fade(e){this.gone.uGone.value=e}step(e,t){this.t+=e;let n=this.body.scale;this.body.root.updateMatrixWorld(!0);let r=l5.setFromMatrixPosition(this.body.world(`pelvis`)).clone(),i=[`thigh`,`calf`].flatMap(e=>[`l`,`r`].map(t=>[new V().setFromMatrixPosition(this.body.world(`${e}_${t}`)),new V().setFromMatrixPosition(this.body.world(`${e===`thigh`?`calf`:`foot`}_${t}`)),e===`thigh`?.115*n:.09*n])),a=new V().setFromMatrixPosition(this.body.world(`spine_03`));for(let o of this.nets){let{p:s,o:c,cols:l,rows:u}=o,d=this.body.world(o.bone),f=o.gap*n;if(this.fresh)for(let e=0;e<u;e++)for(let t=0;t<l;t++)c5.copy(o.tops[t]).applyMatrix4(d),c5.y-=e*f,c5.toArray(s,(e*l+t)*3),c5.toArray(c,(e*l+t)*3);for(let t=l;t<l*u;t++){let n=t*3,r=Math.sin(this.t*2.1+s[n]*1.3+t*.21)*.9+.7;for(let t=0;t<3;t++){let i=s[n+t],a=(i-c[n+t])*.955;c[n+t]=i,s[n+t]=i+Math.max(-.35,Math.min(.35,a))+(t===1?-11:t===0?r*1.9:r*.5)*e*e}}for(let e=0;e<l;e++)c5.copy(o.tops[e]).applyMatrix4(d).toArray(s,e*3);for(let e=0;e<5;e++){for(let e=1;e<u;e++)for(let t=0;t<l;t++)this.tie(s,((e-1)*l+t)*3,(e*l+t)*3,f,e===1?0:.5);if(o.wide||l===2)for(let e=1;e<u;e++)for(let t=0;t<l-1;t++)this.tie(s,(e*l+t)*3,(e*l+t+1)*3,o.side[t]*n*(1+(o.wide?.75:-.25)*e/u),.5);for(let e=l;e<l*u;e++){c5.fromArray(s,e*3);for(let[e,t,n]of i)this.out(e,t,n);this.out(r,a,.15*n),c5.y<t+.015&&(c5.y=t+.015),c5.toArray(s,e*3)}}o.was.set(this.fresh?s:o.is),o.is.set(s)}this.fresh=!1,this.show(1)}show(e){for(let t of this.nets){let n=t.mesh.geometry.getAttribute(`position`),r=n.array;for(let n=0;n<r.length;n++)r[n]=t.was[n]+(t.is[n]-t.was[n])*e;n.needsUpdate=!0,t.mesh.geometry.computeVertexNormals()}}tie(e,t,n,r,i){let a=e[n]-e[t],o=e[n+1]-e[t+1],s=e[n+2]-e[t+2],c=Math.hypot(a,o,s)||1e-6,l=(c-r)/c;e[t]+=a*l*i,e[t+1]+=o*l*i,e[t+2]+=s*l*i;let u=1-i;e[n]-=a*l*u,e[n+1]-=o*l*u,e[n+2]-=s*l*u}out(e,t,n){u5.subVectors(t,e);let r=Math.min(1,Math.max(0,d5.subVectors(c5,e).dot(u5)/u5.lengthSq()));u5.multiplyScalar(r).add(e),d5.subVectors(c5,u5);let i=d5.length();i<n&&i>1e-5&&c5.copy(u5).addScaledVector(d5,n/i)}},p5=class{group=new di;floor=0;n=700;pos=new Float32Array(this.n*3);vel=new Float32Array(this.n*3);col=new Float32Array(this.n*4);size=new Float32Array(this.n);life=new Float32Array(this.n);max=new Float32Array(this.n);fall=new Float32Array(this.n);next=0;geo=new vo;mat;rings=[];constructor(){let e=this.geo;e.setAttribute(`position`,new eo(this.pos,3)),e.setAttribute(`color`,new eo(this.col,4)),e.setAttribute(`size`,new eo(this.size,1)),this.mat=new pp({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:`attribute vec4 color; attribute float size; varying vec4 c; uniform float h; void main(){ c = color; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = size * h / -p.z; }`,fragmentShader:`varying vec4 c; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(c.rgb, c.a * smoothstep(0.5, 0.18, d)); }`});let t=new uu(e,this.mat);t.frustumCulled=!1,this.group.add(t);for(let e=0;e<5;e++){let e=new G(new tp(.82,1,40).rotateX(-Math.PI/2),new Cs({transparent:!0,depthWrite:!1,color:0xffffff}));e.visible=!1,this.group.add(e),this.rings.push({m:e,t:9,max:1,size:1})}}puff(e,t,n,r,i,a){let o=new W(i);for(let i=0;i<r;i++){let r=this.next=(this.next+1)%this.n,i=Math.random()*6.283,s=a.speed*(.3+Math.random()*.7);this.pos.set([e,t,n],r*3),this.vel.set([Math.cos(i)*s,a.up*(.2+Math.random()),Math.sin(i)*s],r*3),this.col.set([o.r,o.g,o.b,1],r*4),this.size[r]=a.size*(.6+Math.random()*.8),this.life[r]=this.max[r]=a.life*(.6+Math.random()*.6),this.fall[r]=a.fall}}ring(e,t,n,r=this.floor+.05,i=0xffffff){let a=this.rings.sort((e,t)=>t.t/t.max-e.t/e.max)[0];a.t=0,a.max=.45,a.size=n,a.m.position.set(e,r,t),a.m.visible=!0,a.m.material.color.set(i)}hit(e,t,n,r,i=!1){let a=Math.min(1,r/14);this.puff(e,t,n,5+14*a,0xffffff,{speed:2.4+2*a,up:2,size:.035,life:.4,fall:7}),i&&this.puff(e,t,n,22,0xffc24a,{speed:4,up:3,size:.04,life:.45,fall:9}),this.puff(e,t,n,1,0xfff3c8,{speed:0,up:0,size:.35+.35*a,life:.09,fall:0})}dust(e,t,n){this.puff(e,this.floor+.06,t,10+16*n,0xd8cdb8,{speed:1.6+n,up:.7,size:.13,life:.55,fall:.6}),this.ring(e,t,1+n*1.3)}update(e,t){this.mat.uniforms.h.value=t;for(let t=0;t<this.n;t++){if(this.life[t]<=0){this.col[t*4+3]=0;continue}this.life[t]-=e;let n=t*3;this.vel[n+1]-=this.fall[t]*e;for(let t=0;t<3;t++)this.pos[n+t]+=this.vel[n+t]*e;this.pos[n+1]<this.floor+.02&&this.pos[n+1]>this.floor-.4&&(this.pos[n+1]=this.floor+.02,this.vel[n+1]=0,this.vel[n]*=.9,this.vel[n+2]*=.9),this.col[t*4+3]=Math.min(1,Math.max(0,this.life[t]/this.max[t])*1.4)}for(let e of[`position`,`color`,`size`])this.geo.getAttribute(e).needsUpdate=!0;for(let t of this.rings)if(t.m.visible){t.t+=e;let n=t.t/t.max;t.m.scale.setScalar(.2+t.size*Math.sqrt(n)),t.m.material.opacity=.55*(1-n),n>=1&&(t.m.visible=!1)}}},m5=class{mesh;n=170;s=Array.from({length:this.n},()=>({p:new V(0,-99,0),v:new V,a:0,w:0,t:0,max:0,k:1}));i=0;m=new U;q=new mn;e=new vr;z=new V;constructor(){let e=new vd;e.moveTo(0,-.13),e.quadraticCurveTo(.045,-.03,.026,.07),e.quadraticCurveTo(.016,.11,0,.14),e.quadraticCurveTo(-.02,.1,-.026,.06),e.quadraticCurveTo(-.04,-.03,0,-.13),this.mesh=new dl(new np(e,5),new hp({color:1316124,roughness:.4,side:2,emissive:2766160,emissiveIntensity:.5}),this.n),this.mesh.frustumCulled=!1;for(let e=0;e<this.n;e++)this.mesh.setMatrixAt(e,this.m.makeScale(0,0,0))}burst(e,t,n,r,i=2.2,a=2.4){for(let o=0;o<r;o++){let r=this.s[this.i=(this.i+1)%this.n],o=Math.random()*6.28,s=Math.random();r.p.set(e+Math.cos(o)*.3*s,t+(Math.random()-.5)*1.3,n+Math.sin(o)*.3*s),r.v.set(Math.cos(o)*i*s,a*(.3+Math.random()),Math.sin(o)*i*s),r.a=o,r.w=(Math.random()-.5)*7,r.t=0,r.max=1.6+Math.random()*1.8,r.k=.7+Math.random()*.8}}update(e){this.s.forEach((t,n)=>{if(t.t>=t.max)return;t.t+=e,t.v.multiplyScalar(Math.exp(-e*2.3)),t.v.y-=e*1.9,t.v.x+=Math.sin(t.t*4+t.a)*e*1.6,t.p.addScaledVector(t.v,e),t.a+=t.w*e;let r=t.t>=t.max?0:t.k*Math.min(1,(t.max-t.t)*3);this.q.setFromEuler(this.e.set(t.a,t.a*.7,Math.sin(t.t*5)*.8)),this.mesh.setMatrixAt(n,this.m.compose(t.p,this.q,this.z.setScalar(r)))}),this.mesh.instanceMatrix.needsUpdate=!0}},h5=512;function g5(e,t,n,r,i,a=.32){for(let o=0;o<n;o++){let n=i()*h5,s=i()*h5,c=r*(.6+i()*.7),l=t[o%t.length];for(let t of[-512,0,h5])for(let r of[-512,0,h5]){if(n+t+c<0||n+t-c>h5||s+r+c<0||s+r-c>h5)continue;let i=e.createRadialGradient(n+t,s+r,0,n+t,s+r,c);i.addColorStop(0,l),i.addColorStop(1,l+`00`),e.globalAlpha=a,e.fillStyle=i,e.fillRect(n+t-c,s+r-c,c*2,c*2)}}e.globalAlpha=1}var _5=(e,t,n,r,i,a)=>{e.beginPath(),e.roundRect(t,n,r,i,a)};function v5(e,t,n,r,i,a,o){e.fillStyle=i,e.fillRect(0,0,h5,h5);for(let i=0,s=0;i<h5;i+=t,s++){let c=-(s%2)*n[0]*.5,l=s;for(;c<h5;){let s=n[l++%n.length];e.fillStyle=r[Math.floor(o()*r.length)];for(let n of c<0?[0,h5]:[0])_5(e,c+n+3,i+3,s-6,t-6,a),e.fill();c+=s}}}function y5(e,t={}){let n=new G(c3(e.map(([e,t])=>{let n=e.index?e.toNonIndexed():e,r=new W(t),i=n.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e++)r.toArray(a,e*3);return n.setAttribute(`color`,new eo(a,3)),n})),new hp({vertexColors:!0,roughness:.7,...t}));return n.castShadow=n.receiveShadow=!0,n}var b5=(e,t,n,r=0,i=0,a=0)=>new _u(e,t,n).translate(r,i,a),x5=(e,t,n=0,r=0,i=0,a=e,o=16)=>new yu(a,e,t,o).translate(n,r,i),S5=(e,t)=>new G(e,new hp({color:new W(t).multiplyScalar(.35),emissive:t,emissiveIntensity:0,roughness:.4})),C5=(e,t,n,r=1.5)=>{let i=e.material;i.emissiveIntensity+=((t?r:.06)-i.emissiveIntensity)*Math.min(1,n*7)},w5=(e,t,n,r=.16)=>new G(new yu(t,t*.85,n,28,1,!0).translate(0,n/2,0),new Cs({color:e,transparent:!0,opacity:r,side:2,depthWrite:!1,blending:2,fog:!1})),T5=class{group=new di;run=[];map;t=0;constructor(e){this.map=e;for(let t of e.walls)t.need!==void 0&&this.door(t);e.keys?.forEach(e=>this.key(e)),e.switches?.forEach(e=>this.toggle(e)),e.warps?.forEach(e=>this.warp(e)),e.rocks?.forEach((e,t)=>this.rock(e,t))}update(e,t){if(this.t+=t,e)for(let n of this.run)n(e,t,this.t)}put(e,t,n,r){return e.position.set(t,n,r),this.group.add(e),e}door(e){let t=e.need,n=Math.max(e.w,e.d),r=e.y0??0,i=this.map.keys?.some(e=>t.includes(e.id)),a=!i&&[...t].every(e=>e>=`A`&&e<=`Z`),o=[],s=this.map.n,c=s>9?6953494:s===8?8016432:s===5?4871272:3811872;if(a){for(let e=0;e<8;e++)o.push([x5(.09,4.2,-n/2+.35+e*(n-.7)/7,2.1,0,.09,8),4869720]);for(let e of[.5,2,3.5])o.push([b5(n-.4,.18,.2,0,e,0),5922408])}else if(i){for(let e=0;e<8;e++)o.push([b5((n-.4)/8-.04,4.2,.26,-n/2+.2+(e+.5)*(n-.4)/8,2.1,0),e%2?6964520:6044192]);for(let e of[.6,3.5])o.push([b5(n-.4,.26,.36,0,e,0),2827554]);for(let e of[-1,1])o.push([new yu(.62,.62,.1,28).rotateX(Math.PI/2).translate(0,2.1,e*.17),0xe0aa34],[new yu(.15,.15,.12,16).rotateX(Math.PI/2).translate(0,2.22,e*.18),1708560],[b5(.13,.42,.12,0,1.98,e*.18),1708560])}else{o.push([b5(n-.3,4.2,.5,0,2.1,0),7172216]);for(let e of[.35,3.85])o.push([b5(n-.2,.3,.62,0,e,0),5066840])}let l=new di,u=new di;l.add(y5(o,{metalness:a?.5:.1}));let d=a?[]:[...t].filter(e=>!(e>=`A`&&e<=`Z`)||i).map((e,t,n)=>{let r=S5(new rp(.17,16,12),i?0xffd060:s===2?8048895:0xffa040);return i&&(r.visible=n.length>1),r.position.set((t-(n.length-1)/2)*.72,i?3:2.3,0),r.scale.z=2.1,l.add(r),{o:r,c:e}});u.add(l,y5([[b5(.6,5,.9,-n/2,2.5,0),c],[b5(.6,5,.9,n/2,2.5,0),c],[b5(n+1.6,.5,1.1,0,5.1,0),c],[b5(n+2,.18,1.4,0,5.42,0),s>9?0xd8a22c:2303534]])),e.d>e.w&&(u.rotation.y=Math.PI/2),this.put(u,e.x,r,e.z);let f=0;this.run.push((t,n)=>{f+=(+!!t.open.has(e)-f)*Math.min(1,n*2.4),l.position.y=-4.6*f,l.visible=f<.97;for(let e of d)C5(e.o,t.have.has(e.c),n)})}key(e){let t=new di,n=y5([[new ip(.17,.05,10,26).translate(0,.42,0),0xffc840],[x5(.04,.6,0,-.03,0),0xffc840],[b5(.2,.08,.06,.12,-.26,0),0xffc840],[b5(.15,.08,.06,.1,-.1,0),0xffc840]],{metalness:.6,roughness:.25,emissive:9067024,emissiveIntensity:.7});n.position.y=1.15,t.add(n,w5(0xffd060,.7,7)),this.put(t,e.x,e.y,e.z),this.run.push((r,i,a)=>{t.visible=!r.have.has(e.id),n.rotation.y=a*1.6,n.position.y=1.15+Math.sin(a*2)*.09})}toggle(e){let t=new di,n=t=>t.have.has(e.id);this.put(t,e.x,e.y,e.z);let r=!1,i=0;if(e.kind===`bell`){let a=5909024;t.add(y5([[x5(.13,3.4,-1.05,1.7,0),a],[x5(.13,3.4,1.05,1.7,0),a],[b5(3,.24,.3,0,3.4,0),a],[b5(3.4,.14,.5,0,3.6,0),2303534]]));let o=new di;o.add(y5([[new Ef([[0,0],[.34,-.06],[.46,-.3],[.5,-.9],[.62,-1.2],[.52,-1.2]].map(e=>new B(e[0],e[1])),28),0xb08a3c],[new ip(.49,.03,6,28).rotateX(Math.PI/2).translate(0,-.72,0),0xe0b858]],{metalness:.6,roughness:.35,side:2})),o.position.y=3.2,t.add(o);let s=Array.from({length:e.order??0},(n,r)=>{let i=S5(new rp(.2,14,10).scale(1,1.3,1),0xffa040);return i.position.set((r-((e.order??1)-1)/2)*.58,4.05,0),i.material.color.set(0xe8a060),t.add(i),i});this.run.push((e,t,a)=>{n(e)!==r&&(r=n(e),i=1),i*=Math.exp(-t*1.3),o.rotation.x=Math.sin(a*5)*.4*i;for(let e of s)C5(e,r,t,1.8);if(!r)for(let e of s)e.material.emissiveIntensity=Math.max(.35,e.material.emissiveIntensity)})}else if(e.kind===`lantern`){t.add(y5([[x5(.5,.3,0,.15,0),5066840],[x5(.09,1.1,0,.7,0),2759701],[x5(.46,.12,0,1.25,0),2759701],[x5(.46,.12,0,2.75,0),2759701],[x5(.06,.4,0,2.95,0),2759701]]));let e=S5(new rp(.72,24,16).scale(1,1.02,1).translate(0,2,0),0xff2a18),r=w5(0xff5a3a,.8,9,0);t.add(e,r),this.run.push((t,i)=>{C5(e,n(t),i,1.6),r.material.opacity=n(t)?.13:0})}else if(e.kind===`lever`){t.add(y5([[b5(1.1,.5,.9,0,.25,0),7172216],[b5(.8,.3,.6,0,.62,0),8027526]]));let e=new di,r=S5(new rp(.17,16,12).translate(0,1.35,0),8048895);e.add(y5([[x5(.06,1.3,0,.65,0),9071164]]),r),e.position.y=.6,t.add(e);let i=.7;this.run.push((t,a)=>{i+=((n(t)?-.7:.7)-i)*Math.min(1,a*6),e.rotation.z=i,C5(r,n(t),a)})}else if(e.kind===`plate`){let e=y5([[x5(1.35,.2,0,.1,0,1.25,32),9075300],[x5(.8,.06,0,.22,0,.8,32),5917240]]),r=S5(new ip(1.05,.06,8,40).rotateX(Math.PI/2).translate(0,.21,0),0xffc040);t.add(e,r),this.run.push((t,i,a)=>{e.position.y=n(t)?-.1:0,C5(r,n(t)||Math.sin(a*3)>.4,i)})}else{t.add(y5([[x5(.7,.3,0,.15,0),2761254],[x5(.2,1,0,.7,0),2761254],[x5(.35,.5,0,1.35,0,.8),3813428],[new ip(.8,.05,8,30).rotateX(Math.PI/2).translate(0,1.6,0),0xb8842c]]));let e=S5(new bu(.42,1.5,12).translate(0,2.3,0),0xffb030),r=S5(new bu(.22,.9,10).translate(0,2,0),0xfff0b0),i=w5(0xffc050,.8,9,0);t.add(e,r,i),this.run.push((t,a,o)=>{e.visible=r.visible=n(t),e.scale.set(1+Math.sin(o*13)*.1,1+Math.sin(o*9)*.12,1+Math.cos(o*11)*.1),C5(e,n(t),a),C5(r,n(t),a),i.material.opacity=n(t)?.14:0})}}warp(e){let t=new di,n=[0,1,2].map(n=>{let r=new G(new ip(1.15-n*.16,.05,8,44).rotateX(Math.PI/2),new Cs({color:e.color,fog:!1}));return t.add(r),r}),r=new G(new vu(1.1,36).rotateX(-Math.PI/2).translate(0,.05,0),new Cs({color:e.color,transparent:!0,opacity:.4,depthWrite:!1}));t.add(r,w5(e.color,1.1,4.5,.2)),this.put(t,e.x,e.y,e.z),this.run.push((e,t,r)=>n.forEach((e,t)=>{e.position.y=.2+(r*.5+t/3)%1*2.8,e.scale.setScalar(1-(r*.5+t/3)%1*.35)}))}rock(e,t){let n=new Tf(o3,2),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),a=.93+.1*Math.abs(Math.sin(t*2.3+n*1.9+i));r.setXYZ(e,t*a,n*a,i*a)}n.computeVertexNormals();let i=y5([[n,8024426]],{flatShading:!0,roughness:.9}),a=new G(new tp(o3*.85,o3,32).rotateX(-Math.PI/2),new Cs({color:0xff5a30,transparent:!0,opacity:.8,depthWrite:!1}));this.group.add(i),this.put(a,e.x,e.y+.06,e.z),this.run.push(n=>{let r=n.rock(t);i.visible=!!r,a.visible=!!r&&r.y>e.y,r&&(i.position.set(r.x,r.y+o3*.95,r.z),i.rotation.set(e.dz*r.go/o3,0,-e.dx*r.go/o3))})}},q=(e,t,n,r=0,i=0,a=0,o=0)=>new _u(e,t,n).rotateY(o).translate(r,i,a),E5=(e,t,n=0,r=0,i=0,a=12,o=e)=>new yu(o,e,t,a).translate(n,r,i),e7=(e,t,n=.18)=>{let r=new W(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*3),o=1-n*J();for(let e=0;e<i;e++)a[e*3]=r.r*o,a[e*3+1]=r.g*o,a[e*3+2]=r.b*o;return e.setAttribute(`color`,new eo(a,3)),e.index?e.toNonIndexed():e},t7=11,J=()=>(t7=t7*16807%0x7fffffff)/0x7fffffff;function n7(e,t,n,r=0,i=r){let a=document.createElement(`canvas`);a.width=e,a.height=t,n(a.getContext(`2d`));let o=new pu(a);return o.colorSpace=ht,o.anisotropy=8,r&&(o.wrapS=o.wrapT=Ss,o.repeat.set(r,i)),o}var r7=(e,t)=>{let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=new Float32Array(n.count*2);for(let e=0;e<n.count;e++){let a=Math.abs(r.getY(e))>.5,o=Math.abs(r.getX(e))>.5;i[e*2]=(a||!o?n.getX(e):n.getZ(e))/t,i[e*2+1]=(a?n.getZ(e):n.getY(e))/t}return e.setAttribute(`uv`,new eo(i,2)),e};function i7(e,t,n,r,i){let a=new ep(1,1,16,10).rotateX(-Math.PI/2),o=a.getAttribute(`position`),s=a.getAttribute(`uv`);for(let a=0;a<o.count;a++){let c=o.getX(a)*2,l=o.getZ(a)*2,u=Math.abs(c);o.setXYZ(a,c*e/2,n*(1-u)**r+i*u**3*Math.abs(l)**5,l*t/2),s.setXY(a,l*t/2/1.6,u*e/2/1.6)}return a.computeVertexNormals(),a}var a7=(e,t,n)=>{let r=new vd;r.moveTo(-e/2,0);for(let i=0;i<=20;i++){let a=i/10-1;r.lineTo(a*e/2,t*(1-Math.abs(a))**n)}return r.lineTo(e/2,0),new Cf(r,{depth:.1,bevelEnabled:!1}).translate(0,0,-.05)},o7={v:`attribute vec4 at; attribute vec2 k; uniform float t; varying vec2 u; varying float vk; varying float vp; void main(){ u = uv; vk = k.x; vp = k.y; vec3 c = at.xyz; vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0])); vec3 p = c + right * position.x * at.w + vec3(0.0, (position.y + 0.5) * at.w * 1.7, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,f:`uniform float t; uniform float on; varying vec2 u; varying float vk; varying float vp; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
  void main(){ vec2 p = u * 2.0 - 1.0; float y = u.y; float s = t * 1.7 + vp * 9.0; float w = n(vec2(p.x * 2.2 + vp * 5.0, y * 2.4 - s)) * 0.65 + n(vec2(p.x * 5.0, y * 5.0 - s * 1.9)) * 0.35; float body = 1.0 - abs(p.x + (w - 0.5) * 0.9 * y) * (1.1 + y * 0.9); float a = body - y * 0.85 + (w - 0.52) * 2.1 * (0.25 + y) - 0.04; a = smoothstep(0.0, 0.5, a) * smoothstep(0.0, 0.16, y + 0.05 * (w - 0.5) - p.x * p.x * 0.12) * smoothstep(1.0, 0.72, abs(p.x)) * smoothstep(1.0, 0.8, y) * on; if (a < 0.01) discard; vec3 c = mix(vec3(0.75, 0.09, 0.02), vec3(1.0, 0.42, 0.06), smoothstep(0.15, 0.6, a)); c = mix(c, vec3(1.0, 0.86, 0.45), smoothstep(0.62, 1.0, a)); c = mix(c, c.bgr * vec3(0.7, 1.1, 1.1), vk); gl_FragColor = vec4(c * 1.5 * a, a * 0.75); }`},s7=class{mesh;mat;k;constructor(e){let t=new xh,n=new ep(1,1),r=new Float32Array(e.length*4),i=new Float32Array(e.length*2);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`)),t.setAttribute(`uv`,n.getAttribute(`uv`)),e.forEach((e,t)=>{r.set(e.slice(0,4),t*4),i.set([e[4]??0,J()],t*2)}),t.setAttribute(`at`,new rl(r,4)),this.k=new rl(i,2),t.setAttribute(`k`,this.k),t.instanceCount=e.length,this.mat=new pp({vertexShader:o7.v,fragmentShader:o7.f,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2,uniforms:{t:{value:0},on:{value:1}}}),this.mesh=new G(t,this.mat),this.mesh.frustumCulled=!1}},c7=`varying vec3 d; uniform vec3 moon, lo, hi; uniform float t, lit; uniform float red; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); } float fb(vec2 p){ return n(p) * 0.5 + n(p * 2.1) * 0.27 + n(p * 4.3) * 0.15 + n(p * 9.0) * 0.08; }
void main(){ vec3 v = normalize(d); float y = max(v.y, 0.0); vec3 low = mix(lo, vec3(0.2, 0.06, 0.045), red), c = mix(low, hi, smoothstep(-0.02, 0.5, y)); vec3 r = normalize(cross(vec3(0, 1, 0), moon)), u = cross(moon, r); vec2 q = vec2(dot(v, r), dot(v, u)); float m = dot(v, moon) > 0.0 ? length(q) : 9.0; float disc = smoothstep(0.172, 0.168, m) * smoothstep(0.0, 0.3, lit); vec2 s = q * 14.0; float sea = smoothstep(0.42, 0.66, fb(s * 0.75 + 4.0)); vec3 mc = mix(vec3(0.97, 0.97, 0.92), vec3(0.62, 0.68, 0.78), sea * 0.75) * (0.86 + 0.14 * smoothstep(0.17, 0.0, m)); c += vec3(0.33, 0.43, 0.62) * exp(-max(m - 0.16, 0.0) * 6.5) * 0.42 * lit; float star = step(0.9975, h(floor(v.xz / (0.25 + v.y) * 190.0))) * smoothstep(0.1, 0.4, v.y); c += star * 0.7 * (1.0 - disc) * smoothstep(0.0, 0.5, lit); c = mix(c, mix(low * 1.6, mc, clamp(lit * 1.1, 0.0, 1.0)), disc);
 float cl = smoothstep(0.42, 0.78, fb(vec2(atan(v.x, v.z) * 3.4 + t * 0.006, v.y * 9.0)) ) * smoothstep(0.62, 0.05, y); c = mix(c, mix(lo * 1.05, vec3(0.2, 0.065, 0.05), red * (1.0 - y * 2.0)) + 0.16 * vec3(0.4, 0.5, 0.7) * exp(-m * 3.5) * lit, cl * 0.62 * min(1.0, lit * 2.0 + 0.2)); gl_FragColor = vec4(c, 1.0); 
#include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;function l7(e,t,n,r){return n7(4096,512,i=>{i.fillStyle=e,i.beginPath(),i.moveTo(0,512);let a=e=>{let r=e/4096*Math.PI*2;return t-n*(.5+.28*Math.sin(r*3+t)+.2*Math.sin(r*7+1.7)+.1*Math.sin(r*17)+.05*Math.sin(r*41))};for(let e=0;e<=4096;e+=6)i.lineTo(e,a(e));i.lineTo(4096,512),i.fill();for(let e=0;e<r;e++){let t=120+(e+J()*.6)*3900/r,n=a(t)+10,o=.7+J()*.75,s=3+Math.floor(J()*3);for(let e=0;e<s;e++){let r=(64-e*8)*o,a=26*o,s=n-e*34*o;i.fillRect(t-r*.32,s-a,r*.64,a+6),i.beginPath(),i.moveTo(t-r*.72,s-a-+o),i.quadraticCurveTo(t-r*.34,s-a-5*o,t-r*.2,s-a-17*o),i.lineTo(t+r*.2,s-a-17*o),i.quadraticCurveTo(t+r*.34,s-a-5*o,t+r*.72,s-a-+o),i.quadraticCurveTo(t,s-a+7*o,t-r*.72,s-a-+o),i.fill()}i.fillRect(t-1.5*o,n-s*34*o-30*o,3*o,40*o)}for(let e=0;e<1500;e++){let e=J()*4096,t=a(e)+6,n=2+J()*4.5;i.beginPath(),i.moveTo(e,t-n*3.4),i.lineTo(e+n,t),i.lineTo(e-n,t),i.fill()}})}var u7=class{group=new di;sky;far=new di;skyMat;flames;jets;marks;pit;lamps=[];spots=[];gate=new di;doors=[];veils=[];stands=[];moonLight=new yh(0xbfd2ff,2.1);fill=new yh(0xffb98a,.85);orbs=[];open=0;t=0;fog;moonYaw=0;red=0;map;moving=[];puzzle;constructor(e){this.map={...e,props:[...e.props]},e=this.map,t7=11+e.n;let t=this.group,n=e.theme;this.red=n.red,this.fog=new yi(n.fog[0],n.fog[1]),this.skyMat=new pp({side:1,depthWrite:!1,depthTest:!1,uniforms:{moon:{value:new V(0,.2,1)},t:{value:0},red:{value:n.red},lo:{value:new W(n.sky[0])},hi:{value:new W(n.sky[1])},lit:{value:n.moon}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:c7}),this.sky=new G(new rp(150,32,20),this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1;for(let[e,t]of(n.hills?[l7(n.hills[0],330,120,5),l7(n.hills[1],420,90,9)]:[]).entries()){t.wrapS=Ss,t.repeat.x=e?2:1;let n=new G(new yu(140-e*20,140-e*20,52-e*8,48,1,!0),new Cs({map:t,alphaTest:.5,alphaToCoverage:!0,side:1,depthWrite:!1,depthTest:!1,fog:!1}));n.position.y=7-e*7,n.renderOrder=-9+e,n.frustumCulled=!1,this.far.add(n)}t.add(this.sky,this.far),t.add(new eh(...n.hemi),this.moonLight,this.moonLight.target,this.fill,this.fill.target);let r=this.moonLight;r.color.set(n.light[0]),r.intensity=n.light[1],this.fill.color.set(n.fill),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:60}),r.shadow.bias=-6e-4,r.shadow.normalBias=.03;let i=e=>new hp({roughness:.92,...e}),a=[],o=[],s=[],c=[],l=[],u=(e,n,r=!0)=>{if(!e.length)return;let i=new G(c3(e.map(e=>e.index?e.toNonIndexed():e)),n);return i.castShadow=r,i.receiveShadow=!0,t.add(i),i},d=(e,t,n)=>a.push(e7(e,t,n)),f=e=>!!(e.move||e.blink||e.need),p=n7(512,512,e=>function(e,t,n,r){e.fillStyle=n[0],e.fillRect(0,0,h5,h5);let[i,a,o,s,c]=n;if(t===`cobble`){e.fillStyle=s,e.fillRect(0,0,h5,h5);for(let t=0;t<8;t++)for(let n=0;n<8;n++){e.fillStyle=[i,o,a,i][Math.floor(r()*4)];for(let r of n===7&&t%2?[0,-512]:[0])_5(e,n*64+t%2*32+4+r,t*64+4,56,56,24),e.fill()}}else if(t===`slab`)v5(e,128,[200,140,172],[i,o,i,a],s,14,r),g5(e,[a],5,150,r,.2);else if(t===`sand`){g5(e,[o,a],8,200,r,.35),e.lineWidth=7;for(let t=0;t<16;t++){e.strokeStyle=t%2?o:a,e.globalAlpha=.4,e.beginPath();for(let n=-8;n<=520;n+=8)e.lineTo(n,t*32+16+9*Math.sin(n/h5*Math.PI*4+t*Math.PI/4));e.stroke()}e.globalAlpha=1}else if(t===`snow`)g5(e,[o,a,c],12,190,r,.5);else if(t===`vein`){g5(e,[a,o],8,170,r,.45);for(let[t,n]of[[10,.12],[2.5,.75]]){e.lineWidth=t,e.strokeStyle=`#4ad8e8`,e.globalAlpha=n;for(let t=0;t<3;t++){e.beginPath();for(let n=-8;n<=520;n+=8)e.lineTo(n,90+t*170+34*Math.sin(n/h5*Math.PI*2+t*2)+13*Math.sin(n/h5*Math.PI*6+t));e.stroke()}}e.globalAlpha=1}else if(t===`ring`){e.fillStyle=s,e.fillRect(0,0,h5,h5);for(let[t,n]of[[250,o],[206,a],[168,i],[112,a],[76,c],[32,a]])e.fillStyle=n,e.beginPath(),e.arc(h5/2,h5/2,t,0,7),e.fill();e.strokeStyle=s,e.lineWidth=5;for(let t=0;t<16;t++){let n=t/16*Math.PI*2,r=t%2?112:76;e.beginPath(),e.moveTo(h5/2+Math.cos(n)*r,h5/2+Math.sin(n)*r),e.lineTo(h5/2+Math.cos(n)*250,h5/2+Math.sin(n)*250),e.stroke()}}else if(t===`palace`)for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=(n+t)%2?`#5a2226`:`#7a5a4c`,e.fillRect(n*128,t*128,128,128),e.strokeStyle=`#c89a3c`,e.lineWidth=4,e.strokeRect(n*128+10,t*128+10,108,108),(n+t)%2&&(e.fillStyle=`#c89a3c`,e.save(),e.translate(n*128+64,t*128+64),e.rotate(Math.PI/4),e.fillRect(-13,-13,26,26),e.restore());else if(t===`ember`){v5(e,256,[256],[i,a],`#0a0708`,4,r);for(let[t,n]of[[12,.16],[3,.85]]){e.lineWidth=t,e.strokeStyle=`#ff5a1c`,e.globalAlpha=n;for(let t of[0,256,512])e.beginPath(),e.moveTo(0,t),e.lineTo(h5,t),e.stroke()}e.globalAlpha=1}else if(t===`moss`){g5(e,[o,a],10,190,r,.4);for(let[t,n,r]of[[120,110,62],[330,70,48],[420,250,66],[210,300,54],[80,420,50],[330,430,60]])e.fillStyle=s,e.beginPath(),e.ellipse(t,n+5,r+5,r*.82+5,.3,0,7),e.fill(),e.fillStyle=`#7d8478`,e.beginPath(),e.ellipse(t,n,r,r*.82,.3,0,7),e.fill(),e.fillStyle=`#8f968a`,e.beginPath(),e.ellipse(t-6,n-6,r*.72,r*.56,.3,0,7),e.fill()}else g5(e,[o,a],10,200,r,.4)}(e,n.floor,n.earth,J),1),m=n7(512,512,e=>{e.fillStyle=`#34363c`,e.fillRect(0,0,512,512);for(let t=0;t<4;t++)for(let n=-1;n<4;n++){let r=88+J()*34;e.fillStyle=`rgb(${r},${r+2},${r+9})`;let i=t%2?64:0;e.fillRect(n*128+i+4,t*128+4,120,120),e.fillStyle=`rgba(255,255,255,.09)`,e.fillRect(n*128+i+4,t*128+4,120,5)}},1),h=n7(256,256,e=>{for(let t=0;t<8;t++){let n=70+J()*26;e.fillStyle=`rgb(${n+14},${n-6},${n-24})`,e.fillRect(0,t*32,256,32),e.fillStyle=`rgba(0,0,0,.5)`,e.fillRect(0,t*32,256,3)}},1),g=n7(256,256,e=>{e.fillStyle=`#2b303b`,e.fillRect(0,0,256,256);for(let t=0;t<4;t++)for(let n=0;n<8;n++){let r=e.createLinearGradient(n*32,0,n*32+32,0);r.addColorStop(0,`#1b1f28`),r.addColorStop(.45,J()<.2?`#5f6a7d`:`#515b6c`),r.addColorStop(1,`#191c24`),e.fillStyle=r,e.fillRect(n*32,t*64,32,64),e.fillStyle=`rgba(0,0,0,.55)`,e.fillRect(n*32,t*64+56,32,8),e.fillStyle=`rgba(190,210,240,.22)`,e.fillRect(n*32+6,t*64+50,18,4)}},1),_=m;for(let[t,r,a,o]of[[`earth`,p,5,6],[`stone`,m,4.4,6],[`wood`,h,2,.35]])u(e.floors.filter(e=>e.kind===t&&!f(e)).map(r=>{let i=t===`wood`?o:e.n?.4:o;return r7(q(r.w,i,r.d,r.x,r.y-i/2,r.z),t===`earth`&&e.n?n.floor===`ring`?12:n.floor===`cobble`?5:8:a)}),i({map:r,color:t===`stone`?n.stone:t===`wood`?n.wood:0xffffff}));if(e.n&&e.n!==9){for(let t of e.floors)if(t.kind!==`wood`&&t.kind!==`ice`&&!f(t)){let e=5.6+Math.max(0,t.y);d(q(t.w-.1,e,t.d-.1,t.x,t.y-.4-e/2,t.z),new W(n.earth[3]).getHex(),0)}}if(u(e.floors.filter(e=>e.kind===`ice`).map(e=>q(e.w,.6,e.d,e.x,e.y-.31,e.z)),i({color:9225448,roughness:.08,metalness:.25,emissive:2775686,emissiveIntensity:.35}),!1),e.floors.forEach((e,r)=>{if(!f(e))return;let a=e.kind===`stone`,o=a?.5:.35,s=new G(r7(new _u(e.w-.1,o,e.d-.1).translate(0,-o/2,0),a?4.4:2),i({map:a?_:h,color:a?n.stone:n.wood,emissive:e.blink?n.shine:0,emissiveIntensity:.3,transparent:!!e.blink}));if(s.castShadow=s.receiveShadow=!0,s.position.set(e.x,e.y,e.z),t.add(s),e.move)for(let t of[-1,1]){let r=new G(new _u(e.w,.16,.2).translate(0,.02,t*(e.d/2-.1)),i({color:n.shine,emissive:n.shine,emissiveIntensity:.35}));s.add(r)}this.moving.push({m:s,i:r})}),n.land){let t=i({map:p}),r=[1/0,-1/0,1/0,-1/0];for(let t of e.walls)r[0]=Math.min(r[0],t.x-t.w/2),r[1]=Math.max(r[1],t.x+t.w/2),r[2]=Math.min(r[2],t.z-t.d/2),r[3]=Math.max(r[3],t.z+t.d/2);u([r7(q(300,.4,420,0,-.26,(r[2]+r[3])/2),8)],t,!1);for(let t=0;t<170;t++){let t=(J()-.5)*(r[1]-r[0]+70),i=r[2]-20+J()*(r[3]-r[2]+50);if(!(e.floors.some(e=>Math.abs(t-e.x)<e.w/2+5&&Math.abs(i-e.z)<e.d/2+5)||e.walls.some(e=>Math.abs(t-e.x)<e.w/2+2.5&&Math.abs(i-e.z)<e.d/2+2.5))){if(e.n===8){let e=5+J()*9;d(new rp(e,18,8,0,6.3,0,1.2).scale(1,.2,.7).translate(t,-.35*e*.2,i),new W(n.earth[2]).getHex(),.1)}else e.props.push([e.n===1?`bamboo`:`tree`,t,i,1,J()])}}}for(let t of e.floors)if(t.kind===`wood`&&!f(t)&&!e.ships?.some(e=>Math.abs(t.x-e.x)<e.w/2&&Math.abs(t.z-e.z)<e.d/2))for(let e of[-1,1])for(let n of[-1,1])d(E5(.14,7,t.x+e*(t.w/2-.3),t.y-3.7,t.z+n*(t.d/2-.3)),4928807);for(let t of e.floors)if(t.kind===`roof`){let e=t.slope*t.w/2;o.push(i7(t.w,t.d,e,1,0).translate(t.x,t.y-e,t.z));{let r=Math.max(5.8,t.y+5);d(q(t.w-1.3,r,t.d-1.3,t.x,t.y-e-.2-r/2,t.z),n.wall,0)}d(q(.34,.16,t.d+.3,t.x,t.y+.02,t.z),2764602,0);for(let n of[-1,1]){d(q(.42,.5,.2,t.x,t.y+.16,t.z+n*(t.d/2+.05)),3817808,0);let r=t.z+n*(t.d/2-.62);for(let n of[.3,1.9])d(q(t.w-1.1,.16,.14,t.x,t.y-e-n,r),3351323,0);for(let i=0;i<=6;i++){let a=t.x-(t.w-1.3)/2+i*(t.w-1.3)/6;if(d(q(.16,5.6,.16,a,t.y-e-3.1,r),3351323,0),i===1||i===2||i===4||i===5){let o=a+(t.w-1.3)/12*(i>3?-1:1);s.push(q(1.05,1.2,.05,o,t.y-e-1.1,r+n*.02));for(let i of[-.26,0,.26])d(q(.035,1.2,.04,o+i,t.y-e-1.1,r+n*.05),2759701,0);for(let i of[-.3,.3])d(q(1.05,.035,.04,o,t.y-e-1.1+i,r+n*.05),2759701,0)}}d(a7(t.w-1,e*(t.w-1)/t.w,1).translate(t.x,t.y-e-.25,t.z+n*(t.d/2-.62)),5720124,0)}for(let n of[-1,1]){d(q(.12,.12,t.d,t.x+n*t.w/2,t.y-e-.04,t.z),2040877,0);for(let r=0;r<t.d/2.2;r++){let i=t.z-t.d/2+1.4+r*2.2;r%2&&s.push(q(.05,1,1.1,t.x+n*(t.w/2-.64),t.y-e-1.5,i)),d(q(.1,5,.12,t.x+n*(t.w/2-.62),t.y-e-2.8,i+1.1),3482908)}}}let v=(e,t)=>{let n=e.w>e.d,r=n?e.w:e.d,i=n?e.d:e.w,a=e.y1-.4,c=t=>(n?t.rotateY(Math.PI/2):t).translate(e.x,0,e.z),u=t%3==1;d(c(q(i-.5,a,r-.5,0,a/2,0)),u?4011313:0x9a8c78,0),d(c(q(i-.2,.45,r-.2,0,.22,0)),6118754,.1);for(let e of[-1,1]){for(let n=0;n<=Math.round(r/1.6);n++){let o=-r/2+.3+n*(r-.6)/Math.round(r/1.6);if(d(c(q(.16,a,.16,e*(i/2-.22),a/2,o)),3351323),n<Math.round(r/1.6)&&(n+t)%2==0){let t=o+(r-.6)/Math.round(r/1.6)/2;s.push(c(q(.05,1.15,1.05,e*(i/2-.23),1.55,t)));for(let n of[-.35,0,.35])d(c(q(.04,1.15,.03,e*(i/2-.19),1.55,t+n)),2759701);d(c(q(.04,.03,1.05,e*(i/2-.19),1.55,t)),2759701)}}d(c(q(.14,.16,r-.3,e*(i/2-.21),2.3,0)),3351323)}let f=1.75,p=i7(i+1.5,r+1.4,f,1.35,.45);n&&p.rotateY(Math.PI/2),o.push(p.translate(e.x,a-.1,e.z)),d(c(q(.36,.3,r+1.5,0,a+f-.06,0)),2764860,0);for(let e of[-1,1])d(c(a7(i-.5,f*.92,1.35).translate(0,a-.1,e*(r/2-.3))),u?3419176:8023389,0),d(c(q(.5,.62,.24,0,a+f+.08,e*(r/2+.72))),3817808,0);if(u||t%4==0)for(let t=0;t<4;t++){let o=-r/2+(t+.5)*r/4,s=(J()-.5)*i*.5;l.push(n?[e.x+o,a+f*.55,e.z+s,1.6+J()*1.7]:[e.x+s,a+f*.55,e.z+o,1.6+J()*1.7])}u&&this.spots.push(new V(e.x-Math.sign(e.x)*(n?0:i/2+.6),2.6,e.z-(n?i/2+.6:0)))},y=(e,t,n,r,i,a=1)=>{let o=new Tf(r,1),s=o.getAttribute(`position`);for(let t=0;t<s.count;t++){let r=s.getX(t),i=s.getY(t),o=s.getZ(t),c=.86+.22*Math.abs(Math.sin(r*1.7+i*2.1+e)*Math.cos(o*1.9+n));s.setXYZ(t,r*c,i*c*a,o*c)}o.computeVertexNormals(),d(o.translate(e,t,n),i,.16)},b=[],x=new W(e.n===2?5659744:n.earth[2]).getHex(),S=t=>{let n=99;for(let r of e.floors)Math.abs(r.x-t.x)<(r.w+t.w)/2+1&&Math.abs(r.z-t.z)<(r.d+t.d)/2+1&&(n=Math.min(n,r.y));return n>50?0:n};if(e.walls.forEach((t,r)=>{let a=t.x-t.w/2,s=t.z-t.d/2,c=t.y1;if(t.kind===`house`)v(t,r);else if(t.kind===`grove`){for(let e=.5;e<t.w;e+=1.25)for(let n=.5;n<t.d;n+=1.25)b.push([a+e+(J()-.5)*.7,s+n+(J()-.5)*.7,J()]);d(q(t.w-.3,.35,t.d-.3,t.x,.1,t.z),2900002,.1)}else if(t.kind===`crag`){let e=S(t)-(n.land?0:3);d(q(t.w-.4,c-e-.5,t.d-.4,t.x,(c-.5+e)/2,t.z),x,0);for(let n=2;n<t.w;n+=4)for(let r=2;r<t.d;r+=4)y(a+n+(J()-.5),c-1.1+J()*.8,s+r+(J()-.5),2.2+J()*.5,x,.75),c-e>4&&y(a+n,(c+e)/2-.4,s+r,2.35,x,1.1)}else if(t.kind===`cliff`){let e=S(t);d(q(t.w,c-e+2,t.d,t.x,(c+e)/2-1.02,t.z),x,0);for(let n=1.2;n<t.w;n+=2.4)y(a+n,e+(c-e)*(.25+J()*.4),s+.6,1+J()*.5,x,1.2)}else if(t.kind===`keep`){d(q(t.w,c,t.d,t.x,c/2,t.z),n.wall,0),d(q(t.w+.3,.5,t.d+.3,t.x,.25,t.z),8017460,0),d(q(t.w+.24,.3,t.d+.24,t.x,c-.7,t.z),0xc8925a,0);for(let e=.5;e<t.w;e+=1.75)for(let r of[.3,t.d-.3])d(q(.95,.75,.6,a+e,c+.35,s+r),n.wall,0);for(let e=1.6;e<t.d-1;e+=1.75)for(let r of[.3,t.w-.3])d(q(.6,.75,.95,a+r,c+.35,s+e),n.wall,0)}else if(t.kind===`hall`){let n=e.n===11,r=e.n===10,l=n?920076:r?0xb8842c:3811876,f=t.d>t.w,p=f?t.w:t.d,m=f?t.d:t.w,h=S(t),g=c-h;d(q(t.w-.3,g,t.d-.3,t.x,h+g/2,t.z),n?2892326:r?9053216:0xd6dce6,0),d(q(t.w,.6,t.d,t.x,h+.3,t.z),n?1511700:6119528,0);for(let e=.2;e<=t.w;e+=(t.w-.4)/Math.max(1,Math.round(t.w/4)))for(let n of[.12,t.d-.12])d(q(.26,g,.26,a+e,h+g/2,s+n),l,0);for(let e=.2;e<=t.d;e+=(t.d-.4)/Math.max(1,Math.round(t.d/4)))for(let n of[.12,t.w-.12])d(q(.26,g,.26,a+n,h+g/2,s+e),l,0);if(n){u([q(t.w+.06,.14,t.d+.06,t.x,h+1.1,t.z)],i({color:2755076,emissive:0xff4a12,emissiveIntensity:.9}),!1),d(q(t.w+.3,.4,t.d+.3,t.x,c,t.z),1511700,0);for(let e=2;e<t.w;e+=4)for(let n of[0,t.d])d(new bu(.22,1.1,5).translate(a+e,c+.7,s+n),4864564,0)}else{let e=i7(p+.9,m+.9,.95,1.2,.18);f||e.rotateY(Math.PI/2),o.push(e.translate(t.x,c-.1,t.z))}}else if(t.kind===`crate`){d(q(t.w*.55,1,t.d,t.x-t.w*.22,.5,t.z),7031857),d(q(t.w*.42,.72,t.d*.8,t.x+t.w*.28,.36,t.z,.12),8149562);for(let e of[.1,.9])d(q(t.w*.57,.08,t.d*1.03,t.x-t.w*.22,e,t.z),4074012)}else if(t.kind===`fence`&&t.y0!==void 0){let n=t.w>t.d,r=Math.max(t.w,t.d),i=e.n===9?9081024:e.n===10?0xa82a20:e.n===11?3811886:7031857,a=e.n===10?0xd8a22c:i;for(let e=0,i=Math.max(2,Math.round(r/2));e<=i;e++){let o=-r/2+e*r/i;d(q(.2,1.15,.2,n?t.x+o:t.x,t.y0+.57,n?t.z:t.z+o),a,0)}for(let e of[.45,.95])d(n?q(r,.1,.12,t.x,t.y0+e,t.z):q(.12,.1,r,t.x,t.y0+e,t.z),i,0)}else if(t.kind===`fence`){let e=t.w>t.d,n=e?t.w:t.d,r=Math.round(n/.42);for(let i=0;i<=r;i++){let a=-n/2+i*n/r;d(e?E5(.075,t.y1+J()*.25,t.x+a,t.y1/2,t.z,7):E5(.075,t.y1+J()*.25,t.x,t.y1/2,t.z+a,7),5982771)}for(let r of[.5,t.y1-.4])d(e?q(n,.1,.1,t.x,r,t.z+.1):q(.1,.1,n,t.x+.1,r,t.z),3877406)}else if(t.kind===`block`){let e=Math.max(t.w,t.d),r=t.w>t.d,i=n.wall;d(q(r?e:1.1,t.y1,r?1.1:e,t.x,t.y1/2,t.z),i,.06),d(q(r?e+.1:1.35,.3,r?1.35:e+.1,t.x,.15,t.z),8017460,0);for(let n=0;n<e/1.5;n++){let a=-e/2+.6+n*1.5;d(q(r?.85:1.15,.6,r?1.15:.85,r?t.x+a:t.x,t.y1+.28,r?t.z:t.z+a),i,.12)}}else if(t.kind===`rock`)for(let r=0,i=Math.max(9,Math.round(Math.max(t.w,t.d)/2.2));r<(e.n?i:9);r++){let a=(r/((e.n?i:9)-1)-.5)*Math.max(t.w,t.d),o=new Tf(1.7+J()*1.3,e.n?3:7),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),i=s.getZ(e),a=.84+.2*Math.abs(Math.sin(t*1.9+n*1.3+r*2))+.1*Math.abs(Math.sin(i*3.7-n*2.9+r))+.05*Math.abs(Math.sin(t*8.1+i*7.3));s.setXYZ(e,t*a,n*a*.92,i*a)}o.computeVertexNormals(),d(o.translate(t.w>t.d?t.x+a:e.n?t.x+Math.sign(t.x)*.9:t.x-2.6,.6+J(),t.w>t.d?t.z-+!e.n:t.z+a),e.n?new W(n.earth[2]).getHex():4869205)}}),b.length){let e=new dl(c3([e7(E5(.12,5,0,2.5,0,6,.08),0xffffff,0),...[2,2.5,3,3.4,3.8,4.2,4.6,5].map((e,t)=>e7(new bu(.13,1.15,4).scale(1,1,.3).rotateZ(-2.35).translate(.42,-.35,0).rotateY(t*2.4).translate(0,e,0),0xa8d890,0))].map(e=>e.index?e.toNonIndexed():e)),i({vertexColors:!0}),b.length),n=new U,r=new mn,a=new W;b.forEach(([t,i,o],s)=>{r.setFromEuler(new vr((o-.5)*.07,o*60,(o*7%1-.5)*.07)),n.compose(new V(t,0,i),r,new V(1,.72+o*.3,1)),e.setMatrixAt(s,n),e.setColorAt(s,a.setHSL(.25+o*.05,.36,.24+o*5%1*.12))}),e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,t.add(e)}for(let t of e.ships??[]){let e=t.d>=t.w,n=Math.max(t.w,t.d),r=Math.min(t.w,t.d),i=new _u(r+.5,3.2,n+.6,1,4,10),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){a.getZ(e)/n*2;let t=(a.getY(e)+1.6)/3.2;a.setX(e,a.getX(e)*(.66+.34*t)),a.setZ(e,a.getZ(e)*(.86+.14*t))}i.computeVertexNormals();let o=n=>(e?n:n.rotateY(Math.PI/2)).translate(t.x,0,t.z);d(o(i.translate(0,-1.98,0)),5913126,0);for(let e of[-.5,-1.2])d(o(q(r+.7,.16,n+.8,0,e,0)),0xb8842c,0)}let C=(e,t,n,r,i)=>{let a=n=>n.rotateY(i).translate(e,0,t);for(let e of[-1,1])d(a(E5(.24,r,e*n/2,r/2,0,14,.19)),0x9c2a1c,.05),d(a(E5(.33,.4,e*n/2,.2,0,14)),1907228,0);d(a(q(n+1.1,.26,.24,0,r-.95,0)),9250328,0);let o=new _u(n+2.4,.34,.5,20,1,1),s=o.getAttribute(`position`);for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)+.42*Math.abs(s.getX(e)/(n/2+1.2))**2.6);o.computeVertexNormals(),d(a(o.clone().translate(0,r,0)),0x9c2a1c,0),d(a(o.scale(1.03,.5,1.2).translate(0,r+.24,0)),1512730,0),d(a(q(.7,.62,.14,0,r-.48,0)),1775385,0)},w=[],T=n.weather===`snow`;for(let[t,n,r,i=0,o=0,s=0]of e.props){let u=[a.length,w.length,c.length,l.length,this.spots.length];switch(t){case`torii`:C(n,r,i,o,s);break;case`lamp`:d(q(.12,2.9,.12,n,1.45,r),3351323),d(q(.7,.08,.08,n-i*.3,2.8,r),3351323),w.push(new rp(.21,14,10).scale(1,1.3,1).translate(n-i*.55,2.42,r));break;case`brazier`:d(E5(.12,1.2,n,.6,r),2500138),d(E5(.32,.4,n,1.35,r,14,.55),3421242),l.push([n,1.35,r,1.5],[n+.1,1.35,r+.1,1.1]),this.spots.push(new V(n,2.4,r));break;case`drum`:{let e=e=>i?e:e.rotateZ(Math.PI/2),t=e=>i?e.rotateX(Math.PI/2):e;d(t(e(new yu(1,1,1.1,24))).translate(n,1.5,r),8135706,0);for(let a of[-.58,.58])d(t(e(new yu(.93,.93,.04,24))).translate(n+(i?0:a),1.5,r+(i?a:0)),0xd9c9a8,0);d(q(i?1.6:.9,.7,i?.9:1.6,n,.35,r),3022873);break}case`bamboo`:{let t=5+J()*3.5,i=(J()-.5)*.18,a=e.n?.085:.05;d(E5(a,t,0,t/2,0,6,a*.6).rotateZ(i).translate(n,0,r),e.n?7313994:4942652,.4);for(let o=0;o<7;o++){let s=t*(.45+.55*o/7);d(new bu(.09+a,.9+a*4,3).rotateZ(1.9+J()*.7).rotateY(J()*6.3).translate(n-i*s,s,r),e.n?5933636:4155962,.5)}break}case`tree`:{let e=4.4+J();d(E5(.22,e,n,e/2,r,7,.1),2366747);for(let t=0;t<7;t++)d(E5(.07,2,0,1,0,5,.015).rotateZ(.6+J()*.6).rotateY(J()*6.28).translate(n,e*(.45+t*.08),r),2366747);break}case`fire`:l.push([n,i,r,o]),this.spots.push(new V(n,i+1,r));break;case`pine`:{let e=5+o*3;d(E5(.2,e*.4,n,e*.2,r,7),3811872);for(let t=0;t<4;t++){let i=new bu(1.7-t*.36,e*.36,9,1).rotateY(t);d(i.clone().translate(n,e*(.36+t*.19),r),2901558,.25),T&&d(i.scale(.86,.62,.86).translate(n,e*(.42+t*.19),r),0xe8eef8,.05)}break}case`rock`:{let e=new Tf(.9+o*.7,3),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let r=.84+.22*Math.abs(Math.sin(t.getX(e)*2.9+t.getY(e)*2.1+n));t.setXYZ(e,t.getX(e)*r,t.getY(e)*r*.8,t.getZ(e)*r)}e.computeVertexNormals(),d(e.translate(n,.3,r),5922396);break}case`stall`:{let e=[0xa8321f,3103370,0xb8862c,5910394,3111514][Math.floor(o*5)];for(let e of[-1.4,1.4])for(let t of[-.8,.8])d(q(.1,2.5,.1,n+t,1.25,r+e),3811358);d(q(1.5,.9,2.8,n,.45,r),6965810),d(q(1.7,.08,3,n,.94,r),9069636);for(let t=0;t<6;t++)d(q(2.3,.07,.56,0,0,0).rotateZ(i*.28).translate(n-i*.2,2.6,r-1.4+t*.56),t%2?0xe8dcc8:e,.05);for(let e=0;e<7;e++)d(e%2?new rp(.14,8,6).translate(n-i*.4+J()*.3,1.08,r-1.2+e*.4):q(.24,.24,.24,n-i*.3,1.1,r-1.2+e*.4,e),[0xd8722a,0xc8b060,9058906,4885082][e%4]);for(let e of[-.9,0,.9])w.push(new rp(.17,12,8).scale(1,1.25,1).translate(n-i*1.15,2.05,r+e));this.spots.push(new V(n-i*1.4,1.9,r));break}case`mast`:d(E5(.24,14,n,4,r,10,.12),4863012);for(let e of[4.2,8.2])d(E5(.09,6,0,0,0,7).rotateX(Math.PI/2).translate(n,e+1.8,r),3811356);for(let e of[4.2,8.2]){let t=new ep(5.4,3.3,10,6).rotateY(Math.PI/2),a=t.getAttribute(`position`);for(let e=0;e<a.count;e++)a.setX(e,i*-.7*Math.cos(a.getZ(e)/2.7*1.5)*Math.cos(a.getY(e)/1.7*1.2));t.computeVertexNormals(),d(t.clone().translate(n,e,r),0xb8a888,.05),d(t.scale(-1,1,1).translate(n+i*-.001,e,r),0xb8a888,.05)}d(q(1.1,.05,1.1,n,.02,r),3811356);break;case`crate`:d(q(1,1,1,n+.3,.5,r,o),7031857),d(q(.7,.7,.7,n+.2,1.35,r+.1,o*3),8149562),d(E5(.38,.95,n+.1,.48,r+1.05,12,.38),5914410);for(let e of[.2,.75])d(E5(.4,.06,n+.1,e,r+1.05,12),2500138,0);break;case`crystal`:for(let e=0;e<4;e++){let e=.7+J()*1.7;c.push(new yu(.02,.17+e*.07,e,6).translate(0,e/2,0).rotateZ((J()-.5)*.9).rotateY(J()*6.3).translate(n-i*(.6+J()),0,r+J()-.5))}this.spots.push(new V(n-i*1.2,1.4,r));break;case`stal`:for(let e=0;e<3;e++){let e=3+J()*5,t=n+i*(J()*3-1),a=r+J()*3;d(new bu(.5+J()*.7,e,8).rotateX(Math.PI).translate(t,10.5-e/2,a),3816777),d(new bu(.5,e*.4,8).translate(t+i,e*.2,a),4409172)}break;case`tent`:{let e=o<.5?0xa8482c:0xc8a070;d(new bu(2,2.6,6,1).translate(n+i*1.2,1.3,r),e,.1),d(E5(.05,3.3,n+i*1.2,1.65,r,6),3811356),d(q(.05,1.5,.8,n-i*.35,.75,r),2759186,0);break}case`pillar`:{let t=e.n===11,a=e.n===10?0x9c2a1c:t?3812400:9081016;d(E5(.42,5.4,n-i*.6,2.7,r,16,.36),a,.05),d(q(1.2,.4,1.2,n-i*.6,.2,r),t?2760740:5922424,0),d(q(1.15,.35,1.15,n-i*.6,5.5,r),e.n===10?0xd8a22c:t?6953490:6975648,0);break}case`banner`:{d(E5(.06,4.6,n,2.3,r,7),2759700),d(q(1.1,.07,.07,n-i*.5,4.5,r),2759700);let t=new ep(.95,3,4,10),a=t.getAttribute(`position`);for(let e=0;e<a.count;e++)a.setZ(e,Math.sin(a.getY(e)*2.3+n)*.09);t.computeVertexNormals();let o=e.n===8?0xc8481c:0xa01818;d(t.clone().translate(n-i*.55,2.95,r),o,0),d(t.clone().rotateY(Math.PI).translate(n-i*.55,2.95,r),o,0);for(let e of[1,-1])d(new vu(.3,20).rotateY(e>0?0:Math.PI).translate(n-i*.55,3.4,r+e*.12),0xe8b040,0);break}case`throne`:d(q(7,.5,3.4,n,.25,r),2760740,0),d(q(4.6,.5,2.6,n,.75,r+.2),3417641,0),d(q(1.9,.6,1.2,n,1.3,r+.3),5903376,0),d(q(2.1,3.6,.35,n,2.8,r+.9),2365981,0);for(let e of[-1,1])d(new bu(.2,1.7,6).rotateZ(-e*.4).translate(n+e*1.15,5,r+.9),0xb8842c,0),d(q(.25,.7,1.1,n+e*.95,1.8,r+.3),0xb8842c,0);l.push([n,4.4,r+.9,2.2],[n-3,.5,r,1.4],[n+3,.5,r,1.4]),this.spots.push(new V(n,3.4,r-1))}let f=e.n?e.floors.find(e=>Math.abs(n-e.x)<e.w/2&&Math.abs(r-e.z)<e.d/2):void 0,p=f?f.y:0;p&&([a,w,c].forEach((e,t)=>e.slice(u[t]).forEach(e=>e.translate(0,p,0))),l.slice(u[3]).forEach(e=>{e[1]+=p}),this.spots.slice(u[4]).forEach(e=>{e.y+=p}))}if(u(w,i({color:e.n?n.shine:0xff7a3a,emissive:e.n?n.shine:0xff5a20,emissiveIntensity:e.n?.8:1.1}),!1),u(c,i({color:new W(n.shine).multiplyScalar(.35).getHex(),emissive:n.shine,emissiveIntensity:.5,roughness:.25}),!1),e.n===9){for(let t of e.floors)if(!f(t)){let e=4+Math.max(0,t.y)*.8,n=new yu(.7,.3,e,4,3).rotateY(Math.PI/4).scale(t.w,1,t.d).translate(t.x,t.y-.4-e/2,t.z).toNonIndexed();n.computeVertexNormals(),d(n,3817080,.05)}}if(e.n===7){let e=new ep(150,200,40,60).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)t.setY(e,1.1*Math.sin(t.getX(e)*.5)*Math.cos(t.getZ(e)*.37));e.computeVertexNormals(),d(e.translate(0,13,50),2764088,0)}for(let n of e.swords){let e=n.y??0;d(E5(.95,.24,n.x,e+.12,n.z,20,.85),7172216,.05),d(E5(.5,.42,n.x,e+.4,n.z,9,.36),5922150,.05);let r=b2.find(e=>e.id===n.id).blade,i=new di,a=(e,t,n=0)=>i.add(new G(e,new hp({color:t,emissive:n?r.shine:0,emissiveIntensity:n,metalness:.5,roughness:.3})));for(let e of r.two?[-.16,.16]:[0]){let t=e*1.6;a(q(r.w*1.2,r.len,.012,0,r.len/2,0).rotateZ(t).translate(e,.45,0),r.steel,.5+r.glow*.4),a(E5(.05,.015,0,r.len,0,14).rotateZ(t).translate(e,.45,0),r.guard),a(E5(.016,.26,0,r.len+.14,0,8).rotateZ(t).translate(e,.45,0),r.grip)}let o=new G(new yu(.75,.55,5,24,1,!0).translate(0,2.6,0),new Cs({color:r.shine,transparent:!0,opacity:.13,side:2,depthWrite:!1,blending:2,fog:!1}));i.add(o),i.position.set(n.x,0,n.z),t.add(i),this.stands.push({g:i,id:n.id,y:n.y??0})}for(let t of e.shrines)for(let n of[-1.5,1.5]){let r=a.length,i=!e.n&&t.z>125,o=i?t.x:t.x+n,s=i?t.z+n*1.6:t.z;d(q(.62,.22,.62,o,.11,s),7172216,0),d(E5(.14,.75,o,.55,s,8),8027526,0),d(q(.56,.12,.56,o,.98,s),7172216,0);for(let e of[-.19,.19])for(let t of[-.19,.19])d(q(.08,.34,.08,o+e,1.2,s+t),8027526,0);d(new bu(.52,.32,4).rotateY(Math.PI/4).translate(o,1.52,s),6119528,0),t.y&&a.slice(r).forEach(e=>e.translate(0,t.y,0))}this.marks=new s7(e.shrines.flatMap(t=>[-1.5,1.5].map(n=>!e.n&&t.z>125?[t.x,1.03,t.z+n*1.6,.42]:[t.x+n,1.03+(t.y??0),t.z,.42]))),this.jets=e.fires.map(e=>new s7(Array.from({length:12},(t,r)=>e.w>e.d?[e.x-e.w/2+(r+.5)*e.w/12,e.y??0,e.z+(J()-.5)*.5,1.55,n.jet]:[e.x+(J()-.5)*.5,e.y??0,e.z-e.d/2+(r+.5)*e.d/12,1.55,n.jet])));for(let t of e.fires)d(q(Math.max(.7,t.w>t.d?t.w:0),.05,t.w>t.d?.7:t.d,t.x,.02,t.z),1511695,0),this.spots.push(new V(t.x,1.4,t.z));if(n.flames)for(let t=0;t<44;t++)l.push(e.n?[(J()-.5)*60,-5.4,J()*260,2+J()*3]:[(J()-.5)*38,-5.4,53+J()*62,2+J()*3]);l.length||l.push([0,-40,0,.1]),u(a,i({vertexColors:!0})),u(o,i({map:g,color:n.tile,...T?{emissive:0x9fb0c8,emissiveIntensity:.32}:{},roughness:.55,metalness:.12,side:2})),u(s,i({color:0xffc27a,emissive:0xff8a35,emissiveIntensity:.85}),!1),this.flames=new s7(l),t.add(this.flames.mesh,this.marks.mesh,...this.jets.map(e=>e.mesh)),this.pit=new pp({uniforms:{t:{value:0},dark:{value:new W(n.pit[0])},hot:{value:new W(n.pit[1])},much:{value:n.pit[2]},haze:{value:new W(n.sky[0]).lerp(new W(n.fog[0]),.5).multiplyScalar(e.n?.9:1)},water:{value:+(n.weather===`rain`||n.weather===`mist`)}},vertexShader:`varying vec2 p; varying float far; void main(){ p = (modelMatrix * vec4(position, 1.0)).xz; vec4 q = viewMatrix * modelMatrix * vec4(position, 1.0); far = -q.z; gl_Position = projectionMatrix * q; }`,fragmentShader:`varying vec2 p; varying float far; uniform float t, much, water; uniform vec3 dark, hot, haze; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); } void main(){ float a = n(p * vec2(0.5, 0.5 - water * 0.3) + t * vec2(0.05, 0.05 + water * 0.5)) * 0.6 + n(p * vec2(1.7, 1.7 - water * 1.1) - t * vec2(0.12, 0.12 - water * 0.7)) * 0.4; float e = pow(smoothstep(0.52 - 0.25 * smoothstep(0.6, 1.0, much) * step(0.65, much) * step(much, 0.99), 0.86, a), 1.5) * much; vec3 c = mix(dark, hot * 1.15, e * (0.6 + 0.25 * sin(t * 2.0 + p.x * 0.7))); c = mix(c, haze, smoothstep(14.0, 70.0, far)); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
 }`});let E=new G(new ep(260,620).rotateX(-Math.PI/2),this.pit);E.position.set(-20,e.drop&&e.drop>-4?e.drop+.5:-5.5,e.n?100:80),t.add(E);let D=(n,r,i,a,o,s)=>{let c=new G(new ep(i,4.2,1,1).translate(0,2.1,0),new pp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},on:{value:+!s},c:{value:new W(s?0xff3a1a:0x9a5cff)},len:{value:i}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 u; uniform float t, on, len; uniform vec3 c; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); } void main(){ float a = n(vec2(u.x * len * 1.3, u.y * 3.0 - t * 1.5)) * 0.6 + n(vec2(u.x * len * 3.1, u.y * 7.0 - t * 2.6)) * 0.4; float k = smoothstep(0.25, 0.9, a + (1.0 - u.y) * 0.55 - (1.0 - on) * 1.2) * smoothstep(1.0, 0.55, u.y); gl_FragColor = vec4(mix(c, vec3(1.0), k * 0.35) * (0.3 + k), k * 0.55); }`}));c.position.set(n,e.fights[o]?.at.y??0,r),a||(c.rotation.y=Math.PI/2),t.add(c),this.veils.push({m:c,fight:o,door:s})};if(e.walls.forEach(t=>{t.kind===`gate`&&e.n&&t.need===void 0&&D(t.x,t.z,t.w,!0,t.fight,!1)}),e.fights.forEach((e,t)=>{e.door&&D(e.door.x,e.door.z,Math.max(e.door.w,e.door.d),e.door.w>e.door.d,t,!0)}),!e.n){let n=e.walls.find(e=>e.kind===`gate`),r=i({vertexColors:!0});for(let e of[-1,1]){let t=[],i=n.d/2-.4;for(let n=0;n<9;n++)t.push(e7(q(.22,4.2,i/9-.03,0,2.1,-e*(n+.5)*i/9),5913126));for(let n of[.6,2.1,3.6])t.push(e7(q(.3,.24,i,0,n,-e*i/2),2827554,0));for(let n=0;n<9;n++)for(let r of[.6,2.1,3.6])t.push(e7(new rp(.07,6,5).translate(.17,r,-e*(n+.5)*i/9),0xb98a3a,0));let a=new G(c3(t),r);a.castShadow=a.receiveShadow=!0;let o=new di;o.position.set(n.x,0,n.z+e*(n.d/2-.35)),o.add(a),this.doors.push(o),this.gate.add(o)}let a=new G(c3([q(.7,5.4,.7,n.x,2.7,n.z-n.d/2),q(.7,5.4,.7,n.x,2.7,n.z+n.d/2),q(.9,.6,n.d+1.4,n.x,5.2,n.z)].map(e=>e7(e,3811872,0))),r);a.castShadow=!0;let o=new G(i7(3,n.d+3,.9,1.3,.4).translate(n.x,5.5,n.z),i({map:g,side:2,roughness:.6}));o.castShadow=!0,this.gate.add(a,o),t.add(this.gate)}this.puzzle=new T5(e),t.add(this.puzzle.group);for(let r=0;r<3;r++){let r=new gh(0xff8a3a,0,15,1.7);r.color.set(e.n?n.shine:0xff8a3a),this.lamps.push(r),t.add(r)}for(;this.spots.length<3;)this.spots.push(new V(0,2.5,20+this.spots.length*40));t.traverse(e=>{e!==this.group&&!e.isLight&&!this.far.children.includes(e)&&(e.matrixAutoUpdate=!0)})}get n(){return this.map.n}get theme(){return this.map.theme}get weather(){return this.map.theme.weather}dispose(){this.group.traverse(e=>{e.geometry?.dispose();for(let t of e.material?[e.material].flat():[])t.map?.dispose(),t.dispose()}),this.moonLight.shadow.map?.dispose(),this.group.removeFromParent()}blocked(e,t,n){for(let r of this.map.walls)if(this.map.n&&r.need!==void 0){if(t>(r.y0??0)+4.4&&t<(r.y0??0)+6&&Math.abs(e-r.x)<r.w/2+1.1&&Math.abs(n-r.z)<r.d/2+1.1)return!0}else if(this.map.n&&[`house`,`crag`,`cliff`,`keep`,`hall`].includes(r.kind)){if(Math.abs(e-r.x)<r.w/2+.2&&Math.abs(n-r.z)<r.d/2+.2&&t<r.y1+(r.kind===`house`?1.3:.4))return!0}else if((r.kind===`house`||r.kind===`block`||r.kind===`rock`)&&Math.abs(e-r.x)<r.w/2+.75&&Math.abs(n-r.z)<r.d/2+.75&&t<r.y1+1.5)return!0;for(let r of this.map.floors)if(Math.abs(e-r.x)<r.w/2+.2&&Math.abs(n-r.z)<r.d/2+.2&&t<r.y+.35-(r.slope??0)*Math.abs(e-r.x)&&(r.kind!==`wood`||t>r.y-.6))return!0;return!1}update(e,t,n,r,i){this.t+=e;let a=this.t;for(let e of[this.flames,this.marks,...this.jets])e.mat.uniforms.t.value=a;this.pit.uniforms.t.value=a,this.skyMat.uniforms.t.value=a;let o=this.skyMat.uniforms.red;o.value+=(this.red-o.value)*Math.min(1,e*1.2),this.sky.position.copy(n),this.far.position.set(n.x,0,n.z),this.moonYaw+=Math.atan2(Math.sin(r-this.moonYaw),Math.cos(r-this.moonYaw))*Math.min(1,e*.9);let s=this.moonYaw-.24;this.skyMat.uniforms.moon.value.set(Math.sin(s),.27,Math.cos(s)).normalize();let c=this.moonYaw-.75;this.moonLight.target.position.copy(t),this.moonLight.position.set(t.x+Math.sin(c)*13,t.y+20,t.z+Math.cos(c)*13),this.fill.target.position.copy(t),this.fill.position.set(t.x-Math.sin(c+.5)*10,t.y+7,t.z-Math.cos(c+.5)*10);let l=this.spots.map(e=>[e.distanceToSquared(t),e]).sort((e,t)=>e[0]-t[0]);if(this.lamps.forEach((e,t)=>{let n=l[t][1];e.position.copy(n),e.intensity=26*(.8+.12*Math.sin(a*11+t*2)+.1*Math.sin(a*17.3+t))*Math.max(0,1-l[t][0]/420)}),this.puzzle.update(i,e),i){for(let{m:t,i:n}of this.moving){let r=i.floors[n],o=!r.need||i.has_(r.need),s=i.stays(r);if(t.position.set(r.x,r.y+(r.blink&&s>0&&s<.7?Math.sin(a*50)*.03:0),r.z),r.need){let n=t.userData.k=(t.userData.k??0)+(+!!o-(t.userData.k??0))*Math.min(1,e*3);t.visible=n>.02,t.position.y=r.y-2.4*(1-n)}if(r.blink){let n=t.material;n.opacity+=((s>0?1:.13)-n.opacity)*Math.min(1,e*14),n.emissiveIntensity=s>0&&s<.7?1:.3}}for(let t of this.veils){let n=t.m.material.uniforms,r=t.door?+(i.now===t.fight):+!i.done[t.fight];n.t.value=a,n.on.value+=(r-n.on.value)*Math.min(1,e*3),t.m.visible=n.on.value>.02}for(let e of this.stands)e.g.visible=!i.swords.includes(e.id),e.g.rotation.y=a*.8,e.g.position.y=e.y+.06+Math.sin(a*1.8)*.05;this.map.fires.forEach((t,n)=>{let r=this.jets[n].mat.uniforms.on;r.value+=(+!!i.fireOn(n)-r.value)*Math.min(1,e*12),this.jets[n].mesh.visible=r.value>.02}),this.map.shrines.forEach((e,t)=>{for(let e of[0,1])this.marks.k.setX(t*2+e,+(t<=i.shrine))}),this.marks.k.needsUpdate=!0,this.open+=(+!!i.done[3]-this.open)*Math.min(1,e*1.6),!i.done[3]&&this.open<.5&&(this.open=0);for(let e of this.doors)e.position.y=-4.5*this.open,e.visible=this.open<.98;for(;this.orbs.length<i.orbs.length;){let e=new G(new rp(.17,18,14),new Cs({color:9306032})),t=new G(new rp(.3,14,10),new Cs({color:3137658,transparent:!0,opacity:.28,depthWrite:!1}));e.add(t),this.orbs.push(e),this.group.add(e)}this.orbs.forEach((e,t)=>{let n=i.orbs[t];e.visible=!!n&&!n.taken,n&&e.position.set(n.x,n.y+.95+Math.sin(a*2.4+t)*.1,n.z)})}}},d7=V,f7=mn,p7=db.length,m7=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),h7=new f7,g7=new f7,_7=new f7,v7=new d7,y7=new d7,b7=new d7,x7=new d7(0,1,0),S7=new f7,C7={cut:.07,aircut:.07,hurt:.06,block:.09,parry:.05,dash:.07,air:.09,down:.16,dead:.14,take:.12,power:.1,win:.5,stun:.12,evolve:.16,cast:.1},w7=class{body;cloth;hero;pose=Tb();last=Tb();frame=new m8;shown=Tb();base=Tb();a=Tb();b=Tb();dp=new d7;dq=Array.from({length:p7},()=>new f7);left=0;total=1;key=``;stride=0;speed=0;back=!1;turn=0;dir=1;clock=Math.random()*3;fresh=!0;legs=0;run=0;dt=0;footDown=!1;onStep=()=>{};trails;glint;bar;fill;hands;weight=0;open=0;constructor(e,t,n){this.body=e,this.hero=t,this.hands=t?.hands??`one`,this.cloth=new f5(e),this.trails=e.arms.filter(e=>e.len>.3).map(()=>new t9(n)),this.glint=new gs(new ns({map:function(){if(e9)return e9;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.translate(64,64);for(let[e,n,r]of[[0,62,5],[Math.PI/2,62,5],[Math.PI/4,30,4],[-Math.PI/4,30,4]]){t.save(),t.rotate(e);let i=t.createLinearGradient(-n,0,n,0);i.addColorStop(0,`rgba(255,255,255,0)`),i.addColorStop(.5,`#fff`),i.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=i,t.beginPath(),t.moveTo(-n,0),t.lineTo(0,-r),t.lineTo(n,0),t.lineTo(0,r),t.fill(),t.restore()}let n=t.createRadialGradient(0,0,0,0,0,26);return n.addColorStop(0,`#fff`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(-64,-64,128,128),e9=new pu(e)}(),transparent:!0,depthWrite:!1,depthTest:!1,blending:2})),this.glint.visible=!1,this.bar=new di;let r=new G(new ep(.74,.075),new Cs({color:657934,transparent:!0,opacity:.75,depthTest:!1}));this.fill=new G(new ep(.7,.04).translate(.35,0,0),new Cs({color:0xff5a30,depthTest:!1,transparent:!0})),this.fill.position.set(-.35,0,.001),r.renderOrder=20,this.fill.renderOrder=21,this.bar.add(r,this.fill),this.bar.visible=!1}get parts(){return[this.body.root,this.cloth.group,...this.trails.map(e=>e.mesh),this.glint,this.bar]}show(e){this.body.root.visible=this.cloth.group.visible=e;for(let t of this.trails)t.mesh.visible=e;e||(this.glint.visible=this.bar.visible=!1)}reset(){this.fresh=!0,this.legs=this.speed=this.run=0,this.cloth.fresh=!0,this.trails.forEach(e=>e.clear()),this.fade(0),this.key=``}fade(e){this.body.gone=e,this.cloth.fade=e}dispose(){this.body.dispose(),this.cloth.dispose();for(let e of this.trails)e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.mesh.removeFromParent();this.glint.material.dispose(),this.glint.removeFromParent(),this.bar.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),this.bar.removeFromParent()}shadow(e){for(let t of[this.body.root,this.cloth.group])t.traverse(t=>{t.isMesh&&(t.castShadow=e)})}stance(e,t,n,r,i,a){let o=this.speed,s=b4[t];if(nx(e,s.k,this.clock%s.dur),this.legs+=Math.max(-1,Math.min(1,(m7((o-.15)/1.1)-this.legs)/(this.dt*9+1e-6)))*this.dt*9,this.run+=Math.max(-1,Math.min(1,(m7((o-2.9)/1.6)-this.run)/(this.dt*7+1e-6)))*this.dt*7,this.legs<.001)return;let c=this.run,l=Math.hypot(n,r),u=Math.atan2(Math.sin(Math.atan2(n,r)-i),Math.cos(Math.atan2(n,r)-i));l>.3&&(this.back=Math.abs(u)>(this.back?1.35:1.85)),this.back&&(u=Math.atan2(Math.sin(u+Math.PI),Math.cos(u+Math.PI)));let d=Math.min(1,this.dt*12);l>.3&&(this.turn+=(Math.max(-1.35,Math.min(1.35,u))-this.turn)*d),this.dir+=((this.back?-1:1)-this.dir)*d,u=this.turn,this.stride+=this.dir*o/(1.25+c*2.35)*this.dt/this.body.scale;let f=this.a,p=m7((o-4.6)/1.2);if(t8(f,`Walk_Loop`,this.stride*Eb(`Walk_Loop`),!0),c>0){if(t8(this.b,`Jog_Fwd_Loop`,this.stride*Eb(`Jog_Fwd_Loop`),!0),p>0){let e=T7;t8(e,`Sprint_Loop`,this.stride*Eb(`Sprint_Loop`),!0),e8(this.b,this.b,e,p*.8)}e8(f,f,this.b,c)}let m=(this.stride*2%1+1)%1<.5;m!==this.footDown&&(this.footDown=m,m&&o>1.5&&this.onStep()),a&&(nx(this.b,b4[a].k,0),e8(e,e,this.b,c)),f[1]=f[1]*(.6+.25*c)+e[1]*(.4-.25*c),h7.fromArray(e,3).multiply(g7.fromArray(e,7)),g7.setFromAxisAngle(x7,u),_7.fromArray(f,3).premultiply(g7),_7.toArray(f,3),e8(f,f,e,1,mx.upper),_7.fromArray(f,3).invert().multiply(h7).toArray(f,7),e8(e,e,f,m7(this.legs))}act(e,t){this.dt=t,this.clock+=t,this.last.set(this.pose);let n=this.base,r=this.body.scale,i=Math.hypot(e.vx,e.vz),a=e.act===`free`||e.act===`block`||e.act===`charge`&&e.struck;this.speed+=((a?i:e.act===`dash`?8:(e.act,0))-this.speed)*Math.min(1,t*13),e.hero&&this.body.sheathe(e.sheathed);let o=`${e.seq}`,s=(e,t)=>nx(n,b4[e].k,t),c=this.hands;switch(e.act){case`free`:this.stance(n,this.body.empty?`calm`:c,e.vx,e.vz,e.h,e.hero||i>3.5?`sweep`:null),o=`move${this.body.empty}`;break;case`block`:this.stance(n,e.anim,e.vx,e.vz,e.h,null);break;case`charge`:e.struck?this.stance(n,`charge`,e.vx,e.vz,e.h,null):s(`charge`,0),o=`${e.seq}${e.struck}`;break;case`air`:e.flip?s(`flip`,e.t):s(`leap`,e.t);break;case`hurt`:{let t=b4[e.anim];s(e.anim,Math.min(1,e.t/e.len)**.85*t.dur);break}case`stun`:e.anim===`reload`?s(`kneel`,e.t%2):s(`dazed`,e.t%1.8);break;case`dead`:t8(n,`Death01`,e.t*1.25);break;case`dash`:s(`dash`,e.t);break;case`down`:s(`down`,e.t);break;case`rise`:s(`rise`,e.t/e.len*b4.rise.dur);break;case`win`:s(`fold`,e.t%3);break;case`watch`:s(`watch`,(e.t+e.id)%3);break;case`power`:s(e.anim,e.anim===`power`?e.t:.12+(e.t-.7));break;default:{let t=b4[e.anim];s(e.anim,Math.min(t.dur,e.t*e.rate))}}ix(n,e.x,e.z,e.h,r,e.y),this.settle(o,C7[e.act]??.15,t,e.act===`power`&&e.anim!==`power`,e.y-(e.act===`air`||e.act===`aircut`?.15:0)),this.weight+=((e.flash>0?.13:0)-this.weight)*Math.min(1,t*30),this.body.flash=this.weight,this.finish(t,e.y);let l=e.act===`cut`||e.act===`aircut`||e.act===`power`||e.act===`cast`||e.act===`heavy`||e.act===`parry`||e.act===`charge`&&e.struck,u=b4[e.anim]?.hit??.1,d=e.t*e.rate,f=e.act===`charge`?.5:l?e.act===`power`&&e.anim!==`power`?1:e.act===`parry`?m7((.22-e.t)/.1):m7((d-u+.11)/.06)*m7((u+(e.anim.endsWith(`4`)?.24:.15)-d)/.1):0;this.trail(f,e.act===`cut`&&e.kind?1:0),this.body.bow&&this.body.string(e.act===`bow`&&d>.3&&d<.94);let p=[`cut`,`heavy`,`charge`,`bow`,`gun`,`cast`].includes(e.act)&&!e.struck&&e.kind,m=e.t;if(this.glint.visible=!!p&&m<.5,this.glint.visible){let t=Math.sin(Math.min(1,m/.5)*Math.PI);this.glint.scale.setScalar((e.red?1.9:1.25)*t+.01),this.glint.material.rotation=m*2,this.glint.material.color.set(e.red?0xff2a18:0xffd23a),this.trails.length?this.body.edge(0,v7,y7):y7.copy(this.frame.p[9]),this.glint.position.copy(y7)}this.bar.visible=!!e.kind&&!e.big&&e.hp>0&&e.hp<e.max,this.bar.visible&&(this.bar.position.set(e.x,e.y+2.12*r,e.z),this.fill.scale.x=Math.max(.001,e.hp/e.max))}still(e,t,n,r,i,a,o){this.body.sheathe(!1),this.dt=o,this.clock+=o,this.last.set(this.pose),nx(this.base,b4[e].k,t%b4[e].dur),ix(this.base,n,i,a,this.body.scale,r),this.settle(e,.55,o,!1,r),this.finish(o,r),this.trail(0,0),this.glint.visible=this.bar.visible=!1}trail(e,t){this.trails.forEach((n,r)=>{this.body.edge(r,v7,y7),n.add(v7,y7,e*(t?.55:1))})}finish(e,t){this.body.apply(this.pose),this.body.wings.length&&(this.open+=(+(this.speed>5||this.pose[1]-t>1.5)-this.open)*Math.min(1,e*5),this.body.flap(this.clock,this.open)),this.cloth.step(e,t)}settle(e,t,n,r,i){let a=this.base,o=this.pose;if(this.fresh)this.fresh=!1,this.left=0,this.key=e,this.last.set(a);else if(e!==this.key){this.key=e,this.dp.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]);let n=0;for(let e=0;e<p7;e++){let t=this.dq[e];h7.fromArray(o,3+e*4),g7.fromArray(a,3+e*4).invert(),t.copy(h7).multiply(g7),t.w<0&&t.set(-t.x,-t.y,-t.z,-t.w),n=Math.max(n,2*Math.acos(Math.min(1,t.w)))}r||this.dp.length()>.9?(this.left=0,this.last.set(a),this.cloth.fresh=this.dp.length()>2.5,this.trails.forEach(e=>e.clear())):this.left=this.total=Math.max(t,Math.min(.3,Math.max(n/15,this.dp.length()/9)))}if(o.set(a),this.left>0){this.left-=n;let e=m7(this.left/this.total);o[0]+=this.dp.x*e,o[1]+=this.dp.y*e,o[2]+=this.dp.z*e;for(let t=0;t<p7;t++)g7.copy(S7).slerp(this.dq[t],e).multiply(h7.fromArray(a,3+t*4)).toArray(o,3+t*4)}fx(o,this.frame,this.body.scale,i)}between(e){this.fresh||(e8(this.shown,this.last,this.pose,e),this.body.apply(this.shown),this.cloth.show(e))}},T7=new Float32Array(mb),E7=()=>new G(new rp(.06,10,8),new Cs({color:0xffd27a})),e9=null,t9=class{mesh;n=12;sub=4;rows=(this.n-1)*this.sub+1;p=new Float32Array(this.rows*6);a=new Float32Array(this.rows*2);e=new Float32Array(this.rows*2);pts=[];m;constructor(e){let t=new vo;t.setAttribute(`position`,new eo(this.p,3)),t.setAttribute(`w`,new eo(this.a,1));for(let e=0;e<this.rows;e++)this.e[e*2]=0,this.e[e*2+1]=1;t.setAttribute(`e`,new eo(this.e,1));let n=[];for(let e=0;e<this.rows-1;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);t.setIndex(n),this.m=new pp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new W(e)}},vertexShader:`attribute float w; attribute float e; varying float v; varying float q; void main(){ v = w; q = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 c; varying float v; varying float q; void main(){ float edge = smoothstep(0.72, 1.0, q); gl_FragColor = vec4(mix(c, vec3(1.0), edge * 0.8), v * v * (0.12 + 0.5 * q * q + 0.6 * edge)); }`}),this.mesh=new G(t,this.m),this.mesh.frustumCulled=!1}add(e,t,n){if(this.pts.unshift({a:e.clone(),b:t.clone(),w:n}),this.pts.length>this.n&&this.pts.pop(),!this.pts.some(e=>e.w>.01)){this.mesh.visible=!1;return}this.mesh.visible=!0;let r=e=>this.pts[Math.min(Math.max(e,0),this.pts.length-1)],i=(e,t,n,i)=>{let a=r(t-1)[e],o=r(t)[e],s=r(t+1)[e],c=r(t+2)[e],l=n*n,u=l*n;return i.set(0,0,0).addScaledVector(a,-.5*u+l-.5*n).addScaledVector(o,1.5*u-2.5*l+1).addScaledVector(s,-1.5*u+2*l+.5*n).addScaledVector(c,.5*u-.5*l)};for(let e=0;e<this.rows;e++){let t=Math.floor(e/this.sub),n=e%this.sub/this.sub;i(`a`,t,n,b7).toArray(this.p,e*6),i(`b`,t,n,b7).toArray(this.p,e*6+3);let a=(r(t).w*(1-n)+r(t+1).w*n)*(1-e/(this.rows-1));this.a[e*2]=this.a[e*2+1]=a}this.mesh.geometry.getAttribute(`position`).needsUpdate=this.mesh.geometry.getAttribute(`w`).needsUpdate=!0}clear(){this.pts=[],this.a.fill(0),this.mesh.geometry.getAttribute(`w`).needsUpdate=!0}};function n9(e){let t=new vd;t.absarc(0,0,1.5,-1.35,1.35,!1),t.absarc(-.62,0,1.55,1.12,-1.12,!0);let n=new np(t,24),r=new G(n,new Cs({color:e,transparent:!0,opacity:.85,side:2,depthWrite:!1,blending:2})),i=new G(n,new Cs({color:0xffffff,transparent:!0,opacity:.7,side:2,depthWrite:!1,blending:2}));i.scale.set(.92,.8,1),i.position.x=.06;let a=new di;a.add(r,i),a.rotation.set(0,0,0);let o=new di;return o.add(a),a.rotation.y=-Math.PI/2,o}var r9=class{gl;scene=new bi;cam=new fh(50,1,.1,400);world=new u7(y2);marks=[];bolts=[];blades=[];band=0;aimed=new di;under;zoom=0;fx=new p5;feathers=new m5;sim=null;heroes;me;foes=new Map;pool=new Map;shots=new Map;eye=new d7(0,3,-8);look=new d7(0,1,0);fov=50;yaw=0;base=0;turned=0;tilt=0;shake=0;punch=0;time=0;mode=`line`;close=null;closeT=0;quality=1;sum=0;count=0;calm=0;top=1;raised=!1;gap=5.4;onStep=()=>{};constructor(e){this.gl=new c2({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.gl.toneMapping=4,this.gl.toneMappingExposure=1.18,this.scene.fog=this.world.fog,this.scene.add(this.world.group,this.fx.group,this.feathers.mesh),this.heroes=p2.map(e=>{let t=new w7(new o5(e.look,e.weapon,e.color),e,e.color);return t.onStep=()=>this.onStep(),this.scene.add(...t.parts),t}),this.stock(y2);for(let e=0;e<9;e++){let e=new G(new tp(.93,1,48).rotateX(-Math.PI/2),new Cs({transparent:!0,opacity:.85,depthWrite:!1})),t=new G(new vu(1,40).rotateX(-Math.PI/2),new Cs({transparent:!0,depthWrite:!1,opacity:.2}));e.visible=t.visible=!1,this.scene.add(e,t),this.marks.push({ring:e,disc:t,zone:null})}let t=new Cs({color:0xffb03a,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1});this.aimed.add(...((e,t)=>[0,1,2,3].map(t=>new tp(.565,e,10,1,t*Math.PI/2+.35,.87)))(.62,.055).map(e=>new G(e,t))),this.aimed.renderOrder=30,this.aimed.children.forEach(e=>{e.renderOrder=30}),this.under=new G(new tp(.86,.95,40).rotateX(-Math.PI/2),t),this.aimed.visible=this.under.visible=!1,this.scene.add(this.aimed,this.under);for(let e=0;e<10;e++){let e=new G(new vo,new Cs({color:0xbfd8ff,transparent:!0,depthWrite:!1,side:2,blending:2,fog:!1}));e.visible=!1,e.frustumCulled=!1,this.scene.add(e),this.bolts.push({m:e,t:0})}}stock(e){for(let e of this.pool.values())e.forEach(e=>e.dispose());this.pool.clear(),this.band=e.n;let t=new Map;for(let n of e.fights)for(let r of[...n.waves,e.sleepers??[]]){let e=new Map;for(let t of r)t.k.startsWith(`lost`)||e.set(t.k,(e.get(t.k)??0)+1);for(let[n,r]of e)t.set(n,Math.max(t.get(n)??0,r))}t.has(`mugen`)&&t.set(`mugen`,3),t.has(`kurogane`)&&t.set(`kurogane`,3),t.has(`kaan`)&&t.set(`bearer`,2),this.look0=e.band;for(let[e,n]of t)this.pool.set(e,Array.from({length:n},()=>this.make(m2[e])))}look0={};go(e){if(this.world.n!==e.n&&(this.world.dispose(),this.world=new u7(e),this.scene.add(this.world.group),this.scene.fog=this.world.fog),this.band!==e.n){for(let e of this.foes.values())this.give(e);this.foes.clear(),this.stock(e)}this.warm()}dress(e,t){let n=this.heroes[e],r=n.body.root.visible,i=new w7(new o5(t.look,t.weapon,t.color,t.blade),t,t.blade?.shine??t.color);return i.onStep=()=>this.onStep(),i.pose.set(n.pose),i.last.set(n.pose),this.heroes[e]=i,this.me===n&&(this.me=i),n.dispose(),this.scene.add(...i.parts),i.show(r),r&&(i.body.apply(i.pose),i.cloth.step(1/60,i.pose[1]-1),i.cloth.show(1)),i}make(e){let t=!!e.trick,n=new w7(new o5(t?e.look:{...e.look,...this.look0,shoulder:e.look.shoulder===void 0?void 0:this.look0.shoulder??e.look.shoulder,guards:e.look.guards===void 0?void 0:this.look0.guards??e.look.guards},e.weapon,e.look.rim),null,t?e.look.rim:0xffd0b0);return n.show(!1),this.scene.add(...n.parts),n}warm(){let e=[...this.pool.values()].flat();e.forEach(e=>{e.show(!0),e.still(`one`,0,0,3.1,75,0,1/60)}),this.gl.compile(this.scene,this.cam),this.gl.render(this.scene,this.cam),e.forEach(e=>{e.show(!1),e.reset()})}setup(e,t){this.sim=e;for(let e of this.heroes)e.show(e.hero.id===t),e.hero.id===t&&(this.me=e),e.reset();for(let e of this.foes.values())this.give(e);this.foes.clear();for(let e of this.shots.values())this.scene.remove(e);this.shots.clear(),this.mode=`play`,this.close=null,this.turned=this.tilt=0;for(let e of this.marks)e.zone=null;this.step(1/60),this.aim(1,!0)}give(e){e.show(!1),e.reset()}take(e){let t=e.kind.startsWith(`lost`)?e.foe.name:e.kind,n=this.pool.get(t)??(this.pool.set(t,[]),this.pool.get(t)),r=n.find(e=>!e.body.root.visible)??(()=>{let t=this.make(e.foe);return n.push(t),t})();return r.reset(),r.show(!0),r.shadow(!e.fake),r}resize(e,t){this.gl.setPixelRatio(Math.min(devicePixelRatio,1.75)*this.quality),this.gl.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}step(e){let t=this.sim;if(this.fx.floor=Math.max(-5,t.hero.y),this.zones(t),t.freeze>0){this.events(t);return}this.me.act(t.hero,e);for(let n of t.foes){let t=this.foes.get(n.id);t||(t=this.take(n),this.foes.set(n.id,t),n.act!==`watch`&&(this.feathers.burst(n.x,n.y+1,n.z,6),this.fx.puff(n.x,n.y+.9,n.z,16,1710626,{speed:1.3,up:1.4,size:.4,life:.6,fall:-.4}))),t.act(n,e),t.fade(n.gone>0?Math.min(1,n.gone/1.1):0),n.gone>0&&Math.random()<.3&&this.feathers.burst(n.x,n.y+.35,n.z,1,1,1.6)}for(let[e,n]of this.foes)t.foes.some(t=>t.id===e)||(this.give(n),this.foes.delete(e));for(let e of t.foes){if(e.hp<=0)continue;let n=.9*e.foe.look.scale;if(e.burn>0&&Math.random()<.5&&this.fx.puff(e.x,e.y+n,e.z,1,0xff7a2a,{speed:.5,up:1.6,size:.22,life:.45,fall:-1}),e.cold>0&&Math.random()<.3&&this.fx.puff(e.x,e.y+n,e.z,1,0xbfe8ff,{speed:.5,up:.6,size:.1,life:.6,fall:.5}),e.kind===`kaan`&&t.foes.some(e=>e.kind===`bearer`&&e.hp>0)&&Math.random()<.6){let t=Math.random()*6.28;this.fx.puff(e.x+Math.sin(t)*.9,e.y+.2,e.z+Math.cos(t)*.9,1,0xffc84a,{speed:.1,up:2.2,size:.1,life:.8,fall:0})}}let n=t.foes.filter(e=>e.foe.trick===`twins`&&e.hp>0);if(n.length>1&&Math.hypot(n[0].x-n[1].x,n[0].z-n[1].z)<4.6&&Math.random()<.7){let e=Math.random(),[t,r]=n;this.fx.puff(t.x+(r.x-t.x)*e,1.2+Math.sin(e*3.14)*.3,t.z+(r.z-t.z)*e,2,0xffe09a,{speed:.2,up:.3,size:.12,life:.35,fall:0})}this.events(t),this.fly(t),t.events.some(e=>e.type===`fall`||e.type===`warped`)&&this.aim(1,!0)}between(e){this.me.between(e);for(let t of this.foes.values())t.between(e)}fly(e){for(let t of e.shots){let n=this.shots.get(t);if(n||(n=t.wave?n9(t.mine?e.hero.hero.color:t.from.foe.look.rim):t.from.foe?.weapon===`gun`?E7():s5(),this.shots.set(t,n),this.scene.add(n)),n.position.set(t.x,t.y,t.z),t.wave){n.rotation.y=Math.atan2(t.vx,t.vz),n.scale.setScalar(t.mine?1+(1-t.life)*.7:.8),t.dragon&&this.dragon(t);let r=t.mine?e.hero.hero.color:t.from.foe.look.rim;this.fx.puff(t.x,t.y-.6+Math.random()*1.4,t.z,3,r,{speed:1,up:1,size:.09,life:.4,fall:0}),Math.random()<.6&&this.feathers.burst(t.x,t.y,t.z,1)}else v7.set(t.vx,t.mine?0:t.h*17,t.vz).normalize(),n.quaternion.setFromUnitVectors(x7,v7),t.mine&&this.fx.puff(t.x,t.y,t.z,2,0xffd23a,{speed:.2,up:.2,size:.07,life:.3,fall:0})}for(let[t,n]of this.shots)e.shots.includes(t)||(this.scene.remove(n),this.shots.delete(t))}dragon(e){let t=Math.hypot(e.vx,e.vz),n=e.vx/t,r=e.vz/t;for(let t=0;t<7;t++){let i=t*.55,a=this.time*13-t*.7,o=.75+t*.05;this.fx.puff(e.x-n*i+r*Math.cos(a)*o,e.y+.3+Math.sin(a)*o,e.z-r*i-n*Math.cos(a)*o,1,t<2?0xffe08a:t<5?0xff7a1a:0xd8320a,{speed:.4,up:.8,size:.62-t*.04,life:.42,fall:-.5})}this.shake=Math.max(this.shake,.25)}bolt(e,t,n,r=.07){let i=this.bolts.sort((e,t)=>e.t-t.t)[0],a=[],o=[],s=new d7().subVectors(t,e).cross(new d7().subVectors(this.cam.position,e)).normalize();for(let n=0;n<=9;n++){let i=new d7().lerpVectors(e,t,n/9),c=n&&n<9?(Math.random()-.5)*e.distanceTo(t)*.12:0;i.addScaledVector(s,c);for(let e of[-1,1])a.push(i.x+s.x*e*r,i.y+s.y*e*r,i.z+s.z*e*r);n<9&&o.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2)}i.m.geometry.dispose(),i.m.geometry=new vo().setAttribute(`position`,new ro(a,3)),i.m.geometry.setIndex(o),i.m.material.color.set(n),i.t=.24,i.m.visible=!0}spirit(e,t,n,r){let i=new di,a=new Cs({color:r,transparent:!0,opacity:.75,depthWrite:!1,side:2,blending:2}),o=new vd;o.moveTo(0,0),o.lineTo(.24,.5),o.lineTo(.2,3.4),o.lineTo(-.2,3.4),o.lineTo(-.24,.5),o.lineTo(0,0);for(let e of[0,Math.PI/2])i.add(new G(new np(o).rotateY(e),a));i.add(new G(new _u(1,.13,.16).translate(0,3.45,0),a),new G(new yu(.06,.06,.8,8).translate(0,3.9,0),a)),i.position.set(e,t+7,n),i.rotation.y=Math.random()*3,this.scene.add(i),this.blades.push({g:i,t:0,y:t})}zones(e){for(let t of this.marks)t.zone&&!e.zones.includes(t.zone)&&(t.zone=null);for(let t of e.zones){if(!this.marks.some(e=>e.zone===t)){let e=this.marks.find(e=>!e.zone);e&&(e.zone=t)}if(t.kind===`gas`&&t.t>t.warm*.5){let e=Math.random()*6.28,n=Math.sqrt(Math.random())*t.r;Math.random()<.75&&this.fx.puff(t.x+Math.cos(e)*n,t.y+.25+Math.random()*.8,t.z+Math.sin(e)*n,1,Math.random()<.5?5937706:8011674,{speed:.3,up:.35,size:.85,life:.9,fall:-.1})}}for(let e of this.marks){let t=e.zone;if(e.ring.visible=e.disc.visible=!!t,!t)continue;let n=Math.min(1,t.t/t.warm),r=t.kind===`gas`;e.ring.position.set(t.x,t.y+.06,t.z),e.disc.position.set(t.x,t.y+.05,t.z),e.ring.scale.setScalar(t.r),e.disc.scale.setScalar(t.r*(r?1:n));let i=r?9101402:0xa8d0ff;e.ring.material.color.set(i);let a=e.disc.material;a.color.set(i),a.opacity=r?.14*Math.min(1,t.warm+t.life-t.t):.1+n*.25}}events(e){let t=e.hero.hero,n=this.fx;for(let r of e.events)switch(r.type){case`hit`:n.hit(r.x,r.y,r.z,5+r.power*7,!0),this.feathers.burst(r.x,r.y,r.z,2+Math.round(r.power*2)),this.shake=Math.max(this.shake,.12+r.power*.28),this.punch=Math.max(this.punch,r.power*.55),this.slash(r.x,r.y,r.z,t.blade?.shine??t.color,r.power);break;case`die`:this.feathers.burst(r.x,r.y,r.z,20,2.8,3);break;case`take`:this.feathers.burst(r.x,r.y,r.z,16),this.punch=1;break;case`parry`:n.puff(r.x+Math.sin(e.hero.h)*.7,r.y,r.z+Math.cos(e.hero.h)*.7,34,0xffd86a,{speed:5,up:3,size:.045,life:.45,fall:7}),n.puff(r.x+Math.sin(e.hero.h)*.7,r.y,r.z+Math.cos(e.hero.h)*.7,1,0xfff3c8,{speed:0,up:0,size:1.5,life:.12,fall:0}),n.ring(r.x,r.z,2.2,r.y-.1,0xffe08a),this.shake=.45,this.punch=.8;break;case`block`:n.puff(r.x,r.y,r.z,10,0xffc86a,{speed:3,up:2,size:.035,life:.3,fall:7}),this.shake=Math.max(this.shake,.2);break;case`hurt`:n.hit(r.x,r.y,r.z,9),this.feathers.burst(r.x,r.y,r.z,5),this.shake=.5+r.power*.4;break;case`jump`:n.puff(r.x,r.y+.05,r.z,8,0xb9b4ae,{speed:1.4,up:.4,size:.12,life:.35,fall:0}),r.power>1&&this.feathers.burst(r.x,r.y+.5,r.z,6);break;case`land`:r.power>5&&n.puff(r.x,r.y+.05,r.z,10,0xb9b4ae,{speed:1.8,up:.4,size:.13,life:.4,fall:0});break;case`dash`:n.puff(r.x,r.y-.4,r.z,12,r.id?0xff7a4a:2764608,{speed:.9,up:.7,size:.32,life:.4,fall:-.4}),this.feathers.burst(r.x,r.y-.2,r.z,4);break;case`dodge`:n.ring(r.x,r.z,1.6,r.y,t.color);break;case`power`:n.ring(r.x,r.z,1.8,void 0,t.color);for(let e=0;e<3;e++)n.puff(r.x,r.y-.8+e*.5,r.z,12,t.color,{speed:1.4,up:2.4,size:.08,life:.7,fall:-1.5});break;case`burst`:if(n.ring(r.x,r.z,t.power===`ring`?6:2.6,void 0,t.color),this.shake=.7,t.power===`storm`){n.ring(r.x,r.z,10,void 0,t.color);for(let n=0;n<8;n++){let i=n/8*6.28,a=3+n%2*3;this.spirit(r.x+Math.sin(i)*a,e.hero.y,r.z+Math.cos(i)*a,t.color)}}if(t.power===`ring`)for(let e=1;e<6;e++)for(let i=0;i<7;i++){let a=i/7*6.28+e*.5;n.puff(r.x+Math.sin(a)*e,r.y-.9,r.z+Math.cos(a)*e,2,i%2?t.color:0xffffff,{speed:.4,up:3.6,size:.2,life:.55+e*.05,fall:3})}break;case`evolve`:n.ring(r.x,r.z,7,void 0,t.color),this.shake=.8,this.feathers.burst(r.x,r.y,r.z,60,3.4,4);for(let e=0;e<5;e++)n.puff(r.x,r.y-.9+e*.5,r.z,16,e%2?0xffffff:t.color,{speed:1.8,up:3.2,size:.11,life:1.2,fall:-1.4});break;case`sword`:n.ring(r.x,r.z,3.4,void 0,t.color),this.feathers.burst(r.x,r.y,r.z,14),n.puff(r.x,r.y,r.z,30,0xffffff,{speed:1.6,up:2.6,size:.07,life:.9,fall:-.6});break;case`freed`:this.feathers.burst(r.x,r.y+.5,r.z,50,4,4),n.ring(r.x,r.z,5,void 0,0xffd27a);break;case`bolt`:{let t=e.foes.find(e=>e.id===r.power);t&&(this.bolt(new d7(r.x,r.y+.1,r.z),new d7(t.x,t.y+1.1,t.z),0x9ac8ff),this.bolt(new d7(r.x,r.y+.1,r.z),new d7(t.x,t.y+1.1,t.z),0xffffff,.03)),this.shake=Math.max(this.shake,.4);break}case`strike`:r.power?this.spirit(r.x,r.y,r.z,t.color):(this.bolt(new d7(r.x+1.5,r.y+13,r.z+1),new d7(r.x,r.y,r.z),0x9ac8ff,.2),this.bolt(new d7(r.x+1.5,r.y+13,r.z+1),new d7(r.x,r.y,r.z),0xffffff,.08),n.puff(r.x,r.y+.2,r.z,22,0xcfe4ff,{speed:4,up:3,size:.07,life:.4,fall:7}),this.shake=Math.max(this.shake,.55));break;case`split`:for(let e=0;e<4;e++)n.puff(r.x,r.y,r.z,12,1384492,{speed:3,up:1,size:.5,life:.5,fall:0});break;case`warp`:n.puff(r.x,r.y,r.z,9,1381919,{speed:1,up:.8,size:.42,life:.35,fall:0}),this.feathers.burst(r.x,r.y,r.z,5);break;case`slam`:n.dust(r.x,r.z,.6+r.power),n.ring(r.x,r.z,1.6+r.power*1.9,void 0,0xff6a3a),this.shake=.5+r.power*.5;break;case`crash`:n.dust(r.x,r.z,1.4),this.shake=.9;break;case`roar`:n.ring(r.x,r.z,4,void 0,0xff6a3a),this.shake=.8;break;case`key`:n.ring(r.x,r.z,3.4,void 0,0xffd060),n.puff(r.x,r.y,r.z,34,0xffd060,{speed:1.8,up:3,size:.07,life:.9,fall:1});break;case`switch`:n.ring(r.x,r.z,3,void 0,0xffc060),n.puff(r.x,r.y+.8,r.z,24,0xffd890,{speed:1.6,up:2,size:.07,life:.8,fall:0}),this.shake=Math.max(this.shake,.2);break;case`wrong`:n.puff(r.x,r.y+.8,r.z,24,0xff4a2a,{speed:2,up:1,size:.09,life:.6,fall:2});break;case`warped`:n.puff(r.x,r.y,r.z,40,0xbfe8ff,{speed:2,up:2.6,size:.08,life:.8,fall:0}),this.feathers.burst(r.x,r.y,r.z,18);break;case`gate`:n.dust(r.x,r.z,1.2),this.shake=Math.max(this.shake,.5);break;case`orb`:n.puff(r.x,r.y,r.z,18,8257446,{speed:.8,up:2,size:.08,life:.7,fall:-.8});break;case`shrine`:n.puff(r.x,r.y+.1,r.z,30,8376575,{speed:1.8,up:2.2,size:.08,life:.9,fall:-.6}),n.ring(r.x,r.z,3,void 0,9426687)}}slash(e,t,n,r,i){let a=Math.random()*6.28;for(let o=-4;o<=4;o++)this.fx.puff(e+Math.cos(a)*o*.11*Math.cos(this.yaw),t+Math.sin(a)*o*.11,n+Math.cos(a)*o*.11*Math.sin(this.yaw),1,o%2?r:0xffffff,{speed:.1,up:0,size:(.17-Math.abs(o)*.025)*(1+i*.5),life:.13,fall:0})}get forward(){return this.yaw}turn(e,t){this.turned-=e*.0028,this.tilt=Math.max(-.9,Math.min(.9,this.tilt+t*.0022))}aim(e,t=!1){let n=this.sim,r=n.hero,i=this.cam.aspect<1,a=n.map.fights.length-1,o=n.map.view(r.x,r.z,n.now===a||n.done[a])-this.base;o=Math.atan2(Math.sin(o),Math.cos(o)),this.base+=o*(t?1:1-Math.exp(-e*1.9)),this.yaw=this.base+this.turned;let s=b7.lerpVectors(v7.fromArray(this.me.last,0),y7.fromArray(this.me.pose,0),1),c=n.foes.filter(e=>e.hp>0&&e.awake&&Math.hypot(e.x-r.x,e.z-r.z)<13),l=c.some(e=>e.big),[u,d]=n.map.shot?.(r.x,r.z)??[5.1,2.05],f=u,p=d,m=i?72:54,h=Math.sin(this.yaw),g=Math.cos(this.yaw),_=v7.set(s.x,Math.max((n.map.drop??-5)>-4?-9:-.4,r.y*.75+(s.y-.95)*.25)+1.25,s.z);if(c.length){let e=0,t=0,r=0;for(let n of c)e+=n.x-s.x,t+=n.z-s.z,r=Math.max(r,-((n.x-s.x)*h+(n.z-s.z)*g));let i=.28/c.length;n.lock&&(e=(e/c.length+n.lock.x-s.x)*c.length*.6,t=(t/c.length+n.lock.z-s.z)*c.length*.6),_.x+=Math.max(-1.8,Math.min(1.8,e*i)),_.z+=Math.max(-1.8,Math.min(1.8,t*i)),f+=1.1+Math.min(3.4,r*.9)+(l?.7:0),p+=.55}if(r.act===`power`&&!n.map.n&&(f=this.sim.hero.hero.power===`chain`?6:4.6,p=1.5),i&&(f+=1.2),r.act===`evolve`&&r.anim===`rise2`){this.closeT+=e;let t=this.yaw+Math.PI-1.2+this.closeT*1.15;_.set(s.x,r.y+1.15,s.z),y7.set(_.x+Math.sin(t)*3.3,_.y+.2,_.z+Math.cos(t)*3.3),m=i?66:46}else if(this.close){this.closeT+=e;let t=this.close,n=this.yaw+.9+this.closeT*.45;_.set((t.x+s.x)/2,r.y+1,(t.z+s.z)/2),f=3.6,p=.7,m=i?62:40,y7.set(_.x-Math.sin(n)*f,_.y+p,_.z-Math.cos(n)*f)}else{if(this.closeT=0,this.tilt){let e=Math.hypot(f,p),t=Math.max(.06,Math.min(1.35,Math.atan2(p,f)+this.tilt));f=e*Math.cos(t),p=e*Math.sin(t)}let n=f;for(let e=1.2;e<=f;e+=.35)if(this.world.blocked(_.x-h*e,_.y+p*e/f,_.z-g*e)){n=Math.max(1.6,e-.5);break}this.gap+=(n-this.gap)*(t?1:1-Math.exp(-e*(n<this.gap?12:3)));let r=this.gap;y7.set(_.x-h*r,_.y+p*r/f+(f-r)*.14,_.z-g*r)}let v=t?1:1-Math.exp(-e*(this.close?5:9));this.eye.lerp(y7,v),this.look.lerp(_.set(_.x+h*1.2,_.y+.12,_.z+g*1.2),t?1:1-Math.exp(-e*11)),this.fov+=(m-this.fov)*(t?1:1-Math.exp(-e*4))}point(e,t,n,r=1){this.eye.lerp(e,r),this.look.lerp(t,r),this.fov+=(n-this.fov)*r}frame(e,t=1){this.time+=e,this.mode===`play`&&this.aim(e),this.shake*=Math.exp(-e*7),this.punch*=Math.exp(-e*8);let n=this.shake*.07,r=this.time;this.cam.position.copy(this.eye).add(v7.set(Math.sin(r*61)*n,Math.sin(r*53+1)*n,Math.sin(r*47+2)*n)),this.cam.lookAt(this.look),this.cam.fov=this.fov*(1-this.punch*.045),this.cam.updateProjectionMatrix();let i=this.mode===`play`?y7.fromArray(this.me.pose,0):y7.copy(this.look);this.world.update(e,i,this.cam.position,this.mode===`play`?this.yaw:0,this.mode===`play`?this.sim:null);for(let t of this.bolts)t.t>0&&(t.t-=e)<=0?t.m.visible=!1:t.m.material.opacity=Math.max(0,t.t/.24);this.blades=this.blades.filter(t=>{t.t+=e;let n=Math.min(1,t.t/.16);return t.g.position.y=t.y+7*(1-n*n),t.g.children[0].material.opacity=.75*Math.min(1,(.9-t.t)*2.5),t.t<.9||(t.g.removeFromParent(),t.g.traverse(e=>{e.isMesh&&e.geometry.dispose()}),t.g.children[0].material.dispose(),!1)});let a=this.mode===`play`&&this.sim&&!this.close?this.sim.lock:null;if(this.aimed.visible=this.under.visible=!!a,this.zoom=a?Math.min(1,this.zoom+e*5):0,a){let e=a.foe.look.scale;this.aimed.position.set(a.x,a.y+1.15*e,a.z),this.aimed.quaternion.copy(this.cam.quaternion),this.aimed.rotateZ(this.time*.9),this.aimed.scale.setScalar(e*(2.2-1.2*this.zoom)),this.under.position.set(a.x,a.y+.05,a.z),this.under.scale.setScalar(e)}if(this.weather(e),this.world.weather===`ember`&&Math.random()<e*34){let e=Math.random()*6.28,t=3+Math.random()*11;this.fx.puff(this.look.x+Math.cos(e)*t,this.look.y-1+Math.random()*3,this.look.z+Math.sin(e)*t,1,Math.random()<.6?0xff8a3a:0xffc46a,{speed:.7,up:.8,size:.035,life:2.4,fall:-.35})}this.fx.update(e*t,this.gl.domElement.height*.8),this.feathers.update(e*t);for(let e of this.foes.values())e.bar.quaternion.copy(this.cam.quaternion)}weather(e){let t=this.world.weather,n={ember:0,rain:260,snow:95,petal:16,dust:42,mist:16,spark:26,fly:18}[t];for(let r=n*e+Math.random();r>=1;r--){let e=Math.random()*6.28,n=1.5+Math.random()*11,r=this.look.x+Math.cos(e)*n,i=this.look.z+Math.sin(e)*n,a=this.look.y,o=(e,t,n)=>this.fx.puff(r,a+e,i,1,t,n);t===`rain`?o(3+Math.random()*3,0x9fc0dc,{speed:.2,up:-14,size:.03,life:.55,fall:9}):t===`snow`?o(1+Math.random()*4,0xffffff,{speed:.7,up:-.9,size:.055,life:3,fall:.12}):t===`petal`?o(1+Math.random()*3.5,Math.random()<.5?0xffa8c0:0xffd0dc,{speed:.9,up:-.6,size:.07,life:3,fall:.1}):t===`dust`?o(-.8+Math.random()*2.5,new W(this.world.fog.color).multiplyScalar(2.2).getHex(),{speed:2.4,up:.3,size:.05,life:1.6,fall:0}):t===`mist`?o(-.9+Math.random()*.7,4879488,{speed:.6,up:.1,size:.16,life:2,fall:0}):o(-.6+Math.random()*2.6,t===`fly`?0xd8ff7a:new W(this.world.theme.shine).getHex(),{speed:.4,up:.3,size:.05,life:2.2,fall:-.05})}}render(){this.gl.render(this.scene,this.cam)}across(e){return v7.fromArray(this.heroes[e].pose,0).project(this.cam).x/2+.5}pace(e,t){if(e>100||(this.sum+=e,++this.count<90))return;let n=this.sum/this.count;this.sum=this.count=0,n>21&&this.quality>.5?(this.quality=Math.max(.5,this.quality-(n>30?.25:.12)),this.raised&&(this.top=this.quality),this.calm=0,t()):n<17.5&&this.quality<this.top&&++this.calm>8&&(this.quality=Math.min(this.top,this.quality+.12),this.raised=!0,this.calm=0,t())}},Y=e=>document.querySelector(e),X=function(){try{return p4(JSON.parse(localStorage.getItem(l4)??`null`))}catch{return p4(null)}}(),Z=new f2,i9=Y(`#menu`),a9=V;Z.set(X.volume);var o9=Y(`#load .track i`);try{await Promise.all([Sx(e=>{o9.style.width=`${e*100}%`}),document.fonts.load(`40px "Yuji Boku"`),document.fonts.load(`600 20px "Barlow Condensed"`)])}catch(e){throw Y(`#load`).insertAdjacentHTML(`beforeend`,`<p>The game could not load. Check your connection and reload the page.</p>`),e}var Q=new r9(Y(`#view`));Q.onStep=()=>Z.play(`step`);var $=new s3(p2[0],g2[X.level]),s9=0,c9=``,l9=0,u9=`pick`,d9=!1,f9=0,p9=0,m9=1,h9=0,g9=0,_9=[],v9=()=>{},y9=0,b9=0,x9=()=>p2.findIndex(e=>e.id===X.hero),S9=()=>p2[x9()],C9=()=>function(e,t){let n=T2(t.xp),r=w2[n],i=b2.find(e=>e.id===t.sword)??b2[0],a=S2.find(e=>e.id===t.outfit)??S2[0],o=C2.find(e=>e.id===t.art),s={...e.look,...a.look,cloth:[...a.look.cloth??e.look.cloth]};return n>=1&&(s.guards??=5922924,s.shoulder??=a.id===`night`||a.id===`silent`?2895930:5922924),n>=2&&(s.eyes??=e.color,!s.cloth.includes(`scarf`)&&!s.cloth.includes(`ribbons`)&&s.cloth.push(`scarf`),s.glow=Math.max(s.glow??0,.35)),n>=3&&(s.glow=1,s.rim=e.color),n>=4&&(s.wings=o?.color??e.color),{...e,look:s,damage:e.damage*r.damage*i.damage*(1+.05*t.skills.blade),quick:e.quick*i.quick,reach:e.reach+i.reach,hp:e.hp+r.hp+12*t.skills.body,breath:1+.12*t.skills.breath,effects:i.effects,...i.blade?{weapon:`blade`,blade:i.blade,hands:i.blade.two?`two`:`one`,reach:Math.max(e.reach,1.95)+i.reach}:{},...o?{power:o.id,powerName:o.name,color:o.color}:{}}}(S9(),X),w9=e=>`#`+e.toString(16).padStart(6,`0`),T9=p2.map((e,t)=>({x:(2-t)*1.22,y:3.1-Math.abs((2-t)*1.22)*.24,z:73+Math.abs(2-t)*.5})),E9=p2.map(e=>e.id);function eS(){p2.forEach((e,t)=>{let n=t===x9(),r=n?e.id+[X.sword,X.outfit,X.art,T2(X.xp)].join():e.id;E9[t]===r||!n&&E9[t]===e.id||(E9[t]=r,Q.dress(t,n?C9():e))})}var tS=e=>t4[e].name.replace(/^The ./,e=>e[4].toUpperCase()),nS=[`village`,`forest`,`river`,`market`,`village`,`snow`,`river`,`cave`,`desert`,`storm`,`storm`,`village`],rS=()=>Z.band?.start(nS[s9],.42),iS=e=>e.replaceAll(`{me}`,S9().name).replaceAll(`{lost}`,h2(X.hero)[c4(s9).fights.find(e=>e.frees!==void 0)?.frees??0].name),aS={KeyW:`u`,ArrowUp:`u`,KeyS:`d`,ArrowDown:`d`,KeyA:`l`,ArrowLeft:`l`,KeyD:`r`,ArrowRight:`r`,KeyJ:`attack`,KeyF:`attack`,Space:`jump`,KeyL:`dash`,ShiftLeft:`dash`,ShiftRight:`dash`,KeyK:`block`,KeyE:`power`,KeyI:`power`,KeyQ:`lock`},oS=new Set,sS=new Set,cS=new Set,lS=new Set,uS=!1,dS={x:0,y:0},fS=()=>u9===`story`&&g9>.35&&(gC(),!0);addEventListener(`keydown`,e=>{let t=e.target instanceof HTMLButtonElement;if(/^(Space|Arrow)/.test(e.code)&&!(t&&e.code===`Space`)&&e.preventDefault(),e.repeat)return;if(Z.unlock(),oS.add(e.code),u9===`story`){e.code===`Escape`?_C():fS();return}if(e.code===`Escape`||e.code===`KeyP`){u9===`play`&&(d9?CC():SC());return}if(u9===`pick`&&!i9.classList.contains(`shade`)&&!c9){(e.code===`ArrowLeft`||e.code===`KeyA`)&&cC(x9()-1),(e.code===`ArrowRight`||e.code===`KeyD`)&&cC(x9()+1),e.code===`Enter`&&(!t||e.target.closest(`.names`))&&(e.preventDefault(),vC());return}let n=aS[e.code];u9===`play`&&!d9&&n&&n.length>1&&sS.add(n)}),addEventListener(`keyup`,e=>oS.delete(e.code)),addEventListener(`blur`,()=>{oS.clear(),cS.clear(),dS={x:0,y:0},u9===`play`&&!d9&&SC()}),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(u9===`play`&&!d9&&SC(),Z.hold(!0)):d9||Z.hold(!1)}),addEventListener(`pointerdown`,e=>{Z.unlock(),e.pointerType===`touch`&&!uS&&(uS=!0,document.body.classList.add(`touch`),Y(`#touch`).hidden=u9!==`play`),u9===`story`&&fS()});var pS=Y(`#view`),mS=Y(`#stick i`),hS=-1,gS={x:0,y:0},_S=null,vS=e=>{let t=e.clientX-gS.x,n=e.clientY-gS.y,r=Math.hypot(t,n)||1,i=Math.min(1,r/52);dS=r<8?{x:0,y:0}:{x:t/r*i,y:-n/r*i},mS.style.transform=`translate(${t/r*Math.min(r,46)}px, ${n/r*Math.min(r,46)}px)`},yS=()=>{!uS&&!document.pointerLockElement&&Promise.resolve(pS.requestPointerLock?.()).catch(()=>{})},bS=()=>{document.pointerLockElement&&document.exitPointerLock()};document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&u9===`play`&&!d9&&SC()}),addEventListener(`mousemove`,e=>{u9===`play`&&!d9&&!uS&&Q.turn(e.movementX,e.movementY)}),pS.addEventListener(`pointerdown`,e=>{if(u9!==`play`||d9)return;if(e.pointerType===`mouse`){yS(),e.button===0&&sS.add(`attack`),e.button===1&&(e.preventDefault(),sS.add(`lock`)),e.button===2&&cS.add(`block`);return}if(e.clientX>innerWidth*.5){_S={id:e.pointerId,x:e.clientX,y:e.clientY};return}hS=e.pointerId;let t=Y(`#stick`).getBoundingClientRect();gS={x:t.x+t.width/2,y:t.y+t.height/2},Math.hypot(e.clientX-gS.x,e.clientY-gS.y)>90&&(gS={x:e.clientX,y:e.clientY}),vS(e)}),i9.addEventListener(`pointerdown`,e=>{if(u9!==`pick`||c9||i9.classList.contains(`shade`)||e.target.closest(`.foot`))return;let t=e.clientX/innerWidth,n=0;p2.forEach((e,r)=>{Math.abs(Q.across(r)-t)<Math.abs(Q.across(n)-t)&&(n=r)}),cC(n)}),addEventListener(`pointermove`,e=>{e.pointerId===hS&&vS(e)});var xS=e=>{if(e.pointerType===`mouse`&&e.button===2&&cS.delete(`block`),e.pointerId===hS&&(hS=-1,dS={x:0,y:0},mS.style.transform=``),_S?.id===e.pointerId){let t=e.clientX-_S.x,n=e.clientY-_S.y,r=Math.hypot(t,n);r>34&&(SS={x:t/r,y:-n/r},sS.add(`dash`)),_S=null}},SS=null;addEventListener(`pointerup`,xS),addEventListener(`pointercancel`,xS),document.querySelectorAll(`#pads button`).forEach(e=>{let t=e.dataset.k,n=()=>{cS.delete(t),e.classList.remove(`on`)};e.addEventListener(`pointerdown`,n=>{n.preventDefault(),d9||(sS.add(t),cS.add(t),e.classList.add(`on`))});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,n)});var CS=(e,t=!1)=>{i9.innerHTML=e,i9.classList.toggle(`shade`,t),i9.scrollTop=0},wS=()=>{i9.innerHTML=``,i9.classList.remove(`shade`),document.activeElement?.blur?.()},TS=e=>{let t=Y(`#black`);t.classList.add(`on`),setTimeout(()=>{e(),setTimeout(()=>t.classList.remove(`on`),60)},400)},ES={};i9.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t&&(Z.unlock(),Z.play(`click`),ES[t.dataset.a](t.dataset.v??``))});var eC=(e,t,n)=>`<div class="seg">${n.map((n,r)=>`<button data-a="${e}" data-v="${r}" class="${r===t?`on`:``}">${n}</button>`).join(``)}</div>`,tC=[[`W A S D`,`Run`],[`Mouse`,`Turn the camera`],[`J`,`Attack, or the left mouse button. Keep pressing for a combo`],[`Space`,`Jump, twice in the air`],[`L`,`Dash through attacks and fire, or Shift`],[`K`,`Hold to block, or the right mouse button. Tap just before a hit to parry`],[`Q`,`Lock on to an enemy, again for the next one. An attack locks on by itself`],[`E`,`Power, when the coloured bar is full`]],nC=[[`Left side`,`Run`],[`Attack`,`Keep tapping for a combo`],[`Jump`,`Twice in the air`],[`Dash`,`Goes through attacks and fire. Or swipe on the right side`],[`Block`,`Hold. Tap just before a hit to parry`],[`Lock`,`Keep an enemy in sight, again for the next one. An attack locks on by itself`],[`Power`,`When the coloured bar is full`]],rC=()=>`<table>${(uS?nC:tC).map(([e,t])=>`<tr><td>${uS?`<kbd>${e}</kbd>`:e.split(` `).map(e=>`<kbd>${e}</kbd>`).join(` `)}</td><td>${t}</td></tr>`).join(``)}</table>`;for(let e of[`music`,`effects`,`voices`])ES[e]=t=>{X.volume[e]=+t,m4(X),Z.set(X.volume),aC()};var iC=()=>{},aC=()=>CS(`<div class="panel"><h2>Sound</h2>${[`music`,`effects`,`voices`].map(e=>`<div class="opt">${e[0].toUpperCase()+e.slice(1)} ${eC(e,X.volume[e],[`Off`,`Low`,`Mid`,`Full`])}</div>`).join(``)}<button class="go main" data-a="back">Back</button></div>`,!0);function oC(){bC(),u9=`pick`,c9=``,Q.go(c4(0)),d9=!1,Z.hold(!1),Q.mode=`line`,Q.close=null,Q.world.red=0,Y(`#hud`).hidden=Y(`#touch`).hidden=Y(`#story`).hidden=!0;for(let e of Q.foes.values())e.show(!1);eS(),Q.heroes.forEach(e=>{e.show(!0),e.fade(0),e.reset()}),Z.band?.start(`menu`,.5),Z.band&&(Z.band.rush=1),sC(),dC(t3,1)}function sC(){let e=C9(),t=X.open>=t4.length,n=e=>`${Math.round(Math.min(100,Math.max(12,e)))}%`;iC=sC,CS(`<div class="pick" style="--c:${w9(e.color)}"><header><h1>Embercrow</h1><p>${t?`The clan is home. Choose your ninja`:`Choose your ninja`}</p></header><div class="foot"><div class="names">${p2.map(t=>`<button data-a="hero" data-v="${t.id}" class="${t.id===e.id?`on`:``}">${t.name}</button>`).join(``)}</div><div class="card"><div><h2>${e.title}</h2><p>${e.about}</p><p><span class="power">${e.powerName}</span> ${{wave:`sends a cut flying forward`,ring:`strikes everyone around`,chain:`jumps from enemy to enemy`,step:`strikes each enemy from behind`,bolt:`jumps between enemies`,dragon:`burns a path forward`,storm:`drops spirit swords all around`}[e.power]}</p></div><div class="bars"><span>Strength</span><i style="--v:${n((e.damage*e.quick-8)*17)}"></i><span>Speed</span><i style="--v:${n((e.run-5.4)*90)}"></i><span>Reach</span><i style="--v:${n((e.reach-1.5)*112)}"></i></div><div class="start">${eC(`level`,X.level,g2.map(e=>e.name))}<button class="go main" data-a="start">${X.story?`Level ${X.at+1}: ${tS(X.at)}`:`Start`}</button></div></div></div><div class="corner"><button class="go" data-a="levels">Levels</button><button class="go" data-a="gear" data-v="dress">Dress and swords${f4(X)>=1?` <b class="dot">${f4(X)}</b>`:``}</button><button class="go" data-a="how">Controls</button><button class="go" data-a="sound">Sound</button></div></div>`)}function cC(e){X.hero=p2[(e+p2.length)%p2.length].id,m4(X),Z.play(`whoosh`,.5),eS(),sC(),i9.querySelector(`.names .on`)?.focus({preventScroll:!0})}ES.back=()=>iC(),ES.sound=aC,ES.hero=e=>cC(p2.findIndex(t=>t.id===e)),ES.level=e=>{X.level=+e,m4(X),sC()},ES.start=()=>vC(),ES.levels=()=>(iC=sC,CS(`<div class="panel wide"><h2>Levels</h2><div class="grid">${t4.map((e,t)=>{let n=t<=X.open;return`<button class="cell ${t===X.at?`on`:``}" ${n?`data-a="go" data-v="${t}"`:`disabled`}><small>${t+1}</small><b>${n?tS(t):`Locked`}</b><em>${X.grades[t]?`CBAS`[X.grades[t]-1]:``}</em></button>`}).join(``)}</div><button class="go main" data-a="back">Back</button></div>`,!0),void 0),ES.gear=e=>lC(e),ES.how=()=>CS(`<div class="panel wide"><h2>Controls</h2>${rC()}<p>A gold flash means you can parry. A red flash means dash or jump away.${uS?``:` A gamepad works too.`}</p><button class="go main" data-a="back">Back</button></div>`,!0),ES.go=e=>{X.at=+e,m4(X),vC()};function lC(e){c9=e;let t=i9.querySelector(`.items`)?.scrollTop??0,n=i9.querySelector(`.gear`)?.dataset.t===e;Q.heroes.forEach((e,t)=>e.show(t===x9()));let r=T2(X.xp),i=w2[r],a=w2[r+1],o=C9(),s=f4(X),c=(e,t,n,r,i,a,o)=>`<button class="item ${i?`on`:``}" ${a?`disabled`:`data-a="${e}" data-v="${t}"`}>${o===void 0?``:`<i style="background:${w9(o)}"></i>`}<b>${n}</b><span>${a||r}</span></button>`,l=e=>e>X.open?`Finish level ${e}`:``,u=e===`dress`?S2.map(e=>c(`wear`,e.id,e.name,e.about,X.outfit===e.id,l(e.from),e.look.clothColor??S9().look.clothColor)):e===`swords`?b2.map(e=>c(`hold`,e.id,e.name,e.about,X.sword===e.id,e.from&&!X.swords.includes(e.id)?`Waiting in level ${e.from}`:``,e.blade?.shine??S9().color)):e===`power`?[c(`learn`,`own`,S9().powerName,`${S9().name}'s own power.`,X.art===`own`,``,S9().color),...C2.map(e=>c(`learn`,e.id,e.name,e.about,X.art===e.id,l(e.from),e.color))]:[`<p>${s} skill ${s===1?`point`:`points`} left. Better grades give more points.</p>`,...Object.keys(E2).map(e=>{let t=X.skills[e],n=e4(t);return`<div class="item skill"><b>${E2[e].name}</b><span>${E2[e].about}</span><u>${Array.from({length:5},(e,n)=>`<i class="${n<t?`on`:``}"></i>`).join(``)}</u><button class="go" ${t>=5||n>s?`disabled`:`data-a="train" data-v="${e}"`}>${t>=5?`Full`:`Train (${n})`}</button></div>`})];iC=oC,CS(`<div class="gear" data-t="${e}" style="--c:${w9(o.color)}"><div class="side"><div class="tabs">${[[`dress`,`Dress`],[`swords`,`Swords`],[`power`,`Powers`],[`skills`,`Skills`]].map(([t,n])=>`<button data-a="gear" data-v="${t}" class="${t===e?`on`:``}">${n}${t===`skills`&&s>0?` <b class="dot">${s}</b>`:``}</button>`).join(``)}</div><div class="items">${u.join(``)}</div><button class="go main" data-a="back">Done</button></div><div class="form"><h2>${i.name}</h2><p>${a?`${X.xp} of ${a.xp} spirit to become ${a.name}`:`The highest form`}</p><div class="bar"><i style="transform:scaleX(${a?(X.xp-i.xp)/(a.xp-i.xp):1})"></i></div></div></div>`),n&&(i9.querySelector(`.items`).scrollTop=t)}var uC=e=>{m4(X),eS(),Q.heroes[x9()].show(!0),lC(c9),Z.play(`whoosh`,.6),i9.querySelector(`[data-v="${e}"]:not([data-a=gear])`)?.focus({preventScroll:!0})};ES.wear=e=>{X.outfit=e,uC(e)},ES.hold=e=>{X.sword=e,uC(e)},ES.learn=e=>{X.art=e,uC(e)},ES.train=e=>{X.skills[e]++,uC(e),Z.play(`good`)};function dC(e,t=Math.min(1,e*3.2)){let n=x9(),r=innerWidth<innerHeight;if(Q.heroes.forEach((r,i)=>{let a=T9[i],o=i===n;fC[i]+=(+!!o-fC[i])*t;let s=a.z-fC[i]*.95,c=u9===`story`?0:fC[i];r.still(c9&&o?c9===`dress`?`fold`:r.hero.hands===`one`?`one`:`two`:u9===`story`&&h9===0&&!o?`fold`:o&&u9===`pick`?r.hero.hands===`one`?`one`:`two`:`fold`,pC+i*.7,a.x,a.y,s,Math.PI+(i-2)*-.1+c*(n-2)*.02+(c9&&o?mC+=e*.55:0),e)}),c9||(mC=0),c9){let e=T9[n],i=e.y+1;Q.point(new a9(e.x-(r?0:.95),i+(r?-.2:.25),e.z-(r?5.6:4.3)),new a9(e.x-(r?0:.95),i-(r?.95:0),e.z),r?50:40,t)}else if(u9===`pick`){let e=T9[n];Q.point(new a9(e.x*.62-.3,4.1,r?66.4:67.7),new a9(e.x*(r?.85:.5),r?3.5:3.6,73),r?58:46,t)}}var fC=[0,0,0,0,0],pC=0,mC=0;function hC(e,t){u9=`story`,_9=e,h9=-1,v9=t,wS(),Y(`#hud`).hidden=Y(`#touch`).hidden=!0,Y(`#story`).hidden=!1,Y(`#story span`).textContent=uS?`Tap to go on`:`Any key to go on, Esc to skip`,gC()}function gC(){h9++,g9=0;let e=_9[h9];if(!e){_C();return}let t=Y(`#story p`);t.textContent=e.text,t.style.animation=`none`,t.offsetWidth,t.style.animation=``,e.first?.()}function _C(){_9=[],Y(`#story`).hidden=!0,v9()}function vC(){(s9=X.at)?TS(yC):function(){c9=``;let e=S9(),t=x9(),n=Q.heroes.filter((e,n)=>n!==t),r=e=>n.forEach(t=>t.fade(e));Z.play(`gong`),hC([{text:`For three hundred years the Crow clan guarded a small flame. While it burned, the valley was safe.`,len:6,run:(e,t)=>{dC(t),Q.point(new a9(3.4-e*.35,4.2,67.4-e*.05),new a9(0,4,73.6),44,Math.min(1,t*2.4))}},{text:`Then the warlord Kurogane came for it, with a thousand torches.`,len:5.2,first:()=>{Q.world.red=1,Z.play(`danger`)},run:(e,t)=>{dC(t),Q.point(new a9(-2.6+e*.12,3.5,70.2),new a9(.4,4.35,73.6),46,Math.min(1,t*2.4))}},{text:`By dawn the clan had vanished. No bodies. No voices. Only feathers.`,len:6,first:()=>Z.play(`feathers`),run:(e,i)=>{if(dC(i),r(Math.min(1,e/2.6)),e<2.6&&Math.random()<.75){let e=n[Math.floor(Math.random()*n.length)];Q.feathers.burst(e.pose[0],e.pose[1],e.pose[2],3,1.4,1.8)}let a=T9[t];Q.point(new a9(a.x*.8+.5,4.15,68.3),new a9(a.x*.75,4.05,73),42,Math.min(1,i*1.6))}},{text:`${e.name} was away that night. Now ${e.name} has come home.`,len:5.2,first:()=>{n.forEach(e=>e.show(!1)),r(0),Q.heroes[t].reset(),Q.world.red=.45,Q.point(new a9(2.1,1.1,3.2),new a9(-.3,.75,-2),40),Z.play(`shrine`)},run:(e,n)=>{Q.heroes[t].still(e<2.6?`kneel`:`fold`,e,0,0,-2,0,n),Q.point(new a9(2.1-e*.3,1.1+e*.05,3.2),new a9(-.2,.75+Math.min(.3,e*.08),-2),40,Math.min(1,n*2))}}],()=>TS(xC))}()}function yC(){let e=c4(s9),t=e.fights[e.fights.length-1].at.z;c9=``,Q.go(e),Q.world.red=e.theme.red,Q.mode=`free`,Q.close=null,Q.heroes.forEach(e=>e.show(!1));for(let e of Q.foes.values())e.show(!1);$=new s3(C9(),g2[X.level],1,e,X.xp),Z.band?.start(nS[s9],.45);let n=t4[s9].intro.length;hC(t4[s9].intro.map((r,i)=>({text:iS(r),len:5.2,first:()=>{Z.play(i?`feathers`:`gong`)},run:(r,a)=>{let o=(i+r/5.2)/n,s=e.fights.at(-1).at,c=s.x+(e.start.x-s.x)*o,l=(s.y??0)*(1-o),u=t+(e.start.z-t)*o;Q.point(new a9(c+5-5*o,l+17-11*o,u-19+9*o),new a9(c,l,u+2),52,i+r<.1?1:Math.min(1,a*4))}})),()=>TS(xC))}function bC(){u9!==`pick`&&$.xp>X.xp&&(X.xp=Math.round($.xp),m4(X))}function xC(){let e=c4(s9);if(bC(),c9=``,l9=0,Q.go(e),eS(),$=new s3(C9(),g2[X.level],Math.floor(Math.random()*1e6)+1,e,X.xp),$.swords=[...X.swords],u9=`play`,d9=!1,f9=p9=y9=b9=0,iw.clear(),s9)for(let e of ow)e.first&&iw.add(e.id);Q.world.red=e.theme.red,Q.setup($,X.hero),wS(),sS.clear(),oS.clear();let t=w9(C9().color);for(let e of[`#en`,`#pads`])Y(e).style.setProperty(`--c`,t);Y(`#me .name`).textContent=S9().name,Y(`#en span`).textContent=`${C9().powerName} ${uS?``:`(E)`}`,Y(`#hud`).hidden=!1,Y(`#touch`).hidden=!uS,Y(`#boss`).hidden=!0,rS(),rw(t4[s9].name),uw(!0)}function SC(){u9!==`play`||d9||$.phase!==`play`||(d9=!0,oS.clear(),cS.clear(),Z.hold(!0),wC())}function CC(){d9=!1,wS(),Z.hold(!1)}function wC(){iC=wC,CS(`<div class="panel wide"><h2>Paused</h2>${rC()}<button class="go main" data-a="resume">Go on</button><div class="row"><button class="go" data-a="sound" style="flex:1">Sound</button><button class="go" data-a="again" style="flex:1">Start again</button><button class="go" data-a="pick" style="flex:1">Change ninja</button></div></div>`,!0)}Y(`#pause`).addEventListener(`click`,()=>d9?CC():SC()),ES.resume=()=>{CC(),yS()},ES.again=()=>{Z.hold(!1),TS(xC)},ES.pick=()=>{Z.hold(!1),TS(oC)},ES.retry=()=>TS(()=>{$.retry();for(let e of Q.foes.values())e.show(!1);Q.foes.clear(),Q.setup($,X.hero),u9=`play`,wS(),sS.clear(),Y(`#touch`).hidden=!uS,rS()});function TC(){TS(()=>{ew(),u9=`story`,c9=``,Q.go(c4(0)),Q.mode=`line`,Q.close=null,Q.world.red=0,eS();for(let e of Q.foes.values())e.show(!1);Q.heroes.forEach(e=>{e.show(!0),e.fade(0),e.reset()}),Z.band?.start(`menu`,.55);let e=(e,t,n)=>(r,i)=>{dC(i),Q.point(new a9(e-r*.25,t,n-r*.12),new a9(0,4,73.6),innerWidth<innerHeight?72:52,Math.min(1,i*2)),Math.random()<i*5&&Q.feathers.burst((Math.random()-.5)*7,7,73,1,.5,-.2)};hC([{text:`Before sunrise they came home. All five of them.`,len:6,first:()=>{dC(t3,1),Q.point(new a9(1.8,3.5,67.8),new a9(0,4,73.6),52),Z.play(`shrine`)},run:e(1.8,3.5,67.8)},{text:`The small flame burns again, and the valley sleeps without fear.`,len:6,run:e(.8,4.3,67.6)},{text:`And if anyone comes for it with a thousand torches, ${S9().name} will be waiting.`,len:6.5,first:()=>Z.play(`gong`),run:e(-1.6,4.6,66.6)}],tw)})}var EC=null;function ew(){if(nw===$)return;nw=$;let e=Math.round($.time),t=Math.max(0,1e3-Math.max(0,e-(s9?260:150))*2-$.hurts*18-$.deaths*150-$.falls*30+$.parries*30+$.takes*40+$.best*4),n=t>1050?4:t>850?3:t>600?2:1,r=e=>`${Math.floor(e/60)}:${`${e%60}`.padStart(2,`0`)}`,i=X.times[s9],a=[],o=X.open;bC(),X.story=!0,X.grades[s9]=Math.max(X.grades[s9],n),(!i||e<i)&&(X.times[s9]=e),X.open=Math.max(X.open,s9+1),EC={grade:n,mmss:r(e),best:i&&e>=i?r(i):``,news:a,at:s9};for(let e of C2)e.from>o&&e.from<=X.open&&(a.push(`New power: ${e.name}`),X.art=e.id);for(let e of S2)e.from>o&&e.from<=X.open&&a.push(`New dress: ${e.name}`);f4(X)>0&&a.push(`${f4(X)} skill ${f4(X)===1?`point`:`points`} to use`),X.at=Math.min(s9+1,t4.length-1),m4(X)}function tw(){ew(),u9=`end`;let e=EC,t=s9===t4.length-1;CS(`<div class="panel"><div class="opt"><h2>${t?`The clan is home`:`Level ${s9+1} done`}</h2><span class="grade">${`CBAS`[e.grade-1]}</span></div><dl><dt>Time${e.best?`, best ${e.best}`:``}</dt><dd>${e.mmss}</dd><dt>Enemies defeated</dt><dd>${$.kills}</dd><dt>Parries</dt><dd>${$.parries}</dd><dt>Longest combo</dt><dd>${$.best}</dd><dt>Form</dt><dd>${w2[T2(X.xp)].name}</dd></dl>${e.news.length?`<ul>${e.news.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``}${t?``:`<button class="go main" data-a="next">Next: ${tS(s9+1)}</button>`}<div class="row"><button class="go" data-a="dressup" style="flex:1">Dress and swords</button><button class="go" data-a="again" style="flex:1">Play again</button><button class="go" data-a="pick" style="flex:1">Menu</button></div></div>`,!0),i9.querySelector(`.go`)?.focus()}var nw=null;ES.next=()=>{X.at=s9+1,m4(X),vC()},ES.dressup=()=>TS(()=>{oC(),lC(`dress`),dC(t3,1)});var rw=(e,t=!1)=>{let n=Y(`#call`);n.textContent=e,n.className=``,n.offsetWidth,n.className=t?`on red`:`on`,b9=-2},iw=new Set,aw=(e,t)=>`<kbd>${uS?t:e}</kbd>`,ow=[{id:`run`,first:1,when:()=>$.time>.6,text:()=>uS?`Drag on the left side to run`:`Run with ${[`W`,`A`,`S`,`D`].map(e=>`<kbd>${e}</kbd>`).join(` `)}`,done:()=>$.hero.z>6},{id:`lock`,when:()=>!!$.lock&&!$.boss,text:()=>`Locked on. Every cut goes to this enemy. ${aw(`Q`,`Lock`)} takes the next one`,done:()=>!1},{id:`rock`,when:()=>!!$.map.rocks?.some(e=>Math.abs(e.y-$.hero.y)<1&&Math.abs(e.z-$.hero.z)<9),text:()=>`Boulders! Watch the red ring, then change sides`,done:()=>!1},{id:`blink`,when:()=>$.map.floors.some(e=>e.blink&&Math.hypot(e.x-$.hero.x,e.z-$.hero.z)<8),text:()=>`These stones come and go. Step on when one appears, leave when it shakes`,done:()=>!1},{id:`ice`,when:()=>$.map.floors.some(e=>e.kind===`ice`&&Math.abs(e.x-$.hero.x)<e.w/2&&Math.abs(e.z-$.hero.z)<e.d/2),text:()=>`Ice. Start early, stop early`,done:()=>!1},{id:`take`,first:1,when:()=>$.hero.z>11&&!$.done[0]&&$.kills===0,text:()=>`He has not seen you. Go close and press ${aw(`J`,`Attack`)} for a silent strike`,done:()=>$.kills>0},{id:`fight`,first:1,when:()=>$.now===1,text:()=>`Keep pressing ${aw(`J`,`Attack`)} for a combo`,done:()=>$.combo>=3||$.done[1]},{id:`parry`,first:1,when:()=>$.now===1&&$.kills>1||$.now===3,text:()=>`Gold flash: tap ${aw(`K`,`Block`)} just before the hit to parry`,done:()=>$.parries>0||$.done[3]},{id:`jump`,first:1,when:()=>$.hero.z>45&&$.hero.z<70,text:()=>`Jump with ${aw(`Space`,`Jump`)}, and again in the air to reach the roofs`,done:()=>$.hero.z>70},{id:`orb`,when:()=>$.orbs.some(e=>e.taken||Math.hypot(e.x-$.hero.x,e.z-$.hero.z)<6&&Math.abs(e.y-$.hero.y)<1.5),text:()=>`Green light: walk into it to heal. At full health it fills your power`,done:()=>$.orbs.some(e=>e.taken)},{id:`power`,first:1,when:()=>$.hero.energy>=100,text:()=>`Your power is ready. Press ${aw(`E`,`Power`)}`,done:()=>$.hero.act===`power`},{id:`fire`,first:1,when:()=>$.hero.x<-18&&$.hero.x>-32,text:()=>`Wait for the flames to drop, or dash through with ${aw(`L`,`Dash`)}`,done:()=>$.hero.x<-32},{id:`red`,first:1,when:()=>$.foes.some(e=>e.red&&(e.act===`heavy`||e.act===`charge`)),text:()=>`Red flash: a block will not hold. Dash with ${aw(`L`,`Dash`)}`,done:()=>$.hero.act===`dash`&&$.foes.some(e=>e.red)},{id:`sword`,when:()=>$.map.swords.some(e=>!$.swords.includes(e.id)&&Math.hypot(e.x-$.hero.x,e.z-$.hero.z)<9),text:()=>`A lost sword. Walk into the light to take it`,done:()=>!1},{id:`shield`,when:()=>s9===2&&$.foes.some(e=>e.awake&&e.kind===`guard`&&e.hp>0),text:()=>`Shields stop cuts from the front. The last blow of a combo breaks them, or go round`,done:()=>$.kills>2},{id:`tip`,when:()=>$.now>=0&&!!$.boss&&$.boss.hp>0,text:()=>$.boss?.foe?.tip??``,done:()=>!$.boss||$.boss.hp<=0}],sw=1,cw=0,lw=(e,t)=>{Y(e).style.transform=`scaleX(${Math.max(0,Math.min(1,t))})`};function uw(e=!1){let t=$.hero,n=t.hp/t.max;(n!==sw||e)&&(lw(`#hp i`,n),lw(`#hp u`,n),Y(`#hp`).classList.toggle(`low`,n<.3),sw=n),lw(`#en i`,t.energy/100);let r=t.energy>=100;Y(`#en`).classList.toggle(`full`,r),Y(`#pads [data-k=power]`).classList.toggle(`ready`,r);{let e=$.map.tasks?.find(e=>!$.open.has(e.lock)),t=e?[...e.lock.need].length:0,n=!e||$.now>=0?``:$.has_(e.lock.need)?`Go to the gate`:e.text+(t>1?`  ${[...e.lock.need].filter(e=>$.have.has(e)).length}/${t}`:``),r=Y(`#task`);r.dataset.t!==n&&(r.dataset.t=r.textContent=n,r.hidden=!n)}if($.combo!==cw){let e=Y(`#combo`);e.classList.toggle(`on`,$.combo>1),$.combo>1&&(e.innerHTML=`<b>${$.combo}</b>hits`,e.classList.remove(`hit`),e.offsetWidth,e.classList.add(`hit`)),cw=$.combo}let i=$.boss;if(i&&i.hp>0){Y(`#boss`).hidden=!1,Y(`#boss b`).textContent=i.foe.name;let e=$.foes.filter(e=>e.big&&!e.fake),t=e.reduce((e,t)=>e+Math.max(0,t.hp),0)/e.reduce((e,t)=>e+t.max,0);lw(`#boss i`,t),lw(`#boss u`,t)}else(!i||$.now<0)&&(Y(`#boss`).hidden=!0)}var dw=(e,t)=>{(p9<=0||t<m9)&&(p9=e,m9=t)},fw=0,pw=0;function mw(){bC(),eS(),$.refit(C9()),Q.me.show(!0);let e=w9(C9().color);for(let t of[`#en`,`#pads`])Y(t).style.setProperty(`--c`,e)}function hw(){let e=$.hero.hero;for(let t of $.events)switch(t.type){case`cut`:Z.play(`whoosh`,t.power*.5),t.id===0&&$.hero.combo>=2&&Z.voice(e.voice,$.hero.combo===3?`heavy`:`light`);break;case`hit`:Z.play(`slice`,t.power);break;case`die`:Z.play(`feathers`),Z.voice($.foes.find(e=>e.id===t.id)?.foe?.voice??.8,`pain`);break;case`take`:Z.play(`slice`,1),dw(.55,.35);break;case`parry`:Z.play(`parry`),dw(.32,.3);break;case`block`:Z.play(`clash`);break;case`hurt`:Z.play(`slice`,.7),Z.voice(e.voice,`pain`),Y(`#hurt`).style.opacity=`1`,setTimeout(()=>{Y(`#hurt`).style.opacity=`0`},90);break;case`land`:t.power>4&&Z.play(`land`,t.power/9);break;case`warn`:Z.play(t.power?`danger`:`warn`);break;case`dodge`:Z.play(`dodge`),dw(.4,.35);break;case`power`:Z.play(`power`),Z.voice(e.voice,`heavy`),dw(.5,.6);break;case`jump`:case`dash`:case`arrow`:case`burst`:case`warp`:case`orb`:case`slam`:case`crash`:case`fall`:case`gate`:Z.play(t.type),t.type===`gate`&&!fw&&rw(s9?`The way is open`:`The gate is open`),t.type===`fall`&&TS(()=>{});break;case`shrine`:Z.play(`shrine`),rw(`Shrine lit`);break;case`roar`:Z.voice(.5,`roar`),Z.play(`slam`,.6);break;case`boss`:Z.play(`gong`),rw($.boss.foe.name,!0),iw.delete(`tip`),Z.band?.start(s9===t4.length-1?`lord`:`boss`,.5);break;case`evolve`:Z.play(`evolve`),rw(`Evolved: ${w2[t.power].name}`),l9=1.25;break;case`sword`:{let e=$.swords[$.swords.length-1];X.swords=[...$.swords],X.sword=e,m4(X),Z.play(`gong`),Z.play(`orb`),rw(b2.find(t=>t.id===e).name),l9=.35;break}case`freed`:{fw=2;let e=h2(X.hero)[t.power];Z.play(`shrine`),rw(`${e.name} is free`);break}case`bolt`:case`strike`:Z.play(`thunder`);break;case`gas`:Z.play(`gas`);break;case`split`:Z.play(`warp`);break;case`key`:Z.play(`gong`),Z.play(`good`),rw(`You found the key`);break;case`switch`:Z.play($.map.switches?.[0]?.kind===`bell`?`gong`:`clash`),Z.play(`good`);break;case`wrong`:Z.play(`danger`),rw(`Wrong order. Start again`,!0);break;case`warped`:Z.play(`burst`);break;case`tick`:case`lock`:Z.play(`click`);break;case`shut`:{let e=$.map.tasks?.find(e=>e.lock===$.map.walls[t.power]);Z.play(`bad`),rw(e?`It is locked`:`Win the fight first`);break}case`wave`:Z.play(`whoosh`,1);break;case`last`:if(t.power){dw(2.6,.22),Z.play(`gong`);let e=$.boss;e&&(Q.close=e,pw=2.7)}else $.kills>1&&dw(.7,.35);rS();break;case`over`:Z.band?.start(`menu`,.3),dw(1.4,.3);break;case`won`:Z.band?.start(`menu`,.45)}$.now>=0&&!$.boss&&$.phase===`play`&&Z.band?.start(`fight`,.46)}var gw=()=>Q.resize(innerWidth,innerHeight);addEventListener(`resize`,gw),gw();var _w=performance.now();function vw(e){(u9!==`play`||d9)&&bS(),requestAnimationFrame(vw);let t=e-_w,n=Math.min(.05,t/1e3);if(_w=e,pC+=n,Z.band?.tick(),u9===`pick`)dC(n);else if(u9===`story`){g9+=n;let e=_9[h9];e&&(e.run(g9,n),g9>e.len&&gC())}else if(u9===`play`&&!d9){p9>0&&(p9-=n);let e=p9>0?m9+(1-m9)*Math.max(0,1-p9/.22):1;f9+=n*e;let t=function(){let e=e=>{for(let t of oS)if(aS[t]===e)return 1;return 0},t=e(`r`)-e(`l`)+dS.x,n=e(`u`)-e(`d`)+dS.y,r=!!e(`block`)||cS.has(`block`),i=navigator.getGamepads?.().find(e=>e?.connected&&e.mapping===`standard`);if(i){let e=i.axes[0]??0,a=i.axes[1]??0;Math.hypot(e,a)>.25&&(t+=e,n-=a),r||=!!i.buttons[4]?.pressed||!!i.buttons[6]?.pressed;for(let[e,t]of[[2,`attack`],[0,`jump`],[1,`dash`],[5,`dash`],[3,`power`],[7,`attack`],[11,`lock`]])i.buttons[e]?.pressed?lS.has(e)||(lS.add(e),sS.add(t),Z.unlock()):lS.delete(e);i.buttons[9]?.pressed?lS.has(9)||(lS.add(9),SC()):lS.delete(9)}SS&&sS.has(`dash`)&&(t=SS.x,n=SS.y),SS=null;let a=Math.max(1,Math.hypot(t,n));t/=a,n/=a;let o=Q.forward,s=Math.sin(o),c=Math.cos(o),l={x:s*n-c*t,z:c*n+s*t,block:r};for(let e of sS)e!==`block`&&(l[e]=!0);return sS.clear(),l}(),r=!0;if(f9<.016666666666666666)for(let e of[`attack`,`jump`,`dash`,`power`,`lock`])t[e]&&sS.add(e);for(;f9>=t3;)$.step(r?t:{x:t.x,z:t.z,block:t.block}),r=!1,Q.step(t3),hw(),f9-=t3,fw>0&&(fw-=t3),l9>0&&(l9-=.016666666666666666)<=0&&mw();Q.between(f9/t3),pw>0&&(pw-=n)<=0&&$.phase===`play`&&(Q.close=null),function(e){let t=Y(`#hint`),n=ow.find(e=>!iw.has(e.id)&&e.when());b9=n||b9<0?b9+e:0,n&&(n.done()||b9>11)&&(iw.add(n.id),b9=0);let r=n&&!iw.has(n.id)&&b9>.4&&$.phase===`play`;if(r){let e=n.text();t.dataset.t!==e&&(t.dataset.t=e,t.innerHTML=e)}t.hidden=!r}(n),uw(),Z.heart($.hero.hp>0&&$.hero.hp<$.hero.max*.3,n),$.phase===`over`&&(y9+=n)>2.2&&(y9=0,u9=`end`,Y(`#touch`).hidden=!0,CS(`<div class="panel"><h2>The flame is not out yet</h2><p>You go on from the last shrine with full health.</p><button class="go main" data-a="retry">Stand up</button><button class="go" data-a="pick">Change ninja</button></div>`,!0),i9.querySelector(`.main`).focus()),$.phase===`won`&&(y9+=n)>4.2&&(y9=0,Q.close=null,function(){let e=Q.me,t=t4[s9].end.map(iS);Y(`#boss`).hidden=!0,hC(t.map((n,r)=>({text:n,len:5.5,first:()=>{r?Z.play(`gong`):(Q.mode=`free`,Q.feathers.burst($.hero.x+.6,$.hero.y+2.4,$.hero.z,14,.8,.4))},run:(n,i)=>{if(function(e,t,n,r,i){let a=$.hero;n.act(a,t);let o=$.boss??a,s=Math.atan2(o.x-a.x,o.z-a.z),c=s+.95+e*.045,l=Math.min(.6,1.5/Math.max(.1,Math.hypot(o.x-a.x,o.z-a.z))),u=a.x+(o.x-a.x)*l,d=a.z+(o.z-a.z)*l;a.h+=Math.atan2(Math.sin(s-a.h),Math.cos(s-a.h))*Math.min(1,t*3),Q.point(new a9(u+Math.sin(c)*(r+.9),a.y+.9+i,d+Math.cos(c)*(r+.9)),new a9(u,a.y+.95,d),46,Math.min(1,t*2)),a.t+=t,a.act!==`win`&&a.set(`win`)}(n+r*5,i,e,r%2?2.9:3.5,r%2?.7:1.1),r<t.length-1)return;let a=$.boss,o=a&&Q.foes.get(a.id);a&&o&&(o.fade(Math.min(1,n/2)),n<2&&Math.random()<.6&&Q.feathers.burst(a.x,a.y+.4,a.z,3,1.6,2.2))}})),s9===t4.length-1?TC:tw)}())}Z.mood(u9!==`pick`&&c4(s9).theme.flames?1:0,0,!d9),d9||Q.frame(n,u9===`play`&&p9>0?.4:1),u9===`play`&&!d9&&!document.hidden&&Q.pace(t,gw),Q.render()}eS(),Q.warm(),oC(),Q.point(new a9(0,4,67.5),new a9(0,3.6,73),46);var yw=()=>{Z.unlock(),u9===`pick`?Z.band?.start(`menu`,.5):rS()};addEventListener(`pointerdown`,yw,{once:!0}),addEventListener(`keydown`,yw,{once:!0}),requestAnimationFrame(vw),Y(`#load`).style.opacity=`0`,Y(`#load`).style.pointerEvents=`none`,setTimeout(()=>Y(`#load`).remove(),900);