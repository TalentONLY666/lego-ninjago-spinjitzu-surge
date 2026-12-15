var hh=Object.defineProperty;var dh=(a,t,e)=>t in a?hh(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var _=(a,t,e)=>dh(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mr="170",uh=0,Gr=1,fh=2,fc=1,pc=2,Ti=3,tn=0,Ve=1,Pe=2,Di=0,Hn=1,Li=2,Hr=3,Vr=4,ph=5,fn=100,mh=101,gh=102,vh=103,_h=104,xh=200,Mh=201,yh=202,bh=203,bo=204,So=205,Sh=206,wh=207,Th=208,Eh=209,Ch=210,Ah=211,Rh=212,Ph=213,Dh=214,wo=0,To=1,Eo=2,$n=3,Co=4,Ao=5,Ro=6,Po=7,mc=0,Lh=1,kh=2,Ki=0,gc=1,vc=2,_c=3,gr=4,Ih=5,xc=6,Mc=7,yc=300,jn=301,qn=302,Do=303,Lo=304,Ra=306,Ss=1e3,Ai=1001,ko=1002,We=1003,zh=1004,Ps=1005,oi=1006,Ia=1007,Yi=1008,Ni=1009,bc=1010,Sc=1011,ws=1012,vr=1013,vn=1014,pi=1015,ki=1016,_r=1017,xr=1018,Yn=1020,wc=35902,Tc=1021,Ec=1022,ri=1023,Cc=1024,Ac=1025,Vn=1026,Zn=1027,Mr=1028,yr=1029,Rc=1030,br=1031,Sr=1033,ua=33776,fa=33777,pa=33778,ma=33779,Io=35840,zo=35841,Uo=35842,No=35843,Fo=36196,Bo=37492,Oo=37496,Go=37808,Ho=37809,Vo=37810,Wo=37811,Xo=37812,$o=37813,jo=37814,qo=37815,Yo=37816,Zo=37817,Ko=37818,Jo=37819,Qo=37820,tr=37821,ga=36492,er=36494,ir=36495,Pc=36283,nr=36284,sr=36285,ar=36286,Uh=3200,Nh=3201,Dc=0,Fh=1,Ei="",Ye="srgb",es="srgb-linear",Pa="linear",ie="srgb",bn=7680,Wr=519,Bh=512,Oh=513,Gh=514,Lc=515,Hh=516,Vh=517,Wh=518,Xh=519,or=35044,va=35048,Xr="300 es",Ri=2e3,xa=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],za=Math.PI/180,rr=180/Math.PI;function Ji(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[a&255]+Le[a>>8&255]+Le[a>>16&255]+Le[a>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function He(a,t,e){return Math.max(t,Math.min(e,a))}function $h(a,t){return(a%t+t)%t}function Ua(a,t,e){return(1-e)*a+e*t}function fi(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ae(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,i,n,s,o,r,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],y=n[1],x=n[4],M=n[7],E=n[2],C=n[5],A=n[8];return s[0]=o*v+r*y+l*E,s[3]=o*m+r*x+l*C,s[6]=o*p+r*M+l*A,s[1]=c*v+h*y+d*E,s[4]=c*m+h*x+d*C,s[7]=c*p+h*M+d*A,s[2]=u*v+f*y+g*E,s[5]=u*m+f*x+g*C,s[8]=u*p+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*s,f=c*s-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(r*i-n*o)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-r*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new Gt;function kc(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ma(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function jh(){const a=Ma("canvas");return a.style.display="block",a}const $r={};function Ms(a){a in $r||($r[a]=!0,console.warn(a))}function qh(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Yh(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zh(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:es,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(a.r=Ii(a.r),a.g=Ii(a.g),a.b=Ii(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(a.r=Wn(a.r),a.g=Wn(a.g),a.b=Wn(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ei?Pa:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Ii(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Wn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const jr=[.64,.33,.3,.6,.15,.06],qr=[.2126,.7152,.0722],Yr=[.3127,.329],Zr=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kr=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[es]:{primaries:jr,whitePoint:Yr,transfer:Pa,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:qr,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:jr,whitePoint:Yr,transfer:ie,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:qr,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Sn;class Kh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sn===void 0&&(Sn=Ma("canvas")),Sn.width=t.width,Sn.height=t.height;const i=Sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ii(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jh=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(Fa(n[o].image)):s.push(Fa(n[o]))}else s=Fa(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Fa(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Kh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class ze extends is{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=Ai,n=Ai,s=oi,o=Yi,r=ri,l=Ni,c=ze.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ji(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=yc;ze.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,n=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(f+1)/2,E=(p+1)/2,C=(h+u)/4,A=(d+v)/4,R=(g+m)/4;return x>M&&x>E?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=C/i,s=A/i):M>E?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=C/n,s=R/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=A/s,n=R/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class td extends is{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new ze(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ic(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends td{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zc extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-r;const p=l*u+c*f+h*g+d*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),C=Math.atan2(E,p*y);m=Math.sin(m*C)/E,r=Math.sin(r*C)/E}const M=r*y;if(l=l*m+u*M,c=c*m+f*M,h=h*m+g*M,d=d*m+v*M,m===1-r){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=r*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-r*f,t[e+2]=c*g+h*f+r*u-l*d,t[e+3]=h*g-r*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),d=r(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>d){const f=2*Math.sqrt(1+i-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new I,Jr=new Es;class _n{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(s,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ds.copy(i.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ls.subVectors(this.max,ls),wn.subVectors(t.a,ls),Tn.subVectors(t.b,ls),En.subVectors(t.c,ls),Gi.subVectors(Tn,wn),Hi.subVectors(En,Tn),nn.subVectors(wn,En);let e=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-nn.z,nn.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,nn.z,0,-nn.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-nn.y,nn.x,0];return!Oa(e,wn,Tn,En,Ls)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,wn,Tn,En,Ls))?!1:(ks.crossVectors(Gi,Hi),e=[ks.x,ks.y,ks.z],Oa(e,wn,Tn,En,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new I,new I,new I,new I,new I,new I,new I,new I],ii=new I,Ds=new _n,wn=new I,Tn=new I,En=new I,Gi=new I,Hi=new I,nn=new I,ls=new I,Ls=new I,ks=new I,sn=new I;function Oa(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){sn.fromArray(a,s);const r=n.x*Math.abs(sn.x)+n.y*Math.abs(sn.y)+n.z*Math.abs(sn.z),l=t.dot(sn),c=e.dot(sn),h=i.dot(sn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const id=new _n,cs=new I,Ga=new I;class ns{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):id.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(cs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Ga)),this.expandByPoint(cs.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new I,Ha=new I,Is=new I,Vi=new I,Va=new I,zs=new I,Wa=new I;class Uc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ha.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Ha);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Is),r=Vi.dot(this.direction),l=-Vi.dot(Is),c=Vi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-r,u=o*r-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+r)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+r)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ha).addScaledVector(Is,u),f}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),n=yi.dot(yi)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,n,s){Va.subVectors(e,t),zs.subVectors(i,t),Wa.crossVectors(Va,zs);let o=this.direction.dot(Wa),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Vi.subVectors(this.origin,t);const l=r*this.direction.dot(zs.crossVectors(Vi,zs));if(l<0)return null;const c=r*this.direction.dot(Va.cross(Vi));if(c<0||l+c>o)return null;const h=-r*Vi.dot(Wa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m)}set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Cn.setFromMatrixColumn(t,0).length(),s=1/Cn.setFromMatrixColumn(t,1).length(),o=1/Cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=r*h,v=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-g,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*r,e[4]=-o*d,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*h,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=r*h,v=r*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=r*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,sd)}lookAt(t,e,i){const n=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Wi.crossVectors(i,$e),Wi.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Wi.crossVectors(i,$e)),Wi.normalize(),Us.crossVectors($e,Wi),n[0]=Wi.x,n[4]=Us.x,n[8]=$e.x,n[1]=Wi.y,n[5]=Us.y,n[9]=$e.y,n[2]=Wi.z,n[6]=Us.z,n[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],x=i[7],M=i[11],E=i[15],C=n[0],A=n[4],R=n[8],w=n[12],b=n[1],D=n[5],O=n[9],H=n[13],q=n[2],Y=n[6],z=n[10],V=n[14],B=n[3],et=n[7],ot=n[11],ft=n[15];return s[0]=o*C+r*b+l*q+c*B,s[4]=o*A+r*D+l*Y+c*et,s[8]=o*R+r*O+l*z+c*ot,s[12]=o*w+r*H+l*V+c*ft,s[1]=h*C+d*b+u*q+f*B,s[5]=h*A+d*D+u*Y+f*et,s[9]=h*R+d*O+u*z+f*ot,s[13]=h*w+d*H+u*V+f*ft,s[2]=g*C+v*b+m*q+p*B,s[6]=g*A+v*D+m*Y+p*et,s[10]=g*R+v*O+m*z+p*ot,s[14]=g*w+v*H+m*V+p*ft,s[3]=y*C+x*b+M*q+E*B,s[7]=y*A+x*D+M*Y+E*et,s[11]=y*R+x*O+M*z+E*ot,s[15]=y*w+x*H+M*V+E*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-n*c*d-s*r*u+i*c*u+n*r*f-i*l*f)+v*(+e*l*f-e*c*u+s*o*u-n*o*f+n*c*h-s*l*h)+m*(+e*c*d-e*r*f-s*o*d+i*o*f+s*r*h-i*c*h)+p*(-n*r*h-e*l*d+e*r*u+n*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*c-v*u*c+v*l*f-r*m*f-d*l*p+r*u*p,x=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,M=h*v*c-g*d*c+g*r*f-o*v*f-h*r*p+o*d*p,E=g*d*l-h*v*l-g*r*u+o*v*u+h*r*m-o*d*m,C=e*y+i*x+n*M+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=y*A,t[1]=(v*u*s-d*m*s-v*n*f+i*m*f+d*n*p-i*u*p)*A,t[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*p+i*l*p)*A,t[3]=(d*l*s-r*u*s-d*n*c+i*u*c+r*n*f-i*l*f)*A,t[4]=x*A,t[5]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*A,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*f+e*l*f)*A,t[8]=M*A,t[9]=(g*d*s-h*v*s-g*i*f+e*v*f+h*i*p-e*d*p)*A,t[10]=(o*v*s-g*r*s+g*i*c-e*v*c-o*i*p+e*r*p)*A,t[11]=(h*r*s-o*d*s-h*i*c+e*d*c+o*i*f-e*r*f)*A,t[12]=E*A,t[13]=(h*v*n-g*d*n+g*i*u-e*v*u-h*i*m+e*d*m)*A,t[14]=(g*r*n-o*v*n-g*i*l+e*v*l+o*i*m-e*r*m)*A,t[15]=(o*d*n-h*r*n+h*i*l-e*d*l-o*i*u+e*r*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,d=r+r,u=s*c,f=s*h,g=s*d,v=o*h,m=o*d,p=r*d,y=l*c,x=l*h,M=l*d,E=i.x,C=i.y,A=i.z;return n[0]=(1-(v+p))*E,n[1]=(f+M)*E,n[2]=(g-x)*E,n[3]=0,n[4]=(f-M)*C,n[5]=(1-(u+p))*C,n[6]=(m+y)*C,n[7]=0,n[8]=(g+x)*A,n[9]=(m-y)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Cn.set(n[0],n[1],n[2]).length();const o=Cn.set(n[4],n[5],n[6]).length(),r=Cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],ni.copy(this);const c=1/s,h=1/o,d=1/r;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,n,s,o,r=Ri){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(r===Ri)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===xa)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=Ri){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-s),u=(e+t)*c,f=(i+n)*h;let g,v;if(r===Ri)g=(o+s)*d,v=-2*d;else if(r===xa)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Cn=new I,ni=new oe,nd=new I(0,0,0),sd=new I(1,1,1),Wi=new I,Us=new I,$e=new I,Qr=new oe,tl=new Es;class ci{constructor(t=0,e=0,i=0,n=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(He(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qr,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const el=new I,An=new Es,bi=new oe,Ns=new I,hs=new I,od=new I,rd=new Es,il=new I(1,0,0),nl=new I(0,1,0),sl=new I(0,0,1),al={type:"added"},ld={type:"removed"},Rn={type:"childadded",child:null},Xa={type:"childremoved",child:null};class Me extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new I,e=new ci,i=new Es,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new Gt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(nl,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(nl,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ns.copy(t):Ns.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(hs,Ns,this.up):bi.lookAt(Ns,hs,this.up),this.quaternion.setFromRotationMatrix(bi),n&&(bi.extractRotation(n.matrixWorld),An.setFromRotationMatrix(bi),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(al),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(al),Rn.child=t,this.dispatchEvent(Rn),Rn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Me.DEFAULT_UP=new I(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new I,Si=new I,$a=new I,wi=new I,Pn=new I,Dn=new I,ol=new I,ja=new I,qa=new I,Ya=new I,Za=new me,Ka=new me,Ja=new me;class Qe{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),si.subVectors(t,e),n.cross(si);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){si.subVectors(n,e),Si.subVectors(i,e),$a.subVectors(t,e);const o=si.dot(si),r=si.dot(Si),l=si.dot($a),c=Si.dot(Si),h=Si.dot($a),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,g=(o*h-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(r,wi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Za.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),Za.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,i),Ja.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Za,s.x),o.addScaledVector(Ka,s.y),o.addScaledVector(Ja,s.z),o}static isFrontFacing(t,e,i,n){return si.subVectors(i,e),Si.subVectors(t,e),si.cross(Si).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),si.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Qe.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;Pn.subVectors(n,i),Dn.subVectors(s,i),ja.subVectors(t,i);const l=Pn.dot(ja),c=Dn.dot(ja);if(l<=0&&c<=0)return e.copy(i);qa.subVectors(t,n);const h=Pn.dot(qa),d=Dn.dot(qa);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Pn,o);Ya.subVectors(t,s);const f=Pn.dot(Ya),g=Dn.dot(Ya);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(Dn,r);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ol.subVectors(s,n),r=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(ol,r);const p=1/(m+v+u);return o=v*p,r=u*p,e.copy(i).addScaledVector(Pn,o).addScaledVector(Dn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Qa(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=$h(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Qa(o,s,t+1/3),this.g=Qa(o,s,t),this.b=Qa(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ye){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const i=Fc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Zt.fromWorkingColorSpace(ke.copy(this),t),Math.round(He(ke.r*255,0,255))*65536+Math.round(He(ke.g*255,0,255))*256+Math.round(He(ke.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ke.copy(this),e);const i=ke.r,n=ke.g,s=ke.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ye){Zt.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,n=ke.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Fs);const i=Ua(Xi.h,Fs.h,e),n=Ua(Xi.s,Fs.s,e),s=Ua(Xi.l,Fs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new zt;zt.NAMES=Fc;let cd=0;class xn extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ji(),this.name="",this.blending=Hn,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=$n,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bn,this.stencilZFail=bn,this.stencilZPass=bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hn&&(i.blending=this.blending),this.side!==tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bo&&(i.blendSrc=this.blendSrc),this.blendDst!==So&&(i.blendDst=this.blendDst),this.blendEquation!==fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$n&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fe extends xn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new I,Bs=new At;class Be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=or,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==or&&(t.usage=this.usage),t}}class Bc extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Oc extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let hd=0;const Ke=new oe,to=new Me,Ln=new I,je=new _n,ds=new _n,Se=new I;class Te extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kc(t)?Oc:Bc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,i){return Ke.makeTranslation(t,e,i),this.applyMatrix4(Ke),this}scale(t,e,i){return Ke.makeScale(t,e,i),this.applyMatrix4(Ke),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ln).negate(),this.translate(Ln.x,Ln.y,Ln.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(je.min,ds.min),je.expandByPoint(Se),Se.addVectors(je.max,ds.max),je.expandByPoint(Se)):(je.expandByPoint(ds.min),je.expandByPoint(ds.max))}je.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Se.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Se));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Se.fromBufferAttribute(r,c),l&&(Ln.fromBufferAttribute(t,c),Se.add(Ln)),n=Math.max(n,i.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new I,l[R]=new I;const c=new I,h=new I,d=new I,u=new At,f=new At,g=new At,v=new I,m=new I;function p(R,w,b){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,b),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),r[R].add(v),r[w].add(v),r[b].add(v),l[R].add(m),l[w].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){const b=y[R],D=b.start,O=b.count;for(let H=D,q=D+O;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new I,M=new I,E=new I,C=new I;function A(R){E.fromBufferAttribute(n,R),C.copy(E);const w=r[R];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),M.crossVectors(C,w);const D=M.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,w=y.length;R<w;++R){const b=y[R],D=b.start,O=b.count;for(let H=D,q=D+O;H<q;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new I,s=new I,o=new I,r=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rl=new oe,an=new Uc,Os=new ns,ll=new I,Gs=new I,Hs=new I,Vs=new I,eo=new I,Ws=new I,cl=new I,Xs=new I;class F extends Me{constructor(t=new Te,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){Ws.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],d=s[l];h!==0&&(eo.fromBufferAttribute(d,t),o?Ws.addScaledVector(eo,h):Ws.addScaledVector(eo.sub(e),h))}e.add(Ws)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(s),an.copy(t.ray).recast(t.near),!(Os.containsPoint(an.origin)===!1&&(an.intersectSphere(Os,ll)===null||an.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(rl.copy(s).invert(),an.copy(t.ray).applyMatrix4(rl),!(i.boundingBox!==null&&an.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,an)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=x;M<E;M+=3){const C=r.getX(M),A=r.getX(M+1),R=r.getX(M+2);n=$s(this,p,t,i,c,h,d,C,A,R),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=r.getX(m),x=r.getX(m+1),M=r.getX(m+2);n=$s(this,o,t,i,c,h,d,y,x,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,E=x;M<E;M+=3){const C=M,A=M+1,R=M+2;n=$s(this,p,t,i,c,h,d,C,A,R),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,M=m+2;n=$s(this,o,t,i,c,h,d,y,x,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function dd(a,t,e,i,n,s,o,r){let l;if(t.side===Ve?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===tn,r),l===null)return null;Xs.copy(r),Xs.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Xs);return c<e.near||c>e.far?null:{distance:c,point:Xs.clone(),object:a}}function $s(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,Gs),a.getVertexPosition(l,Hs),a.getVertexPosition(c,Vs);const h=dd(a,t,e,i,Gs,Hs,Vs,cl);if(h){const d=new I;Qe.getBarycoord(cl,Gs,Hs,Vs,d),n&&(h.uv=Qe.getInterpolatedAttribute(n,r,l,c,d,new At)),s&&(h.uv1=Qe.getInterpolatedAttribute(s,r,l,c,d,new At)),o&&(h.normal=Qe.getInterpolatedAttribute(o,r,l,c,d,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new I,materialIndex:0};Qe.getNormal(Gs,Hs,Vs,u.normal),h.face=u,h.barycoord=d}return h}class Dt extends Te{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(v,m,p,y,x,M,E,C,A,R,w){const b=M/A,D=E/R,O=M/2,H=E/2,q=C/2,Y=A+1,z=R+1;let V=0,B=0;const et=new I;for(let ot=0;ot<z;ot++){const ft=ot*D-H;for(let yt=0;yt<Y;yt++){const jt=yt*b-O;et[v]=jt*y,et[m]=ft*x,et[p]=q,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=C>0?1:-1,h.push(et.x,et.y,et.z),d.push(yt/A),d.push(1-ot/R),V+=1}}for(let ot=0;ot<R;ot++)for(let ft=0;ft<A;ft++){const yt=u+ft+Y*ot,jt=u+ft+Y*(ot+1),$=u+(ft+1)+Y*(ot+1),Q=u+(ft+1)+Y*ot;l.push(yt,jt,Q),l.push(jt,$,Q),B+=6}r.addGroup(f,B,w),f+=B,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Kn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ne(a){const t={};for(let e=0;e<a.length;e++){const i=Kn(a[e]);for(const n in i)t[n]=i[n]}return t}function ud(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Gc(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Ts={clone:Kn,merge:Ne};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends xn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hc extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new I,hl=new At,dl=new At;class Je extends Hc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,hl,dl),e.subVectors(dl,hl)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const kn=-90,In=1;class md extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Je(kn,In,t,e);n.layers=this.layers,this.add(n);const s=new Je(kn,In,t,e);s.layers=this.layers,this.add(s);const o=new Je(kn,In,t,e);o.layers=this.layers,this.add(o);const r=new Je(kn,In,t,e);r.layers=this.layers,this.add(r);const l=new Je(kn,In,t,e);l.layers=this.layers,this.add(l);const c=new Je(kn,In,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vc extends ze{constructor(t,e,i,n,s,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:jn,super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gd extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Dt(5,5,5),s=new Ie({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:Di});s.uniforms.tEquirect.value=e;const o=new F(n,s),r=e.minFilter;return e.minFilter===Yi&&(e.minFilter=oi),new md(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const io=new I,vd=new I,_d=new Gt;class hn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=io.subVectors(i,e).cross(vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(io),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||_d.getNormalMatrix(t),n=this.coplanarPoint(io).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const on=new ns,js=new I;class wr{constructor(t=new hn,e=new hn,i=new hn,n=new hn,s=new hn,o=new hn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){const i=this.planes,n=t.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],y=n[13],x=n[14],M=n[15];if(i[0].setComponents(l-s,u-c,m-f,M-p).normalize(),i[1].setComponents(l+s,u+c,m+f,M+p).normalize(),i[2].setComponents(l+o,u+h,m+g,M+y).normalize(),i[3].setComponents(l-o,u-h,m-g,M-y).normalize(),i[4].setComponents(l-r,u-d,m-v,M-x).normalize(),e===Ri)i[5].setComponents(l+r,u+d,m+v,M+x).normalize();else if(e===xa)i[5].setComponents(r,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(t){return on.center.set(0,0,0),on.radius=.7071067811865476,on.applyMatrix4(t.matrixWorld),this.intersectsSphere(on)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(js.x=n.normal.x>0?t.max.x:t.min.x,js.y=n.normal.y>0?t.max.y:t.min.y,js.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wc(){let a=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function xd(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}class Ge extends Te{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,d=t/r,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*u-o;for(let x=0;x<c;x++){const M=x*d-s;g.push(M,-y,0),v.push(0,0,1),m.push(x/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<r;y++){const x=y+c*p,M=y+c*(p+1),E=y+1+c*(p+1),C=y+1+c*p;f.push(x,M,C),f.push(M,E,C)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ou=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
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
}`,lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,du=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,uu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_u=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Su=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Au=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ru=`#if defined( USE_POINTS_UV )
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
#endif`,Pu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Du=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ku=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`#ifdef USE_MORPHTARGETS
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
#endif`,Uu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hu=`#ifdef USE_NORMALMAP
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
#endif`,Vu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$u=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ku=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ju=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,af=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Cf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Af=`#define DISTANCE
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
}`,Rf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,zf=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ff=`#define MATCAP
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
}`,Bf=`#define MATCAP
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
}`,Of=`#define NORMAL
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
}`,Gf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hf=`#define PHONG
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
}`,Vf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,$f=`#define TOON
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
}`,jf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qf=`uniform float size;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,Kf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Md,alphahash_pars_fragment:yd,alphamap_fragment:bd,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:Td,aomap_fragment:Ed,aomap_pars_fragment:Cd,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Pd,beginnormal_vertex:Dd,bsdfs:Ld,iridescence_fragment:kd,bumpmap_pars_fragment:Id,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:Bd,color_pars_fragment:Od,color_pars_vertex:Gd,color_vertex:Hd,common:Vd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:$d,displacementmap_vertex:jd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:Zd,colorspace_pars_fragment:Kd,envmap_fragment:Jd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:tu,envmap_pars_vertex:eu,envmap_physical_pars_fragment:uu,envmap_vertex:iu,fog_vertex:nu,fog_pars_vertex:su,fog_fragment:au,fog_pars_fragment:ou,gradientmap_pars_fragment:ru,lightmap_pars_fragment:lu,lights_lambert_fragment:cu,lights_lambert_pars_fragment:hu,lights_pars_begin:du,lights_toon_fragment:fu,lights_toon_pars_fragment:pu,lights_phong_fragment:mu,lights_phong_pars_fragment:gu,lights_physical_fragment:vu,lights_physical_pars_fragment:_u,lights_fragment_begin:xu,lights_fragment_maps:Mu,lights_fragment_end:yu,logdepthbuf_fragment:bu,logdepthbuf_pars_fragment:Su,logdepthbuf_pars_vertex:wu,logdepthbuf_vertex:Tu,map_fragment:Eu,map_pars_fragment:Cu,map_particle_fragment:Au,map_particle_pars_fragment:Ru,metalnessmap_fragment:Pu,metalnessmap_pars_fragment:Du,morphinstance_vertex:Lu,morphcolor_vertex:ku,morphnormal_vertex:Iu,morphtarget_pars_vertex:zu,morphtarget_vertex:Uu,normal_fragment_begin:Nu,normal_fragment_maps:Fu,normal_pars_fragment:Bu,normal_pars_vertex:Ou,normal_vertex:Gu,normalmap_pars_fragment:Hu,clearcoat_normal_fragment_begin:Vu,clearcoat_normal_fragment_maps:Wu,clearcoat_pars_fragment:Xu,iridescence_pars_fragment:$u,opaque_fragment:ju,packing:qu,premultiplied_alpha_fragment:Yu,project_vertex:Zu,dithering_fragment:Ku,dithering_pars_fragment:Ju,roughnessmap_fragment:Qu,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:nf,shadowmap_vertex:sf,shadowmask_pars_fragment:af,skinbase_vertex:of,skinning_pars_vertex:rf,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:hf,specularmap_pars_fragment:df,tonemapping_fragment:uf,tonemapping_pars_fragment:ff,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:vf,uv_vertex:_f,worldpos_vertex:xf,background_vert:Mf,background_frag:yf,backgroundCube_vert:bf,backgroundCube_frag:Sf,cube_vert:wf,cube_frag:Tf,depth_vert:Ef,depth_frag:Cf,distanceRGBA_vert:Af,distanceRGBA_frag:Rf,equirect_vert:Pf,equirect_frag:Df,linedashed_vert:Lf,linedashed_frag:kf,meshbasic_vert:If,meshbasic_frag:zf,meshlambert_vert:Uf,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Bf,meshnormal_vert:Of,meshnormal_frag:Gf,meshphong_vert:Hf,meshphong_frag:Vf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:$f,meshtoon_frag:jf,points_vert:qf,points_frag:Yf,shadow_vert:Zf,shadow_frag:Kf,sprite_vert:Jf,sprite_frag:Qf},rt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ui={basic:{uniforms:Ne([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ne([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ne([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ne([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ne([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ne([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ne([rt.points,rt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ne([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ne([rt.common,rt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ne([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ne([rt.sprite,rt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ne([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ne([rt.lights,rt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ui.physical={uniforms:Ne([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const qs={r:0,b:0,g:0},rn=new ci,tp=new oe;function ep(a,t,e,i,n,s,o){const r=new zt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const M=g(y);M===null?p(r,l):M&&M.isColor&&(p(M,1),x=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===Ra)?(h===void 0&&(h=new F(new Dt(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Kn(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(x.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(rn)),h.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,(d!==M||u!==M.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=a.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new F(new Ge(2,2),new Ie({name:"BackgroundMaterial",uniforms:Kn(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(qs,Gc(a)),i.buffers.color.setClear(qs.r,qs.g,qs.b,x,o)}return{getClearColor:function(){return r},setClearColor:function(y,x=1){r.set(y),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(r,l)},render:v,addToRenderList:m}}function ip(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(b,D,O,H,q){let Y=!1;const z=d(H,O,D);s!==z&&(s=z,c(s.object)),Y=f(b,H,O,q),Y&&g(b,H,O,q),q!==null&&t.update(q,a.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(b,D,O,H),q!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return a.createVertexArray()}function c(b){return a.bindVertexArray(b)}function h(b){return a.deleteVertexArray(b)}function d(b,D,O){const H=O.wireframe===!0;let q=i[b.id];q===void 0&&(q={},i[b.id]=q);let Y=q[D.id];Y===void 0&&(Y={},q[D.id]=Y);let z=Y[H];return z===void 0&&(z=u(l()),Y[H]=z),z}function u(b){const D=[],O=[],H=[];for(let q=0;q<e;q++)D[q]=0,O[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,D,O,H){const q=s.attributes,Y=D.attributes;let z=0;const V=O.getAttributes();for(const B in V)if(V[B].location>=0){const ot=q[B];let ft=Y[B];if(ft===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;z++}return s.attributesNum!==z||s.index!==H}function g(b,D,O,H){const q={},Y=D.attributes;let z=0;const V=O.getAttributes();for(const B in V)if(V[B].location>=0){let ot=Y[B];ot===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),q[B]=ft,z++}s.attributes=q,s.attributesNum=z,s.index=H}function v(){const b=s.newAttributes;for(let D=0,O=b.length;D<O;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const O=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;O[b]=1,H[b]===0&&(a.enableVertexAttribArray(b),H[b]=1),q[b]!==D&&(a.vertexAttribDivisor(b,D),q[b]=D)}function y(){const b=s.newAttributes,D=s.enabledAttributes;for(let O=0,H=D.length;O<H;O++)D[O]!==b[O]&&(a.disableVertexAttribArray(O),D[O]=0)}function x(b,D,O,H,q,Y,z){z===!0?a.vertexAttribIPointer(b,D,O,q,Y):a.vertexAttribPointer(b,D,O,H,q,Y)}function M(b,D,O,H){v();const q=H.attributes,Y=O.getAttributes(),z=D.defaultAttributeValues;for(const V in Y){const B=Y[V];if(B.location>=0){let et=q[V];if(et===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){const ot=et.normalized,ft=et.itemSize,yt=t.get(et);if(yt===void 0)continue;const jt=yt.buffer,$=yt.type,Q=yt.bytesPerElement,at=$===a.INT||$===a.UNSIGNED_INT||et.gpuType===vr;if(et.isInterleavedBufferAttribute){const it=et.data,pt=it.stride,bt=et.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<B.locationSize;It++)p(B.location+It,it.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<B.locationSize;It++)m(B.location+It);a.bindBuffer(a.ARRAY_BUFFER,jt);for(let It=0;It<B.locationSize;It++)x(B.location+It,ft/B.locationSize,$,ot,pt*Q,(bt+ft/B.locationSize*It)*Q,at)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)p(B.location+it,et.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<B.locationSize;it++)m(B.location+it);a.bindBuffer(a.ARRAY_BUFFER,jt);for(let it=0;it<B.locationSize;it++)x(B.location+it,ft/B.locationSize,$,ot,ft*Q,ft/B.locationSize*it*Q,at)}}else if(z!==void 0){const ot=z[V];if(ot!==void 0)switch(ot.length){case 2:a.vertexAttrib2fv(B.location,ot);break;case 3:a.vertexAttrib3fv(B.location,ot);break;case 4:a.vertexAttrib4fv(B.location,ot);break;default:a.vertexAttrib1fv(B.location,ot)}}}}y()}function E(){R();for(const b in i){const D=i[b];for(const O in D){const H=D[O];for(const q in H)h(H[q].object),delete H[q];delete D[O]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const D=i[b.id];for(const O in D){const H=D[O];for(const q in H)h(H[q].object),delete H[q];delete D[O]}delete i[b.id]}function A(b){for(const D in i){const O=i[D];if(O[b.id]===void 0)continue;const H=O[b.id];for(const q in H)h(H[q].object),delete H[q];delete O[b.id]}}function R(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function np(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function sp(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==ri&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const R=A===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ni&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pi&&!R)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:E,maxSamples:C}}function ap(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new hn,r=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,x=y*4;let M=p.clippingState||null;l.value=M,M=h(g,u,x,f);for(let E=0;E!==x;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==v;++x,M+=4)o.copy(d[x]).applyMatrix4(y,r),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function op(a){let t=new WeakMap;function e(o,r){return r===Do?o.mapping=jn:r===Lo&&(o.mapping=qn),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Do||r===Lo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gd(l.height);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Tr extends Hc{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gn=4,ul=[.125,.215,.35,.446,.526,.582],pn=20,no=new Tr,fl=new zt;let so=null,ao=0,oo=0,ro=!1;const dn=(1+Math.sqrt(5))/2,zn=1/dn,pl=[new I(-dn,zn,0),new I(dn,zn,0),new I(-zn,0,dn),new I(zn,0,dn),new I(0,dn,-zn),new I(0,dn,zn),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(so,ao,oo),this._renderer.xr.enabled=ro,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jn||t.mapping===qn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:ki,format:ri,colorSpace:es,depthBuffer:!1},n=gl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rp(s)),this._blurMaterial=lp(s,t,e)}return n}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,no)}_sceneToCubeUV(t,e,i,n){const r=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(fl),h.toneMapping=Ki,h.autoClear=!1;const f=new Fe({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new F(new Dt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(fl),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):y===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;Ys(n,y*x,p>2?x:0,x,x),h.setRenderTarget(n),v&&h.render(g,r),h.render(t,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===jn||t.mapping===qn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vl());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new F(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ys(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,no)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=pl[(n-s-1)%pl.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new F(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*pn-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):pn;m>pn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pn}`);const p=[];let y=0;for(let A=0;A<pn;++A){const R=A/v,w=Math.exp(-R*R/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const M=this._sizeLods[n],E=3*M*(n>x-Gn?n-x+Gn:0),C=4*(this._cubeSize-M);Ys(e,E,C,3*M,2*M),l.setRenderTarget(e),l.render(d,no)}}function rp(a){const t=[],e=[],i=[];let n=a;const s=a-Gn+1+ul.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);e.push(r);let l=1/r;o>a-Gn?l=ul[o-a+Gn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,R=C>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(w,v*g*C),x.set(u,m*g*C);const b=[C,C,C,C,C,C];M.set(b,p*g*C)}const E=new Te;E.setAttribute("position",new Be(y,v)),E.setAttribute("uv",new Be(x,m)),E.setAttribute("faceIndex",new Be(M,p)),t.push(E),n>Gn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gl(a,t,e){const i=new li(a,t,e);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function lp(a,t,e){const i=new Float32Array(pn),n=new I(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:pn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function vl(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function _l(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Er(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Er(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cp(a){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Do||l===Lo,h=l===jn||l===qn;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new ml(a)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ml(a)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function hp(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ms("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function dp(a,t,e,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],a.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,M=y.length;x<M;x+=3){const E=y[x+0],C=y[x+1],A=y[x+2];u.push(E,C,C,A,A,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){const E=x+0,C=x+1,A=x+2;u.push(E,C,C,A,A,E)}}else return;const m=new(kc(u)?Oc:Bc)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function up(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fp(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function pp(a,t,e){const i=new WeakMap,n=new me;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let b=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let E=r.attributes.position.count*M,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*C*4*d),R=new zc(A,E,C,d);R.type=pi,R.needsUpdate=!0;const w=M*4;for(let D=0;D<d;D++){const O=p[D],H=y[D],q=x[D],Y=E*C*4*D;for(let z=0;z<O.count;z++){const V=z*w;g===!0&&(n.fromBufferAttribute(O,z),A[Y+V+0]=n.x,A[Y+V+1]=n.y,A[Y+V+2]=n.z,A[Y+V+3]=0),v===!0&&(n.fromBufferAttribute(H,z),A[Y+V+4]=n.x,A[Y+V+5]=n.y,A[Y+V+6]=n.z,A[Y+V+7]=0),m===!0&&(n.fromBufferAttribute(q,z),A[Y+V+8]=n.x,A[Y+V+9]=n.y,A[Y+V+10]=n.z,A[Y+V+11]=q.itemSize===4?n.w:1)}}u={count:d,texture:R,size:new At(E,C)},i.set(r,u),r.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function mp(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Xc extends ze{constructor(t,e,i,n,s,o,r,l,c,h=Vn){if(h!==Vn&&h!==Zn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vn&&(i=vn),i===void 0&&h===Zn&&(i=Yn),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $c=new ze,xl=new Xc(1,1),jc=new zc,qc=new ed,Yc=new Vc,Ml=[],yl=[],bl=new Float32Array(16),Sl=new Float32Array(9),wl=new Float32Array(4);function ss(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Ml[n];if(s===void 0&&(s=new Float32Array(n),Ml[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function ye(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function be(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function Da(a,t){let e=yl[t];e===void 0&&(e=new Int32Array(t),yl[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function gp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function vp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2fv(this.addr,t),be(e,t)}}function _p(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;a.uniform3fv(this.addr,t),be(e,t)}}function xp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4fv(this.addr,t),be(e,t)}}function Mp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;wl.set(i),a.uniformMatrix2fv(this.addr,!1,wl),be(e,i)}}function yp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;Sl.set(i),a.uniformMatrix3fv(this.addr,!1,Sl),be(e,i)}}function bp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(ye(e,i))return;bl.set(i),a.uniformMatrix4fv(this.addr,!1,bl),be(e,i)}}function Sp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function wp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2iv(this.addr,t),be(e,t)}}function Tp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;a.uniform3iv(this.addr,t),be(e,t)}}function Ep(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4iv(this.addr,t),be(e,t)}}function Cp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Ap(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2uiv(this.addr,t),be(e,t)}}function Rp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;a.uniform3uiv(this.addr,t),be(e,t)}}function Pp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4uiv(this.addr,t),be(e,t)}}function Dp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(xl.compareFunction=Lc,s=xl):s=$c,e.setTexture2D(t||s,n)}function Lp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||qc,n)}function kp(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Yc,n)}function Ip(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||jc,n)}function zp(a){switch(a){case 5126:return gp;case 35664:return vp;case 35665:return _p;case 35666:return xp;case 35674:return Mp;case 35675:return yp;case 35676:return bp;case 5124:case 35670:return Sp;case 35667:case 35671:return wp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return Cp;case 36294:return Ap;case 36295:return Rp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Ip}}function Up(a,t){a.uniform1fv(this.addr,t)}function Np(a,t){const e=ss(t,this.size,2);a.uniform2fv(this.addr,e)}function Fp(a,t){const e=ss(t,this.size,3);a.uniform3fv(this.addr,e)}function Bp(a,t){const e=ss(t,this.size,4);a.uniform4fv(this.addr,e)}function Op(a,t){const e=ss(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Gp(a,t){const e=ss(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Hp(a,t){const e=ss(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Vp(a,t){a.uniform1iv(this.addr,t)}function Wp(a,t){a.uniform2iv(this.addr,t)}function Xp(a,t){a.uniform3iv(this.addr,t)}function $p(a,t){a.uniform4iv(this.addr,t)}function jp(a,t){a.uniform1uiv(this.addr,t)}function qp(a,t){a.uniform2uiv(this.addr,t)}function Yp(a,t){a.uniform3uiv(this.addr,t)}function Zp(a,t){a.uniform4uiv(this.addr,t)}function Kp(a,t,e){const i=this.cache,n=t.length,s=Da(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||$c,s[o])}function Jp(a,t,e){const i=this.cache,n=t.length,s=Da(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||qc,s[o])}function Qp(a,t,e){const i=this.cache,n=t.length,s=Da(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Yc,s[o])}function tm(a,t,e){const i=this.cache,n=t.length,s=Da(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||jc,s[o])}function em(a){switch(a){case 5126:return Up;case 35664:return Np;case 35665:return Fp;case 35666:return Bp;case 35674:return Op;case 35675:return Gp;case 35676:return Hp;case 5124:case 35670:return Vp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return $p;case 5125:return jp;case 36294:return qp;case 36295:return Yp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return tm}}class im{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zp(e.type)}}class nm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=em(e.type)}}class sm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Tl(a,t){a.seq.push(t),a.map[t.id]=t}function am(a,t,e){const i=a.name,n=i.length;for(lo.lastIndex=0;;){const s=lo.exec(i),o=lo.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Tl(e,c===void 0?new im(r,a,t):new nm(r,a,t));break}else{let d=e.map[r];d===void 0&&(d=new sm(r),Tl(e,d)),e=d}}}class _a{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);am(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function El(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const om=37297;let rm=0;function lm(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Cl=new Gt;function cm(a){Zt._getMatrix(Cl,Zt.workingColorSpace,a);const t=`mat3( ${Cl.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(a)){case Pa:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Al(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+lm(a.getShaderSource(t),o)}else return n}function hm(a,t){const e=cm(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dm(a,t){let e;switch(t){case gc:e="Linear";break;case vc:e="Reinhard";break;case _c:e="Cineon";break;case gr:e="ACESFilmic";break;case xc:e="AgX";break;case Mc:e="Neutral";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zs=new I;function um(){Zt.getLuminanceCoefficients(Zs);const a=Zs.x.toFixed(4),t=Zs.y.toFixed(4),e=Zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fm(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function pm(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mm(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function ys(a){return a!==""}function Rl(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pl(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lr(a){return a.replace(gm,_m)}const vm=new Map;function _m(a,t){let e=Wt[t];if(e===void 0){const i=vm.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return lr(e)}const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(a){return a.replace(xm,Mm)}function Mm(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ll(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ym(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function bm(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case jn:case qn:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sm(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case qn:t="ENVMAP_MODE_REFRACTION";break}return t}function wm(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case mc:t="ENVMAP_BLENDING_MULTIPLY";break;case Lh:t="ENVMAP_BLENDING_MIX";break;case kh:t="ENVMAP_BLENDING_ADD";break}return t}function Tm(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Em(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=ym(e),c=bm(e),h=Sm(e),d=wm(e),u=Tm(e),f=fm(e),g=pm(s),v=n.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[Ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=lr(o),o=Rl(o,e),o=Pl(o,e),r=lr(r),r=Rl(r,e),r=Pl(r,e),o=Dl(o),r=Dl(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,M=y+p+r,E=El(n,n.VERTEX_SHADER,x),C=El(n,n.FRAGMENT_SHADER,M);n.attachShader(v,E),n.attachShader(v,C),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(D){if(a.debug.checkShaderErrors){const O=n.getProgramInfoLog(v).trim(),H=n.getShaderInfoLog(E).trim(),q=n.getShaderInfoLog(C).trim();let Y=!0,z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,E,C);else{const V=Al(n,E,"vertex"),B=Al(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+V+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||q==="")&&(z=!1);z&&(D.diagnostics={runnable:Y,programLog:O,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}n.deleteShader(E),n.deleteShader(C),R=new _a(n,v),w=mm(n,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(v,om)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}let Cm=0;class Am{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Rm(t),e.set(t,i)),i}}class Rm{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}}function Pm(a,t,e,i,n,s,o){const r=new Nc,l=new Am,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,D,O,H){const q=O.fog,Y=H.geometry,z=w.isMeshStandardMaterial?O.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),B=V&&V.mapping===Ra?V.image.height:null,et=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ft=ot!==void 0?ot.length:0;let yt=0;Y.morphAttributes.position!==void 0&&(yt=1),Y.morphAttributes.normal!==void 0&&(yt=2),Y.morphAttributes.color!==void 0&&(yt=3);let jt,$,Q,at;if(et){const ee=ui[et];jt=ee.vertexShader,$=ee.fragmentShader}else jt=w.vertexShader,$=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),at=l.getFragmentShaderID(w);const it=a.getRenderTarget(),pt=a.state.buffers.depth.getReversed(),bt=H.isInstancedMesh===!0,It=H.isBatchedMesh===!0,Ct=!!w.map,wt=!!w.matcap,Ht=!!V,k=!!w.aoMap,Ee=!!w.lightMap,Xt=!!w.bumpMap,$t=!!w.normalMap,St=!!w.displacementMap,se=!!w.emissiveMap,Rt=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,G=w.clearcoat>0,K=w.dispersion>0,tt=w.iridescence>0,Z=w.sheen>0,Tt=w.transmission>0,ct=S&&!!w.anisotropyMap,mt=G&&!!w.clearcoatMap,Kt=G&&!!w.clearcoatNormalMap,nt=G&&!!w.clearcoatRoughnessMap,gt=tt&&!!w.iridescenceMap,kt=tt&&!!w.iridescenceThicknessMap,Ut=Z&&!!w.sheenColorMap,vt=Z&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Vt=!!w.specularColorMap,le=!!w.specularIntensityMap,L=Tt&&!!w.transmissionMap,lt=Tt&&!!w.thicknessMap,j=!!w.gradientMap,J=!!w.alphaMap,ut=w.alphaTest>0,ht=!!w.alphaHash,Bt=!!w.extensions;let pe=Ki;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(pe=a.toneMapping);const De={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:$,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:at,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:It,batchingColor:It&&H._colorsTexture!==null,instancing:bt,instancingColor:bt&&H.instanceColor!==null,instancingMorph:bt&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?a.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:es,alphaToCoverage:!!w.alphaToCoverage,map:Ct,matcap:wt,envMap:Ht,envMapMode:Ht&&V.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Ee,bumpMap:Xt,normalMap:$t,displacementMap:u&&St,emissiveMap:se,normalMapObjectSpace:$t&&w.normalMapType===Fh,normalMapTangentSpace:$t&&w.normalMapType===Dc,metalnessMap:Rt,roughnessMap:P,anisotropy:S,anisotropyMap:ct,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:nt,dispersion:K,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:vt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:le,transmission:Tt,transmissionMap:L,thicknessMap:lt,gradientMap:j,opaque:w.transparent===!1&&w.blending===Hn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:ht,combine:w.combine,mapUv:Ct&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:Ee&&v(w.lightMap.channel),bumpMapUv:Xt&&v(w.bumpMap.channel),normalMapUv:$t&&v(w.normalMap.channel),displacementMapUv:St&&v(w.displacementMap.channel),emissiveMapUv:se&&v(w.emissiveMap.channel),metalnessMapUv:Rt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(w.sheenRoughnessMap.channel),specularMapUv:Yt&&v(w.specularMap.channel),specularColorMapUv:Vt&&v(w.specularColorMap.channel),specularIntensityMapUv:le&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:lt&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&($t||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Ct||J),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:pt,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ct&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===ie,decodeVideoTextureEmissive:se&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pe,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(b,w),x(b,w),b.push(a.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),w.push(r.mask)}function M(w){const b=g[w.type];let D;if(b){const O=ui[b];D=Ts.clone(O.uniforms)}else D=w.uniforms;return D}function E(w,b){let D;for(let O=0,H=h.length;O<H;O++){const q=h[O];if(q.cacheKey===b){D=q,++D.usedTimes;break}}return D===void 0&&(D=new Em(a,b,w,s),h.push(D)),D}function C(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:R}}function Dm(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Lm(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function kl(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Il(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,f,g,v,m){let p=a[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},a[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function r(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Lm),i.length>1&&i.sort(u||kl),n.length>1&&n.sort(u||kl)}function h(){for(let d=t,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function km(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new Il,a.set(i,[o])):n>=s.length?(o=new Il,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function Im(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new zt};break;case"SpotLight":e={position:new I,direction:new I,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new I,halfWidth:new I,halfHeight:new I};break}return a[t.id]=e,e}}}function zm(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Um=0;function Nm(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Fm(a){const t=new Im,e=zm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,s=new oe,o=new oe;function r(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,M=0,E=0,C=0,A=0;c.sort(Nm);for(let w=0,b=c.length;w<b;w++){const D=c[w],O=D.color,H=D.intensity,q=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(D.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(D.sh.coefficients[z],H);A++}else if(D.isDirectionalLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,B=e.get(D);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=z,f++}else if(D.isSpotLight){const z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(O).multiplyScalar(H),z.distance=q,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,i.spot[v]=z;const V=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,V.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=V.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=Y,M++}v++}else if(D.isRectAreaLight){const z=t.get(D);z.color.copy(O).multiplyScalar(H),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=z,m++}else if(D.isPointLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){const V=D.shadow,B=e.get(D);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=z,g++}else if(D.isHemisphereLight){const z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(H),z.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[p]=z,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==M||R.numSpotMaps!==E||R.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=M,R.numSpotMaps=E,R.numLightProbes=A,i.version=Um++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(x.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function zl(a){const t=new Fm(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Bm(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new zl(a),t.set(n,[r])):s>=o.length?(r=new zl(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class Om extends xn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gm extends xn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wm(a,t,e){let i=new wr;const n=new At,s=new At,o=new me,r=new Om({depthPacking:Nh}),l=new Gm,c={},h=e.maxTextureSize,d={[tn]:Ve,[Ve]:tn,[Pe]:Pe},u=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Hm,fragmentShader:Vm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new F(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(C,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=a.getRenderTarget(),b=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),O=a.state;O.setBlending(Di),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=p!==Ti&&this.type===Ti,q=p===Ti&&this.type!==Ti;for(let Y=0,z=C.length;Y<z;Y++){const V=C[Y],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const et=B.getFrameExtents();if(n.multiply(et),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/et.x),n.x=s.x*et.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/et.y),n.y=s.y*et.y,B.mapSize.y=s.y)),B.map===null||H===!0||q===!0){const ft=this.type!==Ti?{minFilter:We,magFilter:We}:{};B.map!==null&&B.map.dispose(),B.map=new li(n.x,n.y,ft),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}a.setRenderTarget(B.map),a.clear();const ot=B.getViewportCount();for(let ft=0;ft<ot;ft++){const yt=B.getViewport(ft);o.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),O.viewport(o),B.updateMatrices(V,ft),i=B.getFrustum(),M(A,R,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===Ti&&y(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(w,b,D)};function y(C,A){const R=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new li(n.x,n.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,a.setRenderTarget(C.mapPass),a.clear(),a.renderBufferDirect(A,null,R,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,a.setRenderTarget(C.map),a.clear(),a.renderBufferDirect(A,null,R,f,v,null)}function x(C,A,R,w){let b=null;const D=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?l:r,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=b.uuid,H=A.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let Y=q[H];Y===void 0&&(Y=b.clone(),q[H]=Y,A.addEventListener("dispose",E)),b=Y}if(b.visible=A.visible,b.wireframe=A.wireframe,w===Ti?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=a.properties.get(b);O.light=R}return b}function M(C,A,R,w,b){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Ti)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const H=t.update(C),q=C.material;if(Array.isArray(q)){const Y=H.groups;for(let z=0,V=Y.length;z<V;z++){const B=Y[z],et=q[B.materialIndex];if(et&&et.visible){const ot=x(C,et,w,b);C.onBeforeShadow(a,C,A,R,H,ot,B),a.renderBufferDirect(R,null,H,ot,C,B),C.onAfterShadow(a,C,A,R,H,ot,B)}}}else if(q.visible){const Y=x(C,q,w,b);C.onBeforeShadow(a,C,A,R,H,Y,null),a.renderBufferDirect(R,null,H,Y,C,null),C.onAfterShadow(a,C,A,R,H,Y,null)}}const O=C.children;for(let H=0,q=O.length;H<q;H++)M(O[H],A,R,w,b)}function E(C){C.target.removeEventListener("dispose",E);for(const R in c){const w=c[R],b=C.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Xm={[wo]:To,[Eo]:Ro,[Co]:Po,[$n]:Ao,[To]:wo,[Ro]:Eo,[Po]:Co,[Ao]:$n};function $m(a,t){function e(){let L=!1;const lt=new me;let j=null;const J=new me(0,0,0,0);return{setMask:function(ut){j!==ut&&!L&&(a.colorMask(ut,ut,ut,ut),j=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ht,Bt,pe,De){De===!0&&(ut*=pe,ht*=pe,Bt*=pe),lt.set(ut,ht,Bt,pe),J.equals(lt)===!1&&(a.clearColor(ut,ht,Bt,pe),J.copy(lt))},reset:function(){L=!1,j=null,J.set(-1,0,0,0)}}}function i(){let L=!1,lt=!1,j=null,J=null,ut=null;return{setReversed:function(ht){if(lt!==ht){const Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const pe=ut;ut=null,this.setClear(pe)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?it(a.DEPTH_TEST):pt(a.DEPTH_TEST)},setMask:function(ht){j!==ht&&!L&&(a.depthMask(ht),j=ht)},setFunc:function(ht){if(lt&&(ht=Xm[ht]),J!==ht){switch(ht){case wo:a.depthFunc(a.NEVER);break;case To:a.depthFunc(a.ALWAYS);break;case Eo:a.depthFunc(a.LESS);break;case $n:a.depthFunc(a.LEQUAL);break;case Co:a.depthFunc(a.EQUAL);break;case Ao:a.depthFunc(a.GEQUAL);break;case Ro:a.depthFunc(a.GREATER);break;case Po:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=ht}},setLocked:function(ht){L=ht},setClear:function(ht){ut!==ht&&(lt&&(ht=1-ht),a.clearDepth(ht),ut=ht)},reset:function(){L=!1,j=null,J=null,ut=null,lt=!1}}}function n(){let L=!1,lt=null,j=null,J=null,ut=null,ht=null,Bt=null,pe=null,De=null;return{setTest:function(ee){L||(ee?it(a.STENCIL_TEST):pt(a.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!L&&(a.stencilMask(ee),lt=ee)},setFunc:function(ee,ti,_i){(j!==ee||J!==ti||ut!==_i)&&(a.stencilFunc(ee,ti,_i),j=ee,J=ti,ut=_i)},setOp:function(ee,ti,_i){(ht!==ee||Bt!==ti||pe!==_i)&&(a.stencilOp(ee,ti,_i),ht=ee,Bt=ti,pe=_i)},setLocked:function(ee){L=ee},setClear:function(ee){De!==ee&&(a.clearStencil(ee),De=ee)},reset:function(){L=!1,lt=null,j=null,J=null,ut=null,ht=null,Bt=null,pe=null,De=null}}}const s=new e,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,M=null,E=null,C=null,A=new zt(0,0,0),R=0,w=!1,b=null,D=null,O=null,H=null,q=null;const Y=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const B=a.getParameter(a.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=V>=2);let et=null,ot={};const ft=a.getParameter(a.SCISSOR_BOX),yt=a.getParameter(a.VIEWPORT),jt=new me().fromArray(ft),$=new me().fromArray(yt);function Q(L,lt,j,J){const ut=new Uint8Array(4),ht=a.createTexture();a.bindTexture(L,ht),a.texParameteri(L,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(L,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Bt=0;Bt<j;Bt++)L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY?a.texImage3D(lt,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D(lt+Bt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return ht}const at={};at[a.TEXTURE_2D]=Q(a.TEXTURE_2D,a.TEXTURE_2D,1),at[a.TEXTURE_CUBE_MAP]=Q(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[a.TEXTURE_2D_ARRAY]=Q(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),at[a.TEXTURE_3D]=Q(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),it(a.DEPTH_TEST),o.setFunc($n),Xt(!1),$t(Gr),it(a.CULL_FACE),k(Di);function it(L){h[L]!==!0&&(a.enable(L),h[L]=!0)}function pt(L){h[L]!==!1&&(a.disable(L),h[L]=!1)}function bt(L,lt){return d[L]!==lt?(a.bindFramebuffer(L,lt),d[L]=lt,L===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=lt),L===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=lt),!0):!1}function It(L,lt){let j=f,J=!1;if(L){j=u.get(lt),j===void 0&&(j=[],u.set(lt,j));const ut=L.textures;if(j.length!==ut.length||j[0]!==a.COLOR_ATTACHMENT0){for(let ht=0,Bt=ut.length;ht<Bt;ht++)j[ht]=a.COLOR_ATTACHMENT0+ht;j.length=ut.length,J=!0}}else j[0]!==a.BACK&&(j[0]=a.BACK,J=!0);J&&a.drawBuffers(j)}function Ct(L){return g!==L?(a.useProgram(L),g=L,!0):!1}const wt={[fn]:a.FUNC_ADD,[mh]:a.FUNC_SUBTRACT,[gh]:a.FUNC_REVERSE_SUBTRACT};wt[vh]=a.MIN,wt[_h]=a.MAX;const Ht={[xh]:a.ZERO,[Mh]:a.ONE,[yh]:a.SRC_COLOR,[bo]:a.SRC_ALPHA,[Ch]:a.SRC_ALPHA_SATURATE,[Th]:a.DST_COLOR,[Sh]:a.DST_ALPHA,[bh]:a.ONE_MINUS_SRC_COLOR,[So]:a.ONE_MINUS_SRC_ALPHA,[Eh]:a.ONE_MINUS_DST_COLOR,[wh]:a.ONE_MINUS_DST_ALPHA,[Ah]:a.CONSTANT_COLOR,[Rh]:a.ONE_MINUS_CONSTANT_COLOR,[Ph]:a.CONSTANT_ALPHA,[Dh]:a.ONE_MINUS_CONSTANT_ALPHA};function k(L,lt,j,J,ut,ht,Bt,pe,De,ee){if(L===Di){v===!0&&(pt(a.BLEND),v=!1);return}if(v===!1&&(it(a.BLEND),v=!0),L!==ph){if(L!==m||ee!==w){if((p!==fn||M!==fn)&&(a.blendEquation(a.FUNC_ADD),p=fn,M=fn),ee)switch(L){case Hn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Li:a.blendFunc(a.ONE,a.ONE);break;case Hr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vr:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Hn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Li:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Hr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vr:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,x=null,E=null,C=null,A.set(0,0,0),R=0,m=L,w=ee}return}ut=ut||lt,ht=ht||j,Bt=Bt||J,(lt!==p||ut!==M)&&(a.blendEquationSeparate(wt[lt],wt[ut]),p=lt,M=ut),(j!==y||J!==x||ht!==E||Bt!==C)&&(a.blendFuncSeparate(Ht[j],Ht[J],Ht[ht],Ht[Bt]),y=j,x=J,E=ht,C=Bt),(pe.equals(A)===!1||De!==R)&&(a.blendColor(pe.r,pe.g,pe.b,De),A.copy(pe),R=De),m=L,w=!1}function Ee(L,lt){L.side===Pe?pt(a.CULL_FACE):it(a.CULL_FACE);let j=L.side===Ve;lt&&(j=!j),Xt(j),L.blending===Hn&&L.transparent===!1?k(Di):k(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;r.setTest(J),J&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(a.SAMPLE_ALPHA_TO_COVERAGE):pt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(L){b!==L&&(L?a.frontFace(a.CW):a.frontFace(a.CCW),b=L)}function $t(L){L!==uh?(it(a.CULL_FACE),L!==D&&(L===Gr?a.cullFace(a.BACK):L===fh?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):pt(a.CULL_FACE),D=L}function St(L){L!==O&&(z&&a.lineWidth(L),O=L)}function se(L,lt,j){L?(it(a.POLYGON_OFFSET_FILL),(H!==lt||q!==j)&&(a.polygonOffset(lt,j),H=lt,q=j)):pt(a.POLYGON_OFFSET_FILL)}function Rt(L){L?it(a.SCISSOR_TEST):pt(a.SCISSOR_TEST)}function P(L){L===void 0&&(L=a.TEXTURE0+Y-1),et!==L&&(a.activeTexture(L),et=L)}function S(L,lt,j){j===void 0&&(et===null?j=a.TEXTURE0+Y-1:j=et);let J=ot[j];J===void 0&&(J={type:void 0,texture:void 0},ot[j]=J),(J.type!==L||J.texture!==lt)&&(et!==j&&(a.activeTexture(j),et=j),a.bindTexture(L,lt||at[L]),J.type=L,J.texture=lt)}function G(){const L=ot[et];L!==void 0&&L.type!==void 0&&(a.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{a.compressedTexImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{a.texSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{a.texSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{a.texStorage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{a.texStorage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{a.texImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(){try{a.texImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(L){jt.equals(L)===!1&&(a.scissor(L.x,L.y,L.z,L.w),jt.copy(L))}function vt(L){$.equals(L)===!1&&(a.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function Yt(L,lt){let j=c.get(lt);j===void 0&&(j=new WeakMap,c.set(lt,j));let J=j.get(L);J===void 0&&(J=a.getUniformBlockIndex(lt,L.name),j.set(L,J))}function Vt(L,lt){const J=c.get(lt).get(L);l.get(lt)!==J&&(a.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function le(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},et=null,ot={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,M=null,E=null,C=null,A=new zt(0,0,0),R=0,w=!1,b=null,D=null,O=null,H=null,q=null,jt.set(0,0,a.canvas.width,a.canvas.height),$.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:it,disable:pt,bindFramebuffer:bt,drawBuffers:It,useProgram:Ct,setBlending:k,setMaterial:Ee,setFlipSided:Xt,setCullFace:$t,setLineWidth:St,setPolygonOffset:se,setScissorTest:Rt,activeTexture:P,bindTexture:S,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:gt,texImage3D:kt,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:Tt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Ut,viewport:vt,reset:le}}function Ul(a,t,e,i){const n=jm(i);switch(e){case Tc:return a*t;case Cc:return a*t;case Ac:return a*t*2;case Mr:return a*t/n.components*n.byteLength;case yr:return a*t/n.components*n.byteLength;case Rc:return a*t*2/n.components*n.byteLength;case br:return a*t*2/n.components*n.byteLength;case Ec:return a*t*3/n.components*n.byteLength;case ri:return a*t*4/n.components*n.byteLength;case Sr:return a*t*4/n.components*n.byteLength;case ua:case fa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case zo:case No:return Math.max(a,16)*Math.max(t,8)/4;case Io:case Uo:return Math.max(a,8)*Math.max(t,8)/2;case Fo:case Bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Oo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case tr:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case ga:case er:case ir:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Pc:case nr:return Math.ceil(a/4)*Math.ceil(t/4)*8;case sr:case ar:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jm(a){switch(a){case Ni:case bc:return{byteLength:1,components:1};case ws:case Sc:case ki:return{byteLength:2,components:1};case _r:case xr:return{byteLength:2,components:4};case vn:case vr:case pi:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function qm(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):Ma("canvas")}function v(P,S,G){let K=1;const tt=Rt(P);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(K*tt.width),Tt=Math.floor(K*tt.height);d===void 0&&(d=g(Z,Tt));const ct=S?g(Z,Tt):d;return ct.width=Z,ct.height=Tt,ct.getContext("2d").drawImage(P,0,0,Z,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Tt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){a.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(P,S,G,K,tt=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===a.RED&&(G===a.FLOAT&&(Z=a.R32F),G===a.HALF_FLOAT&&(Z=a.R16F),G===a.UNSIGNED_BYTE&&(Z=a.R8)),S===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.R8UI),G===a.UNSIGNED_SHORT&&(Z=a.R16UI),G===a.UNSIGNED_INT&&(Z=a.R32UI),G===a.BYTE&&(Z=a.R8I),G===a.SHORT&&(Z=a.R16I),G===a.INT&&(Z=a.R32I)),S===a.RG&&(G===a.FLOAT&&(Z=a.RG32F),G===a.HALF_FLOAT&&(Z=a.RG16F),G===a.UNSIGNED_BYTE&&(Z=a.RG8)),S===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RG8UI),G===a.UNSIGNED_SHORT&&(Z=a.RG16UI),G===a.UNSIGNED_INT&&(Z=a.RG32UI),G===a.BYTE&&(Z=a.RG8I),G===a.SHORT&&(Z=a.RG16I),G===a.INT&&(Z=a.RG32I)),S===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RGB8UI),G===a.UNSIGNED_SHORT&&(Z=a.RGB16UI),G===a.UNSIGNED_INT&&(Z=a.RGB32UI),G===a.BYTE&&(Z=a.RGB8I),G===a.SHORT&&(Z=a.RGB16I),G===a.INT&&(Z=a.RGB32I)),S===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(Z=a.RGBA16UI),G===a.UNSIGNED_INT&&(Z=a.RGBA32UI),G===a.BYTE&&(Z=a.RGBA8I),G===a.SHORT&&(Z=a.RGBA16I),G===a.INT&&(Z=a.RGBA32I)),S===a.RGB&&G===a.UNSIGNED_INT_5_9_9_9_REV&&(Z=a.RGB9_E5),S===a.RGBA){const Tt=tt?Pa:Zt.getTransfer(K);G===a.FLOAT&&(Z=a.RGBA32F),G===a.HALF_FLOAT&&(Z=a.RGBA16F),G===a.UNSIGNED_BYTE&&(Z=Tt===ie?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(Z=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(Z=a.RGB5_A1)}return(Z===a.R16F||Z===a.R32F||Z===a.RG16F||Z===a.RG32F||Z===a.RGBA16F||Z===a.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(P,S){let G;return P?S===null||S===vn||S===Yn?G=a.DEPTH24_STENCIL8:S===pi?G=a.DEPTH32F_STENCIL8:S===ws&&(G=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vn||S===Yn?G=a.DEPTH_COMPONENT24:S===pi?G=a.DEPTH_COMPONENT32F:S===ws&&(G=a.DEPTH_COMPONENT16),G}function E(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){const S=P.target;S.removeEventListener("dispose",C),R(S),S.isVideoTexture&&h.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),b(S)}function R(P){const S=i.get(P);if(S.__webglInit===void 0)return;const G=P.source,K=u.get(G);if(K){const tt=K[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(P),Object.keys(K).length===0&&u.delete(G)}i.remove(P)}function w(P){const S=i.get(P);a.deleteTexture(S.__webglTexture);const G=P.source,K=u.get(G);delete K[S.__cacheKey],o.memory.textures--}function b(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let tt=0;tt<S.__webglFramebuffer[K].length;tt++)a.deleteFramebuffer(S.__webglFramebuffer[K][tt]);else a.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)a.deleteFramebuffer(S.__webglFramebuffer[K]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=P.textures;for(let K=0,tt=G.length;K<tt;K++){const Z=i.get(G[K]);Z.__webglTexture&&(a.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(P)}let D=0;function O(){D=0}function H(){const P=D;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),D+=1,P}function q(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Y(P,S){const G=i.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,P,S);return}}e.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+S)}function z(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,S);return}e.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+S)}function V(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,S);return}e.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+S)}function B(P,S){const G=i.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,S);return}e.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+S)}const et={[Ss]:a.REPEAT,[Ai]:a.CLAMP_TO_EDGE,[ko]:a.MIRRORED_REPEAT},ot={[We]:a.NEAREST,[zh]:a.NEAREST_MIPMAP_NEAREST,[Ps]:a.NEAREST_MIPMAP_LINEAR,[oi]:a.LINEAR,[Ia]:a.LINEAR_MIPMAP_NEAREST,[Yi]:a.LINEAR_MIPMAP_LINEAR},ft={[Bh]:a.NEVER,[Xh]:a.ALWAYS,[Oh]:a.LESS,[Lc]:a.LEQUAL,[Gh]:a.EQUAL,[Wh]:a.GEQUAL,[Hh]:a.GREATER,[Vh]:a.NOTEQUAL};function yt(P,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===oi||S.magFilter===Ia||S.magFilter===Ps||S.magFilter===Yi||S.minFilter===oi||S.minFilter===Ia||S.minFilter===Ps||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,et[S.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,et[S.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,et[S.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,ot[S.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==Ps&&S.minFilter!==Yi||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function jt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));const K=S.source;let tt=u.get(K);tt===void 0&&(tt={},u.set(K,tt));const Z=q(S);if(Z!==P.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[Z].usedTimes++;const Tt=tt[P.__cacheKey];Tt!==void 0&&(tt[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(S)),P.__cacheKey=Z,P.__webglTexture=tt[Z].texture}return G}function $(P,S,G){let K=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=a.TEXTURE_3D);const tt=jt(P,S),Z=S.source;e.bindTexture(K,P.__webglTexture,a.TEXTURE0+G);const Tt=i.get(Z);if(Z.version!==Tt.__version||tt===!0){e.activeTexture(a.TEXTURE0+G);const ct=Zt.getPrimaries(Zt.workingColorSpace),mt=S.colorSpace===Ei?null:Zt.getPrimaries(S.colorSpace),Kt=S.colorSpace===Ei||ct===mt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let nt=v(S.image,!1,n.maxTextureSize);nt=se(S,nt);const gt=s.convert(S.format,S.colorSpace),kt=s.convert(S.type);let Ut=x(S.internalFormat,gt,kt,S.colorSpace,S.isVideoTexture);yt(K,S);let vt;const Yt=S.mipmaps,Vt=S.isVideoTexture!==!0,le=Tt.__version===void 0||tt===!0,L=Z.dataReady,lt=E(S,nt);if(S.isDepthTexture)Ut=M(S.format===Zn,S.type),le&&(Vt?e.texStorage2D(a.TEXTURE_2D,1,Ut,nt.width,nt.height):e.texImage2D(a.TEXTURE_2D,0,Ut,nt.width,nt.height,0,gt,kt,null));else if(S.isDataTexture)if(Yt.length>0){Vt&&le&&e.texStorage2D(a.TEXTURE_2D,lt,Ut,Yt[0].width,Yt[0].height);for(let j=0,J=Yt.length;j<J;j++)vt=Yt[j],Vt?L&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,vt.width,vt.height,gt,kt,vt.data):e.texImage2D(a.TEXTURE_2D,j,Ut,vt.width,vt.height,0,gt,kt,vt.data);S.generateMipmaps=!1}else Vt?(le&&e.texStorage2D(a.TEXTURE_2D,lt,Ut,nt.width,nt.height),L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,kt,nt.data)):e.texImage2D(a.TEXTURE_2D,0,Ut,nt.width,nt.height,0,gt,kt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&le&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,Ut,Yt[0].width,Yt[0].height,nt.depth);for(let j=0,J=Yt.length;j<J;j++)if(vt=Yt[j],S.format!==ri)if(gt!==null)if(Vt){if(L)if(S.layerUpdates.size>0){const ut=Ul(vt.width,vt.height,S.format,S.type);for(const ht of S.layerUpdates){const Bt=vt.data.subarray(ht*ut/vt.data.BYTES_PER_ELEMENT,(ht+1)*ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,ht,vt.width,vt.height,1,gt,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,0,vt.width,vt.height,nt.depth,gt,vt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,j,Ut,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?L&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,0,vt.width,vt.height,nt.depth,gt,kt,vt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,j,Ut,vt.width,vt.height,nt.depth,0,gt,kt,vt.data)}else{Vt&&le&&e.texStorage2D(a.TEXTURE_2D,lt,Ut,Yt[0].width,Yt[0].height);for(let j=0,J=Yt.length;j<J;j++)vt=Yt[j],S.format!==ri?gt!==null?Vt?L&&e.compressedTexSubImage2D(a.TEXTURE_2D,j,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(a.TEXTURE_2D,j,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?L&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,vt.width,vt.height,gt,kt,vt.data):e.texImage2D(a.TEXTURE_2D,j,Ut,vt.width,vt.height,0,gt,kt,vt.data)}else if(S.isDataArrayTexture)if(Vt){if(le&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,Ut,nt.width,nt.height,nt.depth),L)if(S.layerUpdates.size>0){const j=Ul(nt.width,nt.height,S.format,S.type);for(const J of S.layerUpdates){const ut=nt.data.subarray(J*j/nt.data.BYTES_PER_ELEMENT,(J+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,gt,kt,ut)}S.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,kt,nt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Ut,nt.width,nt.height,nt.depth,0,gt,kt,nt.data);else if(S.isData3DTexture)Vt?(le&&e.texStorage3D(a.TEXTURE_3D,lt,Ut,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,kt,nt.data)):e.texImage3D(a.TEXTURE_3D,0,Ut,nt.width,nt.height,nt.depth,0,gt,kt,nt.data);else if(S.isFramebufferTexture){if(le)if(Vt)e.texStorage2D(a.TEXTURE_2D,lt,Ut,nt.width,nt.height);else{let j=nt.width,J=nt.height;for(let ut=0;ut<lt;ut++)e.texImage2D(a.TEXTURE_2D,ut,Ut,j,J,0,gt,kt,null),j>>=1,J>>=1}}else if(Yt.length>0){if(Vt&&le){const j=Rt(Yt[0]);e.texStorage2D(a.TEXTURE_2D,lt,Ut,j.width,j.height)}for(let j=0,J=Yt.length;j<J;j++)vt=Yt[j],Vt?L&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,gt,kt,vt):e.texImage2D(a.TEXTURE_2D,j,Ut,gt,kt,vt);S.generateMipmaps=!1}else if(Vt){if(le){const j=Rt(nt);e.texStorage2D(a.TEXTURE_2D,lt,Ut,j.width,j.height)}L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,gt,kt,nt)}else e.texImage2D(a.TEXTURE_2D,0,Ut,gt,kt,nt);m(S)&&p(K),Tt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Q(P,S,G){if(S.image.length!==6)return;const K=jt(P,S),tt=S.source;e.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+G);const Z=i.get(tt);if(tt.version!==Z.__version||K===!0){e.activeTexture(a.TEXTURE0+G);const Tt=Zt.getPrimaries(Zt.workingColorSpace),ct=S.colorSpace===Ei?null:Zt.getPrimaries(S.colorSpace),mt=S.colorSpace===Ei||Tt===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!Kt&&!nt?gt[J]=v(S.image[J],!0,n.maxCubemapSize):gt[J]=nt?S.image[J].image:S.image[J],gt[J]=se(S,gt[J]);const kt=gt[0],Ut=s.convert(S.format,S.colorSpace),vt=s.convert(S.type),Yt=x(S.internalFormat,Ut,vt,S.colorSpace),Vt=S.isVideoTexture!==!0,le=Z.__version===void 0||K===!0,L=tt.dataReady;let lt=E(S,kt);yt(a.TEXTURE_CUBE_MAP,S);let j;if(Kt){Vt&&le&&e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,Yt,kt.width,kt.height);for(let J=0;J<6;J++){j=gt[J].mipmaps;for(let ut=0;ut<j.length;ut++){const ht=j[ut];S.format!==ri?Ut!==null?Vt?L&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Ut,ht.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Yt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Ut,vt,ht.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Yt,ht.width,ht.height,0,Ut,vt,ht.data)}}}else{if(j=S.mipmaps,Vt&&le){j.length>0&&lt++;const J=Rt(gt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Vt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,Ut,vt,gt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,gt[J].width,gt[J].height,0,Ut,vt,gt[J].data);for(let ut=0;ut<j.length;ut++){const Bt=j[ut].image[J].image;Vt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Bt.width,Bt.height,Ut,vt,Bt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Yt,Bt.width,Bt.height,0,Ut,vt,Bt.data)}}else{Vt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,vt,gt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Ut,vt,gt[J]);for(let ut=0;ut<j.length;ut++){const ht=j[ut];Vt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Ut,vt,ht.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Yt,Ut,vt,ht.image[J])}}}m(S)&&p(a.TEXTURE_CUBE_MAP),Z.__version=tt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function at(P,S,G,K,tt,Z){const Tt=s.convert(G.format,G.colorSpace),ct=s.convert(G.type),mt=x(G.internalFormat,Tt,ct,G.colorSpace),Kt=i.get(S),nt=i.get(G);if(nt.__renderTarget=S,!Kt.__hasExternalTextures){const gt=Math.max(1,S.width>>Z),kt=Math.max(1,S.height>>Z);tt===a.TEXTURE_3D||tt===a.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,mt,gt,kt,S.depth,0,Tt,ct,null):e.texImage2D(tt,Z,mt,gt,kt,0,Tt,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,P),$t(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,tt,nt.__webglTexture,0,Xt(S)):(tt===a.TEXTURE_2D||tt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,tt,nt.__webglTexture,Z),e.bindFramebuffer(a.FRAMEBUFFER,null)}function it(P,S,G){if(a.bindRenderbuffer(a.RENDERBUFFER,P),S.depthBuffer){const K=S.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Z=M(S.stencilBuffer,tt),Tt=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Xt(S);$t(S)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,Z,S.width,S.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,Z,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,Z,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Tt,a.RENDERBUFFER,P)}else{const K=S.textures;for(let tt=0;tt<K.length;tt++){const Z=K[tt],Tt=s.convert(Z.format,Z.colorSpace),ct=s.convert(Z.type),mt=x(Z.internalFormat,Tt,ct,Z.colorSpace),Kt=Xt(S);G&&$t(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Kt,mt,S.width,S.height):$t(S)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Kt,mt,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,mt,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function pt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const tt=K.__webglTexture,Z=Xt(S);if(S.depthTexture.format===Vn)$t(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,tt,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,tt,0);else if(S.depthTexture.format===Zn)$t(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,tt,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function bt(P){const S=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=K}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");pt(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=a.createRenderbuffer(),it(S.__webglDepthbuffer[K],P,!1);else{const tt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Z),a.framebufferRenderbuffer(a.FRAMEBUFFER,tt,a.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),it(S.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,tt),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,tt)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function It(P,S,G){const K=i.get(P);S!==void 0&&at(K.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&bt(P)}function Ct(P){const S=P.texture,G=i.get(P),K=i.get(S);P.addEventListener("dispose",A);const tt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=S.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ct]=[];for(let mt=0;mt<S.mipmaps.length;mt++)G.__webglFramebuffer[ct][mt]=a.createFramebuffer()}else G.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)G.__webglFramebuffer[ct]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(Tt)for(let ct=0,mt=tt.length;ct<mt;ct++){const Kt=i.get(tt[ct]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=a.createTexture(),o.memory.textures++)}if(P.samples>0&&$t(P)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const mt=tt[ct];G.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[ct]);const Kt=s.convert(mt.format,mt.colorSpace),nt=s.convert(mt.type),gt=x(mt.internalFormat,Kt,nt,mt.colorSpace,P.isXRRenderTarget===!0),kt=Xt(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,kt,gt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,G.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),it(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Z){e.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),yt(a.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)at(G.__webglFramebuffer[ct][mt],P,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else at(G.__webglFramebuffer[ct],P,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ct=0,mt=tt.length;ct<mt;ct++){const Kt=tt[ct],nt=i.get(Kt);e.bindTexture(a.TEXTURE_2D,nt.__webglTexture),yt(a.TEXTURE_2D,Kt),at(G.__webglFramebuffer,P,Kt,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,0),m(Kt)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),yt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)at(G.__webglFramebuffer[mt],P,S,a.COLOR_ATTACHMENT0,ct,mt);else at(G.__webglFramebuffer,P,S,a.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}P.depthBuffer&&bt(P)}function wt(P){const S=P.textures;for(let G=0,K=S.length;G<K;G++){const tt=S[G];if(m(tt)){const Z=y(P),Tt=i.get(tt).__webglTexture;e.bindTexture(Z,Tt),p(Z),e.unbindTexture()}}}const Ht=[],k=[];function Ee(P){if(P.samples>0){if($t(P)===!1){const S=P.textures,G=P.width,K=P.height;let tt=a.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Tt=i.get(P),ct=S.length>1;if(ct)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const Kt=i.get(S[mt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Kt,0)}a.blitFramebuffer(0,0,G,K,0,0,G,K,tt,a.NEAREST),l===!0&&(Ht.length=0,k.length=0,Ht.push(a.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ht.push(Z),k.push(Z),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const Kt=i.get(S[mt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,Kt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Xt(P){return Math.min(n.maxSamples,P.samples)}function $t(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(P){const S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function se(P,S){const G=P.colorSpace,K=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==es&&G!==Ei&&(Zt.getTransfer(G)===ie?(K!==ri||tt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=It,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=$t}function Ym(a,t){function e(i,n=Ei){let s;const o=Zt.getTransfer(n);if(i===Ni)return a.UNSIGNED_BYTE;if(i===_r)return a.UNSIGNED_SHORT_4_4_4_4;if(i===xr)return a.UNSIGNED_SHORT_5_5_5_1;if(i===wc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===bc)return a.BYTE;if(i===Sc)return a.SHORT;if(i===ws)return a.UNSIGNED_SHORT;if(i===vr)return a.INT;if(i===vn)return a.UNSIGNED_INT;if(i===pi)return a.FLOAT;if(i===ki)return a.HALF_FLOAT;if(i===Tc)return a.ALPHA;if(i===Ec)return a.RGB;if(i===ri)return a.RGBA;if(i===Cc)return a.LUMINANCE;if(i===Ac)return a.LUMINANCE_ALPHA;if(i===Vn)return a.DEPTH_COMPONENT;if(i===Zn)return a.DEPTH_STENCIL;if(i===Mr)return a.RED;if(i===yr)return a.RED_INTEGER;if(i===Rc)return a.RG;if(i===br)return a.RG_INTEGER;if(i===Sr)return a.RGBA_INTEGER;if(i===ua||i===fa||i===pa||i===ma)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===zo||i===Uo||i===No)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===No)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===Bo||i===Oo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fo||i===Bo)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Go||i===Ho||i===Vo||i===Wo||i===Xo||i===$o||i===jo||i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===Qo||i===tr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Go)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tr)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ga||i===er||i===ir)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ga)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===er)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ir)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===nr||i===sr||i===ar)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ar)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}class Zm extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ft extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Km={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ze,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ie({vertexShader:Jm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e0 extends is{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new t0,m=e.getContextAttributes();let p=null,y=null;const x=[],M=[],E=new At;let C=null;const A=new Je;A.viewport=new me;const R=new Je;R.viewport=new me;const w=[A,R],b=new Zm;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=x[$];return Q===void 0&&(Q=new co,x[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=x[$];return Q===void 0&&(Q=new co,x[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=x[$];return Q===void 0&&(Q=new co,x[$]=Q),Q.getHandSpace()};function H($){const Q=M.indexOf($.inputSource);if(Q===-1)return;const at=x[Q];at!==void 0&&(at.update($.inputSource,$.frame,c||o),at.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",Y);for(let $=0;$<x.length;$++){const Q=M[$];Q!==null&&(M[$]=null,x[$].disconnect(Q))}D=null,O=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,y=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",q),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),n.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new li(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,at=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Zn:Vn,at=m.stencil?Yn:vn);const pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(pt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new li(u.textureWidth,u.textureHeight,{format:ri,type:Ni,depthTexture:new Xc(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),jt.setContext(n),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y($){for(let Q=0;Q<$.removed.length;Q++){const at=$.removed[Q],it=M.indexOf(at);it>=0&&(M[it]=null,x[it].disconnect(at))}for(let Q=0;Q<$.added.length;Q++){const at=$.added[Q];let it=M.indexOf(at);if(it===-1){for(let bt=0;bt<x.length;bt++)if(bt>=M.length){M.push(at),it=bt;break}else if(M[bt]===null){M[bt]=at,it=bt;break}if(it===-1)break}const pt=x[it];pt&&pt.connect(at)}}const z=new I,V=new I;function B($,Q,at){z.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(at.matrixWorld);const it=z.distanceTo(V),pt=Q.projectionMatrix.elements,bt=at.projectionMatrix.elements,It=pt[14]/(pt[10]-1),Ct=pt[14]/(pt[10]+1),wt=(pt[9]+1)/pt[5],Ht=(pt[9]-1)/pt[5],k=(pt[8]-1)/pt[0],Ee=(bt[8]+1)/bt[0],Xt=It*k,$t=It*Ee,St=it/(-k+Ee),se=St*-k;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(se),$.translateZ(St),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),pt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Rt=It+St,P=Ct+St,S=Xt-se,G=$t+(it-se),K=wt*Ct/P*Rt,tt=Ht*Ct/P*Rt;$.projectionMatrix.makePerspective(S,G,K,tt,Rt,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let Q=$.near,at=$.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(at=v.depthFar)),b.near=R.near=A.near=Q,b.far=R.far=A.far=at,(D!==b.near||O!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,O=b.far),A.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,b.layers.mask=A.layers.mask|R.layers.mask;const it=$.parent,pt=b.cameras;et(b,it);for(let bt=0;bt<pt.length;bt++)et(pt[bt],it);pt.length===2?B(b,A,R):b.projectionMatrix.copy(A.projectionMatrix),ot($,b,it)};function ot($,Q,at){at===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(at.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=rr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ft=null;function yt($,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const at=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;at.length!==b.cameras.length&&(b.cameras.length=0,it=!0);for(let bt=0;bt<at.length;bt++){const It=at[bt];let Ct=null;if(f!==null)Ct=f.getViewport(It);else{const Ht=d.getViewSubImage(u,It);Ct=Ht.viewport,bt===0&&(t.setRenderTargetTextures(y,Ht.colorTexture,u.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(y))}let wt=w[bt];wt===void 0&&(wt=new Je,wt.layers.enable(bt),wt.viewport=new me,w[bt]=wt),wt.matrix.fromArray(It.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(It.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),bt===0&&(b.matrix.copy(wt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),it===!0&&b.cameras.push(wt)}const pt=n.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const bt=d.getDepthInformation(at[0]);bt&&bt.isValid&&bt.texture&&v.init(t,bt,n.renderState)}}for(let at=0;at<x.length;at++){const it=M[at],pt=x[at];it!==null&&pt!==void 0&&pt.update(it,Q,c||o)}ft&&ft($,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const jt=new Wc;jt.setAnimationLoop(yt),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}}const ln=new ci,i0=new oe;function n0(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gc(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,ln.copy(M),ln.x*=-1,ln.y*=-1,ln.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ln)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function s0(a,t,e,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const M=x.program;i.uniformBlockBinding(y,M)}function c(y,x){let M=n[y.id];M===void 0&&(g(y),M=h(y),n[y.id]=M,y.addEventListener("dispose",m));const E=x.program;i.updateUBOMapping(y,E);const C=t.render.frame;s[y.id]!==C&&(u(y),s[y.id]=C)}function h(y){const x=d();y.__bindingPointIndex=x;const M=a.createBuffer(),E=y.__size,C=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,E,C),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,M),M}function d(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=n[y.id],M=y.uniforms,E=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let C=0,A=M.length;C<A;C++){const R=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,b=R.length;w<b;w++){const D=R[w];if(f(D,C,w,E)===!0){const O=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let Y=0;Y<H.length;Y++){const z=H[Y],V=v(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,a.bufferSubData(a.UNIFORM_BUFFER,O+q,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,O,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(y,x,M,E){const C=y.value,A=x+"_"+M;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{const R=E[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return E[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(y){const x=y.uniforms;let M=0;const E=16;for(let A=0,R=x.length;A<R;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,D=w.length;b<D;b++){const O=w[b],H=Array.isArray(O.value)?O.value:[O.value];for(let q=0,Y=H.length;q<Y;q++){const z=H[q],V=v(z),B=M%E,et=B%V.boundary,ot=B+et;M+=et,ot!==0&&E-ot<V.storage&&(M+=E-ot),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=V.storage}}}const C=M%E;return C>0&&(M+=E-C),y.__size=M,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),a.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const y in n)a.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class a0{constructor(t={}){const{canvas:e=jh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Ki,this.toneMappingExposure=1;const M=this;let E=!1,C=0,A=0,R=null,w=-1,b=null;const D=new me,O=new me;let H=null;const q=new zt(0);let Y=0,z=e.width,V=e.height,B=1,et=null,ot=null;const ft=new me(0,0,z,V),yt=new me(0,0,z,V);let jt=!1;const $=new wr;let Q=!1,at=!1;const it=new oe,pt=new oe,bt=new I,It=new me,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Ht(){return R===null?B:1}let k=i;function Ee(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mr}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),k===null){const U="webgl2";if(k=Ee(U,T),k===null)throw Ee(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xt,$t,St,se,Rt,P,S,G,K,tt,Z,Tt,ct,mt,Kt,nt,gt,kt,Ut,vt,Yt,Vt,le,L;function lt(){Xt=new hp(k),Xt.init(),Vt=new Ym(k,Xt),$t=new sp(k,Xt,t,Vt),St=new $m(k,Xt),$t.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),se=new fp(k),Rt=new Dm,P=new qm(k,Xt,St,Rt,$t,Vt,se),S=new op(M),G=new cp(M),K=new xd(k),le=new ip(k,K),tt=new dp(k,K,se,le),Z=new mp(k,tt,K,se),Ut=new pp(k,$t,P),nt=new ap(Rt),Tt=new Pm(M,S,G,Xt,$t,le,nt),ct=new n0(M,Rt),mt=new km,Kt=new Bm(Xt),kt=new ep(M,S,G,St,Z,f,l),gt=new Wm(M,Z,$t),L=new s0(k,se,$t,St),vt=new np(k,Xt,se),Yt=new up(k,Xt,se),se.programs=Tt.programs,M.capabilities=$t,M.extensions=Xt,M.properties=Rt,M.renderLists=mt,M.shadowMap=gt,M.state=St,M.info=se}lt();const j=new e0(M,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(z,V,!1))},this.getSize=function(T){return T.set(z,V)},this.setSize=function(T,U,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,V=U,e.width=Math.floor(T*B),e.height=Math.floor(U*B),W===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(z*B,V*B).floor()},this.setDrawingBufferSize=function(T,U,W){z=T,V=U,B=W,e.width=Math.floor(T*W),e.height=Math.floor(U*W),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,U,W,X){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,U,W,X),St.viewport(D.copy(ft).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(yt)},this.setScissor=function(T,U,W,X){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,U,W,X),St.scissor(O.copy(yt).multiplyScalar(B).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){St.setScissorTest(jt=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(T=!0,U=!0,W=!0){let X=0;if(T){let N=!1;if(R!==null){const st=R.texture.format;N=st===Sr||st===br||st===yr}if(N){const st=R.texture.type,dt=st===Ni||st===vn||st===ws||st===Yn||st===_r||st===xr,_t=kt.getClearColor(),xt=kt.getClearAlpha(),Nt=_t.r,Ot=_t.g,Mt=_t.b;dt?(g[0]=Nt,g[1]=Ot,g[2]=Mt,g[3]=xt,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Nt,v[1]=Ot,v[2]=Mt,v[3]=xt,k.clearBufferiv(k.COLOR,0,v))}else X|=k.COLOR_BUFFER_BIT}U&&(X|=k.DEPTH_BUFFER_BIT),W&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),mt.dispose(),Kt.dispose(),Rt.dispose(),S.dispose(),G.dispose(),Z.dispose(),le.dispose(),L.dispose(),Tt.dispose(),j.dispose(),j.removeEventListener("sessionstart",kr),j.removeEventListener("sessionend",Ir),en.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=se.autoReset,U=gt.enabled,W=gt.autoUpdate,X=gt.needsUpdate,N=gt.type;lt(),se.autoReset=T,gt.enabled=U,gt.autoUpdate=W,gt.needsUpdate=X,gt.type=N}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){const U=T.target;U.removeEventListener("dispose",Bt),pe(U)}function pe(T){De(T),Rt.remove(T)}function De(T){const U=Rt.get(T).programs;U!==void 0&&(U.forEach(function(W){Tt.releaseProgram(W)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,X,N,st){U===null&&(U=Ct);const dt=N.isMesh&&N.matrixWorld.determinant()<0,_t=rh(T,U,W,X,N);St.setMaterial(X,dt);let xt=W.index,Nt=1;if(X.wireframe===!0){if(xt=tt.getWireframeAttribute(W),xt===void 0)return;Nt=2}const Ot=W.drawRange,Mt=W.attributes.position;let Jt=Ot.start*Nt,ce=(Ot.start+Ot.count)*Nt;st!==null&&(Jt=Math.max(Jt,st.start*Nt),ce=Math.min(ce,(st.start+st.count)*Nt)),xt!==null?(Jt=Math.max(Jt,0),ce=Math.min(ce,xt.count)):Mt!=null&&(Jt=Math.max(Jt,0),ce=Math.min(ce,Mt.count));const de=ce-Jt;if(de<0||de===1/0)return;le.setup(N,X,_t,W,xt);let Oe,Qt=vt;if(xt!==null&&(Oe=K.get(xt),Qt=Yt,Qt.setIndex(Oe)),N.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*Ht()),Qt.setMode(k.LINES)):Qt.setMode(k.TRIANGLES);else if(N.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),St.setLineWidth(Et*Ht()),N.isLineSegments?Qt.setMode(k.LINES):N.isLineLoop?Qt.setMode(k.LINE_LOOP):Qt.setMode(k.LINE_STRIP)}else N.isPoints?Qt.setMode(k.POINTS):N.isSprite&&Qt.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,xi=N._multiDrawCounts,te=N._multiDrawCount,ei=xt?K.get(xt).bytesPerElement:1,yn=Rt.get(X).currentProgram.getUniforms();for(let Xe=0;Xe<te;Xe++)yn.setValue(k,"_gl_DrawID",Xe),Qt.render(Et[Xe]/ei,xi[Xe])}else if(N.isInstancedMesh)Qt.renderInstances(Jt,de,N.count);else if(W.isInstancedBufferGeometry){const Et=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,xi=Math.min(W.instanceCount,Et);Qt.renderInstances(Jt,de,xi)}else Qt.render(Jt,de)};function ee(T,U,W){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=Ve,T.needsUpdate=!0,Rs(T,U,W),T.side=tn,T.needsUpdate=!0,Rs(T,U,W),T.side=Pe):Rs(T,U,W)}this.compile=function(T,U,W=null){W===null&&(W=T),p=Kt.get(W),p.init(U),x.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==W&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const X=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){const _t=st[dt];ee(_t,W,N),X.add(_t)}else ee(st,W,N),X.add(st)}),x.pop(),p=null,X},this.compileAsync=function(T,U,W=null){const X=this.compile(T,U,W);return new Promise(N=>{function st(){if(X.forEach(function(dt){Rt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){N(T);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ti=null;function _i(T){ti&&ti(T)}function kr(){en.stop()}function Ir(){en.start()}const en=new Wc;en.setAnimationLoop(_i),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(T){ti=T,j.setAnimationLoop(T),T===null?en.stop():en.start()},j.addEventListener("sessionstart",kr),j.addEventListener("sessionend",Ir),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,U,R),p=Kt.get(T,x.length),p.init(U),x.push(p),pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(pt),at=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,at),m=mt.get(T,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const st=M.xr.getDepthSensingMesh();st!==null&&ka(st,U,-1/0,M.sortObjects)}ka(T,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(et,ot),wt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,wt&&kt.addToRenderList(m,T),this.info.render.frame++,Q===!0&&nt.beginShadows();const W=p.state.shadowsArray;gt.render(W,T,U),Q===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const st=U.cameras;if(N.length>0)for(let dt=0,_t=st.length;dt<_t;dt++){const xt=st[dt];Ur(X,N,T,xt)}wt&&kt.render(T);for(let dt=0,_t=st.length;dt<_t;dt++){const xt=st[dt];zr(m,T,xt,xt.viewport)}}else N.length>0&&Ur(X,N,T,U),wt&&kt.render(T),zr(m,T,U);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(M,T,U),le.resetDefaultState(),w=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],Q===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ka(T,U,W,X){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);const dt=Z.update(T),_t=T.material;_t.visible&&m.push(T,dt,_t,W,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const dt=Z.update(T),_t=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),It.copy(dt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(_t)){const xt=dt.groups;for(let Nt=0,Ot=xt.length;Nt<Ot;Nt++){const Mt=xt[Nt],Jt=_t[Mt.materialIndex];Jt&&Jt.visible&&m.push(T,dt,Jt,W,It.z,Mt)}}else _t.visible&&m.push(T,dt,_t,W,It.z,null)}}const st=T.children;for(let dt=0,_t=st.length;dt<_t;dt++)ka(st[dt],U,W,X)}function zr(T,U,W,X){const N=T.opaque,st=T.transmissive,dt=T.transparent;p.setupLightsView(W),Q===!0&&nt.setGlobalState(M.clippingPlanes,W),X&&St.viewport(D.copy(X)),N.length>0&&As(N,U,W),st.length>0&&As(st,U,W),dt.length>0&&As(dt,U,W),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ur(T,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new li(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?ki:Ni,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const st=p.state.transmissionRenderTarget[X.id],dt=X.viewport||D;st.setSize(dt.z,dt.w);const _t=M.getRenderTarget();M.setRenderTarget(st),M.getClearColor(q),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),wt&&kt.render(W);const xt=M.toneMapping;M.toneMapping=Ki;const Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&nt.setGlobalState(M.clippingPlanes,X),As(T,W,X),P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Mt=0,Jt=U.length;Mt<Jt;Mt++){const ce=U[Mt],de=ce.object,Oe=ce.geometry,Qt=ce.material,Et=ce.group;if(Qt.side===Pe&&de.layers.test(X.layers)){const xi=Qt.side;Qt.side=Ve,Qt.needsUpdate=!0,Nr(de,W,X,Oe,Qt,Et),Qt.side=xi,Qt.needsUpdate=!0,Ot=!0}}Ot===!0&&(P.updateMultisampleRenderTarget(st),P.updateRenderTargetMipmap(st))}M.setRenderTarget(_t),M.setClearColor(q,Y),Nt!==void 0&&(X.viewport=Nt),M.toneMapping=xt}function As(T,U,W){const X=U.isScene===!0?U.overrideMaterial:null;for(let N=0,st=T.length;N<st;N++){const dt=T[N],_t=dt.object,xt=dt.geometry,Nt=X===null?dt.material:X,Ot=dt.group;_t.layers.test(W.layers)&&Nr(_t,U,W,xt,Nt,Ot)}}function Nr(T,U,W,X,N,st){T.onBeforeRender(M,U,W,X,N,st),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(M,U,W,X,T,st),N.transparent===!0&&N.side===Pe&&N.forceSinglePass===!1?(N.side=Ve,N.needsUpdate=!0,M.renderBufferDirect(W,U,X,N,T,st),N.side=tn,N.needsUpdate=!0,M.renderBufferDirect(W,U,X,N,T,st),N.side=Pe):M.renderBufferDirect(W,U,X,N,T,st),T.onAfterRender(M,U,W,X,N,st)}function Rs(T,U,W){U.isScene!==!0&&(U=Ct);const X=Rt.get(T),N=p.state.lights,st=p.state.shadowsArray,dt=N.state.version,_t=Tt.getParameters(T,N.state,st,U,W),xt=Tt.getProgramCacheKey(_t);let Nt=X.programs;X.environment=T.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(T.isMeshStandardMaterial?G:S).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Bt),Nt=new Map,X.programs=Nt);let Ot=Nt.get(xt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===dt)return Br(T,_t),Ot}else _t.uniforms=Tt.getUniforms(T),T.onBeforeCompile(_t,M),Ot=Tt.acquireProgram(_t,xt),Nt.set(xt,Ot),X.uniforms=_t.uniforms;const Mt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Br(T,_t),X.needsLights=ch(T),X.lightsStateVersion=dt,X.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Fr(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=_a.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Br(T,U){const W=Rt.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function rh(T,U,W,X,N){U.isScene!==!0&&(U=Ct),P.resetTextureUnits();const st=U.fog,dt=X.isMeshStandardMaterial?U.environment:null,_t=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,xt=(X.isMeshStandardMaterial?G:S).get(X.envMap||dt),Nt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Mt=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,ce=!!W.morphAttributes.color;let de=Ki;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(de=M.toneMapping);const Oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=Oe!==void 0?Oe.length:0,Et=Rt.get(X),xi=p.state.lights;if(Q===!0&&(at===!0||T!==b)){const Ze=T===b&&X.id===w;nt.setState(X,T,Ze)}let te=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==xi.state.version||Et.outputColorSpace!==_t||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==xt||X.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Nt||Et.vertexTangents!==Ot||Et.morphTargets!==Mt||Et.morphNormals!==Jt||Et.morphColors!==ce||Et.toneMapping!==de||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=X.version);let ei=Et.currentProgram;te===!0&&(ei=Rs(X,U,N));let yn=!1,Xe=!1,os=!1;const ue=ei.getUniforms(),hi=Et.uniforms;if(St.useProgram(ei.program)&&(yn=!0,Xe=!0,os=!0),X.id!==w&&(w=X.id,Xe=!0),yn||b!==T){St.buffers.depth.getReversed()?(it.copy(T.projectionMatrix),Yh(it),Zh(it),ue.setValue(k,"projectionMatrix",it)):ue.setValue(k,"projectionMatrix",T.projectionMatrix),ue.setValue(k,"viewMatrix",T.matrixWorldInverse);const Bi=ue.map.cameraPosition;Bi!==void 0&&Bi.setValue(k,bt.setFromMatrixPosition(T.matrixWorld)),$t.logarithmicDepthBuffer&&ue.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Xe=!0,os=!0)}if(N.isSkinnedMesh){ue.setOptional(k,N,"bindMatrix"),ue.setOptional(k,N,"bindMatrixInverse");const Ze=N.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ue.setValue(k,"boneTexture",Ze.boneTexture,P))}N.isBatchedMesh&&(ue.setOptional(k,N,"batchingTexture"),ue.setValue(k,"batchingTexture",N._matricesTexture,P),ue.setOptional(k,N,"batchingIdTexture"),ue.setValue(k,"batchingIdTexture",N._indirectTexture,P),ue.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(k,"batchingColorTexture",N._colorsTexture,P));const rs=W.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Ut.update(N,W,ei),(Xe||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ue.setValue(k,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hi.envMap.value=xt,hi.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(hi.envMapIntensity.value=U.environmentIntensity),Xe&&(ue.setValue(k,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&lh(hi,os),st&&X.fog===!0&&ct.refreshFogUniforms(hi,st),ct.refreshMaterialUniforms(hi,X,B,V,p.state.transmissionRenderTarget[T.id]),_a.upload(k,Fr(Et),hi,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_a.upload(k,Fr(Et),hi,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(k,"center",N.center),ue.setValue(k,"modelViewMatrix",N.modelViewMatrix),ue.setValue(k,"normalMatrix",N.normalMatrix),ue.setValue(k,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ze=X.uniformsGroups;for(let Bi=0,Oi=Ze.length;Bi<Oi;Bi++){const Or=Ze[Bi];L.update(Or,ei),L.bind(Or,ei)}}return ei}function lh(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ch(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,W){Rt.get(T.texture).__webglTexture=U,Rt.get(T.depthTexture).__webglTexture=W;const X=Rt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const W=Rt.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,W=0){R=T,C=U,A=W;let X=!0,N=null,st=!1,dt=!1;if(T){const xt=Rt.get(T);if(xt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(xt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(xt.__hasExternalTextures)P.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Mt=T.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&Rt.has(Mt)&&(T.width!==Mt.image.width||T.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const Ot=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][W]:N=Ot[U],st=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?N=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[W]:N=Ot,D.copy(T.viewport),O.copy(T.scissor),H=T.scissorTest}else D.copy(ft).multiplyScalar(B).floor(),O.copy(yt).multiplyScalar(B).floor(),H=jt;if(St.bindFramebuffer(k.FRAMEBUFFER,N)&&X&&St.drawBuffers(T,N),St.viewport(D),St.scissor(O),St.setScissorTest(H),st){const xt=Rt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,W)}else if(dt){const xt=Rt.get(T.texture),Nt=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.__webglTexture,W||0,Nt)}w=-1},this.readRenderTargetPixels=function(T,U,W,X,N,st,dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){St.bindFramebuffer(k.FRAMEBUFFER,_t);try{const xt=T.texture,Nt=xt.format,Ot=xt.type;if(!$t.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-X&&W>=0&&W<=T.height-N&&k.readPixels(U,W,X,N,Vt.convert(Nt),Vt.convert(Ot),st)}finally{const xt=R!==null?Rt.get(R).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,X,N,st,dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){const xt=T.texture,Nt=xt.format,Ot=xt.type;if(!$t.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-X&&W>=0&&W<=T.height-N){St.bindFramebuffer(k.FRAMEBUFFER,_t);const Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(U,W,X,N,Vt.convert(Nt),Vt.convert(Ot),0);const Jt=R!==null?Rt.get(R).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,Jt);const ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qh(k,ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(Mt),k.deleteSync(ce),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,W=0){T.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-W),N=Math.floor(T.image.width*X),st=Math.floor(T.image.height*X),dt=U!==null?U.x:0,_t=U!==null?U.y:0;P.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,dt,_t,N,st),St.unbindTexture()},this.copyTextureToTexture=function(T,U,W=null,X=null,N=0){T.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],U=arguments[2],N=arguments[3]||0,W=null);let st,dt,_t,xt,Nt,Ot,Mt,Jt,ce;const de=T.isCompressedTexture?T.mipmaps[N]:T.image;W!==null?(st=W.max.x-W.min.x,dt=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,xt=W.min.x,Nt=W.min.y,Ot=W.isBox3?W.min.z:0):(st=de.width,dt=de.height,_t=de.depth||1,xt=0,Nt=0,Ot=0),X!==null?(Mt=X.x,Jt=X.y,ce=X.z):(Mt=0,Jt=0,ce=0);const Oe=Vt.convert(U.format),Qt=Vt.convert(U.type);let Et;U.isData3DTexture?(P.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const xi=k.getParameter(k.UNPACK_ROW_LENGTH),te=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ei=k.getParameter(k.UNPACK_SKIP_PIXELS),yn=k.getParameter(k.UNPACK_SKIP_ROWS),Xe=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Nt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ot);const os=T.isDataArrayTexture||T.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const hi=Rt.get(T),rs=Rt.get(U),Ze=Rt.get(hi.__renderTarget),Bi=Rt.get(rs.__renderTarget);St.bindFramebuffer(k.READ_FRAMEBUFFER,Ze.__webglFramebuffer),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Oi=0;Oi<_t;Oi++)os&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,N,Ot+Oi),T.isDepthTexture?(ue&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,N,ce+Oi),k.blitFramebuffer(xt,Nt,st,dt,Mt,Jt,st,dt,k.DEPTH_BUFFER_BIT,k.NEAREST)):ue?k.copyTexSubImage3D(Et,N,Mt,Jt,ce+Oi,xt,Nt,st,dt):k.copyTexSubImage2D(Et,N,Mt,Jt,ce+Oi,xt,Nt,st,dt);St.bindFramebuffer(k.READ_FRAMEBUFFER,null),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ue?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Et,N,Mt,Jt,ce,st,dt,_t,Oe,Qt,de.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,N,Mt,Jt,ce,st,dt,_t,Oe,de.data):k.texSubImage3D(Et,N,Mt,Jt,ce,st,dt,_t,Oe,Qt,de):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,N,Mt,Jt,st,dt,Oe,Qt,de.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,N,Mt,Jt,de.width,de.height,Oe,de.data):k.texSubImage2D(k.TEXTURE_2D,N,Mt,Jt,st,dt,Oe,Qt,de);k.pixelStorei(k.UNPACK_ROW_LENGTH,xi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ei),k.pixelStorei(k.UNPACK_SKIP_ROWS,yn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe),N===0&&U.generateMipmaps&&k.generateMipmap(Et),St.unbindTexture()},this.copyTextureToTexture3D=function(T,U,W=null,X=null,N=0){return T.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],U=arguments[3],N=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,W,X,N)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,St.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class bs{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new bs(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class o0 extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class r0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=or,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new I;class ya{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ya(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zc extends xn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Un;const us=new I,Nn=new I,Fn=new I,Bn=new At,fs=new At,Kc=new oe,Ks=new I,ps=new I,Js=new I,Nl=new At,ho=new At,Fl=new At;class l0 extends Me{constructor(t=new Zc){if(super(),this.isSprite=!0,this.type="Sprite",Un===void 0){Un=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new r0(e,5);Un.setIndex([0,1,2,0,2,3]),Un.setAttribute("position",new ya(i,3,0,!1)),Un.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=Un,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nn.setFromMatrixScale(this.matrixWorld),Kc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nn.multiplyScalar(-Fn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Qs(Ks.set(-.5,-.5,0),Fn,o,Nn,n,s),Qs(ps.set(.5,-.5,0),Fn,o,Nn,n,s),Qs(Js.set(.5,.5,0),Fn,o,Nn,n,s),Nl.set(0,0),ho.set(1,0),Fl.set(1,1);let r=t.ray.intersectTriangle(Ks,ps,Js,!1,us);if(r===null&&(Qs(ps.set(-.5,.5,0),Fn,o,Nn,n,s),ho.set(0,1),r=t.ray.intersectTriangle(Ks,Js,ps,!1,us),r===null))return;const l=t.ray.origin.distanceTo(us);l<t.near||l>t.far||e.push({distance:l,point:us.clone(),uv:Qe.getInterpolation(us,Ks,ps,Js,Nl,ho,Fl,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qs(a,t,e,i,n,s){Bn.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(fs.x=s*Bn.x-n*Bn.y,fs.y=n*Bn.x+s*Bn.y):fs.copy(Bn),a.copy(t),a.x+=fs.x,a.y+=fs.y,a.applyMatrix4(Kc)}class c0 extends ze{constructor(t=null,e=1,i=1,n,s,o,r,l,c=We,h=We,d,u){super(null,o,r,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends Be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const On=new oe,Ol=new oe,ta=[],Gl=new _n,h0=new oe,ms=new F,gs=new ns;class Cr extends F{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,h0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,On),Gl.copy(t.boundingBox).applyMatrix4(On),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,On),gs.copy(t.boundingSphere).applyMatrix4(On),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,On),Ol.multiplyMatrices(i,On),ms.matrixWorld=Ol,ms.raycast(t,ta);for(let o=0,r=ta.length;o<r;o++){const l=ta[o];l.instanceId=s,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new c0(new Float32Array(n*this.count),n,this.count,Mr,pi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=r,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class d0 extends xn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new oe,cr=new Uc,ea=new ns,ia=new I;class u0 extends Me{constructor(t=new Te,e=new d0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(n),ea.radius+=s,t.ray.intersectsSphere(ea)===!1)return;Hl.copy(n).invert(),cr.copy(t.ray).applyMatrix4(Hl);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=c.getX(g);ia.fromBufferAttribute(d,m),Vl(ia,m,l,n,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)ia.fromBufferAttribute(d,g),Vl(ia,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Vl(a,t,e,i,n,s,o){const r=cr.distanceSqToPoint(a);if(r<e){const l=new I;cr.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Jc extends ze{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class La extends Te{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new I,h=new At;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends Te{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function y(){const M=new I,E=new I;let C=0;const A=(e-t)/i;for(let R=0;R<=s;R++){const w=[],b=R/s,D=b*(e-t)+t;for(let O=0;O<=n;O++){const H=O/n,q=H*l+r,Y=Math.sin(q),z=Math.cos(q);E.x=D*Y,E.y=-b*i+m,E.z=D*z,d.push(E.x,E.y,E.z),M.set(Y,A,z).normalize(),u.push(M.x,M.y,M.z),f.push(H,1-b),w.push(g++)}v.push(w)}for(let R=0;R<n;R++)for(let w=0;w<s;w++){const b=v[w][R],D=v[w+1][R],O=v[w+1][R+1],H=v[w][R+1];(t>0||w!==0)&&(h.push(b,D,H),C+=3),(e>0||w!==s-1)&&(h.push(D,O,H),C+=3)}c.addGroup(p,C,0),p+=C}function x(M){const E=g,C=new At,A=new I;let R=0;const w=M===!0?t:e,b=M===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;const D=g;for(let O=0;O<=n;O++){const q=O/n*l+r,Y=Math.cos(q),z=Math.sin(q);A.x=w*z,A.y=m*b,A.z=w*Y,d.push(A.x,A.y,A.z),u.push(0,b,0),C.x=Y*.5+.5,C.y=z*.5*b+.5,f.push(C.x,C.y),g++}for(let O=0;O<n;O++){const H=E+O,q=D+O;M===!0?h.push(q,q+1,H):h.push(q+1,q,H),R+=3}c.addGroup(p,R,M===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Re extends Lt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Re(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ar extends Te{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const x=new I,M=new I,E=new I;for(let C=0;C<e.length;C+=3)f(e[C+0],x),f(e[C+1],M),f(e[C+2],E),l(x,M,E,y)}function l(y,x,M,E){const C=E+1,A=[];for(let R=0;R<=C;R++){A[R]=[];const w=y.clone().lerp(M,R/C),b=x.clone().lerp(M,R/C),D=C-R;for(let O=0;O<=D;O++)O===0&&R===C?A[R][O]=w:A[R][O]=w.clone().lerp(b,O/D)}for(let R=0;R<C;R++)for(let w=0;w<2*(C-R)-1;w++){const b=Math.floor(w/2);w%2===0?(u(A[R][b+1]),u(A[R+1][b]),u(A[R][b])):(u(A[R][b+1]),u(A[R+1][b+1]),u(A[R+1][b]))}}function c(y){const x=new I;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(y),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function h(){const y=new I;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const M=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(M,1-E)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){const x=o[y+0],M=o[y+2],E=o[y+4],C=Math.max(x,M,E),A=Math.min(x,M,E);C>.9&&A<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,x){const M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const y=new I,x=new I,M=new I,E=new I,C=new At,A=new At,R=new At;for(let w=0,b=0;w<s.length;w+=9,b+=6){y.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),M.set(s[w+6],s[w+7],s[w+8]),C.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),E.copy(y).add(x).add(M).divideScalar(3);const D=m(E);v(C,b+0,y,D),v(A,b+2,x,D),v(R,b+4,M,D)}}function v(y,x,M,E){E<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.vertices,t.indices,t.radius,t.details)}}class Fi extends Ar{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fi(t.radius,t.detail)}}class Cs extends Te{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new I,g=new At;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,x=y,M=y+i+1,E=y+i+2,C=y+1;r.push(x,M,C),r.push(M,E,C)}}this.setIndex(r),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rr extends Te{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){const C=E/e;d.x=-t*Math.cos(n+C*s)*Math.sin(o+x*r),d.y=t*Math.cos(o+x*r),d.z=t*Math.sin(n+C*s)*Math.sin(o+x*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const x=h[p][y+1],M=h[p][y],E=h[p+1][y],C=h[p+1][y+1];(p!==0||o>0)&&f.push(x,M,C),(p!==i-1||l<Math.PI)&&f.push(M,E,C)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ai extends Te{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class f0 extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class qt extends xn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qc extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class p0 extends Qc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uo=new oe,Wl=new I,Xl=new I;class m0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class g0 extends m0{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $l extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new g0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class v0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mr);const th={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _0=new Tr(-1,1,1,-1,0,1);class x0 extends Te{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const M0=new x0;class Pr{constructor(t){this._mesh=new F(M0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class y0 extends as{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ts.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ql extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class b0 extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class S0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new At);this._width=i.width,this._height=i.height,e=new li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y0(th),this.copyPass.material.blending=Di,this.clock=new v0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ql!==void 0&&(o instanceof ql?i=!0:o instanceof b0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class w0 extends as{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const T0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Jn extends as{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new li(s,o,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new li(s,o,{type:ki});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new li(s,o,{type:ki});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const r=T0;this.highPassUniforms=Ts.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new At(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=th;this.copyUniforms=Ts.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Li,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new zt,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new Pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Jn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Jn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Jn.BlurDirectionX=new At(1,0);Jn.BlurDirectionY=new At(0,1);const E0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class C0 extends as{constructor(){super();const t=E0;this.uniforms=Ts.clone(t.uniforms),this.material=new f0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Qi=160,Qn=Qi/2,hr=.55,dr=2,fo=1,ba=4,na=5,A0=600,eh=4,R0="lego_ninjago_spinjitzu_surge_save_v1",fe={kai:{id:"kai",name:"凯 (Kai)",title:"烈焰火之忍者",element:"fire",initialSkill:"flame_slash",color:"#e63946",accentColor:"#ffb703",visorColor:"#1d1e22",weaponType:"katana",baseHp:120,baseSpeed:7.4,baseDamage:1.05,passiveName:"赤焰斗志",passiveDesc:"暴击率 +8%，火焰与连携爆伤提高 15%。",spinjitzuName:"烈焰旋风斩",spinjitzuDesc:"化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。"},jay:{id:"jay",name:"杰 (Jay)",title:"疾电雷之忍者",element:"lightning",initialSkill:"thunder_shuriken",color:"#2563eb",accentColor:"#fde047",visorColor:"#0f172a",weaponType:"nunchaku",baseHp:105,baseSpeed:8.1,baseDamage:1,passiveName:"疾电身法",passiveDesc:"基础移速 +10%，瞬步冷却缩短 15%。",spinjitzuName:"雷霆暴走旋风",spinjitzuDesc:"释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。"},zane:{id:"zane",name:"赞 (Zane)",title:"极寒冰之忍者",element:"ice",initialSkill:"frost_shuriken",color:"#f1f5f9",accentColor:"#38bdf8",visorColor:"#0ea5e9",weaponType:"shuriken",baseHp:110,baseSpeed:7.3,baseDamage:1,passiveName:"钛合金核心",passiveDesc:"自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。",spinjitzuName:"极寒冰晶旋风",spinjitzuDesc:"掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。"},cole:{id:"cole",name:"寇 (Cole)",title:"磐石土之忍者",element:"earth",initialSkill:"earth_hammer",color:"#27272a",accentColor:"#f59e0b",visorColor:"#f97316",weaponType:"scythe",baseHp:150,baseSpeed:6.9,baseDamage:1.12,passiveName:"大地体魄",passiveDesc:"初始生命 +30，重击击退效果与近战范围 +15%。",spinjitzuName:"碎岩震荡旋风",spinjitzuDesc:"厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。"},lloyd:{id:"lloyd",name:"劳埃德 (Lloyd)",title:"传奇绿色能量忍者",element:"energy",initialSkill:"green_orb",color:"#16a34a",accentColor:"#facc15",visorColor:"#14532d",weaponType:"dao",baseHp:125,baseSpeed:7.6,baseDamage:1.1,passiveName:"终极之子",passiveDesc:"全伤害 +10%，经验宝石吸取收益 +15%。",spinjitzuName:"黄金神龙旋风",spinjitzuDesc:"绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。"}},P0=[fe.kai,fe.jay,fe.zane,fe.cole,fe.lloyd],re={flame_slash:{id:"flame_slash",name:"烈焰斩",element:"fire",color:"#ff5722",iconLabel:"炎",description:"向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。",lv5Name:"阳炎双极斩 [黄金终阶]",lv5Description:"360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。",baseCooldown:1.15,baseDamage:26,range:4.4,projectileCount:1,tag:"近战扇形 · 灼烧"},thunder_shuriken:{id:"thunder_shuriken",name:"雷电手里剑",element:"lightning",color:"#3b82f6",iconLabel:"雷",description:"朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。",lv5Name:"天雷连锁阵 [黄金终阶]",lv5Description:"齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。",baseCooldown:.95,baseDamage:20,range:13.5,projectileCount:2,tag:"远程弹射 · 感电"},frost_shuriken:{id:"frost_shuriken",name:"寒冰飞镖",element:"ice",color:"#38bdf8",iconLabel:"冰",description:"发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。",lv5Name:"绝对零度星环 [黄金终阶]",lv5Description:"发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。",baseCooldown:1.05,baseDamage:19,range:12.5,projectileCount:3,tag:"散射控制 · 冰霜"},earth_hammer:{id:"earth_hammer",name:"大地重锤",element:"earth",color:"#d97706",iconLabel:"岩",description:"朝周围重砸引发范围地震波，击退敌群并造成高额钝击。",lv5Name:"崩山地震波 [黄金终阶]",lv5Description:"连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。",baseCooldown:1.75,baseDamage:36,range:4.8,projectileCount:1,tag:"范围重击 · 击退"},green_orb:{id:"green_orb",name:"绿能灵球",element:"energy",color:"#22c55e",iconLabel:"能",description:"生成环绕自身的绿能光球，自动穿透撞击附近敌群。",lv5Name:"神龙圣域卫星 [黄金终阶]",lv5Description:"5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。",baseCooldown:1.4,baseDamage:22,range:5.5,projectileCount:2,tag:"环绕护体 · 穿透"},cyclone_chain:{id:"cyclone_chain",name:"旋风锁链",element:"wind",color:"#10b981",iconLabel:"风",description:"挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。",lv5Name:"疾风龙卷涡流 [黄金终阶]",lv5Description:"形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。",baseCooldown:1.35,baseDamage:21,range:5.4,projectileCount:1,tag:"旋风聚怪 · 切割"},water_shield:{id:"water_shield",name:"水流护盾",element:"water",color:"#06b6d4",iconLabel:"水",description:"定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。",lv5Name:"沧海潮汐壁垒 [黄金终阶]",lv5Description:"护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。",baseCooldown:3,baseDamage:24,range:5,projectileCount:1,tag:"护盾回复 · 击退"},gold_kunai:{id:"gold_kunai",name:"黄金苦无",element:"gold",color:"#fbbf24",iconLabel:"金",description:"自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。",lv5Name:"大师神兵雨 [黄金终阶]",lv5Description:"高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。",baseCooldown:.72,baseDamage:20,range:14.5,projectileCount:2,tag:"自动锁敌 · 高暴"}},ih=Object.values(re),ts={overload_blast:{id:"overload_blast",name:"过载爆炎",elements:["fire","lightning"],skillsHint:["flame_slash","thunder_shuriken"],color:"#ff6b35",description:"火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！",cooldown:.65,baseDamage:56,radius:4.5},superconduct_storm:{id:"superconduct_storm",name:"超导霜雷",elements:["ice","lightning"],skillsHint:["frost_shuriken","thunder_shuriken"],color:"#60a5fa",description:"冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。",cooldown:.75,baseDamage:50,radius:5},quake_pull:{id:"quake_pull",name:"聚怪震地",elements:["earth","wind"],skillsHint:["earth_hammer","cyclone_chain"],color:"#eab308",description:"疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。",cooldown:.9,baseDamage:62,radius:5.4},melt_steam:{id:"melt_steam",name:"融化蒸汽波",elements:["fire","ice"],skillsHint:["flame_slash","frost_shuriken"],color:"#fb7185",description:"极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。",cooldown:.7,baseDamage:60,radius:4.6},golden_barrage:{id:"golden_barrage",name:"黄金齐射",elements:["gold","energy"],skillsHint:["gold_kunai","green_orb"],color:"#fde047",description:"黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。",cooldown:.85,baseDamage:54,radius:6},tide_counter:{id:"tide_counter",name:"蓄浪反击",elements:["water","lightning"],skillsHint:["water_shield","thunder_shuriken"],color:"#22d3ee",description:"水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。",cooldown:.8,baseDamage:58,radius:5.5}},mn=Object.values(ts),Dr={twin_echo:{id:"twin_echo",name:"双生回响卷轴",color:"#a855f7",description:"所有武器技能冷却缩减 12%，每层额外提高触发频率。",maxStacks:3},magnet_amp:{id:"magnet_amp",name:"聚宝磁力核心",color:"#38bdf8",description:"拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。",maxStacks:3},wind_step:{id:"wind_step",name:"神行疾风步",color:"#34d399",description:"移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。",maxStacks:3},crit_art:{id:"crit_art",name:"黄金秘传剑意",color:"#facc15",description:"暴击率 +10%，暴击伤害额外 +20%。",maxStacks:3},elem_overload:{id:"elem_overload",name:"元素共鸣核心",color:"#f97316",description:"全元素伤害 +12%，且元素连携爆发伤害提升 25%。",maxStacks:3},shield_regen:{id:"shield_regen",name:"磐石护盾法阵",color:"#06b6d4",description:"护盾上限 +25，每秒自动恢复 2.5 点护盾。",maxStacks:3},spin_extend:{id:"spin_extend",name:"旋风永动秘诀",color:"#ec4899",description:"旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。",maxStacks:3},reroll_blessing:{id:"reroll_blessing",name:"吴大师的赐福",color:"#eab308",description:"立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。",maxStacks:3}},D0=Object.values(Dr),Pi={gold_titan:{id:"gold_titan",name:"黄金机械泰坦",subtitle:"第5格重装机甲援护",color:"#f59e0b",description:"定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。",cooldown:11,duration:5.5},element_dragon:{id:"element_dragon",name:"四元素神龙",subtitle:"第5格空中巡航龙息",color:"#22c55e",description:"神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。",cooldown:9.5,duration:5},bounty_barrage:{id:"bounty_barrage",name:"命运赏金号炮击",subtitle:"第5格浮空战舰轰炸",color:"#ef4444",description:"呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。",cooldown:10,duration:3.5},spinjitzu_turret:{id:"spinjitzu_turret",name:"乐高旋转炮台",subtitle:"第5格自动火力矩阵",color:"#3b82f6",description:"在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。",cooldown:8.5,duration:6},wu_lantern:{id:"wu_lantern",name:"吴大师圣光灯笼",subtitle:"第5格守护与净化结界",color:"#fde047",description:"持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。",cooldown:10,duration:5}},nh=Object.values(Pi),zi=[{id:"dojo_plaza",name:"旋风道场广场",subtitle:"安全起点 · 吴大师修道院",themeColor:"#f59e0b",groundColor:"#3f3b36",minX:-24,maxX:24,minZ:-24,maxZ:24,dangerLevel:1,description:"红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。"},{id:"sakura_alley",name:"樱花灯笼巷",subtitle:"北部街区 · 元素神坛所在",themeColor:"#f472b6",groundColor:"#312b38",minX:-80,maxX:80,minZ:-80,maxZ:-24,dangerLevel:2,description:"飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。"},{id:"forge_quarter",name:"凯氏铁匠坊",subtitle:"西部街区 · 炽热熔炉所在",themeColor:"#ef4444",groundColor:"#382926",minX:-80,maxX:-24,minZ:-24,maxZ:24,dangerLevel:3,description:"火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。"},{id:"bell_courtyard",name:"翡翠钟楼台",subtitle:"东部街区 · 古钟守卫所在",themeColor:"#10b981",groundColor:"#253530",minX:24,maxX:80,minZ:-24,maxZ:24,dangerLevel:3,description:"青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。"},{id:"noodle_market",name:"陈大师面馆街",subtitle:"西南街区 · 补给镖车起点",themeColor:"#fb923c",groundColor:"#3a3026",minX:-80,maxX:0,minZ:24,maxZ:80,dangerLevel:2,description:"热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。"},{id:"ninjago_harbor",name:"幻影旧港湾",subtitle:"东南街区 · 港湾灯塔所在",themeColor:"#38bdf8",groundColor:"#22313f",minX:0,maxX:80,minZ:24,maxZ:80,dangerLevel:4,description:"海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。"}],Xn=[{id:"fac_altar",type:"altar_hold",name:"元素神坛净化",zoneId:"sakura_alley",zoneName:"樱花灯笼巷",x:0,z:-54,radius:7.5,target:12,duration:12,rewardDesc:"完成立刻全员回血 + 召唤援护补给卡",color:"#f472b6"},{id:"fac_cart",type:"escort_cart",name:"面条补给车护送",zoneId:"noodle_market",zoneName:"陈大师面馆街",x:-48,z:54,radius:7,target:100,duration:20,rewardDesc:"护送抵达道场南门，爆出大量 Studs 与经验块",color:"#fb923c"},{id:"fac_forge",type:"forge_purge",name:"铁匠熔炉净化",zoneId:"forge_quarter",zoneName:"凯氏铁匠坊",x:-54,z:2,radius:8,target:1,duration:30,rewardDesc:"击破熔炉守卫精英，永久强化武器伤害并掉落金币雨",color:"#ef4444"},{id:"fac_bell",type:"bell_guardian",name:"翡翠古钟充能",zoneId:"bell_courtyard",zoneName:"翡翠钟楼台",x:54,z:2,radius:7.5,target:10,duration:10,rewardDesc:"古钟鸣响震晕全场敌人，并解锁/升级第5格援护",color:"#10b981"},{id:"fac_beacon",type:"harbor_beacon",name:"旧港灯塔点火",zoneId:"ninjago_harbor",zoneName:"幻影旧港湾",x:48,z:54,radius:7.5,target:10,duration:10,rewardDesc:"点亮灯塔触发全屏赏金炮击清场并获得大量 Studs",color:"#38bdf8"}],he={boss_samukai:{kind:"boss_samukai",name:"萨穆凯 (Samukai)",title:"血雷四臂战将",spawnTimeSec:180,baseHp:6200,speed:5.4,damage:32,radius:1.65,color:"#e2e8f0",accentColor:"#ef4444",skillsDesc:"血雷跃空砸地 · 血雷图腾减伤阵 · 全屏血雷天罚(需闪避) · 猩红雷暴狂暴"},boss_pythor:{kind:"boss_pythor",name:"派梭 (Pythor)",title:"阿纳康德莱毒王",spawnTimeSec:360,baseHp:13500,speed:5.9,damage:38,radius:1.7,color:"#7c3aed",accentColor:"#a3e635",skillsDesc:"光学隐身突袭 · 蛇族毒牙祭坛 · 白化毒王蜕变 · 大吞噬者毒蚀震波(需闪避)"},boss_garmadon:{kind:"boss_garmadon",name:"加满都魔王 (Lord Garmadon)",title:"四武器暗影霸主",spawnTimeSec:600,baseHp:26e3,speed:5.6,damage:46,radius:2,color:"#18181b",accentColor:"#a855f7",skillsDesc:"四大黄金武器共鸣 · 四元素暗影柱 · 鬼族真身觉醒 · 暗影毁灭新星(需闪避)"}},gi={enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1},L0={standard:{name:"标准忍者",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1},hard:{name:"大师炼狱",enemyHpMult:1.45,enemyDamageMult:1.35,enemySpeedMult:1.12,spawnRateMult:1.25,studsMult:1.5},custom:{name:"自定义",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1}};function Zi(a,t){if(a!=="custom")return L0[a];const e=t??gi,i=Math.max(.5,Math.min(3,e.enemyHpMult)),n=Math.max(.5,Math.min(3,e.enemyDamageMult)),s=Math.max(.7,Math.min(1.8,e.enemySpeedMult)),o=Math.max(.5,Math.min(2.5,e.spawnRateMult)),r=i*.32+n*.3+s*.16+o*.22,l=Math.max(.5,Math.min(2.5,Number(r.toFixed(2))));return{name:"自定义",enemyHpMult:i,enemyDamageMult:n,enemySpeedMult:s,spawnRateMult:o,studsMult:l}}const mi={hp:{id:"hp",name:"铁骨体魄",description:"每级永久增加所有忍者初始最大生命值。",maxLevel:8,baseCost:60,costStep:50,bonusPerLevel:15,unit:"HP"},attack:{id:"attack",name:"黄金武器锻造",description:"每级永久提升全技能与连携伤害倍率。",maxLevel:8,baseCost:80,costStep:65,bonusPerLevel:6,unit:"%"},magnet:{id:"magnet",name:"旋风引力场",description:"每级永久扩大经验方块与 Studs 拾取半径。",maxLevel:6,baseCost:50,costStep:45,bonusPerLevel:.75,unit:"m"},speed:{id:"speed",name:"忍者疾行术",description:"每级永久提高基础移动速度。",maxLevel:6,baseCost:70,costStep:55,bonusPerLevel:4,unit:"%"},revive:{id:"revive",name:"吴大师的不屈契约",description:"每级提供 1 次局内免费原地复活并震退周围敌人。",maxLevel:2,baseCost:300,costStep:450,bonusPerLevel:1,unit:"次"}},k0=Object.values(mi),ve={skeleton:"骷髅战士",serpentine:"蛇怪游击兵",stone_charger:"石甲冲锋怪",bone_archer:"白骨弓箭手",shadow_elite:"暗影精英",treasure_goblin:"黄金盗宝骷髅",blood_totem:"血雷图腾",fang_altar:"蛇族毒牙祭坛",shadow_pillar:"暗影共鸣柱",boss_samukai:"萨穆凯 (Samukai)",boss_pythor:"派梭 (Pythor)",boss_garmadon:"加满都魔王 (Lord Garmadon)"},ur={sfxVolume:.7,bgmVolume:.45,showDamageNumbers:!0,screenShake:!0,cameraDistance:1,quality:"high",bloomEnabled:!0,showTouchControls:"auto",flowDirectorEnabled:!0,cinematicsEnabled:!0},po=["intro_kai","intro_jay","intro_zane","intro_cole","intro_lloyd","boss_samukai","boss_pythor","boss_garmadon","victory_kai","victory_jay","victory_zane","victory_cole","victory_lloyd"],vi={dojo_plaza:{x:0,z:14},sakura_alley:{x:0,z:-43},forge_quarter:{x:-45,z:2},bell_courtyard:{x:45,z:2},noodle_market:{x:-38,z:50},ninjago_harbor:{x:42,z:46}};function vs(a,t,e=0){const i=fe[a],n=vi[t]??vi.dojo_plaza;return{slotId:`intro_${a}`,kind:"intro",label:`${i.name.split(" ")[0]} · 出场`,badge:"英雄登场 · SPINJITZU",title:i.name,subtitle:`${i.title} · ${i.spinjitzuName}`,accentColor:i.accentColor,ninjaId:a,defaultZoneId:t,defaultPos:{...n},fallbackFile:"intro_default",startPreset:{yaw:.52+e,pitch:.14,distance:9.2,heightOffset:1.05,lateralOffset:-.6,actorFacing:.18,pose:"spinjitzu"},endPreset:{yaw:-.22+e,pitch:.18,distance:4.9,heightOffset:1.15,lateralOffset:.35,actorFacing:0,pose:"dash"}}}function _s(a,t){const e=fe[a],i=vi[t]??vi.dojo_plaza;return{slotId:`victory_${a}`,kind:"victory",label:`${e.name.split(" ")[0]} · 胜利`,badge:"决战凯旋 · VICTORY",title:`${e.name} 守护幻影忍者城！`,subtitle:`${e.title} · 旋风电涌终极胜利`,accentColor:"#fbbf24",ninjaId:a,defaultZoneId:t,defaultPos:{...i},fallbackFile:"victory_default",startPreset:{yaw:-.65,pitch:.16,distance:5.4,heightOffset:1.1,lateralOffset:.4,actorFacing:.1,pose:"victory"},endPreset:{yaw:.15,pitch:.24,distance:7.4,heightOffset:1.45,lateralOffset:0,actorFacing:0,pose:"victory"}}}const Ae={intro_kai:vs("kai","forge_quarter",0),intro_jay:vs("jay","noodle_market",.12),intro_zane:vs("zane","ninjago_harbor",-.15),intro_cole:vs("cole","bell_courtyard",.1),intro_lloyd:vs("lloyd","dojo_plaza",0),boss_samukai:{slotId:"boss_samukai",kind:"boss_intro",label:"萨穆凯 · Boss登场",badge:"警告 · 阶段霸主降临",title:he.boss_samukai.name,subtitle:`${he.boss_samukai.title} · ${he.boss_samukai.skillsDesc}`,accentColor:"#ef4444",bossKind:"boss_samukai",defaultZoneId:"forge_quarter",defaultPos:{...vi.forge_quarter},startPreset:{yaw:.65,pitch:.08,distance:8.6,heightOffset:1.25,lateralOffset:.4,actorFacing:.2,pose:"boss_roar"},endPreset:{yaw:-.18,pitch:.05,distance:5.4,heightOffset:1.6,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_pythor:{slotId:"boss_pythor",kind:"boss_intro",label:"派梭 · Boss登场",badge:"警告 · 蛇怪统帅突袭",title:he.boss_pythor.name,subtitle:`${he.boss_pythor.title} · ${he.boss_pythor.skillsDesc}`,accentColor:"#a855f7",bossKind:"boss_pythor",defaultZoneId:"sakura_alley",defaultPos:{...vi.sakura_alley},startPreset:{yaw:-.7,pitch:.1,distance:8.8,heightOffset:1.35,lateralOffset:-.5,actorFacing:-.25,pose:"boss_roar"},endPreset:{yaw:.12,pitch:.06,distance:5.5,heightOffset:1.65,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_garmadon:{slotId:"boss_garmadon",kind:"boss_intro",label:"加满都 · 终极Boss",badge:"终极决战 · 暗影四臂降临",title:he.boss_garmadon.name,subtitle:`${he.boss_garmadon.title} · ${he.boss_garmadon.skillsDesc}`,accentColor:"#c084fc",bossKind:"boss_garmadon",defaultZoneId:"dojo_plaza",defaultPos:{...vi.dojo_plaza},startPreset:{yaw:.45,pitch:.04,distance:9.8,heightOffset:1.45,lateralOffset:0,actorFacing:.1,pose:"boss_roar"},endPreset:{yaw:.02,pitch:.03,distance:5.9,heightOffset:1.85,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},victory_kai:_s("kai","dojo_plaza"),victory_jay:_s("jay","dojo_plaza"),victory_zane:_s("zane","ninjago_harbor"),victory_cole:_s("cole","bell_courtyard"),victory_lloyd:_s("lloyd","sakura_alley")},sa={studs:0,talents:{hp:0,attack:0,magnet:0,speed:0,revive:0},customDifficulty:{...gi},records:{boss_10m:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},endless:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0}}};function fr(a,t){const e=mi[a];return e.baseCost+t*e.costStep}const Pt={A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},I0={normal:"audio/bgm_normal.mp3",boss_samukai:"audio/bgm_boss_samukai.mp3",boss_pythor:"audio/bgm_boss_pythor.mp3",boss_garmadon:"audio/bgm_boss_garmadon.mp3"},z0={},Yl=.72,Zl={normal:{beats:4,bpm:[154,154,154]},boss_samukai:{beats:3,bpm:[108,120,132]},boss_pythor:{beats:3,bpm:[126,138,150]},boss_garmadon:{beats:4,bpm:[88,96,108]}},U0=[[[0,71,3],[3,71,1],[4,74,3],[8,76,5],[14,74,2]],[[0,72,5],[6,71,2],[8,67,4],[12,64,3]],[[0,67,2],[2,69,2],[4,71,5],[10,74,2],[12,71,3]],[[0,69,6],[8,66,2],[10,69,2],[12,74,3]],[[0,76,4],[4,74,2],[6,71,4],[12,67,3]],[[0,69,2],[2,71,2],[4,72,6],[10,76,4]],[[0,74,5],[6,72,2],[8,71,3],[12,69,3]],[[0,66,3],[4,69,3],[8,74,5],[14,78,2]]],N0=[[[0,69,8],[8,70,2],[10,69,2]],[[0,65,6],[6,62,5]],[[0,64,4],[4,65,2],[6,67,4],[10,70,2]],[[0,69,6],[6,64,4],[10,61,2]],[[0,62,4],[4,69,2],[6,74,6]],[[0,72,4],[4,70,2],[6,69,5]],[[0,67,6],[6,65,3],[10,64,2]],[[0,61,8],[8,64,2],[10,67,2]]],F0=[[[0,72,5],[6,73,1],[7,72,1],[8,67,3]],[[2,66,2],[4,67,5],[10,71,2]],[[0,70,3],[4,73,3],[8,76,3]],[[0,75,7],[8,74,1],[9,75,1],[10,74,2]],[[0,68,5],[6,67,2],[8,66,3]],[[2,65,2],[4,68,3],[8,71,3]],[[0,74,4],[4,75,2],[6,74,2],[8,73,3]],[[0,71,6],[8,65,1],[9,66,1],[10,67,1]]],B0=[[[0,48,3],[4,55,6],[10,60,2],[12,63,4]],[[0,62,9],[10,58,2],[12,55,4]],[[0,56,3],[4,60,6],[10,63,2],[12,68,4]],[[0,67,10],[12,62,3]],[[0,60,3],[4,67,6],[10,72,2],[12,70,4]],[[0,68,6],[6,65,2],[8,60,7]],[[0,58,4],[4,62,4],[8,65,6]],[[0,67,6],[6,62,2],[8,59,5],[14,55,2]]],Kl={guitar:{harmonics:[1,.45,.32,.2,.16,.12],attack:.004,release:.045,vibrato:0,pan:-.28},bass:{harmonics:[1,.36,.12,.08],attack:.005,release:.04,vibrato:0,pan:0},lead:{harmonics:[1,.25,.42,.08,.16,.04,.08],attack:.01,release:.09,vibrato:7,pan:.22},violin:{harmonics:[1,.62,.4,.21,.26,.11,.1,.07,.04],attack:.072,release:.16,vibrato:13,pan:-.34},cello:{harmonics:[.86,1,.52,.36,.15,.1,.13,.09],attack:.045,release:.13,vibrato:6,pan:-.1},pizz:{harmonics:[1,.46,.21,.06,.12],attack:.004,release:0,vibrato:0,pan:.38},choir:{harmonics:[.95,.34,.73,.9,.27,.08,.04,.1,.17],attack:.24,release:.38,vibrato:9,pan:.24},ghost:{harmonics:[1,.08,.26,.13,.08],attack:.038,release:.14,vibrato:36,pan:.46},brass:{harmonics:[.84,1,.86,.61,.42,.32,.19,.13,.09,.05],attack:.065,release:.12,vibrato:4,pan:.17},organ:{harmonics:[1,.72,.25,.48,.04,.16,0,.22],attack:.02,release:.28,vibrato:0,pan:0}};class O0{constructor(t,e,i,n,s){_(this,"output");_(this,"synth");_(this,"buses",new Map);_(this,"nodes",[]);_(this,"voices",new Map);_(this,"media",null);_(this,"fileGain",null);_(this,"fileSource",null);_(this,"synthUntil",1/0);_(this,"step",0);_(this,"nextTime");_(this,"retireAt",1/0);this.ctx=t,this.noise=i,this.track=n,this.intensity=s,this.output=t.createGain(),this.output.gain.value=0,this.output.connect(e),this.synth=t.createGain(),this.synth.connect(this.output),this.nextTime=t.currentTime+.02;const o=I0[n];z0[o.slice(o.lastIndexOf("/")+1)]===!0&&this.openFile("./"+o)}openFile(t){try{const e=new Audio;this.media=e,e.loop=!0,this.fileGain=this.ctx.createGain(),this.fileGain.gain.value=0,this.fileGain.connect(this.output),this.fileSource=this.ctx.createMediaElementSource(e),this.fileSource.connect(this.fileGain),e.onplaying=()=>this.blendFile(!0),e.onwaiting=()=>this.blendFile(!1),e.onerror=()=>this.closeFile(),e.src=t,e.play().catch(()=>this.closeFile())}catch{this.closeFile()}}blendFile(t){if(!this.fileGain)return;const e=this.ctx.currentTime,i=!t&&e>=this.synthUntil;this.synthUntil=t?e+.4:1/0,i&&(this.step-=this.step%(4*Zl[this.track].beats),this.nextTime=e+.005,this.schedule(e,!1)),this.synth.gain.setTargetAtTime(t?0:1,e,.055),this.fileGain.gain.setTargetAtTime(t?1:0,e,.055)}closeFile(t=!0){const e=this.media;e&&(this.media=null,t&&this.blendFile(!1),this.fileSource?.disconnect(),this.fileGain?.disconnect(),this.fileSource=null,this.fileGain=null,e.onplaying=e.onwaiting=e.onerror=null,e.pause(),e.removeAttribute("src"),e.load())}fade(t){const e=this.ctx.currentTime;this.retireAt=t?1/0:e+Yl;const i=this.output.gain,n=i.value;i.cancelScheduledValues(e),i.setValueAtTime(n,e),i.linearRampToValueAtTime(t?1:0,e+Yl)}dispose(){this.output.disconnect(),this.closeFile(!1);for(const[t,e]of this.voices)t.stop(),e();for(const t of this.nodes)t.disconnect();this.buses.clear(),this.nodes.length=0,this.synth.disconnect()}schedule(t,e){const i=Zl[this.track],n=15/i.bpm[this.intensity-1],s=4*i.beats;for(this.nextTime<t&&(this.nextTime=t+.015);this.nextTime<Math.min(t+.18,this.retireAt);){if(!e&&this.nextTime<this.synthUntil){const o=Math.floor(this.step/s),r=this.step%s,l=this.nextTime;switch(this.track){case"normal":this.rock(o,r,l,n);break;case"boss_samukai":this.requiem(o,r,l,n);break;case"boss_pythor":this.darkWaltz(o,r,l,n);break;case"boss_garmadon":this.march(o,r,l,n);break}}this.step=(this.step+1)%(16*s),this.nextTime+=n}}instrument(t){const e=this.buses.get(t);if(e)return e;const{harmonics:i,pan:n}=Kl[t],s=this.ctx.createPeriodicWave(new Float32Array(i.length+1),new Float32Array([0,...i])),o=this.ctx.createStereoPanner();o.pan.value=n,o.connect(this.synth),this.nodes.push(o);let r=o;if(t==="guitar"){const c=this.ctx.createWaveShaper(),h=this.track==="normal"?6:17;c.curve=Float32Array.from({length:1025},(u,f)=>.21*Math.tanh(h*(f/512-1))),c.oversample="2x";const d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=this.track==="normal"?3400:4800,c.connect(d).connect(o),this.nodes.push(c,d),r=c}const l={wave:s,input:r};return this.buses.set(t,l),l}voice(t,e,i,n,s,o,r=0,l){const c=this.ctx.createGain(),h=i+n;c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(s,i+Math.min(o,n*.5)),r>0&&c.gain.linearRampToValueAtTime(s*.74,h),c.gain.exponentialRampToValueAtTime(1e-4,h+r),l?t.connect(l).connect(c):t.connect(c),c.connect(e);const d=()=>{t.onended=null,t.disconnect(),l?.disconnect(),c.disconnect(),this.voices.delete(t)};this.voices.set(t,d),t.onended=d,t.start(i),t.stop(h+r+.005)}note(t,e,i,n,s,o=0){const{wave:r,input:l}=this.instrument(t),{attack:c,release:h,vibrato:d}=Kl[t],u=this.ctx.createOscillator();u.setPeriodicWave(r);const f=440*2**((e-69)/12);if(u.frequency.value=f,u.detune.value=o,d&&n>.18){const m=t==="ghost"?7.2:5.3,p=Float32Array.from({length:Math.ceil(80*n)},(y,x)=>o+d*Math.sin(x*m*Math.PI/40)*Math.min(1,x/14));u.detune.setValueCurveAtTime(p,i,n)}let g;t==="brass"&&(g=this.ctx.createBiquadFilter(),g.type="lowpass",g.frequency.setValueAtTime(f*1.6,i),g.frequency.exponentialRampToValueAtTime(f*9,i+n*.7));const v=t==="brass"&&this.track==="boss_pythor"?n*.5:c;this.voice(u,l,i,n,s,v,h,g)}hiss(t,e,i,n){const s=this.ctx.createBufferSource();s.buffer=this.noise;const o=this.ctx.createBiquadFilter();o.type=e>=5e3?"highpass":"bandpass",o.frequency.value=e,this.voice(s,this.synth,t,i,n,.003,0,o)}drum(t,e,i,n){const s=this.ctx.createOscillator();s.frequency.setValueAtTime(e*2.7,t),s.frequency.exponentialRampToValueAtTime(e,t+.05),this.voice(s,this.synth,t,i,n,.004),this.hiss(t,e*16,.09,n*.55)}rock(t,e,i,n){const s=t>=8,o=t%8,r=[40,36,43,38][o%4];if((s?[0,3,6,10,12,14]:[0,2,3,6,8,10,11,14]).includes(e)){const c=e===0||e===6||s&&e===12,h=n*(c?s?2.8:1.85:.78),d=r+(e===14&&o%2===1?2:0);this.note("guitar",d,i,h,c?.26:.17),this.note("guitar",d+7,i+.006,h,.19,4),c&&this.note("guitar",d+12,i+.012,h,.11,-5)}if(e%2===0){const c=[0,0,7,0,12,0,7,o%2?2:7];this.note("bass",r-12+c[e/2],i,n*1.75,.28),this.hiss(i,7600,e===14?.23:.065,e%4?.085:.13)}([0,6,8,11].includes(e)||s&&e===2)&&this.drum(i,49,.32,.56),(e===4||e===12||o%4===3&&e>=13)&&(this.drum(i,172,.16,.26),this.hiss(i,2300,.26,.43)),e===0&&o%4===0&&this.hiss(i,5200,.84,.24);for(const[c,h,d]of U0[o])e!==c||!s&&o%2===0&&e>=8||(this.note("lead",h-(s?0:12),i,d*n*.9,s?.17:.12),s&&d>=4&&this.note("lead",h-12,i,d*n*.92,.085,-7))}requiem(t,e,i,n){const s=t%8,o=[38,34,36,33,38,34,31,33][s],r=s===0||s===4||s===6?3:4,l=this.intensity,c=l===1?12:l===2?6:3;if(e%c===0){for(const h of[12,12+r,19])this.note("choir",o+h,i,n*c*.84,.082+.012*l,h===12?-6:5);l===3&&this.note("choir",o+24,i,2.4*n,.075)}if(e%6===0&&this.note("cello",o+(e?7:0),i,5.7*n,.22),e%2===0){const h=[0,7,12+r,12,7,12+r];this.note("pizz",o+12+h[e/2],i,2*n,e%6?.15:.2)}for(const[h,d,u]of N0[s])e===h&&(this.note("violin",d,i,u*n,.23,-4),(t>=8||l>=2)&&this.note("violin",d-12,i+.014,u*n,.125,6));if(l>=2&&(l===3||e%2===0)){const h=[0,7,12,12+r,12,7];this.note("violin",o+24+h[(l===3?e:e/2)%6],i,(l===3?1:2)*n,.105)}(e===0||e===6||l>=2&&(e===4||e===10)||l===3&&e%3===2)&&this.drum(i,e%6?91:55,.56,e%6?.27:.49),l===3&&e%3===0&&this.hiss(i,1250,.33,.26)}darkWaltz(t,e,i,n){const s=t%8,o=[36,35,34,33,32,29,30,31][s],r=this.intensity,l=i+(e===4?.45*n:e===8?-.22*n:0);e===0&&(this.note("cello",o,i,11.8*n,.35,-9),this.note("cello",o+12,i,8*n,.12,9),this.drum(i,57,.65,.39)),(e===4||e===8)&&(this.note("violin",o+15,l,2*n,.16,-11*r),this.note("violin",o+(e===4?19:18),l,2*n,.14,13*r),this.hiss(l,4900,.19,.16));for(const[c,h,d]of F0[s])e===c&&(this.note("ghost",h,l,d*n,.18),r>=2&&this.note("ghost",h-(e===0?11:12),l,d*n,.095,-17*r),(r===3||s%4===3&&e>=8)&&this.note("guitar",h+12,l,n*.9,.065,24));e===4&&(s%2||r>=2)&&this.note("brass",o+7,l,7*n,.24,-13),r>=2&&e%2===1&&(this.note("pizz",o+[12,13,19,18,13,12][(e-1)/2],i,n*1.45,.18),this.drum(i,e%3?122:77,.19,.24)),r===3&&(e%2===0||e>=9)&&(this.hiss(i,e%4?1950:6400,.16,.31),this.drum(i,45,.28,.3)),t>=8&&e===10&&this.note("ghost",o+37,i,1.8*n,.12,19)}march(t,e,i,n){const s=t%8,o=[36,34,32,31,36,29,34,31][s],r=s===0||s===4||s===5?3:4,l=this.intensity;if(e===0){for(const c of[0,7,12,12+r])this.note("organ",o+c,i,15.5*n,c?.105:.21);t>=8&&this.note("organ",o+24,i,15*n,.095),s%2===0&&this.hiss(i,5350,.95,.28)}for(const[c,h,d]of B0[s])e===c&&(this.note("brass",h,i,d*n*.88,.24),this.note("violin",h,i+.012,d*n,.17,-6),this.note("cello",h-12,i,d*n,.16),l>=2&&this.note("brass",h+12,i,d*n*.82,.13,6));if(l>=2&&(l===3||e%2===0)){const c=[0,7,12,7,12+r,12,7,12];this.note("violin",o+12+c[(l===3?e:e/2)%8],i,n*(l===3?.8:1.45),.15)}(e%4===0||e===7||e===14||l>=2&&e%4===2)&&this.drum(i,e%8?82:55,.78,e%4?.26:.55),l===3&&(e%4===0||e===11||e===15)&&(this.drum(i,37,1.1,.44),this.hiss(i,460,.57,.32))}}class G0{constructor(){_(this,"ctx",null);_(this,"compressor",null);_(this,"sfxGain",null);_(this,"bgmGain",null);_(this,"bgmCompressor",null);_(this,"noiseBuffer",null);_(this,"sfxVolume",.7);_(this,"bgmVolume",.45);_(this,"paused",!1);_(this,"bgmTrack","normal");_(this,"bgmIntensity",1);_(this,"parts",new Map);_(this,"bgmTimerId",null);_(this,"lowHpWarningActive",!1);_(this,"lowHpTimerId",null);_(this,"lastSfxTime",{});_(this,"disposed",!1);_(this,"handleFirstInteraction",()=>{this.ensureContext()});typeof window<"u"&&(window.addEventListener("pointerdown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("keydown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("touchstart",this.handleFirstInteraction,{passive:!0}))}applySettings(t){this.sfxVolume=Math.max(0,Math.min(1,t.sfxVolume)),this.bgmVolume=Math.max(0,Math.min(1,t.bgmVolume)),this.syncGains()}setPaused(t){this.paused=t,this.syncGains(),t?this.stopHeartbeatTimer():this.lowHpWarningActive&&this.startHeartbeatTimer()}setLowHpWarning(t){this.lowHpWarningActive!==t&&(this.lowHpWarningActive=t,t&&!this.paused&&!this.disposed?this.startHeartbeatTimer():this.stopHeartbeatTimer())}setBgmTrack(t,e=1){if(!this.disposed){if(t===this.bgmTrack){if(this.bgmIntensity===e)return;this.bgmIntensity=e;const i=this.parts.get(t);i&&(i.intensity=e);return}this.parts.get(this.bgmTrack)?.fade(!1),this.bgmTrack=t,this.bgmIntensity=e,this.bgmTimerId!==null&&this.activateTrack()}}startBgm(){if(this.disposed||this.bgmTimerId!==null)return;const t=this.ensureContext();t&&(this.bgmCompressor=this.createCompressor(t),this.bgmGain=t.createGain(),this.bgmGain.gain.value=this.getEffectiveBgmVolume(),this.bgmGain.connect(this.bgmCompressor),this.activateTrack(),this.bgmTimerId=window.setInterval(()=>this.scheduleBgmLookahead(),40))}stopBgm(){this.bgmTimerId!==null&&(window.clearInterval(this.bgmTimerId),this.bgmTimerId=null),this.bgmCompressor?.disconnect(),this.bgmGain?.disconnect(),this.bgmCompressor=null,this.bgmGain=null;for(const t of this.parts.values())t.dispose();this.parts.clear()}playSfx(t){if(this.disposed||this.sfxVolume<=.005)return;const e=this.ensureContext();if(!e||!this.sfxGain)return;e.state==="suspended"&&e.resume();const i=performance.now(),n=this.getThrottleMs(t);if(n>0){const o=this.lastSfxTime[t]??0;if(i-o<n)return;this.lastSfxTime[t]=i}const s=e.currentTime;switch(t){case"brick_break":this.playBrickBreak(e,s);break;case"stud_pickup":this.playStudPickup(e,s);break;case"xp_pickup":this.playXpPickup(e,s);break;case"hit":this.playHit(e,s,!1);break;case"crit":this.playHit(e,s,!0);break;case"synergy":this.playSynergy(e,s);break;case"dash":this.playDash(e,s);break;case"spinjitzu":this.playSpinjitzu(e,s);break;case"levelup":this.playLevelUp(e,s);break;case"upgrade_pick":this.playUpgradePick(e,s);break;case"boss_spawn":this.playBossSpawn(e,s);break;case"facility_start":this.playFacilityStart(e,s);break;case"facility_done":this.playFacilityDone(e,s);break;case"hurt":this.playHurt(e,s);break;case"shield_hit":this.playShieldHit(e,s);break;case"revive":this.playRevive(e,s);break;case"second_wind":this.playSecondWind(e,s);break;case"magnet_pickup":this.playMagnetPickup(e,s);break;case"heal_pickup":this.playHealPickup(e,s);break;case"frenzy_pickup":this.playFrenzyPickup(e,s);break;case"tide_warn":this.playTideWarn(e,s);break;case"goblin_spawn":this.playGoblinSpawn(e,s);break;case"dodge_warn":this.playDodgeWarn(e,s);break;case"blood_thunder":this.playBloodThunder(e,s);break;case"perfect_dodge":this.playPerfectDodge(e,s);break;case"totem_break":this.playTotemBreak(e,s);break;case"boss_transform":this.playBossTransform(e,s);break;case"samukai_leap":this.playSamukaiLeap(e,s);break;case"samukai_charge":this.playSamukaiCharge(e,s);break;case"samukai_slash":this.playSamukaiSlash(e,s);break;case"pythor_stealth":this.playPythorStealth(e,s);break;case"pythor_ambush":this.playPythorAmbush(e,s);break;case"pythor_venom":this.playPythorVenom(e,s);break;case"pythor_devourer":this.playPythorDevourer(e,s);break;case"garmadon_fire":this.playGarmadonFire(e,s);break;case"garmadon_lightning":this.playGarmadonLightning(e,s);break;case"garmadon_ice":this.playGarmadonIce(e,s);break;case"garmadon_earth":this.playGarmadonEarth(e,s);break;case"garmadon_whirl":this.playGarmadonWhirl(e,s);break;case"garmadon_nova":this.playGarmadonNova(e,s);break;case"victory":this.playVictory(e,s);break;case"gameover":this.playGameOver(e,s);break;case"ui_click":default:this.playUiClick(e,s);break}}dispose(){this.disposed=!0,this.lowHpWarningActive=!1,this.stopHeartbeatTimer(),this.stopBgm(),typeof window<"u"&&(window.removeEventListener("pointerdown",this.handleFirstInteraction),window.removeEventListener("keydown",this.handleFirstInteraction),window.removeEventListener("touchstart",this.handleFirstInteraction)),this.ctx&&(this.ctx.close(),this.ctx=null),this.compressor=null,this.sfxGain=null,this.noiseBuffer=null}ensureContext(){if(this.disposed)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.compressor=this.createCompressor(this.ctx),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.compressor),this.noiseBuffer=this.createNoiseBuffer(this.ctx)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}createCompressor(t){const e=t.createDynamicsCompressor();return e.threshold.value=-16,e.knee.value=18,e.ratio.value=6,e.attack.value=.005,e.release.value=.12,e.connect(t.destination),e}getEffectiveBgmVolume(){const t=this.paused?.28:1;return this.bgmVolume*.42*t}syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,t,.03),this.bgmGain&&this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(),t,.08)}createNoiseBuffer(t){const e=t.sampleRate,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;return i}getThrottleMs(t){switch(t){case"hit":return 42;case"crit":return 48;case"brick_break":return 45;case"xp_pickup":return 38;case"stud_pickup":return 45;default:return 0}}activateTrack(){if(!this.ctx||!this.bgmGain||!this.noiseBuffer)return;let t=this.parts.get(this.bgmTrack);t||(t=new O0(this.ctx,this.bgmGain,this.noiseBuffer,this.bgmTrack,this.bgmIntensity),this.parts.set(this.bgmTrack,t)),t.intensity=this.bgmIntensity,t.fade(!0),this.scheduleBgmLookahead()}scheduleBgmLookahead(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,i]of this.parts)t>=i.retireAt||this.ctx.state!=="running"&&e!==this.bgmTrack?(i.dispose(),this.parts.delete(e)):this.ctx.state==="running"&&i.schedule(t,this.bgmVolume<=.005)}playTaikoHit(t,e,i,n,s,o){const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(s,i),r.frequency.exponentialRampToValueAtTime(o,i+.14),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(n,i+.008),l.gain.exponentialRampToValueAtTime(.001,i+.22),r.connect(l),l.connect(e),r.start(i),r.stop(i+.24)}playBrickBreak(t,e){if(!this.sfxGain)return;const i=[1180,1520,860];for(let n=0;n<i.length;n++){const s=n*.028,o=.92+Math.random()*.16,r=t.createOscillator(),l=t.createGain();r.type="square",r.frequency.setValueAtTime(i[n]*o,e+s),r.frequency.exponentialRampToValueAtTime(i[n]*.55*o,e+s+.045),l.gain.setValueAtTime(.11,e+s),l.gain.exponentialRampToValueAtTime(.001,e+s+.055),r.connect(l),l.connect(this.sfxGain),r.start(e+s),r.stop(e+s+.06)}this.playNoiseBurst(t,e,.07,2200,.12)}playStudPickup(t,e){if(!this.sfxGain)return;const i=.98+Math.random()*.05;this.playTone(t,this.sfxGain,"sine",1318.5*i,1318.5*i,e,.065,.16),this.playTone(t,this.sfxGain,"triangle",1760*i,1975.5*i,e+.04,.11,.14)}playXpPickup(t,e){if(!this.sfxGain)return;const i=.95+Math.random()*.12;this.playTone(t,this.sfxGain,"sine",784*i,1174*i,e,.07,.11)}playHit(t,e,i){if(!this.sfxGain)return;const n=.93+Math.random()*.14;i?(this.playTone(t,this.sfxGain,"sawtooth",620*n,1180*n,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",260*n,95,e,.08,.18)):this.playTone(t,this.sfxGain,"triangle",240*n,85,e,.065,.14)}playSynergy(t,e){if(!this.sfxGain)return;[Pt.C5,Pt.E5,Pt.G5,Pt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.03,.24,.15)}),this.playNoiseBurst(t,e,.18,1200,.16)}playDash(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.16,1800,380,.22),this.playTone(t,this.sfxGain,"sine",420,180,e,.12,.12))}playSpinjitzu(t,e){if(!this.sfxGain)return;this.playNoiseSweep(t,e,.42,420,2200,.24),[Pt.C5,Pt.D5,Pt.G5,Pt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.06,e+s*.05,.2,.11)})}playLevelUp(t,e){if(!this.sfxGain)return;[Pt.C5,Pt.D5,Pt.E5,Pt.G5,Pt.A5,Pt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.055,.22,.16)})}playUpgradePick(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"triangle",Pt.E5,Pt.E5,e,.08,.18),this.playTone(t,this.sfxGain,"triangle",Pt.A5,Pt.C6,e+.055,.15,.18))}playBossSpawn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.45,130,38),this.playTaikoHit(t,this.sfxGain,e+.22,.48,120,36),this.playTone(t,this.sfxGain,"sawtooth",146.83,138.59,e+.1,.65,.18),this.playTone(t,this.sfxGain,"sawtooth",220,207.65,e+.1,.65,.14))}playFacilityStart(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",Pt.D5,Pt.G5,e,.2,.18),this.playTone(t,this.sfxGain,"triangle",Pt.A5,Pt.A5,e+.08,.22,.15))}playFacilityDone(t,e){if(!this.sfxGain)return;[523.25,783.99,1046.5,1567.98].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n,e,.7-s*.1,.14/(s+1))})}playHurt(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",180,52,e,.18,.28),this.playTone(t,this.sfxGain,"triangle",95,42,e,.2,.26),this.playNoiseBurst(t,e,.11,520,.2))}playShieldHit(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",640,920,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",420,310,e+.02,.1,.12))}startHeartbeatTimer(){if(this.lowHpTimerId!==null||this.disposed)return;const t=()=>{if(this.disposed||this.paused||!this.lowHpWarningActive||this.sfxVolume<=.005)return;const e=this.ctx;if(!e||!this.sfxGain||e.state!=="running")return;const i=e.currentTime;this.playTone(e,this.sfxGain,"sine",62,42,i,.13,.13),this.playTone(e,this.sfxGain,"sine",56,38,i+.18,.15,.095)};t(),this.lowHpTimerId=window.setInterval(t,920)}stopHeartbeatTimer(){this.lowHpTimerId!==null&&(window.clearInterval(this.lowHpTimerId),this.lowHpTimerId=null)}playRevive(t,e){if(!this.sfxGain)return;[Pt.C4,Pt.G4,Pt.C5,Pt.E5,Pt.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.02,e+s*.07,.4,.16)})}playSecondWind(t,e){if(!this.sfxGain)return;this.playTaikoHit(t,this.sfxGain,e,.5,110,34),[Pt.C4,Pt.E4,Pt.G4,Pt.C5,Pt.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.05,.45,.18)})}playMagnetPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",280,1120,e,.28,.2),this.playTone(t,this.sfxGain,"triangle",420,1480,e+.05,.25,.16))}playHealPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",Pt.G4,Pt.C5,e,.2,.18),this.playTone(t,this.sfxGain,"sine",Pt.E5,Pt.G5,e+.08,.28,.16))}playFrenzyPickup(t,e){if(!this.sfxGain)return;[Pt.E5,Pt.G5,Pt.A5,Pt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.05,e+s*.045,.14,.12)})}playTideWarn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.42,105,36),this.playTaikoHit(t,this.sfxGain,e+.24,.44,98,34))}playGoblinSpawn(t,e){if(!this.sfxGain)return;[1180,1480,1760].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.08,e+s*.065,.11,.15)})}playDodgeWarn(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"square",880,1320,e,.11,.14),this.playTone(t,this.sfxGain,"square",980,1520,e+.16,.12,.16),this.playTone(t,this.sfxGain,"triangle",1320,1760,e+.32,.16,.18))}playBloodThunder(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.55,130,32),this.playTone(t,this.sfxGain,"sawtooth",260,48,e,.36,.24),this.playNoiseSweep(t,e,.42,3200,380,.28))}playPerfectDodge(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",920,1480,e,.14,.2),this.playTone(t,this.sfxGain,"triangle",1480,1980,e+.06,.2,.22))}playTotemBreak(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.2,2200,.26),this.playTone(t,this.sfxGain,"triangle",523.25,783.99,e+.04,.22,.22),this.playTone(t,this.sfxGain,"sine",1046.5,1318.5,e+.14,.26,.18))}playBossTransform(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",95,420,e,.65,.18),this.playNoiseSweep(t,e+.15,.5,420,2600,.2),this.playTaikoHit(t,this.sfxGain,e+.68,.55,140,34),this.playTone(t,this.sfxGain,"triangle",440,220,e+.7,.45,.22))}playSamukaiLeap(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.32,320,1900,.22),this.playTone(t,this.sfxGain,"sawtooth",180,620,e,.28,.16))}playSamukaiCharge(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.28,1200,420,.24),this.playTone(t,this.sfxGain,"square",340,150,e,.24,.14))}playSamukaiSlash(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.16,2800,.25),this.playTone(t,this.sfxGain,"sawtooth",520,160,e,.18,.17))}playPythorStealth(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.35,3600,900,.22),this.playTone(t,this.sfxGain,"sine",960,420,e,.32,.12))}playPythorAmbush(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",880,260,e,.22,.2),this.playNoiseBurst(t,e+.03,.18,1800,.24))}playPythorVenom(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.24,900,2600,.2),this.playTone(t,this.sfxGain,"triangle",460,740,e+.04,.14,.14))}playPythorDevourer(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.6,110,28),this.playTone(t,this.sfxGain,"sawtooth",240,58,e,.48,.24),this.playNoiseSweep(t,e,.45,2200,240,.26))}playGarmadonFire(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.38,320,1450,.28),this.playTone(t,this.sfxGain,"sawtooth",220,110,e,.26,.18))}playGarmadonLightning(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.18,3400,.28),this.playTone(t,this.sfxGain,"square",1320,420,e,.16,.18),this.playTone(t,this.sfxGain,"square",980,260,e+.08,.16,.15))}playGarmadonIce(t,e){this.sfxGain&&[1380,1720,2080].forEach((i,n)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",i,i*.9,e+n*.035,.16,.14)})}playGarmadonEarth(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.55,118,30),this.playNoiseBurst(t,e+.05,.28,360,.3))}playGarmadonWhirl(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.5,280,1200,.24),this.playTone(t,this.sfxGain,"sawtooth",160,280,e,.42,.16))}playGarmadonNova(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.72,145,26),this.playTone(t,this.sfxGain,"sawtooth",320,42,e,.55,.26),this.playNoiseSweep(t,e+.04,.52,2800,180,.28))}playVictory(t,e){if(!this.sfxGain)return;const i=[Pt.C5,Pt.E5,Pt.G5,Pt.A5,Pt.G5,Pt.C6];i.forEach((n,s)=>{if(!this.sfxGain)return;const o=s===i.length-1?.55:.16;this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.11,o,.2)})}playGameOver(t,e){if(!this.sfxGain)return;[Pt.E4,Pt.D4,Pt.C4,Pt.A3].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*.97,e+s*.16,.35,.18)})}playUiClick(t,e){this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",760,1140,e,.04,.12)}playTone(t,e,i,n,s,o,r,l){const c=t.createOscillator(),h=t.createGain();c.type=i,c.frequency.setValueAtTime(n,o),s!==n&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+r),h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(l,o+.006),h.gain.exponentialRampToValueAtTime(.001,o+r),c.connect(h),h.connect(e),c.start(o),c.stop(o+r+.02)}playNoiseBurst(t,e,i,n,s){if(!this.noiseBuffer||!this.sfxGain)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n,e),r.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(r),r.connect(l),l.connect(this.sfxGain),o.start(e),o.stop(e+i+.01)}playNoiseSweep(t,e,i,n,s,o){if(!this.noiseBuffer||!this.sfxGain)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(80,s),e+i),l.Q.value=2;const c=t.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(o,e+.02),c.gain.exponentialRampToValueAtTime(.001,e+i),r.connect(l),l.connect(c),c.connect(this.sfxGain),r.start(e),r.stop(e+i+.02)}}const Jl=["boss_garmadon.mp4","boss_pythor.mp4","boss_samukai.mp4","intro_cole.mp4","intro_jay.mp4","intro_kai.mp4","intro_lloyd.mp4","intro_zane.mp4"];function Ql(a){const t=Math.max(0,Math.min(1,a));return 1-Math.pow(1-t,3)}function mo(a){const t=Math.max(0,Math.min(1,a));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}class H0{constructor(){_(this,"localOverrides",new Map);_(this,"active",!1);_(this,"mode","3d");_(this,"request",null);_(this,"elapsed",0);_(this,"duration",2.8);_(this,"cueTriggered",new Set);_(this,"hooks",null);_(this,"overlay",null);_(this,"sfxVolume",.7)}isActive(){return this.active}getCurrentRequest(){return this.request}setSfxVolume(t){this.sfxVolume=Math.max(0,Math.min(1,t))}setLocalVideoOverride(t,e,i){const n=this.localOverrides.get(t);n&&n.url!==e&&URL.revokeObjectURL(n.url),this.localOverrides.set(t,{url:e,fileName:i})}clearLocalVideoOverride(t){const e=this.localOverrides.get(t);e&&(URL.revokeObjectURL(e.url),this.localOverrides.delete(t))}resolveVideoSource(t){const e=this.localOverrides.get(t);if(e)return{kind:"local_override",src:e.url,fileName:e.fileName};const i=this.findBundledFile(t);if(i)return{kind:"slot_file",src:`./videos/${i}`,fileName:i};const n=Ae[t];if(n?.fallbackFile){const s=this.findBundledFile(n.fallbackFile);if(s)return{kind:"fallback_file",src:`./videos/${s}`,fileName:s}}return{kind:"3d_realtime",src:null,fileName:null}}findBundledFile(t){const e=`${t}.mp4`;if(Jl.includes(e))return e;const i=`${t}.webm`;return Jl.includes(i)?i:null}start(t,e,i,n=!1){this.cleanupInternal(),this.active=!0,this.request=t,this.elapsed=0,this.cueTriggered.clear(),this.overlay=e,this.hooks=i;const s=n?{src:null}:this.resolveVideoSource(t.slotId);if(s.src){this.mode="video",e.showVideo(t,s.src,this.sfxVolume,()=>this.finish(!1),()=>{!this.active||!this.request||!this.overlay||this.enterRealtime3D(this.request,this.overlay)},()=>this.skip());return}this.enterRealtime3D(t,e)}enterRealtime3D(t,e){this.mode="3d",this.elapsed=0,this.cueTriggered.clear(),this.duration=t.kind==="intro"?2.8:t.kind==="boss_intro"?3:3.2,e.showLetterbox3D(t,()=>this.skip()),t.kind==="boss_intro"&&this.hooks?.onScreenShake?.(.75)}skip(){this.active&&this.finish(!0)}finish(t){if(!this.active)return;const e=this.hooks;this.cleanupInternal(),e?.onComplete(t)}cleanupInternal(){this.active=!1,this.overlay?.hide(),this.overlay=null,this.hooks=null,this.request=null,this.elapsed=0,this.cueTriggered.clear()}update(t,e,i,n,s){if(!this.active||!this.request||this.mode==="video")return;this.elapsed+=t;const o=Math.min(1,this.elapsed/Math.max(.1,this.duration));this.overlay?.updateProgress(o);const{kind:r,focusX:l,focusZ:c,focusFacing:h,accentColor:d}=this.request;r==="intro"?this.updateIntro3D(o,t,e,i,s,l,c,h,d):r==="boss_intro"?this.updateBossIntro3D(o,t,e,n,s,l,c,h,d):this.updateVictory3D(o,t,e,i,s,l,c,h,d),this.elapsed>=this.duration&&this.finish(!1)}updateIntro3D(t,e,i,n,s,o,r,l,c){if(this.cueTriggered.has("intro_burst")||(this.cueTriggered.add("intro_burst"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.4,duration:1.1,color:c}),s.spawnBrickBurst(o,r,c,14)),t>=.48&&!this.cueTriggered.has("intro_pose")&&(this.cueTriggered.add("intro_pose"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:4.5,duration:.45,color:c})),n){const h=t<.46;n.update(e,h?6.5:0,l,!h&&t<.62,h,c),n.group.position.set(o,h?Math.sin(t*Math.PI*3)*.25:0,r)}if(t<.72){const h=Ql(t/.72),d=l+.65-h*.85,u=10.5-h*5.2,f=1.9+Math.sin(h*Math.PI)*.65;i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.05,r)}else{const h=mo((t-.72)/.28),d=l-.2,u=new I(o+Math.sin(d)*5.3,1.9,r+Math.cos(d)*5.3),f=new I(o,22.68,r+15.66);i.position.lerpVectors(u,f,h),i.lookAt(o,1.05-h*.4,r)}}updateBossIntro3D(t,e,i,n,s,o,r,l,c){this.cueTriggered.has("boss_ring")||(this.cueTriggered.add("boss_ring"),s.spawnSkillFx("warn_circle",{x:o,z:r,radius:5.2,duration:1.5,color:c}),s.spawnBrickBurst(o,r,c,18)),t>=.42&&!this.cueTriggered.has("boss_roar_wave")&&(this.cueTriggered.add("boss_roar_wave"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:6.5,duration:.6,color:c}),this.hooks?.onScreenShake?.(.95)),n&&(n.update(e,4,l,t>.4&&t<.5?.08:0,0,0),n.group.position.set(o,0,r));const h=Ql(Math.min(1,t/.8)),d=l+.72-h*1.1,u=10-h*4.4,f=1.65+(t>.8?mo((t-.8)/.2)*8.5:0);i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.7,r)}updateVictory3D(t,e,i,n,s,o,r,l,c){if(!this.cueTriggered.has("vic_1")&&t>=.05&&(this.cueTriggered.add("vic_1"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:5.5,duration:.75,color:"#fbbf24"}),s.spawnBrickBurst(o,r,"#fbbf24",18)),!this.cueTriggered.has("vic_2")&&t>=.45&&(this.cueTriggered.add("vic_2"),s.spawnBrickBurst(o+2.5,r-1.5,c,16),s.spawnBrickBurst(o-2.5,r-1.5,"#38bdf8",16)),!this.cueTriggered.has("vic_3")&&t>=.72&&(this.cueTriggered.add("vic_3"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.8,duration:.9,color:"#fbbf24"})),n){n.update(e,0,l,!1,t>.65,"#fbbf24");const g=Math.abs(Math.sin(t*Math.PI*4))*.45;n.group.position.set(o,g,r)}const h=mo(t),d=l-.6+h*Math.PI*1.45,u=5.2+Math.sin(t*Math.PI)*2.2,f=1.6+h*2.4;i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.15,r)}dispose(){this.cleanupInternal();for(const t of this.localOverrides.values())URL.revokeObjectURL(t.url);this.localOverrides.clear()}}const Sa=new Map,pr=.84,ji=Math.PI*2;function wa(a){const t=Sa.get(a);if(t)return t;const e=document.createElement("canvas"),i=128;e.width=e.height=i;const n=e.getContext("2d"),s="rgba(255,255,255,0)";if(a==="streak"){n.fillStyle="rgba(255,255,255,0.13)",n.fillRect(0,0,i,i);for(let l=0;l<16;l++){const c=l*8+4,h=1.5+l*7%6*.5,d=n.createLinearGradient(c-h,0,c+h,0);d.addColorStop(0,s),d.addColorStop(.5,l%3?"rgba(255,255,255,0.55)":"#fff"),d.addColorStop(1,s),n.fillStyle=d,n.fillRect(c-h,l*13%29,2*h,i-l*11%41)}n.globalCompositeOperation="destination-in";const r=n.createLinearGradient(0,0,0,i);r.addColorStop(0,s),r.addColorStop(.25,"#fff"),r.addColorStop(.65,"#fff"),r.addColorStop(1,s),n.fillStyle=r}else{const r=i/2,l=n.createRadialGradient(r,r,0,r,r,r);a==="ring"?(l.addColorStop(0,s),l.addColorStop(.58,s),l.addColorStop(.79,"rgba(255,255,255,0.32)"),l.addColorStop(pr,"#fff"),l.addColorStop(.89,"rgba(255,255,255,0.22)")):(l.addColorStop(0,"#fff"),l.addColorStop(.14,"rgba(255,255,255,0.95)"),l.addColorStop(.42,"rgba(255,255,255,0.38)"),l.addColorStop(.72,"rgba(255,255,255,0.09)")),l.addColorStop(1,s),n.fillStyle=l}n.fillRect(0,0,i,i);const o=new Jc(e);return o.name="vfx-"+a,Sa.set(a,o),o}function go(){return wa("streak")}function V0(){for(const a of Sa.values())a.dispose();Sa.clear()}const tc=280,W0=80,un=640,vo=[new I(1,1,1),new I(.86,.72,1.65),new I(1.35,.48,.98)],aa={silver:"#cbd5e1",gold:"#facc15",blue:"#38bdf8",purple:"#c084fc"};class X0{constructor(){_(this,"position",new Be(new Float32Array(un*3),3));_(this,"tint",new Be(new Float32Array(un*3),3));_(this,"sizeAlpha",new Be(new Float32Array(un*2),2));_(this,"slots",Array.from({length:un},()=>({vx:0,vy:0,vz:0,gravity:0,drag:0,life:0,remaining:0,size:0})));_(this,"colors",new Map);_(this,"cursor",0);_(this,"points");const t=new Te;t.setAttribute("position",this.position.setUsage(va)),t.setAttribute("tint",this.tint.setUsage(va)),t.setAttribute("sizeAlpha",this.sizeAlpha.setUsage(va));const e=new Ie({transparent:!0,depthWrite:!1,blending:Li,uniforms:{glow:{value:wa("glow")},pixelRatio:{value:1}},vertexShader:`
        attribute vec3 tint;
        attribute vec2 sizeAlpha;
        uniform float pixelRatio;
        varying vec4 spark;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * view;
          if (sizeAlpha.y <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = sizeAlpha.x * pixelRatio * clamp(32.0 / max(1.0, -view.z), 0.5, 2.2);
          spark = vec4(tint * 2.2, sizeAlpha.y);
        }
      `,fragmentShader:`
        uniform sampler2D glow;
        varying vec4 spark;
        void main() {
          gl_FragColor = vec4(spark.rgb, spark.a * texture2D(glow, gl_PointCoord).a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});this.points=new u0(t,e),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=3}emit(t,e,i,n,s,o,r,l,c,h,d){const u=this.cursor;this.cursor=(u+1)%un;let f=this.colors.get(n);f||(f=new zt(n),this.colors.set(n,f));const g=this.slots[u];g.vx=r,g.vy=l,g.vz=c,g.gravity=h,g.drag=d,g.life=g.remaining=o,g.size=s,this.position.setXYZ(u,t,e,i),this.tint.setXYZ(u,f.r,f.g,f.b),this.tint.needsUpdate=!0,this.sizeAlpha.setXY(u,s,1),this.points.visible=!0}update(t){if(!this.points.visible)return;let e=!1;const i=this.position;for(let n=0;n<un;n++){const s=this.slots[n];if(s.remaining<=0)continue;if(s.remaining-=t,s.remaining<=0){this.sizeAlpha.setXY(n,0,0);continue}e=!0;const o=Math.exp(-s.drag*t);s.vx*=o,s.vz*=o,s.vy=s.vy*o-s.gravity*t,i.setXYZ(n,i.getX(n)+s.vx*t,i.getY(n)+s.vy*t,i.getZ(n)+s.vz*t);const r=s.remaining/s.life;this.sizeAlpha.setXY(n,s.size*(.38+.62*r),r*r*(3-2*r))}this.points.visible=e,i.needsUpdate=this.sizeAlpha.needsUpdate=!0}clear(){for(const t of this.slots)t.remaining=0;this.sizeAlpha.array.fill(0),this.points.visible=!1,this.cursor=0}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.colors.clear()}}class $0{constructor(t){_(this,"scene");_(this,"root",new Ft);_(this,"brickGeo",new Dt(.26,.18,.36));_(this,"ringGeo",new Ge(2/pr,2/pr));_(this,"discGeo",new La(1,28));_(this,"slashGeo",new Cs(.55,1,20,1,-.85,1.7));_(this,"pillarGeo",new Lt(.55,.95,7.5,16,1,!0));_(this,"coreGeo",this.pillarGeo.clone());_(this,"planeGeo",new Ge(1,1));_(this,"spikeGeo",new Re(.24,.95,5));_(this,"xpGeo",new Fi(.26,0));_(this,"studBaseGeo",new Lt(.26,.26,.1,14));_(this,"studTopGeo",new Lt(.15,.15,.08,12));_(this,"bowlGeo",new Lt(.36,.2,.26,12));_(this,"frenzyGeo",new Fi(.38,0));_(this,"magnetArcGeo",new ai(.28,.09,8,16,Math.PI));_(this,"colorMatCache",new Map);_(this,"xpMat",new qt({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.18,metalness:.2}));_(this,"healMat",new qt({color:"#10b981",emissive:"#34d399",emissiveIntensity:.55,roughness:.25,metalness:.2}));_(this,"frenzyMat",new qt({color:"#fbbf24",emissive:"#f97316",emissiveIntensity:.78,roughness:.15,metalness:.65}));_(this,"magnetRedMat",new qt({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"magnetBlueMat",new qt({color:"#3b82f6",emissive:"#2563eb",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"studMats");_(this,"brickPool",[]);_(this,"sparks",new X0);_(this,"brickCursor",0);_(this,"activeFxList",[]);_(this,"activePickups",new Map);_(this,"freeXpPool",[]);_(this,"freeStudPool",[]);_(this,"freeRelicPools",{magnet:[],heal:[],frenzy:[]});_(this,"elapsedTime",0);this.scene=t,this.root.name="LegoFxRoot",this.scene.add(this.root),this.root.add(this.sparks.points);const e=this.coreGeo.getAttribute("uv");for(let n=0;n<e.count;n++)e.setX(n,.5);this.studMats={silver:this.makeStudMat(aa.silver),gold:this.makeStudMat(aa.gold),blue:this.makeStudMat(aa.blue),purple:this.makeStudMat(aa.purple)};const i=this.getBrickMat("#e2e8f0");for(let n=0;n<tc;n++){const s=new F(this.brickGeo,i);s.visible=!1,this.root.add(s),this.brickPool.push({active:!1,mesh:s,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,life:.8,baseScale:1,shape:vo[0]})}}setPixelRatio(t){this.sparks.points.material.uniforms.pixelRatio.value=t}spawnSparkBurst(t,e,i,n,s=12,o=6,r=14,l=9,c=.46){const h=Math.min(s,un);for(let d=0;d<h;d++){const u=ji*(d+Math.random())/h,f=o*(.3+Math.random()*.7);this.sparks.emit(t,e,i,n,r*(.65+Math.random()*.7),c*(.7+Math.random()*.6),Math.cos(u)*f,(.1+Math.random()*.8)*o,Math.sin(u)*f,l,2.1)}}spawnTrailSpark(t,e,i,n,s=15,o=.22){this.sparks.emit(t,e,i,n,s,o,Math.random()-.5,Math.random()*.65,Math.random()-.5,-.6,3)}makeStudMat(t){return new qt({color:t,emissive:t,emissiveIntensity:.28,roughness:.22,metalness:.72})}getBrickMat(t){const e=this.colorMatCache.get(t);if(e)return e;const i=new qt({color:t,roughness:.38,metalness:.18});return this.colorMatCache.set(t,i),i}spawnBrickBurst(t,e,i,n=10){const s=this.getBrickMat(i),o=Math.min(28,Math.max(1,n));for(let r=0;r<o;r++){const l=this.brickPool[this.brickCursor];this.brickCursor=(this.brickCursor+1)%tc;const c=Math.random()*Math.PI*2,h=2.6+Math.random()*5.8;l.active=!0,l.mesh.material=s,l.mesh.visible=!0,l.mesh.position.set(t+(Math.random()-.5)*.45,.55+Math.random()*.6,e+(Math.random()-.5)*.45),l.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),l.baseScale=.65+Math.random()*.65,l.shape=vo[r%vo.length],l.mesh.scale.copy(l.shape).multiplyScalar(l.baseScale),l.vx=Math.cos(c)*h,l.vy=3.8+Math.random()*4.5,l.vz=Math.sin(c)*h,l.rx=(Math.random()-.5)*14,l.ry=(Math.random()-.5)*14,l.rz=(Math.random()-.5)*14,l.age=0,l.life=.65+Math.random()*.4}this.spawnSparkBurst(t,.8,e,i,o,8),this.spawnSparkBurst(t,.9,e,"#fff4c2",Math.ceil(o*.45),5,17)}releaseFx(t){const e=this.activeFxList[t];this.root.remove(e.group);for(const i of e.materials)i.mat.dispose();for(const i of e.geometries)i.dispose();this.activeFxList.splice(t,1)}light(t,e,i,n){const s=new Fe({color:e,opacity:i,map:n?wa(n):null,transparent:!0,blending:Li,depthWrite:!1,side:Pe});return s.forceSinglePass=!0,t.materials.push({mat:s,opacity:i}),s}ring(t,e,i,n=.9,s=0){const o=new F(this.ringGeo,this.light(t,e,n,"ring"));return o.rotation.x=-Math.PI/2,o.position.y=s,o.scale.setScalar(i),t.group.add(o),o}flare(t,e,i,n,s=1){const o=new Zc({color:e,opacity:s,map:wa("glow"),transparent:!0,blending:Li,depthWrite:!1});t.materials.push({mat:o,opacity:s});const r=new l0(o);return r.position.y=n,r.scale.setScalar(i),t.group.add(r),r}column(t,e,i,n,s,o=!1){const r=new F(o?this.pillarGeo:this.coreGeo,this.light(t,e,s,o?"streak":"glow"));return r.position.y=n/2,r.scale.set(i,n/7.5,i),t.group.add(r),r}lightning(t,e,i,n,s=1){const o=[],l=Math.hypot(i,n);for(let c=0;c<s;c++){const h=Math.atan2(n,i)+ji*c/s,d=Math.cos(h),u=Math.sin(h);for(let f=0;f<=8;f++){const g=f/8,v=f===0||f===8?0:(Math.random()-.5)*.95,m=l<.01?7-6.6*g:.8-.45*g+f%2*.22;o.push(new I(d*l*g-u*v,m,u*l*g+d*v))}}for(const c of[.38,.11]){const h=[],d=[],u=[];for(let v=0;v<s;v++){const m=Math.atan2(n,i)+ji*v/s,p=l<.01?c:-Math.sin(m)*c,y=l<.01?0:Math.cos(m)*c;for(let x=0;x<=8;x++){const M=v*9+x,E=o[M];h.push(E.x-p,E.y,E.z-y,E.x+p,E.y,E.z+y),d.push(0,.5,1,.5);const C=2*M;x<8&&u.push(C,C+1,C+2,C+2,C+1,C+3)}}const f=new Te;f.setAttribute("position",new ne(h,3)),f.setAttribute("uv",new ne(d,2)),f.setIndex(u),t.geometries.push(f);const g=this.light(t,c>.2?e:"#ffffff",1,"glow");t.group.add(new F(f,g))}}rockSpikes(t,e,i,n){const s=new Ft,o=new qt({color:"#92400e",emissive:n,emissiveIntensity:.32,roughness:.7,transparent:!0,opacity:.95,depthWrite:!1});t.materials.push({mat:o,opacity:o.opacity});for(let r=0;r<e;r++){const l=r*ji/e,c=new F(this.spikeGeo,o),h=(.32+.16*(r%2))*i;c.position.set(Math.cos(l)*i*.72,h*.39,Math.sin(l)*i*.72),c.scale.set(i*.42,h,i*.42),c.rotation.z=-Math.cos(l)*.34,c.rotation.x=Math.sin(l)*.34,s.add(c)}return t.group.add(s),s}sparkRing(t,e,i,n,s,o,r,l=15){for(let c=0;c<s;c++){const h=ji*(c+Math.random()*.4)/s,d=Math.cos(h),u=Math.sin(h);this.sparks.emit(t+d*i,.25,e+u*i,n,l*(.7+Math.random()*.6),.48+Math.random()*.32,d*o,r*(.6+Math.random()),u*o,-1.8,1.4)}}synergyFx(t,e,i){const{x:n,z:s}=t.group.position;switch(t.duration=.64,e){case"overload_blast":{const o=this.flare(t,"#ff420e",i,1.1),r=this.flare(t,"#ffed92",i*.66,1.2),l=this.ring(t,"#ff832f",i);return this.spawnSparkBurst(n,.9,s,"#ff681d",36,13,19),this.spawnSparkBurst(n,1,s,"#fff4b0",14,8,13),t.animate=c=>{const h=1-(1-c)**3;o.scale.setScalar(i*(.8+1.65*h)),r.scale.setScalar(i*(.6+Math.sin(Math.PI*c)*.65)),l.scale.setScalar(i*(.15+.85*h))},!0}case"superconduct_storm":{this.lightning(t,"#459aff",i*.94,0,7);const o=this.ring(t,"#58baff",i),r=this.ring(t,"#cbfbff",i*.7,.84,.18);return this.sparkRing(n,s,i*.55,"#87ecff",32,3.5,3),this.spawnSparkBurst(n,.55,s,"#e1faff",16,11),t.animate=l=>{o.scale.setScalar(i*(.54+l*.46)),r.scale.setScalar(i*(.26+l*.6)),t.group.rotation.y=.3*l+.025*Math.sin(l*57)},!0}case"quake_pull":{const o=this.ring(t,"#79ffbd",i),r=this.ring(t,"#ffb12e",i*.75,.9,.16),l=this.rockSpikes(t,9,i,"#ffae32");return this.sparkRing(n,s,i*.94,"#ffd394",38,-i*2.3,1.3,21),t.animate=c=>{o.scale.setScalar(i*(1-.94*c)),r.scale.setScalar(i*.8*(1-c)**2),l.scale.set(1-c*.5,Math.sin(Math.PI*c),1-c*.5)},!0}case"melt_steam":{const o=this.flare(t,"#ff491e",i,.78),r=this.ring(t,"#ffffff",i,.85),l=this.ring(t,"#cfefff",i,.64);return this.sparkRing(n,s,i*.48,"#effbff",30,1.8,4.6,40),this.spawnSparkBurst(n,.5,s,"#ff9836",12,6),t.animate=c=>{o.scale.setScalar(i*(1.55-.85*c)),r.scale.setScalar(i*(.2+.8*c)),l.scale.setScalar(i*(.26+.56*c)),r.position.y=1.6*c,l.position.y=2.8*c,r.rotation.x=-Math.PI/2+.16*Math.sin(c*10),l.rotation.y=.22*Math.cos(c*12)},!0}case"golden_barrage":{const o=this.ring(t,"#ffb321",i,1),r=this.ring(t,"#fff59d",i*.62,1,.12),l=this.light(t,"#ffe785",.9,"glow");for(const c of[o,r])for(let h=0;h<8;h++){const d=h*ji/8,u=new F(this.planeGeo,l);u.position.set(Math.cos(d),Math.sin(d),.01),u.rotation.z=d,u.scale.set(.56,.12,1),c.add(u)}return this.column(t,"#ffce26",i*.23,9,1,!0),this.column(t,"#fff7b0",i*.08,10,.95),this.sparkRing(n,s,i*.58,"#ffdd42",34,.4,6.5,18),t.animate=c=>{o.rotation.z=c*2.8,r.rotation.z=-c*4.5,t.group.scale.y=.3+.7*Math.sin(Math.PI*c)},!0}case"tide_counter":{const o=this.ring(t,"#079aff",i,.95),r=this.ring(t,"#62fff7",i*.7,.92);return this.lightning(t,"#1acaff",i*.73,0,4),this.sparkRing(n,s,i*.45,"#63ffff",38,i*1.6,3.6),t.animate=l=>{o.scale.setScalar(i*(.28+.72*l)),r.scale.setScalar(i*(.18+.67*l)),r.position.y=.95*Math.sin(Math.PI*l),t.group.rotation.y=l*1.6},!0}default:return!1}}spawnSkillFx(t,e){const i=Number(e.x??0),n=Number(e.z??0),s=Number(e.tx??e.toX??i),o=Number(e.tz??e.toZ??n),r=Math.max(.5,Number(e.radius??e.range??3.6)),l=Number(e.angle??e.facing??0),c=String(e.color??this.defaultColorForFx(t)),h=t==="charge_line"||t==="warn_circle"||t==="danger_circle";if(this.activeFxList.length>=W0){const f=this.activeFxList.findIndex(g=>!g.warning);if(f<0&&!h)return;this.releaseFx(Math.max(0,f))}const d=new Ft;d.position.set(i,.08,n);const u={group:d,warning:h,age:0,duration:Math.max(.12,Number(e.duration??.38)),materials:[],geometries:[],animate:()=>{}};if(t==="charge_line"){const f=Math.max(2,Number(e.length??11)),g=Math.max(.6,Number(e.width??1.5));d.rotation.y=e.tx!==void 0||e.toX!==void 0?Math.atan2(s-i,o-n):l;const v=new F(this.planeGeo,this.light(u,"#ef2222",.38));v.rotation.x=-Math.PI/2,v.scale.set(g,f,1),v.position.z=f/2;const m=new F(this.planeGeo,this.light(u,"#ff6252",.94));m.rotation.x=-Math.PI/2,m.scale.set(.11,f,1),m.position.set(-g/2,.01,f/2);const p=m.clone();p.position.x=g/2;const y=new F(this.planeGeo,this.light(u,"#ffe6b5",1,"glow"));y.rotation.x=-Math.PI/2,y.scale.set(g*1.8,.98,1),d.add(v,m,p,y),u.duration=Math.max(.35,u.duration),u.animate=x=>{y.position.z=f*x,v.material.opacity=.34+.16*Math.sin(x*ji*3),m.material.opacity=.7+x*.3}}else if(h){const f=this.ring(u,"#ff392e",r),g=this.ring(u,"#ffcd91",r,.95,.03),v=new F(this.discGeo,this.light(u,"#ff231b",.32));v.rotation.x=-Math.PI/2,d.add(v),u.duration=Math.max(.45,u.duration),u.animate=m=>{v.scale.setScalar(r*m),g.scale.setScalar(r*m),f.scale.setScalar(r),v.material.opacity=.24+.16*m,g.position.y=.04+.03*Math.sin(m*ji*3)}}else if(t==="thunder_shuriken"||t==="lightning"||t==="chain_lightning"){this.lightning(u,c,s-i,o-n);const f=this.ring(u,c,1);f.position.set(s-i,0,o-n),this.spawnSparkBurst(s,.45,o,c,13,6,16),this.spawnSparkBurst(s,.5,o,"#edfcff",6,5),u.duration=.26,u.animate=g=>f.scale.setScalar(.25+1.3*g)}else if(t==="flame_slash"||t==="slash"){d.position.y=.78;const f=new F(this.slashGeo,this.light(u,c,1,"ring")),g=new F(this.slashGeo,this.light(u,"#ffe6a5",.95,"ring"));f.rotation.set(-Math.PI/2,0,-Math.PI/2),g.rotation.copy(f.rotation),g.scale.setScalar(.88),d.add(f,g);for(let v=0;v<18;v++){const m=l+1.6*(v/17-.5);this.spawnTrailSpark(i+Math.sin(m)*r*.78,.78,n+Math.cos(m)*r*.78,v%3?c:"#ffda75",16,.38)}u.duration=.28,u.animate=v=>{d.scale.setScalar(r*(.5+.65*v)),d.rotation.y=l+(v-.5)*.92}}else if(t==="earth_hammer"||t==="quake"||t==="shockwave")this.ring(u,c,r),this.rockSpikes(u,6,r,c),u.duration=.45,u.animate=f=>d.scale.setScalar(.1+.9*f);else if(t==="screen_pulse"){const f=this.ring(u,c,1),g=this.ring(u,"#ff9b85",1,.72,.12),v=Math.max(26,r);this.sparkRing(i,n,1.2,c,64,v*2.6,1.8,21),u.duration=.52,u.animate=m=>{f.scale.setScalar(1.2+(v-1.2)*m),g.scale.setScalar(.8+v*.77*m)}}else if(t==="blood_pillar"||t==="venom_pillar"||t==="shadow_pillar"){this.column(u,"#fff5de",r*.11,10,.86),this.column(u,c,r*.29,9.6,.95);const f=this.column(u,c,r*.54,9,.96,!0),g=this.ring(u,c,r),v=this.ring(u,"#ffedb7",1,.8,.06);this.sparkRing(i,n,r*.34,c,32,1.1,9,19),this.spawnBrickBurst(i,n,t==="venom_pillar"?"#581c87":t==="shadow_pillar"?"#18181b":"#7f1d1d",14),this.spawnBrickBurst(i,n,c,10),u.duration=.58,u.animate=m=>{f.rotation.y=m*5.8,g.scale.setScalar(r*(.2+.8*m)),v.scale.setScalar(r*(.28+.26*Math.sin(m*Math.PI)))}}else if(!(t==="synergy_burst"&&this.synergyFx(u,String(e.synergyId),r)))if(/synergy|blast|storm|barrage|steam|pillar/.test(t)||t==="facility_complete"||t==="levelup"){const f=this.column(u,c,r*.32,7.5,.85,!0),g=this.ring(u,c,1);this.spawnBrickBurst(i,n,c,12),u.duration=.55,u.animate=v=>{f.rotation.y=v*3,g.scale.setScalar(.35+(r-.35)*v)}}else d.position.y=.28,this.ring(u,c,1),(t==="gold_kunai"||t==="frost_shuriken"||t==="green_orb")&&this.flare(u,c,1.4,.4),u.animate=f=>d.scale.setScalar(.35+(r-.35)*f);u.animate(0),this.root.add(d),this.activeFxList.push(u)}defaultColorForFx(t){return t==="blood_pillar"||t==="screen_pulse"?"#ff244d":t==="venom_pillar"?"#a3ff3f":t==="shadow_pillar"?"#ad5cff":t.includes("flame")||t.includes("fire")?"#ff5722":t.includes("thunder")||t.includes("lightning")?"#3b82f6":t.includes("frost")||t.includes("ice")?"#38bdf8":t.includes("earth")||t.includes("quake")?"#d97706":t.includes("green")||t.includes("energy")?"#22c55e":t.includes("cyclone")||t.includes("wind")?"#10b981":t.includes("water")||t.includes("tide")?"#06b6d4":t.includes("warn")||t.includes("charge")?"#ef4444":"#fbbf24"}syncPickups(t){const e=new Set;for(let i=0;i<t.length;i++){const n=t[i];e.add(n.id);let s=this.activePickups.get(n.id);if(!s){if(n.kind==="xp"){const l=this.freeXpPool.pop()??new F(this.xpGeo,this.xpMat);l.visible=!0,this.root.add(l),s={group:l,kind:"xp"}}else if(n.kind==="stud"){const l=this.freeStudPool.pop()??this.createStudMesh(),c=n.tier??"gold",h=this.studMats[c];l.children.forEach(d=>{d instanceof F&&(d.material=h)}),l.visible=!0,this.root.add(l),s={group:l,kind:"stud"}}else{const l=this.freeRelicPools[n.kind].pop()??this.createRelicMesh(n.kind);l.visible=!0,this.root.add(l),s={group:l,kind:n.kind}}this.activePickups.set(n.id,s)}const o=n.kind==="magnet"||n.kind==="heal"||n.kind==="frenzy",r=Math.sin(this.elapsedTime*(o?5.2:4.5)+n.id*.7)*(o?.16:.1);s.group.position.set(n.x,(o?.65:n.magnetized?.58:.34)+r,n.z),s.group.rotation.y=this.elapsedTime*(o?3.2:n.magnetized?6.5:2.6)+n.id}for(const[i,n]of this.activePickups)e.has(i)||(n.group.visible=!1,n.kind==="xp"?this.freeXpPool.push(n.group):n.kind==="stud"?this.freeStudPool.push(n.group):this.freeRelicPools[n.kind].push(n.group),this.activePickups.delete(i))}createRelicMesh(t){const e=new Ft;if(t==="heal"){const i=new F(this.bowlGeo,this.healMat),n=new F(this.studBaseGeo,this.studMats.gold);n.scale.set(1.45,.5,1.45),n.position.y=.14;const s=new F(this.studTopGeo,this.frenzyMat);s.position.y=.2,e.add(i,n,s)}else if(t==="magnet"){const i=new F(this.magnetArcGeo,this.magnetRedMat);i.position.y=.08;const n=new F(this.studTopGeo,this.magnetBlueMat);n.position.set(-.28,-.02,0);const s=new F(this.studTopGeo,this.magnetBlueMat);s.position.set(.28,-.02,0),e.add(i,n,s)}else{const i=new F(this.frenzyGeo,this.frenzyMat);i.scale.set(.85,1.45,.85);const n=new F(this.studBaseGeo,this.studMats.gold);n.position.y=-.34,e.add(i,n)}return e}createStudMesh(){const t=new Ft,e=new F(this.studBaseGeo,this.studMats.gold),i=new F(this.studTopGeo,this.studMats.gold);return i.position.y=.08,t.add(e,i),t}update(t){this.elapsedTime+=t;const e=22;for(let i=0;i<this.brickPool.length;i++){const n=this.brickPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}n.vy-=e*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t,n.mesh.position.y<.1&&(n.mesh.position.y=.1,n.vy=Math.abs(n.vy)*.42,n.vx*=.72,n.vz*=.72);const s=n.age/n.life;if(s>.65){const o=Math.max(.01,(1-s)/.35);n.mesh.scale.copy(n.shape).multiplyScalar(n.baseScale*o)}}this.sparks.update(t);for(let i=this.activeFxList.length-1;i>=0;i--){const n=this.activeFxList[i];if(n.age+=t,n.age>=n.duration){this.releaseFx(i);continue}const s=n.age/n.duration;if(n.animate(s),!n.warning){const o=1-s*s*(3-2*s);for(const r of n.materials)r.mat.opacity=r.opacity*o}}}clearEffects(){for(;this.activeFxList.length;)this.releaseFx(this.activeFxList.length-1);this.sparks.clear();for(const t of this.brickPool)t.active=t.mesh.visible=!1}dispose(){this.clearEffects(),this.sparks.dispose(),this.brickGeo.dispose(),this.ringGeo.dispose(),this.discGeo.dispose(),this.slashGeo.dispose(),this.pillarGeo.dispose(),this.coreGeo.dispose(),this.planeGeo.dispose(),this.spikeGeo.dispose(),this.xpGeo.dispose(),this.studBaseGeo.dispose(),this.studTopGeo.dispose(),this.bowlGeo.dispose(),this.frenzyGeo.dispose(),this.magnetArcGeo.dispose(),this.xpMat.dispose(),this.healMat.dispose(),this.frenzyMat.dispose(),this.magnetRedMat.dispose(),this.magnetBlueMat.dispose(),Object.values(this.studMats).forEach(t=>t.dispose());for(const t of this.colorMatCache.values())t.dispose();this.colorMatCache.clear(),this.activePickups.clear(),this.freeXpPool.length=0,this.freeStudPool.length=0,this.freeRelicPools.magnet.length=0,this.freeRelicPools.heal.length=0,this.freeRelicPools.frenzy.length=0,this.scene.remove(this.root)}}const Ta=new Map;function Mn(a,t,e,i,n){const s=Ta.get(a);if(s)return s;const o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d");r&&i(r,t,e);const l=new Jc(o);return l.colorSpace=n?.srgb===!1?Ei:Ye,n?.repeatX||n?.repeatY?(l.wrapS=Ss,l.wrapT=Ss,l.repeat.set(n.repeatX??1,n.repeatY??1)):(l.wrapS=Ai,l.wrapT=Ai),n?.nearest?l.magFilter=We:(l.magFilter=oi,l.minFilter=Yi),l.needsUpdate=!0,Ta.set(a,l),l}function j0(){for(const a of Ta.values())a.dispose();Ta.clear()}function Ui(a,t,e,i,n,s){a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+i-s,e),a.quadraticCurveTo(t+i,e,t+i,e+s),a.lineTo(t+i,e+n-s),a.quadraticCurveTo(t+i,e+n,t+i-s,e+n),a.lineTo(t+s,e+n),a.quadraticCurveTo(t,e+n,t,e+n-s),a.lineTo(t,e+s),a.quadraticCurveTo(t,e,t+s,e),a.closePath()}function q0(a){const t=fe[a];return Mn(`ninja_face_${a}`,256,128,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,0,i,16),e.fillRect(0,n-14,i,14),e.fillStyle=t.accentColor,e.fillRect(0,22,i,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,34,i,3);const s=104,o=44,r=(i-s)/2,l=44;e.fillStyle="#18181b",Ui(e,r-3,l-3,s+6,o+6,14),e.fill(),e.fillStyle="#ffd43b",Ui(e,r,l,s,o,12),e.fill(),e.fillStyle=t.color,e.beginPath(),e.moveTo(r-4,l+o-12),e.lineTo(r+s*.5,l+o+5),e.lineTo(r+s+4,l+o-12),e.lineTo(r+s+4,l+o+10),e.lineTo(r-4,l+o+10),e.closePath(),e.fill();const c=i/2-22,h=i/2+22,d=l+22;a==="zane"?(e.fillStyle="#0ea5e9",e.beginPath(),e.arc(c,d,8.5,0,Math.PI*2),e.arc(h,d,8.5,0,Math.PI*2),e.fill(),e.fillStyle="#e0f2fe",e.beginPath(),e.arc(c-2,d-2,3.2,0,Math.PI*2),e.arc(h-2,d-2,3.2,0,Math.PI*2),e.fill()):(e.fillStyle="#111827",e.beginPath(),e.arc(c,d,7.5,0,Math.PI*2),e.arc(h,d,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(c-2.3,d-2.5,2.7,0,Math.PI*2),e.arc(h-2.3,d-2.5,2.7,0,Math.PI*2),e.fill()),e.strokeStyle=a==="kai"?"#451a03":a==="lloyd"?"#a16207":"#111827",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),e.moveTo(c-11,d-12),e.lineTo(c+8,d-8),e.moveTo(h+11,d-12),e.lineTo(h-8,d-8),e.stroke(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i/2,29,5,0,Math.PI*2),e.fill()})}function Y0(a){const t=fe[a];return Mn(`ninja_torso_${a}`,256,256,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle=t.visorColor,e.beginPath(),e.moveTo(i*.25,0),e.lineTo(i*.52,n*.58),e.lineTo(i*.75,0),e.lineTo(i*.62,0),e.lineTo(i*.5,n*.36),e.lineTo(i*.38,0),e.closePath(),e.fill(),e.strokeStyle=t.accentColor,e.lineWidth=6,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.54,n*.58),e.moveTo(i*.7,0),e.lineTo(i*.46,n*.58),e.stroke(),e.fillStyle="#18181b",e.fillRect(0,n*.72,i,n*.16),e.fillStyle=t.accentColor,Ui(e,i*.4,n*.7,i*.2,n*.2,8),e.fill(),e.fillStyle=t.accentColor,e.beginPath(),e.arc(i*.68,n*.38,20,0,Math.PI*2),e.fill(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i*.68,n*.38,12,0,Math.PI*2),e.fill()})}function ec(a){return Mn(`enemy_face_${a}`,256,128,(t,e,i)=>{const n=e/2,s=i/2;if(a==="skeleton"||a==="bone_archer"||a==="treasure_goblin"){const r=a==="treasure_goblin";t.fillStyle=r?"#fef08a":a==="bone_archer"?"#cbd5e1":"#f1f5f9",t.fillRect(0,0,e,i),t.fillStyle="#0f172a",t.beginPath(),t.arc(n-24,s-8,13,0,Math.PI*2),t.arc(n+24,s-8,13,0,Math.PI*2),t.fill(),t.fillStyle=r?"#f59e0b":a==="bone_archer"?"#38bdf8":"#ef4444",t.beginPath(),t.arc(n-24,s-8,r?6:4.5,0,Math.PI*2),t.arc(n+24,s-8,r?6:4.5,0,Math.PI*2),t.fill(),t.fillStyle="#0f172a",t.beginPath(),t.moveTo(n,s+2),t.lineTo(n-6,s+14),t.lineTo(n+6,s+14),t.closePath(),t.fill(),t.fillRect(n-30,s+24,60,14),t.fillStyle="#f8fafc";for(let l=-24;l<=20;l+=12)t.fillRect(n+l,s+25,8,12);return}if(a==="serpentine"||a==="boss_pythor"){const r=a==="boss_pythor";t.fillStyle=r?"#7c3aed":"#4d7c0f",t.fillRect(0,0,e,i),t.fillStyle=r?"#5b21b6":"#365314";for(let l=0;l<e;l+=28)t.beginPath(),t.arc(l,18,9,0,Math.PI*2),t.fill();t.fillStyle=r?"#f43f5e":"#facc15",t.beginPath(),t.ellipse(n-24,s-6,13,9,-.25,0,Math.PI*2),t.ellipse(n+24,s-6,13,9,.25,0,Math.PI*2),t.fill(),t.fillStyle="#09090b",t.fillRect(n-26,s-14,4,16),t.fillRect(n+22,s-14,4,16),t.fillStyle="#18181b",Ui(t,n-32,s+16,64,18,6),t.fill(),t.fillStyle="#fef08a",t.beginPath(),t.moveTo(n-24,s+16),t.lineTo(n-18,s+30),t.lineTo(n-12,s+16),t.moveTo(n+12,s+16),t.lineTo(n+18,s+30),t.lineTo(n+24,s+16),t.fill();return}if(a==="stone_charger"){t.fillStyle="#27272a",t.fillRect(0,0,e,i),t.strokeStyle="#f97316",t.lineWidth=4,t.beginPath(),t.moveTo(n-48,12),t.lineTo(n-18,42),t.moveTo(n+48,16),t.lineTo(n+20,44),t.stroke(),t.fillStyle="#fb923c",t.fillRect(n-34,s-10,22,11),t.fillRect(n+12,s-10,22,11),t.fillStyle="#fef08a",t.fillRect(n-28,s-7,10,5),t.fillRect(n+18,s-7,10,5),t.fillStyle="#f97316",t.fillRect(n-26,s+20,52,8);return}if(a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"){t.fillStyle=a==="fang_altar"?"#3b0764":"#18181b",t.fillRect(0,0,e,i),t.fillStyle=a==="fang_altar"?"#a3e635":a==="shadow_pillar"?"#a855f7":"#ef4444",t.fillRect(n-28,s-22,56,12),t.fillStyle="#f8fafc",t.fillRect(n-12,s-18,24,5);return}if(a==="boss_samukai"){t.fillStyle="#f8fafc",t.fillRect(0,0,e,i),t.fillStyle="#991b1b",t.fillRect(0,0,e,30),t.fillStyle="#dc2626",t.fillRect(n-46,s+12,92,34),t.fillStyle="#09090b",t.beginPath(),t.arc(n-24,s-7,15,0,Math.PI*2),t.arc(n+24,s-7,15,0,Math.PI*2),t.fill(),t.fillStyle="#ff3b3b",t.beginPath(),t.arc(n-24,s-7,8,0,Math.PI*2),t.arc(n+24,s-7,8,0,Math.PI*2),t.fill(),t.fillStyle="#fecaca",t.beginPath(),t.arc(n-24,s-7,3.5,0,Math.PI*2),t.arc(n+24,s-7,3.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-24,s+17,9,15),t.fillRect(n-5,s+17,10,15),t.fillRect(n+15,s+17,9,15);return}const o=a==="boss_garmadon";t.fillStyle="#141418",t.fillRect(0,0,e,i),t.fillStyle=o?"#a855f7":"#7c3aed",t.globalAlpha=.25,t.fillRect(0,0,e,i),t.globalAlpha=1,t.fillStyle=o?"#ef4444":"#c084fc",t.beginPath(),t.moveTo(n-38,s-16),t.lineTo(n-10,s-4),t.lineTo(n-34,s+4),t.closePath(),t.fill(),t.beginPath(),t.moveTo(n+38,s-16),t.lineTo(n+10,s-4),t.lineTo(n+34,s+4),t.closePath(),t.fill(),t.fillStyle="#f8fafc",Ui(t,n-28,s+18,56,15,5),t.fill(),t.fillStyle="#18181b";for(let r=n-18;r<=n+18;r+=12)t.fillRect(r,s+18,2.5,15)})}function Z0(){return Mn("smooth_tile",256,128,(a,t,e)=>{a.fillStyle="#777777",a.fillRect(0,0,t,e),a.fillStyle="#bcbcbc",Ui(a,1.5,1.5,t-3,e-3,5),a.fill(),a.fillStyle="#ffffff",Ui(a,2,2,t-5,e-5,4),a.fill(),a.fillStyle="#f3f3f3",Ui(a,3.5,3.5,t-7,e-7,3),a.fill()})}function K0(){return Mn("altar_sign",512,192,(a,t,e)=>{a.fillStyle="#192b3d",a.fillRect(0,0,t,e),a.strokeStyle="#ffc45a",a.lineWidth=7,Ui(a,10,10,t-20,e-20,20),a.stroke(),a.save(),a.translate(105,96),a.fillStyle="#ffaabb";for(let i=0;i<5;i++)a.beginPath(),a.ellipse(0,-33,19,29,0,0,Math.PI*2),a.fill(),a.rotate(Math.PI*2/5);a.restore(),a.fillStyle="#ffce61",a.beginPath(),a.arc(105,96,12,0,Math.PI*2),a.fill(),a.beginPath(),a.moveTo(196,96),a.lineTo(256,40),a.lineTo(316,96),a.moveTo(256,48),a.lineTo(256,154),a.lineWidth=20,a.stroke(),a.translate(405,96);for(const i of[-1,1])a.fillStyle=i<0?"#fff9d9":"#62dfec",a.beginPath(),a.moveTo(0,-64),a.lineTo(i*44,0),a.lineTo(0,64),a.fill()})}function oa(a,t,e,i=12,n=12){return Mn(`ground_stud_${a}_${i}_${n}`,256,256,(s,o,r)=>{s.fillStyle=t,s.fillRect(0,0,o,r);const l=4,c=o/l;s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=3;for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=h*c,f=d*c;(h+d)%2===0&&(s.fillStyle=e,s.globalAlpha=.08,s.fillRect(u+2,f+2,c-4,c-4),s.globalAlpha=1),s.strokeRect(u,f,c,c);const g=u+c*.5,v=f+c*.5,m=c*.27;s.fillStyle="rgba(0,0,0,0.28)",s.beginPath(),s.arc(g+2,v+3,m,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(g,v,m,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2.5,s.beginPath(),s.arc(g-1,v-1,m*.85,Math.PI*.9,Math.PI*1.9),s.stroke()}},{repeatX:i,repeatY:n})}function xs(a,t=4,e=4){return Mn(`pattern_${a}_${t}_${e}`,256,256,(i,n,s)=>{if(a==="roof_red"||a==="roof_jade"){const l=a==="roof_red"?"#b91c1c":"#047857",c=a==="roof_red"?"#7f1d1d":"#064e3b",h=a==="roof_red"?"#ef4444":"#10b981";i.fillStyle=l,i.fillRect(0,0,n,s);const d=8,u=s/d;for(let f=0;f<d;f++){i.fillStyle=c,i.fillRect(0,f*u+u-5,n,5);for(let g=0;g<n;g+=32)i.fillStyle=h,i.globalAlpha=.25,i.beginPath(),i.arc(g+16,f*u+12,10,0,Math.PI),i.fill(),i.globalAlpha=1}return}if(a==="wood_plank"){i.fillStyle="#92400e",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=32){i.fillStyle=l%64===0?"#78350f":"#a16207",i.fillRect(0,l+2,n,28);for(let c=32;c<n;c+=64)i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.arc(c,l+16,6,0,Math.PI*2),i.fill()}return}if(a==="water_stud"){i.fillStyle="#0284c7",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=64)for(let c=0;c<n;c+=64)i.fillStyle="rgba(186, 230, 253, 0.22)",i.beginPath(),i.arc(c+32,l+32,18,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(224, 242, 254, 0.35)",i.lineWidth=3,i.beginPath(),i.arc(c+32,l+32,24,0,Math.PI*1.2),i.stroke();return}i.fillStyle="#991b1b",i.fillRect(0,0,n,s);const o=32,r=64;i.strokeStyle="rgba(0,0,0,0.32)",i.lineWidth=3;for(let l=0;l<s/o;l++){const c=l%2*(r/2);for(let h=-1;h<n/r+1;h++)i.strokeRect(h*r+c,l*o,r,o)}},{repeatX:t,repeatY:e})}let gn=null;function Lr(){return gn||(gn={headCyl:new Lt(.27,.27,.44,16),stud:new Lt(.13,.13,.09,12),torso:new Dt(.56,.56,.34),hip:new Dt(.54,.14,.3),leg:new Dt(.22,.42,.28),arm:new Dt(.16,.44,.18),claw:new ai(.085,.032,8,12,Math.PI*1.45),shoulder:new Dt(.24,.2,.34),swordBlade:new Dt(.07,.72,.04),swordHilt:new Lt(.035,.035,.18,8),cape:new Dt(.56,.68,.06),tailSeg:new Lt(.2,.26,.34,12)},gn)}const Ea=new Map;let Ci=null;function ic(){return Ci||(Ci={flash:new qt({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.9,roughness:.2}),chill:new qt({color:"#bae6fd",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.25}),burn:new qt({color:"#fed7aa",emissive:"#f97316",emissiveIntensity:.5,roughness:.35})},Ci)}function ra(a,t,e=.45,i=.15,n,s,o=0){const r=Ea.get(a);if(r)return r;const l=new qt({color:t,roughness:e,metalness:i,map:n??null,emissive:s?new zt(s):new zt("#000000"),emissiveIntensity:o});return Ea.set(a,l),l}function J0(){gn&&(Object.values(gn).forEach(a=>a.dispose()),gn=null);for(const a of Ea.values())a.dispose();Ea.clear(),Ci&&(Ci.flash.dispose(),Ci.chill.dispose(),Ci.burn.dispose(),Ci=null)}function Ca(a){const t=Lr().claw,e=new F(t,a);return e.rotation.x=Math.PI*.5,e.rotation.z=-Math.PI*.22,e.position.set(0,-.25,.04),e}function Aa(a){a.traverse(t=>{t instanceof F&&(t.castShadow=!0,t.receiveShadow=!0)})}function sh(a){const t=fe[a],e=Lr(),i=new Ft,n=new Ft;i.add(n);const s=new qt({color:t.color,roughness:.35,metalness:.12}),o=new qt({color:t.accentColor,roughness:.28,metalness:.35}),r=new qt({color:t.visorColor,roughness:.45,metalness:.15}),l=new qt({color:"#ffd43b",roughness:.35,metalness:.05}),c=new qt({map:q0(a),roughness:.32,metalness:.05}),h=new qt({map:Y0(a),roughness:.38,metalness:.1}),d=new qt({color:"#fbbf24",roughness:.2,metalness:.78,emissive:"#f59e0b",emissiveIntensity:.15}),u=[s,o,r,l,c,h],f=new F(e.hip,r);f.position.y=.46,n.add(f);const g=new Ft;g.position.set(-.14,.42,0);const v=new F(e.leg,s);v.position.y=-.21,g.add(v),n.add(g);const m=new Ft;m.position.set(.14,.42,0);const p=new F(e.leg,s);p.position.y=-.21,m.add(p),n.add(m);const y=[s,s,s,s,h,s],x=new F(e.torso,y);x.position.y=.81,n.add(x);const M=new F(e.shoulder,o);M.position.set(-.32,1.04,0),M.scale.set(.7,.65,.85),n.add(M);const E=new F(e.shoulder,o);E.position.set(.32,1.04,0),E.scale.set(.7,.65,.85),n.add(E);const C=new Ft;C.position.set(-.36,1,0);const A=new F(e.arm,s);A.position.y=-.18,C.add(A),C.add(Ca(l)),n.add(C);const R=new Ft;R.position.set(.36,1,0);const w=new F(e.arm,s);w.position.y=-.18,R.add(w),R.add(Ca(l)),n.add(R);const b=new Ft;b.position.y=1.32,n.add(b);const D=[c,s,s],O=new F(e.headCyl,D);O.rotation.y=Math.PI,b.add(O);const H=new F(new Lt(.285,.295,.14,16),s);H.position.y=.19,b.add(H);const q=new F(e.stud,o);q.position.y=.29,b.add(q);const Y=new Dt(.08,.04,.42),z=new F(Y,o);z.position.set(-.09,.09,-.34),z.rotation.y=.24,b.add(z);const V=new F(Y,o);V.position.set(.09,.06,-.34),V.rotation.y=-.24,b.add(V);const B=new Ft;if(B.position.set(0,.85,-.22),n.add(B),t.weaponType==="katana"||t.weaponType==="dao"){const Ct=t.weaponType==="katana"?2:1;for(let wt=0;wt<Ct;wt++){const Ht=new Ft,k=new F(e.swordBlade,d);k.position.y=.22;const Ee=new F(e.swordHilt,r);Ee.position.y=-.22,Ht.add(k,Ee),Ht.rotation.z=Ct===2?wt===0?.55:-.55:.48,Ht.position.x=Ct===2?wt===0?-.05:.05:0,B.add(Ht)}}else if(t.weaponType==="nunchaku"){const Ct=new Lt(.04,.04,.36,8),wt=new F(Ct,d);wt.position.set(-.1,0,0),wt.rotation.z=.35;const Ht=new F(Ct,d);Ht.position.set(.1,0,0),Ht.rotation.z=-.35,B.add(wt,Ht)}else if(t.weaponType==="shuriken"){const Ct=new F(new Fi(.24,0),d);Ct.scale.set(1,1,.24),B.add(Ct)}else{const Ct=new F(new Lt(.035,.035,1.05,8),r);Ct.rotation.z=-.45;const wt=new F(new Dt(.42,.14,.05),d);wt.position.set(-.18,.42,0),wt.rotation.z=-.2,B.add(Ct,wt)}Aa(n);const et=new Ft;et.visible=!1,i.add(et);const ot=new zt(t.color),ft=new zt(t.accentColor),yt=new Fe({map:go(),blending:Li,color:ot,transparent:!0,opacity:.42,side:Pe,depthWrite:!1}),jt=new Fe({map:go(),blending:Li,color:ft,transparent:!0,opacity:.62,side:Pe,depthWrite:!1}),$=new Fe({map:go(),blending:Li,color:ft,transparent:!0,opacity:.8,side:Pe,depthWrite:!1}),Q=new F(new Re(1.55,2.3,18,1,!0),yt);Q.rotation.x=Math.PI,Q.position.y=1.15,et.add(Q);const at=new F(new Re(1.02,2,14,1,!0),jt);at.rotation.x=Math.PI,at.position.y=1.05,et.add(at);const it=[];for(let Ct=0;Ct<3;Ct++){const wt=.68+Ct*.42,Ht=new F(new ai(wt,.055,8,24),$);Ht.rotation.x=Math.PI*.5+(Ct%2===0?.14:-.14),Ht.position.y=.45+Ct*.52,et.add(Ht),it.push(Ht)}let pt=0,bt=0,It=t.color;return{group:i,update(Ct,wt,Ht,k,Ee,Xt){if(i.rotation.y=Ht,Ee){et.visible=!0,Xt&&Xt!==It&&(It=Xt,yt.color.set(Xt)),bt+=Ct*24,n.rotation.y=bt,n.position.y=.12+Math.sin(bt*.6)*.05,n.rotation.x=0,Q.rotation.y=bt*.8,at.rotation.y=-bt*1.15,it.forEach(($t,St)=>{$t.rotation.z=bt*(St%2===0?1.2:-1.4);const se=1+Math.sin(bt*.35+St)*.08;$t.scale.set(se,se,1)}),C.rotation.z=-1.1,R.rotation.z=1.1,C.rotation.x=0,R.rotation.x=0,g.rotation.x=.25,m.rotation.x=-.25;return}if(et.visible=!1,n.rotation.y=0,C.rotation.z=0,R.rotation.z=0,wt>.25||k){const $t=k?18:Math.min(15,7+wt*.9);pt+=Ct*$t;const St=Math.sin(pt)*(k?.85:.62);g.rotation.x=St,m.rotation.x=-St,C.rotation.x=-St*.85,R.rotation.x=St*.85,n.position.y=Math.abs(Math.cos(pt))*.06,n.rotation.x=k?.32:.09,z.rotation.x=-.22+Math.sin(pt*1.5)*.16,V.rotation.x=-.22-Math.sin(pt*1.5)*.16}else pt+=Ct*2.5,g.rotation.x*=.82,m.rotation.x*=.82,C.rotation.x*=.82,R.rotation.x*=.82,n.rotation.x*=.82,n.position.y=Math.sin(pt)*.025,z.rotation.x=-.08+Math.sin(pt)*.05,V.rotation.x=-.08-Math.sin(pt)*.05},setFlash(Ct){for(const wt of u)wt.emissive.set(Ct?"#ffffff":"#000000"),wt.emissiveIntensity=Ct?.85:0}}}function ah(a){const t=Lr(),e=new Ft,i=new Ft;e.add(i);const n=a==="boss_samukai"||a==="boss_pythor"||a==="boss_garmadon",o={skeleton:{main:"#e2e8f0",accent:"#94a3b8",dark:"#334155",scale:.96},bone_archer:{main:"#cbd5e1",accent:"#38bdf8",dark:"#1e293b",scale:.96},serpentine:{main:"#65a30d",accent:"#facc15",dark:"#365314",scale:1},stone_charger:{main:"#3f3f46",accent:"#f97316",dark:"#18181b",scale:1.32},shadow_elite:{main:"#2e1065",accent:"#c084fc",dark:"#09090b",scale:1.24},treasure_goblin:{main:"#fef08a",accent:"#f59e0b",dark:"#78350f",scale:1.05},blood_totem:{main:"#1e1b2e",accent:"#ef4444",dark:"#09090b",scale:1.15},fang_altar:{main:"#3b0764",accent:"#a3e635",dark:"#18181b",scale:1.15},shadow_pillar:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:1.2},boss_samukai:{main:"#f8fafc",accent:"#ef4444",dark:"#7f1d1d",scale:2},boss_pythor:{main:"#7c3aed",accent:"#a3e635",dark:"#3b0764",scale:2.05},boss_garmadon:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:2.3}}[a];i.scale.setScalar(o.scale);const r=a==="boss_pythor"||a==="shadow_pillar",l=r?new qt({color:o.main,roughness:.45,metalness:.15}):ra(`${a}_main`,o.main,.45,.15),c=r?new qt({color:o.accent,roughness:.3,metalness:.35,emissive:o.accent,emissiveIntensity:.42}):ra(`${a}_accent`,o.accent,.3,.35,void 0,n||a==="stone_charger"||a==="shadow_elite"||a==="treasure_goblin"||a==="blood_totem"||a==="fang_altar"?o.accent:void 0,a==="boss_samukai"?.52:n||a==="blood_totem"||a==="fang_altar"?.36:a==="treasure_goblin"?.35:.15),h=r?new qt({color:o.dark,roughness:.55,metalness:.2}):ra(`${a}_dark`,o.dark,.55,.2),d=r?new qt({color:"#ffffff",roughness:.35,metalness:.05,map:ec(a)}):ra(`${a}_face`,"#ffffff",.35,.05,ec(a)),u=[],f=(z,V)=>{z.userData.origMat=V,u.push(z)};if(a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"){const z=new F(new Lt(.64,.75,.28,8),h);z.position.y=.14,f(z,h);const V=new F(a==="shadow_pillar"?new Dt(.68,1.55,.68):new Lt(.32,.44,1.45,8),l);V.position.y=.96,f(V,l);const B=new F(new Lt(.46,.46,.18,8),c);B.position.y=1.68,f(B,c);const et=new F(new Fi(.44,0),c);if(et.position.y=2.3,f(et,c),a==="fang_altar"){const $=new Re(.11,.62,6),Q=new F($,c);Q.position.set(-.34,1.75,0),Q.rotation.z=.28;const at=new F($,c);at.position.set(.34,1.75,0),at.rotation.z=-.28,f(Q,c),f(at,c),i.add(Q,at)}const ot=new F(new ai(.76,.06,6,20),c);ot.rotation.x=Math.PI*.5,ot.position.y=.08,f(ot,c),i.add(z,V,B,et,ot),Aa(i);let ft=Math.random()*Math.PI*2,yt="normal",jt="";return{group:e,update($,Q,at,it,pt,bt,It){ft+=$*4.2,et.position.y=2.3+Math.sin(ft)*.16,et.rotation.y+=$*3.4,ot.rotation.z+=$*2.2,a==="shadow_pillar"&&It?.elementColor&&It.elementColor!==jt&&(jt=It.elementColor,c.color.set(It.elementColor),c.emissive.set(It.elementColor));const Ct=it>0?"flash":pt>0?"chill":bt>0?"burn":"normal";if(Ct!==yt){yt=Ct;const wt=ic();for(const Ht of u)Ht.material=Ct==="normal"?Ht.userData.origMat:wt[Ct]}}}}let g=null,v=null;const m=[];if(a==="serpentine"||a==="boss_pythor"){const z=new F(t.tailSeg,l);z.position.set(0,.34,0),f(z,l),i.add(z);for(let V=0;V<3;V++){const B=new F(t.tailSeg,V%2===0?c:l);B.scale.set(.82-V*.16,.72,.82-V*.16),B.position.set(0,.18,-.28-V*.24),B.rotation.x=Math.PI*.38,f(B,B.material),i.add(B),m.push(B)}}else{const z=new F(t.hip,h);z.position.y=.46,f(z,h),i.add(z),g=new Ft,g.position.set(-.14,.42,0);const V=new F(t.leg,h);V.position.y=-.21,f(V,h),g.add(V),i.add(g),v=new Ft,v.position.set(.14,.42,0);const B=new F(t.leg,h);B.position.y=-.21,f(B,h),v.add(B),i.add(v)}const p=a==="serpentine"||a==="boss_pythor"?.76:.81,y=new F(t.torso,l);y.position.y=p,a==="stone_charger"&&y.scale.set(1.22,1.05,1.15),f(y,l),i.add(y);const x=new Ft;x.position.y=p+.51,i.add(x);const M=[d,l,l],E=new F(t.headCyl,M);E.rotation.y=Math.PI,f(E,M),x.add(E);const C=new F(t.stud,l);if(C.position.y=.25,f(C,l),x.add(C),a==="bone_archer"){const z=new F(new Lt(.3,.32,.22,12),h);z.position.y=.16,f(z,h),x.add(z)}else if(a==="serpentine"||a==="boss_pythor"){const z=new F(new Re(.18,.42,6),c);z.position.set(0,.34,-.05),z.rotation.x=-.4,f(z,c),x.add(z)}else if(a==="stone_charger"){const z=new F(new Re(.08,.28,6),c);z.position.set(-.22,.24,.06),z.rotation.z=.5;const V=new F(new Re(.08,.28,6),c);V.position.set(.22,.24,.06),V.rotation.z=-.5,f(z,c),f(V,c),x.add(z,V)}else if(a==="shadow_elite"){const z=new F(t.cape,h);z.position.set(0,p-.12,-.22),z.rotation.x=.16,f(z,h),i.add(z)}let A=null,R=null,w=null;if(a==="boss_pythor"&&(R=new F(new ai(.68,.045,6,22),c),R.rotation.x=Math.PI*.5,R.position.y=.08,R.visible=!1,f(R,c),i.add(R)),a==="boss_samukai"){const z=new F(new Lt(.35,.36,.26,12),h);z.position.y=.21;const V=new F(new Dt(.64,.12,.58),h);V.position.y=.32;const B=new F(new Dt(.22,.15,.14),c);B.position.set(0,.31,.26),f(z,h),f(V,h),f(B,c),x.add(z,V,B),A=new F(new ai(.65,.045,6,22),c),A.rotation.x=Math.PI*.5,A.position.y=.08,f(A,c),i.add(A)}else if(a==="boss_garmadon"){const z=new F(new Lt(.33,.36,.24,12),h);z.position.y=.18;const V=new F(new Dt(.46,.16,.38),c);V.position.y=.36;const B=new F(new Re(.07,.35,6),c);B.position.set(-.26,.36,.08),B.rotation.z=.45;const et=new F(new Re(.07,.35,6),c);et.position.set(.26,.36,.08),et.rotation.z=-.45,f(z,h),f(V,c),f(B,c),f(et,c),x.add(z,V,B,et);const ot=new F(t.cape,c);ot.position.set(0,p-.14,-.24),ot.rotation.x=.2,f(ot,c),i.add(ot),w=new F(new ai(.75,.05,6,24),c),w.rotation.x=Math.PI*.5,w.position.y=.09,f(w,c),i.add(w)}else if(a==="treasure_goblin"){const z=new F(new Dt(.58,.42,.4),c);z.position.set(0,p+.04,-.34);const V=new F(new Dt(.6,.1,.42),h);V.position.set(0,p+.08,-.34);const B=new F(t.stud,c);B.position.set(0,p+.28,-.34),f(z,c),f(V,h),f(B,c),i.add(z,V,B)}const b=[],D=(z,V)=>{const B=new Ft;B.position.set(-.37,z,0);const et=new F(t.arm,l);et.position.y=-.18;const ot=Ca(h);f(et,l),f(ot,h),B.add(et,ot);const ft=new Ft;ft.position.set(.37,z,0);const yt=new F(t.arm,l);yt.position.y=-.18;const jt=Ca(h);if(f(yt,l),f(jt,h),ft.add(yt,jt),a==="bone_archer"){const $=new F(new ai(.26,.035,6,12,Math.PI),c);$.rotation.z=-Math.PI*.5,$.position.set(0,-.26,.22),f($,c),ft.add($)}else if(a!=="treasure_goblin"){const $=new F(t.swordBlade,c);if($.position.set(0,-.26,.34),$.rotation.x=Math.PI*.45,f($,c),ft.add($),a==="shadow_elite"||a==="boss_samukai"||a==="boss_garmadon"){const Q=new F(t.swordBlade,c);Q.position.set(0,-.26,.34),Q.rotation.x=Math.PI*.45,f(Q,c),B.add(Q)}}i.add(B,ft),b.push(B,ft)};D(p+.19),(a==="boss_samukai"||a==="boss_garmadon")&&D(p-.07),Aa(i);let O=Math.random()*Math.PI*2,H="normal",q=!1,Y=1;return{group:e,update(z,V,B,et,ot,ft,yt){e.rotation.y=B;const jt=yt?.isTransforming?14:V>.1?6+V*1.1:2.5;O+=z*jt;const $=V>.1?Math.sin(O)*.55:Math.sin(O)*.08;if(g&&v&&(g.rotation.x=$,v.rotation.x=-$),m.forEach((at,it)=>{at.position.x=Math.sin(O-it*.7)*(.09+it*.05)}),b.forEach((at,it)=>{const pt=it%2===0?-1:1;yt?.isTransforming||a==="boss_samukai"&&e.position.y>.35?(at.rotation.x=-1.25,at.rotation.z=pt*.72):(at.rotation.z=0,at.rotation.x=-.35+$*.65*pt)}),A){A.rotation.z+=z*4;const at=e.position.y>.35?1.25+Math.sin(O*1.5)*.15:1;A.scale.setScalar(at)}if(a==="boss_pythor"){const at=yt?.stealthAlpha??1,it=at<.99;for(const bt of[l,c,h,d])bt.transparent!==it&&(bt.transparent=it,bt.needsUpdate=!0),bt.opacity=at;yt?.transformStage===3&&!q&&(q=!0,l.color.set("#f8fafc"),h.color.set("#cbd5e1"),c.color.set("#e879f9"),c.emissive.set("#d946ef"),R&&(R.visible=!0)),R&&R.visible&&(R.rotation.z+=z*3.8);const pt=yt?.transformStage===3?1.12:1;Y+=(pt-Y)*Math.min(1,z*6),i.scale.setScalar(o.scale*Y)}if(a==="boss_garmadon"){const at=yt?.transformStage===3?1.28:1;Y+=(at-Y)*Math.min(1,z*6),i.scale.setScalar(o.scale*Y),w&&(w.rotation.z+=z*(yt?.transformStage===3?6.5:3.2),w.scale.setScalar(yt?.transformStage===3?1.22:1))}i.position.y=yt?.isTransforming?.35+Math.abs(Math.sin(O*.8))*.25:V>.1?Math.abs(Math.cos(O))*.05:0;const Q=et>0?"flash":ot>0?"chill":ft>0?"burn":"normal";if(Q!==H){H=Q;const at=ic();for(const it of u)it.material=Q==="normal"?it.userData.origMat:at[Q]}}}}function Q0(a){const t=new Ft,e=new qt({color:"#fbbf24",roughness:.22,metalness:.78,emissive:"#d97706",emissiveIntensity:.25}),i=new qt({color:"#1e293b",roughness:.45,metalness:.35});if(a==="gold_titan"){const n=new F(new Dt(1.4,1.5,.9),e);n.position.y=2;const s=new F(new Lt(.28,.28,.15,16),new Fe({color:"#38bdf8"}));s.rotation.x=Math.PI*.5,s.position.set(0,2.1,.45);const o=new F(new Dt(.68,.58,.62),e);o.position.y=3.05;const r=new F(new Dt(.48,1.2,.56),i);r.position.set(-.42,.6,0);const l=new F(new Dt(.48,1.2,.56),i);l.position.set(.42,.6,0);const c=new F(new Dt(.45,1.35,.48),e);c.position.set(-1.05,1.9,.2);const h=new F(new Dt(.45,1.35,.48),e);h.position.set(1.05,1.9,.2),t.add(n,s,o,r,l,c,h)}else if(a==="element_dragon"){const n=new qt({color:"#22c55e",emissive:"#15803d",emissiveIntensity:.3,roughness:.3}),s=new F(new Dt(.85,.65,1.15),n);s.position.set(0,2.5,1.2);const o=new F(new Re(.1,.6,6),e);o.position.set(-.28,2.95,.9),o.rotation.x=-.5;const r=o.clone();r.position.x=.28;const l=new F(new Dt(.95,.72,1.9),n);l.position.set(0,2.4,-.2);const c=new Dt(2.1,.08,1),h=new F(c,e);h.position.set(-1.45,2.65,-.1),h.rotation.z=.24;const d=new F(c,e);d.position.set(1.45,2.65,-.1),d.rotation.z=-.24,t.add(s,o,r,l,h,d)}else if(a==="bounty_barrage"){const n=new qt({color:"#dc2626",emissive:"#991b1b",emissiveIntensity:.35,transparent:!0,opacity:.88}),s=new F(new Dt(1.4,.7,3),n);s.position.y=4.2;const o=new F(new Re(.65,1.1,4),e);o.rotation.x=Math.PI*.5,o.rotation.y=Math.PI*.25,o.position.set(0,4.3,1.95);const r=new Fe({color:"#fef3c7",transparent:!0,opacity:.85,side:Pe}),l=new F(new Ge(1.5,1.4),r);l.position.set(0,5.2,0),t.add(s,o,l)}else if(a==="spinjitzu_turret"){const n=new qt({color:"#2563eb",emissive:"#1d4ed8",emissiveIntensity:.25,roughness:.3}),s=new F(new Lt(.65,.8,.45,8),i);s.position.y=.22;const o=new F(new Lt(.48,.52,.62,12),n);o.position.y=.75;const r=new Lt(.08,.08,.95,8),l=new F(r,e);l.rotation.x=Math.PI*.5,l.position.set(-.22,.82,.55);const c=l.clone();c.position.x=.22,t.add(s,o,l,c)}else{const n=new Fe({color:"#fef08a"}),s=new F(new Lt(.45,.38,.85,8),n);s.position.y=1.95;const o=new F(new Re(.62,.35,8),e);o.position.y=2.52;const r=new F(new Lt(.32,.2,.22,8),i);r.position.y=1.42;const l=new F(new ai(1.15,.05,8,28),new Fe({color:"#fde047",transparent:!0,opacity:.75}));l.rotation.x=Math.PI*.5,l.position.y=.2,t.add(s,o,r,l)}return Aa(t),t}function _o(a,t,e,i,n){const s=a.getPixelRatio(),o=e.aspect,r=Math.max(1,i.clientWidth),l=Math.max(1,i.clientHeight);try{a.setPixelRatio(1),a.setSize(1920,1080,!1),e.aspect=16/9,e.updateProjectionMatrix(),a.render(t,e);const c=a.domElement.toDataURL("image/png"),h=document.createElement("a");return h.href=c,h.download=n.endsWith(".png")?n:`${n}.png`,document.body.appendChild(h),h.click(),h.remove(),!0}catch{return!1}finally{a.setPixelRatio(s),a.setSize(r,l,!1),e.aspect=o,e.updateProjectionMatrix(),a.render(t,e)}}class tg{constructor(t,e,i,n,s,o,r){_(this,"scene");_(this,"camera");_(this,"renderer");_(this,"container");_(this,"fxSystem");_(this,"cinematicDirector");_(this,"onStateChange");_(this,"active",!1);_(this,"state");_(this,"ninjaRig",null);_(this,"bossRig",null);_(this,"actorPos",{x:0,z:14});_(this,"actorFacing",0);_(this,"actorScaleHeight",1.1);_(this,"draggingMode","none");_(this,"lastPointerX",0);_(this,"lastPointerY",0);_(this,"animClock",0);_(this,"onPointerDown",t=>{!this.active||this.cinematicDirector.isActive()||t.target===this.renderer.domElement&&(this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.draggingMode=t.button===2||t.shiftKey?"pan":"orbit")});_(this,"onPointerMove",t=>{if(!this.active||this.draggingMode==="none")return;const e=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.state.keyframe="custom",this.draggingMode==="orbit"?(this.state.yaw-=e*.008,this.state.pitch=Math.max(-.15,Math.min(1.15,this.state.pitch+i*.006))):(this.state.lateralOffset=Math.max(-4,Math.min(4,this.state.lateralOffset-e*.012)),this.state.heightOffset=Math.max(.2,Math.min(4.2,this.state.heightOffset+i*.012))),this.emitState()});_(this,"onPointerUp",()=>{this.draggingMode="none"});_(this,"onWheel",t=>{!this.active||this.cinematicDirector.isActive()||(t.preventDefault(),this.state.keyframe="custom",this.state.distance=Math.max(2.6,Math.min(18,this.state.distance+t.deltaY*.006)),this.emitState())});_(this,"onContextMenu",t=>{this.active&&t.preventDefault()});this.scene=t,this.camera=e,this.renderer=i,this.container=n,this.fxSystem=s,this.cinematicDirector=o,this.onStateChange=r;const l=Ae.intro_kai;this.state={slotId:"intro_kai",zoneId:l.defaultZoneId,pose:l.startPreset.pose,frozen:!1,keyframe:"start",yaw:l.startPreset.yaw,pitch:l.startPreset.pitch,distance:l.startPreset.distance,heightOffset:l.startPreset.heightOffset,lateralOffset:l.startPreset.lateralOffset,videoSourceKind:"3d_realtime",videoFileName:null,expectedFileName:"intro_kai.mp4",statusMessage:"左键拖拽旋转视角 · 滚轮缩放 · 右键调整构图高度"};const c=this.renderer.domElement;c.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),c.addEventListener("wheel",this.onWheel,{passive:!1}),c.addEventListener("contextmenu",this.onContextMenu)}isActive(){return this.active}getState(){return{...this.state}}getActorFocus(){return{...this.actorPos}}getNinjaRig(){return this.ninjaRig}getBossRig(){return this.bossRig}enter(t="intro_kai"){this.active=!0,this.selectSlot(t)}exit(){this.active=!1,this.draggingMode="none",this.clearActors()}selectSlot(t){const e=Ae[t];this.state.slotId=t,this.state.zoneId=e.defaultZoneId,this.state.keyframe="start",this.state.frozen=!1,this.applyCameraPreset(e.startPreset),this.spawnActorForSlot(t),this.placeActorAtZone(e.defaultZoneId),this.refreshVideoStatus(),this.state.statusMessage=`已切换到【${e.label}】，推荐视频文件名：public/videos/${t}.mp4`,this.emitState()}selectZone(t){if(!vi[t])return;this.state.zoneId=t,this.placeActorAtZone(t);const e=zi.find(i=>i.id===t)?.name??t;this.state.statusMessage=`已转移拍摄场景到【${e}】`,this.emitState()}setPose(t){this.state.pose=t;const e=Ae[this.state.slotId];t==="spinjitzu"?this.fxSystem.spawnSkillFx("spinjitzu",{x:this.actorPos.x,z:this.actorPos.z,radius:3.2,duration:.9,color:e.accentColor}):(t==="victory"||t==="boss_roar")&&this.fxSystem.spawnSkillFx("shockwave",{x:this.actorPos.x,z:this.actorPos.z,radius:4.2,duration:.6,color:e.accentColor}),this.emitState()}toggleFrozen(){this.state.frozen=!this.state.frozen,this.state.statusMessage=this.state.frozen?"画面已定格，可自由绕行选角度后点击拍图":"动作已恢复播放",this.emitState()}applyKeyframe(t){const e=Ae[this.state.slotId],i=t==="start"?e.startPreset:e.endPreset;this.state.keyframe=t,this.applyCameraPreset(i),this.state.statusMessage=t==="start"?"已定位到推荐【首帧机位】":"已定位到推荐【尾帧机位】",this.emitState()}resetCamera(){const t=this.state.keyframe==="end"?"end":"start";this.applyKeyframe(t)}captureCurrentFrame(){const t=this.state.keyframe==="start"?"start":this.state.keyframe==="end"?"end":"custom",e=`${this.state.slotId}_${t}.png`,i=_o(this.renderer,this.scene,this.camera,this.container,e);this.state.statusMessage=i?`✅ 已导出 1920×1080 纯净截图：${e}`:"❌ 截图导出失败，请重试",this.emitState()}captureStartAndEndPair(){const t=Ae[this.state.slotId],e={keyframe:this.state.keyframe,yaw:this.state.yaw,pitch:this.state.pitch,distance:this.state.distance,heightOffset:this.state.heightOffset,lateralOffset:this.state.lateralOffset,pose:this.state.pose,actorFacing:this.actorFacing};this.applyCameraPreset(t.startPreset),this.updateCameraNow(),this.stepActorPose(.016);const i=_o(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_start.png`);this.applyCameraPreset(t.endPreset),this.updateCameraNow(),this.stepActorPose(.016);const n=_o(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_end.png`);this.state.keyframe=e.keyframe,this.state.yaw=e.yaw,this.state.pitch=e.pitch,this.state.distance=e.distance,this.state.heightOffset=e.heightOffset,this.state.lateralOffset=e.lateralOffset,this.state.pose=e.pose,this.actorFacing=e.actorFacing,this.updateCameraNow(),this.state.statusMessage=i&&n?`✅ 已连拍首尾两帧：${this.state.slotId}_start.png & _end.png`:"⚠️ 部分截图导出未成功，请检查浏览器下载权限",this.emitState()}buildPreviewRequest(){const t=Ae[this.state.slotId];return{kind:t.kind,slotId:t.slotId,ninjaId:t.ninjaId,bossKind:t.bossKind,focusX:this.actorPos.x,focusZ:this.actorPos.z,focusFacing:this.actorFacing,title:t.title,subtitle:t.subtitle,accentColor:t.accentColor,badge:t.badge}}refreshVideoStatus(){const t=this.cinematicDirector.resolveVideoSource(this.state.slotId);this.state.videoSourceKind=t.kind,this.state.videoFileName=t.fileName,this.state.expectedFileName=`${this.state.slotId}.mp4`,this.emitState()}update(t){this.active&&(this.state.frozen||(this.animClock+=t,this.stepActorPose(t)),this.updateCameraNow())}stepActorPose(t){const e=this.state.frozen?0:t,i=this.state.pose,n=Ae[this.state.slotId];if(this.ninjaRig){const s=i==="run"||i==="spinjitzu"?6.5:i==="dash"?9:0,o=i==="dash",r=i==="spinjitzu",l=n.ninjaId?fe[n.ninjaId].accentColor:"#fbbf24";this.ninjaRig.update(e,s,this.actorFacing,o,r,l);const c=i==="victory"?Math.abs(Math.sin(this.animClock*4.5))*.42:i==="dash"?.14:0;this.ninjaRig.group.position.set(this.actorPos.x,c,this.actorPos.z)}if(this.bossRig){const s=i==="boss_roar"||i==="run"?4.4:0;this.bossRig.update(e,s,this.actorFacing,0,0,0);const o=i==="boss_roar"?Math.abs(Math.sin(this.animClock*3.8))*.18:0;this.bossRig.group.position.set(this.actorPos.x,o,this.actorPos.z)}}updateCameraNow(){const{yaw:t,pitch:e,distance:i,heightOffset:n,lateralOffset:s}=this.state,o=Math.cos(e),r=this.actorPos.x+Math.sin(t)*o*i+Math.cos(t)*s,l=Math.max(.45,n+Math.sin(e)*i),c=this.actorPos.z+Math.cos(t)*o*i-Math.sin(t)*s;this.camera.position.set(r,l,c),this.camera.lookAt(this.actorPos.x+Math.cos(t)*s*.35,this.actorScaleHeight,this.actorPos.z-Math.sin(t)*s*.35)}applyCameraPreset(t){this.state.yaw=t.yaw,this.state.pitch=t.pitch,this.state.distance=t.distance,this.state.heightOffset=t.heightOffset,this.state.lateralOffset=t.lateralOffset,this.state.pose=t.pose,this.actorFacing=t.actorFacing}spawnActorForSlot(t){this.clearActors();const e=Ae[t];e.ninjaId?(this.ninjaRig=sh(e.ninjaId),this.scene.add(this.ninjaRig.group),this.actorScaleHeight=1.05):e.bossKind&&(this.bossRig=ah(e.bossKind),this.scene.add(this.bossRig.group),this.actorScaleHeight=1.65)}placeActorAtZone(t){const e=vi[t]??vi.dojo_plaza;this.actorPos={x:e.x,z:e.z},this.ninjaRig&&this.ninjaRig.group.position.set(e.x,0,e.z),this.bossRig&&this.bossRig.group.position.set(e.x,0,e.z)}clearActors(){this.ninjaRig&&(this.scene.remove(this.ninjaRig.group),this.ninjaRig=null),this.bossRig&&(this.scene.remove(this.bossRig.group),this.bossRig=null)}emitState(){this.onStateChange(this.getState())}dispose(){this.clearActors();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("wheel",this.onWheel),t.removeEventListener("contextmenu",this.onContextMenu)}}const eg=4.2;class ig{constructor(){_(this,"statsMap",new Map);_(this,"cooldowns",new Map);_(this,"enemyAuras",new Map);_(this,"elapsedSec",0);_(this,"isResolvingReaction",!1);_(this,"ninjaId","kai");this.reset()}reset(t="kai"){this.ninjaId=t,this.elapsedSec=0,this.isResolvingReaction=!1,this.statsMap.clear(),this.cooldowns.clear(),this.enemyAuras.clear();for(const e of mn)this.statsMap.set(e.id,{id:e.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}),this.cooldowns.set(e.id,0)}setNinjaId(t){this.ninjaId=t}update(t,e){this.elapsedSec+=t;for(const[i,n]of this.cooldowns.entries())n>0&&this.cooldowns.set(i,Math.max(0,n-t));for(const[i,n]of this.enemyAuras.entries()){if(e&&!e.has(i)){this.enemyAuras.delete(i);continue}for(const[s,o]of n.entries())o<=this.elapsedSec&&n.delete(s);n.size===0&&this.enemyAuras.delete(i)}}syncActiveSynergies(t){const e=new Set,i=new Set;for(const n of t)e.add(n.id),i.add(re[n.id].element);for(const n of mn){const s=this.statsMap.get(n.id);if(!s)continue;const o=i.has(n.elements[0])&&i.has(n.elements[1]),r=e.has(n.skillsHint[0])&&e.has(n.skillsHint[1]);s.active=o||r}return this.getStats()}previewNewSynergies(t,e){if(t.some(l=>l.id===e))return[];const i=new Set(t.map(l=>re[l.id].element)),n=new Set(t.map(l=>l.id)),s=new Set(i);s.add(re[e].element);const o=new Set(n);o.add(e);const r=[];for(const l of mn){if(i.has(l.elements[0])&&i.has(l.elements[1])||n.has(l.skillsHint[0])&&n.has(l.skillsHint[1]))continue;(s.has(l.elements[0])&&s.has(l.elements[1])||o.has(l.skillsHint[0])&&o.has(l.skillsHint[1]))&&r.push(l.id)}return r}getStats(){return mn.map(t=>{const e=this.statsMap.get(t.id);return e?{...e}:{id:t.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}})}isSynergyActive(t){return this.statsMap.get(t)?.active??!1}tryTriggerElementReaction(t,e,i,n,s,o){if(this.isResolvingReaction)return;const r=this.getOrCreateAuraMap(t.id);t.burnTimer>0&&!r.has("fire")&&r.set("fire",this.elapsedSec+Math.min(t.burnTimer,2.5)),t.shockTimer>0&&!r.has("lightning")&&r.set("lightning",this.elapsedSec+Math.min(t.shockTimer,2.5)),t.chillTimer>0&&!r.has("ice")&&r.set("ice",this.elapsedSec+Math.min(t.chillTimer,2.5));for(const l of mn){const c=this.statsMap.get(l.id);if(!c||!c.active||(this.cooldowns.get(l.id)??0)>0)continue;const[d,u]=l.elements;let f=null;if(e===d?f=u:e===u&&(f=d),!(!f||(r.get(f)??0)<=this.elapsedSec)){r.delete(f),this.executeSynergy(l.id,t,t.x,t.z,i,n,s,o);break}}r.set(e,this.elapsedSec+eg)}triggerDirectSynergy(t,e,i,n,s,o,r){if(this.isResolvingReaction)return!1;const l=this.statsMap.get(t);return!l||!l.active||(this.cooldowns.get(t)??0)>0?!1:(this.executeSynergy(t,null,e,i,n,s,o,r),!0)}getOrCreateAuraMap(t){let e=this.enemyAuras.get(t);return e||(e=new Map,this.enemyAuras.set(t,e)),e}executeSynergy(t,e,i,n,s,o,r,l){const c=ts[t],h=this.statsMap.get(t);if(h){this.isResolvingReaction=!0,this.cooldowns.set(t,c.cooldown);try{const u=1+.25*(s.mods.elem_overload??0),f=this.ninjaId==="kai"?1.15:1,g=c.baseDamage*s.damageMultiplier*u*f,v=c.radius*c.radius;let m=0;const p=(x,M,E)=>{if(x.hp<=0)return;const C=x.hp;r(x,M,E,!0);const A=Math.max(0,Math.min(C,M));m+=A};switch(t){case"overload_blast":{for(const x of o){if(x.hp<=0)continue;const M=x.x-i,E=x.z-n,C=M*M+E*E;if(C<=v&&(p(x,g,"fire"),!x.isBoss&&C>.001)){const A=Math.sqrt(C),R=1.6;x.x+=M/A*R,x.z+=E/A*R}}l.onScreenShake(.28);break}case"superconduct_storm":{for(const x of o){if(x.hp<=0)continue;const M=x.x-i,E=x.z-n;M*M+E*E<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,4),x.chillTimer=Math.max(x.chillTimer,3.2))}l.onScreenShake(.2);break}case"quake_pull":{for(const x of o){if(x.hp<=0)continue;const M=i-x.x,E=n-x.z,C=M*M+E*E;if(C<=v){if(!x.isBoss&&C>.25){const A=Math.sqrt(C),R=Math.min(A*.55,2.6);x.x+=M/A*R,x.z+=E/A*R}p(x,g,"earth")}}l.onScreenShake(.32);break}case"melt_steam":{e&&e.hp>0&&p(e,g*1.8,"fire");for(const x of o){if(x.hp<=0||x===e)continue;const M=x.x-i,E=x.z-n;M*M+E*E<=v&&p(x,g*.9,"fire")}l.onScreenShake(.22);break}case"golden_barrage":{const x=[];for(const E of o){if(E.hp<=0)continue;const C=E.x-i,A=E.z-n,R=C*C+A*A;R<=v&&x.push({enemy:E,d2:R})}x.sort((E,C)=>E.d2-C.d2);const M=Math.min(5,x.length);for(let E=0;E<M;E++){const C=x[E].enemy;p(C,g*1.15,"gold"),l.onSpawnFx("gold_kunai",{x:s.x,z:s.z,targetX:C.x,targetZ:C.z,color:c.color,isGolden:1})}l.onScreenShake(.18);break}case"tide_counter":{for(const x of o){if(x.hp<=0)continue;const M=x.x-i,E=x.z-n,C=M*M+E*E;if(C<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,3),!x.isBoss&&C>.001)){const A=Math.sqrt(C),R=2.1;x.x+=M/A*R,x.z+=E/A*R}}l.onScreenShake(.25);break}}const y=Math.max(Math.round(m),Math.round(g));h.triggerCount+=1,h.totalDamage+=y,h.lastTriggeredAt=this.elapsedSec,l.onSynergyTriggered(t,y,i,n),l.onSpawnFx("synergy_burst",{x:i,z:n,radius:c.radius,color:c.color,synergyId:t}),l.onPlaySfx("synergy")}finally{this.isResolvingReaction=!1}}}}const ng=.16,nc=2.2,sg=.22;class ag{constructor(){_(this,"skills",[]);_(this,"projectiles",[]);_(this,"delayedWaves",[]);_(this,"orbHitCooldowns",new Map);_(this,"synergySystem",new ig);_(this,"ninjaId","kai");_(this,"nextProjId",1);_(this,"spinjitzuTickTimer",0);_(this,"dashTimer",0);_(this,"dashDirX",0);_(this,"dashDirZ",1);_(this,"orbitAngle",0);_(this,"fxPulseTimer",0);_(this,"shieldRegenCarry",0)}reset(t,e,i,n,s,o){this.ninjaId=t;const r=fe[t];this.skills=[{id:r.initialSkill,level:1,maxLevel:na,cooldownTimer:.2,maxCooldown:re[r.initialSkill].baseCooldown,isGolden:!1}],this.projectiles=[],this.delayedWaves=[],this.orbHitCooldowns.clear(),this.synergySystem.reset(t),this.synergySystem.syncActiveSynergies(this.skills),this.nextProjId=1,this.spinjitzuTickTimer=0,this.dashTimer=0,this.orbitAngle=0,this.fxPulseTimer=0,this.shieldRegenCarry=0;const l=r.baseHp+i,c=t==="zane"?35:0,h=t==="jay"?nc*.85:nc,d={twin_echo:0,magnet_amp:0,wind_step:0,crit_art:0,elem_overload:0,shield_regen:0,spin_extend:0,reroll_blessing:0};return{x:0,z:0,vx:0,vz:0,facing:0,hp:l,maxHp:l,shield:c,maxShield:c,level:1,xp:0,xpToNext:24,revivesLeft:o,dashCooldown:0,dashMaxCooldown:h,isDashing:!1,spinjitzuCharge:50,spinjitzuActiveTimer:0,spinjitzuMaxTimer:4,invulnTimer:0,speedMultiplier:s,damageMultiplier:r.baseDamage*e,critChance:.05+(t==="kai"?.08:0),magnetRadius:3.6+n,rerollsLeft:1,frenzyTimer:0,frenzyMaxTimer:8,secondWindCount:0,secondWindCooldown:0,mods:d}}getSkills(){return this.skills.map(t=>({...t}))}getSynergies(){return this.synergySystem.getStats()}getSynergySystem(){return this.synergySystem}getProjectiles(){return this.projectiles}addCharge(t,e){const n=1+.2*(t.mods.spin_extend??0);t.spinjitzuCharge=Math.min(100,t.spinjitzuCharge+e*n)}triggerDash(t,e,i,n,s){if(t.dashCooldown>0||t.isDashing)return!1;let o=e,r=i;const l=Math.hypot(o,r);l<.01?(o=Math.sin(t.facing),r=Math.cos(t.facing)):(o/=l,r/=l),this.dashDirX=o,this.dashDirZ=r,this.dashTimer=sg,t.isDashing=!0,t.dashCooldown=t.dashMaxCooldown,t.invulnTimer=Math.max(t.invulnTimer,.36);const c=fe[n].baseSpeed*t.speedMultiplier*2.85;return t.vx=o*c,t.vz=r*c,t.facing=Math.atan2(o,r),s.onPlaySfx("dash"),s.onSpawnFx("dash",{x:t.x,z:t.z,dirX:o,dirZ:r,color:fe[n].accentColor}),!0}triggerSpinjitzu(t,e,i){if(t.spinjitzuCharge<100||t.spinjitzuActiveTimer>0)return!1;const n=fe[e];return t.spinjitzuCharge=0,t.spinjitzuActiveTimer=t.spinjitzuMaxTimer,t.invulnTimer=Math.max(t.invulnTimer,.6),this.spinjitzuTickTimer=.01,i.onPlaySfx("spinjitzu"),i.onScreenShake(.24),i.onBanner(`${n.spinjitzuName}！`,n.accentColor),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.8,color:n.color,accentColor:n.accentColor}),!0}update(t,e,i,n,s){const o=new Set;for(const v of i)v.hp>0&&o.add(v.id);if(this.synergySystem.update(t,o),e.invulnTimer>0&&(e.invulnTimer=Math.max(0,e.invulnTimer-t)),e.frenzyTimer>0&&(e.frenzyTimer=Math.max(0,e.frenzyTimer-t)),e.secondWindCooldown>0&&(e.secondWindCooldown=Math.max(0,e.secondWindCooldown-t)),e.dashCooldown>0&&(e.dashCooldown=Math.max(0,e.dashCooldown-t)),this.dashTimer>0)if(this.dashTimer-=t,this.dashTimer<=0)this.dashTimer=0,e.isDashing=!1;else{const v=fe[this.ninjaId].baseSpeed*e.speedMultiplier*2.85;e.vx=this.dashDirX*v,e.vz=this.dashDirZ*v}const r=e.mods.shield_regen??0;if(r>0&&e.shield<e.maxShield&&(this.shieldRegenCarry+=2.5*r*t,this.shieldRegenCarry>=1)){const v=Math.floor(this.shieldRegenCarry);this.shieldRegenCarry-=v,e.shield=Math.min(e.maxShield,e.shield+v)}const l=this.ninjaId==="lloyd"?3.2:1.6;e.spinjitzuActiveTimer<=0&&this.addCharge(e,l*t),e.spinjitzuActiveTimer>0&&(e.spinjitzuActiveTimer=Math.max(0,e.spinjitzuActiveTimer-t),this.spinjitzuTickTimer-=t,this.spinjitzuTickTimer<=0&&(this.spinjitzuTickTimer=ng,this.performSpinjitzuPulse(e,i,n,s)));for(let v=this.delayedWaves.length-1;v>=0;v--){const m=this.delayedWaves[v];m.delay-=t,m.delay<=0&&(this.delayedWaves.splice(v,1),this.executeEarthShockwave(m.x,m.z,m.radius,m.damage,m.isGolden,!0,e,i,n,s))}const c=e.spinjitzuActiveTimer>0?2:1,h=e.frenzyTimer>0?2:1,d=c*h,u=e.mods.twin_echo??0,f=Math.max(.45,1-.12*u);for(const v of this.skills){const m=re[v.id],p=1-(v.level-1)*.05;v.maxCooldown=Math.max(.28,m.baseCooldown*p*f),v.cooldownTimer-=t*d,v.cooldownTimer<=0&&(v.cooldownTimer=v.maxCooldown,this.castSkill(v,e,i,n,s))}const g=this.skills.find(v=>v.id==="green_orb");g&&this.updateGreenOrbs(t,g,e,i,n,s),this.updateProjectiles(t,e,i,n,s)}rollUpgradeCards(t){const e=[];for(const s of this.skills){if(s.level>=s.maxLevel)continue;const o=re[s.id],r=s.level+1,l=r===na;e.push({kind:"upgrade_skill",skillId:s.id,title:l?o.lv5Name:`${o.name} Lv.${r}`,subtitle:l?"黄金终阶觉醒":`武器强化 · ${o.tag}`,description:l?o.lv5Description:`伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${s.level} → Lv.${r}）。`,currentLevel:s.level,nextLevel:r,isGoldenNext:l,badgeColor:l?"#facc15":o.color})}if(this.skills.length<ba)for(const s of ih){if(this.skills.some(r=>r.id===s.id))continue;const o=this.synergySystem.previewNewSynergies(this.skills,s.id);e.push({kind:"new_skill",skillId:s.id,title:s.name,subtitle:`新忍术接入 · ${s.tag}`,description:s.description,currentLevel:0,nextLevel:1,unlocksSynergies:o.length>0?o:void 0,badgeColor:s.color})}for(const s of D0){const o=t.mods[s.id]??0;o>=s.maxStacks||e.push({kind:"mod",modId:s.id,title:s.name,subtitle:`秘卷改装 (${o}/${s.maxStacks})`,description:s.description,currentLevel:o,nextLevel:o+1,badgeColor:s.color})}this.shuffleInPlace(e),e.sort((s,o)=>{const r=(s.isGoldenNext?3:0)+(s.unlocksSynergies&&s.unlocksSynergies.length>0?2:0)+(s.kind==="new_skill"?1:0);return((o.isGoldenNext?3:0)+(o.unlocksSynergies&&o.unlocksSynergies.length>0?2:0)+(o.kind==="new_skill"?1:0)-r)*.4+(Math.random()-.5)});const i=[],n=new Set;for(const s of e){const o=s.skillId?`skill:${s.skillId}`:`mod:${s.modId??s.title}`;if(!n.has(o)&&(n.add(o),i.push(s),i.length>=3))break}for(;i.length<3;){const s=i.length;s===0?i.push({kind:"mod",modId:"reroll_blessing",title:"大师能量共鸣",subtitle:"终极强化祝福",description:"回复 35% 最大生命，并额外获得 +2 次重随次数。",badgeColor:"#eab308"}):s===1?i.push({kind:"mod",modId:"elem_overload",title:"元素极限增幅",subtitle:"终极强化祝福",description:"全元素伤害提升 +12%，元素连携爆伤 +25%。",badgeColor:"#f97316"}):i.push({kind:"mod",modId:"crit_art",title:"黄金忍道奥义",subtitle:"终极强化祝福",description:"暴击率提升 +10%，暴击伤害额外提升 +20%。",badgeColor:"#facc15"})}return i}applyUpgradeCard(t,e,i){const n=new Set(this.synergySystem.getStats().filter(o=>o.active).map(o=>o.id));if(e.kind==="new_skill"&&e.skillId){if(this.skills.length<ba&&!this.skills.some(o=>o.id===e.skillId)){const o=re[e.skillId];this.skills.push({id:e.skillId,level:1,maxLevel:na,cooldownTimer:.15,maxCooldown:o.baseCooldown,isGolden:!1})}}else if(e.kind==="upgrade_skill"&&e.skillId){const o=this.skills.find(r=>r.id===e.skillId);if(o&&o.level<o.maxLevel&&(o.level+=1,o.isGolden=o.level>=na,o.isGolden)){const r=re[o.id];i.onBanner(`★ ${r.lv5Name} 已觉醒！`,"#facc15"),i.onScreenShake(.22)}}else if(e.kind==="mod"&&e.modId){const o=Dr[e.modId],r=t.mods[e.modId]??0;switch(t.mods[e.modId]=Math.min(o.maxStacks+3,r+1),e.modId){case"magnet_amp":t.magnetRadius*=1.4;break;case"wind_step":t.speedMultiplier*=1.1,t.dashMaxCooldown*=.8;break;case"crit_art":t.critChance=Math.min(.95,t.critChance+.1);break;case"shield_regen":t.maxShield+=25,t.shield=Math.min(t.maxShield,t.shield+25);break;case"spin_extend":t.spinjitzuMaxTimer+=1.2;break;case"reroll_blessing":t.rerollsLeft+=2,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.35));break}}const s=this.synergySystem.syncActiveSynergies(this.skills);for(const o of s)if(o.active&&!n.has(o.id)){const r=ts[o.id];i.onBanner(`元素连携点亮：${r.name}！`,r.color)}i.onPlaySfx("upgrade_pick")}performSpinjitzuPulse(t,e,i,n){const s=fe[this.ninjaId],o=s.element,r=3.6*(this.ninjaId==="cole"?1.15:1),l=(24+t.level*2.5)*this.getElementalMult(t,o);let c=!1,h=null;for(const d of e){if(d.hp<=0)continue;const u=d.x-t.x,f=d.z-t.z,g=u*u+f*f,v=r+d.radius;if(g<=v*v&&(c=!0,h||(h=d),this.applySkillDamage(d,l,o,t,e,i,n),!d.isBoss&&g>.001)){const m=Math.sqrt(g),p=this.ninjaId==="cole"?1.35:.75;d.x+=u/m*p,d.z+=f/m*p}}c&&h&&(this.ninjaId==="jay"?i.onSpawnFx("thunder_bolt",{x:t.x,z:t.z,targetX:h.x,targetZ:h.z,color:s.accentColor}):this.ninjaId==="zane"&&(h.chillTimer=Math.max(h.chillTimer,2.5))),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:r,color:s.color,accentColor:s.accentColor})}castSkill(t,e,i,n,s){const o=re[t.id],r=o.element,l=1+(t.level-1)*.24+(t.isGolden?.45:0),c=o.baseDamage*l*this.getElementalMult(e,r);switch(t.id){case"flame_slash":{this.castFlameSlash(t,e,i,c,n,s);break}case"thunder_shuriken":{this.castThunderShuriken(t,e,i,c,n);break}case"frost_shuriken":{this.castFrostShuriken(t,e,i,c,n);break}case"earth_hammer":{this.castEarthHammer(t,e,i,c,n,s);break}case"green_orb":{this.castGreenOrbPulse(t,e,i,c,n);break}case"cyclone_chain":{this.castCycloneChain(t,e,i,c,n,s);break}case"water_shield":{this.castWaterShield(t,e,i,c,n,s);break}case"gold_kunai":{this.castGoldKunai(t,e,i,c,n);break}}}castFlameSlash(t,e,i,n,s,o){const r=re.flame_slash,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.1)*(t.isGolden?1.25:1)*l,h=this.findNearestEnemy(e.x,e.z,i,c+3),d=h?Math.atan2(h.x-e.x,h.z-e.z):e.facing,u=Math.sin(d),f=Math.cos(d),g=t.isGolden,v=Math.cos(135*Math.PI/180/2);for(const m of i){if(m.hp<=0)continue;const p=m.x-e.x,y=m.z-e.z,x=Math.hypot(p,y);x>c+m.radius||!g&&x>.05&&p/x*u+y/x*f<v||(this.applySkillDamage(m,n,"fire",e,i,s,o),m.burnTimer=Math.max(m.burnTimer,t.isGolden?4:3),m.burnDps=Math.max(m.burnDps,n*(t.isGolden?.45:.25)))}s.onSpawnFx("flame_slash",{x:e.x,z:e.z,angle:d,dirX:u,dirZ:f,radius:c,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castThunderShuriken(t,e,i,n,s){const o=re.thunder_shuriken,r=this.findNearestEnemies(e.x,e.z,i,o.range,5),l=t.isGolden?5:2+Math.floor(t.level/2),c=t.isGolden?4:1+Math.floor(t.level/2);for(let h=0;h<l;h++){const d=r[h%Math.max(1,r.length)];let u=e.facing+(h-(l-1)/2)*.18;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),r.length===1&&l>1&&(u+=(h-(l-1)/2)*.16));const f=22;this.projectiles.push({id:this.nextProjId++,kind:"thunder",element:"lightning",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.65,life:.75,pierceLeft:t.isGolden?2:0,chainLeft:c,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#fde047":o.color})}s.onSpawnFx("thunder_shuriken",{x:e.x,z:e.z,count:l,color:t.isGolden?"#fde047":o.color,isGolden:t.isGolden?1:0})}castFrostShuriken(t,e,i,n,s){const o=re.frost_shuriken,r=this.findNearestEnemy(e.x,e.z,i,o.range),l=r?Math.atan2(r.x-e.x,r.z-e.z):e.facing,c=t.isGolden?7:3+Math.floor((t.level-1)/1),h=t.isGolden?.2:.18;for(let d=0;d<c;d++){const u=l+(d-(c-1)/2)*h,f=18.5;this.projectiles.push({id:this.nextProjId++,kind:"frost",element:"ice",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.6,life:.78,pierceLeft:t.isGolden?2:1,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#7dd3fc":o.color})}s.onSpawnFx("frost_shuriken",{x:e.x,z:e.z,angle:l,count:c,color:t.isGolden?"#7dd3fc":o.color,isGolden:t.isGolden?1:0})}castEarthHammer(t,e,i,n,s,o){const r=re.earth_hammer,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.45:1)*l;this.executeEarthShockwave(e.x,e.z,c,n,t.isGolden,!1,e,i,s,o),t.isGolden&&this.delayedWaves.push({delay:.28,x:e.x,z:e.z,radius:c*1.12,damage:n*.85,isGolden:!0})}executeEarthShockwave(t,e,i,n,s,o,r,l,c,h){const d=this.ninjaId==="cole"?2.6:1.9;for(const u of l){if(u.hp<=0)continue;const f=u.x-t,g=u.z-e,v=f*f+g*g,m=i+u.radius;if(v<=m*m&&(this.applySkillDamage(u,n,"earth",r,l,c,h),!u.isBoss)){if(v>.001){const p=Math.sqrt(v);u.x+=f/p*d,u.z+=g/p*d}(s||o)&&(u.stateTimer=Math.max(u.stateTimer,.9))}}c.onScreenShake(s?.25:.16),c.onSpawnFx("earth_quake",{x:t,z:e,radius:i,color:s?"#facc15":re.earth_hammer.color,isGolden:s?1:0})}castGreenOrbPulse(t,e,i,n,s){const o=t.isGolden?5:2+Math.floor(t.level/2),r=t.isGolden?3.5:2.9,l=t.isGolden?o:Math.min(2,o),c=this.findNearestEnemies(e.x,e.z,i,13.5,l);for(let h=0;h<l;h++){const d=c[h%Math.max(1,c.length)];if(!d)break;const u=this.orbitAngle+h*Math.PI*2/o,f=e.x+Math.cos(u)*r,g=e.z+Math.sin(u)*r,v=Math.atan2(d.x-f,d.z-g),m=16.5;this.projectiles.push({id:this.nextProjId++,kind:"energy_bolt",element:"energy",x:f,z:g,vx:Math.sin(v)*m,vz:Math.cos(v)*m,speed:m,damage:n*.75,radius:.55,life:1,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,targetEnemyId:d.id,color:t.isGolden?"#facc15":re.green_orb.color})}}updateGreenOrbs(t,e,i,n,s,o){const r=e.isGolden?5:2+Math.floor(e.level/2),l=e.isGolden?3.5:2.9,c=e.isGolden?4.6:3.4;this.orbitAngle=(this.orbitAngle+c*t)%(Math.PI*2);for(const[f,g]of this.orbHitCooldowns.entries()){const v=g-t;v<=0?this.orbHitCooldowns.delete(f):this.orbHitCooldowns.set(f,v)}const h=1+(e.level-1)*.24+(e.isGolden?.45:0),d=re.green_orb.baseDamage*.72*h*this.getElementalMult(i,"energy");this.fxPulseTimer-=t;const u=this.fxPulseTimer<=0;u&&(this.fxPulseTimer=.08);for(let f=0;f<r;f++){const g=this.orbitAngle+f*Math.PI*2/r,v=i.x+Math.cos(g)*l,m=i.z+Math.sin(g)*l;u&&s.onSpawnFx("green_orb",{x:v,z:m,radius:e.isGolden?.55:.42,color:e.isGolden?"#facc15":re.green_orb.color,isGolden:e.isGolden?1:0});const p=e.isGolden?1.1:.9;for(const y of n){if(y.hp<=0||(this.orbHitCooldowns.get(y.id)??0)>0)continue;const x=y.x-v,M=y.z-m,E=p+y.radius;x*x+M*M<=E*E&&(this.orbHitCooldowns.set(y.id,.35),this.applySkillDamage(y,d,"energy",i,n,s,o))}}}castCycloneChain(t,e,i,n,s,o){const r=re.cyclone_chain,l=r.range*(1+(t.level-1)*.09)*(t.isGolden?1.38:1),c=t.isGolden?2.4:1.25;for(const h of i){if(h.hp<=0)continue;const d=e.x-h.x,u=e.z-h.z,f=Math.hypot(d,u);if(!(f>l+h.radius)){if(!h.isBoss&&f>1.6){const g=Math.min(c,f-1.3);h.x+=d/f*g,h.z+=u/f*g}this.applySkillDamage(h,n,"wind",e,i,s,o),t.isGolden&&h.hp>0&&this.applySkillDamage(h,n*.55,"wind",e,i,s,o)}}s.onSpawnFx("cyclone_chain",{x:e.x,z:e.z,radius:l,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castWaterShield(t,e,i,n,s,o){const r=re.water_shield,l=e.mods.shield_regen??0,c=(t.isGolden?120:40+t.level*14)+l*25;e.maxShield=Math.max(e.maxShield,c);const h=t.isGolden?60:16+t.level*6;e.shield=Math.min(e.maxShield,e.shield+h);const d=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.4:1),u=t.isGolden?3.2:2.1;for(const f of i){if(f.hp<=0)continue;const g=f.x-e.x,v=f.z-e.z,m=g*g+v*v,p=d+f.radius;if(m<=p*p&&(this.applySkillDamage(f,n,"water",e,i,s,o),!f.isBoss&&m>.001)){const y=Math.sqrt(m);f.x+=g/y*u,f.z+=v/y*u}}this.synergySystem.isSynergyActive("tide_counter")&&this.synergySystem.triggerDirectSynergy("tide_counter",e.x,e.z,e,i,(f,g,v,m)=>o(f,g,v,!1,m),s),s.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:d,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castGoldKunai(t,e,i,n,s){const o=re.gold_kunai,r=t.isGolden?5:2+Math.floor(t.level/2),l=this.findHighThreatEnemies(e.x,e.z,i,o.range,r),c=t.isGolden?.25:.15;for(let h=0;h<r;h++){const d=l[h%Math.max(1,l.length)];let u=e.facing+(h-(r-1)/2)*.14;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),l.length===1&&r>1&&(u+=(h-(r-1)/2)*.1));const f=25;this.projectiles.push({id:this.nextProjId++,kind:"gold",element:"gold",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.55,life:.72,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:c,critMult:2,hitEnemyIds:new Set,color:o.color})}s.onSpawnFx("gold_kunai",{x:e.x,z:e.z,count:r,color:o.color,isGolden:t.isGolden?1:0})}updateProjectiles(t,e,i,n,s){for(let o=this.projectiles.length-1;o>=0;o--){const r=this.projectiles[o];if(r.life-=t,r.life<=0){this.projectiles.splice(o,1);continue}if(r.kind==="energy_bolt"&&r.targetEnemyId!==void 0){const d=i.find(u=>u.id===r.targetEnemyId&&u.hp>0);if(d){const u=d.x-r.x,f=d.z-r.z,g=Math.hypot(u,f);g>.1&&(r.vx=u/g*r.speed,r.vz=f/g*r.speed)}}const l=r.x,c=r.z;r.x+=r.vx*t,r.z+=r.vz*t;let h=!1;for(const d of i){if(d.hp<=0||r.hitEnemyIds.has(d.id))continue;const u=d.x-r.x,f=d.z-r.z,g=r.radius+d.radius;if(u*u+f*f<=g*g){if(r.hitEnemyIds.add(d.id),this.applySkillDamage(d,r.damage,r.element,e,i,n,s,r.extraCrit,r.critMult),r.kind==="frost"&&r.isGolden?(this.splashDamage(d.x,d.z,2.6,r.damage*.5,"ice",d,e,i,n,s),n.onSpawnFx("frost_ring",{x:d.x,z:d.z,radius:2.6,color:r.color})):r.kind==="thunder"&&r.isGolden&&(this.splashDamage(d.x,d.z,2.4,r.damage*.55,"lightning",d,e,i,n,s),n.onSpawnFx("thunder_bolt",{x:l,z:c,targetX:d.x,targetZ:d.z,color:r.color})),r.chainLeft>0){const v=this.findNearestEnemyExcluding(d.x,d.z,i,9,r.hitEnemyIds);if(v){r.chainLeft-=1;const m=Math.atan2(v.x-d.x,v.z-d.z);r.vx=Math.sin(m)*r.speed,r.vz=Math.cos(m)*r.speed,r.x=d.x,r.z=d.z,r.life=Math.max(r.life,.45),n.onSpawnFx("thunder_bolt",{x:d.x,z:d.z,targetX:v.x,targetZ:v.z,color:r.color});continue}}if(r.pierceLeft>0)r.pierceLeft-=1;else{h=!0;break}}}h&&this.projectiles.splice(o,1)}}splashDamage(t,e,i,n,s,o,r,l,c,h){const d=i*i;for(const u of l){if(u.hp<=0||u===o)continue;const f=u.x-t,g=u.z-e;f*f+g*g<=d&&this.applySkillDamage(u,n,s,r,l,c,h)}}applySkillDamage(t,e,i,n,s,o,r,l=0,c=1.65){const h=Math.min(.95,n.critChance+l),d=Math.random()<h,u=n.mods.crit_art??0,f=this.ninjaId==="kai"&&i==="fire"?.15:0,g=d?c+.2*u+f:1,v=e*g;r(t,v,i,d,!1),this.synergySystem.tryTriggerElementReaction(t,i,n,s,(m,p,y,x)=>r(m,p,y,!1,x),o)}getElementalMult(t,e){const n=1+.12*(t.mods.elem_overload??0),s=this.ninjaId==="kai"&&e==="fire"?1.15:1;return t.damageMultiplier*n*s}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,h=l*l+c*c;h<=o&&(o=h,s=r)}return s}findNearestEnemyExcluding(t,e,i,n,s){let o=null,r=n*n;for(const l of i){if(l.hp<=0||s.has(l.id))continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=r&&(r=d,o=l)}return o}findNearestEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=o&&r.push({e:l,d2:d})}return r.sort((l,c)=>l.d2-c.d2),r.slice(0,s).map(l=>l.e)}findHighThreatEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;if(d<=o){const u=(l.isBoss?1e5:l.isElite?1e4:0)+l.hp-Math.sqrt(d)*8;r.push({e:l,score:u})}}return r.sort((l,c)=>c.score-l.score),r.slice(0,s).map(l=>l.e)}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const sc=["fire","lightning","ice","energy"];class og{constructor(){_(this,"state",null);_(this,"tickTimer",0);_(this,"orbitAngle",0);_(this,"stepIndex",0);_(this,"healCarry",0);_(this,"chargeCarry",0)}reset(){this.state=null,this.tickTimer=0,this.orbitAngle=0,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0}getState(){return this.state?{...this.state}:null}rollSupportCards(){const t=[...nh];if(this.shuffleInPlace(t),!this.state)return t.slice(0,3).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color}));const e=t.filter(o=>o.id!==this.state?.id),n=(e.length>=2?e:t).slice(0,2).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color})),s=Pi[this.state.id];return n.push({kind:"supply",title:"维持当前援护 · 战地补给",subtitle:`保留「${s.name}」`,description:"维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！",color:"#22c55e"}),n}applySupportCard(t,e,i){if(t.kind==="supply"){e.hp=e.maxHp,e.maxShield=Math.max(e.maxShield,e.shield+60),e.shield=Math.min(e.maxShield,e.shield+60),i.onBanner("战地补给送达：生命全满 + 60 护盾！","#22c55e"),i.onPlaySfx("upgrade_pick"),i.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:4.5,color:"#22c55e"});return}if(!t.supportId)return;const n=Pi[t.supportId];this.state={id:n.id,cooldownTimer:.35,activeTimer:0,x:e.x+2.2,z:e.z+2.2},this.tickTimer=0,this.stepIndex=0,i.onBanner(`第5格援护就绪：${n.name}！`,n.color),i.onPlaySfx("upgrade_pick")}update(t,e,i,n,s){if(!this.state)return;const o=Pi[this.state.id];if(this.state.activeTimer>0){this.state.activeTimer=Math.max(0,this.state.activeTimer-t),this.updateActiveSupport(t,e,i,n,s),this.state.activeTimer<=0&&(this.state.cooldownTimer=o.cooldown);return}this.state.cooldownTimer-=t,this.state.cooldownTimer<=0&&(this.state.activeTimer=o.duration,this.state.cooldownTimer=0,this.tickTimer=.05,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0,this.state.id==="spinjitzu_turret"?(this.state.x=e.x+Math.sin(e.facing)*2,this.state.z=e.z+Math.cos(e.facing)*2):(this.state.x=e.x+2,this.state.z=e.z+2),n.onSpawnFx(`support_${this.state.id}`,{x:this.state.x,z:this.state.z,color:o.color,duration:o.duration}))}updateActiveSupport(t,e,i,n,s){if(!this.state)return;const o=Pi[this.state.id],r=e.damageMultiplier*(1+(e.level-1)*.08);switch(this.state.id){case"gold_titan":{const l=this.findNearestEnemy(this.state.x,this.state.z,i,22),c=l?l.x:e.x+2.5,h=l?l.z:e.z+2.5,d=c-this.state.x,u=h-this.state.z,f=Math.hypot(d,u);if(f>1.2&&(this.state.x+=d/f*Math.min(f,6.2*t),this.state.z+=u/f*Math.min(f,6.2*t)),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.05;const g=5.8,v=72*r;for(const m of i){if(m.hp<=0)continue;const p=m.x-this.state.x,y=m.z-this.state.z,x=Math.hypot(p,y);x<=g+m.radius?(s(m,v,"earth"),!m.isBoss&&x>.05&&(m.x+=p/x*1.9,m.z+=y/x*1.9)):!m.isBoss&&x<=11&&x>1&&(m.x-=p/x*1.2,m.z-=y/x*1.2)}n.onScreenShake(.24),n.onSpawnFx("earth_quake",{x:this.state.x,z:this.state.z,radius:g,color:o.color,isGolden:1})}break}case"element_dragon":{this.orbitAngle=(this.orbitAngle+2.35*t)%(Math.PI*2);const l=6;if(this.state.x=e.x+Math.cos(this.orbitAngle)*l,this.state.z=e.z+Math.sin(this.orbitAngle)*l,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.36;const c=sc[this.stepIndex%sc.length];this.stepIndex+=1;const h=this.findNearestEnemy(this.state.x,this.state.z,i,10.5)??this.findNearestEnemy(e.x,e.z,i,12),d=h?h.x:this.state.x,u=h?h.z:this.state.z,f=3.8,g=40*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,c),c==="fire"?(v.burnTimer=Math.max(v.burnTimer,3),v.burnDps=Math.max(v.burnDps,g*.25)):c==="lightning"?v.shockTimer=Math.max(v.shockTimer,3):c==="ice"&&(v.chillTimer=Math.max(v.chillTimer,3)))}n.onSpawnFx("support_dragon",{x:this.state.x,z:this.state.z,targetX:d,targetZ:u,radius:f,element:c,color:o.color})}break}case"bounty_barrage":{if(this.state.x=e.x,this.state.z=e.z,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.65;const l=2;for(let c=0;c<l;c++){const h=this.pickRandomEnemyInRange(e.x,e.z,i,14.5),d=h?h.x+(Math.random()-.5)*2:e.x+(Math.random()-.5)*12,u=h?h.z+(Math.random()-.5)*2:e.z+(Math.random()-.5)*12,f=4.6,g=68*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,"fire"),v.burnTimer=Math.max(v.burnTimer,3.5),v.burnDps=Math.max(v.burnDps,g*.25))}n.onSpawnFx("synergy_burst",{x:d,z:u,radius:f,color:o.color})}n.onScreenShake(.2)}break}case"spinjitzu_turret":{if(this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.16,this.stepIndex+=1;const l=this.findNearestEnemy(this.state.x,this.state.z,i,16.5);if(l){const c=28*r;s(l,c,"lightning"),n.onSpawnFx("thunder_bolt",{x:this.state.x,z:this.state.z,targetX:l.x,targetZ:l.z,color:o.color})}}break}case"wu_lantern":{if(this.state.x=e.x-1.4,this.state.z=e.z-1.2,this.healCarry+=e.maxHp*.06*t,this.healCarry>=1){const l=Math.floor(this.healCarry);this.healCarry-=l,e.hp=Math.min(e.maxHp,e.hp+l)}if(this.chargeCarry+=8.5*t,this.chargeCarry>=.5&&(e.spinjitzuCharge=Math.min(100,e.spinjitzuCharge+this.chargeCarry),this.chargeCarry=0),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.1;const l=6.2,c=45*r;for(const h of i){if(h.hp<=0)continue;const d=h.x-e.x,u=h.z-e.z,f=Math.hypot(d,u);f<=l+h.radius&&(s(h,c,"gold"),!h.isBoss&&f>.05&&(h.x+=d/f*2.5,h.z+=u/f*2.5))}n.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:l,color:o.color,isGolden:1})}break}}}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,h=l*l+c*c;h<=o&&(o=h,s=r)}return s}pickRandomEnemyInRange(t,e,i,n){const s=n*n,o=[];for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e;l*l+c*c<=s&&o.push(r)}return o.length===0?null:o[Math.floor(Math.random()*o.length)]}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}function la(a){return a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"}const rg={skeleton:{hp:48,speed:3.75,damage:13,radius:.55},serpentine:{hp:40,speed:4.8,damage:12,radius:.52},stone_charger:{hp:110,speed:3.1,damage:23,radius:.72},bone_archer:{hp:43,speed:3.4,damage:16,radius:.54},shadow_elite:{hp:245,speed:4.3,damage:29,radius:.85},treasure_goblin:{hp:155,speed:5.5,damage:0,radius:.62},blood_totem:{hp:550,speed:0,damage:0,radius:.72},fang_altar:{hp:1150,speed:0,damage:0,radius:.78},shadow_pillar:{hp:1650,speed:0,damage:0,radius:.8}},ca={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},ha=3.5;class lg{constructor(){_(this,"enemies",[]);_(this,"projectiles",[]);_(this,"stunTimers",new Map);_(this,"burnTickTimers",new Map);_(this,"bossStates",new Map);_(this,"spatialGrid",new Map);_(this,"pendingStrikes",[]);_(this,"activeDodgePrompt",null);_(this,"nextEnemyId",1);_(this,"elapsedSec",0);_(this,"ninjaId","kai");_(this,"lastDamageSourceName","暗影敌潮")}reset(t="kai"){this.enemies=[],this.projectiles=[],this.pendingStrikes=[],this.activeDodgePrompt=null,this.stunTimers.clear(),this.burnTickTimers.clear(),this.bossStates.clear(),this.spatialGrid.clear(),this.nextEnemyId=1,this.elapsedSec=0,this.ninjaId=t,this.lastDamageSourceName="暗影敌潮"}getActiveDodgePrompt(){return this.activeDodgePrompt}getLastDamageSource(){return this.lastDamageSourceName}setNinjaId(t){this.ninjaId=t}getProjectiles(){return this.projectiles}spawnEnemy(t,e,i,n,s,o=!1){if(t==="boss_samukai"||t==="boss_pythor"||t==="boss_garmadon"){const f=he[t],g={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:Math.round(f.baseHp*n),maxHp:Math.round(f.baseHp*n),radius:f.radius,speed:f.speed,damage:Math.round(f.damage*s),isElite:!0,isBoss:!0,bossName:f.name,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,attackCooldown:1.75,visualY:0,damageReduction:0,vulnTimer:0,invulnerable:!1,stealthAlpha:1,transformStage:1};return this.enemies.push(g),this.bossStates.set(g.id,{skillStep:0,stage:1,phase:"chase",phaseTimer:0,phaseMaxTimer:1,targetX:e,targetZ:i,aoeRadius:4.5,whirlTick:0,phaseText:t==="boss_samukai"?"跃空砸地与赤刃冲锋":t==="boss_pythor"?"光学隐身潜行与剧毒齐射":"四大黄金武器共鸣轮转",leapSlamsLeft:1,ambushCountLeft:1,weaponIndex:0,p2Triggered:!1,p3Triggered:!1,hadTotemsAlive:!1,totemAttackTimer:2.2,totemLinkFxTimer:.3,p3StrikeTimer:3,chargeTrailTimer:.18}),g}const r=rg[t],l=o||t==="shadow_elite",c=o&&t!=="shadow_elite"?2.4:1,h=o&&t!=="shadow_elite"?1.35:1,d=Math.max(10,Math.round(r.hp*n*c)),u={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:d,maxHp:d,radius:r.radius*(o&&t!=="shadow_elite"?1.25:1),speed:r.speed,damage:Math.max(4,Math.round(r.damage*s*h)),isElite:l,isBoss:!1,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:t==="treasure_goblin"?22:0,chargePhase:t==="stone_charger"?"idle":void 0,attackCooldown:t==="stone_charger"?1.5+Math.random()*1.2:t==="bone_archer"?1.2+Math.random()*1:.4};return this.enemies.push(u),u}spawnBoss(t,e,i,n,s,o){const r=he[t],l=this.spawnEnemy(t,e,i,n,s,!0);return o.onPlaySfx("boss_spawn"),o.onScreenShake(.45),o.onBanner(`⚠ ${r.title} · ${r.name} 降临战场！`,r.accentColor),o.onSpawnFx("synergy_burst",{x:e,z:i,radius:5.5,color:r.accentColor}),l}damageEnemy(t,e,i,n,s,o=!1,r=!1){if(t.hp<=0)return{killed:!1,finalDamage:0};if(t.invulnerable)return s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x,worldY:t.isBoss?2.8+(t.visualY??0):1.4,worldZ:t.z,amount:0,color:"#38bdf8",label:"无敌变身中"}),{killed:!1,finalDamage:0};const l=t.shockTimer>0?1.15:1,c=this.ninjaId==="zane"&&t.chillTimer>0?1.12:1,h=1-Math.max(0,Math.min(.9,t.damageReduction??0)),d=(t.vulnTimer??0)>0?1.4:1,u=Math.max(1,Math.round(e*l*c*h*d));t.hp-=u,t.flashTimer=.12,i==="fire"?(t.burnTimer=Math.max(t.burnTimer,3),t.burnDps=Math.max(t.burnDps,u*.24)):i==="lightning"?t.shockTimer=Math.max(t.shockTimer,3.5):i==="ice"&&(t.chillTimer=Math.max(t.chillTimer,3));const f=d>1;return s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x+(Math.random()-.5)*.4,worldY:t.isBoss?2.6+(t.visualY??0):1.35,worldZ:t.z,amount:u,color:f?"#f97316":r?"#fde047":o?"#fb923c":ca[i],isCrit:o||f,isSynergy:r,label:f?"破防":r?"连携":o?"暴击":void 0}),s.onHitEnemy(t,u,i,o),t.hp<=0?(t.hp=0,s.onKillEnemy(t),s.onPlaySfx("brick_break"),{killed:!0,finalDamage:u}):{killed:!1,finalDamage:u}}stunAllEnemies(t){for(const e of this.enemies){if(e.hp<=0)continue;const i=e.isBoss?t*.45:t,n=this.stunTimers.get(e.id)??0;this.stunTimers.set(e.id,Math.max(n,i))}}getActiveBossHud(){let t=null;for(const s of this.enemies)s.isBoss&&s.hp>0&&(!t||s.maxHp>=t.maxHp)&&(t=s);if(!t||t.kind!=="boss_samukai"&&t.kind!=="boss_pythor"&&t.kind!=="boss_garmadon")return null;const e=he[t.kind],i=this.bossStates.get(t.id);let n=i?.phaseText??e.skillsDesc;if(i){if(t.kind==="boss_samukai"){const s=i.stage===3?"[P3 · 猩红雷暴狂暴]":i.stage===2?"[P2 · 血雷图腾阵]":"[P1 · 血雷降临]";if((t.vulnTimer??0)>0)n=`${s} 💥 破防眩晕！全伤害 ×1.4 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="blood_totem"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 图腾庇护 75% 减伤 · 剩 ${o}/3 根图腾`}else n=`${s} ${i.phaseText}`}else if(t.kind==="boss_pythor"){const s=i.stage===3?"[P3 · 白化毒王蜕变]":i.stage===2?"[P2 · 蛇族毒牙祭坛]":"[P1 · 阿纳康德莱潜行]";if((t.vulnTimer??0)>0)n=`${s} 💥 祭坛全破眩晕！全伤害 ×1.4 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="fang_altar"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 毒牙庇护 65% 减伤+回血 · 剩 ${o}/3 座祭坛`}else n=`${s} ${i.phaseText}`}else if(t.kind==="boss_garmadon"){const s=i.stage===3?"[P3 · 鬼族真身 Oni]":i.stage===2?"[P2 · 四元素暗影结界]":"[P1 · 四黄金武器]";if((t.vulnTimer??0)>0)n=`${s} 💥 共鸣柱全破！全伤害 ×1.45 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="shadow_pillar"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 元素庇护 75% 减伤 · 剩 ${o}/4 根暗影柱`}else n=`${s} ${i.phaseText}`}}return{id:t.id,kind:t.kind,name:e.name,title:e.title,hp:Math.ceil(t.hp),maxHp:t.maxHp,phaseText:n}}completeBossTransform(t,e,i,n){const s=this.enemies.find(r=>r.id===t&&r.hp>0),o=this.bossStates.get(t);!s||!o||(s.invulnerable=!1,s.transformStage=e,s.visualY=0,s.stealthAlpha=1,o.stage=e,o.phase="chase",s.attackCooldown=.9,s.kind==="boss_pythor"?e===2?this.spawnBossStructures(s,o,"fang_altar",3,10,.65,"#a3e635","venom_pillar","🛡 派梭开启【蛇族毒牙祭坛】65%减伤并持续回血！快击碎 3 座祭坛！",i,n):(s.speed=Math.max(s.speed,6.7),o.phaseText="白化毒王二连隐身突袭 + 大吞噬者震波！",n.onSpawnFx("venom_pillar",{x:s.x,z:s.z,radius:6.5,color:"#e879f9"}),n.onBanner("👑 派梭褪鳞蜕变为【白化阿纳康德莱毒王】！二连隐身突袭来袭！","#e879f9")):s.kind==="boss_garmadon"&&(e===2?this.spawnBossStructures(s,o,"shadow_pillar",4,10.5,.75,"#a855f7","shadow_pillar","⚔ 加满都唤醒【四元素暗影柱】获得 75% 减伤！快击碎 4 根共鸣柱！",i,n,["fire","lightning","ice","earth"]):(s.speed=Math.max(s.speed,6.5),o.phaseText="鬼族暗影真身 · 四武器齐发！",n.onSpawnFx("shadow_pillar",{x:s.x,z:s.z,radius:7.5,color:"#a855f7"}),n.onBanner("👹 加满都觉醒【鬼族暗影真身 Oni Garmadon】！全武器狂暴解放！","#c084fc"))))}update(t,e,i,n,s,o,r,l){this.elapsedSec+=t,this.activeDodgePrompt=null;const c=[];for(const d of this.enemies){if(d.hp<=0){if(d.isBoss)for(const f of this.enemies)la(f.kind)&&f.ownerBossId===d.id&&(f.hp=0);this.cleanupEnemyMaps(d.id);continue}d.flashTimer>0&&(d.flashTimer=Math.max(0,d.flashTimer-t)),d.shockTimer>0&&(d.shockTimer=Math.max(0,d.shockTimer-t)),d.chillTimer>0&&(d.chillTimer=Math.max(0,d.chillTimer-t)),(d.vulnTimer??0)>0&&(d.vulnTimer=Math.max(0,(d.vulnTimer??0)-t)),d.attackCooldown>0&&(d.attackCooldown=Math.max(0,d.attackCooldown-t));const u=this.stunTimers.get(d.id)??0;if(u>0){const f=u-t;f<=0?this.stunTimers.delete(d.id):this.stunTimers.set(d.id,f)}if(d.burnTimer>0){d.burnTimer=Math.max(0,d.burnTimer-t);const f=(this.burnTickTimers.get(d.id)??0)+t;if(f>=.5){this.burnTickTimers.set(d.id,f-.5);const g=Math.max(1,Math.round(d.burnDps*.5));if(this.damageEnemy(d,g,"fire",e,n,!1,!1).killed||d.hp<=0){this.cleanupEnemyMaps(d.id);continue}}else this.burnTickTimers.set(d.id,f)}c.push(d)}this.enemies=c,this.rebuildSpatialGrid();let h=!1;for(const d of this.enemies){if(d.hp<=0)continue;const u=(this.stunTimers.get(d.id)??0)>0,f=d.chillTimer>0?.55:1;if(u?(d.vx=0,d.vz=0,d.isBoss&&(d.visualY??0)>0&&(d.visualY=Math.max(0,(d.visualY??0)-t*18))):d.isBoss?this.updateBossBehavior(d,t,f,e,i,n,s,o,r,l):la(d.kind)||this.updateMinionBehavior(d,t,f,e,n),d.chargePhase!=="charging"&&!la(d.kind)){const m=this.computeSeparationForce(d);d.x+=m.fx*t,d.z+=m.fz*t}const g=i.resolveMovement(d.x,d.z,d.radius),v=i.clampToArena(g.x,g.z,d.radius+.5);if(d.x=v.x,d.z=v.z,d.kind!=="treasure_goblin"&&!la(d.kind)&&(d.stealthAlpha??1)>.5&&(d.visualY??0)<=.8&&!h&&e.invulnTimer<=0&&e.hp>0){const m=e.x-d.x,p=e.z-d.z,y=d.radius+.52;m*m+p*p<=y*y&&(h=!0,this.applyDamageToPlayer(d.damage,e,n,s,o,ve[d.kind]))}}this.updatePendingBloodStrikes(t,e,n,s,o),this.updateEnemyProjectiles(t,e,i,n,s,o)}updateMinionBehavior(t,e,i,n,s){if(t.kind!=="stone_charger"&&t.kind!=="treasure_goblin"&&t.stateTimer>0){t.stateTimer=Math.max(0,t.stateTimer-e),t.vx=0,t.vz=0;return}const o=n.x-t.x,r=n.z-t.z,l=Math.hypot(o,r)||.001,c=o/l,h=r/l;switch(t.kind){case"treasure_goblin":{if(t.stateTimer-=e,t.stateTimer<=0){t.hp=0,s.onBanner("💨 黄金盗宝骷髅带着宝箱逃走了…","#94a3b8");return}const d=t.speed*i,u=-c,f=-h,g=Math.max(Math.abs(t.x),Math.abs(t.z));let v=u,m=f;if(g>64){const p=t.id%2===0?1:-1;v=u*.35-f*.9*p,m=f*.35+u*.9*p;const y=Math.hypot(v,m)||1;v/=y,m/=y}t.vx=v*d,t.vz=m*d,t.x+=t.vx*e,t.z+=t.vz*e;break}case"skeleton":case"shadow_elite":{const d=t.speed*i;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e;break}case"serpentine":{const d=Math.sin(this.elapsedSec*5.2+t.id*1.3)*.45,u=-h,f=c,g=t.speed*i;t.vx=(c+u*d)*g,t.vz=(h+f*d)*g,t.x+=t.vx*e,t.z+=t.vz*e;break}case"stone_charger":{if(t.chargePhase==="windup")t.vx=0,t.vz=0,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="charging",t.stateTimer=.55);else if(t.chargePhase==="charging"){const d=13.8*i,u=t.chargeDirX??c,f=t.chargeDirZ??h;t.vx=u*d,t.vz=f*d,t.x+=t.vx*e,t.z+=t.vz*e,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="idle",t.attackCooldown=3.6)}else if(l<=9.5&&t.attackCooldown<=0)t.chargePhase="windup",t.stateTimer=.8,t.chargeDirX=c,t.chargeDirZ=h,t.vx=0,t.vz=0,s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:c,dirZ:h,length:10.5,width:1.3,duration:.8,color:"#ef4444"});else{const d=t.speed*i;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e}break}case"bone_archer":{const d=t.speed*i;if(l>11.5)t.vx=c*d,t.vz=h*d;else if(l<7.2)t.vx=-c*d*.75,t.vz=-h*d*.75;else{const u=(t.id%2===0?1:-1)*.55;t.vx=-h*d*u,t.vz=c*d*u}if(t.x+=t.vx*e,t.z+=t.vz*e,l<=14.5&&t.attackCooldown<=0){t.attackCooldown=2.45;const u=11.5;this.projectiles.push({x:t.x,z:t.z,vx:c*u,vz:h*u,radius:.35,damage:t.damage,life:1.75,color:"#e2e8f0",sourceName:ve.bone_archer}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:c,dirZ:h,speed:u,life:1.75,color:"#e2e8f0"})}break}}}updateBossBehavior(t,e,i,n,s,o,r,l,c,h){const d=this.bossStates.get(t.id);if(d){if(t.kind==="boss_samukai"){this.updateSamukaiBehavior(t,d,e,i,n,s,o,r,l,c);return}if(t.kind==="boss_pythor"){this.updatePythorBehavior(t,d,e,i,n,o,r,l,c,h);return}t.kind==="boss_garmadon"&&this.updateGarmadonBehavior(t,d,e,i,n,o,r,l,c,h)}}updateSamukaiBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&(e.p2Triggered=!0,e.stage=2,this.spawnSamukaiBloodTotems(t,e,o,r)),!e.p3Triggered&&d<=.35&&(e.p3Triggered=!0,e.stage=3,t.speed=Math.max(t.speed,6.3),r.onScreenShake(.65),r.onPlaySfx("blood_thunder"),r.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:6.2,color:"#ef4444"}),r.onBanner("🔥 萨穆凯狂暴觉醒【猩红雷暴形态】！二连跃空砸地 + 高频血雷天罚来袭！","#ef4444")),e.hadTotemsAlive){const E=this.enemies.filter(C=>C.kind==="blood_totem"&&C.ownerBossId===t.id&&C.hp>0);if(E.length>0){if(t.damageReduction=.75,e.totemLinkFxTimer-=i,e.totemLinkFxTimer<=0){e.totemLinkFxTimer=.45;for(const C of E)r.onSpawnFx("lightning",{x:C.x,z:C.z,tx:t.x,tz:t.z,color:"#ef4444"})}e.totemAttackTimer-=i,e.totemAttackTimer<=0&&(e.totemAttackTimer=2.6,this.scheduleBloodStrike(s.x+(Math.random()-.5)*1.6,s.z+(Math.random()-.5)*1.6,2.9,.9,Math.round(t.damage*.9),ve.blood_totem,r))}else{e.hadTotemsAlive=!1,t.damageReduction=0,t.vulnTimer=6,t.visualY=0,e.phase="chase",this.activeDodgePrompt=null,this.stunTimers.set(t.id,3),r.onPlaySfx("totem_break"),r.onScreenShake(.7),r.onSpawnFx("shockwave",{x:t.x,z:t.z,radius:7.5,duration:.6,color:"#fde047"}),r.onBanner("💥 血雷图腾全破！萨穆凯破防眩晕 3 秒，承受全伤害 ×1.4！","#fde047");return}}if(e.stage===3&&e.phase!=="windup_screen_pulse"&&(e.p3StrikeTimer-=i,e.p3StrikeTimer<=0)){e.p3StrikeTimer=3.2;const E=s.x+s.vx*.35,C=s.z+s.vz*.35;this.scheduleBloodStrike(E,C,2.8,.85,Math.round(t.damage*.95),ve.boss_samukai,r)}const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.65:1;if(e.phase==="leap_up"){t.vx=0,t.vz=0,e.phaseTimer-=i;const E=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.sin(Math.min(1,E)*Math.PI*.5)*7.5,E<.42&&(e.targetX+=(s.x-e.targetX)*Math.min(1,i*4.5),e.targetZ+=(s.z-e.targetZ)*Math.min(1,i*4.5)),e.phaseTimer<=0&&(e.phase="leap_slam",e.phaseMaxTimer=.2,e.phaseTimer=.2,e.phaseText="陨石赤刃砸地冲击！");return}if(e.phase==="leap_slam"){e.phaseTimer-=i;const E=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));if(t.x+=(e.targetX-t.x)*Math.min(1,i*16),t.z+=(e.targetZ-t.z)*Math.min(1,i*16),t.visualY=Math.max(0,(1-E)*7.5),t.vx=0,t.vz=0,e.phaseTimer<=0){t.x=e.targetX,t.z=e.targetZ,t.visualY=0;const C=e.aoeRadius,A=s.x-t.x,R=s.z-t.z;A*A+R*R<=(C+.55)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.45),s,r,l,c,ve.boss_samukai),r.onPlaySfx("blood_thunder"),r.onScreenShake(.62),r.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:C,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage===3?8:4,11.2,Math.round(t.damage*.8),"#ef4444"),e.leapSlamsLeft-=1,e.leapSlamsLeft>0?(e.phase="leap_up",e.phaseMaxTimer=.68,e.phaseTimer=.68,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5,e.phaseText="猩红二连天降锁定！",r.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.85,color:"#ef4444"})):(e.phase="chase",t.attackCooldown=1.85*p)}return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,e.phaseTimer-=i;const E=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(6,E*7.5),this.activeDodgePrompt={title:"⚡ 血雷天罚即将引爆！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#ef4444"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,r.onPlaySfx("blood_thunder"),r.onScreenShake(.85),r.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:30,color:"#ef4444"}),s.isDashing||s.invulnTimer>0?h?.():this.applyDamageToPlayer(Math.round(t.damage*1.45),s,r,l,c,`${ve.boss_samukai} · 血雷天罚`),e.phase="chase",t.attackCooldown=2*p);return}if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const E=e.aoeRadius,C=s.x-e.targetX,A=s.z-e.targetZ;C*C+A*A<=(E+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.2),s,r,l,c,ve.boss_samukai),r.onPlaySfx("samukai_slash"),r.onScreenShake(.35),r.onSpawnFx("blood_pillar",{x:e.targetX,z:e.targetZ,radius:E,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage>=2?6:4,10.5,Math.round(t.damage*.78),"#ef4444"),e.phase="chase",t.attackCooldown=1.8*p}return}if(e.phase==="windup_charge"){t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="charging",e.phaseTimer=.62,e.chargeTrailTimer=.14,r.onPlaySfx("samukai_charge"));return}if(e.phase==="charging"){const E=17.5*n;t.vx=(t.chargeDirX??v)*E,t.vz=(t.chargeDirZ??m)*E,t.x+=t.vx*i,t.z+=t.vz*i,e.chargeTrailTimer-=i,e.chargeTrailTimer<=0&&(e.chargeTrailTimer=.19,this.scheduleBloodStrike(t.x,t.z,2.6,.85,Math.round(t.damage*.9),ve.boss_samukai,r)),e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="chase",t.attackCooldown=1.75*p);return}t.visualY=0;const y=t.speed*n;if(t.vx=v*y,t.vz=m*y,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?4:3,M=e.skillStep%x;e.skillStep+=1,M===0?(e.phase="leap_up",e.phaseMaxTimer=.72,e.phaseTimer=.72,e.leapSlamsLeft=e.stage===3?2:1,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5.2,e.phaseText=e.stage===3?"猩红二连血雷天降！":"血雷陨石天降蓄力！",r.onPlaySfx("samukai_leap"),r.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.9,color:"#ef4444"})):M===1?(e.phase="windup_charge",e.phaseTimer=.75,t.chargeDirX=v,t.chargeDirZ=m,e.phaseText="赤刃雷影冲锋瞄准！",r.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:v,dirZ:m,length:14.5,width:2.3,duration:.75,color:"#ef4444"})):M===2?(e.phase="windup_aoe",e.phaseTimer=.75,e.targetX=t.x,e.targetZ=t.z,e.aoeRadius=4.8,e.phaseText="四臂赤刃横扫蓄力！",r.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:e.aoeRadius,duration:.75,color:"#ef4444"})):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="⚡ 血雷天罚蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),r.onPlaySfx("dodge_warn"),r.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.5,duration:1.35,color:"#ef4444"}),r.onBanner("⚡ 萨穆凯释放全屏【血雷天罚】！抓准时机按 [Space] 瞬步闪避！","#fca5a5"))}spawnSamukaiBloodTotems(t,e,i,n){e.hadTotemsAlive=!0,e.totemAttackTimer=2,t.damageReduction=.75;const s=Math.max(.85,t.maxHp/6200);for(let o=0;o<3;o++){const r=o*Math.PI*2/3+.35,l=t.x+Math.cos(r)*9.5,c=t.z+Math.sin(r)*9.5,h=i.resolveMovement(l,c,1),d=i.clampToArena(h.x,h.z,2.5),u=this.spawnEnemy("blood_totem",d.x,d.z,s,1,!1);u.ownerBossId=t.id,n.onSpawnFx("blood_pillar",{x:u.x,z:u.z,radius:2.2,color:"#ef4444"})}n.onPlaySfx("boss_spawn"),n.onScreenShake(.5),n.onBanner("🛡 萨穆凯开启【血雷图腾阵】获得 75% 减伤！快走近自动集火击碎 3 根图腾！","#ef4444")}spawnBossStructures(t,e,i,n,s,o,r,l,c,h,d,u){e.hadTotemsAlive=!0,e.totemAttackTimer=2,t.damageReduction=o;const f=he[t.kind].baseHp,g=Math.max(.85,t.maxHp/f);for(let v=0;v<n;v++){const m=v*Math.PI*2/n+.35,p=t.x+Math.cos(m)*s,y=t.z+Math.sin(m)*s,x=h.resolveMovement(p,y,1),M=h.clampToArena(x.x,x.z,2.5),E=this.spawnEnemy(i,M.x,M.z,g,1,!1);E.ownerBossId=t.id,u&&u[v]&&(E.elementTag=u[v]),d.onSpawnFx(l,{x:E.x,z:E.z,radius:2.2,color:E.elementTag?ca[E.elementTag]:r})}d.onPlaySfx("boss_spawn"),d.onScreenShake(.5),d.onBanner(c,r)}monitorBossStructures(t,e,i,n,s,o,r,l,c,h,d){if(!e.hadTotemsAlive)return!1;const u=this.enemies.filter(f=>f.kind===n&&f.ownerBossId===t.id&&f.hp>0);if(u.length>0){if(t.damageReduction=s,l>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*l*i)),e.totemLinkFxTimer-=i,e.totemLinkFxTimer<=0){e.totemLinkFxTimer=.48;for(const f of u)d.onSpawnFx("lightning",{x:f.x,z:f.z,tx:t.x,tz:t.z,color:f.elementTag?ca[f.elementTag]:o})}if(e.totemAttackTimer-=i,e.totemAttackTimer<=0){e.totemAttackTimer=2.65;const f=u[Math.floor(Math.random()*u.length)],g=f.elementTag?ca[f.elementTag]:o;this.scheduleBloodStrike(h.x+(Math.random()-.5)*1.6,h.z+(Math.random()-.5)*1.6,2.8,.9,Math.round(t.damage*.82),ve[n],d,n==="fang_altar"?"venom_pillar":"shadow_pillar",g)}return!1}return e.hadTotemsAlive=!1,t.damageReduction=0,t.vulnTimer=r,t.visualY=0,t.stealthAlpha=1,e.phase="chase",this.activeDodgePrompt=null,this.stunTimers.set(t.id,n==="shadow_pillar"?3.5:3),d.onPlaySfx("totem_break"),d.onScreenShake(.72),d.onSpawnFx("shockwave",{x:t.x,z:t.z,radius:8,duration:.65,color:"#fde047"}),d.onBanner(c,"#fde047"),!0}updatePythorBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&h){e.p2Triggered=!0,t.invulnerable=!0,t.stealthAlpha=1,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_pythor",stage:2,x:t.x,z:t.z,bossName:he.boss_pythor.name,formTitle:"🐍 觉醒 · 蛇族毒牙圣坛开启！",subtitle:"召唤 3 座毒牙祭坛庇护并持续回血，全破后重创破防！",accentColor:"#a3e635"});return}if(!e.p3Triggered&&e.p2Triggered&&d<=.35&&h){e.p3Triggered=!0,t.invulnerable=!0,t.stealthAlpha=1,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_pythor",stage:3,x:t.x,z:t.z,bossName:he.boss_pythor.name,formTitle:"👑 褪鳞蜕变 · 白化阿纳康德莱毒王！",subtitle:"移速暴涨 · 二连光学隐身扑咬 · 高频大吞噬者震波",accentColor:"#e879f9"});return}if(this.monitorBossStructures(t,e,i,"fang_altar",.65,"#a3e635",6,.006,"💥 毒牙祭坛全破！派梭破防眩晕 3 秒，承受全伤害 ×1.4！",s,o))return;const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.7:1;if(e.phase==="stealth_stalk"){t.stealthAlpha=.16;const E=t.speed*1.75*n,C=e.targetX-t.x,A=e.targetZ-t.z,R=Math.hypot(C,A)||.001;t.vx=C/R*E,t.vz=A/R*E,t.x+=t.vx*i,t.z+=t.vz*i,e.phaseTimer-=i,(e.phaseTimer<=0||R<1.3)&&(e.phase="ambush_strike",e.phaseTimer=.45,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=4.4,t.stealthAlpha=1,e.phaseText="破隐剧毒扑咬！",o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:e.aoeRadius,duration:.45,color:e.stage===3?"#e879f9":"#a3e635"}));return}if(e.phase==="ambush_strike"){if(t.vx=0,t.vz=0,t.stealthAlpha=1,e.phaseTimer-=i,e.phaseTimer<=0){const E=s.x-t.x,C=s.z-t.z;if(E*E+C*C<=(e.aoeRadius+.4)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),s,o,r,l,ve.boss_pythor),o.onPlaySfx("pythor_ambush"),o.onScreenShake(.38),o.onSpawnFx("venom_pillar",{x:t.x,z:t.z,radius:e.aoeRadius,color:e.stage===3?"#e879f9":"#a3e635"}),this.spawnRadialProjectiles(t.x,t.z,e.stage===3?10:6,10.8,Math.round(t.damage*.78),e.stage===3?"#e879f9":"#a3e635"),e.ambushCountLeft-=1,e.ambushCountLeft>0){const A=Math.random()*Math.PI*2;e.phase="stealth_stalk",e.phaseTimer=.75,e.targetX=s.x+Math.cos(A)*4.5,e.targetZ=s.z+Math.sin(A)*4.5,e.phaseText="白化毒王 · 二连隐身潜行！",o.onPlaySfx("pythor_stealth")}else e.phase="chase",t.attackCooldown=1.75*p}return}if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const E=s.x-e.targetX,C=s.z-e.targetZ;E*E+C*C<=(e.aoeRadius+.45)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.15),s,o,r,l,ve.boss_pythor),o.onPlaySfx("pythor_venom"),o.onScreenShake(.32),o.onSpawnFx("venom_pillar",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,color:"#a3e635"}),e.phase="chase",t.attackCooldown=1.8*p}return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,t.stealthAlpha=1,e.phaseTimer-=i;const E=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(4.2,E*5.2),this.activeDodgePrompt={title:"🐍 大吞噬者毒蚀震波即将爆发！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#a3e635"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,o.onPlaySfx("pythor_devourer"),o.onScreenShake(.8),o.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:30,color:e.stage===3?"#e879f9":"#a3e635"}),s.isDashing||s.invulnTimer>0?c?.():this.applyDamageToPlayer(Math.round(t.damage*1.42),s,o,r,l,`${ve.boss_pythor} · 大吞噬者震波`),e.phase="chase",t.attackCooldown=2*p);return}t.stealthAlpha=1,t.visualY=0;const y=t.speed*n;if(t.vx=v*y,t.vz=m*y,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?4:3,M=e.skillStep%x;if(e.skillStep+=1,M===0){const E=Math.atan2(m,v)+Math.PI+(Math.random()-.5)*1.4;e.phase="stealth_stalk",e.phaseTimer=.9,e.ambushCountLeft=e.stage===3?2:1,e.targetX=s.x+Math.cos(E)*4.5,e.targetZ=s.z+Math.sin(E)*4.5,e.phaseText="光学隐身潜行绕后！",o.onPlaySfx("pythor_stealth")}else if(M===1){e.phaseText="阿纳康德莱毒液齐射！",o.onPlaySfx("pythor_venom");const E=Math.atan2(v,m),C=e.stage===3?"#e879f9":"#a3e635";for(let A=-3;A<=3;A++){const R=E+A*.2,w=11.2;this.projectiles.push({x:t.x,z:t.z,vx:Math.sin(R)*w,vz:Math.cos(R)*w,radius:.45,damage:Math.round(t.damage*.85),life:2.1,color:C,sourceName:ve.boss_pythor}),o.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:Math.sin(R),dirZ:Math.cos(R),speed:w,life:2.1,color:C})}t.attackCooldown=1.75*p}else M===2?(e.phase="windup_aoe",e.phaseTimer=.8,e.targetX=s.x+s.vx*.35,e.targetZ=s.z+s.vz*.35,e.aoeRadius=4.6,e.phaseText="剧毒腐液池锁定！",o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.8,color:"#a3e635"})):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="🐍 大吞噬者震波蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),o.onPlaySfx("dodge_warn"),o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.2,duration:1.35,color:"#a3e635"}),o.onBanner("🐍 派梭引动全屏【大吞噬者毒蚀震波】！快按 [Space] 瞬步闪避！","#bef264"))}updateGarmadonBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&h){e.p2Triggered=!0,t.invulnerable=!0,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_garmadon",stage:2,x:t.x,z:t.z,bossName:he.boss_garmadon.name,formTitle:"⚔ 觉醒 · 四元素暗影共鸣结界！",subtitle:"召唤火/雷/冰/土四柱庇护 75% 减伤，击碎四柱触发极高易伤！",accentColor:"#a855f7"});return}if(!e.p3Triggered&&e.p2Triggered&&d<=.35&&h){e.p3Triggered=!0,t.invulnerable=!0,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_garmadon",stage:3,x:t.x,z:t.z,bossName:he.boss_garmadon.name,formTitle:"👹 终极觉醒 · 鬼族暗影真身 (Oni)！",subtitle:"体型巨化 · 四黄金武器齐发 · 高频暗影毁灭新星来袭！",accentColor:"#c084fc"});return}if(this.monitorBossStructures(t,e,i,"shadow_pillar",.75,"#a855f7",7,0,"💥 四元素暗影柱全破！加满都破防眩晕 3.5 秒，承受全伤害 ×1.45！",s,o))return;e.stage===3&&e.phase!=="windup_screen_pulse"&&(e.p3StrikeTimer-=i,e.p3StrikeTimer<=0&&(e.p3StrikeTimer=3,this.scheduleBloodStrike(s.x+s.vx*.3,s.z+s.vz*.3,3,.85,Math.round(t.damage*.92),ve.boss_garmadon,o,"shadow_pillar","#a855f7")));const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.65:1;if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const E=s.x-e.targetX,C=s.z-e.targetZ;E*E+C*C<=(e.aoeRadius+.55)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),s,o,r,l,ve.boss_garmadon);const A=e.weaponIndex%4;if(A===0?(o.onPlaySfx("garmadon_fire"),o.onSpawnFx("shadow_pillar",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,color:"#ff6b35"})):A===1?(o.onPlaySfx("garmadon_lightning"),o.onSpawnFx("lightning",{x:t.x,z:t.z,tx:e.targetX,tz:e.targetZ,color:"#60a5fa"})):A===2?(o.onPlaySfx("garmadon_ice"),this.spawnRadialProjectiles(t.x,t.z,8,11,Math.round(t.damage*.8),"#38bdf8")):(o.onPlaySfx("garmadon_earth"),o.onSpawnFx("quake",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius+1.2,color:"#f59e0b"})),e.stage===3){const R=["#ff6b35","#60a5fa","#38bdf8","#f59e0b"];for(let w=0;w<12;w++){const b=w*Math.PI*2/12,D=R[w%4];this.projectiles.push({x:t.x,z:t.z,vx:Math.sin(b)*11.4,vz:Math.cos(b)*11.4,radius:.44,damage:Math.round(t.damage*.82),life:2.3,color:D,sourceName:ve.boss_garmadon})}}o.onScreenShake(.45),e.phase="chase",t.attackCooldown=1.7*p}return}if(e.phase==="whirlwind"){const E=t.speed*(e.stage===3?1.65:1.48)*n;if(t.vx=v*E,t.vz=m*E,t.x+=t.vx*i,t.z+=t.vz*i,e.whirlTick-=i,e.whirlTick<=0){e.whirlTick=.42;const C=e.stage===3?4.3:3.6;o.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:C,color:"#18181b",accentColor:"#a855f7"}),g<=C+.2&&this.applyDamageToPlayer(Math.round(t.damage*.78),s,o,r,l,ve.boss_garmadon)}e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="chase",t.attackCooldown=1.9*p);return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,e.phaseTimer-=i;const E=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(6.5,E*7.8),this.activeDodgePrompt={title:"🌑 暗影毁灭新星即将引爆！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#a855f7"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,o.onPlaySfx("garmadon_nova"),o.onScreenShake(.95),o.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:32,color:"#a855f7"}),s.isDashing||s.invulnTimer>0?c?.():this.applyDamageToPlayer(Math.round(t.damage*1.45),s,o,r,l,`${ve.boss_garmadon} · 暗影毁灭新星`),e.phase="chase",t.attackCooldown=1.85*p);return}t.visualY=0;const y=t.speed*n;if(t.vx=v*y,t.vz=m*y,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?3:2,M=e.skillStep%x;if(e.skillStep+=1,M===0){const E=e.weaponIndex%4;e.weaponIndex+=1;const C=["🔥 黄金烈焰剑爆破！","⚡ 黄金雷电双节棍重击！","❄ 黄金寒冰手里剑星环！","🪨 黄金裂震巨镰地震！"],A=["#ff6b35","#60a5fa","#38bdf8","#f59e0b"];e.phase="windup_aoe",e.phaseTimer=.85,e.targetX=E===1?s.x:t.x,e.targetZ=E===1?s.z:t.z,e.aoeRadius=e.stage===3?6.6:5.8,e.phaseText=e.stage===3?"四黄金武器暗影齐发蓄力！":C[E],o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.85,color:A[E]})}else M===1?(e.phase="whirlwind",e.phaseTimer=2.3,e.whirlTick=.1,e.phaseText="暗影毁灭旋风！",o.onPlaySfx("garmadon_whirl"),o.onBanner("🌀 加满都发动「暗影毁灭旋风」注意拉扯走位！","#a855f7")):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="🌑 暗影毁灭新星蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),o.onPlaySfx("dodge_warn"),o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.8,duration:1.35,color:"#a855f7"}),o.onBanner("🌑 加满都蓄力全屏【暗影毁灭新星】！抓准时机按 [Space] 瞬步闪避！","#e879f9"))}scheduleBloodStrike(t,e,i,n,s,o,r,l="blood_pillar",c="#ef4444"){this.pendingStrikes.push({x:t,z:e,radius:i,timer:n,damage:s,sourceName:o,fxKind:l,color:c}),r.onSpawnFx("warn_circle",{x:t,z:e,radius:i,duration:n,color:c})}updatePendingBloodStrikes(t,e,i,n,s){for(let o=this.pendingStrikes.length-1;o>=0;o--){const r=this.pendingStrikes[o];if(r.timer-=t,r.timer<=0){this.pendingStrikes.splice(o,1),i.onPlaySfx(r.fxKind==="venom_pillar"?"pythor_venom":"blood_thunder"),i.onScreenShake(.24),i.onSpawnFx(r.fxKind??"blood_pillar",{x:r.x,z:r.z,radius:r.radius,color:r.color??"#ef4444"});const l=e.x-r.x,c=e.z-r.z;l*l+c*c<=(r.radius+.35)**2&&this.applyDamageToPlayer(r.damage,e,i,n,s,r.sourceName)}}}summonMinionsAround(t,e,i,n,s,o){if(!(this.enemies.length>=145))for(let r=0;r<n&&!(this.enemies.length>=148);r++){const l=r*Math.PI*2/n+Math.random()*.4,c=3.2+Math.random()*1.5;this.spawnEnemy(i,t+Math.cos(l)*c,e+Math.sin(l)*c,Math.max(.9,s),Math.max(.9,o))}}spawnRadialProjectiles(t,e,i,n,s,o){for(let r=0;r<i;r++){const l=r*Math.PI*2/i;this.projectiles.push({x:t,z:e,vx:Math.sin(l)*n,vz:Math.cos(l)*n,radius:.42,damage:s,life:2.2,color:o,sourceName:ve.boss_garmadon})}}updateEnemyProjectiles(t,e,i,n,s,o){for(let r=this.projectiles.length-1;r>=0;r--){const l=this.projectiles[r];if(l.life-=t,l.life<=0){this.projectiles.splice(r,1);continue}l.x+=l.vx*t,l.z+=l.vz*t;const c=i.worldSize*.5;if(Math.abs(l.x)>c||Math.abs(l.z)>c){this.projectiles.splice(r,1);continue}if(e.invulnTimer<=0&&e.hp>0){const h=e.x-l.x,d=e.z-l.z,u=l.radius+.5;h*h+d*d<=u*u&&(this.projectiles.splice(r,1),this.applyDamageToPlayer(l.damage,e,n,s,o,l.sourceName??"敌方弹幕"))}}}applyDamageToPlayer(t,e,i,n,s,o="暗影敌潮"){if(e.invulnTimer>0||e.hp<=0)return;this.lastDamageSourceName=o;const r=Math.max(1,Math.round(t));let l=r,c=0;e.shield>0&&(c=Math.min(e.shield,l),e.shield-=c,l-=c);let h=0;if(l>0){const f=e.hp;e.hp=Math.max(0,e.hp-l),h=Math.max(0,Math.round(f-e.hp))}let d=!1;const u=e.hp/Math.max(1,e.maxHp);if(h>0&&e.secondWindCooldown<=0&&(e.hp<=0||u<=.15)){const f=e.secondWindCount===0?1:e.secondWindCount===1?.3:.03;if(Math.random()<f){d=!0,e.secondWindCount+=1,e.secondWindCooldown=45,e.hp<=0&&(e.hp=Math.max(1,Math.round(e.maxHp*.12))),e.invulnTimer=1.8;const g=81;for(const v of this.enemies){if(v.hp<=0||v.isBoss)continue;const m=v.x-e.x,p=v.z-e.z,y=m*m+p*p;if(y<=g&&y>.001){const x=Math.sqrt(y);v.x+=m/x*5.5,v.z+=p/x*5.5,this.stunTimers.set(v.id,1.2)}}i.onPlaySfx("second_wind"),i.onScreenShake(.5),i.onBanner(`⚡ 绝境逢生（第${e.secondWindCount}次）！黄金锁血 · 治愈茶碗已爆出！`,"#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:9,color:"#facc15"})}}if(d||(e.invulnTimer=.42,i.onPlaySfx(h>0?"hurt":"shield_hit"),i.onScreenShake(h>0?.34:.16)),n({totalDamage:r,hpLost:h,shieldLost:Math.round(c),sourceName:o,secondWindTriggered:d}),e.hp<=0&&e.revivesLeft>0){e.revivesLeft-=1,e.hp=Math.round(e.maxHp*.75),e.maxShield=Math.max(e.maxShield,40),e.shield=Math.round(e.maxShield*.6),e.invulnTimer=2.5;const f=100;for(const g of this.enemies){if(g.hp<=0||g.isBoss)continue;const v=g.x-e.x,m=g.z-e.z,p=v*v+m*m;if(p<=f&&p>.001){const y=Math.sqrt(p);g.x+=v/y*6.5,g.z+=m/y*6.5,this.stunTimers.set(g.id,1.5)}}i.onPlaySfx("revive"),i.onScreenShake(.45),i.onBanner("吴大师不屈契约生效！原地复苏震退敌群！","#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:10,color:"#facc15"}),s()}}rebuildSpatialGrid(){this.spatialGrid.clear();for(const t of this.enemies){if(t.hp<=0)continue;const e=this.cellKey(Math.floor(t.x/ha),Math.floor(t.z/ha));let i=this.spatialGrid.get(e);i||(i=[],this.spatialGrid.set(e,i)),i.push(t)}}computeSeparationForce(t){const e=Math.floor(t.x/ha),i=Math.floor(t.z/ha);let n=0,s=0,o=0;for(let r=e-1;r<=e+1;r++)for(let l=i-1;l<=i+1;l++){const c=this.spatialGrid.get(this.cellKey(r,l));if(c)for(const h of c){if(h===t)continue;const d=t.x-h.x,u=t.z-h.z,f=t.radius+h.radius+.12,g=d*d+u*u;if(g<f*f)if(g>4e-4){const v=Math.sqrt(g),m=(f-v)/f*5.2;n+=d/v*m,s+=u/v*m}else n+=(t.id%2===0?1:-1)*2.5,s+=(t.id%3===0?1:-1)*2.5;if(o+=1,o>=16)return{fx:n,fz:s}}}return{fx:n,fz:s}}cellKey(t,e){return t+512<<10|e+512}cleanupEnemyMaps(t){this.stunTimers.delete(t),this.burnTickTimers.delete(t),this.bossStates.delete(t)}}class cg{constructor(){_(this,"enabled",!0);_(this,"bucketSizeSec",.5);_(this,"bucketCount",10);_(this,"buckets",new Array(10).fill(0));_(this,"bucketIdx",0);_(this,"bucketTimer",0);_(this,"hitTimestamps",[]);_(this,"elapsedSec",0);_(this,"graceTimer",0);_(this,"fatigueBreatherTimer",0);_(this,"fatigueCooldown",0);_(this,"currentSpawnFactor",1);_(this,"currentSpeedFactor",1);_(this,"currentDps",0);_(this,"peakDps",0);_(this,"recentKills",0);_(this,"killWindowTimer",0)}reset(t){this.enabled=t,this.buckets.fill(0),this.bucketIdx=0,this.bucketTimer=0,this.hitTimestamps=[],this.elapsedSec=0,this.graceTimer=10,this.fatigueBreatherTimer=0,this.fatigueCooldown=0,this.currentSpawnFactor=1,this.currentSpeedFactor=1,this.currentDps=0,this.peakDps=0,this.recentKills=0,this.killWindowTimer=0}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}recordDamage(t){t<=0||(this.buckets[this.bucketIdx]+=t)}recordKill(){this.recentKills+=1}recordPlayerHit(t){this.hitTimestamps.push(this.elapsedSec);const e=this.elapsedSec-10;for(;this.hitTimestamps.length>0&&this.hitTimestamps[0]<e;)this.hitTimestamps.shift();this.enabled&&this.fatigueCooldown<=0&&(this.hitTimestamps.length>=3||t<=.35)&&(this.fatigueBreatherTimer=8,this.fatigueCooldown=24)}notifyPowerSpike(t=12){this.graceTimer=Math.max(this.graceTimer,t)}update(t,e){for(this.elapsedSec+=t,this.bucketTimer+=t;this.bucketTimer>=this.bucketSizeSec;)this.bucketTimer-=this.bucketSizeSec,this.bucketIdx=(this.bucketIdx+1)%this.bucketCount,this.buckets[this.bucketIdx]=0;let i=0;for(let l=0;l<this.bucketCount;l++)i+=this.buckets[l];if(this.currentDps=i/(this.bucketSizeSec*this.bucketCount),this.currentDps>this.peakDps&&(this.peakDps=this.currentDps),this.killWindowTimer+=t,this.killWindowTimer>=5&&(this.killWindowTimer-=5,this.recentKills=Math.floor(this.recentKills*.35)),this.graceTimer>0&&(this.graceTimer=Math.max(0,this.graceTimer-t)),this.fatigueBreatherTimer>0&&(this.fatigueBreatherTimer=Math.max(0,this.fatigueBreatherTimer-t)),this.fatigueCooldown>0&&(this.fatigueCooldown=Math.max(0,this.fatigueCooldown-t)),!this.enabled)return this.currentSpawnFactor=1,this.currentSpeedFactor=1,{spawnRateFactor:1,enemySpeedFactor:1,isFatigueBreather:!1,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)};let n=1,s=1;const o=this.fatigueBreatherTimer>0;if(o)n=.8,s=.86;else{const l=48+this.elapsedSec*1.15,c=this.currentDps/Math.max(30,l);c>1.25||this.recentKills>=14?(n=Math.min(1.35,1+(c-1.15)*.28),s=1.04):c<.72&&e<.75&&(n=Math.max(.8,1-(.78-c)*.32),s=.94),this.graceTimer>0&&(n=Math.min(n,1),s=Math.min(s,1))}const r=Math.min(1,t*1.8);return this.currentSpawnFactor+=(n-this.currentSpawnFactor)*r,this.currentSpeedFactor+=(s-this.currentSpeedFactor)*r,{spawnRateFactor:Number(this.currentSpawnFactor.toFixed(3)),enemySpeedFactor:Number(this.currentSpeedFactor.toFixed(3)),isFatigueBreather:o,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)}}getPeakDps(){return Math.round(this.peakDps)}}const ac=["boss_samukai","boss_pythor","boss_garmadon"],qi=[{id:"skeleton_ring",label:"骷髅围攻环",color:"#ef4444",banner:"💀 暗影潮汐 · 骷髅围攻环正在合围！"},{id:"serpentine_rush",label:"蛇怪疾风潮",color:"#84cc16",banner:"🐍 暗影潮汐 · 蛇怪疾风潮突袭来袭！"},{id:"stone_phalanx",label:"石甲冲锋阵",color:"#f97316",banner:"🛡 暗影潮汐 · 石甲冲锋阵集结推进！"}];class hg{constructor(){_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"customDifficulty",{...gi});_(this,"spawnTimer",0);_(this,"samukaiSpawned",!1);_(this,"pythorSpawned",!1);_(this,"garmadonSpawned",!1);_(this,"garmadonId",null);_(this,"victoryEmitted",!1);_(this,"nextEndlessBossAtSec",120);_(this,"endlessBossCount",0);_(this,"lastEndlessTier",0);_(this,"pacingPhase","normal");_(this,"pacingTimer",42);_(this,"tideThemeIndex",0);_(this,"activeTideTheme","skeleton_ring");_(this,"tideBurstDone",!1);_(this,"nextGoblinAtSec",58)}reset(t,e,i){this.mode=t,this.difficulty=e,this.customDifficulty=i?{...i}:{...gi},this.spawnTimer=.6,this.samukaiSpawned=!1,this.pythorSpawned=!1,this.garmadonSpawned=!1,this.garmadonId=null,this.victoryEmitted=!1,this.nextEndlessBossAtSec=120,this.endlessBossCount=0,this.lastEndlessTier=0,this.pacingPhase="normal",this.pacingTimer=42,this.tideThemeIndex=0,this.activeTideTheme="skeleton_ring",this.tideBurstDone=!1,this.nextGoblinAtSec=55+Math.random()*14}getDifficultyMods(){return Zi(this.difficulty,this.customDifficulty)}update(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=l?.spawnRateFactor??1,d=l?.enemySpeedFactor??1,u=this.advancePacing(t,e,i,n,s,o,r,c,d);if(e>=this.nextGoblinAtSec){this.nextGoblinAtSec=e+75+Math.random()*20;const v=this.pickSpawnPoint(i,n,s,14,19),m=c.enemyHpMult*(1+Math.min(2.2,e/300)),p=o.spawnEnemy("treasure_goblin",v.x,v.z,m,1,!1);p.speed*=Math.min(1.18,c.enemySpeedMult),r.onPlaySfx("goblin_spawn"),r.onBanner("💰 黄金盗宝骷髅现身！快追击抢夺宝箱与免费升级（留意小地图金标）！","#fde047")}if(this.mode==="boss_10m"){if(this.garmadonSpawned&&!this.victoryEmitted&&!o.enemies.some(p=>(this.garmadonId!==null?p.id===this.garmadonId:p.kind==="boss_garmadon")&&p.hp>0))return this.victoryEmitted=!0,{victoryTriggered:!0,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud};let v;if(!this.samukaiSpawned&&e>=he.boss_samukai.spawnTimeSec){this.samukaiSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_samukai",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.pythorSpawned&&e>=he.boss_pythor.spawnTimeSec){this.pythorSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_pythor",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.garmadonSpawned&&e>=he.boss_garmadon.spawnTimeSec){this.garmadonSpawned=!0;const m=this.pickSpawnPoint(i,n,s,18,22),p=o.spawnBoss("boss_garmadon",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,this.garmadonId=p.id,v=p}return this.updateBossModeWaves(t,e,i,n,s,o,h,d),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:v}}const f=Math.floor(e/30);f>this.lastEndlessTier&&(this.lastEndlessTier=f,f%2===0&&r.onBanner(`无尽第 ${f+1} 浪：敌潮强度再次提升！`,"#f97316"));let g;if(e>=this.nextEndlessBossAtSec){const v=ac[this.endlessBossCount%ac.length];this.endlessBossCount+=1,this.nextEndlessBossAtSec+=120;const m=1+(this.endlessBossCount-1)*.45,p=this.pickSpawnPoint(i,n,s,18,22),y=o.spawnBoss(v,p.x,p.z,c.enemyHpMult*1.15*m,c.enemyDamageMult*1.2*(1+(this.endlessBossCount-1)*.18),r);y.speed*=c.enemySpeedMult,g=y}return this.updateEndlessWaves(t,f,i,n,s,o,h,d),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:g}}advancePacing(t,e,i,n,s,o,r,l,c){let h=!1;if(this.pacingTimer-=t,this.pacingTimer<=0)if(this.pacingPhase==="normal"){const u=qi[this.tideThemeIndex%qi.length];this.tideThemeIndex+=1,this.activeTideTheme=u.id,this.pacingPhase="tide_warning",this.pacingTimer=3,this.tideBurstDone=!1,r.onPlaySfx("tide_warn"),r.onBanner(`⚠ 3秒后触发【${u.label}】！准备迎战！`,u.color)}else if(this.pacingPhase==="tide_warning"){const u=qi.find(f=>f.id===this.activeTideTheme)??qi[0];this.pacingPhase="tide_active",this.pacingTimer=18,r.onBanner(u.banner,u.color),this.tideBurstDone||(this.tideBurstDone=!0,this.spawnTideFormation(this.activeTideTheme,e,i,n,s,o,l,c))}else this.pacingPhase==="tide_active"?(this.pacingPhase="breather",this.pacingTimer=10,h=!0,r.onBanner("🍵 旋风喘息期！敌潮放缓，吴大师治愈茶碗已送达！","#34d399")):(this.pacingPhase="normal",this.pacingTimer=29);let d=null;if(this.pacingPhase==="tide_warning"){const u=qi.find(f=>f.id===this.activeTideTheme)??qi[0];d={kind:"tide_warning",label:`⚠ 潮汐预警 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else if(this.pacingPhase==="tide_active"){const u=qi.find(f=>f.id===this.activeTideTheme)??qi[0];d={kind:"tide_active",label:`🌊 暗影潮汐 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else this.pacingPhase==="breather"&&(d={kind:"breather",label:"🍵 旋风喘息期 · 恢复整备",timeLeftSec:Math.max(0,this.pacingTimer),color:"#34d399"});return{spawnBreatherHeal:h,hud:d}}spawnTideFormation(t,e,i,n,s,o,r,l){const c=Math.min(1.5,e/600),h=r.enemyHpMult*(1+c*1.9),d=r.enemyDamageMult*(1+c*.75),u=r.enemySpeedMult*l;if(t==="skeleton_ring"){for(let g=0;g<12;g++){const v=g/12*Math.PI*2,m=i+Math.cos(v)*15,p=n+Math.sin(v)*15,y=s.clampToArena(m,p,1.5),x=s.resolveMovement(y.x,y.z,.8),M=o.spawnEnemy(g%4===0?"bone_archer":"skeleton",x.x,x.z,h,d,g===0);M.speed*=u}return}if(t==="serpentine_rush"){const f=Math.random()*Math.PI*2;for(let g=0;g<12;g++){const v=f+(g-5.5)*.14,m=15+g%3*1.8,p=s.clampToArena(i+Math.cos(v)*m,n+Math.sin(v)*m,1.5),y=s.resolveMovement(p.x,p.z,.8),x=o.spawnEnemy("serpentine",y.x,y.z,h,d,g===6);x.speed*=u*1.08}return}for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=s.clampToArena(i+Math.cos(g)*16.5,n+Math.sin(g)*16.5,1.5),m=s.resolveMovement(v.x,v.z,.9),p=f%2===0?"stone_charger":"bone_archer",y=o.spawnEnemy(p,m.x,m.z,h,d,f===0);y.speed*=u}}getPacingSpawnMult(){return this.pacingPhase==="tide_active"?1.68:this.pacingPhase==="breather"?.45:1}pickEnemyByPacingOrDefault(t){if(this.pacingPhase!=="tide_active")return t;const e=Math.random();return this.activeTideTheme==="skeleton_ring"?e<.72?"skeleton":"bone_archer":this.activeTideTheme==="serpentine_rush"?e<.82?"serpentine":"shadow_elite":e<.55?"stone_charger":e<.85?"bone_archer":"skeleton"}updateBossModeWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=this.getPacingSpawnMult(),d=Math.min(1,e/600),u=Math.round((30+d*88)*Math.min(1.4,Math.max(.7,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.15:1));if(this.spawnTimer-=t,this.spawnTimer>0)return;const f=Math.max(.3,1.08-d*.75);if(this.spawnTimer=f/Math.max(.35,c.spawnRateMult*h*r),o.enemies.length>=u)return;const g=e<75?2:e<240?3:e<450?4:5,v=c.enemyHpMult*(1+d*2.2),m=c.enemyDamageMult*(1+d*.85);for(let p=0;p<g&&!(o.enemies.length>=u);p++){const y=this.pickEnemyByPacingOrDefault(this.pickBossModeEnemyKind(e)),x=y!=="shadow_elite"&&e>90&&Math.random()<.05+d*.07,M=this.pickSpawnPoint(i,n,s,17,23),E=o.spawnEnemy(y,M.x,M.z,v,m,x);E.speed*=c.enemySpeedMult*l}}updateEndlessWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=this.getPacingSpawnMult(),d=Math.min(155,Math.round((34+e*6)*Math.min(1.35,Math.max(.75,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.12:1)));if(this.spawnTimer-=t,this.spawnTimer>0)return;const u=Math.max(.22,1*Math.pow(.92,e));if(this.spawnTimer=u/Math.max(.35,c.spawnRateMult*h*r),o.enemies.length>=d)return;const f=Math.min(6,2+Math.floor(e/3)),g=c.enemyHpMult*(1+e*.25+Math.pow(e,1.32)*.038),v=c.enemyDamageMult*(1+e*.1),m=Math.min(1.55,1+e*.025)*c.enemySpeedMult*l;for(let p=0;p<f&&!(o.enemies.length>=d);p++){const y=this.pickEnemyByPacingOrDefault(this.pickEndlessEnemyKind(e)),x=y!=="shadow_elite"&&e>=2&&Math.random()<Math.min(.2,.04+e*.012),M=this.pickSpawnPoint(i,n,s,17,24),E=o.spawnEnemy(y,M.x,M.z,g,v,x);E.speed*=m}}pickBossModeEnemyKind(t){const e=Math.random();return t<40?e<.7?"skeleton":"serpentine":t<105?e<.44?"skeleton":e<.78?"serpentine":"stone_charger":t<220?e<.32?"skeleton":e<.6?"serpentine":e<.8?"stone_charger":"bone_archer":e<.26?"skeleton":e<.5?"serpentine":e<.7?"stone_charger":e<.88?"bone_archer":"shadow_elite"}pickEndlessEnemyKind(t){const e=Math.random();return t<2?e<.6?"skeleton":"serpentine":t<4?e<.4?"skeleton":e<.7?"serpentine":e<.88?"stone_charger":"bone_archer":e<.25?"skeleton":e<.48?"serpentine":e<.68?"stone_charger":e<.86?"bone_archer":"shadow_elite"}pickSpawnPoint(t,e,i,n,s){for(let r=0;r<5;r++){const l=Math.random()*Math.PI*2,c=n+Math.random()*(s-n),h=t+Math.cos(l)*c,d=e+Math.sin(l)*c,u=i.clampToArena(h,d,2),f=i.resolveMovement(u.x,u.z,1);if((f.x-t)*(f.x-t)+(f.z-e)*(f.z-e)>=121)return f}const o=i.clampToArena(t+(t>0?-n:n),e+(e>0?-n:n),2);return i.resolveMovement(o.x,o.z,1)}}class dg{constructor(t=document.body){_(this,"container");_(this,"pressedKeys",new Set);_(this,"dashPressed",!1);_(this,"spinjitzuPressed",!1);_(this,"interactPressed",!1);_(this,"toggleMapPressed",!1);_(this,"togglePausePressed",!1);_(this,"pickCardIndex",null);_(this,"rerollPressed",!1);_(this,"zoomDelta",0);_(this,"resetZoomPressed",!1);_(this,"lastPinchDist",null);_(this,"touchMode","auto");_(this,"activeTouchDetected",!1);_(this,"inGame",!1);_(this,"joyPointerId",null);_(this,"joyMoveX",0);_(this,"joyMoveZ",0);_(this,"joyOriginX",0);_(this,"joyOriginY",0);_(this,"touchLayer");_(this,"joyBase");_(this,"joyStick");_(this,"btnDash");_(this,"btnSpin");_(this,"btnInteract");_(this,"btnMap");_(this,"btnPause");_(this,"disposed",!1);_(this,"onKeyDown",t=>{const e=t.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const i=t.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")){e==="Escape"&&i.blur();return}if(this.pressedKeys.add(e),this.activeTouchDetected&&this.touchMode==="auto"&&(this.activeTouchDetected=!1,this.updateTouchVisibility()),!t.repeat)switch(e){case"Space":case"ShiftLeft":case"ShiftRight":this.dashPressed=!0;break;case"KeyQ":this.spinjitzuPressed=!0;break;case"KeyE":this.interactPressed=!0;break;case"Tab":this.toggleMapPressed=!0;break;case"Escape":case"KeyP":this.togglePausePressed=!0;break;case"Digit1":case"Numpad1":this.pickCardIndex=0;break;case"Digit2":case"Numpad2":this.pickCardIndex=1;break;case"Digit3":case"Numpad3":this.pickCardIndex=2;break;case"KeyR":this.rerollPressed=!0;break;case"Equal":case"NumpadAdd":this.zoomDelta-=.14;break;case"Minus":case"NumpadSubtract":this.zoomDelta+=.14;break;case"Digit0":case"Numpad0":this.resetZoomPressed=!0;break}});_(this,"onKeyUp",t=>{this.pressedKeys.delete(t.code)});_(this,"onWindowBlur",()=>{this.pressedKeys.clear(),this.resetJoystick()});_(this,"onWheel",t=>{const e=t.target;if(e&&e.closest(".modal-scrollable"))return;const i=Math.sign(t.deltaY);i!==0&&(this.zoomDelta+=i*.08)});_(this,"onTouchPinchStart",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1];this.lastPinchDist=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY)});_(this,"onTouchPinchMove",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1],n=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY);if(this.lastPinchDist!==null&&n>10){const s=n-this.lastPinchDist;Math.abs(s)>1.5&&(this.zoomDelta-=s*.0055)}this.lastPinchDist=n});_(this,"onTouchPinchEnd",t=>{t.touches.length<2&&(this.lastPinchDist=null)});_(this,"onGlobalPointerDown",t=>{this.touchMode==="auto"&&(t.pointerType==="touch"?this.activeTouchDetected||(this.activeTouchDetected=!0,this.updateTouchVisibility()):t.pointerType==="mouse"&&this.activeTouchDetected&&(this.activeTouchDetected=!1,this.updateTouchVisibility()))});this.container=t,this.touchLayer=document.createElement("div"),this.touchLayer.className="touch-controls-layer hidden",this.joyBase=document.createElement("div"),this.joyBase.className="touch-joystick-base",this.joyStick=document.createElement("div"),this.joyStick.className="touch-joystick-knob",this.joyBase.appendChild(this.joyStick);const e=document.createElement("div");e.className="touch-action-cluster",this.btnInteract=this.createTouchButton("touch-btn touch-btn-interact","E","互动"),this.btnDash=this.createTouchButton("touch-btn touch-btn-dash","⚡","瞬步"),this.btnSpin=this.createTouchButton("touch-btn touch-btn-spin","旋","旋风"),e.appendChild(this.btnInteract),e.appendChild(this.btnDash),e.appendChild(this.btnSpin);const i=document.createElement("div");i.className="touch-util-cluster",this.btnMap=this.createTouchButton("touch-util-btn","图",""),this.btnPause=this.createTouchButton("touch-util-btn","停",""),i.appendChild(this.btnMap),i.appendChild(this.btnPause),this.touchLayer.appendChild(this.joyBase),this.touchLayer.appendChild(e),this.touchLayer.appendChild(i),this.container.appendChild(this.touchLayer),this.bindDesktopEvents(),this.bindTouchEvents(),this.updateTouchVisibility()}setTouchMode(t){this.touchMode=t,this.updateTouchVisibility()}setInGame(t){this.inGame=t,t||this.resetJoystick(),this.updateTouchVisibility()}setTouchButtonHints(t,e){this.btnSpin.classList.toggle("is-ready",t),this.btnInteract.classList.toggle("is-ready",e)}consumeInput(){let t=0,e=0;(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&(t-=1),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&(t+=1),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&(e-=1),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&(e+=1),(Math.abs(this.joyMoveX)>.01||Math.abs(this.joyMoveZ)>.01)&&(t+=this.joyMoveX,e+=this.joyMoveZ);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const n={moveX:t,moveZ:e,dashPressed:this.dashPressed,spinjitzuPressed:this.spinjitzuPressed,interactPressed:this.interactPressed,toggleMapPressed:this.toggleMapPressed,togglePausePressed:this.togglePausePressed,pickCardIndex:this.pickCardIndex,rerollPressed:this.rerollPressed,zoomDelta:this.zoomDelta,resetZoomPressed:this.resetZoomPressed};return this.dashPressed=!1,this.spinjitzuPressed=!1,this.interactPressed=!1,this.toggleMapPressed=!1,this.togglePausePressed=!1,this.pickCardIndex=null,this.rerollPressed=!1,this.zoomDelta=0,this.resetZoomPressed=!1,n}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointerdown",this.onGlobalPointerDown),window.removeEventListener("touchstart",this.onTouchPinchStart),window.removeEventListener("touchmove",this.onTouchPinchMove),window.removeEventListener("touchend",this.onTouchPinchEnd),window.removeEventListener("touchcancel",this.onTouchPinchEnd),this.container.classList.remove("has-touch-controls"),this.touchLayer.remove())}bindDesktopEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("pointerdown",this.onGlobalPointerDown,{passive:!0}),window.addEventListener("touchstart",this.onTouchPinchStart,{passive:!0}),window.addEventListener("touchmove",this.onTouchPinchMove,{passive:!0}),window.addEventListener("touchend",this.onTouchPinchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onTouchPinchEnd,{passive:!0})}createTouchButton(t,e,i){const n=document.createElement("button");n.type="button",n.className=t;const s=document.createElement("span");if(s.className="touch-btn-icon",s.textContent=e,n.appendChild(s),i){const o=document.createElement("span");o.className="touch-btn-label",o.textContent=i,n.appendChild(o)}return n}bindTouchEvents(){this.joyBase.addEventListener("pointerdown",n=>{if(this.joyPointerId!==null)return;n.preventDefault(),this.joyPointerId=n.pointerId,this.joyBase.setPointerCapture(n.pointerId);const s=this.joyBase.getBoundingClientRect();this.joyOriginX=s.left+s.width/2,this.joyOriginY=s.top+s.height/2,this.joyBase.classList.add("is-active"),this.updateJoystickFromPoint(n.clientX,n.clientY,46)}),this.joyBase.addEventListener("pointermove",n=>{n.pointerId===this.joyPointerId&&(n.preventDefault(),this.updateJoystickFromPoint(n.clientX,n.clientY,46))});const e=n=>{n.pointerId===this.joyPointerId&&this.resetJoystick()};this.joyBase.addEventListener("pointerup",e),this.joyBase.addEventListener("pointercancel",e);const i=(n,s)=>{n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),n.classList.add("is-pressed"),s()});const o=()=>{n.classList.remove("is-pressed")};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o)};i(this.btnDash,()=>{this.dashPressed=!0}),i(this.btnSpin,()=>{this.spinjitzuPressed=!0}),i(this.btnInteract,()=>{this.interactPressed=!0}),i(this.btnMap,()=>{this.toggleMapPressed=!0}),i(this.btnPause,()=>{this.togglePausePressed=!0})}updateJoystickFromPoint(t,e,i){const n=t-this.joyOriginX,s=e-this.joyOriginY,o=Math.hypot(n,s),r=Math.min(o,i),l=Math.atan2(s,n),c=Math.cos(l)*r,h=Math.sin(l)*r;this.joyStick.style.transform=`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px)`;const d=r/i;if(d<.12)this.joyMoveX=0,this.joyMoveZ=0;else{const u=(d-.12)/.88;this.joyMoveX=Math.cos(l)*u,this.joyMoveZ=Math.sin(l)*u}}resetJoystick(){this.joyPointerId=null,this.joyMoveX=0,this.joyMoveZ=0,this.joyBase.classList.remove("is-active"),this.joyStick.style.transform="translate(0px, 0px)"}isTouchEnabled(){if(this.touchMode==="on")return!0;if(this.touchMode==="off"||typeof window>"u")return!1;if(this.activeTouchDetected)return!0;const t=window.matchMedia?window.matchMedia("(pointer: coarse)").matches:!1,e=window.matchMedia?window.matchMedia("(any-pointer: fine)").matches:!1;return t&&!e}updateTouchVisibility(){const t=this.inGame&&this.isTouchEnabled();this.touchLayer.classList.toggle("hidden",!t),this.container.classList.toggle("has-touch-controls",t)}}function qe(a,t,e){return Math.max(t,Math.min(e,a))}function ug(){return{studs:sa.studs,talents:{...sa.talents},settings:{...ur},customDifficulty:{...gi},records:{boss_10m:{...sa.records.boss_10m},endless:{...sa.records.endless}}}}class fg{constructor(t=R0){_(this,"storageKey");this.storageKey=t}load(){const t=ug();if(typeof window>"u"||!window.localStorage)return t;try{const e=window.localStorage.getItem(this.storageKey);if(!e)return t;const i=JSON.parse(e);if(!i||typeof i!="object")return t;const n=i;if(typeof n.studs=="number"&&Number.isFinite(n.studs)&&n.studs>=0&&(t.studs=Math.floor(n.studs)),n.talents&&typeof n.talents=="object"){const s=n.talents;Object.keys(t.talents).forEach(o=>{const r=s[o];typeof r=="number"&&Number.isFinite(r)&&(t.talents[o]=qe(Math.floor(r),0,mi[o].maxLevel))})}if(n.settings&&typeof n.settings=="object"){const s=n.settings;t.settings=this.sanitizeSettings(s)}if(n.customDifficulty&&typeof n.customDifficulty=="object"){const s=n.customDifficulty;t.customDifficulty=this.sanitizeCustomDifficulty(s)}if(n.records&&typeof n.records=="object"){const s=n.records;["boss_10m","endless"].forEach(o=>{const r=s[o];r&&typeof r=="object"&&(t.records[o]=this.sanitizeRecord(r))})}return t}catch{return t}}save(t){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(this.storageKey,JSON.stringify(t))}catch{}}upgradeTalent(t,e){const i=mi[e],n=t.talents[e]??0;if(n>=i.maxLevel)return t;const s=fr(e,n);if(t.studs<s)return t;const o={...t,studs:t.studs-s,talents:{...t.talents,[e]:n+1}};return this.save(o),o}refundAllTalents(t){let e=0;const i={hp:0,attack:0,magnet:0,speed:0,revive:0};if(Object.keys(mi).forEach(s=>{const o=qe(t.talents[s]??0,0,mi[s].maxLevel);for(let r=0;r<o;r++)e+=fr(s,r)}),e===0)return t;const n={...t,studs:t.studs+e,talents:i};return this.save(n),n}recordRun(t,e){const i=t.records[e.mode]??{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},n={bestTimeSec:Math.max(i.bestTimeSec,Math.floor(e.elapsedSec)),bestKills:Math.max(i.bestKills,e.kills),bestCombo:Math.max(i.bestCombo,e.maxCombo),clearedCount:i.clearedCount+(e.victory?1:0)},s={...t,studs:t.studs+Math.max(0,Math.floor(e.studsEarned)),records:{...t.records,[e.mode]:n}};return this.save(s),s}updateSettings(t,e){const i=e.quality??t.settings.quality??ur.quality,n={...t.settings,...e,quality:i,bloomEnabled:e.bloomEnabled??(i===t.settings.quality?t.settings.bloomEnabled:void 0)??i==="high",sfxVolume:qe(e.sfxVolume??t.settings.sfxVolume,0,1),bgmVolume:qe(e.bgmVolume??t.settings.bgmVolume,0,1),cameraDistance:qe(e.cameraDistance??t.settings.cameraDistance,hr,dr),flowDirectorEnabled:e.flowDirectorEnabled??t.settings.flowDirectorEnabled??!0,cinematicsEnabled:e.cinematicsEnabled??t.settings.cinematicsEnabled??!0},s={...t,settings:n};return this.save(s),s}updateCustomDifficulty(t,e){const i=t.customDifficulty??gi,n={enemyHpMult:Number(qe(e.enemyHpMult??i.enemyHpMult,.5,3).toFixed(2)),enemyDamageMult:Number(qe(e.enemyDamageMult??i.enemyDamageMult,.5,3).toFixed(2)),enemySpeedMult:Number(qe(e.enemySpeedMult??i.enemySpeedMult,.7,1.8).toFixed(2)),spawnRateMult:Number(qe(e.spawnRateMult??i.spawnRateMult,.5,2.5).toFixed(2))},s={...t,customDifficulty:n};return this.save(s),s}resetCustomDifficulty(t){const e={...t,customDifficulty:{...gi}};return this.save(e),e}sanitizeSettings(t){const e=ur,i=t.quality==="low"||t.quality==="high"?t.quality:e.quality,n=typeof t.sfxVolume=="number"&&Number.isFinite(t.sfxVolume)?qe(t.sfxVolume,0,1):e.sfxVolume,s=typeof t.bgmVolume=="number"&&Number.isFinite(t.bgmVolume)?qe(t.bgmVolume,0,1):e.bgmVolume,o=typeof t.cameraDistance=="number"&&Number.isFinite(t.cameraDistance)?qe(t.cameraDistance,hr,dr):e.cameraDistance;return{sfxVolume:n,bgmVolume:s,showDamageNumbers:typeof t.showDamageNumbers=="boolean"?t.showDamageNumbers:e.showDamageNumbers,screenShake:typeof t.screenShake=="boolean"?t.screenShake:e.screenShake,cameraDistance:o,quality:i,bloomEnabled:typeof t.bloomEnabled=="boolean"?t.bloomEnabled:i==="high",showTouchControls:t.showTouchControls==="auto"||t.showTouchControls==="on"||t.showTouchControls==="off"?t.showTouchControls:e.showTouchControls,flowDirectorEnabled:typeof t.flowDirectorEnabled=="boolean"?t.flowDirectorEnabled:e.flowDirectorEnabled,cinematicsEnabled:typeof t.cinematicsEnabled=="boolean"?t.cinematicsEnabled:e.cinematicsEnabled}}sanitizeCustomDifficulty(t){const e=gi,i=(n,s,o,r)=>typeof n=="number"&&Number.isFinite(n)?Number(qe(n,s,o).toFixed(2)):r;return{enemyHpMult:i(t.enemyHpMult,.5,3,e.enemyHpMult),enemyDamageMult:i(t.enemyDamageMult,.5,3,e.enemyDamageMult),enemySpeedMult:i(t.enemySpeedMult,.7,1.8,e.enemySpeedMult),spawnRateMult:i(t.spawnRateMult,.5,2.5,e.spawnRateMult)}}sanitizeRecord(t){const e=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?Math.floor(i):0;return{bestTimeSec:e(t.bestTimeSec),bestKills:e(t.bestKills),bestCombo:e(t.bestCombo),clearedCount:e(t.clearedCount)}}}const we="#343849",cn="#bdb3a3",_e="#ffb733",di="#be3024",Ce="#641f26",xo="#653123",da=Math.PI/2;class xe{constructor(){_(this,"parts",[])}add(t,e,i,n,s,o,r,l=0,c=0,h=0){const d=new oe().makeRotationFromEuler(new ci(h,l,c,"YXZ"));d.scale(new I(s,o,r)),d.setPosition(e,i,n),this.parts.push({matrix:d,color:new zt(t)})}mount(t,e,i,n=!1){const s=new Cr(e,i,this.parts.length);return this.parts.forEach(({matrix:o,color:r},l)=>{s.setMatrixAt(l,o),s.setColorAt(l,r)}),s.castShadow=n,s.receiveShadow=!0,t.add(s),this.parts.length=0,s}}function Mo(a){const t=new Dt,e=t.getAttribute("position");for(let i=0;i<e.count;i++){if(e.getY(i)<0)continue;const n=e.getX(i),s=e.getZ(i);a==="cap"?e.setXYZ(i,n*.62,.5,s*.62):(a==="slope"?s>0:n>0||s<0)&&e.setY(i,-.24)}return t.computeVertexNormals(),t}class pg{constructor(t){_(this,"worldSize",Qi);_(this,"scene");_(this,"root",new Ft);_(this,"sunLight");_(this,"hemiLight");_(this,"fillLight");_(this,"circleColliders",[]);_(this,"boxColliders",[]);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"box",this.trackGeo(new Dt));_(this,"round",this.trackGeo(new Lt(.5,.5,1,10)));_(this,"cap",this.trackGeo(Mo("cap")));_(this,"plastic",this.makeStdMat({roughness:.34,metalness:.06}));_(this,"lampPlastic",this.makeStdMat({roughness:.35,metalness:.04,emissive:"#ff962a",emissiveIntensity:.38}));_(this,"masonry",new xe);_(this,"trim",new xe);_(this,"studs",new xe);_(this,"caps",new xe);_(this,"dojoRoofGroup",new Ft);_(this,"dojoRoofMats",[]);_(this,"roofCasters",[]);_(this,"dojoRoofOpacity",1);_(this,"sakuraCanopies",[]);_(this,"distantLanterns",[]);_(this,"frontLanternCount",0);_(this,"lanternParts",[]);_(this,"sakuraPetals",[]);_(this,"waterMesh",null);_(this,"waterTex",null);_(this,"elapsed",0);this.scene=t,this.root.name="LegoWorldRoot",this.scene.add(this.root),this.scene.background=new zt("#dbeafe"),this.scene.fog=new bs("#fef3c7",.002),this.hemiLight=new p0("#fffbeb","#475569",.9),this.root.add(this.hemiLight),this.sunLight=new $l("#fff1d0",2.05),this.sunLight.position.set(34,48,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=175;const e=54;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.root.add(this.sunLight),this.root.add(this.sunLight.target),this.fillLight=new $l("#93c5fd",.45),this.fillLight.position.set(-28,22,-24),this.root.add(this.fillLight),this.buildGroundAndZones(),this.buildArenaFence(),this.buildCenterDojo(),this.buildSakuraAlley(),this.masonry.mount(this.root,this.box,this.plastic,!0),this.trim.mount(this.root,this.box,this.plastic),this.studs.mount(this.root,this.round,this.plastic),this.caps.mount(this.root,this.cap,this.plastic),this.buildForgeQuarter(),this.buildBellCourtyard(),this.buildNoodleMarket(),this.buildNinjagoHarbor()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}makeStdMat(t){return this.trackMat(new qt(t))}addBoxProp(t,e,i,n,s,o,r,l,c=!1){const h=new F(this.trackGeo(new Dt(e,i,n)),l);return h.position.set(s,o,r),h.castShadow=!0,h.receiveShadow=!0,t.add(h),c&&this.addBoxCollider(s,r,e,n),h}addBoxCollider(t,e,i,n){this.boxColliders.push({minX:t-i*.5,maxX:t+i*.5,minZ:e-n*.5,maxZ:e+n*.5})}buildGroundAndZones(){const t=this.trackGeo(new Ge(Qi,Qi)),e=this.makeStdMat({map:oa("base_stone","#475569","#94a3b8",32,32),roughness:.78}),i=new F(t,e);i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,this.root.add(i);const n=(h,d,u,f,g,v,m,p,y,x=.016,M=-1)=>{const E=this.makeStdMat({map:oa(h,v,m,p,y),roughness:.72,polygonOffset:!0,polygonOffsetFactor:M,polygonOffsetUnits:M}),C=new F(this.trackGeo(new Ge(d,u)),E);C.rotation.x=-Math.PI*.5,C.position.set(f,x,g),C.receiveShadow=!0,this.root.add(C)};n("sakura",160,56,0,-52,"#4c3549","#f472b6",24,9),n("forge",56,48,-52,0,"#4a2f2b","#fb7185",9,8),n("bell",56,48,52,0,"#28453b","#34d399",9,8),n("noodle",80,56,-40,52,"#4d3b2c","#fb923c",13,9),n("harbor",80,56,40,52,"#2d4152","#38bdf8",13,9),n("dojo",48,48,0,0,"#57534e","#f59e0b",10,10,.03,-2);const s=this.makeStdMat({map:oa("road","#78716c","#e7e5e4",2,24),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o=new F(this.trackGeo(new Ge(8.5,152)),s);o.rotation.x=-Math.PI*.5,o.position.set(0,.045,0),o.receiveShadow=!0;const r=this.makeStdMat({map:oa("road_ew","#78716c","#e7e5e4",11,2),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new F(this.trackGeo(new Ge(71.75,8.5)),r);l.rotation.x=-Math.PI*.5,l.position.set(-40.125,.045,0),l.receiveShadow=!0;const c=new F(this.trackGeo(new Ge(71.75,8.5)),r);c.rotation.x=-Math.PI*.5,c.position.set(40.125,.045,0),c.receiveShadow=!0,this.root.add(o,l,c),this.buildPaving()}buildPaving(){const t=new xe,e=(r,l,c,h,d,u,f,g)=>{const v=(l-r)/u,m=(h-c)/f;for(let p=0;p<f;p++)for(let y=0;y<u+p%2;y++){const x=r+(y-p%2/2)*v,M=Math.max(r,x),E=Math.min(l,x+v),C=g[(p*7+y*3+p*y)%g.length];t.add(C,(M+E)/2,d/2,c+(p+.5)*m,E-M,d,m)}},i=["#91867d","#968b80","#8c8278","#928881","#998f86"],n=["#966372","#8c5b6d","#945f70","#885969","#916172"],s=["#f4d6aa","#ffe2b7","#f6dab2","#f8deb9","#f0d2a7"];for(const[r,l]of[[-24,-4.25],[4.25,24]])e(r,l,-24,-4.25,.064,6,12,i),e(r,l,4.25,24,.064,6,12,i),e(r,l,-60,-24,.064,6,22,n);e(-4.25,4.25,-60,-10.2,.08,3,34,s),e(-11,11,-11,11,.135,7,14,["#b56636","#ae5c31","#bf703a","#b96432"]);const o=(60-12.14)/24;for(const r of[-1,1])for(let l=0;l<24;l++){const c=-60+o*(l+.5);t.add(l%2?we:"#404659",r*4.5,.06,c,.5,.12,o),l%4===0&&this.studs.add("#758095",r*4.5,.152,c,.23,.07,.23)}for(let r=0;r<4;r++){const l=r*da,c=Math.sin(l),h=Math.cos(l);for(const[d,u,f,g]of[[11.78,.48,.1,"#bcb19e"],[11.49,.1,.125,"#706866"],[11.22,.44,.125,"#ded0b9"],[12.08,.12,.1,we],[10.84,.32,.16,Ce]])for(let v=-2;v<=2;v++){const m=v*2.08;t.add(g,h*m+c*d,f/2,h*d-c*m,2.08,f,u,l)}for(const d of[-4.93,-4.52,4.52,4.93])this.studs.add(cn,h*d+c*11.24,.158,h*11.24-c*d,.22,.07,.22)}t.mount(this.root,this.box,this.makeStdMat({map:Z0(),roughness:.37,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}))}buildArenaFence(){const t=this.makeStdMat({color:"#334155",roughness:.4,metalness:.6}),e=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.75}),i=this.trackGeo(new Dt(16,.26,.28)),n=this.trackGeo(new Lt(.32,.36,2.2,8)),s=this.trackGeo(new Lt(.22,.22,.14,8)),o=Qn-.8,r=16,l=(c,h)=>{for(let d=-o;d<=o;d+=r){const u=c?d:h,f=c?h:d,g=new F(n,t);g.position.set(u,1.1,f),g.castShadow=!0;const v=new F(s,e);if(v.position.set(u,2.26,f),this.root.add(g,v),d<o)for(const m of[.7,1.45]){const p=new F(i,t);p.position.set(c?u+r*.5:h,m,c?h:f+r*.5),c||(p.rotation.y=Math.PI*.5),p.castShadow=!0,this.root.add(p)}}};l(!0,-o),l(!0,o),l(!1,-o),l(!1,o)}buildCenterDojo(){const t=new Ft;this.root.add(t);const e=this.makeStdMat({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.22,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),i=new F(this.trackGeo(new Cs(2.6,3.2,24)),e);i.rotation.x=-Math.PI*.5,i.position.set(0,.142,0),t.add(i);for(let s=0;s<24;s++){const o=(s+.5)*Math.PI/12;this.trim.add(s%3?we:_e,Math.sin(o)*3.46,.145,Math.cos(o)*3.46,.82,.028,.43,o)}const n=new xe;for(const[s,o]of[[-10.2,-10.2],[10.2,-10.2],[-10.2,10.2],[10.2,10.2]]){const r=Math.sign(s),l=Math.sign(o);this.circleColliders.push({x:s,z:o,r:.85}),this.addBoxCollider(s-r*2.1,o,4.2,.9),this.addBoxCollider(s,o-l*2.1,.9,4.2),this.buildWall(s,o,-r,0),this.buildWall(s,o,0,-l),n.add("#d93724",s,2.6,o,1.24,5.2,1.24),this.masonry.add(we,s,.3,o,1.5,.34,1.5),this.trim.add(cn,s,.55,o,1.4,.16,1.4),this.studs.add(_e,s,.71,o,1.31,.16,1.31),this.studs.add(_e,s,4.34,o,1.31,.18,1.31),this.masonry.add(Ce,s,4.57,o,1.46,.28,1.46),this.masonry.add(di,s,4.82,o,2.5,.22,1.32),this.masonry.add(Ce,s,5.04,o,1.46,.22,2.6)}n.mount(t,this.trackGeo(new Lt(.55/1.24,.5,1,12)),this.plastic,!0),this.buildStoneLamps(),this.buildDojoRoof(),t.add(this.dojoRoofGroup)}buildWall(t,e,i,n){const s=i?0:da;this.masonry.add("#442529",t+i*2.3,1.96,e+n*2.3,3.72,3.6,.8,s);const o=(r,l,c,h,d)=>{for(let u=0;u<3+r%2;u++){const f=(u-.5*(r%2))*1.4,g=Math.max(.45,f),v=Math.min(4.2,f+1.4),m=(g+v)/2,p=d===di&&(r+u)%3===0?"#d33d29":d;this.masonry.add(p,t+i*m,l,e+n*m,v-g-.024,c-.015,h,s)}};o(0,.38,.5,.96,we);for(let r=0;r<6;r++)o(r+1,.855+r*.45,.45,.9,r===0||r===5?cn:di);o(7,3.45,.24,1.04,Ce),o(8,3.685,.23,1.19,we);for(const r of[1.05,1.52,3.85])(e!==-10.2||!i||r<3)&&this.studs.add("#515566",t+i*r,3.85,e+n*r,.31,.13,.31)}buildStoneLamps(){const t=new xe;for(const[e,i]of[[-17,-17],[17,-17],[-17,17],[17,17]]){this.circleColliders.push({x:e,z:i,r:.75}),this.masonry.add(we,e,.21,i,1.35,.3,1.35),this.caps.add(cn,e,.5,i,1.24,.28,1.24),this.masonry.add("#968f87",e,1.32,i,.68,1.36,.68),this.trim.add(we,e,2.08,i,.93,.16,.93),this.trim.add(cn,e,2.26,i,1.27,.2,1.27),t.add("#ffe4a1",e,2.76,i,.63,.77,.63);for(const n of[-.47,.47])for(const s of[-.47,.47])this.trim.add(we,e+n,2.76,i+s,.13,.8,.13);this.trim.add("#625e61",e,3.23,i,1.5,.14,1.5),this.caps.add(we,e,3.47,i,1.5,.34,1.5),this.caps.add(cn,e,3.74,i,.72,.2,.72),this.studs.add(_e,e,3.92,i,.31,.16,.31)}t.mount(this.root,this.box,this.lampPlastic)}buildDojoRoof(){const t=this.makeStdMat({roughness:.33,metalness:.06,transparent:!0,opacity:1});this.dojoRoofMats.push(t);const e=new xe,i=new xe,n=new xe,s=new xe;for(const r of[-1,1])e.add(di,6.6*r,4.18,-10.2,.78,.76,.84),e.add(Ce,6.6*r,4.45,-10.92,1.12,.22,2.5),s.add(_e,6.6*r,4.08,-10.2,.88,.14,.95);e.add(Ce,0,4.78,-10.2,15,.44,.83),e.add(di,0,4.76,-12,15.6,.4,.57),s.add(_e,0,4.6,-12.31,15.7,.08,.09);for(let r=-7;r<=7;r++)i.add(r%2?di:"#ae2625",r,5.11,-12.72,.986,.4,1.66,Math.PI);s.add(we,0,4.87,-12.41,2.65,.58,.24);for(let r=-1;r<=1;r++)s.add(_e,r*.61,4.87,-12.56,.3,.3,.1,0,Math.PI/4);const o=(r,l,c,h)=>{for(let u=0;u<4;u++){const f=u*da,g=Math.sin(f),v=Math.cos(f),m=r-.21;e.add(Ce,g*m,l-.1,v*m,2*r-.43,.24,.42,f),s.add(_e,g*r,l-.03,v*r,r*2,.1,.08,f);const p=f+Math.PI/4,y=x=>[x*(v+g),x*(v-g)];for(let x=0;x<c;x++){const M=r-(x+1)*h,E=M+h/2,C=l+.55*x,A=Math.ceil(2*M/1.06),R=2*M/A;for(let D=0;D<A;D++){const O=(D+.5)*R-M,H=(x+D)%3===0?"#cb3325":"#af2522";i.add(H,v*O+g*E,C+.36,v*E-g*O,R-.012,.72,h,f)}const[w,b]=y(E);n.add(di,w,C+.36,b,h,.72,h,f-da),s.add(Ce,w,C+.55,b,.42,.25,h*Math.SQRT2,p,0,Math.atan(.55/(h*Math.SQRT2)))}for(let x=0;x<4;x++){const[M,E]=y(r-.52+.31*x);s.add(x===3?_e:Ce,M,l+.46+x*x*.07,E,.5,.32,.55,p,0,-x*.25)}}};o(12.5,5.15,4,1.5),e.add(Ce,0,7.63,0,13.04,.62,13.04),s.add(_e,0,7.73,0,13.22,.12,13.22),o(7.65,7.94,5,1.4),e.add(Ce,0,10.79,0,1.34,.36,1.34),s.add(_e,0,11.06,0,1.68,.2,1.68),s.add("#e48216",0,11.38,0,.93,.44,.93,Math.PI/4),s.add(_e,0,11.8,0,.76,.76,.76,Math.PI/4,Math.PI/4),s.add("#ffe08a",0,12.43,0,.22,.4,.22),this.roofCasters.push(e.mount(this.dojoRoofGroup,this.box,t,!0),i.mount(this.dojoRoofGroup,this.trackGeo(Mo("slope")),t,!0),n.mount(this.dojoRoofGroup,this.trackGeo(Mo("hip")),t,!0)),s.mount(this.dojoRoofGroup,this.box,t)}buildSakuraAlley(){const t=new Ft;this.root.add(t);const e=this.makeStdMat({color:"#5c3a21",roughness:.75}),i=this.makeStdMat({color:"#f9a8d4",roughness:.55}),n=this.makeStdMat({color:"#f472b6",roughness:.55}),s=this.makeStdMat({color:"#b91c1c",roughness:.4}),o=this.makeStdMat({color:"#fef08a",emissive:"#f97316",emissiveIntensity:.75}),r=[[-18,-38],[18,-38],[-32,-52],[32,-52],[-52,-38],[52,-38],[-56,-64],[56,-64],[-22,-68],[22,-68]],l=this.trackGeo(new Lt(.42,.58,3.2,8)),c=this.trackGeo(new Dt(3.8,1.6,3.8)),h=this.trackGeo(new Dt(2.6,1.4,2.6)),d=this.trackGeo(new Dt(.28,.06,.28));r.forEach(([M,E],C)=>{const A=new Ft;A.position.set(M,0,E);const R=new F(l,e);R.position.y=1.6,R.castShadow=!0;const w=new Ft;w.position.y=3.6;const b=new F(c,i),D=new F(h,n);D.position.y=1.15,b.castShadow=!0,D.castShadow=!0,w.add(b,D),this.sakuraCanopies.push(w),A.add(R,w),t.add(A),this.circleColliders.push({x:M,z:E,r:.8});const O=new F(d,n);O.position.set(M,2.5,E),t.add(O),this.sakuraPetals.push({mesh:O,baseX:M,baseZ:E,phase:C*1.1})});const u=[[-9,-34],[9,-34],[-12,-54],[12,-54],[-38,-32],[38,-32]],f=this.trackGeo(new Lt(.18,.24,3.6,8)),g=this.trackGeo(new Lt(.45,.45,.72,8)),v=new xe,m=new xe,p=new xe,y=new xe,x=new xe;for(const[M,E]of u){if(this.circleColliders.push({x:M,z:E,r:.45}),Math.abs(M)>12){const R=new F(f,s);R.position.set(M,1.8,E),R.castShadow=!0;const w=new F(g,o);w.position.set(M,3.85,E),t.add(R,w),this.distantLanterns.push(w);continue}const C=-Math.sign(M),A=M+C*1.49;this.masonry.add(we,M,.22,E,.88,.32,.88),this.caps.add(cn,M,.52,E,.83,.28,.83),v.add(di,M,2.78,E,.41,4.26,.41);for(const R of[.8,3.67,4.64])this.studs.add(Ce,M,R,E,.55,.24,.55),this.studs.add(_e,M,R,E,.57,.09,.57),this.trim.add(we,M,R,E+.25,.16,.19,.13);this.trim.add(xo,M+.73*C,4.74,E,2.24,.24,.28),this.trim.add(Ce,M+.5*C,4.15,E,1.47,.16,.18,0,C*.81),this.caps.add(_e,M,5,E,.58,.2,.58),this.trim.add(we,A,4.49,E,.09,.39,.09),this.frontLanternCount++;for(const R of[-1,0,1]){const w=R===0?.92:.81;p.add("#ffb85b",A,3.85+R*.21,E,w,.2,w)}for(const R of[-1,1])m.add(di,A,3.85+R*.105,E,.94,.03,.94),m.add(Ce,A,3.85+R*.35,E,.77,.09,.77),m.add(_e,A,3.85+R*.409,E,.54,.03,.54);y.add(we,A,4.34,E,1.06,.2,1.06),m.add(di,A,3.3,E,.14,.28,.14),m.add(_e,A,3.17,E,.21,.08,.21)}v.mount(t,this.round,this.plastic,!0);for(const M of[m.mount(t,this.round,this.plastic),p.mount(t,this.round,this.lampPlastic),y.mount(t,this.cap,this.plastic)]){M.instanceMatrix.setUsage(va),M.computeBoundingSphere(),M.boundingSphere&&(M.boundingSphere.radius+=.06);const E=Array.from({length:M.count/this.frontLanternCount},(C,A)=>M.instanceMatrix.array[A*16+13]);this.lanternParts.push({mesh:M,heights:E})}this.buildCrate(-6.65,-13.6),this.buildCrate(-8.03,-13.6),this.buildCrate(10.17,-34),this.buildCrate(-15.59,-17),this.buildSign(6.98,-13.6,x),this.buildSign(-9,-32.85,x),x.mount(t,this.trackGeo(new Ge),this.makeStdMat({map:K0(),roughness:.35,metalness:.05}))}buildCrate(t,e){this.trim.add(xo,t,.6,e,1.14,1.08,1.14);for(let i=0;i<4;i++)this.trim.add(i%2?"#b46630":"#c77b3d",t,.215+i*.25,e,1.19,.226,1.19);for(const i of[-1,1])for(const n of[-1,1]){const s=t+i*.535,o=e+n*.535;this.trim.add("#884520",s,.61,o,.18,1.08,.18);for(const r of[.2,1.03])this.trim.add(we,s,r,o,.22,.18,.22);this.studs.add(_e,t+i*.32,1.35,e+n*.32,.15,.07,.15)}this.caps.add("#e2984d",t,1.23,e,1.31,.18,1.31);for(const i of[-1,1])this.trim.add("#804323",t,.63,e+i*.6,1.23,.14,.07,0,i*.71)}buildSign(t,e,i){for(const n of[-1,1]){const s=t+n*.96;this.trim.add(we,s,.23,e,.48,.34,.48),this.trim.add(xo,s,1.38,e,.24,2,.24);for(const o of[1.26,2.06])this.trim.add(_e,s,o,e,.32,.14,.32),this.trim.add(Ce,s,o,e+.21,.17,.23,.15)}this.trim.add(Ce,t,1.66,e+.18,2.3,.99,.15),i.add("#ffffff",t,1.66,e+.263,2.16,.81,1),this.trim.add(_e,t,2.32,e,2.67,.1,.87);for(let n=-2;n<=2;n++)this.caps.add(n%2?we:"#474a5c",t+n*.55,2.51,e,.545,.28,1.04);this.trim.add(Ce,t,2.7,e,2.78,.12,.28)}buildForgeQuarter(){const t=new Ft;this.root.add(t);const e=this.makeStdMat({color:"#57534e",roughness:.72}),i=this.makeStdMat({color:"#1e293b",roughness:.35,metalness:.7}),n=this.makeStdMat({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.9}),s=this.makeStdMat({map:xs("roof_red",4,3),roughness:.45});this.addBoxProp(t,8.5,4.4,7,-67,2.2,-12,e,!0);const o=new F(this.trackGeo(new Re(6.8,2.6,4)),s);o.rotation.y=Math.PI*.25,o.position.set(-67,5.7,-12),o.castShadow=!0,t.add(o),this.addBoxProp(t,2,7.2,2,-70,3.6,-14,i,!1);const r=new F(this.trackGeo(new Lt(.7,.7,.3,10)),n);r.position.set(-70,7.25,-14),t.add(r);for(const[l,c]of[[-40,-14],[-42,18],[-68,16]]){this.addBoxProp(t,2.4,1.1,1.4,l,.55,c,i,!0);const h=new F(this.trackGeo(new Dt(1,.25,.8)),n);h.position.set(l,1.15,c),t.add(h)}}buildBellCourtyard(){const t=new Ft;this.root.add(t);const e=this.makeStdMat({map:xs("roof_jade",4,4),roughness:.42}),i=this.makeStdMat({color:"#d6d3d1",roughness:.68}),n=this.makeStdMat({color:"#059669",roughness:.38}),s=this.makeStdMat({color:"#facc15",roughness:.22,metalness:.85,emissive:"#ca8a04",emissiveIntensity:.25}),o=66,r=-12;this.addBoxProp(t,9.5,.5,9.5,o,.25,r,i,!1);const l=this.trackGeo(new Lt(.45,.5,5.4,10));for(const[f,g]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){const v=new F(l,n);v.position.set(o+f,2.9,r+g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:o+f,z:r+g,r:.75})}const c=new F(this.trackGeo(new Re(7.8,3.4,4)),e);c.rotation.y=Math.PI*.25,c.position.set(o,7.2,r),c.castShadow=!0;const h=new F(this.trackGeo(new Lt(.95,1.45,2.1,14)),s);h.position.set(o,4.1,r),h.castShadow=!0,t.add(c,h);const d=this.makeStdMat({color:"#16a34a",roughness:.45}),u=this.trackGeo(new Lt(.24,.28,4.8,8));for(const[f,g]of[[38,-14],[40,-16],[42,18],[68,18],[70,16]]){const v=new F(u,d);v.position.set(f,2.4,g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:f,z:g,r:.48})}}buildNoodleMarket(){const t=new Ft;this.root.add(t);const e=this.makeStdMat({map:xs("wood_plank",2,2),roughness:.65}),i=this.makeStdMat({color:"#fb923c",roughness:.45}),n=this.makeStdMat({color:"#ef4444",roughness:.45}),s=this.makeStdMat({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.7}),o=[{x:-64,z:40,rotY:0,orange:!0},{x:-64,z:64,rotY:0,orange:!1},{x:-24,z:66,rotY:Math.PI*.5,orange:!0},{x:-16,z:42,rotY:-Math.PI*.5,orange:!1}];for(const r of o){const l=new Ft;l.position.set(r.x,0,r.z),l.rotation.y=r.rotY;const c=new F(this.trackGeo(new Dt(5.2,1.3,2.8)),e);c.position.y=.65,c.castShadow=!0,c.receiveShadow=!0;const h=new F(this.trackGeo(new Dt(5.6,.35,3.4)),r.orange?i:n);h.position.y=3.2,h.castShadow=!0;const d=new F(this.trackGeo(new Dt(2.6,.7,.25)),s);d.position.set(0,3.85,1.2);const u=this.trackGeo(new Lt(.14,.14,3.2,8));for(const f of[-2.3,2.3]){const g=new F(u,e);g.position.set(f,1.6,1.2),l.add(g)}l.add(c,h,d),t.add(l),r.rotY===0?this.boxColliders.push({minX:r.x-2.7,maxX:r.x+2.7,minZ:r.z-1.5,maxZ:r.z+1.5}):this.boxColliders.push({minX:r.x-1.5,maxX:r.x+1.5,minZ:r.z-2.7,maxZ:r.z+2.7})}}buildNinjagoHarbor(){const t=new Ft;this.root.add(t),this.waterTex=xs("water_stud",8,8);const e=this.makeStdMat({map:this.waterTex,color:"#38bdf8",roughness:.2,metalness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.waterMesh=new F(this.trackGeo(new Ge(46,44)),e),this.waterMesh.rotation.x=-Math.PI*.5,this.waterMesh.position.set(55,.06,56),this.waterMesh.receiveShadow=!0,t.add(this.waterMesh);const i=this.makeStdMat({map:xs("wood_plank",5,5),roughness:.62}),n=new F(this.trackGeo(new Dt(22,.08,22)),i);n.position.set(48,.105,54),n.receiveShadow=!0,t.add(n);const s=new F(this.trackGeo(new Dt(17,.08,10)),i);s.position.set(28.5,.105,54),s.receiveShadow=!0,t.add(s);const o=new F(this.trackGeo(new Dt(12,.08,19)),i);o.position.set(48,.105,33.5),o.receiveShadow=!0,t.add(o);const r=this.makeStdMat({color:"#1d4ed8",roughness:.5}),l=this.makeStdMat({color:"#eab308",roughness:.5});this.addBoxProp(t,3.6,2.4,2.4,20,1.2,40,r,!0),this.addBoxProp(t,2.2,1.8,2.2,22,.9,68,l,!0),this.addBoxProp(t,3.2,2.2,2.2,66,1.1,36,r,!0);const c=this.makeStdMat({color:"#78350f",roughness:.75}),h=this.trackGeo(new Lt(.32,.36,1.8,8));for(const[d,u]of[[37.5,43.5],[58.5,43.5],[37.5,64.5],[58.5,64.5]]){const f=new F(h,c);f.position.set(d,.9,u),f.castShadow=!0,t.add(f),this.circleColliders.push({x:d,z:u,r:.45})}}resolveMovement(t,e,i){let n=t,s=e;for(let o=0;o<this.boxColliders.length;o++){const r=this.boxColliders[o],l=Math.max(r.minX,Math.min(n,r.maxX)),c=Math.max(r.minZ,Math.min(s,r.maxZ)),h=n-l,d=s-c,u=h*h+d*d;if(u<i*i)if(u>1e-6){const f=Math.sqrt(u),g=i-f;n+=h/f*g,s+=d/f*g}else{const f=Math.abs(n-r.minX),g=Math.abs(r.maxX-n),v=Math.abs(s-r.minZ),m=Math.abs(r.maxZ-s),p=Math.min(f,g,v,m);p===f?n=r.minX-i:p===g?n=r.maxX+i:p===v?s=r.minZ-i:s=r.maxZ+i}}for(let o=0;o<this.circleColliders.length;o++){const r=this.circleColliders[o],l=n-r.x,c=s-r.z,h=i+r.r,d=l*l+c*c;if(d<h*h){const u=Math.sqrt(d)||.001,f=h-u;n+=l/u*f,s+=c/u*f}}return this.clampToArena(n,s,i+1)}getZoneAt(t,e){for(let i=0;i<zi.length;i++){const n=zi[i];if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return n}return zi[0]}isInsideDojo(t,e){return Math.abs(t)<=11.4&&Math.abs(e)<=11.4}clampToArena(t,e,i=1.2){const n=Qn-i;return{x:Math.max(-n,Math.min(n,t)),z:Math.max(-n,Math.min(n,e))}}setQuality(t){const e=t==="high",i=e?2048:1024;this.sunLight.shadow.mapSize.width!==i&&(this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null),this.scene.fog=e?new bs("#fef3c7",.002):new bs("#fef3c7",.001)}update(t,e,i){this.elapsed+=t,this.sunLight.position.set(e+34,48,i+28),this.sunLight.target.position.set(e,0,i),this.sunLight.target.updateMatrixWorld();const n=this.isInsideDojo(e,i),s=n?.14:1;this.dojoRoofOpacity+=(s-this.dojoRoofOpacity)*Math.min(1,t*8);for(const o of this.dojoRoofMats)o.opacity=this.dojoRoofOpacity;this.dojoRoofGroup.visible=this.dojoRoofOpacity>.08;for(const o of this.roofCasters)o.castShadow=!n;for(let o=0;o<this.sakuraCanopies.length;o++)this.sakuraCanopies[o].rotation.z=Math.sin(this.elapsed*1.4+o)*.035;for(const o of this.sakuraPetals){const r=(this.elapsed*.35+o.phase)%1;o.mesh.position.set(o.baseX+Math.sin(this.elapsed*2+o.phase)*1.4,3.5-r*3.3,o.baseZ+Math.cos(this.elapsed*1.6+o.phase)*1.4),o.mesh.rotation.y+=t*1.8}for(let o=0;o<this.frontLanternCount;o++){const r=Math.sin(this.elapsed*2.5+o)*.06;for(const{mesh:l,heights:c}of this.lanternParts)for(let h=0;h<c.length;h++)l.instanceMatrix.array[(o*c.length+h)*16+13]=c[h]+r}for(const{mesh:o}of this.lanternParts)o.instanceMatrix.needsUpdate=!0;for(let o=0;o<this.distantLanterns.length;o++)this.distantLanterns[o].position.y=3.85+Math.sin(this.elapsed*2.5+o+this.frontLanternCount)*.06;this.waterTex&&(this.waterTex.offset.x=this.elapsed*.04%1,this.waterTex.offset.y=Math.sin(this.elapsed*.6)*.04)}dispose(){this.root.traverse(t=>{t instanceof Cr&&t.dispose()}),this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.sunLight.shadow.map?.dispose(),this.scene.remove(this.root)}}const oc=0,rc=22;class mg{constructor(t){_(this,"scene");_(this,"root",new Ft);_(this,"states",[]);_(this,"visuals",new Map);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"elapsed",0);this.scene=t,this.root.name="FacilityManagerRoot",this.scene.add(this.root),this.initVisuals(),this.reset()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}initVisuals(){const t=this.trackGeo(new Lt(.45,.75,11,14,1,!0));for(const e of Xn){const i=new Ft;i.position.set(e.x,0,e.z),this.root.add(i);const n=this.trackMat(new Fe({color:e.color,transparent:!0,opacity:.48,side:Pe,depthWrite:!1})),s=new F(this.trackGeo(new Cs(e.radius-.35,e.radius,40)),n);s.rotation.x=-Math.PI*.5,s.position.y=.165;const o=this.trackMat(new Fe({color:"#facc15",transparent:!0,opacity:.28,side:Pe,depthWrite:!1})),r=new F(this.trackGeo(new La(e.radius-.35,36)),o);r.rotation.x=-Math.PI*.5,r.position.y=.158,r.scale.setScalar(.01);const l=this.trackMat(new Fe({color:e.color,transparent:!0,opacity:.22,side:Pe,depthWrite:!1})),c=new F(t,l);c.position.y=5.5;const h=new Ft,d=this.buildFacilityProp(e,h);i.add(s,r,c,h),this.visuals.set(e.id,{root:i,propGroup:h,ringMesh:s,progressRing:r,beamMesh:c,animatedPart:d,ringMat:n,progressMat:o,beamMat:l})}}buildAltarBase(t,e){const i=new xe,n=new xe,s=new xe,o="#30374b",r="#ffbc40";for(const[h,d]of[3.84,3.04,2.24,1.44].entries()){const u=d/5,f=.17+h*.2,g=[o,"#ab9f91","#52576a","#dfcaa1"][h];for(let v=-2;v<=2;v++){const m=Math.abs(v)===2?2:Math.abs(v)===1?4:5,p=m===5?3:2,y=m*u/p;for(let x=0;x<p;x++){const M=(x-(p-1)/2)*y;i.add(g,M,f,v*u,y-.012,.198,u-.008)}}}for(const h of[-1,1])for(const d of[-1,1]){const u=1.21*h,f=1.21*d;i.add(o,u,.17,f,.53,.19,.53),n.add(r,u,.32,f,.53,.12,.53),n.add(o,u,.52,f,.37,.28,.37),n.add(r,u,.68,f,.48,.12,.48);for(const g of[-1,1])n.add("#9499a4",u+g*.19,.78,f,.1,.21,.33);s.add(e,u,.84,f,.28,.2,.28),s.add(r,h*.51,.307,d*1.72,.22,.085,.22),s.add(r,h*1.72,.307,d*.21,.22,.085,.22)}s.add(r,0,.9,0,1.2,.08,1.2),s.add(e,0,.96,0,.95,.05,.95);const l=this.trackMat(new qt({roughness:.34,metalness:.06})),c=this.trackGeo(new Dt);i.mount(t,c,l,!0),n.mount(t,c,l),s.mount(t,this.trackGeo(new Lt(.5,.5,1,10)),l)}buildFacilityProp(t,e){const i=this.trackMat(new qt({color:t.color,emissive:t.color,emissiveIntensity:.45,roughness:.25,metalness:.35}));if(t.type==="altar_hold"){this.buildAltarBase(e,t.color);const d=new F(this.trackGeo(new Fi(.95,0)),i);return d.position.y=2.4,d.castShadow=!0,e.add(d),d}const n=this.trackMat(new qt({color:"#a8a29e",roughness:.68})),s=this.trackMat(new qt({color:"#fbbf24",roughness:.25,metalness:.78})),o=this.trackMat(new qt({color:"#1e293b",roughness:.45,metalness:.4}));if(t.type==="escort_cart"){const d=new Ft,u=new F(this.trackGeo(new Dt(2,1.35,3)),i);u.position.y=1.05,u.castShadow=!0;const f=new F(this.trackGeo(new Dt(2.3,.22,3.3)),s);f.position.y=2.45,f.castShadow=!0;const g=this.trackGeo(new Lt(.1,.1,1,8));for(const[p,y]of[[-.95,-1.35],[.95,-1.35],[-.95,1.35],[.95,1.35]]){const x=new F(g,o);x.position.set(p,1.95,y),d.add(x)}const v=new F(this.trackGeo(new Lt(.68,.42,.55,12)),this.trackMat(new qt({color:"#ffffff",roughness:.3})));v.position.y=2.85;const m=this.trackGeo(new Lt(.42,.42,.24,12));for(const[p,y]of[[-1.08,-1],[1.08,-1],[-1.08,1],[1.08,1]]){const x=new F(m,o);x.rotation.z=Math.PI*.5,x.position.set(p,.42,y),d.add(x)}return d.add(u,f,v),e.add(d),v}if(t.type==="forge_purge"){const d=new F(this.trackGeo(new Dt(2.4,2.2,2.4)),o);d.position.y=1.1,d.castShadow=!0;const u=new F(this.trackGeo(new Fi(.85,0)),i);return u.position.y=2.7,e.add(d,u),u}if(t.type==="bell_guardian"){const d=new Ft,u=this.trackGeo(new Lt(.18,.22,3.2,8)),f=new F(u,o);f.position.set(-1.1,1.6,0);const g=new F(u,o);g.position.set(1.1,1.6,0);const v=new F(this.trackGeo(new Dt(2.8,.35,.45)),n);v.position.y=3.25;const m=new F(this.trackGeo(new Lt(.55,.85,1.2,12)),s);return m.position.y=2.35,m.castShadow=!0,d.add(f,g,v,m),e.add(d),m}const r=new F(this.trackGeo(new Lt(.85,1.35,4.4,10)),n);r.position.y=2.2,r.castShadow=!0;const l=new F(this.trackGeo(new Lt(1.06,1.18,1.2,10)),i);l.position.y=2.4;const c=new F(this.trackGeo(new Lt(.65,.65,.85,10)),s);c.position.y=4.8;const h=new F(this.trackGeo(new Re(.9,.7,10)),o);return h.position.y=5.55,e.add(r,l,c,h),c}reset(){this.states.length=0;for(const t of Xn){const e={id:t.id,type:t.type,name:t.name,zoneName:t.zoneName,x:t.x,z:t.z,radius:t.radius,state:"idle",progress:0,target:t.target,timer:0,spawnedGuard:!1};t.type==="escort_cart"&&(e.cartX=t.x,e.cartZ=t.z),this.states.push(e);const i=this.visuals.get(t.id);i&&(i.root.position.set(t.x,0,t.z),i.progressRing.scale.setScalar(.01),i.ringMat.color.set(t.color),i.ringMat.opacity=.48,i.beamMat.opacity=.22,i.beamMesh.visible=!0)}}getStates(){return this.states}getFacCenter(t){return t.type==="escort_cart"&&t.cartX!==void 0&&t.cartZ!==void 0?{x:t.cartX,z:t.cartZ}:{x:t.x,z:t.z}}getNearbyInteractable(t,e){let i=null,n=1/0;for(const s of this.states){if(s.state!=="idle")continue;const o=this.getFacCenter(s),r=t-o.x,l=e-o.z,c=r*r+l*l;c<=s.radius*s.radius&&c<n&&(n=c,i=s)}return i}tryInteract(t,e){const i=this.getNearbyInteractable(t,e);return i?(i.state="active",i.timer=0,i):null}onGuardKilled(t){const e=this.states.find(i=>i.id===t);!e||e.state!=="active"||(e.progress=Math.min(e.target,e.progress+1))}update(t,e,i,n,s,o){this.elapsed+=t;for(const r of this.states){const l=Xn.find(h=>h.id===r.id),c=this.visuals.get(r.id);if(r.state==="active"){r.timer+=t,r.spawnedGuard||(r.spawnedGuard=!0,s(r));const h=this.getFacCenter(r),d=(e-h.x)**2+(i-h.z)**2<=r.radius*r.radius;if(r.type==="altar_hold")d&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.12)));else if(r.type==="escort_cart"){const u=100/Math.max(1,l.duration);d&&(r.progress=Math.min(r.target,r.progress+t*(u+n*.6)));const f=Math.min(1,r.progress/r.target),g=l.x+(oc-l.x)*f,v=l.z+(rc-l.z)*f,m=r.cartX??l.x,p=r.cartZ??l.z;r.cartX=g,r.cartZ=v,c&&(c.root.position.set(g,0,v),Math.hypot(g-m,v-p)>.001&&(c.propGroup.rotation.y=Math.atan2(oc-l.x,rc-l.z)))}else r.type==="forge_purge"||(r.type==="bell_guardian"||r.type==="harbor_beacon")&&d&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.18)));r.progress>=r.target&&(r.progress=r.target,r.state="completed",o(r))}if(c){const h=Math.max(.01,Math.min(1,r.progress/Math.max(1,r.target)));r.state==="idle"?(c.ringMat.opacity=.35+Math.sin(this.elapsed*3)*.14,c.beamMat.opacity=.18+Math.sin(this.elapsed*2.4)*.08,c.progressRing.scale.setScalar(.01)):r.state==="active"?(c.ringMat.opacity=.72+Math.sin(this.elapsed*7)*.2,c.beamMat.opacity=.36,c.progressRing.scale.setScalar(h),c.progressMat.opacity=.35):(c.ringMat.color.set("#facc15"),c.ringMat.opacity=.24,c.progressRing.scale.setScalar(1),c.progressMat.opacity=.12,c.beamMesh.visible=!1),c.animatedPart&&(r.type==="altar_hold"||r.type==="forge_purge"?(c.animatedPart.rotation.y+=t*(r.state==="active"?3.8:1.4),c.animatedPart.position.y=2.4+Math.sin(this.elapsed*3.2)*.22):r.type==="bell_guardian"?c.animatedPart.rotation.z=r.state==="active"?Math.sin(this.elapsed*8)*.22:Math.sin(this.elapsed*1.5)*.05:r.type==="harbor_beacon"&&(c.animatedPart.rotation.y+=t*(r.state==="active"?6:1.5)))}}}dispose(){this.root.traverse(t=>{t instanceof Cr&&t.dispose()}),this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.visuals.clear(),this.scene.remove(this.root)}}class gg{constructor(t){_(this,"root");_(this,"videoEl");_(this,"badgeEl");_(this,"titleEl");_(this,"subtitleEl");_(this,"accentBarEl");_(this,"progressFillEl");_(this,"modeTagEl");_(this,"skipBtn");_(this,"active",!1);_(this,"onEndedCb",null);_(this,"onErrorCb",null);_(this,"onSkipCb",null);_(this,"disposed",!1);this.root=document.createElement("div"),this.root.className="cinematic-overlay hidden",this.root.innerHTML=`
      <video class="cinematic-video hidden" playsinline preload="auto"></video>
      <div class="cinematic-vignette"></div>
      <div class="cinematic-bar cinematic-bar-top">
        <div class="cinematic-top-inner">
          <span class="cinematic-mode-tag" data-cin-mode>3D 实时演出</span>
        </div>
      </div>
      <div class="cinematic-bar cinematic-bar-bottom">
        <div class="cinematic-bottom-inner">
          <div class="cinematic-caption-card">
            <div class="cinematic-accent-bar" data-cin-accent></div>
            <div class="cinematic-caption-text">
              <div class="cinematic-badge" data-cin-badge></div>
              <div class="cinematic-title" data-cin-title></div>
              <div class="cinematic-subtitle" data-cin-subtitle></div>
            </div>
          </div>
          <div class="cinematic-controls">
            <button type="button" class="btn-lego cinematic-skip-btn" data-cin-skip>
              跳过过场 (Space / ESC) ⏭
            </button>
          </div>
        </div>
        <div class="cinematic-progress-track">
          <div class="cinematic-progress-fill" data-cin-progress></div>
        </div>
      </div>
    `,t.appendChild(this.root),this.videoEl=this.root.querySelector(".cinematic-video"),this.badgeEl=this.root.querySelector("[data-cin-badge]"),this.titleEl=this.root.querySelector("[data-cin-title]"),this.subtitleEl=this.root.querySelector("[data-cin-subtitle]"),this.accentBarEl=this.root.querySelector("[data-cin-accent]"),this.progressFillEl=this.root.querySelector("[data-cin-progress]"),this.modeTagEl=this.root.querySelector("[data-cin-mode]"),this.skipBtn=this.root.querySelector("[data-cin-skip]"),this.skipBtn.addEventListener("click",e=>{e.stopPropagation(),this.onSkipCb?.()}),this.root.addEventListener("click",()=>{this.active&&this.onSkipCb?.()}),this.videoEl.addEventListener("ended",()=>{this.active&&this.onEndedCb?.()}),this.videoEl.addEventListener("error",()=>{this.active&&this.onErrorCb?.()}),this.videoEl.addEventListener("timeupdate",()=>{!this.active||!this.videoEl.duration||!Number.isFinite(this.videoEl.duration)||this.updateProgress(this.videoEl.currentTime/this.videoEl.duration)})}showVideo(t,e,i,n,s,o){this.applyCaption(t,"🎬 高清过场视频"),this.active=!0,this.onEndedCb=n,this.onErrorCb=s,this.onSkipCb=o,this.root.classList.remove("hidden","is-3d"),this.root.classList.add("is-video"),this.videoEl.classList.remove("hidden"),this.progressFillEl.style.width="0%",this.videoEl.src=e,this.videoEl.currentTime=0,this.videoEl.volume=Math.max(0,Math.min(1,i)),this.videoEl.muted=i<=.01;const r=this.videoEl.play();r&&typeof r.catch=="function"&&r.catch(()=>{if(!this.active||this.disposed)return;this.videoEl.muted=!0;const l=this.videoEl.play();l&&typeof l.catch=="function"&&l.catch(()=>{this.active&&!this.disposed&&this.onErrorCb?.()})})}showLetterbox3D(t,e){this.stopVideoPlayback(),this.applyCaption(t,"🎥 3D 实时运镜演出"),this.active=!0,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=e,this.root.classList.remove("hidden","is-video"),this.root.classList.add("is-3d"),this.videoEl.classList.add("hidden"),this.progressFillEl.style.width="0%"}updateProgress(t){const e=Math.max(0,Math.min(100,t*100));this.progressFillEl.style.width=`${e.toFixed(1)}%`}hide(){this.active=!1,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=null,this.stopVideoPlayback(),this.root.classList.add("hidden"),this.root.classList.remove("is-video","is-3d")}applyCaption(t,e){this.modeTagEl.textContent=e,this.badgeEl.textContent=t.badge,this.badgeEl.style.color=t.accentColor,this.titleEl.textContent=t.title,this.subtitleEl.textContent=t.subtitle,this.accentBarEl.style.background=t.accentColor,this.progressFillEl.style.background=t.accentColor}stopVideoPlayback(){try{this.videoEl.pause(),this.videoEl.getAttribute("src")&&(this.videoEl.removeAttribute("src"),this.videoEl.load())}catch{}}dispose(){this.disposed=!0,this.hide(),this.root.remove()}}const vg=[{id:"idle",label:"站立待机"},{id:"run",label:"疾跑冲锋"},{id:"dash",label:"瞬步挥刃"},{id:"spinjitzu",label:"旋风发光"},{id:"victory",label:"跳跃欢呼"},{id:"boss_roar",label:"Boss 威慑"}];class _g{constructor(t,e){_(this,"studioRoot");_(this,"battleBarRoot");_(this,"callbacks");_(this,"devModeEnabled",!1);_(this,"currentPhase","menu");_(this,"panelHidden",!1);_(this,"battleBarExpanded",!1);_(this,"godMode",!1);_(this,"studioState",null);this.callbacks=e,this.studioRoot=document.createElement("div"),this.studioRoot.className="dev-studio-overlay hidden",t.appendChild(this.studioRoot),this.battleBarRoot=document.createElement("div"),this.battleBarRoot.className="dev-battle-bar hidden",t.appendChild(this.battleBarRoot)}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.updateVisibility())}setGodMode(t){this.godMode!==t&&(this.godMode=t,this.devModeEnabled&&this.currentPhase==="playing"&&this.renderBattleBar())}setPhase(t){this.currentPhase!==t&&(this.currentPhase=t,this.updateVisibility())}updateStudioState(t){this.studioState=t,this.currentPhase==="dev_studio"&&this.renderStudioPanel()}updateVisibility(){const t=this.devModeEnabled&&this.currentPhase==="dev_studio";this.studioRoot.classList.toggle("hidden",!t),t&&this.studioState&&this.renderStudioPanel();const e=this.devModeEnabled&&this.currentPhase==="playing";this.battleBarRoot.classList.toggle("hidden",!e),e&&this.renderBattleBar()}renderStudioPanel(){const t=this.studioState;if(!t)return;if(this.panelHidden){this.studioRoot.innerHTML=`
        <div class="dev-studio-collapsed-bar">
          <button type="button" class="btn-lego btn-lego-primary" data-ds="show-panel">👁 显示摄影棚控制台</button>
          <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 1080p</button>
        </div>
      `,this.studioRoot.querySelector('[data-ds="show-panel"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.panelHidden=!1,this.renderStudioPanel()}),this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCaptureCurrent()});return}const e=Ae[t.slotId],i=po.filter(l=>Ae[l].kind==="intro"),n=po.filter(l=>Ae[l].kind==="boss_intro"),s=po.filter(l=>Ae[l].kind==="victory"),o=t.videoSourceKind==="local_override"?`🟡 本地试播：${t.videoFileName}`:t.videoSourceKind==="slot_file"?`🟢 已加载内置视频：${t.videoFileName}`:t.videoSourceKind==="fallback_file"?`🔵 使用通用视频回退：${t.videoFileName}`:"🎥 使用 3D 实时运镜兜底",r=l=>l.map(c=>{const h=Ae[c];return`<button type="button" class="dev-chip ${c===t.slotId?"is-selected":""}" data-ds-slot="${c}" style="--chip-accent:${h.accentColor};">${h.label}</button>`}).join("");this.studioRoot.innerHTML=`
      <div class="dev-studio-sidebar lego-panel">
        <div class="lego-studs-strip"></div>
        <div class="dev-studio-header">
          <div>
            <div style="font-size:15px;font-weight:900;color:#fde047;">🎬 开发者过场摄影棚</div>
            <div style="font-size:11px;color:var(--text-dim);">目标路径：<code>public/videos/${t.expectedFileName}</code></div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-lego" data-ds="hide-panel" title="隐藏面板方便纯画面构图">👁 隐</button>
            <button type="button" class="btn-lego" data-ds="exit">← 返回</button>
          </div>
        </div>

        <div class="dev-studio-scroll">
          <div class="dev-status-banner">${t.statusMessage}</div>

          <div class="dev-block">
            <div class="dev-block-title">1. 选择 13 个过场主题预设</div>
            <div class="dev-sub-label">英雄开局出场 (5)</div>
            <div class="dev-chip-grid">${r(i)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">阶段 Boss 登场 (3)</div>
            <div class="dev-chip-grid">${r(n)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">决战胜利凯旋 (5)</div>
            <div class="dev-chip-grid">${r(s)}</div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">2. 场景街区与动作姿势</div>
            <div class="dev-chip-grid">
              ${zi.map(l=>`<button type="button" class="dev-chip ${l.id===t.zoneId?"is-selected":""}" data-ds-zone="${l.id}" style="--chip-accent:${l.themeColor};">${l.name}</button>`).join("")}
            </div>
            <div class="dev-chip-grid" style="margin-top:6px;">
              ${vg.map(l=>`<button type="button" class="dev-chip ${l.id===t.pose?"is-selected":""}" data-ds-pose="${l.id}">${l.label}</button>`).join("")}
              <button type="button" class="dev-chip ${t.frozen?"is-selected":""}" data-ds="toggle-freeze">
                ${t.frozen?"▶ 恢复动作":"⏸ 定格当前帧"}
              </button>
            </div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">3. 首尾帧机位与 1920×1080 导出</div>
            <div style="font-size:11px;color:var(--text-dim);margin-bottom:6px;">
              左键拖拽旋转 · 滚轮缩放(${t.distance.toFixed(1)}m) · 右键调构图高度
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-lego ${t.keyframe==="start"?"btn-lego-primary":""}" data-ds="kf-start">🎯 首帧机位</button>
              <button type="button" class="btn-lego ${t.keyframe==="end"?"btn-lego-primary":""}" data-ds="kf-end">🏁 尾帧机位</button>
              <button type="button" class="btn-lego" data-ds="kf-reset">↺ 复位</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 (1080p)</button>
              <button type="button" class="btn-lego btn-lego-primary" data-ds="cap-pair">📸 连拍首帧+尾帧</button>
            </div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">4. 过场动画试播与本地 MP4 校验</div>
            <div style="font-size:11px;color:#cbd5e1;margin-bottom:6px;">
              当前槽位状态：<b>${o}</b>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-lego" data-ds="preview-3d">▶ 预览 3D 兜底动画</button>
              <button type="button" class="btn-lego btn-lego-primary" data-ds="preview-best">🎬 试播当前优先过场</button>
              ${t.videoSourceKind==="local_override"?'<button type="button" class="btn-lego" data-ds="clear-video">✕ 清除本地视频</button>':""}
            </div>
            <label class="dev-dropzone" data-ds-drop>
              <input type="file" accept="video/mp4,video/webm" style="display:none;" data-ds-file />
              <span>📂 点击选择或直接拖入本地 <b>.mp4 / .webm</b> 试播「${e.label}」</span>
            </label>
          </div>
        </div>
      </div>
    `,this.bindStudioEvents(t.slotId)}bindStudioEvents(t){this.studioRoot.querySelector('[data-ds="exit"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onExitStudio()}),this.studioRoot.querySelector('[data-ds="hide-panel"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.panelHidden=!0,this.renderStudioPanel()}),this.studioRoot.querySelectorAll("[data-ds-slot]").forEach(n=>{n.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onSelectSlot(n.dataset.dsSlot)})}),this.studioRoot.querySelectorAll("[data-ds-zone]").forEach(n=>{n.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onSelectZone(n.dataset.dsZone)})}),this.studioRoot.querySelectorAll("[data-ds-pose]").forEach(n=>{n.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onSelectPose(n.dataset.dsPose)})}),this.studioRoot.querySelector('[data-ds="toggle-freeze"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleFrozen()}),this.studioRoot.querySelector('[data-ds="kf-start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onApplyKeyframe("start")}),this.studioRoot.querySelector('[data-ds="kf-end"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onApplyKeyframe("end")}),this.studioRoot.querySelector('[data-ds="kf-reset"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCamera()}),this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCaptureCurrent()}),this.studioRoot.querySelector('[data-ds="cap-pair"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCapturePair()}),this.studioRoot.querySelector('[data-ds="preview-3d"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onPreview3D()}),this.studioRoot.querySelector('[data-ds="preview-best"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onPreviewBest()}),this.studioRoot.querySelector('[data-ds="clear-video"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClearLocalVideo(t)});const e=this.studioRoot.querySelector("[data-ds-file]"),i=this.studioRoot.querySelector("[data-ds-drop]");e?.addEventListener("change",()=>{const n=e.files?.[0];n&&this.callbacks.onBindLocalVideo(t,n)}),i&&(i.addEventListener("dragover",n=>{n.preventDefault(),i.classList.add("is-dragover")}),i.addEventListener("dragleave",()=>{i.classList.remove("is-dragover")}),i.addEventListener("drop",n=>{n.preventDefault(),i.classList.remove("is-dragover");const s=n.dataTransfer?.files?.[0];s&&this.callbacks.onBindLocalVideo(t,s)}))}renderBattleBar(){this.battleBarRoot.innerHTML=`
      <div class="dev-battle-pill">
        <button type="button" class="btn-lego ${this.battleBarExpanded?"btn-lego-primary":""}" data-db="toggle">
          🛠️ DEV ${this.battleBarExpanded?"▴":"▾"}
        </button>
        ${this.battleBarExpanded?`
          <div class="dev-battle-drawer">
            <button type="button" class="dev-chip" data-db="boss_samukai">💀 召萨穆凯</button>
            <button type="button" class="dev-chip" data-db="boss_pythor">🐍 召派梭</button>
            <button type="button" class="dev-chip" data-db="boss_garmadon">👑 召加满都</button>
            <button type="button" class="dev-chip" data-db="victory">🏆 一键胜利</button>
            <button type="button" class="dev-chip ${this.godMode?"is-selected":""}" data-db="god">
              🛡 无敌: ${this.godMode?"开":"关"}
            </button>
            <button type="button" class="dev-chip" data-db="levelup">⬆ 升1级</button>
            <button type="button" class="dev-chip" data-db="dmg-boss">⚡ 削Boss35%血</button>
            <button type="button" class="dev-chip" data-db="shot">📸 无UI截图</button>
          </div>
        `:""}
      </div>
    `,this.battleBarRoot.querySelector('[data-db="toggle"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.battleBarExpanded=!this.battleBarExpanded,this.renderBattleBar()}),this.battleBarRoot.querySelector('[data-db="boss_samukai"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_samukai")}),this.battleBarRoot.querySelector('[data-db="boss_pythor"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_pythor")}),this.battleBarRoot.querySelector('[data-db="boss_garmadon"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_garmadon")}),this.battleBarRoot.querySelector('[data-db="victory"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevTriggerVictory()}),this.battleBarRoot.querySelector('[data-db="god"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevToggleGodMode()}),this.battleBarRoot.querySelector('[data-db="levelup"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevLevelUp()}),this.battleBarRoot.querySelector('[data-db="dmg-boss"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevDamageBoss()}),this.battleBarRoot.querySelector('[data-db="shot"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevCaptureBattle1080p()})}dispose(){this.studioRoot.remove(),this.battleBarRoot.remove()}}const xg=48;function yo(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Mg{constructor(t,e){_(this,"hudRoot");_(this,"dmgLayer");_(this,"callbacks");_(this,"avatarEl");_(this,"ninjaNameEl");_(this,"lvEl");_(this,"xpFillEl");_(this,"reviveEl");_(this,"spinBadgeEl");_(this,"spinFillEl");_(this,"centerHpWrapEl");_(this,"shieldTrackEl");_(this,"shieldFillEl");_(this,"hpFillEl");_(this,"hpTextEl");_(this,"lowHpTagEl");_(this,"damageFlashEl");_(this,"lowHpVignetteEl");_(this,"hitFlashTimeoutId",null);_(this,"worldHpEl");_(this,"worldShieldTrackEl");_(this,"worldShieldFillEl");_(this,"worldHpFillEl");_(this,"zoneEl");_(this,"timerEl");_(this,"killsEl");_(this,"studsEl");_(this,"minimapCanvas");_(this,"minimapCtx",null);_(this,"zoomResetBtn");_(this,"pacingBadgeEl");_(this,"frenzyBadgeEl");_(this,"bannerEl");_(this,"bossBoxEl");_(this,"bossNameEl");_(this,"bossPhaseEl");_(this,"bossFillEl");_(this,"bossHpTextEl");_(this,"dodgePromptEl");_(this,"dodgeTitleEl");_(this,"dodgeHintEl");_(this,"dodgeFillEl");_(this,"dodgeVignetteEl");_(this,"transformBannerEl");_(this,"transformBadgeEl");_(this,"transformTitleEl");_(this,"transformSubEl");_(this,"transformFillEl");_(this,"synergyStripEl");_(this,"lastSynergyKey","");_(this,"skillSlots",[]);_(this,"supportSlotEl");_(this,"supportIconEl");_(this,"supportCdEl");_(this,"supportLvEl");_(this,"supportTooltipEl");_(this,"lastSupportKey","");_(this,"dashHintEl");_(this,"interactHintEl");_(this,"comboBoxEl");_(this,"comboNumEl");_(this,"comboDecayFillEl");_(this,"facGuideBoxEl");_(this,"facArrowEl");_(this,"facNameEl");_(this,"facMetaEl");_(this,"dmgPool",[]);_(this,"projVec",new I);this.callbacks=e,this.dmgLayer=document.createElement("div"),this.dmgLayer.className="damage-numbers-layer hidden",t.appendChild(this.dmgLayer),this.hudRoot=document.createElement("div"),this.hudRoot.className="hud-layer hidden",t.appendChild(this.hudRoot),this.buildDom(),this.initDamagePool()}setVisible(t){this.hudRoot.classList.toggle("hidden",!t),this.dmgLayer.classList.toggle("hidden",!t),t||(this.lowHpVignetteEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden"),this.dodgePromptEl.classList.add("hidden"),this.transformBannerEl.classList.add("hidden"),this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.worldHpEl.classList.add("hidden"))}triggerHitFeedback(t){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,t.hpLost>0?this.damageFlashEl.classList.add("is-hp-hit"):t.shieldLost>0&&this.damageFlashEl.classList.add("is-shield-hit"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},340)}triggerPerfectDodgeFeedback(){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("is-perfect-dodge"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},380)}updateWorldPlayerHp(t,e,i,n){if(t.hp<=0){this.worldHpEl.classList.add("hidden");return}if(this.projVec.set(t.x,2.75,t.z),this.projVec.project(e),this.projVec.z>1){this.worldHpEl.classList.add("hidden");return}const s=(this.projVec.x*.5+.5)*i,o=(-this.projVec.y*.5+.5)*n,r=t.maxHp>0?Math.max(0,Math.min(100,t.hp/t.maxHp*100)):0,l=t.maxShield>0&&t.shield>0,c=l?Math.min(100,t.shield/t.maxShield*100):0;this.worldHpEl.classList.remove("hidden"),this.worldHpEl.classList.toggle("is-low-hp",r<=30),this.worldHpEl.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -100%)`,this.worldHpFillEl.style.width=`${r.toFixed(1)}%`,this.worldShieldTrackEl.classList.toggle("hidden",!l),l&&(this.worldShieldFillEl.style.width=`${c.toFixed(1)}%`)}update(t){const{player:e}=t,i=fe[t.ninjaId];this.avatarEl.style.background=i.color,this.avatarEl.style.borderColor=i.accentColor,this.avatarEl.textContent=i.name.slice(0,1),this.ninjaNameEl.textContent=i.name,this.lvEl.textContent=`LV.${e.level}`,this.reviveEl.textContent=e.revivesLeft>0?`契约×${e.revivesLeft}`:"";const n=e.xpToNext>0?Math.min(100,e.xp/e.xpToNext*100):0;this.xpFillEl.style.width=`${n.toFixed(1)}%`;const s=e.maxShield>0||e.shield>0;if(this.shieldTrackEl.classList.toggle("hidden",!s),s){const l=e.maxShield>0?Math.min(100,e.shield/e.maxShield*100):0;this.shieldFillEl.style.width=`${l.toFixed(1)}%`}const o=e.maxHp>0?Math.max(0,Math.min(100,e.hp/e.maxHp*100)):0;this.hpFillEl.style.width=`${o.toFixed(1)}%`,this.hpTextEl.textContent=e.shield>0?`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)} (+${Math.ceil(e.shield)} 护盾)`:`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`;const r=t.isLowHp&&t.phase==="playing";if(this.centerHpWrapEl.classList.toggle("is-low-hp",t.isLowHp),this.lowHpTagEl.classList.toggle("hidden",!t.isLowHp),this.lowHpVignetteEl.classList.toggle("hidden",!r),e.spinjitzuActiveTimer>0){this.spinBadgeEl.textContent=`Q 旋风 ${e.spinjitzuActiveTimer.toFixed(1)}s`,this.spinBadgeEl.classList.add("is-ready");const l=e.spinjitzuMaxTimer>0?e.spinjitzuActiveTimer/e.spinjitzuMaxTimer*100:0;this.spinFillEl.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`}else e.spinjitzuCharge>=100?(this.spinBadgeEl.textContent="Q 旋风就绪",this.spinBadgeEl.classList.add("is-ready"),this.spinFillEl.style.width="100%"):(this.spinBadgeEl.textContent=`Q 充能 ${Math.floor(e.spinjitzuCharge)}%`,this.spinBadgeEl.classList.remove("is-ready"),this.spinFillEl.style.width=`${Math.max(0,Math.min(100,e.spinjitzuCharge)).toFixed(1)}%`);if(this.zoneEl.textContent=t.zone.name,this.zoneEl.style.borderColor=t.zone.themeColor,this.timerEl.textContent=t.mode==="boss_10m"?`${yo(t.elapsedSec)} / ${yo(A0)}`:`${yo(t.elapsedSec)} · 无尽`,this.killsEl.textContent=`💀 ${t.kills}`,this.studsEl.textContent=`${t.studsThisRun}`,this.zoomResetBtn.textContent=`${t.cameraZoom.toFixed(2).replace(/\.?0+$/,"")}x`,this.renderMinimap(t),t.pacing?(this.pacingBadgeEl.classList.remove("hidden"),this.pacingBadgeEl.textContent=`${t.pacing.label} · ${Math.ceil(t.pacing.timeLeftSec)}s`,this.pacingBadgeEl.style.borderColor=t.pacing.color,this.pacingBadgeEl.style.color=t.pacing.color):this.pacingBadgeEl.classList.add("hidden"),t.frenzyTimer>0?(this.frenzyBadgeEl.classList.remove("hidden"),this.frenzyBadgeEl.textContent=`⚡ 黄金狂热 · 冷却减半 ${t.frenzyTimer.toFixed(1)}s`):this.frenzyBadgeEl.classList.add("hidden"),t.bannerText?(this.bannerEl.classList.remove("hidden"),this.bannerEl.textContent=t.bannerText,this.bannerEl.style.borderColor=t.bannerColor||"#fbbf24"):this.bannerEl.classList.add("hidden"),t.boss){this.bossBoxEl.classList.remove("hidden"),this.bossNameEl.textContent=`${t.boss.name} · ${t.boss.title}`,this.bossPhaseEl.textContent=t.boss.phaseText||"Boss 激战中";const l=t.boss.maxHp>0?Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)):0;this.bossFillEl.style.width=`${l.toFixed(2)}%`,this.bossHpTextEl.textContent=`${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()} (${Math.ceil(l)}%)`}else this.bossBoxEl.classList.add("hidden");if(t.dodgePrompt){const l=t.dodgePrompt;this.dodgePromptEl.classList.remove("hidden"),this.dodgeVignetteEl.classList.remove("hidden"),this.dodgeTitleEl.textContent=l.title,this.dodgeHintEl.textContent=`${l.keyHint} (${l.timeLeftSec.toFixed(2)}s)`;const c=l.maxSec>0?Math.max(0,Math.min(100,l.timeLeftSec/l.maxSec*100)):0;this.dodgeFillEl.style.width=`${c.toFixed(1)}%`}else this.dodgePromptEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden");if(t.bossTransform){const l=t.bossTransform;this.transformBannerEl.classList.remove("hidden"),this.transformBannerEl.style.borderColor=l.accentColor,this.transformBadgeEl.textContent=`⚡ ${l.bossName} · 形态变换时停（双方无敌）`,this.transformBadgeEl.style.color=l.accentColor,this.transformTitleEl.textContent=l.formTitle,this.transformSubEl.textContent=l.subtitle,this.transformFillEl.style.background=l.accentColor,this.transformFillEl.style.width=`${Math.max(0,Math.min(100,l.progress01*100)).toFixed(1)}%`}else this.transformBannerEl.classList.add("hidden");if(this.updateSynergyStrip(t),this.updateSkillSlots(t.skills),this.updateSupportSlot(t.support),e.dashCooldown>.05?(this.dashHintEl.textContent=`[Space] 瞬步 ${e.dashCooldown.toFixed(1)}s`,this.dashHintEl.classList.remove("is-highlight")):(this.dashHintEl.textContent="[Space] 瞬步就绪",this.dashHintEl.classList.remove("is-highlight")),t.nearbyFacility?(this.interactHintEl.classList.remove("hidden"),this.interactHintEl.classList.add("is-highlight"),this.interactHintEl.textContent=`[E] 激活 ${t.nearbyFacility.name}`):this.interactHintEl.classList.add("hidden"),t.combo>=2){this.comboBoxEl.classList.remove("hidden"),this.comboNumEl.textContent=`${t.combo}`;const l=Math.max(0,Math.min(100,t.comboTimer/eh*100));this.comboDecayFillEl.style.width=`${l.toFixed(1)}%`}else this.comboBoxEl.classList.add("hidden");this.updateFacilityGuide(t.player.x,t.player.z,t.facilities)}spawnDamageNumber(t,e,i,n){let s=this.dmgPool.find(r=>!r.active);if(s||(s=this.dmgPool.reduce((r,l)=>l.age>r.age?l:r,this.dmgPool[0])),!s)return;s.active=!0,s.worldX=t.worldX,s.worldY=t.worldY,s.worldZ=t.worldZ,s.age=0,s.duration=t.isSynergy?1.05:t.isCrit?.85:.68,s.driftX=(Math.random()-.5)*24,s.isCrit=!!t.isCrit,s.isSynergy=!!t.isSynergy;const o=Math.max(1,Math.round(t.amount)).toString();s.el.textContent=t.label?`${t.label} ${o}`:t.isCrit?`${o}!`:o,s.el.style.color=t.color,s.el.classList.toggle("is-crit",s.isCrit),s.el.classList.toggle("is-synergy",s.isSynergy),s.el.classList.remove("hidden"),this.positionDamageSlot(s,e,i,n)}updateDamageNumbers(t,e,i,n){for(let s=0;s<this.dmgPool.length;s++){const o=this.dmgPool[s];if(o.active){if(o.age+=t,o.age>=o.duration){o.active=!1,o.el.classList.add("hidden");continue}this.positionDamageSlot(o,e,i,n)}}}clearDamageNumbers(){for(let t=0;t<this.dmgPool.length;t++){const e=this.dmgPool[t];e.active=!1,e.el.classList.add("hidden")}}dispose(){this.hitFlashTimeoutId!==null&&(window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=null),this.hudRoot.remove(),this.dmgLayer.remove()}buildDom(){this.hudRoot.innerHTML=`
      <!-- 全屏受击红闪 & 残血脉动暗角 & 必闪避预警晕影 -->
      <div class="hud-damage-flash" data-hud="damage-flash"></div>
      <div class="hud-low-hp-vignette hidden" data-hud="low-hp-vignette"></div>
      <div class="hud-dodge-vignette hidden" data-hud="dodge-vignette"></div>

      <!-- 左上角 -->
      <div class="lego-panel hud-top-left">
        <div class="hud-player-row">
          <div class="hud-avatar-mini" data-hud="avatar"></div>
          <div class="hud-bars-col">
            <div class="hud-name-line">
              <span data-hud="ninja-name">凯</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="hud-revive-badges" data-hud="revive"></span>
                <span class="hud-lv-pill" data-hud="lv">LV.1</span>
              </div>
            </div>
            <div class="hud-bar-track is-thin" style="margin-bottom:0;">
              <div class="hud-bar-fill hud-bar-xp" data-hud="xp-fill" style="width:0%"></div>
            </div>
          </div>
        </div>
        <div class="hud-spin-row">
          <span class="hud-spin-badge" data-hud="spin-badge">Q 充能 0%</span>
          <div class="hud-bar-track is-thin" style="flex:1;margin-bottom:0;">
            <div class="hud-bar-fill" data-hud="spin-fill" style="width:0%;background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
          </div>
        </div>
      </div>

      <!-- 右上角：街区、实时小地图与视野缩放 -->
      <div class="hud-top-right-stack">
        <div class="lego-panel hud-top-right">
          <div class="hud-zone-row">
            <span class="hud-zone-pill" data-hud="zone">旋风道场广场</span>
            <button type="button" class="btn-lego hud-icon-btn" data-hud-btn="map" title="打开战术地图 (Tab)">地图 [Tab]</button>
            <button type="button" class="btn-lego hud-icon-btn" data-hud-btn="pause" title="暂停与构筑统计 (Esc)">暂停 [Esc]</button>
          </div>
          <div class="hud-stats-row">
            <span class="hud-timer" data-hud="timer">00:00</span>
            <span data-hud="kills">💀 0</span>
            <span style="display:inline-flex;align-items:center;gap:4px;color:#fde047;">
              <span class="stud-coin-icon" style="width:14px;height:14px;"></span>
              <span data-hud="studs">0</span>
            </span>
          </div>
        </div>

        <div class="lego-panel hud-minimap-box" data-hud-btn="minimap-open" title="实时位置与怪物雷达（点击打开全屏战术地图）">
          <canvas width="156" height="156" data-hud="minimap-canvas"></canvas>
          <span class="hud-minimap-caption">实时雷达 · Tab放大</span>
        </div>

        <div class="lego-panel hud-zoom-bar">
          <span style="font-size:10px;color:var(--text-dim);font-weight:800;">视野</span>
          <button type="button" class="btn-lego hud-zoom-btn" data-hud-btn="zoom-in" title="拉近视野 (+)">＋</button>
          <button type="button" class="btn-lego hud-zoom-btn is-mid" data-hud-btn="zoom-reset" title="点击还原默认视角 (0)">1x</button>
          <button type="button" class="btn-lego hud-zoom-btn" data-hud-btn="zoom-out" title="拉远视野 (-)">－</button>
        </div>
      </div>

      <!-- 顶部居中 -->
      <div class="hud-top-center">
        <div class="hud-pacing-row">
          <div class="hud-pacing-pill hidden" data-hud="pacing-pill"></div>
          <div class="hud-frenzy-pill hidden" data-hud="frenzy-pill"></div>
        </div>
        <div class="hud-banner hidden" data-hud="banner"></div>
        <div class="lego-panel hud-boss-bar-box hidden" data-hud="boss-box">
          <div class="hud-boss-head">
            <span class="hud-boss-name" data-hud="boss-name"></span>
            <span class="hud-boss-phase" data-hud="boss-phase"></span>
          </div>
          <div class="hud-boss-track">
            <div class="hud-boss-fill" data-hud="boss-fill" style="width:100%"></div>
          </div>
          <div style="text-align:right;font-size:11px;color:#fecaca;margin-top:3px;font-weight:700;" data-hud="boss-hp-text"></div>
        </div>
        <div class="lego-panel hud-dodge-prompt hidden" data-hud="dodge-prompt">
          <div class="hud-dodge-head">
            <div class="hud-dodge-title" data-hud="dodge-title"></div>
            <span class="hud-dodge-key" data-hud="dodge-hint"></span>
          </div>
          <div class="hud-dodge-track">
            <div class="hud-dodge-fill" data-hud="dodge-fill" style="width:100%"></div>
          </div>
        </div>
        <div class="lego-panel hud-boss-transform hidden" data-hud="boss-transform">
          <div class="hud-transform-badge" data-hud="transform-badge"></div>
          <div class="hud-transform-title" data-hud="transform-title"></div>
          <div class="hud-transform-sub" data-hud="transform-sub"></div>
          <div class="hud-transform-track">
            <div class="hud-transform-fill" data-hud="transform-fill" style="width:0%"></div>
          </div>
        </div>
      </div>

      <!-- 底部居中：醒目纯红主血条 + 护盾 + 生命垂危提示 -->
      <div class="lego-panel hud-center-hp-wrap" data-hud="center-hp-wrap">
        <div class="hud-center-hp-head">
          <span style="font-size:11px;font-weight:900;color:#fca5a5;letter-spacing:0.5px;">❤ 生命值</span>
          <span class="hud-low-hp-tag hidden" data-hud="low-hp-tag">⚠ 生命垂危</span>
        </div>
        <div class="hud-bar-track is-thin hidden" data-hud="shield-track" style="margin-bottom:4px;">
          <div class="hud-bar-fill hud-bar-shield" data-hud="shield-fill" style="width:0%"></div>
        </div>
        <div class="hud-center-hp-track">
          <div class="hud-bar-fill hud-bar-hp-red" data-hud="hp-fill" style="width:100%"></div>
          <span class="hud-center-hp-text" data-hud="hp-text">HP 120 / 120</span>
        </div>
      </div>

      <!-- 左下角 -->
      <div class="hud-bottom-left">
        <div class="hud-synergy-strip" data-hud="synergies"></div>
        <div class="hud-skills-row" data-hud="skills-row"></div>
        <div class="hud-hints-row">
          <span class="hud-key-pill" data-hud="dash-hint">[Space] 瞬步就绪</span>
          <span class="hud-key-pill hidden" data-hud="interact-hint">[E] 设施互动</span>
        </div>
      </div>

      <!-- 右下角 -->
      <div class="hud-bottom-right">
        <div class="lego-panel hud-combo-box hidden" data-hud="combo-box">
          <div class="hud-combo-num" data-hud="combo-num">0</div>
          <div class="hud-combo-label">COMBO 连击</div>
          <div class="hud-bar-track is-thin" style="margin-top:4px;margin-bottom:0;">
            <div class="hud-bar-fill" data-hud="combo-decay" style="width:100%;background:linear-gradient(90deg,#f97316,#fde047);"></div>
          </div>
        </div>
        <div class="lego-panel hud-facility-guide hidden" data-hud="fac-guide">
          <div class="facility-arrow" data-hud="fac-arrow">→</div>
          <div class="facility-guide-text">
            <div style="font-weight:800;color:#fde68a;" data-hud="fac-name"></div>
            <div style="font-size:11px;color:var(--text-dim);" data-hud="fac-meta"></div>
          </div>
        </div>
      </div>
    `;const t=n=>{const s=this.hudRoot.querySelector(n);if(!s)throw new Error(`HUD 元素缺失: ${n}`);return s};this.damageFlashEl=t('[data-hud="damage-flash"]'),this.lowHpVignetteEl=t('[data-hud="low-hp-vignette"]'),this.dodgeVignetteEl=t('[data-hud="dodge-vignette"]'),this.avatarEl=t('[data-hud="avatar"]'),this.ninjaNameEl=t('[data-hud="ninja-name"]'),this.lvEl=t('[data-hud="lv"]'),this.xpFillEl=t('[data-hud="xp-fill"]'),this.reviveEl=t('[data-hud="revive"]'),this.spinBadgeEl=t('[data-hud="spin-badge"]'),this.spinFillEl=t('[data-hud="spin-fill"]'),this.centerHpWrapEl=t('[data-hud="center-hp-wrap"]'),this.lowHpTagEl=t('[data-hud="low-hp-tag"]'),this.shieldTrackEl=t('[data-hud="shield-track"]'),this.shieldFillEl=t('[data-hud="shield-fill"]'),this.hpFillEl=t('[data-hud="hp-fill"]'),this.hpTextEl=t('[data-hud="hp-text"]'),this.zoneEl=t('[data-hud="zone"]'),this.timerEl=t('[data-hud="timer"]'),this.killsEl=t('[data-hud="kills"]'),this.studsEl=t('[data-hud="studs"]'),this.minimapCanvas=t('[data-hud="minimap-canvas"]'),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.zoomResetBtn=t('[data-hud-btn="zoom-reset"]'),this.worldHpEl=document.createElement("div"),this.worldHpEl.className="hud-world-player-hp hidden",this.worldShieldTrackEl=document.createElement("div"),this.worldShieldTrackEl.className="world-hp-shield-track hidden",this.worldShieldFillEl=document.createElement("div"),this.worldShieldFillEl.className="world-hp-shield-fill",this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);const e=document.createElement("div");e.className="world-hp-track",this.worldHpFillEl=document.createElement("div"),this.worldHpFillEl.className="world-hp-fill",e.appendChild(this.worldHpFillEl),this.worldHpEl.appendChild(this.worldShieldTrackEl),this.worldHpEl.appendChild(e),this.dmgLayer.appendChild(this.worldHpEl),this.pacingBadgeEl=t('[data-hud="pacing-pill"]'),this.frenzyBadgeEl=t('[data-hud="frenzy-pill"]'),this.bannerEl=t('[data-hud="banner"]'),this.bossBoxEl=t('[data-hud="boss-box"]'),this.bossNameEl=t('[data-hud="boss-name"]'),this.bossPhaseEl=t('[data-hud="boss-phase"]'),this.bossFillEl=t('[data-hud="boss-fill"]'),this.bossHpTextEl=t('[data-hud="boss-hp-text"]'),this.dodgePromptEl=t('[data-hud="dodge-prompt"]'),this.dodgeTitleEl=t('[data-hud="dodge-title"]'),this.dodgeHintEl=t('[data-hud="dodge-hint"]'),this.dodgeFillEl=t('[data-hud="dodge-fill"]'),this.transformBannerEl=t('[data-hud="boss-transform"]'),this.transformBadgeEl=t('[data-hud="transform-badge"]'),this.transformTitleEl=t('[data-hud="transform-title"]'),this.transformSubEl=t('[data-hud="transform-sub"]'),this.transformFillEl=t('[data-hud="transform-fill"]'),this.synergyStripEl=t('[data-hud="synergies"]');const i=t('[data-hud="skills-row"]');this.dashHintEl=t('[data-hud="dash-hint"]'),this.interactHintEl=t('[data-hud="interact-hint"]'),this.comboBoxEl=t('[data-hud="combo-box"]'),this.comboNumEl=t('[data-hud="combo-num"]'),this.comboDecayFillEl=t('[data-hud="combo-decay"]'),this.facGuideBoxEl=t('[data-hud="fac-guide"]'),this.facArrowEl=t('[data-hud="fac-arrow"]'),this.facNameEl=t('[data-hud="fac-name"]'),this.facMetaEl=t('[data-hud="fac-meta"]');for(let n=0;n<ba;n++){const s=document.createElement("div");s.className="skill-slot";const o=document.createElement("div");o.className="skill-slot-cd hidden";const r=document.createElement("span");r.className="skill-slot-icon",r.textContent="空";const l=document.createElement("span");l.className="skill-slot-lv",l.textContent="槽位";const c=document.createElement("div");c.className="skill-tooltip",c.textContent="空技能槽：升级三选一时可学习新元素忍术。",s.appendChild(o),s.appendChild(r),s.appendChild(l),s.appendChild(c),i.appendChild(s),this.skillSlots.push({root:s,cdMask:o,iconEl:r,lvEl:l,tooltipEl:c,lastKey:""})}this.supportSlotEl=document.createElement("div"),this.supportSlotEl.className="support-slot-circle",this.supportCdEl=document.createElement("div"),this.supportCdEl.className="skill-slot-cd hidden",this.supportCdEl.style.borderRadius="50%",this.supportIconEl=document.createElement("span"),this.supportIconEl.className="skill-slot-icon",this.supportIconEl.style.fontSize="14px",this.supportIconEl.textContent="援",this.supportLvEl=document.createElement("span"),this.supportLvEl.className="skill-slot-lv",this.supportLvEl.textContent="第5格",this.supportTooltipEl=document.createElement("div"),this.supportTooltipEl.className="skill-tooltip",this.supportTooltipEl.textContent="第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！",this.supportSlotEl.appendChild(this.supportCdEl),this.supportSlotEl.appendChild(this.supportIconEl),this.supportSlotEl.appendChild(this.supportLvEl),this.supportSlotEl.appendChild(this.supportTooltipEl),i.appendChild(this.supportSlotEl),t('[data-hud-btn="map"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="minimap-open"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="pause"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onTogglePause()}),t('[data-hud-btn="zoom-in"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(-.15)}),t('[data-hud-btn="zoom-out"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(.15)}),this.zoomResetBtn.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomReset()})}renderMinimap(t){const e=this.minimapCtx;if(!e)return;const i=this.minimapCanvas.width,n=(h,d)=>[(h+Qn)/Qi*i,(d+Qn)/Qi*i];e.clearRect(0,0,i,i),e.fillStyle="#0f172a",e.fillRect(0,0,i,i);for(let h=zi.length-1;h>=0;h--){const d=zi[h],[u,f]=n(d.minX,d.minZ),[g,v]=n(d.maxX,d.maxZ);e.fillStyle=`${d.themeColor}28`,e.fillRect(u,f,g-u,v-f),e.strokeStyle=`${d.themeColor}55`,e.lineWidth=1,e.strokeRect(u,f,g-u,v-f)}const[s,o]=n(0,0);e.strokeStyle="rgba(226, 232, 240, 0.25)",e.lineWidth=4,e.beginPath(),e.moveTo(s,4),e.lineTo(s,i-4),e.moveTo(4,o),e.lineTo(i-4,o),e.stroke();for(const h of t.facilities){const d=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,u=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,[f,g]=n(d,u);e.beginPath(),e.arc(f,g,h.state==="active"?4.2:3.2,0,Math.PI*2),e.fillStyle=h.state==="completed"?"#64748b":h.state==="active"?"#fde047":"#38bdf8",e.fill(),h.state!=="completed"&&(e.strokeStyle="#0f172a",e.lineWidth=1,e.stroke())}for(let h=0;h<t.minimapEnemies.length;h++){const d=t.minimapEnemies[h],[u,f]=n(d.x,d.z);d.isTreasure?(e.save(),e.translate(u,f),e.rotate(Math.PI*.25),e.fillStyle="#fef08a",e.fillRect(-3.6,-3.6,7.2,7.2),e.strokeStyle="#f59e0b",e.lineWidth=1.6,e.strokeRect(-3.6,-3.6,7.2,7.2),e.restore()):d.isBoss?(e.beginPath(),e.arc(u,f,5.2,0,Math.PI*2),e.fillStyle="#e11d48",e.fill(),e.strokeStyle="#fde047",e.lineWidth=1.5,e.stroke()):d.isElite?(e.beginPath(),e.arc(u,f,3,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()):(e.fillStyle="#f87171",e.fillRect(u-1.3,f-1.3,2.6,2.6))}const[r,l]=n(t.player.x,t.player.z);e.save(),e.translate(r,l);const c=Math.atan2(Math.sin(t.player.facing),Math.cos(t.player.facing));e.rotate(-c+Math.PI*.5),e.beginPath(),e.moveTo(6.5,0),e.lineTo(-4.2,-4.2),e.lineTo(-2.2,0),e.lineTo(-4.2,4.2),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#22c55e",e.lineWidth=1.6,e.stroke(),e.restore()}initDamagePool(){for(let t=0;t<xg;t++){const e=document.createElement("div");e.className="dmg-float hidden",this.dmgLayer.appendChild(e),this.dmgPool.push({el:e,active:!1,worldX:0,worldY:0,worldZ:0,age:0,duration:.7,driftX:0,isCrit:!1,isSynergy:!1})}}positionDamageSlot(t,e,i,n){const s=Math.min(1,t.age/t.duration);if(this.projVec.set(t.worldX,t.worldY+s*1.15,t.worldZ),this.projVec.project(e),this.projVec.z>1){t.el.style.opacity="0";return}const o=(this.projVec.x*.5+.5)*i+t.driftX*s,r=(-this.projVec.y*.5+.5)*n-s*26,l=t.isCrit||t.isSynergy?1.15-s*.2:1-s*.1,c=s<.7?1:Math.max(0,1-(s-.7)/.3);t.el.style.opacity=c.toFixed(2),t.el.style.transform=`translate3d(${o.toFixed(1)}px, ${r.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(2)})`}updateSynergyStrip(t){const e=t.synergies.filter(n=>n.active).map(n=>n.id),i=e.join(",");if(i!==this.lastSynergyKey){if(this.lastSynergyKey=i,e.length===0){this.synergyStripEl.innerHTML="";return}this.synergyStripEl.innerHTML=e.map(n=>{const s=ts[n];return`<span class="hud-synergy-badge" style="--syn-color:${s.color};">⚡ ${s.name}</span>`}).join("")}}updateSkillSlots(t){for(let e=0;e<ba;e++){const i=this.skillSlots[e],n=t[e];if(!n){i.lastKey!=="empty"&&(i.lastKey="empty",i.root.className="skill-slot",i.root.style.removeProperty("--slot-color"),i.iconEl.textContent="空",i.iconEl.style.color="#64748b",i.lvEl.textContent=`槽${e+1}`,i.cdMask.classList.add("hidden"),i.tooltipEl.textContent="空忍术槽：升级三选一时可习得全新元素忍术。");continue}const s=re[n.id],o=`${n.id}:${n.level}:${n.isGolden?1:0}`;if(i.lastKey!==o&&(i.lastKey=o,i.root.className=`skill-slot is-filled ${n.isGolden?"is-golden":""}`,i.root.style.setProperty("--slot-color",s.color),i.iconEl.textContent=s.iconLabel,i.iconEl.style.color=n.isGolden?"#fef08a":s.color,i.lvEl.textContent=n.isGolden?"黄金★":`Lv.${n.level}`,i.tooltipEl.innerHTML=`
          <div style="font-weight:900;color:${n.isGolden?"#fde047":s.color};margin-bottom:3px;">
            ${n.isGolden?s.lv5Name:s.name} (Lv.${n.level}/5)
          </div>
          <div>${n.isGolden?s.lv5Description:s.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${n.maxCooldown.toFixed(2)}s · ${s.tag}</div>
        `),n.cooldownTimer>.04&&n.maxCooldown>0){const r=Math.min(1,n.cooldownTimer/n.maxCooldown);i.cdMask.classList.remove("hidden"),i.cdMask.style.transform=`scaleY(${r.toFixed(3)})`}else i.cdMask.classList.add("hidden")}}updateSupportSlot(t){if(!t){this.lastSupportKey!=="none"&&(this.lastSupportKey="none",this.supportSlotEl.className="support-slot-circle",this.supportSlotEl.style.removeProperty("--sup-color"),this.supportIconEl.textContent="援",this.supportIconEl.style.color="#64748b",this.supportLvEl.textContent="第5格",this.supportCdEl.classList.add("hidden"),this.supportTooltipEl.textContent="第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！");return}const e=Pi[t.id],i=t.id;if(this.lastSupportKey!==i&&(this.lastSupportKey=i,this.supportSlotEl.className="support-slot-circle is-active",this.supportSlotEl.style.setProperty("--sup-color",e.color),this.supportIconEl.textContent=e.name.slice(0,1),this.supportIconEl.style.color=e.color,this.supportTooltipEl.innerHTML=`
        <div style="font-weight:900;color:${e.color};margin-bottom:3px;">${e.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${e.subtitle}</div>
        <div>${e.description}</div>
      `),t.activeTimer>0)this.supportLvEl.textContent=`${t.activeTimer.toFixed(1)}s`,this.supportCdEl.classList.add("hidden");else if(t.cooldownTimer>.05){this.supportLvEl.textContent=`${Math.ceil(t.cooldownTimer)}s`;const n=Math.min(1,t.cooldownTimer/e.cooldown);this.supportCdEl.classList.remove("hidden"),this.supportCdEl.style.transform=`scaleY(${n.toFixed(3)})`}else this.supportLvEl.textContent="就绪",this.supportCdEl.classList.add("hidden")}updateFacilityGuide(t,e,i){const n=i.filter(f=>f.state!=="completed");if(n.length===0){this.facGuideBoxEl.classList.add("hidden");return}let s=n.find(f=>f.state==="active")??n[0],o=1/0;if(s.state!=="active")for(const f of n){const g=Math.hypot(f.x-t,f.z-e);g<o&&(o=g,s=f)}const r=s.type==="escort_cart"&&s.cartX!==void 0?s.cartX:s.x,l=s.type==="escort_cart"&&s.cartZ!==void 0?s.cartZ:s.z,c=r-t,h=l-e,d=Math.hypot(c,h),u=Math.atan2(h,c)*180/Math.PI;if(this.facGuideBoxEl.classList.remove("hidden"),this.facArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`,this.facArrowEl.style.borderColor=s.state==="active"?"#34d399":"#fbbf24",this.facNameEl.textContent=s.name,s.state==="active"){const f=s.target>0?Math.min(100,Math.round(s.progress/s.target*100)):0;this.facMetaEl.textContent=`进行中 ${f}% · 距 ${Math.round(d)}m`}else this.facMetaEl.textContent=`${s.zoneName} · 距 ${Math.round(d)}m`}}const lc=["① 键鼠与触屏操作","② 8大忍术与6条连携","③ E键设施与第5格援护","④ 双模式与Boss攻略"];class yg{constructor(t,e){_(this,"backdrop");_(this,"tabsEl");_(this,"contentEl");_(this,"callbacks");_(this,"activeTab",0);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.style.zIndex="55",this.backdrop.innerHTML=`
      <div class="lego-panel modal-box" style="width:min(920px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">📖 幻影忍者战术教学手册</h2>
          <button type="button" class="btn-lego" data-manual-close>关闭手册</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="manual-tabs" data-manual-tabs></div>
          <div data-manual-content></div>
        </div>
      </div>
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector("[data-manual-tabs]"),n=this.backdrop.querySelector("[data-manual-content]");if(!i||!n)throw new Error("教学手册容器缺失");this.tabsEl=i,this.contentEl=n,this.backdrop.querySelector("[data-manual-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.close()}),this.renderTabs(),this.renderContent()}open(t=0){this.activeTab=Math.max(0,Math.min(lc.length-1,t)),this.renderTabs(),this.renderContent(),this.backdrop.classList.remove("hidden")}close(){this.backdrop.classList.add("hidden"),this.callbacks.onClose?.()}isOpen(){return!this.backdrop.classList.contains("hidden")}dispose(){this.backdrop.remove()}renderTabs(){this.tabsEl.innerHTML=lc.map((t,e)=>`
        <button
          type="button"
          class="manual-tab-btn ${e===this.activeTab?"is-active":""}"
          data-tab-idx="${e}"
        >
          ${t}
        </button>
      `).join(""),this.tabsEl.querySelectorAll("[data-tab-idx]").forEach(t=>{t.addEventListener("click",()=>{const e=Number(t.dataset.tabIdx);!Number.isNaN(e)&&e!==this.activeTab&&(this.callbacks.onUiClick(),this.activeTab=e,this.renderTabs(),this.renderContent())})})}renderContent(){switch(this.activeTab){case 0:this.contentEl.innerHTML=this.buildControlsHtml();break;case 1:this.contentEl.innerHTML=this.buildSkillsSynergiesHtml();break;case 2:this.contentEl.innerHTML=this.buildFacilitiesSupportHtml();break;case 3:this.contentEl.innerHTML=this.buildModesBossesHtml();break}}buildControlsHtml(){return`
      <div class="manual-grid">
        <div class="manual-card">
          <div style="font-weight:900;color:#fde68a;margin-bottom:6px;">⌨ 桌面端键鼠操控</div>
          <div><b>W / A / S / D</b> 或 <b>方向键</b>：八向移动（走位躲避与聚怪）</div>
          <div><b>Space</b> 或 <b>Shift</b>：忍者瞬步闪避（短时间无敌穿过敌群）</div>
          <div><b>Q 键</b>：能量蓄满后激活「幻影旋转术」，高速旋转清场</div>
          <div><b>E 键</b>：靠近地图发光设施圆环时，激活机关任务</div>
          <div><b>Tab 键</b>：随时切换「旋风古镇与港湾」战术全图</div>
          <div><b>Esc / P 键</b>：暂停战斗，查看完整构筑与连携伤害统计</div>
          <div><b>1 / 2 / 3</b> 与 <b>R 键</b>：升级选卡快捷选择，R 键消耗次数重抽</div>
          <div><b>鼠标滚轮 / + / - / 0</b>：自由缩放视野远近（55% ~ 200%，按 0 复位）</div>
          <div><b>右上实时小地图</b>：查看街区、敌人红点与设施位置，点击可放大战术全图</div>
        </div>
        <div class="manual-card">
          <div style="font-weight:900;color:#38bdf8;margin-bottom:6px;">📱 移动端触屏操控</div>
          <div><b>左下角虚拟摇杆</b>：高灵敏度多指触控方向，支持边走位边放技能</div>
          <div><b>双指捏合缩放</b>：在屏幕上双指张合可直接拉近或拉远战场视野</div>
          <div><b>右下角「旋」大按键</b>：能量蓄满发光时点击释放幻影旋转术</div>
          <div><b>右下角「⚡ 瞬步」</b>：触发闪避翻滚脱离包围圈</div>
          <div><b>右下角「E 互动」</b>：靠近街区机关时高亮提示，点击立刻启动</div>
          <div><b>右上辅助键「图 / 停」</b>：一键打开战术全图或暂停统计界面</div>
          <div style="margin-top:6px;color:#fde047;">提示：可在「系统设置」中手动开启/关闭虚拟摇杆，或保持「自动检测」。</div>
        </div>
      </div>
    `}buildSkillsSynergiesHtml(){const t=ih.map(i=>`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${i.color};">${i.iconLabel} · ${i.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">${i.tag}</span>
          </div>
          <div style="margin-top:4px;">${i.description}</div>
          <div style="margin-top:5px;color:#fde047;font-size:11px;">
            ★ Lv.5 黄金终阶 · ${i.lv5Name}：${i.lv5Description}
          </div>
        </div>
      `).join("");return`
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">6 条双元素即时连携（同时持有对应双元素忍术即自动触发）</div>
      <div class="manual-grid" style="margin-bottom:14px;">${mn.map(i=>{const n=re[i.skillsHint[0]],s=re[i.skillsHint[1]];return`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="font-weight:900;color:${i.color};">⚡ ${i.name}</div>
          <div style="font-size:11px;color:#fde68a;margin:3px 0;">
            推荐组合：<b>${n.name}</b> + <b>${s.name}</b>
          </div>
          <div>${i.description}</div>
        </div>
      `}).join("")}</div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">8 种自动元素忍术（最多装备 4 个，升至 Lv.5 觉醒黄金终阶）</div>
      <div class="manual-grid">${t}</div>
    `}buildFacilitiesSupportHtml(){const t=Xn.map(i=>`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${i.color};">${i.name}</span>
            <span style="font-size:11px;color:#fde68a;">${i.zoneName}</span>
          </div>
          <div style="margin-top:4px;">${i.rewardDesc}</div>
        </div>
      `).join(""),e=nh.map(i=>`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${i.color};">${i.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">冷却 ${i.cooldown}s · 持续 ${i.duration}s</span>
          </div>
          <div style="margin-top:4px;">${i.description}</div>
        </div>
      `).join("");return`
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">5 处街区 E 键设施事件（右下角箭头实时指路）</div>
      <div class="manual-grid" style="margin-bottom:14px;">${t}</div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">第 5 格强力召唤援护（完成设施后三选一获取）</div>
      <div class="manual-grid">${e}</div>
    `}buildModesBossesHtml(){return`
      <div class="manual-grid" style="margin-bottom:14px;">
        <div class="manual-card" style="border-left:3px solid #fbbf24;">
          <div style="font-weight:900;color:#fbbf24;margin-bottom:4px;">⚔ 10 分钟多 Boss 决战</div>
          <div>3:00 迎战萨穆凯、6:00 迎战蛇怪派梭、10:00 迎来最终暗影四臂加满都！击败加满都即可通关并收获丰厚 Studs。</div>
        </div>
        <div class="manual-card" style="border-left:3px solid #38bdf8;">
          <div style="font-weight:900;color:#38bdf8;margin-bottom:4px;">∞ 独立无尽刷怪</div>
          <div>无时间上限，敌潮随时间呈波次暴涨并定期刷新精英与 Boss 变体，尽情凑齐黄金终阶与多条元素连携冲击极限高分！</div>
        </div>
      </div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">三大反派 Boss 档案与应对建议（注意地面红线与红圈预警，善用 Space 瞬步）</div>
      <div class="manual-grid">${Object.values(he).map(e=>{const i=Math.floor(e.spawnTimeSec/60),n=String(e.spawnTimeSec%60).padStart(2,"0");return`
          <div class="manual-card" style="border-left:3px solid ${e.accentColor};">
            <div style="display:flex;justify-content:space-between;font-weight:900;">
              <span style="color:${e.accentColor};">${e.name} · ${e.title}</span>
              <span style="color:#fde047;">${i}:${n} 降临</span>
            </div>
            <div style="margin-top:5px;">技能威胁：${e.skillsDesc}</div>
            <div style="margin-top:4px;color:#94a3b8;">基础生命 ${e.baseHp.toLocaleString()} · 移动速度 ${e.speed}</div>
          </div>
        `}).join("")}</div>
    `}}function cc(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class bg{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"saveData");_(this,"selectedMode","boss_10m");_(this,"selectedDifficulty","standard");_(this,"selectedNinja","kai");_(this,"devModeEnabled",!1);_(this,"brandTapCount",0);_(this,"lastBrandTapMs",0);this.saveData=e,this.callbacks=i,this.root=document.createElement("div"),this.root.className="main-menu-overlay",t.appendChild(this.root),this.render()}setVisible(t){this.root.classList.toggle("hidden",!t)}setSaveData(t){this.saveData=t,this.render()}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.render())}dispose(){this.root.remove()}render(){const t=fe[this.selectedNinja],e=re[t.initialSkill],i=this.saveData.records.boss_10m,n=this.saveData.records.endless,s=Object.values(this.saveData.talents).some(o=>o>0);this.root.innerHTML=`
      <div class="menu-topbar">
        <div class="menu-brand">
          <div class="menu-emblem">旋</div>
          <div>
            <h1 class="menu-title-cn">乐高幻影忍者：旋风电涌</h1>
            <div class="menu-title-sub">LEGO NINJAGO · SPINJITZU SURGE</div>
          </div>
        </div>
        <div class="menu-top-actions">
          <div class="stud-wallet-pill" title="局外强化货币 Studs 圆钉">
            <span class="stud-coin-icon"></span>
            <span>${this.saveData.studs.toLocaleString()} Studs</span>
          </div>
          ${this.devModeEnabled?'<button type="button" class="btn-lego btn-lego-primary" data-action="dev-studio" title="F9 可随时开启/关闭开发者模式">🎬 开发者摄影棚</button>':""}
          <button type="button" class="btn-lego" data-action="manual">📖 操作与机制手册</button>
          <button type="button" class="btn-lego" data-action="settings">⚙ 系统设置</button>
        </div>
      </div>

      <div class="menu-grid">
        <div class="menu-left-col">
          <!-- 模式与难度 -->
          <div class="lego-panel">
            <div class="lego-studs-strip"></div>
            <div class="menu-section">
              <div class="menu-section-head">
                <div class="menu-section-title">1. 选择作战模式与难度</div>
                <span style="font-size:11px;color:var(--text-dim);">含 6 大街区与 5 处 E 键机关</span>
              </div>

              <div class="mode-cards-row">
                <button type="button" class="mode-card ${this.selectedMode==="boss_10m"?"is-selected":""}" data-mode="boss_10m">
                  <div class="mode-card-title">
                    <span>⚔ 10 分钟多 Boss 决战</span>
                    <span style="font-size:11px;color:#fbbf24;">主线闯关</span>
                  </div>
                  <div class="mode-card-desc">3:00 萨穆凯 · 6:00 派梭 · 10:00 暗影四臂加满都，逐波迎战三大反派霸主！</div>
                  <div class="mode-record-line">
                    最佳 ${cc(i.bestTimeSec)} · 通关 ${i.clearedCount} 次 · 最高击破 ${i.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode==="endless"?"is-selected":""}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${cc(n.bestTimeSec)} · 最高击破 ${n.bestKills} · 连击 ${n.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${["standard","hard","custom"].map(o=>{const r=Zi(o,this.saveData.customDifficulty);return`
                      <button type="button" class="diff-pill ${this.selectedDifficulty===o?"is-selected":""}" data-diff="${o}">
                        <span>${o==="hard"?"🔥 ":o==="custom"?"⚙ ":"🛡 "}${r.name}</span>
                        <span style="color:var(--text-dim);font-weight:600;">
                          敌血×${r.enemyHpMult} · Studs×${r.studsMult}
                        </span>
                      </button>
                    `}).join("")}
              </div>

              ${this.selectedDifficulty==="custom"?this.renderCustomDifficultyHtml():""}

              <div class="flow-director-row">
                <div>
                  <div style="font-size:12px;font-weight:800;color:#e2e8f0;">🧠 温和心流导演 AI</div>
                  <div style="font-size:11px;color:var(--text-dim);">0.8x~1.35x 软区间弹性调节怪潮并保护升级 12 秒爽窗，不锁死天胡秒怪</div>
                </div>
                <button
                  type="button"
                  class="btn-lego ${this.saveData.settings.flowDirectorEnabled?"btn-lego-jade":""}"
                  style="padding:5px 12px;font-size:12px;flex-shrink:0;"
                  data-action="toggle-flow"
                >
                  ${this.saveData.settings.flowDirectorEnabled?"✓ 已开启":"已关闭"}
                </button>
              </div>
            </div>
          </div>

          <!-- 五忍选择 -->
          <div class="lego-panel">
            <div class="lego-studs-strip"></div>
            <div class="menu-section">
              <div class="menu-section-head">
                <div class="menu-section-title">2. 选择出战乐高忍者</div>
                <span style="font-size:11px;color:var(--text-dim);">每位忍者拥有独立 Q 键旋风术与被动</span>
              </div>

              <div class="ninja-grid">
                ${P0.map(o=>`
                    <button
                      type="button"
                      class="ninja-card ${o.id===this.selectedNinja?"is-selected":""}"
                      data-ninja="${o.id}"
                      style="--ninja-color:${o.color};--ninja-accent:${o.accentColor};"
                    >
                      <div class="lego-head-avatar" style="--ninja-color:${o.color};">
                        <div class="lego-head-visor" style="background:${o.accentColor};">
                          <span class="lego-head-eye"></span>
                          <span class="lego-head-eye"></span>
                        </div>
                      </div>
                      <div class="ninja-name">${o.name}</div>
                      <div class="ninja-title-tag">${o.title}</div>
                    </button>
                  `).join("")}
              </div>

              <div class="ninja-detail-box">
                <div>
                  <div style="margin-bottom:4px;">
                    <strong style="color:${t.accentColor};">${t.name}</strong> · ${t.title}
                  </div>
                  <div style="color:var(--text-dim);margin-bottom:6px;">
                    生命 <b>${t.baseHp}</b> · 移速 <b>${t.baseSpeed}</b> · 伤害倍率 <b>${Math.round(t.baseDamage*100)}%</b>
                  </div>
                  <div><strong>初始忍术：</strong>${e.name}（${e.tag}）</div>
                </div>
                <div>
                  <div style="margin-bottom:5px;">
                    <strong>专属被动 · ${t.passiveName}：</strong>${t.passiveDesc}
                  </div>
                  <div>
                    <strong>Q 旋风术 · ${t.spinjitzuName}：</strong>${t.spinjitzuDesc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：Studs 天赋抽屉与出击按钮 -->
        <div class="menu-right-col">
          <div class="lego-panel" style="flex:1;display:flex;flex-direction:column;">
            <div class="lego-studs-strip"></div>
            <div class="menu-section" style="flex:1;display:flex;flex-direction:column;">
              <div class="menu-section-head">
                <div class="menu-section-title">3. Studs 局外天赋强化</div>
                <button
                  type="button"
                  class="btn-lego btn-lego-danger"
                  style="padding:4px 10px;font-size:11px;"
                  data-action="refund"
                  ${s?"":"disabled"}
                >
                  ↺ 一键退还重置
                </button>
              </div>

              <div class="talent-list" style="flex:1;">
                ${k0.map(o=>{const r=this.saveData.talents[o.id]??0,l=r>=o.maxLevel,c=l?0:fr(o.id,r),h=!l&&this.saveData.studs>=c,d=+(r*o.bonusPerLevel).toFixed(2),u=Array.from({length:o.maxLevel},(f,g)=>`<span class="talent-pip ${g<r?"is-filled":""}"></span>`).join("");return`
                    <div class="talent-item">
                      <div class="talent-info">
                        <div class="talent-name-row">
                          <span>${o.name}</span>
                          <span class="talent-lv-badge">Lv.${r}/${o.maxLevel}</span>
                          ${r>0?`<span style="font-size:11px;color:#34d399;">+${d}${o.unit}</span>`:""}
                        </div>
                        <div class="talent-desc">${o.description}</div>
                        <div class="talent-pips">${u}</div>
                      </div>
                      <button
                        type="button"
                        class="btn-lego ${h?"btn-lego-primary":""}"
                        data-upgrade-talent="${o.id}"
                        ${h?"":"disabled"}
                        style="min-width:86px;padding:7px 10px;font-size:12px;"
                      >
                        ${l?"已满级":`<span class="stud-coin-icon" style="width:13px;height:13px;"></span>${c}`}
                      </button>
                    </div>
                  `}).join("")}
              </div>

              <div style="margin-top:14px;">
                <button type="button" class="btn-lego btn-lego-primary menu-start-btn" data-action="start">
                  ⚡ 立即出击 · 开启旋风对决
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.bindEvents()}bindEvents(){this.root.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;e!==this.selectedMode&&(this.callbacks.onUiClick(),this.selectedMode=e,this.render())})}),this.root.querySelectorAll("[data-diff]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.diff;e!==this.selectedDifficulty&&(this.callbacks.onUiClick(),this.selectedDifficulty=e,this.render())})}),this.root.querySelectorAll("[data-ninja]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.ninja;e!==this.selectedNinja&&(this.callbacks.onUiClick(),this.selectedNinja=e,this.render())})}),this.root.querySelectorAll("[data-upgrade-talent]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.upgradeTalent;this.callbacks.onUiClick(),this.callbacks.onUpgradeTalent(e)})}),this.root.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRefundTalents()}),this.root.querySelector('[data-action="manual"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenManual()}),this.root.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenSettings()}),this.root.querySelector('[data-action="dev-studio"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onEnterDevStudio()}),this.root.querySelector(".menu-brand")?.addEventListener("click",()=>{const t=Date.now();t-this.lastBrandTapMs>1800&&(this.brandTapCount=0),this.lastBrandTapMs=t,this.brandTapCount+=1,this.brandTapCount>=5&&(this.brandTapCount=0,this.callbacks.onToggleDevMode())}),this.root.querySelector('[data-action="start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onStartRun(this.selectedMode,this.selectedDifficulty,this.selectedNinja)}),this.root.querySelectorAll("[data-custom-diff]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.customDiff,i=Number(t.value),n=this.root.querySelector(`[data-custom-val="${e}"]`);n&&(n.textContent=`${i.toFixed(2).replace(/\.?0+$/,"")}x`);const s={...this.saveData.customDifficulty??gi,[e]:i};this.saveData={...this.saveData,customDifficulty:s};const o=Zi("custom",s),r=this.root.querySelector("[data-custom-studs]");r&&(r.textContent=`Studs 收益 ×${o.studsMult}`);const l=this.root.querySelector('[data-diff="custom"] span:last-child');l&&(l.textContent=`敌血×${o.enemyHpMult} · Studs×${o.studsMult}`)}),t.addEventListener("change",()=>{const e=t.dataset.customDiff;this.callbacks.onUpdateCustomDifficulty({[e]:Number(t.value)})})}),this.root.querySelector("[data-custom-reset]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCustomDifficulty()}),this.root.querySelector('[data-action="toggle-flow"]')?.addEventListener("click",()=>{this.callbacks.onUiClick();const t=!this.saveData.settings.flowDirectorEnabled;this.callbacks.onToggleFlowDirector(t)})}renderCustomDifficultyHtml(){const t=this.saveData.customDifficulty??gi,e=Zi("custom",t),i=[{key:"enemyHpMult",label:"怪物血量",min:.5,max:3,step:.1,val:t.enemyHpMult},{key:"enemyDamageMult",label:"怪物伤害",min:.5,max:3,step:.1,val:t.enemyDamageMult},{key:"enemySpeedMult",label:"怪物移速",min:.7,max:1.8,step:.05,val:t.enemySpeedMult},{key:"spawnRateMult",label:"刷怪速率",min:.5,max:2.5,step:.1,val:t.spawnRateMult}];return`
      <div class="custom-diff-panel">
        <div class="custom-diff-head">
          <span style="font-weight:800;color:#fde68a;">⚙ 自定义难度微调</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="custom-studs-badge" data-custom-studs>Studs 收益 ×${e.studsMult}</span>
            <button type="button" class="btn-lego" style="padding:3px 8px;font-size:11px;" data-custom-reset>恢复默认</button>
          </div>
        </div>
        <div class="custom-diff-grid">
          ${i.map(n=>`
              <label class="custom-diff-item">
                <div style="display:flex;justify-content:space-between;font-size:11px;">
                  <span>${n.label}</span>
                  <strong style="color:#fde047;" data-custom-val="${n.key}">${n.val.toFixed(2).replace(/\.?0+$/,"")}x</strong>
                </div>
                <input
                  type="range"
                  class="setting-range"
                  min="${n.min}"
                  max="${n.max}"
                  step="${n.step}"
                  value="${n.val}"
                  data-custom-diff="${n.key}"
                />
              </label>
            `).join("")}
        </div>
      </div>
    `}}function hc(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Sg{constructor(t,e,i){_(this,"modalBackdrop");_(this,"settingsBackdrop");_(this,"callbacks");_(this,"settings");_(this,"lastRenderSig","");_(this,"currentPhase","menu");this.settings={...e},this.callbacks=i,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop hidden",t.appendChild(this.modalBackdrop),this.settingsBackdrop=document.createElement("div"),this.settingsBackdrop.className="modal-backdrop hidden",this.settingsBackdrop.style.zIndex="50",t.appendChild(this.settingsBackdrop)}setSettings(t){this.settings={...t}}openSettings(){this.renderSettingsModal(),this.settingsBackdrop.classList.remove("hidden")}closeSettings(){this.settingsBackdrop.classList.add("hidden")}isSettingsOpen(){return!this.settingsBackdrop.classList.contains("hidden")}sync(t){if(this.currentPhase=t.phase,!["levelup","support_pick","paused","victory","gameover"].includes(t.phase)){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig="";return}if(this.modalBackdrop.classList.remove("hidden"),t.phase==="levelup"){const i=this.buildLevelupSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderLevelUp(t));return}if(t.phase==="support_pick"){const i=this.buildSupportSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSupportPick(t));return}if(t.phase==="paused"){const i=this.buildPausedSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderPaused(t));return}if(t.phase==="victory"||t.phase==="gameover"){const i=`${t.phase}:${Math.floor(t.elapsedSec)}:${t.kills}`;i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSummary(t))}}hidePhaseModal(){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig=""}dispose(){this.modalBackdrop.remove(),this.settingsBackdrop.remove()}buildLevelupSignature(t){const i=(t.upgradeCards??[]).map(n=>`${n.kind}:${n.skillId??n.modId??n.title}:${n.nextLevel??0}`).join("|");return`levelup:${t.player.level}:${t.player.rerollsLeft}:${i}`}renderLevelUp(t){const e=t.upgradeCards??[],i=t.player.rerollsLeft;this.modalBackdrop.innerHTML=`
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <div>
            <h2 class="modal-title">⚡ 升级突破 · 忍术强化三选一 (LV.${t.player.level})</h2>
            <div style="font-size:12px;color:var(--text-dim);margin-top:2px;">
              按键盘 <b>1 / 2 / 3</b> 或点击卡片选择；拥有双元素即可立刻接通元素连携！
            </div>
          </div>
          <button
            type="button"
            class="btn-lego ${i>0?"btn-lego-primary":""}"
            data-reroll
            ${i>0?"":"disabled"}
          >
            🎲 [R] 重抽 (${i})
          </button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="cards-3-grid">
            ${e.map((n,s)=>this.renderUpgradeCardHtml(n,s)).join("")}
          </div>
        </div>
      </div>
    `,this.modalBackdrop.querySelector("[data-reroll]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRerollUpgrades()}),this.modalBackdrop.querySelectorAll("[data-pick-upgrade]").forEach(n=>{n.addEventListener("click",()=>{const s=Number(n.dataset.pickUpgrade);this.callbacks.onUiClick(),this.callbacks.onPickUpgrade(s)})})}renderUpgradeCardHtml(t,e){const i=(t.unlocksSynergies??[]).map(o=>`<div class="synergy-unlock-pill">⚡ 接入后点亮【${ts[o].name}】连携</div>`).join(""),n=t.isGoldenNext?'<div class="golden-next-pill">★ 黄金终阶觉醒！质变全屏/多段强化</div>':"",s=t.nextLevel!==void 0?`<span style="font-size:11px;color:#fde047;margin-left:6px;">Lv.${t.currentLevel??0} → Lv.${t.nextLevel}</span>`:"";return`
      <button
        type="button"
        class="pick-card ${t.isGoldenNext?"is-golden-next":""}"
        data-pick-upgrade="${e}"
        style="--card-accent:${t.badgeColor};"
      >
        <span class="pick-card-key">${e+1}</span>
        <div class="pick-card-sub">${t.subtitle}${s}</div>
        <div class="pick-card-title">${t.title}</div>
        <div class="pick-card-desc">${t.description}</div>
        <div class="pick-card-badges">
          ${n}
          ${i}
        </div>
      </button>
    `}buildSupportSignature(t){return`support:${(t.supportCards??[]).map(i=>`${i.kind}:${i.supportId??i.title}`).join("|")}`}renderSupportPick(t){const e=t.supportCards??[];this.modalBackdrop.innerHTML=`
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <div>
            <h2 class="modal-title">🏮 设施净化成功 · 第 5 格强力援护三选一</h2>
            <div style="font-size:12px;color:var(--text-dim);margin-top:2px;">
              按 <b>1 / 2 / 3</b> 或点击选择强力召唤单位或秘宝补给！
            </div>
          </div>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="cards-3-grid">
            ${e.map((i,n)=>`
                  <button
                    type="button"
                    class="pick-card"
                    data-pick-support="${n}"
                    style="--card-accent:${i.color};"
                  >
                    <span class="pick-card-key">${n+1}</span>
                    <div class="pick-card-sub">${i.subtitle}</div>
                    <div class="pick-card-title">${i.title}</div>
                    <div class="pick-card-desc">${i.description}</div>
                  </button>
                `).join("")}
          </div>
        </div>
      </div>
    `,this.modalBackdrop.querySelectorAll("[data-pick-support]").forEach(i=>{i.addEventListener("click",()=>{const n=Number(i.dataset.pickSupport);this.callbacks.onUiClick(),this.callbacks.onPickSupport(n)})})}buildPausedSignature(t){const e=t.synergies.map(n=>`${n.id}:${n.active?1:0}:${n.triggerCount}:${Math.round(n.totalDamage)}`).join(","),i=t.skills.map(n=>`${n.id}:${n.level}`).join(",");return`paused:${t.player.level}:${t.kills}:${i}:${e}`}renderPaused(t){const e=fe[t.ninjaId],{player:i}=t,n=t.skills.map(h=>{const d=re[h.id];return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${h.isGolden?"#fde047":d.color};font-size:12px;">
            <span style="font-weight:800;">${h.isGolden?`★ ${d.lv5Name}`:d.name}</span>
            <span style="color:${h.isGolden?"#fde047":"#cbd5e1"};font-weight:800;">Lv.${h.level}/5</span>
          </div>
        `}).join(""),s=t.support?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${Pi[t.support.id].color};font-size:12px;">
          <b>第 5 格援护：</b>${Pi[t.support.id].name}
        </div>`:'<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>',o=Object.entries(i.mods).filter(([,h])=>h>0),r=o.length>0?o.map(([h,d])=>{const u=Dr[h];return`<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${u.color};font-size:11px;font-weight:700;">${u.name} ×${d}</span>`}).join(""):'<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>',l=mn.map(h=>{const d=t.synergies.find(v=>v.id===h.id),u=d?.active??!1,f=d?.triggerCount??0,g=Math.round(d?.totalDamage??0);return`
        <div class="synergy-stat-item ${u?"is-active":""}" style="--syn-color:${h.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
            <span style="color:${u?h.color:"#94a3b8"};">⚡ ${h.name}</span>
            <span style="font-size:10px;padding:1px 6px;border-radius:999px;background:${u?"rgba(16,185,129,0.22)":"rgba(148,163,184,0.16)"};color:${u?"#6ee7b7":"#94a3b8"};">
              ${u?"已接通":"未点亮"}
            </span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:#cbd5e1;">
            <span>触发次数：<b>${f}</b> 次</span>
            <span>累计伤害：<b style="color:#fde047;">${g.toLocaleString()}</b></span>
          </div>
        </div>
      `}).join("");this.modalBackdrop.innerHTML=`
      <div class="lego-panel modal-box">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">⏸ 战术暂停 · 本局构筑与连携伤害统计</h2>
          <span style="font-size:12px;color:#fde047;font-weight:700;">
            ${e.name} · LV.${i.level} · 存活 ${hc(t.elapsedSec)}
          </span>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="pause-grid">
            <div class="pause-actions-col">
              <button type="button" class="btn-lego btn-lego-primary" data-pause-action="resume">▶ 继续战斗 [Esc]</button>
              <button type="button" class="btn-lego" data-pause-action="map">🗺 查看战术全图 [Tab]</button>
              <button type="button" class="btn-lego" data-pause-action="manual">📖 操作与机制手册</button>
              <button type="button" class="btn-lego" data-pause-action="settings">⚙ 系统设置</button>
              <button type="button" class="btn-lego" data-pause-action="restart">↻ 重新开始本局</button>
              <button type="button" class="btn-lego btn-lego-danger" data-pause-action="menu">🏠 返回主菜单</button>

              <div class="build-block" style="margin-top:4px;font-size:11px;line-height:1.6;">
                <div class="build-block-title">实时忍者属性</div>
                <div>生命：<b>${Math.ceil(i.hp)}/${Math.ceil(i.maxHp)}</b> · 护盾：<b>${Math.ceil(i.shield)}/${Math.ceil(i.maxShield)}</b></div>
                <div>伤害倍率：<b>${Math.round(i.damageMultiplier*100)}%</b> · 暴击率：<b>${Math.round(i.critChance*100)}%</b></div>
                <div>移速倍率：<b>${Math.round(i.speedMultiplier*100)}%</b> · 磁吸：<b>${i.magnetRadius.toFixed(1)}m</b></div>
              </div>
            </div>

            <div class="pause-build-col">
              <div class="build-block">
                <div class="build-block-title">忍术栏位与第 5 格援护</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                  ${n||'<div style="font-size:12px;color:var(--text-dim);">暂无忍术</div>'}
                </div>
                ${s}
              </div>

              <div class="build-block">
                <div class="build-block-title">秘卷改装词条</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${r}</div>
              </div>

              <div class="build-block">
                <div class="build-block-title">6 条元素连携触发次数与累计联动伤害</div>
                <div class="synergy-stat-grid">${l}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;const c=(h,d)=>{this.modalBackdrop.querySelector(`[data-pause-action="${h}"]`)?.addEventListener("click",()=>{this.callbacks.onUiClick(),d()})};c("resume",()=>this.callbacks.onResume()),c("map",()=>this.callbacks.onOpenMap()),c("manual",()=>this.callbacks.onOpenManual()),c("settings",()=>this.openSettings()),c("restart",()=>this.callbacks.onRestart()),c("menu",()=>this.callbacks.onReturnToMenu())}renderSummary(t){const e=t.phase==="victory",i=t.summary,n=fe[i?.ninjaId??t.ninjaId],s=i?.synergies??t.synergies,o=i?.skills??t.skills,r=i?.elapsedSec??t.elapsedSec,l=i?.kills??t.kills,c=i?.maxCombo??t.combo,h=i?.studsEarned??t.studsThisRun,d=s.filter(u=>u.active||u.triggerCount>0).map(u=>{const f=ts[u.id];return`
          <div class="synergy-stat-item is-active" style="--syn-color:${f.color};">
            <div style="font-weight:800;color:${f.color};">⚡ ${f.name}</div>
            <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">
              触发 ${u.triggerCount} 次 · 累计伤害 <b style="color:#fde047;">${Math.round(u.totalDamage).toLocaleString()}</b>
            </div>
          </div>
        `}).join("");this.modalBackdrop.innerHTML=`
      <div class="lego-panel modal-box" style="width:min(760px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title" style="color:${e?"#fde047":"#fca5a5"};">
            ${e?"🏆 幻影忍者大捷 · 守护旋风古镇成功！":"💥 力竭倒下 · 重整旋风再战！"}
          </h2>
          <span style="font-size:12px;color:var(--text-dim);">${n.name}</span>
        </div>
        <div class="modal-body modal-scrollable">
          ${i?.devModeRun?'<div class="dev-run-badge">🛠️ 开发者调试局 · 本局已隔离保护，未计入 Studs 与历史战绩</div>':""}
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;">
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">作战时长</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">${hc(r)}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">总击破数</div>
              <div style="font-size:20px;font-weight:900;">${l.toLocaleString()}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">最高连击</div>
              <div style="font-size:20px;font-weight:900;color:#fb923c;">${c}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">收获 Studs</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">+${h.toLocaleString()}</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;">
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">峰值 DPS</div>
              <div style="font-size:16px;font-weight:900;color:#38bdf8;">${(i?.peakDps??0).toLocaleString()}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">绝境逢生</div>
              <div style="font-size:16px;font-weight:900;color:#fde047;">${i?.secondWindCount??0} 次</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">盗宝骷髅</div>
              <div style="font-size:16px;font-weight:900;color:#fbbf24;">${i?.goblinsKilled??0} 只</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">${e?"心流导演":"败因归因"}</div>
              <div style="font-size:13px;font-weight:900;color:${e?"#34d399":"#fca5a5"};padding-top:2px;">
                ${e?i?.flowDirectorEnabled?"心流开启":"固定曲线":i?.defeatedBy||"暗影敌潮"}
              </div>
            </div>
          </div>

          <div class="build-block" style="margin-bottom:12px;">
            <div class="build-block-title">最终忍术构筑</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${o.map(u=>{const f=re[u.id];return`<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${u.isGolden?"#fde047":f.color};font-size:12px;font-weight:800;">${f.name} Lv.${u.level}${u.isGolden?" ★黄金":""}</span>`}).join("")}
              ${i?.support?`<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${Pi[i.support].name}</span>`:""}
            </div>
          </div>

          <div class="build-block" style="margin-bottom:16px;">
            <div class="build-block-title">本局元素连携战绩统计</div>
            ${d?`<div class="synergy-stat-grid">${d}</div>`:'<div style="font-size:12px;color:var(--text-dim);">本局未触发元素连携，下次可尝试同时学习双元素忍术！</div>'}
          </div>

          <div style="display:flex;gap:12px;justify-content:flex-end;">
            <button type="button" class="btn-lego" data-sum-action="menu">🏠 返回主菜单（强化天赋）</button>
            <button type="button" class="btn-lego btn-lego-primary" data-sum-action="restart">⚔ 再来一局</button>
          </div>
        </div>
      </div>
    `,this.modalBackdrop.querySelector('[data-sum-action="menu"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onReturnToMenu()}),this.modalBackdrop.querySelector('[data-sum-action="restart"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRestart()})}renderSettingsModal(){const t=this.settings,e=Math.round(t.cameraDistance*27),i=Math.round(t.cameraDistance*100);this.settingsBackdrop.innerHTML=`
      <div class="lego-panel modal-box" style="width:min(560px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">⚙ 系统设置</h2>
          <button type="button" class="btn-lego" data-set-close>完成</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="settings-list">
            <div class="setting-row">
              <div>
                <div style="font-weight:800;">音效音量 (SFX)</div>
                <div style="font-size:11px;color:var(--text-dim);">乐高散架、圆钉拾取与技能音效</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0" max="1" step="0.05" value="${t.sfxVolume}" data-set="sfxVolume" />
                <span style="width:40px;text-align:right;font-weight:800;" data-val="sfxVolume">${Math.round(t.sfxVolume*100)}%</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">背景音乐音量 (BGM)</div>
                <div style="font-size:11px;color:var(--text-dim);">忍者摇滚主题曲与 Boss 战专属史诗配乐</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0" max="1" step="0.05" value="${t.bgmVolume}" data-set="bgmVolume" />
                <span style="width:40px;text-align:right;font-weight:800;" data-val="bgmVolume">${Math.round(t.bgmVolume*100)}%</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">俯视角镜距倍率</div>
                <div style="font-size:11px;color:var(--text-dim);">广域视野缩放 (0.55x ~ 2.0x，支持滚轮 / +/- / 捏合)</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" class="setting-range" min="0.55" max="2.0" step="0.05" value="${t.cameraDistance}" data-set="cameraDistance" />
                <span style="min-width:78px;text-align:right;font-weight:800;color:#fde047;" data-val="cameraDistance">${i}% (${e}m)</span>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">画面品质</div>
                <div style="font-size:11px;color:var(--text-dim);">阴影贴图精度与大气雾效</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-lego ${t.quality==="high"?"btn-lego-primary":""}" data-quality="high">高画质</button>
                <button type="button" class="btn-lego ${t.quality==="low"?"btn-lego-primary":""}" data-quality="low">流畅</button>
              </div>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">✨ 技能泛光特效 (Bloom)</div>
                <div style="font-size:11px;color:var(--text-dim);">让技能高光向周围扩散，关闭可提升流畅度</div>
              </div>
              <button type="button" class="btn-lego ${t.bloomEnabled?"btn-lego-jade":""}" data-toggle="bloomEnabled" aria-pressed="${t.bloomEnabled}">
                ${t.bloomEnabled?"已开启":"已关闭"}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">触屏虚拟摇杆</div>
                <div style="font-size:11px;color:var(--text-dim);">支持自动识别或强制开启调试</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-lego ${t.showTouchControls==="auto"?"btn-lego-primary":""}" data-touch="auto">自动</button>
                <button type="button" class="btn-lego ${t.showTouchControls==="on"?"btn-lego-primary":""}" data-touch="on">开启</button>
                <button type="button" class="btn-lego ${t.showTouchControls==="off"?"btn-lego-primary":""}" data-touch="off">关闭</button>
              </div>
            </div>

            <div class="setting-row">
              <div style="font-weight:800;">战斗伤害飘字</div>
              <button type="button" class="btn-lego ${t.showDamageNumbers?"btn-lego-jade":""}" data-toggle="showDamageNumbers">
                ${t.showDamageNumbers?"已开启":"已关闭"}
              </button>
            </div>

            <div class="setting-row">
              <div style="font-weight:800;">打击与连携屏幕震动</div>
              <button type="button" class="btn-lego ${t.screenShake?"btn-lego-jade":""}" data-toggle="screenShake">
                ${t.screenShake?"已开启":"已关闭"}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">温和心流导演 AI</div>
                <div style="font-size:11px;color:var(--text-dim);">0.8x~1.35x 软区间弹性调怪潮并保护升级爽窗</div>
              </div>
              <button type="button" class="btn-lego ${t.flowDirectorEnabled?"btn-lego-jade":""}" data-toggle="flowDirectorEnabled">
                ${t.flowDirectorEnabled?"已开启":"已关闭"}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <div style="font-weight:800;">🎬 过场动画（出场 / Boss / 胜利）</div>
                <div style="font-size:11px;color:var(--text-dim);">优先播放对应过场视频，未放置时自动演播 3D 实时运镜</div>
              </div>
              <button type="button" class="btn-lego ${t.cinematicsEnabled?"btn-lego-jade":""}" data-toggle="cinematicsEnabled">
                ${t.cinematicsEnabled?"已开启":"已关闭"}
              </button>
            </div>
          </div>
        </div>
      </div>
    `,this.settingsBackdrop.querySelector("[data-set-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.closeSettings()});const n=()=>{this.callbacks.onUpdateSettings({...this.settings})};this.settingsBackdrop.querySelectorAll("[data-set]").forEach(s=>{s.addEventListener("input",()=>{const o=s.dataset.set,r=Number(s.value);this.settings[o]=r;const l=this.settingsBackdrop.querySelector(`[data-val="${o}"]`);l&&(o==="cameraDistance"?l.textContent=`${Math.round(r*100)}% (${Math.round(r*27)}m)`:l.textContent=`${Math.round(r*100)}%`),n()})}),this.settingsBackdrop.querySelectorAll("[data-quality]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const o=s.dataset.quality;o!==this.settings.quality&&(this.settings.quality=o,this.settings.bloomEnabled=o==="high",n(),this.renderSettingsModal())})}),this.settingsBackdrop.querySelectorAll("[data-touch]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.showTouchControls=s.dataset.touch,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const o=s.dataset.toggle;this.settings[o]=!this.settings[o],n(),this.renderSettingsModal()})})}getCurrentPhase(){return this.currentPhase}}class wg{constructor(t,e){_(this,"backdrop");_(this,"canvas");_(this,"ctx");_(this,"legendEl");_(this,"callbacks");_(this,"visible",!1);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
      <div class="lego-panel modal-box" style="width:min(880px,100%);">
        <div class="lego-studs-strip"></div>
        <div class="modal-header">
          <h2 class="modal-title">🗺 旋风古镇与港湾 · 战术全图</h2>
          <button type="button" class="btn-lego" data-map-close>返回战斗 [Tab]</button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="tactical-map-layout">
            <canvas class="tactical-canvas" width="520" height="520"></canvas>
            <div data-map-legend style="display:flex;flex-direction:column;gap:8px;font-size:12px;"></div>
          </div>
        </div>
      </div>
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector(".tactical-canvas");if(!i)throw new Error("战术地图 Canvas 初始化失败");const n=i.getContext("2d");if(!n)throw new Error("战术地图 2D 上下文获取失败");const s=this.backdrop.querySelector("[data-map-legend]");if(!s)throw new Error("战术地图图例容器缺失");this.canvas=i,this.ctx=n,this.legendEl=s,this.backdrop.querySelector("[data-map-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClose()})}setVisible(t){this.visible=t,this.backdrop.classList.toggle("hidden",!t)}render(t){this.visible&&(this.drawCanvas(t),this.renderLegend(t))}dispose(){this.backdrop.remove()}worldToCanvas(t,e,i){const s=i-36;return{x:18+(t+Qn)/Qi*s,y:18+(e+Qn)/Qi*s}}drawCanvas(t){const e=this.ctx,i=this.canvas.width,n=this.canvas.height,s=18,o=i-s*2;e.clearRect(0,0,i,n),e.fillStyle="#0f172a",e.fillRect(0,0,i,n);const r=[...zi].sort((h,d)=>h.id==="dojo_plaza"?1:d.id==="dojo_plaza"?-1:0);for(const h of r){const d=this.worldToCanvas(h.minX,h.minZ,i),u=this.worldToCanvas(h.maxX,h.maxZ,i),f=u.x-d.x,g=u.y-d.y;e.fillStyle=h.groundColor,e.fillRect(d.x,d.y,f,g),e.strokeStyle=`${h.themeColor}88`,e.lineWidth=h.id==="dojo_plaza"?2.5:1.5,e.strokeRect(d.x,d.y,f,g),e.fillStyle=h.themeColor,e.font='bold 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(h.name,d.x+f/2,d.y+(h.id==="dojo_plaza"?20:18))}e.strokeStyle="rgba(255, 255, 255, 0.05)",e.lineWidth=1;for(let h=-60;h<=60;h+=20){const d=this.worldToCanvas(h,h,i);e.beginPath(),e.moveTo(d.x,s),e.lineTo(d.x,s+o),e.stroke(),e.beginPath(),e.moveTo(s,d.y),e.lineTo(s+o,d.y),e.stroke()}const l=this.worldToCanvas(0,0,i);e.fillStyle="rgba(220, 38, 38, 0.38)",e.strokeStyle="#fbbf24",e.lineWidth=2,e.fillRect(l.x-24,l.y-20,48,40),e.strokeRect(l.x-24,l.y-20,48,40),e.fillStyle="#fef08a",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("修道院",l.x,l.y+4);for(const h of t.facilities){const u=Xn.find(m=>m.id===h.id)?.color??"#fbbf24",f=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,g=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,v=this.worldToCanvas(f,g,i);e.beginPath(),e.arc(v.x,v.y,13,0,Math.PI*2),h.state==="completed"?(e.fillStyle="rgba(16, 185, 129, 0.25)",e.strokeStyle="#34d399"):h.state==="active"?(e.fillStyle=`${u}44`,e.strokeStyle="#fde047"):(e.fillStyle=`${u}28`,e.strokeStyle=u),e.lineWidth=2,e.fill(),e.stroke(),e.fillStyle=h.state==="completed"?"#6ee7b7":"#ffffff",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText(h.state==="completed"?"✓":h.state==="active"?"⚡":"E",v.x,v.y+4),e.fillStyle="#e2e8f0",e.font="10px sans-serif",e.fillText(h.name,v.x,v.y+24)}if(t.boss){const h=this.worldToCanvas(0,-14,i);e.save(),e.beginPath(),e.arc(h.x,h.y,12,0,Math.PI*2),e.fillStyle="rgba(239, 68, 68, 0.85)",e.fill(),e.strokeStyle="#fecaca",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffffff",e.font="bold 10px sans-serif",e.textAlign="center",e.fillText("BOSS",h.x,h.y-16),e.restore()}const c=this.worldToCanvas(t.player.x,t.player.z,i);e.save(),e.translate(c.x,c.y),e.rotate(-t.player.facing),e.beginPath(),e.moveTo(0,12),e.lineTo(8,-8),e.lineTo(0,-4),e.lineTo(-8,-8),e.closePath(),e.fillStyle="#fde047",e.fill(),e.strokeStyle="#0f172a",e.lineWidth=2,e.stroke(),e.restore(),e.fillStyle="rgba(226, 232, 240, 0.7)",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("北 · 樱花灯笼巷",i/2,13),e.fillText("南 · 面馆街 / 旧港湾",i/2,n-5)}renderLegend(t){const e=t.boss?`
        <div class="build-block" style="border-color:rgba(239,68,68,0.65);background:rgba(127,29,29,0.28);">
          <div style="font-weight:900;color:#fca5a5;">⚠ 活跃 Boss：${t.boss.name}</div>
          <div style="font-size:11px;color:#fecaca;margin-top:2px;">
            剩余血量 ${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()}
          </div>
        </div>
      `:t.mode==="boss_10m"?`
        <div class="build-block">
          <div style="font-weight:800;color:#fde68a;">Boss 登场时间轴</div>
          <div style="font-size:11px;color:var(--text-dim);margin-top:4px;line-height:1.5;">
            03:00 ${he.boss_samukai.name}<br/>
            06:00 ${he.boss_pythor.name}<br/>
            10:00 ${he.boss_garmadon.name}
          </div>
        </div>
      `:"";this.legendEl.innerHTML=`
      <div class="build-block">
        <div class="build-block-title">当前所在街区</div>
        <div style="font-weight:900;color:${t.zone.themeColor};">${t.zone.name}</div>
        <div style="font-size:11px;color:var(--text-dim);margin-top:2px;">${t.zone.description}</div>
        <div style="font-size:11px;color:#fde047;margin-top:4px;">
          图例：🟡 忍者位置与朝向 · 🟢 已完成 · ⚡ 进行中 · ⭕ 未激活
        </div>
      </div>

      ${e}

      <div class="build-block">
        <div class="build-block-title">5 处 E 键机关任务状态</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${t.facilities.map(i=>{const n=Xn.find(o=>o.id===i.id),s=i.state==="completed"?'<span style="color:#34d399;font-weight:800;">已完成</span>':i.state==="active"?`<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(i.progress/Math.max(1,i.target)*100)}%</span>`:'<span style="color:#cbd5e1;">待探索 (按 E)</span>';return`
                <div style="padding:6px 8px;border-radius:8px;background:rgba(30,41,59,0.65);border-left:3px solid ${n?.color??"#fbbf24"};">
                  <div style="display:flex;justify-content:space-between;font-weight:800;">
                    <span>${i.name}</span>
                    ${s}
                  </div>
                  <div style="font-size:10px;color:var(--text-dim);margin-top:2px;">${i.zoneName} · ${n?.rewardDesc??""}</div>
                </div>
              `}).join("")}
        </div>
      </div>
    `}}class Tg{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"mainMenu");_(this,"hud");_(this,"modals");_(this,"tacticalMap");_(this,"manual");_(this,"cinematicOverlay");_(this,"devStudioView");_(this,"showDamageNumbers",!0);this.callbacks=i,this.showDamageNumbers=e.settings.showDamageNumbers,this.root=document.createElement("div"),this.root.className="ui-root",t.appendChild(this.root);const n=()=>{this.callbacks.onPlayUiSfx?.()};this.mainMenu=new bg(this.root,e,{onStartRun:(s,o,r)=>this.callbacks.onStartRun(s,o,r),onToggleFlowDirector:s=>this.callbacks.onToggleFlowDirector(s),onUpdateCustomDifficulty:s=>this.callbacks.onUpdateCustomDifficulty(s),onResetCustomDifficulty:()=>this.callbacks.onResetCustomDifficulty(),onUpgradeTalent:s=>this.callbacks.onUpgradeTalent(s),onRefundTalents:()=>this.callbacks.onRefundTalents(),onOpenManual:()=>this.openManual(0),onOpenSettings:()=>this.openSettings(),onEnterDevStudio:()=>this.callbacks.onEnterDevStudio(),onToggleDevMode:()=>this.callbacks.onToggleDevMode(),onUiClick:n}),this.hud=new Mg(this.root,{onToggleMap:()=>this.callbacks.onToggleMap(),onTogglePause:()=>this.callbacks.onTogglePause(),onZoomStep:s=>this.callbacks.onZoomStep(s),onZoomReset:()=>this.callbacks.onZoomReset(),onUiClick:n}),this.modals=new Sg(this.root,e.settings,{onResume:()=>this.callbacks.onResume(),onRestart:()=>this.callbacks.onRestart(),onReturnToMenu:()=>this.callbacks.onReturnToMenu(),onPickUpgrade:s=>this.callbacks.onPickUpgrade(s),onRerollUpgrades:()=>this.callbacks.onRerollUpgrades(),onPickSupport:s=>this.callbacks.onPickSupport(s),onOpenMap:()=>this.callbacks.onToggleMap(),onOpenManual:()=>this.openManual(0),onUpdateSettings:s=>{this.showDamageNumbers=s.showDamageNumbers,this.callbacks.onUpdateSettings(s)},onUiClick:n}),this.tacticalMap=new wg(this.root,{onClose:()=>this.callbacks.onToggleMap(),onUiClick:n}),this.manual=new yg(this.root,{onUiClick:n}),this.cinematicOverlay=new gg(this.root),this.devStudioView=new _g(this.root,{onExitStudio:()=>this.callbacks.onExitDevStudio(),onSelectSlot:s=>this.callbacks.onStudioSelectSlot(s),onSelectZone:s=>this.callbacks.onStudioSelectZone(s),onSelectPose:s=>this.callbacks.onStudioSelectPose(s),onToggleFrozen:()=>this.callbacks.onStudioToggleFrozen(),onApplyKeyframe:s=>this.callbacks.onStudioApplyKeyframe(s),onResetCamera:()=>this.callbacks.onStudioResetCamera(),onCaptureCurrent:()=>this.callbacks.onStudioCaptureCurrent(),onCapturePair:()=>this.callbacks.onStudioCapturePair(),onPreview3D:()=>this.callbacks.onStudioPreview3D(),onPreviewBest:()=>this.callbacks.onStudioPreviewBest(),onBindLocalVideo:(s,o)=>this.callbacks.onStudioBindLocalVideo(s,o),onClearLocalVideo:s=>this.callbacks.onStudioClearLocalVideo(s),onDevSpawnBoss:s=>this.callbacks.onDevSpawnBoss(s),onDevTriggerVictory:()=>this.callbacks.onDevTriggerVictory(),onDevToggleGodMode:()=>this.callbacks.onDevToggleGodMode(),onDevLevelUp:()=>this.callbacks.onDevLevelUp(),onDevDamageBoss:()=>this.callbacks.onDevDamageBoss(),onDevCaptureBattle1080p:()=>this.callbacks.onDevCaptureBattle1080p(),onUiClick:n}),this.showScreen("menu")}getCinematicOverlay(){return this.cinematicOverlay}setDevModeEnabled(t){this.mainMenu.setDevModeEnabled(t),this.devStudioView.setDevModeEnabled(t)}setDevGodMode(t){this.devStudioView.setGodMode(t)}updateDevStudioState(t){this.devStudioView.updateStudioState(t)}showScreen(t){const e=t==="menu",i=e||t==="cinematic"||t==="dev_studio";this.mainMenu.setVisible(e),this.hud.setVisible(!i),this.tacticalMap.setVisible(t==="map"),this.devStudioView.setPhase(t),(e||t==="playing"||t==="map"||t==="cinematic"||t==="dev_studio")&&this.modals.hidePhaseModal(),i&&this.hud.clearDamageNumbers()}setSaveData(t){this.showDamageNumbers=t.settings.showDamageNumbers,this.mainMenu.setSaveData(t),this.modals.setSettings(t.settings)}updateHud(t){this.showScreen(t.phase),t.phase!=="menu"&&(this.hud.update(t),this.modals.sync(t),t.phase==="map"&&this.tacticalMap.render(t))}spawnDamageNumber(t,e,i,n){this.showDamageNumbers&&this.hud.spawnDamageNumber(t,e,i,n)}triggerHitFeedback(t){this.hud.triggerHitFeedback(t)}triggerPerfectDodgeFeedback(){this.hud.triggerPerfectDodgeFeedback()}updateWorldPlayerHp(t,e,i,n){this.hud.updateWorldPlayerHp(t,e,i,n)}renderDamageNumbers(t,e,i,n){if(!this.showDamageNumbers){this.hud.clearDamageNumbers();return}this.hud.updateDamageNumbers(t,e,i,n)}clearDamageNumbers(){this.hud.clearDamageNumbers()}openManual(t=0){this.manual.open(t)}openSettings(){this.modals.openSettings()}hasOverlayOpen(){return this.manual.isOpen()||this.modals.isSettingsOpen()}closeTopOverlay(){return this.manual.isOpen()?(this.manual.close(),!0):this.modals.isSettingsOpen()?(this.modals.closeSettings(),!0):!1}dispose(){this.cinematicOverlay.dispose(),this.devStudioView.dispose(),this.mainMenu.dispose(),this.hud.dispose(),this.modals.dispose(),this.tacticalMap.dispose(),this.manual.dispose(),this.root.remove()}}const dc=27,Eg=220,uc={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},Cg={skeleton:"#e2e8f0",serpentine:"#38bdf8",stone_charger:"#dc2626",bone_archer:"#cbd5e1",shadow_elite:"#7c3aed",treasure_goblin:"#facc15",blood_totem:"#ef4444",fang_altar:"#a3e635",shadow_pillar:"#a855f7",boss_samukai:"#f87171",boss_pythor:"#a855f7",boss_garmadon:"#3f3f46"};class Ag{constructor(t){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"composer",null);_(this,"nextHitSparkTime",0);_(this,"spinTrailTime",0);_(this,"world");_(this,"facilityManager");_(this,"fxSystem");_(this,"combatSystem",new ag);_(this,"supportSystem",new og);_(this,"enemyManager",new lg);_(this,"flowDirector",new cg);_(this,"waveSpawner",new hg);_(this,"soundEngine",new G0);_(this,"inputManager");_(this,"storageManager",new fg);_(this,"uiManager");_(this,"cinematicDirector",new H0);_(this,"devStudio");_(this,"devModeEnabled",!1);_(this,"devCheatUsedThisRun",!1);_(this,"devGodMode",!1);_(this,"cinematicReturnPhase","playing");_(this,"cinematicFocusBossId",null);_(this,"cinematicAfterBanner",null);_(this,"studioPrevZoneId","dojo_plaza");_(this,"saveData");_(this,"phase","menu");_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"ninjaId","kai");_(this,"player");_(this,"playerRig",null);_(this,"enemyRigs",new Map);_(this,"supportMesh",null);_(this,"supportMeshId",null);_(this,"projRoot",new Ft);_(this,"projGeoStar",new Fi(.28,0));_(this,"projGeoOrb",new Rr(.22,8,8));_(this,"projMatCache",new Map);_(this,"activeProjMeshes",new Map);_(this,"freeProjStarPool",[]);_(this,"freeProjOrbPool",[]);_(this,"pickups",[]);_(this,"nextPickupId",1);_(this,"elapsedSec",0);_(this,"kills",0);_(this,"combo",0);_(this,"comboTimer",0);_(this,"maxCombo",0);_(this,"studsThisRun",0);_(this,"recentKillsInZone",0);_(this,"recentKillsDecayTimer",0);_(this,"goblinsKilled",0);_(this,"currentPacing",null);_(this,"forgeGuardIds",new Set);_(this,"bannerText","");_(this,"bannerColor","#facc15");_(this,"bannerTimer",0);_(this,"currentUpgradeCards",[]);_(this,"currentSupportCards",[]);_(this,"currentSummary");_(this,"pendingLevelUps",0);_(this,"shakeTimer",0);_(this,"shakeIntensity",0);_(this,"menuOrbitAngle",0);_(this,"camTargetX",0);_(this,"camTargetZ",0);_(this,"currentCamZoom",fo);_(this,"playerHitFlashTimer",0);_(this,"perfectDodgeBoostTimer",0);_(this,"nextDamageFloatId",9e5);_(this,"bossTransformFreeze",null);_(this,"rafId",null);_(this,"lastTimeMs",0);_(this,"disposed",!1);_(this,"combatCallbacks");_(this,"handleGlobalKeyDown",t=>{if(!this.disposed){if(t.key==="F9"){t.preventDefault(),this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click"),this.phase==="playing"&&this.showBanner(this.devModeEnabled?"🛠️ 开发者模式已解锁（调试局不入真实存档）":"开发者模式已关闭","#38bdf8");return}this.phase==="cinematic"&&(t.key===" "||t.key==="Escape"||t.key==="Enter")&&(t.preventDefault(),t.stopPropagation(),this.cinematicDirector.skip())}});_(this,"loop",t=>{if(this.disposed)return;const e=(t-this.lastTimeMs)/1e3;this.lastTimeMs=t;const i=Math.min(Math.max(e,0),.05);this.tick(i),this.renderFrame(i),this.rafId=requestAnimationFrame(this.loop)});_(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.resizeView(t,e,Math.min(window.devicePixelRatio||1,2))});this.container=t,this.saveData=this.storageManager.load(),this.renderer=new a0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(Math.max(1,t.clientWidth),Math.max(1,t.clientHeight)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,this.renderer.toneMapping=gr,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",t.appendChild(this.renderer.domElement),this.scene=new o0;const e=Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);this.camera=new Je(44,e,.5,280),this.projRoot.name="ProjectilePoolRoot",this.scene.add(this.projRoot),this.world=new pg(this.scene),this.facilityManager=new mg(this.scene),this.fxSystem=new $0(this.scene),this.player=this.combatSystem.reset("kai",1,0,0,1,0),this.inputManager=new dg(t),this.currentCamZoom=this.saveData.settings.cameraDistance,this.applySettings(this.saveData.settings),this.uiManager=new Tg(t,this.saveData,{onStartRun:(n,s,o)=>this.startRun(n,s,o),onResume:()=>this.resumeGame(),onRestart:()=>this.startRun(this.mode,this.difficulty,this.ninjaId),onReturnToMenu:()=>this.returnToMenu(),onPickUpgrade:n=>this.pickUpgradeCard(n),onRerollUpgrades:()=>this.rerollUpgradeCards(),onPickSupport:n=>this.pickSupportCard(n),onToggleMap:()=>this.toggleMap(),onTogglePause:()=>this.togglePause(),onUpdateSettings:n=>this.updateAndSaveSettings(n),onToggleFlowDirector:n=>{this.updateAndSaveSettings({...this.saveData.settings,flowDirectorEnabled:n})},onUpdateCustomDifficulty:n=>this.handleUpdateCustomDifficulty(n),onResetCustomDifficulty:()=>this.handleResetCustomDifficulty(),onZoomStep:n=>this.adjustCameraZoom(n),onZoomReset:()=>this.resetCameraZoom(),onUpgradeTalent:n=>this.handleUpgradeTalent(n),onRefundTalents:()=>this.handleRefundTalents(),onEnterDevStudio:()=>this.enterDevStudio(),onToggleDevMode:()=>{this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click")},onExitDevStudio:()=>this.exitDevStudio(),onStudioSelectSlot:n=>this.devStudio.selectSlot(n),onStudioSelectZone:n=>this.devStudio.selectZone(n),onStudioSelectPose:n=>this.devStudio.setPose(n),onStudioToggleFrozen:()=>this.devStudio.toggleFrozen(),onStudioApplyKeyframe:n=>this.devStudio.applyKeyframe(n),onStudioResetCamera:()=>this.devStudio.resetCamera(),onStudioCaptureCurrent:()=>this.devStudio.captureCurrentFrame(),onStudioCapturePair:()=>this.devStudio.captureStartAndEndPair(),onStudioPreview3D:()=>this.previewStudioCinematic(!0),onStudioPreviewBest:()=>this.previewStudioCinematic(!1),onStudioBindLocalVideo:(n,s)=>this.bindStudioLocalVideo(n,s),onStudioClearLocalVideo:n=>{this.cinematicDirector.clearLocalVideoOverride(n),this.devStudio.refreshVideoStatus()},onDevSpawnBoss:n=>this.devSpawnBoss(n),onDevTriggerVictory:()=>this.devTriggerVictory(),onDevToggleGodMode:()=>this.devToggleGodMode(),onDevLevelUp:()=>this.devLevelUp(),onDevDamageBoss:()=>this.devDamageBoss(),onDevCaptureBattle1080p:()=>this.devCaptureBattleScreenshot(),onPlayUiSfx:()=>this.soundEngine.playSfx("ui_click")}),this.devStudio=new tg(this.scene,this.camera,this.renderer,this.container,this.fxSystem,this.cinematicDirector,n=>this.uiManager.updateDevStudioState(n));const i=typeof window<"u"&&(new URLSearchParams(window.location.search).get("dev")==="1"||new URLSearchParams(window.location.search).get("dev")==="true"||window.location.hash==="#dev"||window.location.hash==="#dev=1");this.setDevModeEnabled(i),window.addEventListener("keydown",this.handleGlobalKeyDown,!0),this.combatCallbacks={onDamageNumber:n=>this.handleDamageNumber(n),onHitEnemy:(n,s,o,r)=>{if(this.elapsedSec<this.nextHitSparkTime)return;this.nextHitSparkTime=this.elapsedSec+.035;const l=(n.visualY??0)+(n.isBoss?1.45:.9);this.fxSystem.spawnSparkBurst(n.x,l,n.z,uc[o],r?12:6,5,13),r&&this.fxSystem.spawnSparkBurst(n.x,l,n.z,"#fff7cf",5,7,16)},onKillEnemy:n=>this.handleKillEnemy(n),onSynergyTriggered:(n,s,o,r)=>this.handleSynergyTriggered(n),onSpawnFx:(n,s)=>this.dispatchSpawnFx(n,s),onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>{n==="boss_spawn"&&this.saveData.settings.cinematicsEnabled||this.soundEngine.playSfx(n)},onBanner:(n,s)=>this.showBanner(n,s??"#facc15")},window.addEventListener("resize",this.handleResize),this.handleResize(),this.uiManager.showScreen("menu"),this.lastTimeMs=performance.now(),this.loop(this.lastTimeMs)}startRun(t,e,i){this.clearRunEntities(),this.mode=t,this.difficulty=e,this.ninjaId=i;const n=this.saveData.talents,s=(n.hp??0)*mi.hp.bonusPerLevel,o=1+(n.attack??0)*mi.attack.bonusPerLevel/100,r=(n.magnet??0)*mi.magnet.bonusPerLevel,l=1+(n.speed??0)*mi.speed.bonusPerLevel/100,c=n.revive??0;this.player=this.combatSystem.reset(i,o,s,r,l,c),this.supportSystem.reset(),this.enemyManager.reset(i),this.flowDirector.reset(this.saveData.settings.flowDirectorEnabled),this.waveSpawner.reset(t,e,this.saveData.customDifficulty),this.facilityManager.reset(),this.playerRig=sh(i),this.playerRig.group.position.set(this.player.x,0,this.player.z),this.scene.add(this.playerRig.group),this.camTargetX=this.player.x,this.camTargetZ=this.player.z,this.elapsedSec=0,this.kills=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.studsThisRun=0,this.recentKillsInZone=0,this.recentKillsDecayTimer=0,this.goblinsKilled=0,this.currentPacing=null,this.pendingLevelUps=0,this.currentUpgradeCards=[],this.currentSupportCards=[],this.currentSummary=void 0,this.shakeTimer=0,this.shakeIntensity=0,this.playerHitFlashTimer=0,this.perfectDodgeBoostTimer=0,this.bossTransformFreeze=null,this.devCheatUsedThisRun=!1,this.devGodMode=!1,this.uiManager.setDevGodMode(!1);const h=t==="boss_10m"?"10分钟 Boss 决战":"无尽波次挑战",d=fe[i],u={text:`${d.name} 出击！目标：${h}`,color:d.accentColor};if(this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(0),this.world.update(0,this.player.x,this.player.z);const f=`intro_${i}`,g=Ae[f];this.cinematicAfterBanner=u,this.playCinematic({kind:"intro",slotId:f,ninjaId:i,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:g.title,subtitle:g.subtitle,accentColor:g.accentColor,badge:g.badge},"playing");return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!1),this.soundEngine.setBgmTrack("normal",1),this.soundEngine.startBgm(),this.showBanner(u.text,u.color),this.syncHudSnapshot()}syncBattleBgm(){if(this.phase!=="playing"&&this.phase!=="support_pick")return;const t=this.enemyManager.enemies;for(let e=t.length-1;e>=0;e--){const i=t[e];if(!i.isBoss||i.hp<=0)continue;const n=i.kind;if(n!=="boss_samukai"&&n!=="boss_pythor"&&n!=="boss_garmadon")continue;const s=i.hp/Math.max(1,i.maxHp),o=s<=.35?3:s<=.7?2:1,r=i.transformStage,l=!r||n==="boss_samukai"&&r===1?o:r;this.soundEngine.setBgmTrack(n,l);return}this.soundEngine.setBgmTrack("normal",1)}returnToMenu(){this.cinematicDirector.skip(),this.devStudio.exit(),this.clearRunEntities(),this.phase="menu",this.soundEngine.stopBgm(),this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}resumeGame(){(this.phase==="paused"||this.phase==="map")&&(this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}togglePause(){if(!this.uiManager.closeTopOverlay()&&!(this.phase==="menu"||this.phase==="victory"||this.phase==="gameover")){if(this.phase==="map"){this.resumeGame();return}this.phase==="playing"?(this.phase="paused",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="paused"&&this.resumeGame()}}toggleMap(){this.phase==="playing"?(this.phase="map",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="map"&&this.resumeGame()}finishRun(t){if(!(this.phase==="victory"||this.phase==="gameover")){if(t&&this.saveData.settings.cinematicsEnabled){const e=`victory_${this.ninjaId}`,i=Ae[e];this.playCinematic({kind:"victory",slotId:e,ninjaId:this.ninjaId,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"victory_summary");return}this.finalizeFinishRun(t)}}finalizeFinishRun(t){if(this.phase==="victory"||this.phase==="gameover")return;const e=Zi(this.difficulty,this.saveData.customDifficulty).studsMult,i=t?Math.round(150*e):0,n=this.studsThisRun+i;this.studsThisRun=n;const s={mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,victory:t,elapsedSec:this.elapsedSec,level:this.player.level,kills:this.kills,maxCombo:this.maxCombo,studsEarned:this.devCheatUsedThisRun?0:n,peakDps:this.flowDirector.getPeakDps(),secondWindCount:this.player.secondWindCount,goblinsKilled:this.goblinsKilled,defeatedBy:t?void 0:this.enemyManager.getLastDamageSource(),flowDirectorEnabled:this.saveData.settings.flowDirectorEnabled,devModeRun:this.devCheatUsedThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState()?.id??null,mods:{...this.player.mods}};this.currentSummary=s,this.devCheatUsedThisRun||(this.saveData=this.storageManager.recordRun(this.saveData,s),this.uiManager.setSaveData(this.saveData)),this.phase=t?"victory":"gameover",this.soundEngine.stopBgm(),this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx(t?"victory":"gameover"),this.syncHudSnapshot()}openLevelUpModal(){this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.phase="levelup",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx("levelup"),this.syncHudSnapshot()}pickUpgradeCard(t){if(this.phase!=="levelup")return;const e=this.currentUpgradeCards[t];if(e){if(this.combatSystem.applyUpgradeCard(this.player,e,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.soundEngine.playSfx("upgrade_pick"),this.currentUpgradeCards=[],this.pendingLevelUps>0){this.pendingLevelUps-=1,this.openLevelUpModal();return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot()}}rerollUpgradeCards(){this.phase!=="levelup"||this.player.rerollsLeft<=0||(this.player.rerollsLeft-=1,this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.soundEngine.playSfx("ui_click"),this.syncHudSnapshot())}openSupportPickModal(){this.currentSupportCards=this.supportSystem.rollSupportCards(),this.phase="support_pick",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()}pickSupportCard(t){if(this.phase!=="support_pick")return;const e=this.currentSupportCards[t];e&&(this.supportSystem.applySupportCard(e,this.player,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.currentSupportCards=[],this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}applySettings(t){if(this.soundEngine.applySettings(t),this.cinematicDirector.setSfxVolume(t.sfxVolume),this.world.setQuality(t.quality),t.bloomEnabled&&!this.composer){const e=new S0(this.renderer);e.addPass(new w0(this.scene,this.camera));const i=this.renderer.getDrawingBufferSize(new At);e.addPass(new Jn(i,.42,.36,.82)),e.addPass(new C0),this.composer=e}else t.bloomEnabled||this.disposeComposer();this.fxSystem.setPixelRatio(this.renderer.getPixelRatio()),this.inputManager.setTouchMode(t.showTouchControls),this.flowDirector.setEnabled(t.flowDirectorEnabled)}updateAndSaveSettings(t){this.saveData=this.storageManager.updateSettings(this.saveData,t),this.applySettings(this.saveData.settings),this.uiManager.setSaveData(this.saveData),this.phase!=="menu"&&this.syncHudSnapshot()}handleUpdateCustomDifficulty(t){this.saveData=this.storageManager.updateCustomDifficulty(this.saveData,t),this.uiManager.setSaveData(this.saveData)}handleResetCustomDifficulty(){this.saveData=this.storageManager.resetCustomDifficulty(this.saveData),this.uiManager.setSaveData(this.saveData)}adjustCameraZoom(t){const e=Math.max(hr,Math.min(dr,this.saveData.settings.cameraDistance+t));Math.abs(e-this.saveData.settings.cameraDistance)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Number(e.toFixed(2))})}resetCameraZoom(){Math.abs(this.saveData.settings.cameraDistance-fo)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:fo})}handleUpgradeTalent(t){this.saveData=this.storageManager.upgradeTalent(this.saveData,t),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("upgrade_pick")}handleRefundTalents(){this.saveData=this.storageManager.refundAllTalents(this.saveData),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("ui_click")}setDevModeEnabled(t){this.devModeEnabled=t,this.uiManager.setDevModeEnabled(t),!t&&this.phase==="dev_studio"&&this.exitDevStudio()}enterDevStudio(){this.devModeEnabled&&(this.clearRunEntities(),this.phase="dev_studio",this.soundEngine.stopBgm(),this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.devStudio.enter("intro_kai"),this.uiManager.showScreen("dev_studio"))}exitDevStudio(){this.cinematicDirector.skip(),this.devStudio.exit(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}previewStudioCinematic(t){if(this.phase!=="dev_studio")return;const e=this.devStudio.buildPreviewRequest();this.playCinematic(e,"dev_studio",t)}bindStudioLocalVideo(t,e){const i=URL.createObjectURL(e);this.cinematicDirector.setLocalVideoOverride(t,i,e.name),this.devStudio.refreshVideoStatus()}triggerBossIntroCinematic(t){const e=t.kind,i=Ae[e];i&&(this.cinematicFocusBossId=t.id,this.playCinematic({kind:"boss_intro",slotId:e,bossKind:e,focusX:t.x,focusZ:t.z,focusFacing:Math.atan2(this.player.x-t.x,this.player.z-t.z),title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"playing"))}playCinematic(t,e,i=!1){this.cinematicReturnPhase=e,this.phase="cinematic",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.stopBgm(),this.uiManager.showScreen("cinematic"),this.cinematicDirector.start(t,this.uiManager.getCinematicOverlay(),{onScreenShake:n=>this.triggerScreenShake(n),onComplete:()=>{if(this.cinematicFocusBossId=null,this.cinematicReturnPhase==="dev_studio"){this.phase="dev_studio",this.uiManager.showScreen("dev_studio");return}if(this.cinematicReturnPhase==="victory_summary"){this.finalizeFinishRun(!0);return}this.player.invulnTimer=Math.max(this.player.invulnTimer,1),this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncBattleBgm(),this.soundEngine.startBgm(),this.cinematicAfterBanner&&(this.showBanner(this.cinematicAfterBanner.text,this.cinematicAfterBanner.color),this.cinematicAfterBanner=null),this.syncHudSnapshot()}},i)}devSpawnBoss(t){if(!this.devModeEnabled||this.phase!=="playing")return;this.devCheatUsedThisRun=!0;const e=this.player.facing,i=this.player.x+Math.sin(e)*14,n=this.player.z+Math.cos(e)*14,s=this.world.resolveMovement(i,n,1.8),o=Zi(this.difficulty,this.saveData.customDifficulty),r=this.enemyManager.spawnBoss(t,s.x,s.z,o.enemyHpMult,o.enemyDamageMult,this.combatCallbacks);this.syncPlayerRig(0),this.syncEnemyRigs(0),this.saveData.settings.cinematicsEnabled?this.triggerBossIntroCinematic(r):(this.syncBattleBgm(),this.showBanner(`🛠️ 调试召唤：${he[t].name}`,"#c084fc"))}devTriggerVictory(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.finishRun(!0))}devToggleGodMode(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.devGodMode=!this.devGodMode,this.uiManager.setDevGodMode(this.devGodMode),this.showBanner(this.devGodMode?"🛠️ 调试无敌已开启（本局不计入真实存档）":"🛠️ 调试无敌已关闭","#38bdf8"))}devLevelUp(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.player.level+=1,this.player.xp=0,this.player.xpToNext=Math.round(this.player.xpToNext*1.15),this.soundEngine.playSfx("levelup"),this.openLevelUpModal())}devDamageBoss(){if(!this.devModeEnabled||this.phase!=="playing")return;const t=this.enemyManager.enemies.find(i=>i.isBoss&&i.hp>0);if(!t){this.showBanner("🛠️ 当前场上没有存活 Boss，请先召唤 Boss","#fca5a5");return}if(t.invulnerable){this.showBanner("⚡ Boss 正在无敌形态蜕变中，请待变身结束","#38bdf8");return}this.devCheatUsedThisRun=!0;const e=Math.max(1,Math.round(t.maxHp*.35));t.hp=Math.max(1,t.hp-e),t.flashTimer=.16,this.soundEngine.playSfx("hit"),this.showBanner(`🛠️ 已削减 ${t.bossName??"Boss"} 35% 生命值`,"#fde047")}devCaptureBattleScreenshot(){if(!this.devModeEnabled)return;let t=!1;try{this.resizeView(1920,1080,1),this.renderFrame(0);const e=document.createElement("a");e.download=`battle_${this.ninjaId}_${Math.floor(this.elapsedSec)}s.png`,e.href=this.renderer.domElement.toDataURL("image/png"),e.click(),t=!0}catch{t=!1}finally{this.handleResize()}this.phase==="playing"&&this.showBanner(t?"📸 已导出 1920×1080 纯净战局截图":"❌ 战局截图失败","#34d399")}tick(t){const e=this.inputManager.consumeInput();if(this.phase!=="dev_studio"&&this.phase!=="cinematic"&&(e.resetZoomPressed?this.resetCameraZoom():Math.abs(e.zoomDelta)>.001&&this.adjustCameraZoom(e.zoomDelta)),this.phase==="menu"){this.menuOrbitAngle+=t*.14;const h=34;this.camera.position.set(Math.sin(this.menuOrbitAngle)*h,24,Math.cos(this.menuOrbitAngle)*h),this.camera.lookAt(0,1.5,0),this.world.update(t,0,0);return}if(this.phase==="dev_studio"){this.devStudio.update(t);const h=this.devStudio.getActorFocus(),d=this.devStudio.getState().zoneId;d!==this.studioPrevZoneId&&(this.studioPrevZoneId=d),this.world.update(t,h.x,h.z),this.fxSystem.update(t);return}if(this.phase==="cinematic"){const h=this.cinematicDirector.getCurrentRequest(),d=h?.focusX??this.player.x,u=h?.focusZ??this.player.z,f=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getNinjaRig():this.playerRig,g=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getBossRig():this.cinematicFocusBossId!==null?this.enemyRigs.get(this.cinematicFocusBossId)??null:null;this.cinematicDirector.update(t,this.camera,f,g,this.fxSystem),this.world.update(t,d,u),this.fxSystem.update(t);return}if(e.togglePausePressed){this.togglePause();return}if(e.toggleMapPressed&&(this.phase==="playing"||this.phase==="map")){this.toggleMap();return}if(this.phase==="levelup"){e.rerollPressed?this.rerollUpgradeCards():e.pickCardIndex!==null&&this.pickUpgradeCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase==="support_pick"){e.pickCardIndex!==null&&this.pickSupportCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase!=="playing"){this.updateCamera(t);return}if(this.bossTransformFreeze){this.stepBossTransformFreeze(t),this.syncBattleBgm();return}if(this.elapsedSec+=t,e.dashPressed&&this.combatSystem.triggerDash(this.player,e.moveX,e.moveZ,this.ninjaId,this.combatCallbacks),e.spinjitzuPressed&&this.combatSystem.triggerSpinjitzu(this.player,this.ninjaId,this.combatCallbacks),e.interactPressed){const h=this.facilityManager.tryInteract(this.player.x,this.player.z);h&&(this.soundEngine.playSfx("facility_start"),this.showBanner(`启动设施事件：${h.name}`,"#38bdf8"))}this.updatePlayerMovement(t,e.moveX,e.moveZ);const i=(h,d,u,f,g)=>{const v=this.enemyManager.damageEnemy(h,d,u,this.player,this.combatCallbacks,f,g);v.finalDamage>0&&this.flowDirector.recordDamage(v.finalDamage)};this.combatSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,i),this.supportSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,(h,d,u)=>i(h,d,u,!1,!1));const n=this.flowDirector.update(t,this.player.hp/Math.max(1,this.player.maxHp)),s=this.waveSpawner.update(t,this.elapsedSec,this.player.x,this.player.z,this.world,this.enemyManager,this.combatCallbacks,n);if(this.currentPacing=s.pacing,s.spawnBreatherHeal){const h=Math.random()*Math.PI*2,d=this.world.clampToArena(this.player.x+Math.cos(h)*4.5,this.player.z+Math.sin(h)*4.5,2);this.spawnPickup("heal",18,d.x,d.z)}if(this.devGodMode&&(this.player.invulnTimer=Math.max(this.player.invulnTimer,.25)),this.enemyManager.update(t,this.player,this.world,this.combatCallbacks,h=>this.handlePlayerDamaged(h),()=>{},()=>this.handlePerfectDodge(),h=>this.startBossTransformFreeze(h)),this.player.hp<=0&&this.player.revivesLeft<=0){this.finishRun(!1);return}if(s.victoryTriggered){this.finishRun(!0);return}if(s.spawnedBoss&&this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(t),this.syncEnemyRigs(0),this.triggerBossIntroCinematic(s.spawnedBoss);return}this.recentKillsDecayTimer>0&&(this.recentKillsDecayTimer-=t,this.recentKillsDecayTimer<=0&&(this.recentKillsInZone=0)),this.facilityManager.update(t,this.player.x,this.player.z,this.recentKillsInZone,h=>this.handleFacilitySpawnGuard(h),h=>this.handleFacilityCompleted(h)),this.updatePickups(t),this.syncBattleBgm(),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.syncSupportMesh(t),this.syncProjectiles(t),this.world.update(t,this.player.x,this.player.z),this.fxSystem.update(t),this.perfectDodgeBoostTimer>0&&(this.perfectDodgeBoostTimer=Math.max(0,this.perfectDodgeBoostTimer-t)),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-t),this.bannerTimer<=0&&(this.bannerText="")),this.updateCamera(t);const o=Math.max(1,this.container.clientWidth),r=Math.max(1,this.container.clientHeight);this.uiManager.renderDamageNumbers(t,this.camera,o,r),this.uiManager.updateWorldPlayerHp(this.player,this.camera,o,r);const l=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3;if(this.soundEngine.setLowHpWarning(l&&this.phase==="playing"),this.pendingLevelUps>0&&this.phase==="playing"){this.pendingLevelUps-=1,this.openLevelUpModal();return}const c=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z);this.inputManager.setTouchButtonHints(this.player.spinjitzuCharge>=100&&this.player.spinjitzuActiveTimer<=0,c!==null),this.syncHudSnapshot()}updatePlayerMovement(t,e,i){if(!this.player.isDashing){const r=Math.hypot(e,i),l=this.player.frenzyTimer>0?1.25:1,c=this.perfectDodgeBoostTimer>0?1.2:1,h=fe[this.ninjaId].baseSpeed*this.player.speedMultiplier*l*c;if(r>.01){const d=e/Math.max(1,r),u=i/Math.max(1,r);this.player.vx=d*h,this.player.vz=u*h,this.player.facing=Math.atan2(d,u)}else this.player.vx=0,this.player.vz=0}const n=this.player.x+this.player.vx*t,s=this.player.z+this.player.vz*t,o=this.world.resolveMovement(n,s,.55);this.player.x=o.x,this.player.z=o.z}updateCamera(t){const e=Math.min(1,t*8.5);this.camTargetX+=(this.player.x-this.camTargetX)*e,this.camTargetZ+=(this.player.z-this.camTargetZ)*e;const i=Math.min(1,t*10);this.currentCamZoom+=(this.saveData.settings.cameraDistance-this.currentCamZoom)*i;const n=dc*this.currentCamZoom;let s=0,o=0,r=0;if(this.shakeTimer>0&&this.saveData.settings.screenShake){this.shakeTimer=Math.max(0,this.shakeTimer-t);const l=this.shakeIntensity*(this.shakeTimer/.28);s=(Math.random()-.5)*l,o=(Math.random()-.5)*l*.5,r=(Math.random()-.5)*l}this.camera.position.set(this.camTargetX+s,n*.84+o,this.camTargetZ+n*.58+r),this.camera.lookAt(this.camTargetX,.65,this.camTargetZ)}syncPlayerRig(t){if(!this.playerRig)return;this.playerHitFlashTimer>0&&(this.playerHitFlashTimer=Math.max(0,this.playerHitFlashTimer-t));const e=fe[this.ninjaId],i=Math.hypot(this.player.vx,this.player.vz),{x:n,z:s}=this.player;if(t>0&&this.player.spinjitzuActiveTimer>0){const o=Math.floor(this.spinTrailTime*60);this.spinTrailTime+=t;for(let r=o+1;r<=this.spinTrailTime*60;r++)for(let l=0;l<2;l++){const c=(r+l*14)%28/28,h=r*.34+l*Math.PI,d=.48+c*1.18;this.fxSystem.spawnTrailSpark(n+d*Math.cos(h),.32+c*2,s+d*Math.sin(h),l?e.accentColor:"#fff7d6",17,.26)}}else this.spinTrailTime=0;if(t>0&&this.player.isDashing){const o=this.playerRig.group.position,r=Math.min(8,Math.ceil(Math.hypot(n-o.x,s-o.z)/.22));for(let l=0;l<r;l++){const c=o.x+(n-o.x)*l/r,h=o.z+(s-o.z)*l/r;this.fxSystem.spawnTrailSpark(c,.78,h,e.accentColor,25,.27),this.fxSystem.spawnTrailSpark(c,.48,h,"#e0faff",13,.17)}}this.playerRig.group.position.set(this.player.x,0,this.player.z),this.playerRig.setFlash(this.playerHitFlashTimer>0||this.player.invulnTimer>0&&Math.floor(this.player.invulnTimer*18)%2===0),this.playerRig.update(t,i,this.player.facing,this.player.isDashing,this.player.spinjitzuActiveTimer>0,e.accentColor)}syncEnemyRigs(t){const e=new Set;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;e.add(i.id);let n=this.enemyRigs.get(i.id);n||(n=ah(i.kind),i.isElite&&!i.isBoss&&n.group.scale.setScalar(1.24),this.scene.add(n.group),this.enemyRigs.set(i.id,n)),n.group.position.set(i.x,i.visualY??0,i.z);const s=Math.hypot(i.vx,i.vz),o=s>.15?Math.atan2(i.vx,i.vz):Math.atan2(this.player.x-i.x,this.player.z-i.z),r=this.bossTransformFreeze?.evt.bossId===i.id;n.update(t,s,o,i.flashTimer,i.chillTimer,i.burnTimer,{stealthAlpha:i.stealthAlpha,transformStage:i.transformStage,isTransforming:r,elementColor:i.elementTag?uc[i.elementTag]:void 0})}for(const[i,n]of this.enemyRigs.entries())e.has(i)||(this.scene.remove(n.group),this.enemyRigs.delete(i))}syncSupportMesh(t){const e=this.supportSystem.getState();if(!e){this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);return}(!this.supportMesh||this.supportMeshId!==e.id)&&(this.supportMesh&&this.scene.remove(this.supportMesh),this.supportMesh=Q0(e.id),this.supportMeshId=e.id,this.scene.add(this.supportMesh)),this.supportMesh.visible=e.activeTimer>0,this.supportMesh.visible&&(this.supportMesh.position.set(e.x,Math.sin(this.elapsedSec*4)*.14,e.z),e.id==="spinjitzu_turret"||e.id==="wu_lantern"?this.supportMesh.rotation.y+=t*3.2:this.supportMesh.rotation.y=Math.atan2(this.player.x-e.x,this.player.z-e.z))}syncProjectiles(t){const e=new Set,i=(s,o,r,l,c,h,d,u=!1)=>{e.add(s);let f=this.activeProjMeshes.get(s);if(!f)f=(o?this.freeProjOrbPool:this.freeProjStarPool).pop()??new F(o?this.projGeoOrb:this.projGeoStar,this.getProjMat(h)),f.material=this.getProjMat(h),f.visible=!0,this.projRoot.add(f),this.activeProjMeshes.set(s,f);else if(t>0){const g=r-f.position.x,v=c-f.position.z,m=Math.hypot(g,v);if(m>0&&m<3){const p=Math.min(5,Math.ceil(m/(u?.26:.48)));for(let y=0;y<p;y++){const x=f.position.x+g*y/p,M=f.position.z+v*y/p;this.fxSystem.spawnTrailSpark(x,l,M,h,u?21:14,u?.28:.17),u&&this.fxSystem.spawnTrailSpark(x,l+.06,M,"#fff1a1",12,.2)}}}f.position.set(r,l,c),f.scale.setScalar(d),f.rotation.y+=t*14,f.rotation.x+=t*8};for(const s of this.combatSystem.getProjectiles())i(`p:${s.id}`,s.kind==="energy_bolt",s.x,.95,s.z,s.color,s.isGolden?1.35:1,s.isGolden);const n=this.enemyManager.getProjectiles();for(let s=0;s<n.length;s++){const o=n[s];i(`e:${s}`,!0,o.x,.95,o.z,o.color,1.15)}for(const[s,o]of this.activeProjMeshes.entries())e.has(s)||(o.visible=!1,o.geometry===this.projGeoOrb?this.freeProjOrbPool.push(o):this.freeProjStarPool.push(o),this.activeProjMeshes.delete(s))}getProjMat(t){let e=this.projMatCache.get(t);return e||(e=new Fe({color:t}),this.projMatCache.set(t,e)),e}handlePlayerDamaged(t){if(this.flowDirector.recordPlayerHit(this.player.hp/Math.max(1,this.player.maxHp)),this.uiManager.triggerHitFeedback(t),t.secondWindTriggered){this.combatSystem.addCharge(this.player,45);for(let e=0;e<3;e++){const i=e/3*Math.PI*2+Math.random()*.4,n=this.world.clampToArena(this.player.x+Math.cos(i)*2.5,this.player.z+Math.sin(i)*2.5,1.5);this.spawnPickup("heal",18,n.x,n.z)}}t.hpLost>0?(this.playerHitFlashTimer=.24,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.hpLost,color:"#ef4444",isCrit:!0,label:"-"})):t.shieldLost>0&&this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.shieldLost,color:"#38bdf8",label:"盾 -"})}handleDamageNumber(t){const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight);this.uiManager.spawnDamageNumber(t,this.camera,e,i)}startBossTransformFreeze(t){this.bossTransformFreeze={evt:t,timer:1.25,duration:1.25},this.player.invulnTimer=Math.max(this.player.invulnTimer,1.85),this.soundEngine.playSfx("boss_transform"),this.triggerScreenShake(.6),this.fxSystem.spawnSkillFx("shadow_pillar",{x:t.x,z:t.z,radius:5.5,color:t.accentColor}),this.syncHudSnapshot()}stepBossTransformFreeze(t){const e=this.bossTransformFreeze;if(!e)return;e.timer-=t;const i=Math.max(0,Math.min(1,1-e.timer/e.duration));this.player.invulnTimer=Math.max(this.player.invulnTimer,1);const n=this.enemyManager.enemies.find(u=>u.id===e.evt.bossId);n&&(n.invulnerable=!0,e.evt.stage===3&&i>=.42&&(n.transformStage=3));const s=n?.x??e.evt.x,o=n?.z??e.evt.z,r=i<.25?i/.25:i>.78?(1-i)/.22:1,l=this.player.x+(s-this.player.x)*r,c=this.player.z+(o-this.player.z)*r,h=dc*this.currentCamZoom,d=h+(13.5-h)*r;if(this.camTargetX+=(l-this.camTargetX)*Math.min(1,t*12),this.camTargetZ+=(c-this.camTargetZ)*Math.min(1,t*12),this.camera.position.set(this.camTargetX,d*(.84-.3*r),this.camTargetZ+d*(.58+.12*r)),this.camera.lookAt(this.camTargetX,.65+1.1*r,this.camTargetZ),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.world.update(t,s,o),this.fxSystem.update(t),e.timer<=0){for(const v of this.enemyManager.enemies){if(v.isBoss||v.hp<=0)continue;const m=v.x-s,p=v.z-o,y=Math.hypot(m,p)||.01;if(y<8.5){const x=this.world.clampToArena(s+m/y*9,o+p/y*9,1);v.x=x.x,v.z=x.z}}const u=this.player.x-s,f=this.player.z-o,g=Math.hypot(u,f)||.01;if(g<5.5){const v=this.world.resolveMovement(s+u/g*5.8,o+f/g*5.8,.6),m=this.world.clampToArena(v.x,v.z,1);this.player.x=m.x,this.player.z=m.z}this.player.invulnTimer=Math.max(this.player.invulnTimer,.9),this.fxSystem.spawnSkillFx("shockwave",{x:s,z:o,radius:8,duration:.45,color:e.evt.accentColor}),this.bossTransformFreeze=null,this.enemyManager.completeBossTransform(e.evt.bossId,e.evt.stage,this.world,this.combatCallbacks)}this.syncHudSnapshot()}handleSynergyTriggered(t){this.soundEngine.playSfx("synergy"),this.triggerScreenShake(t==="quake_pull"?.25:.16)}handlePerfectDodge(){this.fxSystem.spawnSparkBurst(this.player.x,.85,this.player.z,"#42dcff",30,9,19,-2),this.fxSystem.spawnSparkBurst(this.player.x,.95,this.player.z,"#fffbdc",16,6,23,2),this.soundEngine.playSfx("perfect_dodge"),this.uiManager.triggerPerfectDodgeFeedback(),this.combatSystem.addCharge(this.player,25),this.perfectDodgeBoostTimer=2.5,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:25,color:"#38bdf8",isCrit:!0,label:"✨ 极限闪避 +"}),this.showBanner("✨ 极限闪避成功！免伤并奖励 +25% 旋风充能与 2.5s 疾行！","#38bdf8")}handleKillEnemy(t){this.kills+=1,this.flowDirector.recordKill();const e=this.player.frenzyTimer>0?2:1;this.combo+=e,this.comboTimer=eh,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.recentKillsInZone+=1,this.recentKillsDecayTimer=2.5;const i=t.kind==="blood_totem"||t.kind==="fang_altar"||t.kind==="shadow_pillar",n=t.isBoss?36:i?15:t.isElite?12:4;if(this.combatSystem.addCharge(this.player,n),i&&(this.soundEngine.playSfx("totem_break"),this.spawnPickup("heal",18,t.x,t.z)),this.fxSystem.spawnBrickBurst(t.x,t.z,Cg[t.kind]??"#e2e8f0",t.kind==="treasure_goblin"?22:t.isBoss?26:t.isElite?15:8),t.kind==="treasure_goblin"){this.goblinsKilled+=1,this.pendingLevelUps+=1;for(let l=0;l<8;l++){const c=l/8*Math.PI*2;this.spawnPickup("stud",l%2===0?25:15,t.x+Math.cos(c)*1.6,t.z+Math.sin(c)*1.6,l%3===0?"purple":"gold")}const r=Math.random()<.5?"magnet":"frenzy";this.spawnPickup(r,1,t.x,t.z),this.showBanner("🎉 击破黄金盗宝骷髅！爆出宝箱金币雨与免费升级！","#fde047")}const s=t.isBoss?75:t.isElite?22:7;if(this.spawnPickup("xp",s,t.x,t.z),t.isElite&&!t.isBoss&&Math.random()<.28){const r=Math.random(),l=r<.42?"heal":r<.72?"magnet":"frenzy";this.spawnPickup(l,18,t.x+.6,t.z-.6)}const o=t.isBoss?1:t.isElite?.95:.34;if(Math.random()<o){const r=Zi(this.difficulty,this.saveData.customDifficulty).studsMult,l=t.isBoss?"purple":t.isElite?"blue":Math.random()<.35?"gold":"silver",c=l==="purple"?80:l==="blue"?25:l==="gold"?10:4;this.spawnPickup("stud",Math.round(c*r),t.x+(Math.random()-.5)*.7,t.z+(Math.random()-.5)*.7,l)}if(this.forgeGuardIds.has(t.id)&&(this.forgeGuardIds.delete(t.id),this.facilityManager.onGuardKilled("fac_forge")),t.isBoss&&t.kind!=="boss_garmadon"){const r=he[t.kind];this.showBanner(`✔ 已击败 ${r.name}！爆出大量 Studs！`,"#facc15")}}spawnPickup(t,e,i,n,s){if(!(t==="magnet"||t==="heal"||t==="frenzy")&&this.pickups.length>=Eg){const r=this.pickups.findIndex(c=>c.kind===t&&!c.magnetized);if(r>=0){this.pickups[r].value+=e;return}const l=this.pickups.findIndex(c=>c.kind==="xp"||c.kind==="stud");l>=0&&this.pickups.splice(l,1)}this.pickups.push({id:this.nextPickupId++,kind:t,value:e,x:i,z:n,tier:s,magnetized:!1})}updatePickups(t){const e=this.player.magnetRadius*this.player.magnetRadius,i=this.ninjaId==="lloyd"?1.15:1;for(let n=this.pickups.length-1;n>=0;n--){const s=this.pickups[n],o=this.player.x-s.x,r=this.player.z-s.z,l=o*o+r*r;if(l<=e&&(s.magnetized=!0),s.magnetized){const c=Math.sqrt(l)||.001,h=16.5;s.x+=o/c*h*t,s.z+=r/c*h*t}if(l<=.95*.95)if(this.pickups.splice(n,1),s.kind==="xp")for(this.player.xp+=Math.max(1,Math.round(s.value*i)),this.soundEngine.playSfx("xp_pickup");this.player.xp>=this.player.xpToNext;)this.player.xp-=this.player.xpToNext,this.player.level+=1,this.player.xpToNext=Math.round(this.player.xpToNext*1.24+10),this.pendingLevelUps+=1;else if(s.kind==="stud")this.studsThisRun+=s.value,this.soundEngine.playSfx("stud_pickup");else if(s.kind==="heal"){const c=Math.max(12,Math.round(this.player.maxHp*.18));this.player.hp=Math.min(this.player.maxHp,this.player.hp+c),this.soundEngine.playSfx("heal_pickup"),this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:c,color:"#34d399",label:"治愈 +"})}else if(s.kind==="magnet"){for(let c=0;c<this.pickups.length;c++){const h=this.pickups[c];(h.kind==="xp"||h.kind==="stud")&&(h.magnetized=!0)}this.soundEngine.playSfx("magnet_pickup"),this.showBanner("🧲 旋风吸星！全图经验与 Studs 极速汇聚！","#38bdf8")}else s.kind==="frenzy"&&(this.player.frenzyTimer=8,this.player.frenzyMaxTimer=8,this.soundEngine.playSfx("frenzy_pickup"),this.triggerScreenShake(.24),this.showBanner("⚡ 黄金狂热！8 秒全忍术冷却减半 · 移速与连击飙升！","#fde047"))}this.fxSystem.syncPickups(this.pickups)}handleFacilitySpawnGuard(t){const e=Zi(this.difficulty,this.saveData.customDifficulty),i=1+this.elapsedSec/360,n=e.enemyHpMult*i,s=e.enemyDamageMult;if(t.type==="forge_purge"){const r=this.enemyManager.spawnEnemy("shadow_elite",t.x+3.5,t.z+2.5,n*1.35,s,!0);r.speed*=e.enemySpeedMult,this.forgeGuardIds.add(r.id),this.showBanner("熔炉暗影守卫现身！击败它以净化熔炉！","#ef4444");for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=this.enemyManager.spawnEnemy("skeleton",t.x+Math.cos(c)*5,t.z+Math.sin(c)*5,n,s);h.speed*=e.enemySpeedMult}return}const o=t.type==="escort_cart"?["serpentine","serpentine","bone_archer","skeleton","serpentine"]:["skeleton","skeleton","stone_charger","bone_archer","serpentine"];for(let r=0;r<o.length;r++){const l=r/o.length*Math.PI*2,c=this.enemyManager.spawnEnemy(o[r],t.x+Math.cos(l)*(t.radius+1.5),t.z+Math.sin(l)*(t.radius+1.5),n,s);c.speed*=e.enemySpeedMult}}handleFacilityCompleted(t){if(this.soundEngine.playSfx("facility_done"),this.triggerScreenShake(.28),this.fxSystem.spawnSkillFx("facility_complete",{x:t.cartX??t.x,z:t.cartZ??t.z,radius:7,color:"#facc15"}),t.type==="altar_hold"){this.player.hp=Math.min(this.player.maxHp,this.player.hp+Math.round(this.player.maxHp*.55)),this.player.maxShield=Math.max(this.player.maxShield,40),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.showBanner("元素神坛净化成功！全员恢复 + 援护增援！","#f472b6"),this.openSupportPickModal();return}if(t.type==="escort_cart"){const i=t.cartX??0,n=t.cartZ??22;for(let s=0;s<10;s++){const o=s/10*Math.PI*2;this.spawnPickup("stud",20,i+Math.cos(o)*2.2,n+Math.sin(o)*2.2,s%3===0?"blue":"gold"),this.spawnPickup("xp",15,i+Math.cos(o+.3)*1.6,n+Math.sin(o+.3)*1.6)}this.showBanner("面条补给车安全抵达！爆出海量 Studs 与经验！","#fb923c");return}if(t.type==="forge_purge"){this.player.damageMultiplier*=1.15;for(let i=0;i<8;i++){const n=i/8*Math.PI*2;this.spawnPickup("stud",25,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"blue")}this.showBanner("凯氏熔炉净化完成！全武器伤害永久 +15%！","#ef4444");return}if(t.type==="bell_guardian"){this.enemyManager.stunAllEnemies(4.5),this.combatSystem.addCharge(this.player,60),this.showBanner("翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！","#10b981"),this.openSupportPickModal();return}const e=784;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;const n=i.x-t.x,s=i.z-t.z;if(n*n+s*s<=e){const o=i.isBoss?480:9999;this.enemyManager.damageEnemy(i,o,"fire",this.player,this.combatCallbacks,!0,!0)}}for(let i=0;i<10;i++){const n=i/10*Math.PI*2;this.spawnPickup("stud",22,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"gold")}this.showBanner("旧港灯塔已点亮！命运赏金号完成火力洗地清场！","#38bdf8")}dispatchSpawnFx(t,e){const i={...e};let n=t;if(i.targetX!==void 0&&i.tx===void 0&&(i.tx=i.targetX),i.targetZ!==void 0&&i.tz===void 0&&(i.tz=i.targetZ),i.dirX!==void 0&&i.dirZ!==void 0&&i.angle===void 0&&(i.angle=Math.atan2(Number(i.dirX),Number(i.dirZ))),t==="thunder_bolt")n="lightning";else if(t==="earth_quake")n="quake";else if(t==="revive_wave")n="shockwave";else if(t==="enemy_projectile")return;this.fxSystem.spawnSkillFx(n,i)}triggerScreenShake(t){this.saveData.settings.screenShake&&(this.shakeIntensity=Math.max(this.shakeIntensity,t*1.8),this.shakeTimer=Math.max(this.shakeTimer,.28))}showBanner(t,e="#facc15"){this.bannerText=t,this.bannerColor=e,this.bannerTimer=3.6}syncHudSnapshot(){const t=this.world.getZoneAt(this.player.x,this.player.z)??zi[0],e=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z),i=[];for(let r=0;r<this.enemyManager.enemies.length;r++){const l=this.enemyManager.enemies[r];l.hp<=0||i.push({x:l.x,z:l.z,isElite:l.isElite,isBoss:l.isBoss,isTreasure:l.kind==="treasure_goblin"})}const n=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3,s=this.bossTransformFreeze?{bossName:this.bossTransformFreeze.evt.bossName,formTitle:this.bossTransformFreeze.evt.formTitle,subtitle:this.bossTransformFreeze.evt.subtitle,accentColor:this.bossTransformFreeze.evt.accentColor,progress01:1-Math.max(0,this.bossTransformFreeze.timer/this.bossTransformFreeze.duration)}:null,o={phase:this.phase,mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,player:{...this.player,mods:{...this.player.mods}},zone:t,elapsedSec:this.elapsedSec,kills:this.kills,combo:this.combo,comboTimer:this.comboTimer,studsThisRun:this.studsThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState(),boss:this.enemyManager.getActiveBossHud(),dodgePrompt:this.enemyManager.getActiveDodgePrompt(),bossTransform:s,nearbyFacility:e,facilities:this.facilityManager.getStates(),minimapEnemies:i,cameraZoom:this.saveData.settings.cameraDistance,isLowHp:n,pacing:this.currentPacing,frenzyTimer:this.player.frenzyTimer,frenzyMaxTimer:this.player.frenzyMaxTimer,flowDirectorActive:this.saveData.settings.flowDirectorEnabled,bannerText:this.bannerTimer>0?this.bannerText:void 0,bannerColor:this.bannerTimer>0?this.bannerColor:void 0,upgradeCards:this.phase==="levelup"?this.currentUpgradeCards:void 0,supportCards:this.phase==="support_pick"?this.currentSupportCards:void 0,summary:this.phase==="victory"||this.phase==="gameover"?this.currentSummary:void 0};this.uiManager.updateHud(o)}clearRunEntities(){this.nextHitSparkTime=0,this.spinTrailTime=0,this.fxSystem.clearEffects(),this.playerRig&&(this.scene.remove(this.playerRig.group),this.playerRig=null);for(const t of this.enemyRigs.values())this.scene.remove(t.group);this.enemyRigs.clear(),this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);for(const t of this.activeProjMeshes.values())t.visible=!1,t.geometry===this.projGeoOrb?this.freeProjOrbPool.push(t):this.freeProjStarPool.push(t);this.activeProjMeshes.clear(),this.pickups=[],this.forgeGuardIds.clear(),this.fxSystem.syncPickups([]),this.uiManager.clearDamageNumbers()}resizeView(t,e,i){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),i!==this.renderer.getPixelRatio()&&(this.renderer.setPixelRatio(i),this.composer?.setPixelRatio(i)),this.renderer.setSize(t,e,!1),this.composer?.setSize(t,e),this.fxSystem.setPixelRatio(i)}renderFrame(t){this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera)}disposeComposer(){if(this.composer){for(const t of this.composer.passes)t.dispose();this.composer.dispose(),this.composer=null}}dispose(){if(!this.disposed){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleGlobalKeyDown,!0),this.cinematicDirector.dispose(),this.devStudio.dispose(),this.clearRunEntities(),this.projGeoStar.dispose(),this.projGeoOrb.dispose();for(const t of this.projMatCache.values())t.dispose();this.projMatCache.clear(),this.scene.remove(this.projRoot),this.disposeComposer(),this.fxSystem.dispose(),this.facilityManager.dispose(),this.world.dispose(),this.soundEngine.dispose(),this.inputManager.dispose(),this.uiManager.dispose(),J0(),V0(),j0(),this.renderer.dispose(),this.renderer.domElement.remove()}}}const oh=document.getElementById("app");if(!oh)throw new Error("未找到 #app 挂载容器");const Rg=new Ag(oh);window.addEventListener("beforeunload",()=>{Rg.dispose()});
