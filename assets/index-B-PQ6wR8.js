var rc=Object.defineProperty;var lc=(a,t,e)=>t in a?rc(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var _=(a,t,e)=>lc(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Do="170",cc=0,Jo=1,dc=2,pl=1,ml=2,pi=3,Gi=0,Ie=1,te=2,Fi=0,yn=1,Qo=2,tr=3,er=4,hc=5,Ji=100,uc=101,fc=102,pc=103,mc=104,gc=200,vc=201,_c=202,xc=203,Ga=204,Ha=205,Mc=206,yc=207,bc=208,Sc=209,Ec=210,wc=211,Tc=212,Cc=213,Ac=214,Va=0,Wa=1,$a=2,wn=3,Xa=4,ja=5,qa=6,Ya=7,gl=0,Rc=1,Pc=2,Bi=0,Dc=1,Lc=2,kc=3,vl=4,Ic=5,Uc=6,zc=7,_l=300,Tn=301,Cn=302,Za=303,Ka=304,Js=306,Kn=1e3,vi=1001,Ja=1002,$e=1003,Nc=1004,rs=1005,Je=1006,sa=1007,zi=1008,Ei=1009,xl=1010,Ml=1011,Jn=1012,Lo=1013,nn=1014,_i=1015,ts=1016,ko=1017,Io=1018,An=1020,yl=35902,bl=1021,Sl=1022,Qe=1023,El=1024,wl=1025,bn=1026,Rn=1027,Tl=1028,Uo=1029,Cl=1030,zo=1031,No=1033,zs=33776,Ns=33777,Fs=33778,Bs=33779,Qa=35840,to=35841,eo=35842,io=35843,no=36196,so=37492,ao=37496,oo=37808,ro=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,vo=37818,_o=37819,xo=37820,Mo=37821,Os=36492,yo=36494,bo=36495,Al=36283,So=36284,Eo=36285,wo=36286,Fc=3200,Bc=3201,Rl=0,Oc=1,mi="",Be="srgb",In="srgb-linear",Qs="linear",se="srgb",on=7680,ir=519,Gc=512,Hc=513,Vc=514,Pl=515,Wc=516,$c=517,Xc=518,jc=519,nr=35044,sr="300 es",xi=2e3,Vs=2001;class Un{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,To=180/Math.PI;function es(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Te[a&255]+Te[a>>8&255]+Te[a>>16&255]+Te[a>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]).toLowerCase()}function ke(a,t,e){return Math.max(t,Math.min(e,a))}function qc(a,t){return(a%t+t)%t}function oa(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Le(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,i,n,s,r,o,l,d){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,d)}set(t,e,i,n,s,r,o,l,d){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=r,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],d=i[1],c=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],M=n[1],x=n[4],y=n[7],R=n[2],T=n[5],P=n[8];return s[0]=r*v+o*M+l*R,s[3]=r*m+o*x+l*T,s[6]=r*p+o*y+l*P,s[1]=d*v+c*M+h*R,s[4]=d*m+c*x+h*T,s[7]=d*p+c*y+h*P,s[2]=u*v+f*M+g*R,s[5]=u*m+f*x+g*T,s[8]=u*p+f*y+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],d=t[7],c=t[8];return e*r*c-e*o*d-i*s*c+i*o*l+n*s*d-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],d=t[7],c=t[8],h=c*r-o*d,u=o*l-c*s,f=d*s-r*l,g=e*h+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(n*d-c*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(c*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=f*v,t[7]=(i*l-d*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),d=Math.sin(s);return this.set(i*l,i*d,-i*(l*r+d*o)+r+t,-n*d,n*l,-n*(-d*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Ft;function Dl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ws(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Yc(){const a=Ws("canvas");return a.style.display="block",a}const ar={};function qn(a){a in ar||(ar[a]=!0,console.warn(a))}function Zc(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Kc(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jc(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:In,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(a.r=yi(a.r),a.g=yi(a.g),a.b=yi(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(a.r=Sn(a.r),a.g=Sn(a.g),a.b=Sn(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===mi?Qs:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function yi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Sn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const or=[.64,.33,.3,.6,.15,.06],rr=[.2126,.7152,.0722],lr=[.3127,.329],cr=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[In]:{primaries:or,whitePoint:lr,transfer:Qs,toXYZ:cr,fromXYZ:dr,luminanceCoefficients:rr,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:or,whitePoint:lr,transfer:se,toXYZ:cr,fromXYZ:dr,luminanceCoefficients:rr,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let rn;class Qc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rn===void 0&&(rn=Ws("canvas")),rn.width=t.width,rn.height=t.height;const i=rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=yi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(la(n[r].image)):s.push(la(n[r]))}else s=la(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function la(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Qc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;class Re extends Un{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,i=vi,n=vi,s=Je,r=zi,o=Qe,l=Ei,d=Re.DEFAULT_ANISOTROPY,c=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=es(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=_l;Re.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,n=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,d=l[0],c=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(d+1)/2,y=(f+1)/2,R=(p+1)/2,T=(c+u)/4,P=(h+v)/4,D=(g+m)/4;return x>y&&x>R?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=P/i):y>R?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=T/n,s=D/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=P/s,n=D/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-c)/M,this.w=Math.acos((d+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends Un{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Re(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ll(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends id{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class kl extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],d=i[n+1],c=i[n+2],h=i[n+3];const u=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||d!==f||c!==g){let m=1-o;const p=l*u+d*f+c*g+h*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,p*M);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const y=o*M;if(l=l*m+u*y,d=d*m+f*y,c=c*m+g*y,h=h*m+v*y,m===1-o){const R=1/Math.sqrt(l*l+d*d+c*c+h*h);l*=R,d*=R,c*=R,h*=R}}t[e]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],d=i[n+2],c=i[n+3],h=s[r],u=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+c*h+l*f-d*u,t[e+1]=l*g+c*u+d*h-o*f,t[e+2]=d*g+c*f+o*u-l*h,t[e+3]=c*g-o*h-l*u-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,d=o(i/2),c=o(n/2),h=o(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"YXZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"ZXY":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"ZYX":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"YZX":this._x=u*c*h+d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h-u*f*g;break;case"XZY":this._x=u*c*h-d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],d=e[2],c=e[6],h=e[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-d)*f,this._z=(r-n)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+d)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-d)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-n)/f,this._x=(s+d)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,d=e._z,c=e._w;return this._x=i*c+r*o+n*d-s*l,this._y=n*c+r*l+s*o-i*d,this._z=s*c+r*d+i*l-n*o,this._w=r*c-i*o-n*l-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const d=Math.sqrt(l),c=Math.atan2(d,o),h=Math.sin((1-e)*c)/d,u=Math.sin(e*c)/d;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,d=2*(r*n-o*i),c=2*(o*e-s*n),h=2*(s*i-r*e);return this.x=e+l*d+r*h-o*c,this.y=i+l*c+o*d-s*h,this.z=n+l*h+s*c-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new B,hr=new is;class ns{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qe):qe.fromBufferAttribute(s,r),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ls.copy(i.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gn),cs.subVectors(this.max,Gn),ln.subVectors(t.a,Gn),cn.subVectors(t.b,Gn),dn.subVectors(t.c,Gn),Ai.subVectors(cn,ln),Ri.subVectors(dn,cn),Wi.subVectors(ln,dn);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return!da(e,ln,cn,dn,cs)||(e=[1,0,0,0,1,0,0,0,1],!da(e,ln,cn,dn,cs))?!1:(ds.crossVectors(Ai,Ri),e=[ds.x,ds.y,ds.z],da(e,ln,cn,dn,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ci=[new B,new B,new B,new B,new B,new B,new B,new B],qe=new B,ls=new ns,ln=new B,cn=new B,dn=new B,Ai=new B,Ri=new B,Wi=new B,Gn=new B,cs=new B,ds=new B,$i=new B;function da(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){$i.fromArray(a,s);const o=n.x*Math.abs($i.x)+n.y*Math.abs($i.y)+n.z*Math.abs($i.z),l=t.dot($i),d=e.dot($i),c=i.dot($i);if(Math.max(-Math.max(l,d,c),Math.min(l,d,c))>o)return!1}return!0}const sd=new ns,Hn=new B,ha=new B;class ta{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):sd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);const e=Hn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(ha)),this.expandByPoint(Hn.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new B,ua=new B,hs=new B,Pi=new B,fa=new B,us=new B,pa=new B;class Il{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ua.copy(t).add(e).multiplyScalar(.5),hs.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(ua);const s=t.distanceTo(e)*.5,r=-this.direction.dot(hs),o=Pi.dot(this.direction),l=-Pi.dot(hs),d=Pi.lengthSq(),c=Math.abs(1-r*r);let h,u,f,g;if(c>0)if(h=r*l-o,u=r*o-l,g=s*c,h>=0)if(u>=-g)if(u<=g){const v=1/c;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+d}else u=s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+d;else u=-s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+d;else u<=-g?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+d):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+d):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+d);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ua).addScaledVector(hs,u),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const d=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(i=(t.min.x-u.x)*d,n=(t.max.x-u.x)*d):(i=(t.max.x-u.x)*d,n=(t.min.x-u.x)*d),c>=0?(s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c):(s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,n,s){fa.subVectors(e,t),us.subVectors(i,t),pa.crossVectors(fa,us);let r=this.direction.dot(pa),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Pi.subVectors(this.origin,t);const l=o*this.direction.dot(us.crossVectors(Pi,us));if(l<0)return null;const d=o*this.direction.dot(fa.cross(Pi));if(d<0||l+d>r)return null;const c=-o*Pi.dot(pa);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,n,s,r,o,l,d,c,h,u,f,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,d,c,h,u,f,g,v,m)}set(t,e,i,n,s,r,o,l,d,c,h,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=d,p[6]=c,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/hn.setFromMatrixColumn(t,0).length(),s=1/hn.setFromMatrixColumn(t,1).length(),r=1/hn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),d=Math.sin(n),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=r*c,f=r*h,g=o*c,v=o*h;e[0]=l*c,e[4]=-l*h,e[8]=d,e[1]=f+g*d,e[5]=u-v*d,e[9]=-o*l,e[2]=v-u*d,e[6]=g+f*d,e[10]=r*l}else if(t.order==="YXZ"){const u=l*c,f=l*h,g=d*c,v=d*h;e[0]=u+v*o,e[4]=g*o-f,e[8]=r*d,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*c,f=l*h,g=d*c,v=d*h;e[0]=u-v*o,e[4]=-r*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*c,e[9]=v-u*o,e[2]=-r*d,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*c,f=r*h,g=o*c,v=o*h;e[0]=l*c,e[4]=g*d-f,e[8]=u*d+v,e[1]=l*h,e[5]=v*d+u,e[9]=f*d-g,e[2]=-d,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*d,g=o*l,v=o*d;e[0]=l*c,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-d*c,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*l,f=r*d,g=o*l,v=o*d;e[0]=l*c,e[4]=-h,e[8]=d*c,e[1]=u*h+v,e[5]=r*c,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*c,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,od)}lookAt(t,e,i){const n=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Di.crossVectors(i,ze),Di.lengthSq()===0&&(Math.abs(i.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Di.crossVectors(i,ze)),Di.normalize(),fs.crossVectors(ze,Di),n[0]=Di.x,n[4]=fs.x,n[8]=ze.x,n[1]=Di.y,n[5]=fs.y,n[9]=ze.y,n[2]=Di.z,n[6]=fs.z,n[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],d=i[12],c=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],x=i[7],y=i[11],R=i[15],T=n[0],P=n[4],D=n[8],w=n[12],S=n[1],A=n[5],k=n[9],I=n[13],W=n[2],j=n[6],$=n[10],Z=n[14],G=n[3],tt=n[7],at=n[11],ft=n[15];return s[0]=r*T+o*S+l*W+d*G,s[4]=r*P+o*A+l*j+d*tt,s[8]=r*D+o*k+l*$+d*at,s[12]=r*w+o*I+l*Z+d*ft,s[1]=c*T+h*S+u*W+f*G,s[5]=c*P+h*A+u*j+f*tt,s[9]=c*D+h*k+u*$+f*at,s[13]=c*w+h*I+u*Z+f*ft,s[2]=g*T+v*S+m*W+p*G,s[6]=g*P+v*A+m*j+p*tt,s[10]=g*D+v*k+m*$+p*at,s[14]=g*w+v*I+m*Z+p*ft,s[3]=M*T+x*S+y*W+R*G,s[7]=M*P+x*A+y*j+R*tt,s[11]=M*D+x*k+y*$+R*at,s[15]=M*w+x*I+y*Z+R*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],d=t[13],c=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*h-n*d*h-s*o*u+i*d*u+n*o*f-i*l*f)+v*(+e*l*f-e*d*u+s*r*u-n*r*f+n*d*c-s*l*c)+m*(+e*d*h-e*o*f-s*r*h+i*r*f+s*o*c-i*d*c)+p*(-n*o*c-e*l*h+e*o*u+n*r*h-i*r*u+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],d=t[7],c=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*d-v*u*d+v*l*f-o*m*f-h*l*p+o*u*p,x=g*u*d-c*m*d-g*l*f+r*m*f+c*l*p-r*u*p,y=c*v*d-g*h*d+g*o*f-r*v*f-c*o*p+r*h*p,R=g*h*l-c*v*l-g*o*u+r*v*u+c*o*m-r*h*m,T=e*M+i*x+n*y+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=M*P,t[1]=(v*u*s-h*m*s-v*n*f+i*m*f+h*n*p-i*u*p)*P,t[2]=(o*m*s-v*l*s+v*n*d-i*m*d-o*n*p+i*l*p)*P,t[3]=(h*l*s-o*u*s-h*n*d+i*u*d+o*n*f-i*l*f)*P,t[4]=x*P,t[5]=(c*m*s-g*u*s+g*n*f-e*m*f-c*n*p+e*u*p)*P,t[6]=(g*l*s-r*m*s-g*n*d+e*m*d+r*n*p-e*l*p)*P,t[7]=(r*u*s-c*l*s+c*n*d-e*u*d-r*n*f+e*l*f)*P,t[8]=y*P,t[9]=(g*h*s-c*v*s-g*i*f+e*v*f+c*i*p-e*h*p)*P,t[10]=(r*v*s-g*o*s+g*i*d-e*v*d-r*i*p+e*o*p)*P,t[11]=(c*o*s-r*h*s-c*i*d+e*h*d+r*i*f-e*o*f)*P,t[12]=R*P,t[13]=(c*v*n-g*h*n+g*i*u-e*v*u-c*i*m+e*h*m)*P,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*P,t[15]=(r*h*n-c*o*n+c*i*l-e*h*l-r*i*u+e*o*u)*P,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,d=s*r,c=s*o;return this.set(d*r+i,d*o-n*l,d*l+n*o,0,d*o+n*l,c*o+i,c*l-n*r,0,d*l-n*o,c*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,d=s+s,c=r+r,h=o+o,u=s*d,f=s*c,g=s*h,v=r*c,m=r*h,p=o*h,M=l*d,x=l*c,y=l*h,R=i.x,T=i.y,P=i.z;return n[0]=(1-(v+p))*R,n[1]=(f+y)*R,n[2]=(g-x)*R,n[3]=0,n[4]=(f-y)*T,n[5]=(1-(u+p))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(g+x)*P,n[9]=(m-M)*P,n[10]=(1-(u+v))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=hn.set(n[0],n[1],n[2]).length();const r=hn.set(n[4],n[5],n[6]).length(),o=hn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ye.copy(this);const d=1/s,c=1/r,h=1/o;return Ye.elements[0]*=d,Ye.elements[1]*=d,Ye.elements[2]*=d,Ye.elements[4]*=c,Ye.elements[5]*=c,Ye.elements[6]*=c,Ye.elements[8]*=h,Ye.elements[9]*=h,Ye.elements[10]*=h,e.setFromRotationMatrix(Ye),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=xi){const l=this.elements,d=2*s/(e-t),c=2*s/(i-n),h=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(o===xi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Vs)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=xi){const l=this.elements,d=1/(e-t),c=1/(i-n),h=1/(r-s),u=(e+t)*d,f=(i+n)*c;let g,v;if(o===xi)g=(r+s)*h,v=-2*h;else if(o===Vs)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const hn=new B,Ye=new fe,ad=new B(0,0,0),od=new B(1,1,1),Di=new B,fs=new B,ze=new B,ur=new fe,fr=new is;class oi{constructor(t=0,e=0,i=0,n=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],d=n[5],c=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ur.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ur,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fr.setFromEuler(this),this.setFromQuaternion(fr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Ul{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rd=0;const pr=new B,un=new is,hi=new fe,ps=new B,Vn=new B,ld=new B,cd=new is,mr=new B(1,0,0),gr=new B(0,1,0),vr=new B(0,0,1),_r={type:"added"},dd={type:"removed"},fn={type:"childadded",child:null},ma={type:"childremoved",child:null};class be extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new B,e=new oi,i=new is,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new fe},normalMatrix:{value:new Ft}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return un.setFromAxisAngle(t,e),this.quaternion.multiply(un),this}rotateOnWorldAxis(t,e){return un.setFromAxisAngle(t,e),this.quaternion.premultiply(un),this}rotateX(t){return this.rotateOnAxis(mr,t)}rotateY(t){return this.rotateOnAxis(gr,t)}rotateZ(t){return this.rotateOnAxis(vr,t)}translateOnAxis(t,e){return pr.copy(t).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mr,t)}translateY(t){return this.translateOnAxis(gr,t)}translateZ(t){return this.translateOnAxis(vr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ps.copy(t):ps.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Vn,ps,this.up):hi.lookAt(ps,Vn,this.up),this.quaternion.setFromRotationMatrix(hi),n&&(hi.extractRotation(n.matrixWorld),un.setFromRotationMatrix(hi),this.quaternion.premultiply(un.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_r),fn.child=t,this.dispatchEvent(fn),fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),ma.child=t,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_r),fn.child=t,this.dispatchEvent(fn),fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let d=0,c=l.length;d<c;d++){const h=l[d];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),d=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const d in o){const c=o[d];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}be.DEFAULT_UP=new B(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new B,ui=new B,ga=new B,fi=new B,pn=new B,mn=new B,xr=new B,va=new B,_a=new B,xa=new B,Ma=new me,ya=new me,ba=new me;class Ke{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ze.subVectors(t,e),n.cross(Ze);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ze.subVectors(n,e),ui.subVectors(i,e),ga.subVectors(t,e);const r=Ze.dot(Ze),o=Ze.dot(ui),l=Ze.dot(ga),d=ui.dot(ui),c=ui.dot(ga),h=r*d-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(d*l-o*c)*u,g=(r*c-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(r,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Ma.setScalar(0),ya.setScalar(0),ba.setScalar(0),Ma.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,i),ba.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Ma,s.x),r.addScaledVector(ya,s.y),r.addScaledVector(ba,s.z),r}static isFrontFacing(t,e,i,n){return Ze.subVectors(i,e),ui.subVectors(t,e),Ze.cross(ui).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Ze.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;pn.subVectors(n,i),mn.subVectors(s,i),va.subVectors(t,i);const l=pn.dot(va),d=mn.dot(va);if(l<=0&&d<=0)return e.copy(i);_a.subVectors(t,n);const c=pn.dot(_a),h=mn.dot(_a);if(c>=0&&h<=c)return e.copy(n);const u=l*h-c*d;if(u<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(pn,r);xa.subVectors(t,s);const f=pn.dot(xa),g=mn.dot(xa);if(g>=0&&f<=g)return e.copy(s);const v=f*d-l*g;if(v<=0&&d>=0&&g<=0)return o=d/(d-g),e.copy(i).addScaledVector(mn,o);const m=c*g-f*h;if(m<=0&&h-c>=0&&f-g>=0)return xr.subVectors(s,n),o=(h-c)/(h-c+(f-g)),e.copy(n).addScaledVector(xr,o);const p=1/(m+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(pn,r).addScaledVector(mn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Sa(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=qc(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Sa(r,s,t+1/3),this.g=Sa(r,s,t),this.b=Sa(r,s,t-1/3)}return Yt.toWorkingColorSpace(this,n),this}setStyle(t,e=Be){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=zl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Yt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(ke(Ce.r*255,0,255))*65536+Math.round(ke(Ce.g*255,0,255))*256+Math.round(ke(Ce.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,n=Ce.g,s=Ce.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,d;const c=(o+r)/2;if(o===r)l=0,d=0;else{const h=r-o;switch(d=c<=.5?h/(r+o):h/(2-r-o),r){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=d,t.l=c,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Be){Yt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,n=Ce.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ms);const i=oa(Li.h,ms.h,e),n=oa(Li.s,ms.s,e),s=oa(Li.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Wt;Wt.NAMES=zl;let hd=0;class zn extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=es(),this.name="",this.blending=yn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Ha,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ir,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yn&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ir&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(i.stencilFail=this.stencilFail),this.stencilZFail!==on&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oe extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new B,gs=new Xt;class ni{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nr,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nr&&(t.usage=this.usage),t}}class Nl extends ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Fl extends ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends ni{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ud=0;const Ge=new fe,Ea=new be,gn=new B,Ne=new ns,Wn=new ns,Me=new B;class Pe extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?Fl:Nl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,i){return Ge.makeTranslation(t,e,i),this.applyMatrix4(Ge),this}scale(t,e,i){return Ge.makeScale(t,e,i),this.applyMatrix4(Ge),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gn).negate(),this.translate(gn.x,gn.y,gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ne.min,Wn.min),Ne.expandByPoint(Me),Me.addVectors(Ne.max,Wn.max),Ne.expandByPoint(Me)):(Ne.expandByPoint(Wn.min),Ne.expandByPoint(Wn.max))}Ne.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Me.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Me));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let d=0,c=o.count;d<c;d++)Me.fromBufferAttribute(o,d),l&&(gn.fromBufferAttribute(t,d),Me.add(gn)),n=Math.max(n,i.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new B,l[D]=new B;const d=new B,c=new B,h=new B,u=new Xt,f=new Xt,g=new Xt,v=new B,m=new B;function p(D,w,S){d.fromBufferAttribute(i,D),c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,S),u.fromBufferAttribute(s,D),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),c.sub(d),h.sub(d),f.sub(u),g.sub(u);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(A),o[D].add(v),o[w].add(v),o[S].add(v),l[D].add(m),l[w].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,w=M.length;D<w;++D){const S=M[D],A=S.start,k=S.count;for(let I=A,W=A+k;I<W;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new B,y=new B,R=new B,T=new B;function P(D){R.fromBufferAttribute(n,D),T.copy(R);const w=o[D];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(T,w);const A=y.dot(l[D])<0?-1:1;r.setXYZW(D,x.x,x.y,x.z,A)}for(let D=0,w=M.length;D<w;++D){const S=M[D],A=S.start,k=S.count;for(let I=A,W=A+k;I<W;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new B,s=new B,r=new B,o=new B,l=new B,d=new B,c=new B,h=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),c.subVectors(r,s),h.subVectors(n,s),c.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),d.fromBufferAttribute(i,m),o.add(c),l.add(c),d.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,d.x,d.y,d.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(n,s),c.cross(h),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const d=o.array,c=o.itemSize,h=o.normalized,u=new d.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)u[g++]=d[f++]}return new ni(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],d=t(l,i);e.setAttribute(o,d)}const s=this.morphAttributes;for(const o in s){const l=[],d=s[o];for(let c=0,h=d.length;c<h;c++){const u=d[c],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const d=r[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const d=i[l];t.data.attributes[l]=d.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],c=[];for(let h=0,u=d.length;h<u;h++){const f=d[h];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const d in n){const c=n[d];this.setAttribute(d,c.clone(e))}const s=t.morphAttributes;for(const d in s){const c=[],h=s[d];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[d]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,c=r.length;d<c;d++){const h=r[d];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mr=new fe,Xi=new Il,vs=new ta,yr=new B,_s=new B,xs=new B,Ms=new B,wa=new B,ys=new B,br=new B,bs=new B;class U extends be{constructor(t=new Pe,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){ys.set(0,0,0);for(let l=0,d=s.length;l<d;l++){const c=o[l],h=s[l];c!==0&&(wa.fromBufferAttribute(h,t),r?ys.addScaledVector(wa,c):ys.addScaledVector(wa.sub(e),c))}e.add(ys)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(vs.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(vs,yr)===null||Xi.origin.distanceToSquared(yr)>(t.far-t.near)**2))&&(Mr.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(Mr),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,d=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=x;y<R;y+=3){const T=o.getX(y),P=o.getX(y+1),D=o.getX(y+2);n=Ss(this,p,t,i,d,c,h,T,P,D),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);n=Ss(this,r,t,i,d,c,h,M,x,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=x;y<R;y+=3){const T=y,P=y+1,D=y+2;n=Ss(this,p,t,i,d,c,h,T,P,D),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,y=m+2;n=Ss(this,r,t,i,d,c,h,M,x,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function fd(a,t,e,i,n,s,r,o){let l;if(t.side===Ie?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===Gi,o),l===null)return null;bs.copy(o),bs.applyMatrix4(a.matrixWorld);const d=e.ray.origin.distanceTo(bs);return d<e.near||d>e.far?null:{distance:d,point:bs.clone(),object:a}}function Ss(a,t,e,i,n,s,r,o,l,d){a.getVertexPosition(o,_s),a.getVertexPosition(l,xs),a.getVertexPosition(d,Ms);const c=fd(a,t,e,i,_s,xs,Ms,br);if(c){const h=new B;Ke.getBarycoord(br,_s,xs,Ms,h),n&&(c.uv=Ke.getInterpolatedAttribute(n,o,l,d,h,new Xt)),s&&(c.uv1=Ke.getInterpolatedAttribute(s,o,l,d,h,new Xt)),r&&(c.normal=Ke.getInterpolatedAttribute(r,o,l,d,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:d,normal:new B,materialIndex:0};Ke.getNormal(_s,xs,Ms,u.normal),c.face=u,c.barycoord=h}return c}class Rt extends Pe{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],d=[],c=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2));function g(v,m,p,M,x,y,R,T,P,D,w){const S=y/P,A=R/D,k=y/2,I=R/2,W=T/2,j=P+1,$=D+1;let Z=0,G=0;const tt=new B;for(let at=0;at<$;at++){const ft=at*A-I;for(let kt=0;kt<j;kt++){const Kt=kt*S-k;tt[v]=Kt*M,tt[m]=ft*x,tt[p]=W,d.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=T>0?1:-1,c.push(tt.x,tt.y,tt.z),h.push(kt/P),h.push(1-at/D),Z+=1}}for(let at=0;at<D;at++)for(let ft=0;ft<P;ft++){const kt=u+ft+j*at,Kt=u+ft+j*(at+1),q=u+(ft+1)+j*(at+1),et=u+(ft+1)+j*at;l.push(kt,Kt,et),l.push(Kt,q,et),G+=6}o.addGroup(f,G,w),f+=G,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ae(a){const t={};for(let e=0;e<a.length;e++){const i=Pn(a[e]);for(const n in i)t[n]=i[n]}return t}function pd(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Bl(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const md={clone:Pn,merge:Ae};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pn(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ol extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new B,Sr=new Xt,Er=new Xt;class Ve extends Ol{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Sr,Er),e.subVectors(Er,Sr)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/d,n*=r.width/l,i*=r.height/d}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vn=-90,_n=1;class _d extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ve(vn,_n,t,e);n.layers=this.layers,this.add(n);const s=new Ve(vn,_n,t,e);s.layers=this.layers,this.add(s);const r=new Ve(vn,_n,t,e);r.layers=this.layers,this.add(r);const o=new Ve(vn,_n,t,e);o.layers=this.layers,this.add(o);const l=new Ve(vn,_n,t,e);l.layers=this.layers,this.add(l);const d=new Ve(vn,_n,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const d of e)this.remove(d);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,d,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,d),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gl extends Re{constructor(t,e,i,n,s,r,o,l,d,c){t=t!==void 0?t:[],e=e!==void 0?e:Tn,super(t,e,i,n,s,r,o,l,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Gl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Rt(5,5,5),s=new Hi({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:Fi});s.uniforms.tEquirect.value=e;const r=new U(n,s),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Je),new _d(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}const Ta=new B,Md=new B,yd=new Ft;class Zi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ta.subVectors(i,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ta),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||yd.getNormalMatrix(t),n=this.coplanarPoint(Ta).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new ta,Es=new B;class Fo{constructor(t=new Zi,e=new Zi,i=new Zi,n=new Zi,s=new Zi,r=new Zi){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){const i=this.planes,n=t.elements,s=n[0],r=n[1],o=n[2],l=n[3],d=n[4],c=n[5],h=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],M=n[13],x=n[14],y=n[15];if(i[0].setComponents(l-s,u-d,m-f,y-p).normalize(),i[1].setComponents(l+s,u+d,m+f,y+p).normalize(),i[2].setComponents(l+r,u+c,m+g,y+M).normalize(),i[3].setComponents(l-r,u-c,m-g,y-M).normalize(),i[4].setComponents(l-o,u-h,m-v,y-x).normalize(),e===xi)i[5].setComponents(l+o,u+h,m+v,y+x).normalize();else if(e===Vs)i[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Es.x=n.normal.x>0?t.max.x:t.min.x,Es.y=n.normal.y>0?t.max.y:t.min.y,Es.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Es)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hl(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function bd(a){const t=new WeakMap;function e(o,l){const d=o.array,c=o.usage,h=d.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,d,c),o.onUploadCallback();let f;if(d instanceof Float32Array)f=a.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=a.SHORT;else if(d instanceof Uint32Array)f=a.UNSIGNED_INT;else if(d instanceof Int32Array)f=a.INT;else if(d instanceof Int8Array)f=a.BYTE;else if(d instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,d){const c=l.array,h=l.updateRanges;if(a.bindBuffer(d,o),h.length===0)a.bufferSubData(d,0,c);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];a.bufferSubData(d,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=t.get(o);if(d===void 0)t.set(o,e(o,l));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,o,l),d.version=o.version}}return{get:n,remove:s,update:r}}class We extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),d=o+1,c=l+1,h=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const M=p*u-r;for(let x=0;x<d;x++){const y=x*h-s;g.push(y,-M,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const x=M+d*p,y=M+d*(p+1),R=M+1+d*(p+1),T=M+1+d*p;f.push(x,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",th=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ah=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dh=`#ifdef USE_GRADIENTMAP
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
}`,hh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ph=`uniform bool receiveShadow;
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
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mh=`PhysicalMaterial material;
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
#endif`,yh=`struct PhysicalMaterial {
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
}`,bh=`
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
#endif`,Sh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Th=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ah=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lh=`#if defined( USE_POINTS_UV )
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
#endif`,kh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`#ifdef USE_MORPHTARGETS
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
#endif`,Bh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$h=`#ifdef USE_NORMALMAP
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
#endif`,Xh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ru=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Su=`uniform sampler2D t2D;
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Au=`#include <common>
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
}`,Ru=`#if DEPTH_PACKING == 3200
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
}`,Pu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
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
}`,Lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ku=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iu=`uniform float scale;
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
}`,Uu=`uniform vec3 diffuse;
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
}`,zu=`#include <common>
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Fu=`#define LAMBERT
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
}`,Bu=`#define LAMBERT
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
}`,Ou=`#define MATCAP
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
}`,Gu=`#define MATCAP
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
}`,Hu=`#define NORMAL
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
}`,Vu=`#define NORMAL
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
}`,Wu=`#define PHONG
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
}`,$u=`#define PHONG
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
}`,Xu=`#define STANDARD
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
}`,ju=`#define STANDARD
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
}`,qu=`#define TOON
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
}`,Yu=`#define TOON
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
}`,Zu=`uniform float size;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,Ju=`#include <common>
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
}`,Qu=`uniform vec3 color;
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
}`,tf=`uniform float rotation;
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
}`,ef=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Sd,alphahash_pars_fragment:Ed,alphamap_fragment:wd,alphamap_pars_fragment:Td,alphatest_fragment:Cd,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Pd,batching_pars_vertex:Dd,batching_vertex:Ld,begin_vertex:kd,beginnormal_vertex:Id,bsdfs:Ud,iridescence_fragment:zd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Gd,color_fragment:Hd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:$d,common:Xd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Kd,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:th,envmap_fragment:eh,envmap_common_pars_fragment:ih,envmap_pars_fragment:nh,envmap_pars_vertex:sh,envmap_physical_pars_fragment:mh,envmap_vertex:ah,fog_vertex:oh,fog_pars_vertex:rh,fog_fragment:lh,fog_pars_fragment:ch,gradientmap_pars_fragment:dh,lightmap_pars_fragment:hh,lights_lambert_fragment:uh,lights_lambert_pars_fragment:fh,lights_pars_begin:ph,lights_toon_fragment:gh,lights_toon_pars_fragment:vh,lights_phong_fragment:_h,lights_phong_pars_fragment:xh,lights_physical_fragment:Mh,lights_physical_pars_fragment:yh,lights_fragment_begin:bh,lights_fragment_maps:Sh,lights_fragment_end:Eh,logdepthbuf_fragment:wh,logdepthbuf_pars_fragment:Th,logdepthbuf_pars_vertex:Ch,logdepthbuf_vertex:Ah,map_fragment:Rh,map_pars_fragment:Ph,map_particle_fragment:Dh,map_particle_pars_fragment:Lh,metalnessmap_fragment:kh,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Uh,morphcolor_vertex:zh,morphnormal_vertex:Nh,morphtarget_pars_vertex:Fh,morphtarget_vertex:Bh,normal_fragment_begin:Oh,normal_fragment_maps:Gh,normal_pars_fragment:Hh,normal_pars_vertex:Vh,normal_vertex:Wh,normalmap_pars_fragment:$h,clearcoat_normal_fragment_begin:Xh,clearcoat_normal_fragment_maps:jh,clearcoat_pars_fragment:qh,iridescence_pars_fragment:Yh,opaque_fragment:Zh,packing:Kh,premultiplied_alpha_fragment:Jh,project_vertex:Qh,dithering_fragment:tu,dithering_pars_fragment:eu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:nu,shadowmap_pars_fragment:su,shadowmap_pars_vertex:au,shadowmap_vertex:ou,shadowmask_pars_fragment:ru,skinbase_vertex:lu,skinning_pars_vertex:cu,skinning_vertex:du,skinnormal_vertex:hu,specularmap_fragment:uu,specularmap_pars_fragment:fu,tonemapping_fragment:pu,tonemapping_pars_fragment:mu,transmission_fragment:gu,transmission_pars_fragment:vu,uv_pars_fragment:_u,uv_pars_vertex:xu,uv_vertex:Mu,worldpos_vertex:yu,background_vert:bu,background_frag:Su,backgroundCube_vert:Eu,backgroundCube_frag:wu,cube_vert:Tu,cube_frag:Cu,depth_vert:Au,depth_frag:Ru,distanceRGBA_vert:Pu,distanceRGBA_frag:Du,equirect_vert:Lu,equirect_frag:ku,linedashed_vert:Iu,linedashed_frag:Uu,meshbasic_vert:zu,meshbasic_frag:Nu,meshlambert_vert:Fu,meshlambert_frag:Bu,meshmatcap_vert:Ou,meshmatcap_frag:Gu,meshnormal_vert:Hu,meshnormal_frag:Vu,meshphong_vert:Wu,meshphong_frag:$u,meshphysical_vert:Xu,meshphysical_frag:ju,meshtoon_vert:qu,meshtoon_frag:Yu,points_vert:Zu,points_frag:Ku,shadow_vert:Ju,shadow_frag:Qu,sprite_vert:tf,sprite_frag:ef},ot={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},ei={basic:{uniforms:Ae([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ae([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ae([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ae([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ae([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ae([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ae([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ae([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ae([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ae([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ae([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ae([ot.common,ot.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ae([ot.lights,ot.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ei.physical={uniforms:Ae([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ws={r:0,b:0,g:0},qi=new oi,nf=new fe;function sf(a,t,e,i,n,s,r){const o=new Wt(0);let l=s===!0?0:1,d,c,h=null,u=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const y=g(M);y===null?p(o,l):y&&y.isColor&&(p(y,1),x=!0);const R=a.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===Js)?(c===void 0&&(c=new U(new Rt(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Pn(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nf.makeRotationFromEuler(qi)),c.material.toneMapped=Yt.getTransfer(y.colorSpace)!==se,(h!==y||u!==y.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(d===void 0&&(d=new U(new We(2,2),new Hi({name:"BackgroundMaterial",uniforms:Pn(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=y,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.toneMapped=Yt.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),d.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==a.toneMapping)&&(d.material.needsUpdate=!0,h=y,u=y.version,f=a.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function p(M,x){M.getRGB(ws,Bl(a)),i.buffers.color.setClear(ws.r,ws.g,ws.b,x,r)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function af(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function o(S,A,k,I,W){let j=!1;const $=h(I,k,A);s!==$&&(s=$,d(s.object)),j=f(S,I,k,W),j&&g(S,I,k,W),W!==null&&t.update(W,a.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(S,A,k,I),W!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return a.createVertexArray()}function d(S){return a.bindVertexArray(S)}function c(S){return a.deleteVertexArray(S)}function h(S,A,k){const I=k.wireframe===!0;let W=i[S.id];W===void 0&&(W={},i[S.id]=W);let j=W[A.id];j===void 0&&(j={},W[A.id]=j);let $=j[I];return $===void 0&&($=u(l()),j[I]=$),$}function u(S){const A=[],k=[],I=[];for(let W=0;W<e;W++)A[W]=0,k[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,A,k,I){const W=s.attributes,j=A.attributes;let $=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){const at=W[G];let ft=j[G];if(ft===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;$++}return s.attributesNum!==$||s.index!==I}function g(S,A,k,I){const W={},j=A.attributes;let $=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){let at=j[G];at===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),W[G]=ft,$++}s.attributes=W,s.attributesNum=$,s.index=I}function v(){const S=s.newAttributes;for(let A=0,k=S.length;A<k;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const k=s.newAttributes,I=s.enabledAttributes,W=s.attributeDivisors;k[S]=1,I[S]===0&&(a.enableVertexAttribArray(S),I[S]=1),W[S]!==A&&(a.vertexAttribDivisor(S,A),W[S]=A)}function M(){const S=s.newAttributes,A=s.enabledAttributes;for(let k=0,I=A.length;k<I;k++)A[k]!==S[k]&&(a.disableVertexAttribArray(k),A[k]=0)}function x(S,A,k,I,W,j,$){$===!0?a.vertexAttribIPointer(S,A,k,W,j):a.vertexAttribPointer(S,A,k,I,W,j)}function y(S,A,k,I){v();const W=I.attributes,j=k.getAttributes(),$=A.defaultAttributeValues;for(const Z in j){const G=j[Z];if(G.location>=0){let tt=W[Z];if(tt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const at=tt.normalized,ft=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;const Kt=kt.buffer,q=kt.type,et=kt.bytesPerElement,pt=q===a.INT||q===a.UNSIGNED_INT||tt.gpuType===Lo;if(tt.isInterleavedBufferAttribute){const rt=tt.data,yt=rt.stride,Ct=tt.offset;if(rt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);a.bindBuffer(a.ARRAY_BUFFER,Kt);for(let Bt=0;Bt<G.locationSize;Bt++)x(G.location+Bt,ft/G.locationSize,q,at,yt*et,(Ct+ft/G.locationSize*Bt)*et,pt)}else{if(tt.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);a.bindBuffer(a.ARRAY_BUFFER,Kt);for(let rt=0;rt<G.locationSize;rt++)x(G.location+rt,ft/G.locationSize,q,at,ft*et,ft/G.locationSize*rt*et,pt)}}else if($!==void 0){const at=$[Z];if(at!==void 0)switch(at.length){case 2:a.vertexAttrib2fv(G.location,at);break;case 3:a.vertexAttrib3fv(G.location,at);break;case 4:a.vertexAttrib4fv(G.location,at);break;default:a.vertexAttrib1fv(G.location,at)}}}}M()}function R(){D();for(const S in i){const A=i[S];for(const k in A){const I=A[k];for(const W in I)c(I[W].object),delete I[W];delete A[k]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const k in A){const I=A[k];for(const W in I)c(I[W].object),delete I[W];delete A[k]}delete i[S.id]}function P(S){for(const A in i){const k=i[A];if(k[S.id]===void 0)continue;const I=k[S.id];for(const W in I)c(I[W].object),delete I[W];delete k[S.id]}}function D(){w(),r=!0,s!==n&&(s=n,d(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function of(a,t,e){let i;function n(d){i=d}function s(d,c){a.drawArrays(i,d,c),e.update(c,i,1)}function r(d,c,h){h!==0&&(a.drawArraysInstanced(i,d,c,h),e.update(c,i,h))}function o(d,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,i,1)}function l(d,c,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d.length;g++)r(d[g],c[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,d,0,c,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=c[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rf(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){return!(P!==Qe&&i.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const D=P===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ei&&i.convert(P)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==_i&&!D)}function l(P){if(P==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const c=l(d);c!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function lf(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new Zi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=a.get(h);if(!n||g===null||g.length===0||s&&!m)s?c(null):d();else{const M=s?0:i,x=M*4;let y=p.clippingState||null;l.value=y,y=c(g,u,x,f);for(let R=0;R!==x;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(h[x]).applyMatrix4(M,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function cf(a){let t=new WeakMap;function e(r,o){return o===Za?r.mapping=Tn:o===Ka&&(r.mapping=Cn),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Za||o===Ka)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const d=new xd(l.height);return d.fromEquirectangularTexture(a,r),t.set(r,d),r.addEventListener("dispose",n),e(d.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Vl extends Ol{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,r=s+d*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mn=4,wr=[.125,.215,.35,.446,.526,.582],Qi=20,Ca=new Vl,Tr=new Wt;let Aa=null,Ra=0,Pa=0,Da=!1;const Ki=(1+Math.sqrt(5))/2,xn=1/Ki,Cr=[new B(-Ki,xn,0),new B(Ki,xn,0),new B(-xn,0,Ki),new B(xn,0,Ki),new B(0,Ki,-xn),new B(0,Ki,xn),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Ar{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ra,Pa),this._renderer.xr.enabled=Da,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tn||t.mapping===Cn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:ts,format:Qe,colorSpace:In,depthBuffer:!1},n=Rr(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rr(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=df(s)),this._blurMaterial=hf(s,t,e)}return n}_compileMaterial(t){const e=new U(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,i,n){const o=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Tr),c.toneMapping=Bi,c.autoClear=!1;const f=new oe({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new U(new Rt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Tr),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(d[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,d[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,d[p]));const x=this._cubeSize;Ts(n,M*x,p>2?x:0,x,x),c.setRenderTarget(n),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Tn||t.mapping===Cn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pr());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new U(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Ca)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cr[(n-s-1)%Cr.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){const l=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new U(this._lodPlanes[n],d),u=d.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),v=s/g,m=isFinite(s)?1+Math.floor(c*v):Qi;m>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const p=[];let M=0;for(let P=0;P<Qi;++P){const D=P/v,w=Math.exp(-D*D/2);p.push(w),P===0?M+=w:P<m&&(M+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const y=this._sizeLods[n],R=3*y*(n>x-Mn?n-x+Mn:0),T=4*(this._cubeSize-y);Ts(e,R,T,3*y,2*y),l.setRenderTarget(e),l.render(h,Ca)}}function df(a){const t=[],e=[],i=[];let n=a;const s=a-Mn+1+wr.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>a-Mn?l=wr[r-a+Mn-1]:r===0&&(l=0),i.push(l);const d=1/(o-2),c=-d,h=1+d,u=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,D=T>2?0:-1,w=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];M.set(w,v*g*T),x.set(u,m*g*T);const S=[T,T,T,T,T,T];y.set(S,p*g*T)}const R=new Pe;R.setAttribute("position",new ni(M,v)),R.setAttribute("uv",new ni(x,m)),R.setAttribute("faceIndex",new ni(y,p)),t.push(R),n>Mn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rr(a,t,e){const i=new sn(a,t,e);return i.texture.mapping=Js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ts(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function hf(a,t,e){const i=new Float32Array(Qi),n=new B(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Pr(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Dr(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function uf(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,d=l===Za||l===Ka,c=l===Tn||l===Cn;if(d||c){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ar(a)),h=d?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return d&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new Ar(a)),h=d?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function n(o){let l=0;const d=6;for(let c=0;c<d;c++)o[c]!==void 0&&l++;return l===d}function s(o){const l=o.target;l.removeEventListener("dispose",s);const d=t.get(l);d!==void 0&&(t.delete(l),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function ff(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&qn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function pf(a,t,e,i){const n={},s=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],a.ARRAY_BUFFER)}}function d(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const R=M[x+0],T=M[x+1],P=M[x+2];u.push(R,T,T,P,P,R)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const R=x+0,T=x+1,P=x+2;u.push(R,T,T,P,P,R)}}else return;const m=new(Dl(u)?Fl:Nl)(u,1);m.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function c(h){const u=s.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function mf(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*r),e.update(f,i,1)}function d(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*r,g),e.update(f,i,g))}function c(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function h(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)d(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function gf(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function vf(a,t,e){const i=new WeakMap,n=new me;function s(r,o,l){const d=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let S=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let R=o.attributes.position.count*y,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const P=new Float32Array(R*T*4*h),D=new kl(P,R,T,h);D.type=_i,D.needsUpdate=!0;const w=y*4;for(let A=0;A<h;A++){const k=p[A],I=M[A],W=x[A],j=R*T*4*A;for(let $=0;$<k.count;$++){const Z=$*w;g===!0&&(n.fromBufferAttribute(k,$),P[j+Z+0]=n.x,P[j+Z+1]=n.y,P[j+Z+2]=n.z,P[j+Z+3]=0),v===!0&&(n.fromBufferAttribute(I,$),P[j+Z+4]=n.x,P[j+Z+5]=n.y,P[j+Z+6]=n.z,P[j+Z+7]=0),m===!0&&(n.fromBufferAttribute(W,$),P[j+Z+8]=n.x,P[j+Z+9]=n.y,P[j+Z+10]=n.z,P[j+Z+11]=W.itemSize===4?n.w:1)}}u={count:h,texture:D,size:new Xt(R,T)},i.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",d)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function _f(a,t,e,i){let n=new WeakMap;function s(l){const d=i.render.frame,c=l.geometry,h=t.get(l,c);if(n.get(h)!==d&&(t.update(h),n.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==d&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==d&&(u.update(),n.set(u,d))}return h}function r(){n=new WeakMap}function o(l){const d=l.target;d.removeEventListener("dispose",o),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:r}}class Wl extends Re{constructor(t,e,i,n,s,r,o,l,d,c=bn){if(c!==bn&&c!==Rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===bn&&(i=nn),i===void 0&&c===Rn&&(i=An),super(null,n,s,r,o,l,c,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $l=new Re,Lr=new Wl(1,1),Xl=new kl,jl=new nd,ql=new Gl,kr=[],Ir=[],Ur=new Float32Array(16),zr=new Float32Array(9),Nr=new Float32Array(4);function Nn(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=kr[n];if(s===void 0&&(s=new Float32Array(n),kr[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function _e(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function xe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function ea(a,t){let e=Ir[t];e===void 0&&(e=new Int32Array(t),Ir[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function xf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Mf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2fv(this.addr,t),xe(e,t)}}function yf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;a.uniform3fv(this.addr,t),xe(e,t)}}function bf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4fv(this.addr,t),xe(e,t)}}function Sf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;Nr.set(i),a.uniformMatrix2fv(this.addr,!1,Nr),xe(e,i)}}function Ef(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;zr.set(i),a.uniformMatrix3fv(this.addr,!1,zr),xe(e,i)}}function wf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;Ur.set(i),a.uniformMatrix4fv(this.addr,!1,Ur),xe(e,i)}}function Tf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Cf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2iv(this.addr,t),xe(e,t)}}function Af(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;a.uniform3iv(this.addr,t),xe(e,t)}}function Rf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4iv(this.addr,t),xe(e,t)}}function Pf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Df(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2uiv(this.addr,t),xe(e,t)}}function Lf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;a.uniform3uiv(this.addr,t),xe(e,t)}}function kf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4uiv(this.addr,t),xe(e,t)}}function If(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Lr.compareFunction=Pl,s=Lr):s=$l,e.setTexture2D(t||s,n)}function Uf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jl,n)}function zf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||ql,n)}function Nf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Xl,n)}function Ff(a){switch(a){case 5126:return xf;case 35664:return Mf;case 35665:return yf;case 35666:return bf;case 35674:return Sf;case 35675:return Ef;case 35676:return wf;case 5124:case 35670:return Tf;case 35667:case 35671:return Cf;case 35668:case 35672:return Af;case 35669:case 35673:return Rf;case 5125:return Pf;case 36294:return Df;case 36295:return Lf;case 36296:return kf;case 35678:case 36198:case 36298:case 36306:case 35682:return If;case 35679:case 36299:case 36307:return Uf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return Nf}}function Bf(a,t){a.uniform1fv(this.addr,t)}function Of(a,t){const e=Nn(t,this.size,2);a.uniform2fv(this.addr,e)}function Gf(a,t){const e=Nn(t,this.size,3);a.uniform3fv(this.addr,e)}function Hf(a,t){const e=Nn(t,this.size,4);a.uniform4fv(this.addr,e)}function Vf(a,t){const e=Nn(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Wf(a,t){const e=Nn(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function $f(a,t){const e=Nn(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Xf(a,t){a.uniform1iv(this.addr,t)}function jf(a,t){a.uniform2iv(this.addr,t)}function qf(a,t){a.uniform3iv(this.addr,t)}function Yf(a,t){a.uniform4iv(this.addr,t)}function Zf(a,t){a.uniform1uiv(this.addr,t)}function Kf(a,t){a.uniform2uiv(this.addr,t)}function Jf(a,t){a.uniform3uiv(this.addr,t)}function Qf(a,t){a.uniform4uiv(this.addr,t)}function tp(a,t,e){const i=this.cache,n=t.length,s=ea(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||$l,s[r])}function ep(a,t,e){const i=this.cache,n=t.length,s=ea(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||jl,s[r])}function ip(a,t,e){const i=this.cache,n=t.length,s=ea(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||ql,s[r])}function np(a,t,e){const i=this.cache,n=t.length,s=ea(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Xl,s[r])}function sp(a){switch(a){case 5126:return Bf;case 35664:return Of;case 35665:return Gf;case 35666:return Hf;case 35674:return Vf;case 35675:return Wf;case 35676:return $f;case 5124:case 35670:return Xf;case 35667:case 35671:return jf;case 35668:case 35672:return qf;case 35669:case 35673:return Yf;case 5125:return Zf;case 36294:return Kf;case 36295:return Jf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return np}}class ap{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ff(e.type)}}class op{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sp(e.type)}}class rp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function Fr(a,t){a.seq.push(t),a.map[t.id]=t}function lp(a,t,e){const i=a.name,n=i.length;for(La.lastIndex=0;;){const s=La.exec(i),r=La.lastIndex;let o=s[1];const l=s[2]==="]",d=s[3];if(l&&(o=o|0),d===void 0||d==="["&&r+2===n){Fr(e,d===void 0?new ap(o,a,t):new op(o,a,t));break}else{let h=e.map[o];h===void 0&&(h=new rp(o),Fr(e,h)),e=h}}}class Gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);lp(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Br(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const cp=37297;let dp=0;function hp(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Or=new Ft;function up(a){Yt._getMatrix(Or,Yt.workingColorSpace,a);const t=`mat3( ${Or.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(a)){case Qs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Gr(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+hp(a.getShaderSource(t),r)}else return n}function fp(a,t){const e=up(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pp(a,t){let e;switch(t){case Dc:e="Linear";break;case Lc:e="Reinhard";break;case kc:e="Cineon";break;case vl:e="ACESFilmic";break;case Uc:e="AgX";break;case zc:e="Neutral";break;case Ic:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cs=new B;function mp(){Yt.getLuminanceCoefficients(Cs);const a=Cs.x.toFixed(4),t=Cs.y.toFixed(4),e=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function vp(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _p(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Yn(a){return a!==""}function Hr(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vr(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(a){return a.replace(xp,yp)}const Mp=new Map;function yp(a,t){let e=Gt[t];if(e===void 0){const i=Mp.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Co(e)}const bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wr(a){return a.replace(bp,Sp)}function Sp(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function $r(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function Ep(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function wp(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Tn:case Cn:t="ENVMAP_TYPE_CUBE";break;case Js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tp(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Cn:t="ENVMAP_MODE_REFRACTION";break}return t}function Cp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case gl:t="ENVMAP_BLENDING_MULTIPLY";break;case Rc:t="ENVMAP_BLENDING_MIX";break;case Pc:t="ENVMAP_BLENDING_ADD";break}return t}function Ap(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rp(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Ep(e),d=wp(e),c=Tp(e),h=Cp(e),u=Ap(e),f=gp(e),g=vp(s),v=n.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),p.length>0&&(p+=`
`)):(m=[$r(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),p=[$r(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,fp("linearToOutputTexel",e.outputColorSpace),mp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yn).join(`
`)),r=Co(r),r=Hr(r,e),r=Vr(r,e),o=Co(o),o=Hr(o,e),o=Vr(o,e),r=Wr(r),o=Wr(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+r,y=M+p+o,R=Br(n,n.VERTEX_SHADER,x),T=Br(n,n.FRAGMENT_SHADER,y);n.attachShader(v,R),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function P(A){if(a.debug.checkShaderErrors){const k=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(R).trim(),W=n.getShaderInfoLog(T).trim();let j=!0,$=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(j=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,R,T);else{const Z=Gr(n,R,"vertex"),G=Gr(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+Z+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(I===""||W==="")&&($=!1);$&&(A.diagnostics={runnable:j,programLog:k,vertexShader:{log:I,prefix:m},fragmentShader:{log:W,prefix:p}})}n.deleteShader(R),n.deleteShader(T),D=new Gs(n,v),w=_p(n,v)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,cp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let Pp=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Lp(t),e.set(t,i)),i}}class Lp{constructor(t){this.id=Pp++,this.code=t,this.usedTimes=0}}function kp(a,t,e,i,n,s,r){const o=new Ul,l=new Dp,d=new Set,c=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return d.add(w),w===0?"uv":`uv${w}`}function m(w,S,A,k,I){const W=k.fog,j=I.geometry,$=w.isMeshStandardMaterial?k.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),G=Z&&Z.mapping===Js?Z.image.height:null,tt=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const at=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=at!==void 0?at.length:0;let kt=0;j.morphAttributes.position!==void 0&&(kt=1),j.morphAttributes.normal!==void 0&&(kt=2),j.morphAttributes.color!==void 0&&(kt=3);let Kt,q,et,pt;if(tt){const ie=ei[tt];Kt=ie.vertexShader,q=ie.fragmentShader}else Kt=w.vertexShader,q=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);const rt=a.getRenderTarget(),yt=a.state.buffers.depth.getReversed(),Ct=I.isInstancedMesh===!0,Bt=I.isBatchedMesh===!0,Pt=!!w.map,wt=!!w.matcap,$t=!!Z,z=!!w.aoMap,Se=!!w.lightMap,Ht=!!w.bumpMap,Vt=!!w.normalMap,bt=!!w.displacementMap,ne=!!w.emissiveMap,At=!!w.metalnessMap,C=!!w.roughnessMap,b=w.anisotropy>0,O=w.clearcoat>0,K=w.dispersion>0,Q=w.iridescence>0,Y=w.sheen>0,St=w.transmission>0,ct=b&&!!w.anisotropyMap,mt=O&&!!w.clearcoatMap,qt=O&&!!w.clearcoatNormalMap,nt=O&&!!w.clearcoatRoughnessMap,gt=Q&&!!w.iridescenceMap,Lt=Q&&!!w.iridescenceThicknessMap,It=Y&&!!w.sheenColorMap,vt=Y&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Ot=!!w.specularColorMap,re=!!w.specularIntensityMap,L=St&&!!w.transmissionMap,lt=St&&!!w.thicknessMap,X=!!w.gradientMap,J=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,zt=!!w.extensions;let pe=Bi;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=a.toneMapping);const we={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:Kt,fragmentShader:q,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&I._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&I.instanceColor!==null,instancingMorph:Ct&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?a.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:In,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:wt,envMap:$t,envMapMode:$t&&Z.mapping,envMapCubeUVHeight:G,aoMap:z,lightMap:Se,bumpMap:Ht,normalMap:Vt,displacementMap:u&&bt,emissiveMap:ne,normalMapObjectSpace:Vt&&w.normalMapType===Oc,normalMapTangentSpace:Vt&&w.normalMapType===Rl,metalnessMap:At,roughnessMap:C,anisotropy:b,anisotropyMap:ct,clearcoat:O,clearcoatMap:mt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:K,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:vt,specularMap:jt,specularColorMap:Ot,specularIntensityMap:re,transmission:St,transmissionMap:L,thicknessMap:lt,gradientMap:X,opaque:w.transparent===!1&&w.blending===yn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:Pt&&v(w.map.channel),aoMapUv:z&&v(w.aoMap.channel),lightMapUv:Se&&v(w.lightMap.channel),bumpMapUv:Ht&&v(w.bumpMap.channel),normalMapUv:Vt&&v(w.normalMap.channel),displacementMapUv:bt&&v(w.displacementMap.channel),emissiveMapUv:ne&&v(w.emissiveMap.channel),metalnessMapUv:At&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Ot&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:lt&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Vt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!j.attributes.uv&&(Pt||J),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:kt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&A.length>0,shadowMapType:a.shadowMap.type,toneMapping:pe,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&Yt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===te,flipSided:w.side===Ie,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=d.has(1),we.vertexUv2s=d.has(2),we.vertexUv3s=d.has(3),d.clear(),we}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const A in w.defines)S.push(A),S.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(M(S,w),x(S,w),S.push(a.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const S=g[w.type];let A;if(S){const k=ei[S];A=md.clone(k.uniforms)}else A=w.uniforms;return A}function R(w,S){let A;for(let k=0,I=c.length;k<I;k++){const W=c[k];if(W.cacheKey===S){A=W,++A.usedTimes;break}}return A===void 0&&(A=new Rp(a,S,w,s),c.push(A)),A}function T(w){if(--w.usedTimes===0){const S=c.indexOf(w);c[S]=c[c.length-1],c.pop(),w.destroy()}}function P(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:D}}function Ip(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Up(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Xr(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function jr(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(h,u,f,g,v,m){let p=a[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},a[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(h,u,f,g,v,m){const p=r(h,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function d(h,u){e.length>1&&e.sort(h||Up),i.length>1&&i.sort(u||Xr),n.length>1&&n.sort(u||Xr)}function c(){for(let h=t,u=a.length;h<u;h++){const f=a[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:c,sort:d}}function zp(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new jr,a.set(i,[r])):n>=s.length?(r=new jr,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function Np(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return a[t.id]=e,e}}}function Fp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Bp=0;function Op(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Gp(a){const t=new Np,e=Fp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);const n=new B,s=new fe,r=new fe;function o(d){let c=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,y=0,R=0,T=0,P=0;d.sort(Op);for(let w=0,S=d.length;w<S;w++){const A=d[w],k=A.color,I=A.intensity,W=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=k.r*I,h+=k.g*I,u+=k.b*I;else if(A.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(A.sh.coefficients[$],I);P++}else if(A.isDirectionalLight){const $=t.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Z=A.shadow,G=e.get(A);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=$,f++}else if(A.isSpotLight){const $=t.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(k).multiplyScalar(I),$.distance=W,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,i.spot[v]=$;const Z=A.shadow;if(A.map&&(i.spotLightMap[R]=A.map,R++,Z.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[v]=Z.matrix,A.castShadow){const G=e.get(A);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=j,y++}v++}else if(A.isRectAreaLight){const $=t.get(A);$.color.copy(k).multiplyScalar(I),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=$,m++}else if(A.isPointLight){const $=t.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){const Z=A.shadow,G=e.get(A);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=A.shadow.matrix,x++}i.point[g]=$,g++}else if(A.isHemisphereLight){const $=t.get(A);$.skyColor.copy(A.color).multiplyScalar(I),$.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=$,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==x||D.numSpotShadows!==y||D.numSpotMaps!==R||D.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=x,D.numSpotShadows=y,D.numSpotMaps=R,D.numLightProbes=P,i.version=Bp++)}function l(d,c){let h=0,u=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,M=d.length;p<M;p++){const x=d[p];if(x.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(x.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function qr(a){const t=new Gp(a),e=[],i=[];function n(c){d.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:d,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Hp(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new qr(a),t.set(n,[o])):s>=r.length?(o=new qr(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Vp extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function jp(a,t,e){let i=new Fo;const n=new Xt,s=new Xt,r=new me,o=new Vp({depthPacking:Bc}),l=new Wp,d={},c=e.maxTextureSize,h={[Gi]:Ie,[Ie]:Gi,[te]:te},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:$p,fragmentShader:Xp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let p=this.type;this.render=function(T,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=a.getRenderTarget(),S=a.getActiveCubeFace(),A=a.getActiveMipmapLevel(),k=a.state;k.setBlending(Fi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const I=p!==pi&&this.type===pi,W=p===pi&&this.type!==pi;for(let j=0,$=T.length;j<$;j++){const Z=T[j],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const tt=G.getFrameExtents();if(n.multiply(tt),s.copy(G.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/tt.x),n.x=s.x*tt.x,G.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/tt.y),n.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||I===!0||W===!0){const ft=this.type!==pi?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new sn(n.x,n.y,ft),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}a.setRenderTarget(G.map),a.clear();const at=G.getViewportCount();for(let ft=0;ft<at;ft++){const kt=G.getViewport(ft);r.set(s.x*kt.x,s.y*kt.y,s.x*kt.z,s.y*kt.w),k.viewport(r),G.updateMatrices(Z,ft),i=G.getFrustum(),y(P,D,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&M(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(w,S,A)};function M(T,P){const D=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sn(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(P,null,D,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(P,null,D,f,v,null)}function x(T,P,D,w){let S=null;const A=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=D.isPointLight===!0?l:o,a.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=S.uuid,I=P.uuid;let W=d[k];W===void 0&&(W={},d[k]=W);let j=W[I];j===void 0&&(j=S.clone(),W[I]=j,P.addEventListener("dispose",R)),S=j}if(S.visible=P.visible,S.wireframe=P.wireframe,w===pi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:h[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=a.properties.get(S);k.light=D}return S}function y(T,P,D,w,S){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===pi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const I=t.update(T),W=T.material;if(Array.isArray(W)){const j=I.groups;for(let $=0,Z=j.length;$<Z;$++){const G=j[$],tt=W[G.materialIndex];if(tt&&tt.visible){const at=x(T,tt,w,S);T.onBeforeShadow(a,T,P,D,I,at,G),a.renderBufferDirect(D,null,I,at,T,G),T.onAfterShadow(a,T,P,D,I,at,G)}}}else if(W.visible){const j=x(T,W,w,S);T.onBeforeShadow(a,T,P,D,I,j,null),a.renderBufferDirect(D,null,I,j,T,null),T.onAfterShadow(a,T,P,D,I,j,null)}}const k=T.children;for(let I=0,W=k.length;I<W;I++)y(k[I],P,D,w,S)}function R(T){T.target.removeEventListener("dispose",R);for(const D in d){const w=d[D],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const qp={[Va]:Wa,[$a]:qa,[Xa]:Ya,[wn]:ja,[Wa]:Va,[qa]:$a,[Ya]:Xa,[ja]:wn};function Yp(a,t){function e(){let L=!1;const lt=new me;let X=null;const J=new me(0,0,0,0);return{setMask:function(ut){X!==ut&&!L&&(a.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){L=ut},setClear:function(ut,dt,zt,pe,we){we===!0&&(ut*=pe,dt*=pe,zt*=pe),lt.set(ut,dt,zt,pe),J.equals(lt)===!1&&(a.clearColor(ut,dt,zt,pe),J.copy(lt))},reset:function(){L=!1,X=null,J.set(-1,0,0,0)}}}function i(){let L=!1,lt=!1,X=null,J=null,ut=null;return{setReversed:function(dt){if(lt!==dt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const pe=ut;ut=null,this.setClear(pe)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?rt(a.DEPTH_TEST):yt(a.DEPTH_TEST)},setMask:function(dt){X!==dt&&!L&&(a.depthMask(dt),X=dt)},setFunc:function(dt){if(lt&&(dt=qp[dt]),J!==dt){switch(dt){case Va:a.depthFunc(a.NEVER);break;case Wa:a.depthFunc(a.ALWAYS);break;case $a:a.depthFunc(a.LESS);break;case wn:a.depthFunc(a.LEQUAL);break;case Xa:a.depthFunc(a.EQUAL);break;case ja:a.depthFunc(a.GEQUAL);break;case qa:a.depthFunc(a.GREATER);break;case Ya:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=dt}},setLocked:function(dt){L=dt},setClear:function(dt){ut!==dt&&(lt&&(dt=1-dt),a.clearDepth(dt),ut=dt)},reset:function(){L=!1,X=null,J=null,ut=null,lt=!1}}}function n(){let L=!1,lt=null,X=null,J=null,ut=null,dt=null,zt=null,pe=null,we=null;return{setTest:function(ie){L||(ie?rt(a.STENCIL_TEST):yt(a.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!L&&(a.stencilMask(ie),lt=ie)},setFunc:function(ie,Xe,ri){(X!==ie||J!==Xe||ut!==ri)&&(a.stencilFunc(ie,Xe,ri),X=ie,J=Xe,ut=ri)},setOp:function(ie,Xe,ri){(dt!==ie||zt!==Xe||pe!==ri)&&(a.stencilOp(ie,Xe,ri),dt=ie,zt=Xe,pe=ri)},setLocked:function(ie){L=ie},setClear:function(ie){we!==ie&&(a.clearStencil(ie),we=ie)},reset:function(){L=!1,lt=null,X=null,J=null,ut=null,dt=null,zt=null,pe=null,we=null}}}const s=new e,r=new i,o=new n,l=new WeakMap,d=new WeakMap;let c={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,R=null,T=null,P=new Wt(0,0,0),D=0,w=!1,S=null,A=null,k=null,I=null,W=null;const j=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Z=0;const G=a.getParameter(a.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Z>=2);let tt=null,at={};const ft=a.getParameter(a.SCISSOR_BOX),kt=a.getParameter(a.VIEWPORT),Kt=new me().fromArray(ft),q=new me().fromArray(kt);function et(L,lt,X,J){const ut=new Uint8Array(4),dt=a.createTexture();a.bindTexture(L,dt),a.texParameteri(L,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(L,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let zt=0;zt<X;zt++)L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY?a.texImage3D(lt,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D(lt+zt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return dt}const pt={};pt[a.TEXTURE_2D]=et(a.TEXTURE_2D,a.TEXTURE_2D,1),pt[a.TEXTURE_CUBE_MAP]=et(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[a.TEXTURE_2D_ARRAY]=et(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),pt[a.TEXTURE_3D]=et(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(a.DEPTH_TEST),r.setFunc(wn),Ht(!1),Vt(Jo),rt(a.CULL_FACE),z(Fi);function rt(L){c[L]!==!0&&(a.enable(L),c[L]=!0)}function yt(L){c[L]!==!1&&(a.disable(L),c[L]=!1)}function Ct(L,lt){return h[L]!==lt?(a.bindFramebuffer(L,lt),h[L]=lt,L===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=lt),L===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=lt),!0):!1}function Bt(L,lt){let X=f,J=!1;if(L){X=u.get(lt),X===void 0&&(X=[],u.set(lt,X));const ut=L.textures;if(X.length!==ut.length||X[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,zt=ut.length;dt<zt;dt++)X[dt]=a.COLOR_ATTACHMENT0+dt;X.length=ut.length,J=!0}}else X[0]!==a.BACK&&(X[0]=a.BACK,J=!0);J&&a.drawBuffers(X)}function Pt(L){return g!==L?(a.useProgram(L),g=L,!0):!1}const wt={[Ji]:a.FUNC_ADD,[uc]:a.FUNC_SUBTRACT,[fc]:a.FUNC_REVERSE_SUBTRACT};wt[pc]=a.MIN,wt[mc]=a.MAX;const $t={[gc]:a.ZERO,[vc]:a.ONE,[_c]:a.SRC_COLOR,[Ga]:a.SRC_ALPHA,[Ec]:a.SRC_ALPHA_SATURATE,[bc]:a.DST_COLOR,[Mc]:a.DST_ALPHA,[xc]:a.ONE_MINUS_SRC_COLOR,[Ha]:a.ONE_MINUS_SRC_ALPHA,[Sc]:a.ONE_MINUS_DST_COLOR,[yc]:a.ONE_MINUS_DST_ALPHA,[wc]:a.CONSTANT_COLOR,[Tc]:a.ONE_MINUS_CONSTANT_COLOR,[Cc]:a.CONSTANT_ALPHA,[Ac]:a.ONE_MINUS_CONSTANT_ALPHA};function z(L,lt,X,J,ut,dt,zt,pe,we,ie){if(L===Fi){v===!0&&(yt(a.BLEND),v=!1);return}if(v===!1&&(rt(a.BLEND),v=!0),L!==hc){if(L!==m||ie!==w){if((p!==Ji||y!==Ji)&&(a.blendEquation(a.FUNC_ADD),p=Ji,y=Ji),ie)switch(L){case yn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFunc(a.ONE,a.ONE);break;case tr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case er:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case yn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case tr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case er:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,x=null,R=null,T=null,P.set(0,0,0),D=0,m=L,w=ie}return}ut=ut||lt,dt=dt||X,zt=zt||J,(lt!==p||ut!==y)&&(a.blendEquationSeparate(wt[lt],wt[ut]),p=lt,y=ut),(X!==M||J!==x||dt!==R||zt!==T)&&(a.blendFuncSeparate($t[X],$t[J],$t[dt],$t[zt]),M=X,x=J,R=dt,T=zt),(pe.equals(P)===!1||we!==D)&&(a.blendColor(pe.r,pe.g,pe.b,we),P.copy(pe),D=we),m=L,w=!1}function Se(L,lt){L.side===te?yt(a.CULL_FACE):rt(a.CULL_FACE);let X=L.side===Ie;lt&&(X=!X),Ht(X),L.blending===yn&&L.transparent===!1?z(Fi):z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ne(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(a.SAMPLE_ALPHA_TO_COVERAGE):yt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){S!==L&&(L?a.frontFace(a.CW):a.frontFace(a.CCW),S=L)}function Vt(L){L!==cc?(rt(a.CULL_FACE),L!==A&&(L===Jo?a.cullFace(a.BACK):L===dc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):yt(a.CULL_FACE),A=L}function bt(L){L!==k&&($&&a.lineWidth(L),k=L)}function ne(L,lt,X){L?(rt(a.POLYGON_OFFSET_FILL),(I!==lt||W!==X)&&(a.polygonOffset(lt,X),I=lt,W=X)):yt(a.POLYGON_OFFSET_FILL)}function At(L){L?rt(a.SCISSOR_TEST):yt(a.SCISSOR_TEST)}function C(L){L===void 0&&(L=a.TEXTURE0+j-1),tt!==L&&(a.activeTexture(L),tt=L)}function b(L,lt,X){X===void 0&&(tt===null?X=a.TEXTURE0+j-1:X=tt);let J=at[X];J===void 0&&(J={type:void 0,texture:void 0},at[X]=J),(J.type!==L||J.texture!==lt)&&(tt!==X&&(a.activeTexture(X),tt=X),a.bindTexture(L,lt||pt[L]),J.type=L,J.texture=lt)}function O(){const L=at[tt];L!==void 0&&L.type!==void 0&&(a.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{a.texSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{a.texSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{a.texStorage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{a.texStorage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{a.texImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{a.texImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(L){Kt.equals(L)===!1&&(a.scissor(L.x,L.y,L.z,L.w),Kt.copy(L))}function vt(L){q.equals(L)===!1&&(a.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function jt(L,lt){let X=d.get(lt);X===void 0&&(X=new WeakMap,d.set(lt,X));let J=X.get(L);J===void 0&&(J=a.getUniformBlockIndex(lt,L.name),X.set(L,J))}function Ot(L,lt){const J=d.get(lt).get(L);l.get(lt)!==J&&(a.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function re(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),c={},tt=null,at={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,R=null,T=null,P=new Wt(0,0,0),D=0,w=!1,S=null,A=null,k=null,I=null,W=null,Kt.set(0,0,a.canvas.width,a.canvas.height),q.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:yt,bindFramebuffer:Ct,drawBuffers:Bt,useProgram:Pt,setBlending:z,setMaterial:Se,setFlipSided:Ht,setCullFace:Vt,setLineWidth:bt,setPolygonOffset:ne,setScissorTest:At,activeTexture:C,bindTexture:b,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:gt,texImage3D:Lt,updateUBOMapping:jt,uniformBlockBinding:Ot,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:It,viewport:vt,reset:re}}function Yr(a,t,e,i){const n=Zp(i);switch(e){case bl:return a*t;case El:return a*t;case wl:return a*t*2;case Tl:return a*t/n.components*n.byteLength;case Uo:return a*t/n.components*n.byteLength;case Cl:return a*t*2/n.components*n.byteLength;case zo:return a*t*2/n.components*n.byteLength;case Sl:return a*t*3/n.components*n.byteLength;case Qe:return a*t*4/n.components*n.byteLength;case No:return a*t*4/n.components*n.byteLength;case zs:case Ns:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Bs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case to:case io:return Math.max(a,16)*Math.max(t,8)/4;case Qa:case eo:return Math.max(a,8)*Math.max(t,8)/2;case no:case so:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case co:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case ho:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case fo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case po:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case mo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case go:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case xo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Os:case yo:case bo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Al:case So:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Eo:case wo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(a){switch(a){case Ei:case xl:return{byteLength:1,components:1};case Jn:case Ml:case ts:return{byteLength:2,components:1};case ko:case Io:return{byteLength:2,components:4};case nn:case Lo:case _i:return{byteLength:4,components:1};case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function Kp(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Xt,c=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):Ws("canvas")}function v(C,b,O){let K=1;const Q=At(C);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(K*Q.width),St=Math.floor(K*Q.height);h===void 0&&(h=g(Y,St));const ct=b?g(Y,St):h;return ct.width=Y,ct.height=St,ct.getContext("2d").drawImage(C,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+St+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){a.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(C,b,O,K,Q=!1){if(C!==null){if(a[C]!==void 0)return a[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===a.RED&&(O===a.FLOAT&&(Y=a.R32F),O===a.HALF_FLOAT&&(Y=a.R16F),O===a.UNSIGNED_BYTE&&(Y=a.R8)),b===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.R8UI),O===a.UNSIGNED_SHORT&&(Y=a.R16UI),O===a.UNSIGNED_INT&&(Y=a.R32UI),O===a.BYTE&&(Y=a.R8I),O===a.SHORT&&(Y=a.R16I),O===a.INT&&(Y=a.R32I)),b===a.RG&&(O===a.FLOAT&&(Y=a.RG32F),O===a.HALF_FLOAT&&(Y=a.RG16F),O===a.UNSIGNED_BYTE&&(Y=a.RG8)),b===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RG8UI),O===a.UNSIGNED_SHORT&&(Y=a.RG16UI),O===a.UNSIGNED_INT&&(Y=a.RG32UI),O===a.BYTE&&(Y=a.RG8I),O===a.SHORT&&(Y=a.RG16I),O===a.INT&&(Y=a.RG32I)),b===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),O===a.UNSIGNED_INT&&(Y=a.RGB32UI),O===a.BYTE&&(Y=a.RGB8I),O===a.SHORT&&(Y=a.RGB16I),O===a.INT&&(Y=a.RGB32I)),b===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),O===a.UNSIGNED_INT&&(Y=a.RGBA32UI),O===a.BYTE&&(Y=a.RGBA8I),O===a.SHORT&&(Y=a.RGBA16I),O===a.INT&&(Y=a.RGBA32I)),b===a.RGB&&O===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),b===a.RGBA){const St=Q?Qs:Yt.getTransfer(K);O===a.FLOAT&&(Y=a.RGBA32F),O===a.HALF_FLOAT&&(Y=a.RGBA16F),O===a.UNSIGNED_BYTE&&(Y=St===se?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(C,b){let O;return C?b===null||b===nn||b===An?O=a.DEPTH24_STENCIL8:b===_i?O=a.DEPTH32F_STENCIL8:b===Jn&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===nn||b===An?O=a.DEPTH_COMPONENT24:b===_i?O=a.DEPTH_COMPONENT32F:b===Jn&&(O=a.DEPTH_COMPONENT16),O}function R(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==Je?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&c.delete(b)}function P(C){const b=C.target;b.removeEventListener("dispose",P),S(b)}function D(C){const b=i.get(C);if(b.__webglInit===void 0)return;const O=C.source,K=u.get(O);if(K){const Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(C),Object.keys(K).length===0&&u.delete(O)}i.remove(C)}function w(C){const b=i.get(C);a.deleteTexture(b.__webglTexture);const O=C.source,K=u.get(O);delete K[b.__cacheKey],r.memory.textures--}function S(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)a.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else a.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)a.deleteFramebuffer(b.__webglFramebuffer[K]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=C.textures;for(let K=0,Q=O.length;K<Q;K++){const Y=i.get(O[K]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),r.memory.textures--),i.remove(O[K])}i.remove(C)}let A=0;function k(){A=0}function I(){const C=A;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),A+=1,C}function W(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){const O=i.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,b);return}}e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+b)}function $(C,b){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,b);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+b)}function Z(C,b){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,b);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+b)}function G(C,b){const O=i.get(C);if(C.version>0&&O.__version!==C.version){et(O,C,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+b)}const tt={[Kn]:a.REPEAT,[vi]:a.CLAMP_TO_EDGE,[Ja]:a.MIRRORED_REPEAT},at={[$e]:a.NEAREST,[Nc]:a.NEAREST_MIPMAP_NEAREST,[rs]:a.NEAREST_MIPMAP_LINEAR,[Je]:a.LINEAR,[sa]:a.LINEAR_MIPMAP_NEAREST,[zi]:a.LINEAR_MIPMAP_LINEAR},ft={[Gc]:a.NEVER,[jc]:a.ALWAYS,[Hc]:a.LESS,[Pl]:a.LEQUAL,[Vc]:a.EQUAL,[Xc]:a.GEQUAL,[Wc]:a.GREATER,[$c]:a.NOTEQUAL};function kt(C,b){if(b.type===_i&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Je||b.magFilter===sa||b.magFilter===rs||b.magFilter===zi||b.minFilter===Je||b.minFilter===sa||b.minFilter===rs||b.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(C,a.TEXTURE_WRAP_S,tt[b.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,tt[b.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,tt[b.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,at[b.magFilter]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==rs&&b.minFilter!==zi||b.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(C,b){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Y=W(b);if(Y!==C.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Q[Y].usedTimes++;const St=Q[C.__cacheKey];St!==void 0&&(Q[C.__cacheKey].usedTimes--,St.usedTimes===0&&w(b)),C.__cacheKey=Y,C.__webglTexture=Q[Y].texture}return O}function q(C,b,O){let K=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=a.TEXTURE_3D);const Q=Kt(C,b),Y=b.source;e.bindTexture(K,C.__webglTexture,a.TEXTURE0+O);const St=i.get(Y);if(Y.version!==St.__version||Q===!0){e.activeTexture(a.TEXTURE0+O);const ct=Yt.getPrimaries(Yt.workingColorSpace),mt=b.colorSpace===mi?null:Yt.getPrimaries(b.colorSpace),qt=b.colorSpace===mi||ct===mt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(b.image,!1,n.maxTextureSize);nt=ne(b,nt);const gt=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type);let It=x(b.internalFormat,gt,Lt,b.colorSpace,b.isVideoTexture);kt(K,b);let vt;const jt=b.mipmaps,Ot=b.isVideoTexture!==!0,re=St.__version===void 0||Q===!0,L=Y.dataReady,lt=R(b,nt);if(b.isDepthTexture)It=y(b.format===Rn,b.type),re&&(Ot?e.texStorage2D(a.TEXTURE_2D,1,It,nt.width,nt.height):e.texImage2D(a.TEXTURE_2D,0,It,nt.width,nt.height,0,gt,Lt,null));else if(b.isDataTexture)if(jt.length>0){Ot&&re&&e.texStorage2D(a.TEXTURE_2D,lt,It,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)vt=jt[X],Ot?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(a.TEXTURE_2D,X,It,vt.width,vt.height,0,gt,Lt,vt.data);b.generateMipmaps=!1}else Ot?(re&&e.texStorage2D(a.TEXTURE_2D,lt,It,nt.width,nt.height),L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,Lt,nt.data)):e.texImage2D(a.TEXTURE_2D,0,It,nt.width,nt.height,0,gt,Lt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,It,jt[0].width,jt[0].height,nt.depth);for(let X=0,J=jt.length;X<J;X++)if(vt=jt[X],b.format!==Qe)if(gt!==null)if(Ot){if(L)if(b.layerUpdates.size>0){const ut=Yr(vt.width,vt.height,b.format,b.type);for(const dt of b.layerUpdates){const zt=vt.data.subarray(dt*ut/vt.data.BYTES_PER_ELEMENT,(dt+1)*ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,dt,vt.width,vt.height,1,gt,zt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,gt,vt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,X,It,vt.width,vt.height,nt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,vt.width,vt.height,nt.depth,gt,Lt,vt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,X,It,vt.width,vt.height,nt.depth,0,gt,Lt,vt.data)}else{Ot&&re&&e.texStorage2D(a.TEXTURE_2D,lt,It,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)vt=jt[X],b.format!==Qe?gt!==null?Ot?L&&e.compressedTexSubImage2D(a.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(a.TEXTURE_2D,X,It,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,vt.width,vt.height,gt,Lt,vt.data):e.texImage2D(a.TEXTURE_2D,X,It,vt.width,vt.height,0,gt,Lt,vt.data)}else if(b.isDataArrayTexture)if(Ot){if(re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,It,nt.width,nt.height,nt.depth),L)if(b.layerUpdates.size>0){const X=Yr(nt.width,nt.height,b.format,b.type);for(const J of b.layerUpdates){const ut=nt.data.subarray(J*X/nt.data.BYTES_PER_ELEMENT,(J+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,gt,Lt,ut)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,It,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(b.isData3DTexture)Ot?(re&&e.texStorage3D(a.TEXTURE_3D,lt,It,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Lt,nt.data)):e.texImage3D(a.TEXTURE_3D,0,It,nt.width,nt.height,nt.depth,0,gt,Lt,nt.data);else if(b.isFramebufferTexture){if(re)if(Ot)e.texStorage2D(a.TEXTURE_2D,lt,It,nt.width,nt.height);else{let X=nt.width,J=nt.height;for(let ut=0;ut<lt;ut++)e.texImage2D(a.TEXTURE_2D,ut,It,X,J,0,gt,Lt,null),X>>=1,J>>=1}}else if(jt.length>0){if(Ot&&re){const X=At(jt[0]);e.texStorage2D(a.TEXTURE_2D,lt,It,X.width,X.height)}for(let X=0,J=jt.length;X<J;X++)vt=jt[X],Ot?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,gt,Lt,vt):e.texImage2D(a.TEXTURE_2D,X,It,gt,Lt,vt);b.generateMipmaps=!1}else if(Ot){if(re){const X=At(nt);e.texStorage2D(a.TEXTURE_2D,lt,It,X.width,X.height)}L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,gt,Lt,nt)}else e.texImage2D(a.TEXTURE_2D,0,It,gt,Lt,nt);m(b)&&p(K),St.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function et(C,b,O){if(b.image.length!==6)return;const K=Kt(C,b),Q=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+O);const Y=i.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(a.TEXTURE0+O);const St=Yt.getPrimaries(Yt.workingColorSpace),ct=b.colorSpace===mi?null:Yt.getPrimaries(b.colorSpace),mt=b.colorSpace===mi||St===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const qt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let J=0;J<6;J++)!qt&&!nt?gt[J]=v(b.image[J],!0,n.maxCubemapSize):gt[J]=nt?b.image[J].image:b.image[J],gt[J]=ne(b,gt[J]);const Lt=gt[0],It=s.convert(b.format,b.colorSpace),vt=s.convert(b.type),jt=x(b.internalFormat,It,vt,b.colorSpace),Ot=b.isVideoTexture!==!0,re=Y.__version===void 0||K===!0,L=Q.dataReady;let lt=R(b,Lt);kt(a.TEXTURE_CUBE_MAP,b);let X;if(qt){Ot&&re&&e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,Lt.width,Lt.height);for(let J=0;J<6;J++){X=gt[J].mipmaps;for(let ut=0;ut<X.length;ut++){const dt=X[ut];b.format!==Qe?It!==null?Ot?L&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,It,dt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,It,vt,dt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,dt.width,dt.height,0,It,vt,dt.data)}}}else{if(X=b.mipmaps,Ot&&re){X.length>0&&lt++;const J=At(gt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,gt[J].width,gt[J].height,It,vt,gt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,gt[J].width,gt[J].height,0,It,vt,gt[J].data);for(let ut=0;ut<X.length;ut++){const zt=X[ut].image[J].image;Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,zt.width,zt.height,It,vt,zt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,zt.width,zt.height,0,It,vt,zt.data)}}else{Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,It,vt,gt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,It,vt,gt[J]);for(let ut=0;ut<X.length;ut++){const dt=X[ut];Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,It,vt,dt.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,It,vt,dt.image[J])}}}m(b)&&p(a.TEXTURE_CUBE_MAP),Y.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pt(C,b,O,K,Q,Y){const St=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),mt=x(O.internalFormat,St,ct,O.colorSpace),qt=i.get(b),nt=i.get(O);if(nt.__renderTarget=b,!qt.__hasExternalTextures){const gt=Math.max(1,b.width>>Y),Lt=Math.max(1,b.height>>Y);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,mt,gt,Lt,b.depth,0,St,ct,null):e.texImage2D(Q,Y,mt,gt,Lt,0,St,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,C),Vt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,Q,nt.__webglTexture,0,Ht(b)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,Q,nt.__webglTexture,Y),e.bindFramebuffer(a.FRAMEBUFFER,null)}function rt(C,b,O){if(a.bindRenderbuffer(a.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=y(b.stencilBuffer,Q),St=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Ht(b);Vt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,Y,b.width,b.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,Y,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,Y,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,St,a.RENDERBUFFER,C)}else{const K=b.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],St=s.convert(Y.format,Y.colorSpace),ct=s.convert(Y.type),mt=x(Y.internalFormat,St,ct,Y.colorSpace),qt=Ht(b);O&&Vt(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,qt,mt,b.width,b.height):Vt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,qt,mt,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,mt,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function yt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Q=K.__webglTexture,Y=Ht(b);if(b.depthTexture.format===bn)Vt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Rn)Vt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ct(C){const b=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");yt(b.__webglFramebuffer,C)}else if(O){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=a.createRenderbuffer(),rt(b.__webglDepthbuffer[K],C,!1);else{const Q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),rt(b.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,Q)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Bt(C,b,O){const K=i.get(C);b!==void 0&&pt(K.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&Ct(C)}function Pt(C){const b=C.texture,O=i.get(C),K=i.get(b);C.addEventListener("dispose",P);const Q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=b.version,r.memory.textures++),Y){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let mt=0;mt<b.mipmaps.length;mt++)O.__webglFramebuffer[ct][mt]=a.createFramebuffer()}else O.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)O.__webglFramebuffer[ct]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(St)for(let ct=0,mt=Q.length;ct<mt;ct++){const qt=i.get(Q[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=a.createTexture(),r.memory.textures++)}if(C.samples>0&&Vt(C)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const mt=Q[ct];O.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const qt=s.convert(mt.format,mt.colorSpace),nt=s.convert(mt.type),gt=x(mt.internalFormat,qt,nt,mt.colorSpace,C.isXRRenderTarget===!0),Lt=Ht(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,Lt,gt,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){e.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),kt(a.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(O.__webglFramebuffer[ct][mt],C,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else pt(O.__webglFramebuffer[ct],C,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(b)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,mt=Q.length;ct<mt;ct++){const qt=Q[ct],nt=i.get(qt);e.bindTexture(a.TEXTURE_2D,nt.__webglTexture),kt(a.TEXTURE_2D,qt),pt(O.__webglFramebuffer,C,qt,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,0),m(qt)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),kt(ct,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)pt(O.__webglFramebuffer[mt],C,b,a.COLOR_ATTACHMENT0,ct,mt);else pt(O.__webglFramebuffer,C,b,a.COLOR_ATTACHMENT0,ct,0);m(b)&&p(ct),e.unbindTexture()}C.depthBuffer&&Ct(C)}function wt(C){const b=C.textures;for(let O=0,K=b.length;O<K;O++){const Q=b[O];if(m(Q)){const Y=M(C),St=i.get(Q).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}const $t=[],z=[];function Se(C){if(C.samples>0){if(Vt(C)===!1){const b=C.textures,O=C.width,K=C.height;let Q=a.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,St=i.get(C),ct=b.length>1;if(ct)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(a.FRAMEBUFFER,St.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,St.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const qt=i.get(b[mt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,qt,0)}a.blitFramebuffer(0,0,O,K,0,0,O,K,Q,a.NEAREST),l===!0&&($t.length=0,z.length=0,$t.push(a.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&($t.push(Y),z.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,z)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(a.FRAMEBUFFER,St.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const qt=i.get(b[mt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,St.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,qt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Ht(C){return Math.min(n.maxSamples,C.samples)}function Vt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(C){const b=r.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function ne(C,b){const O=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==In&&O!==mi&&(Yt.getTransfer(O)===se?(K!==Qe||Q!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function At(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Vt}function Jp(a,t){function e(i,n=mi){let s;const r=Yt.getTransfer(n);if(i===Ei)return a.UNSIGNED_BYTE;if(i===ko)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return a.UNSIGNED_SHORT_5_5_5_1;if(i===yl)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===xl)return a.BYTE;if(i===Ml)return a.SHORT;if(i===Jn)return a.UNSIGNED_SHORT;if(i===Lo)return a.INT;if(i===nn)return a.UNSIGNED_INT;if(i===_i)return a.FLOAT;if(i===ts)return a.HALF_FLOAT;if(i===bl)return a.ALPHA;if(i===Sl)return a.RGB;if(i===Qe)return a.RGBA;if(i===El)return a.LUMINANCE;if(i===wl)return a.LUMINANCE_ALPHA;if(i===bn)return a.DEPTH_COMPONENT;if(i===Rn)return a.DEPTH_STENCIL;if(i===Tl)return a.RED;if(i===Uo)return a.RED_INTEGER;if(i===Cl)return a.RG;if(i===zo)return a.RG_INTEGER;if(i===No)return a.RGBA_INTEGER;if(i===zs||i===Ns||i===Fs||i===Bs)if(r===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===to||i===eo||i===io)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===io)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===so||i===ao)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===no||i===so)return r===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ao)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oo||i===ro||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===xo||i===Mo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===oo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ro)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===co)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ho)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===po)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===go)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_o)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mo)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Os||i===yo||i===bo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Os)return r===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===So||i===Eo||i===wo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Os)return s.COMPRESSED_RED_RGTC1_EXT;if(i===So)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}class Qp extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Tt extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tm={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(d,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,g=.005;d.inputState.pinching&&u>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&u<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Re,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Hi({vertexShader:em,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sm extends Un{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,d=null,c=null,h=null,u=null,f=null,g=null;const v=new nm,m=e.getContextAttributes();let p=null,M=null;const x=[],y=[],R=new Xt;let T=null;const P=new Ve;P.viewport=new me;const D=new Ve;D.viewport=new me;const w=[P,D],S=new Qp;let A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=x[q];return et===void 0&&(et=new ka,x[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=x[q];return et===void 0&&(et=new ka,x[q]=et),et.getGripSpace()},this.getHand=function(q){let et=x[q];return et===void 0&&(et=new ka,x[q]=et),et.getHandSpace()};function I(q){const et=y.indexOf(q.inputSource);if(et===-1)return;const pt=x[et];pt!==void 0&&(pt.update(q.inputSource,q.frame,d||r),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",j);for(let q=0;q<x.length;q++){const et=y[q];et!==null&&(y[q]=null,x[q].disconnect(et))}A=null,k=null,v.reset(),t.setRenderTarget(p),f=null,u=null,h=null,n=null,M=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(q){d=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",W),n.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,pt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Rn:bn,pt=m.stencil?An:nn);const yt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=new XRWebGLBinding(n,e),u=h.createProjectionLayer(yt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:Qe,type:Ei,depthTexture:new Wl(u.textureWidth,u.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(q){for(let et=0;et<q.removed.length;et++){const pt=q.removed[et],rt=y.indexOf(pt);rt>=0&&(y[rt]=null,x[rt].disconnect(pt))}for(let et=0;et<q.added.length;et++){const pt=q.added[et];let rt=y.indexOf(pt);if(rt===-1){for(let Ct=0;Ct<x.length;Ct++)if(Ct>=y.length){y.push(pt),rt=Ct;break}else if(y[Ct]===null){y[Ct]=pt,rt=Ct;break}if(rt===-1)break}const yt=x[rt];yt&&yt.connect(pt)}}const $=new B,Z=new B;function G(q,et,pt){$.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(pt.matrixWorld);const rt=$.distanceTo(Z),yt=et.projectionMatrix.elements,Ct=pt.projectionMatrix.elements,Bt=yt[14]/(yt[10]-1),Pt=yt[14]/(yt[10]+1),wt=(yt[9]+1)/yt[5],$t=(yt[9]-1)/yt[5],z=(yt[8]-1)/yt[0],Se=(Ct[8]+1)/Ct[0],Ht=Bt*z,Vt=Bt*Se,bt=rt/(-z+Se),ne=bt*-z;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ne),q.translateZ(bt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),yt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const At=Bt+bt,C=Pt+bt,b=Ht-ne,O=Vt+(rt-ne),K=wt*Pt/C*At,Q=$t*Pt/C*At;q.projectionMatrix.makePerspective(b,O,K,Q,At,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let et=q.near,pt=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(pt=v.depthFar)),S.near=D.near=P.near=et,S.far=D.far=P.far=pt,(A!==S.near||k!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,k=S.far),P.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,S.layers.mask=P.layers.mask|D.layers.mask;const rt=q.parent,yt=S.cameras;tt(S,rt);for(let Ct=0;Ct<yt.length;Ct++)tt(yt[Ct],rt);yt.length===2?G(S,P,D):S.projectionMatrix.copy(P.projectionMatrix),at(q,S,rt)};function at(q,et,pt){pt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=To*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ft=null;function kt(q,et){if(c=et.getViewerPose(d||r),g=et,c!==null){const pt=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let rt=!1;pt.length!==S.cameras.length&&(S.cameras.length=0,rt=!0);for(let Ct=0;Ct<pt.length;Ct++){const Bt=pt[Ct];let Pt=null;if(f!==null)Pt=f.getViewport(Bt);else{const $t=h.getViewSubImage(u,Bt);Pt=$t.viewport,Ct===0&&(t.setRenderTargetTextures(M,$t.colorTexture,u.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(M))}let wt=w[Ct];wt===void 0&&(wt=new Ve,wt.layers.enable(Ct),wt.viewport=new me,w[Ct]=wt),wt.matrix.fromArray(Bt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Bt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ct===0&&(S.matrix.copy(wt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),rt===!0&&S.cameras.push(wt)}const yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Ct=h.getDepthInformation(pt[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,n.renderState)}}for(let pt=0;pt<x.length;pt++){const rt=y[pt],yt=x[pt];rt!==null&&yt!==void 0&&yt.update(rt,et,d||r)}ft&&ft(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const Kt=new Hl;Kt.setAnimationLoop(kt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}}const Yi=new oi,am=new fe;function om(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bl(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,y=M.envMapRotation;x&&(m.envMap.value=x,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(am.makeRotationFromEuler(Yi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rm(a,t,e,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;i.uniformBlockBinding(M,y)}function d(M,x){let y=n[M.id];y===void 0&&(g(M),y=c(M),n[M.id]=y,M.addEventListener("dispose",m));const R=x.program;i.updateUBOMapping(M,R);const T=t.render.frame;s[M.id]!==T&&(u(M),s[M.id]=T)}function c(M){const x=h();M.__bindingPointIndex=x;const y=a.createBuffer(),R=M.__size,T=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,R,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,y),y}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=n[M.id],y=M.uniforms,R=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let T=0,P=y.length;T<P;T++){const D=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=D.length;w<S;w++){const A=D[w];if(f(A,T,w,R)===!0){const k=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let W=0;for(let j=0;j<I.length;j++){const $=I[j],Z=v($);typeof $=="number"||typeof $=="boolean"?(A.__data[0]=$,a.bufferSubData(a.UNIFORM_BUFFER,k+W,A.__data)):$.isMatrix3?(A.__data[0]=$.elements[0],A.__data[1]=$.elements[1],A.__data[2]=$.elements[2],A.__data[3]=0,A.__data[4]=$.elements[3],A.__data[5]=$.elements[4],A.__data[6]=$.elements[5],A.__data[7]=0,A.__data[8]=$.elements[6],A.__data[9]=$.elements[7],A.__data[10]=$.elements[8],A.__data[11]=0):($.toArray(A.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,k,A.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,x,y,R){const T=M.value,P=x+"_"+y;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:R[P]=T.clone(),!0;{const D=R[P];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return R[P]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const x=M.uniforms;let y=0;const R=16;for(let P=0,D=x.length;P<D;P++){const w=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,A=w.length;S<A;S++){const k=w[S],I=Array.isArray(k.value)?k.value:[k.value];for(let W=0,j=I.length;W<j;W++){const $=I[W],Z=v($),G=y%R,tt=G%Z.boundary,at=G+tt;y+=tt,at!==0&&R-at<Z.storage&&(y+=R-at),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=Z.storage}}}const T=y%R;return T>0&&(y+=R-T),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),a.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const M in n)a.deleteBuffer(n[M]);r=[],n={},s={}}return{bind:l,update:d,dispose:p}}class lm{constructor(t={}){const{canvas:e=Yc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Bi,this.toneMappingExposure=1;const y=this;let R=!1,T=0,P=0,D=null,w=-1,S=null;const A=new me,k=new me;let I=null;const W=new Wt(0);let j=0,$=e.width,Z=e.height,G=1,tt=null,at=null;const ft=new me(0,0,$,Z),kt=new me(0,0,$,Z);let Kt=!1;const q=new Fo;let et=!1,pt=!1;const rt=new fe,yt=new fe,Ct=new B,Bt=new me,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function $t(){return D===null?G:1}let z=i;function Se(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Do}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){const N="webgl2";if(z=Se(N,E),z===null)throw Se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Vt,bt,ne,At,C,b,O,K,Q,Y,St,ct,mt,qt,nt,gt,Lt,It,vt,jt,Ot,re,L;function lt(){Ht=new ff(z),Ht.init(),Ot=new Jp(z,Ht),Vt=new rf(z,Ht,t,Ot),bt=new Yp(z,Ht),Vt.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),ne=new gf(z),At=new Ip,C=new Kp(z,Ht,bt,At,Vt,Ot,ne),b=new cf(y),O=new uf(y),K=new bd(z),re=new af(z,K),Q=new pf(z,K,ne,re),Y=new _f(z,Q,K,ne),It=new vf(z,Vt,C),nt=new lf(At),St=new kp(y,b,O,Ht,Vt,re,nt),ct=new om(y,At),mt=new zp,qt=new Hp(Ht),Lt=new sf(y,b,O,bt,Y,f,l),gt=new jp(y,Y,Vt),L=new rm(z,ne,Vt,bt),vt=new of(z,Ht,ne),jt=new mf(z,Ht,ne),ne.programs=St.programs,y.capabilities=Vt,y.extensions=Ht,y.properties=At,y.renderLists=mt,y.shadowMap=gt,y.state=bt,y.info=ne}lt();const X=new sm(y,z);this.xr=X,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize($,Z,!1))},this.getSize=function(E){return E.set($,Z)},this.setSize=function(E,N,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,Z=N,e.width=Math.floor(E*G),e.height=Math.floor(N*G),H===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set($*G,Z*G).floor()},this.setDrawingBufferSize=function(E,N,H){$=E,Z=N,G=H,e.width=Math.floor(E*H),e.height=Math.floor(N*H),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,N,H,V){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,N,H,V),bt.viewport(A.copy(ft).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,N,H,V){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,N,H,V),bt.scissor(k.copy(kt).multiplyScalar(G).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){bt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(E=!0,N=!0,H=!0){let V=0;if(E){let F=!1;if(D!==null){const st=D.texture.format;F=st===No||st===zo||st===Uo}if(F){const st=D.texture.type,ht=st===Ei||st===nn||st===Jn||st===An||st===ko||st===Io,_t=Lt.getClearColor(),xt=Lt.getClearAlpha(),Ut=_t.r,Nt=_t.g,Mt=_t.b;ht?(g[0]=Ut,g[1]=Nt,g[2]=Mt,g[3]=xt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Ut,v[1]=Nt,v[2]=Mt,v[3]=xt,z.clearBufferiv(z.COLOR,0,v))}else V|=z.COLOR_BUFFER_BIT}N&&(V|=z.DEPTH_BUFFER_BIT),H&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),mt.dispose(),qt.dispose(),At.dispose(),b.dispose(),O.dispose(),Y.dispose(),re.dispose(),L.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",Wo),X.removeEventListener("sessionend",$o),Vi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=ne.autoReset,N=gt.enabled,H=gt.autoUpdate,V=gt.needsUpdate,F=gt.type;lt(),ne.autoReset=E,gt.enabled=N,gt.autoUpdate=H,gt.needsUpdate=V,gt.type=F}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zt(E){const N=E.target;N.removeEventListener("dispose",zt),pe(N)}function pe(E){we(E),At.remove(E)}function we(E){const N=At.get(E).programs;N!==void 0&&(N.forEach(function(H){St.releaseProgram(H)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,H,V,F,st){N===null&&(N=Pt);const ht=F.isMesh&&F.matrixWorld.determinant()<0,_t=sc(E,N,H,V,F);bt.setMaterial(V,ht);let xt=H.index,Ut=1;if(V.wireframe===!0){if(xt=Q.getWireframeAttribute(H),xt===void 0)return;Ut=2}const Nt=H.drawRange,Mt=H.attributes.position;let Zt=Nt.start*Ut,le=(Nt.start+Nt.count)*Ut;st!==null&&(Zt=Math.max(Zt,st.start*Ut),le=Math.min(le,(st.start+st.count)*Ut)),xt!==null?(Zt=Math.max(Zt,0),le=Math.min(le,xt.count)):Mt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,Mt.count));const de=le-Zt;if(de<0||de===1/0)return;re.setup(F,V,_t,H,xt);let De,Jt=vt;if(xt!==null&&(De=K.get(xt),Jt=jt,Jt.setIndex(De)),F.isMesh)V.wireframe===!0?(bt.setLineWidth(V.wireframeLinewidth*$t()),Jt.setMode(z.LINES)):Jt.setMode(z.TRIANGLES);else if(F.isLine){let Et=V.linewidth;Et===void 0&&(Et=1),bt.setLineWidth(Et*$t()),F.isLineSegments?Jt.setMode(z.LINES):F.isLineLoop?Jt.setMode(z.LINE_LOOP):Jt.setMode(z.LINE_STRIP)}else F.isPoints?Jt.setMode(z.POINTS):F.isSprite&&Jt.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Et=F._multiDrawStarts,li=F._multiDrawCounts,Qt=F._multiDrawCount,je=xt?K.get(xt).bytesPerElement:1,an=At.get(V).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)an.setValue(z,"_gl_DrawID",Ue),Jt.render(Et[Ue]/je,li[Ue])}else if(F.isInstancedMesh)Jt.renderInstances(Zt,de,F.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,li=Math.min(H.instanceCount,Et);Jt.renderInstances(Zt,de,li)}else Jt.render(Zt,de)};function ie(E,N,H){E.transparent===!0&&E.side===te&&E.forceSinglePass===!1?(E.side=Ie,E.needsUpdate=!0,os(E,N,H),E.side=Gi,E.needsUpdate=!0,os(E,N,H),E.side=te):os(E,N,H)}this.compile=function(E,N,H=null){H===null&&(H=E),p=qt.get(H),p.init(N),x.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==H&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const V=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const st=F.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){const _t=st[ht];ie(_t,H,F),V.add(_t)}else ie(st,H,F),V.add(st)}),x.pop(),p=null,V},this.compileAsync=function(E,N,H=null){const V=this.compile(E,N,H);return new Promise(F=>{function st(){if(V.forEach(function(ht){At.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){F(E);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Xe=null;function ri(E){Xe&&Xe(E)}function Wo(){Vi.stop()}function $o(){Vi.start()}const Vi=new Hl;Vi.setAnimationLoop(ri),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Xe=E,X.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},X.addEventListener("sessionstart",Wo),X.addEventListener("sessionend",$o),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,N,D),p=qt.get(E,x.length),p.init(N),x.push(p),yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(yt),pt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,pt),m=mt.get(E,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&na(st,N,-1/0,y.sortObjects)}na(E,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(tt,at),wt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,wt&&Lt.addToRenderList(m,E),this.info.render.frame++,et===!0&&nt.beginShadows();const H=p.state.shadowsArray;gt.render(H,E,N),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const st=N.cameras;if(F.length>0)for(let ht=0,_t=st.length;ht<_t;ht++){const xt=st[ht];jo(V,F,E,xt)}wt&&Lt.render(E);for(let ht=0,_t=st.length;ht<_t;ht++){const xt=st[ht];Xo(m,E,xt,xt.viewport)}}else F.length>0&&jo(V,F,E,N),wt&&Lt.render(E),Xo(m,E,N);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,N),re.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function na(E,N,H,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){V&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);const ht=Y.update(E),_t=E.material;_t.visible&&m.push(E,ht,_t,H,Bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const ht=Y.update(E),_t=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Bt.copy(ht.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(_t)){const xt=ht.groups;for(let Ut=0,Nt=xt.length;Ut<Nt;Ut++){const Mt=xt[Ut],Zt=_t[Mt.materialIndex];Zt&&Zt.visible&&m.push(E,ht,Zt,H,Bt.z,Mt)}}else _t.visible&&m.push(E,ht,_t,H,Bt.z,null)}}const st=E.children;for(let ht=0,_t=st.length;ht<_t;ht++)na(st[ht],N,H,V)}function Xo(E,N,H,V){const F=E.opaque,st=E.transmissive,ht=E.transparent;p.setupLightsView(H),et===!0&&nt.setGlobalState(y.clippingPlanes,H),V&&bt.viewport(A.copy(V)),F.length>0&&as(F,N,H),st.length>0&&as(st,N,H),ht.length>0&&as(ht,N,H),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function jo(E,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ts:Ei,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const st=p.state.transmissionRenderTarget[V.id],ht=V.viewport||A;st.setSize(ht.z,ht.w);const _t=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(W),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),wt&&Lt.render(H);const xt=y.toneMapping;y.toneMapping=Bi;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&nt.setGlobalState(y.clippingPlanes,V),as(E,H,V),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Mt=0,Zt=N.length;Mt<Zt;Mt++){const le=N[Mt],de=le.object,De=le.geometry,Jt=le.material,Et=le.group;if(Jt.side===te&&de.layers.test(V.layers)){const li=Jt.side;Jt.side=Ie,Jt.needsUpdate=!0,qo(de,H,V,De,Jt,Et),Jt.side=li,Jt.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}y.setRenderTarget(_t),y.setClearColor(W,j),Ut!==void 0&&(V.viewport=Ut),y.toneMapping=xt}function as(E,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=E.length;F<st;F++){const ht=E[F],_t=ht.object,xt=ht.geometry,Ut=V===null?ht.material:V,Nt=ht.group;_t.layers.test(H.layers)&&qo(_t,N,H,xt,Ut,Nt)}}function qo(E,N,H,V,F,st){E.onBeforeRender(y,N,H,V,F,st),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,N,H,V,E,st),F.transparent===!0&&F.side===te&&F.forceSinglePass===!1?(F.side=Ie,F.needsUpdate=!0,y.renderBufferDirect(H,N,V,F,E,st),F.side=Gi,F.needsUpdate=!0,y.renderBufferDirect(H,N,V,F,E,st),F.side=te):y.renderBufferDirect(H,N,V,F,E,st),E.onAfterRender(y,N,H,V,F,st)}function os(E,N,H){N.isScene!==!0&&(N=Pt);const V=At.get(E),F=p.state.lights,st=p.state.shadowsArray,ht=F.state.version,_t=St.getParameters(E,F.state,st,N,H),xt=St.getProgramCacheKey(_t);let Ut=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",zt),Ut=new Map,V.programs=Ut);let Nt=Ut.get(xt);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===ht)return Zo(E,_t),Nt}else _t.uniforms=St.getUniforms(E),E.onBeforeCompile(_t,y),Nt=St.acquireProgram(_t,xt),Ut.set(xt,Nt),V.uniforms=_t.uniforms;const Mt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Zo(E,_t),V.needsLights=oc(E),V.lightsStateVersion=ht,V.needsLights&&(Mt.ambientLightColor.value=F.state.ambient,Mt.lightProbe.value=F.state.probe,Mt.directionalLights.value=F.state.directional,Mt.directionalLightShadows.value=F.state.directionalShadow,Mt.spotLights.value=F.state.spot,Mt.spotLightShadows.value=F.state.spotShadow,Mt.rectAreaLights.value=F.state.rectArea,Mt.ltc_1.value=F.state.rectAreaLTC1,Mt.ltc_2.value=F.state.rectAreaLTC2,Mt.pointLights.value=F.state.point,Mt.pointLightShadows.value=F.state.pointShadow,Mt.hemisphereLights.value=F.state.hemi,Mt.directionalShadowMap.value=F.state.directionalShadowMap,Mt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Mt.spotShadowMap.value=F.state.spotShadowMap,Mt.spotLightMatrix.value=F.state.spotLightMatrix,Mt.spotLightMap.value=F.state.spotLightMap,Mt.pointShadowMap.value=F.state.pointShadowMap,Mt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Nt,V.uniformsList=null,Nt}function Yo(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Zo(E,N){const H=At.get(E);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function sc(E,N,H,V,F){N.isScene!==!0&&(N=Pt),C.resetTextureUnits();const st=N.fog,ht=V.isMeshStandardMaterial?N.environment:null,_t=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:In,xt=(V.isMeshStandardMaterial?O:b).get(V.envMap||ht),Ut=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,le=!!H.morphAttributes.color;let de=Bi;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=y.toneMapping);const De=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Jt=De!==void 0?De.length:0,Et=At.get(V),li=p.state.lights;if(et===!0&&(pt===!0||E!==S)){const Oe=E===S&&V.id===w;nt.setState(V,E,Oe)}let Qt=!1;V.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==li.state.version||Et.outputColorSpace!==_t||F.isBatchedMesh&&Et.batching===!1||!F.isBatchedMesh&&Et.batching===!0||F.isBatchedMesh&&Et.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Et.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Et.instancing===!1||!F.isInstancedMesh&&Et.instancing===!0||F.isSkinnedMesh&&Et.skinning===!1||!F.isSkinnedMesh&&Et.skinning===!0||F.isInstancedMesh&&Et.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Et.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Et.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Et.instancingMorph===!1&&F.morphTexture!==null||Et.envMap!==xt||V.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Ut||Et.vertexTangents!==Nt||Et.morphTargets!==Mt||Et.morphNormals!==Zt||Et.morphColors!==le||Et.toneMapping!==de||Et.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Et.__version=V.version);let je=Et.currentProgram;Qt===!0&&(je=os(V,N,F));let an=!1,Ue=!1,Fn=!1;const he=je.getUniforms(),ti=Et.uniforms;if(bt.useProgram(je.program)&&(an=!0,Ue=!0,Fn=!0),V.id!==w&&(w=V.id,Ue=!0),an||S!==E){bt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),Kc(rt),Jc(rt),he.setValue(z,"projectionMatrix",rt)):he.setValue(z,"projectionMatrix",E.projectionMatrix),he.setValue(z,"viewMatrix",E.matrixWorldInverse);const Ti=he.map.cameraPosition;Ti!==void 0&&Ti.setValue(z,Ct.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ue=!0,Fn=!0)}if(F.isSkinnedMesh){he.setOptional(z,F,"bindMatrix"),he.setOptional(z,F,"bindMatrixInverse");const Oe=F.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),he.setValue(z,"boneTexture",Oe.boneTexture,C))}F.isBatchedMesh&&(he.setOptional(z,F,"batchingTexture"),he.setValue(z,"batchingTexture",F._matricesTexture,C),he.setOptional(z,F,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",F._indirectTexture,C),he.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",F._colorsTexture,C));const Bn=H.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&It.update(F,H,je),(Ue||Et.receiveShadow!==F.receiveShadow)&&(Et.receiveShadow=F.receiveShadow,he.setValue(z,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ti.envMap.value=xt,ti.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(ti.envMapIntensity.value=N.environmentIntensity),Ue&&(he.setValue(z,"toneMappingExposure",y.toneMappingExposure),Et.needsLights&&ac(ti,Fn),st&&V.fog===!0&&ct.refreshFogUniforms(ti,st),ct.refreshMaterialUniforms(ti,V,G,Z,p.state.transmissionRenderTarget[E.id]),Gs.upload(z,Yo(Et),ti,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gs.upload(z,Yo(Et),ti,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(z,"center",F.center),he.setValue(z,"modelViewMatrix",F.modelViewMatrix),he.setValue(z,"normalMatrix",F.normalMatrix),he.setValue(z,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Oe=V.uniformsGroups;for(let Ti=0,Ci=Oe.length;Ti<Ci;Ti++){const Ko=Oe[Ti];L.update(Ko,je),L.bind(Ko,je)}}return je}function ac(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function oc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,N,H){At.get(E.texture).__webglTexture=N,At.get(E.depthTexture).__webglTexture=H;const V=At.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const H=At.get(E);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,H=0){D=E,T=N,P=H;let V=!0,F=null,st=!1,ht=!1;if(E){const xt=At.get(E);if(xt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(z.FRAMEBUFFER,null),V=!1;else if(xt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(xt.__hasExternalTextures)C.rebindTextures(E,At.get(E.texture).__webglTexture,At.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Mt=E.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&At.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ht=!0);const Nt=At.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?F=Nt[N][H]:F=Nt[N],st=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?F=At.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[H]:F=Nt,A.copy(E.viewport),k.copy(E.scissor),I=E.scissorTest}else A.copy(ft).multiplyScalar(G).floor(),k.copy(kt).multiplyScalar(G).floor(),I=Kt;if(bt.bindFramebuffer(z.FRAMEBUFFER,F)&&V&&bt.drawBuffers(E,F),bt.viewport(A),bt.scissor(k),bt.setScissorTest(I),st){const xt=At.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,H)}else if(ht){const xt=At.get(E.texture),Ut=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.__webglTexture,H||0,Ut)}w=-1},this.readRenderTargetPixels=function(E,N,H,V,F,st,ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){bt.bindFramebuffer(z.FRAMEBUFFER,_t);try{const xt=E.texture,Ut=xt.format,Nt=xt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&H>=0&&H<=E.height-F&&z.readPixels(N,H,V,F,Ot.convert(Ut),Ot.convert(Nt),st)}finally{const xt=D!==null?At.get(D).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(E,N,H,V,F,st,ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const xt=E.texture,Ut=xt.format,Nt=xt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-V&&H>=0&&H<=E.height-F){bt.bindFramebuffer(z.FRAMEBUFFER,_t);const Mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.bufferData(z.PIXEL_PACK_BUFFER,st.byteLength,z.STREAM_READ),z.readPixels(N,H,V,F,Ot.convert(Ut),Ot.convert(Nt),0);const Zt=D!==null?At.get(D).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Zt);const le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zc(z,le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,st),z.deleteBuffer(Mt),z.deleteSync(le),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,H=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),F=Math.floor(E.image.width*V),st=Math.floor(E.image.height*V),ht=N!==null?N.x:0,_t=N!==null?N.y:0;C.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,ht,_t,F,st),bt.unbindTexture()},this.copyTextureToTexture=function(E,N,H=null,V=null,F=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let st,ht,_t,xt,Ut,Nt,Mt,Zt,le;const de=E.isCompressedTexture?E.mipmaps[F]:E.image;H!==null?(st=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,xt=H.min.x,Ut=H.min.y,Nt=H.isBox3?H.min.z:0):(st=de.width,ht=de.height,_t=de.depth||1,xt=0,Ut=0,Nt=0),V!==null?(Mt=V.x,Zt=V.y,le=V.z):(Mt=0,Zt=0,le=0);const De=Ot.convert(N.format),Jt=Ot.convert(N.type);let Et;N.isData3DTexture?(C.setTexture3D(N,0),Et=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),Et=z.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),Et=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);const li=z.getParameter(z.UNPACK_ROW_LENGTH),Qt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),je=z.getParameter(z.UNPACK_SKIP_PIXELS),an=z.getParameter(z.UNPACK_SKIP_ROWS),Ue=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,de.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nt);const Fn=E.isDataArrayTexture||E.isData3DTexture,he=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const ti=At.get(E),Bn=At.get(N),Oe=At.get(ti.__renderTarget),Ti=At.get(Bn.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,Oe.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Ci=0;Ci<_t;Ci++)Fn&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(E).__webglTexture,F,Nt+Ci),E.isDepthTexture?(he&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(N).__webglTexture,F,le+Ci),z.blitFramebuffer(xt,Ut,st,ht,Mt,Zt,st,ht,z.DEPTH_BUFFER_BIT,z.NEAREST)):he?z.copyTexSubImage3D(Et,F,Mt,Zt,le+Ci,xt,Ut,st,ht):z.copyTexSubImage2D(Et,F,Mt,Zt,le+Ci,xt,Ut,st,ht);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Et,F,Mt,Zt,le,st,ht,_t,De,Jt,de.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Et,F,Mt,Zt,le,st,ht,_t,De,de.data):z.texSubImage3D(Et,F,Mt,Zt,le,st,ht,_t,De,Jt,de):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,Mt,Zt,st,ht,De,Jt,de.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,Mt,Zt,de.width,de.height,De,de.data):z.texSubImage2D(z.TEXTURE_2D,F,Mt,Zt,st,ht,De,Jt,de);z.pixelStorei(z.UNPACK_ROW_LENGTH,li),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,je),z.pixelStorei(z.UNPACK_SKIP_ROWS,an),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue),F===0&&N.generateMipmaps&&z.generateMipmap(Et),bt.unbindTexture()},this.copyTextureToTexture3D=function(E,N,H=null,V=null,F=0){return E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,H,V,F)},this.initRenderTarget=function(E){At.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){T=0,P=0,D=null,bt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Zn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Zn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cm extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yl extends zn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $s=new B,Xs=new B,Zr=new fe,$n=new Il,As=new ta,Ia=new B,Kr=new B;class Ua extends be{constructor(t=new Pe,e=new Yl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)$s.fromBufferAttribute(e,n-1),Xs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=$s.distanceTo(Xs);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(n),As.radius+=s,t.ray.intersectsSphere(As)===!1)return;Zr.copy(n).invert(),$n.copy(t.ray).applyMatrix4(Zr);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=d){const p=c.getX(v),M=c.getX(v+1),x=Rs(this,t,$n,l,p,M);x&&e.push(x)}if(this.isLineLoop){const v=c.getX(g-1),m=c.getX(f),p=Rs(this,t,$n,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=d){const p=Rs(this,t,$n,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Rs(this,t,$n,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rs(a,t,e,i,n,s){const r=a.geometry.attributes.position;if($s.fromBufferAttribute(r,n),Xs.fromBufferAttribute(r,s),e.distanceSqToSegment($s,Xs,Ia,Kr)>i)return;Ia.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(Ia);if(!(l<t.near||l>t.far))return{distance:l,point:Kr.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}class dm extends Re{constructor(t,e,i,n,s,r,o,l,d){super(t,e,i,n,s,r,o,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ia extends Pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],o=[],l=[],d=new B,c=new Xt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*n;d.x=t*Math.cos(f),d.y=t*Math.sin(f),r.push(d.x,d.y,d.z),o.push(0,0,1),c.x=(r[u]/t+1)/2,c.y=(r[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dt extends Pe{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const d=this;n=Math.floor(n),s=Math.floor(s);const c=[],h=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function M(){const y=new B,R=new B;let T=0;const P=(e-t)/i;for(let D=0;D<=s;D++){const w=[],S=D/s,A=S*(e-t)+t;for(let k=0;k<=n;k++){const I=k/n,W=I*l+o,j=Math.sin(W),$=Math.cos(W);R.x=A*j,R.y=-S*i+m,R.z=A*$,h.push(R.x,R.y,R.z),y.set(j,P,$).normalize(),u.push(y.x,y.y,y.z),f.push(I,1-S),w.push(g++)}v.push(w)}for(let D=0;D<n;D++)for(let w=0;w<s;w++){const S=v[w][D],A=v[w+1][D],k=v[w+1][D+1],I=v[w][D+1];(t>0||w!==0)&&(c.push(S,A,I),T+=3),(e>0||w!==s-1)&&(c.push(A,k,I),T+=3)}d.addGroup(p,T,0),p+=T}function x(y){const R=g,T=new Xt,P=new B;let D=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let k=1;k<=n;k++)h.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const A=g;for(let k=0;k<=n;k++){const W=k/n*l+o,j=Math.cos(W),$=Math.sin(W);P.x=w*$,P.y=m*S,P.z=w*j,h.push(P.x,P.y,P.z),u.push(0,S,0),T.x=j*.5+.5,T.y=$*.5*S+.5,f.push(T.x,T.y),g++}for(let k=0;k<n;k++){const I=R+k,W=A+k;y===!0?c.push(W,W+1,I):c.push(W+1,W,I),D+=3}d.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ye extends Dt{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ye(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends Pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),d(i),c(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new B,y=new B,R=new B;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],y),f(e[T+2],R),l(x,y,R,M)}function l(M,x,y,R){const T=R+1,P=[];for(let D=0;D<=T;D++){P[D]=[];const w=M.clone().lerp(y,D/T),S=x.clone().lerp(y,D/T),A=T-D;for(let k=0;k<=A;k++)k===0&&D===T?P[D][k]=w:P[D][k]=w.clone().lerp(S,k/A)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){const S=Math.floor(w/2);w%2===0?(u(P[D][S+1]),u(P[D+1][S]),u(P[D][S])):(u(P[D][S+1]),u(P[D+1][S+1]),u(P[D+1][S]))}}function d(M){const x=new B;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(M),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function c(){const M=new B;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const y=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;r.push(y,1-R)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const x=r[M+0],y=r[M+2],R=r[M+4],T=Math.max(x,y,R),P=Math.min(x,y,R);T>.9&&P<.1&&(x<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),R<.2&&(r[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const M=new B,x=new B,y=new B,R=new B,T=new Xt,P=new Xt,D=new Xt;for(let w=0,S=0;w<s.length;w+=9,S+=6){M.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),T.set(r[S+0],r[S+1]),P.set(r[S+2],r[S+3]),D.set(r[S+4],r[S+5]),R.copy(M).add(x).add(y).divideScalar(3);const A=m(R);v(T,S+0,M,A),v(P,S+2,x,A),v(D,S+4,y,A)}}function v(M,x,y,R){R<0&&M.x===1&&(r[x]=M.x-1),y.x===0&&y.z===0&&(r[x]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.vertices,t.indices,t.radius,t.details)}}class wi extends Oo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wi(t.radius,t.detail)}}class Dn extends Pe{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],d=[],c=[];let h=t;const u=(e-t)/n,f=new B,g=new Xt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*r;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),d.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}h+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,x=M,y=M+i+1,R=M+i+2,T=M+1;o.push(x,y,T),o.push(y,R,T)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Go extends Pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let d=0;const c=[],h=new B,u=new B,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const T=R/e;h.x=-t*Math.cos(n+T*s)*Math.sin(r+x*o),h.y=t*Math.cos(r+x*o),h.z=t*Math.sin(n+T*s)*Math.sin(r+x*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(T+y,1-x),M.push(d++)}c.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const x=c[p][M+1],y=c[p][M],R=c[p+1][M],T=c[p+1][M+1];(p!==0||r>0)&&f.push(x,y,T),(p!==i-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends Pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],d=[],c=new B,h=new B,u=new B;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),u.subVectors(h,c).normalize(),l.push(u.x,u.y,u.z),d.push(g/n),d.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,M=(n+1)*f+g;r.push(v,m,M),r.push(m,p,M)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ee extends zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zl extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hm extends Zl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const za=new fe,Jr=new B,Qr=new B;class um{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Jr.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jr),Qr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qr),e.updateMatrixWorld(),za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fm extends um{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tl extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new fm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Do}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Do);const Oi=160,Ln=Oi/2,Ao=.55,Ro=2,Na=1,js=4,Ps=5,pm=600,Kl=4,mm="lego_ninjago_spinjitzu_surge_save_v1",ue={kai:{id:"kai",name:"凯 (Kai)",title:"烈焰火之忍者",element:"fire",initialSkill:"flame_slash",color:"#e63946",accentColor:"#ffb703",visorColor:"#1d1e22",weaponType:"katana",baseHp:120,baseSpeed:7.4,baseDamage:1.05,passiveName:"赤焰斗志",passiveDesc:"暴击率 +8%，火焰与连携爆伤提高 15%。",spinjitzuName:"烈焰旋风斩",spinjitzuDesc:"化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。"},jay:{id:"jay",name:"杰 (Jay)",title:"疾电雷之忍者",element:"lightning",initialSkill:"thunder_shuriken",color:"#2563eb",accentColor:"#fde047",visorColor:"#0f172a",weaponType:"nunchaku",baseHp:105,baseSpeed:8.1,baseDamage:1,passiveName:"疾电身法",passiveDesc:"基础移速 +10%，瞬步冷却缩短 15%。",spinjitzuName:"雷霆暴走旋风",spinjitzuDesc:"释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。"},zane:{id:"zane",name:"赞 (Zane)",title:"极寒冰之忍者",element:"ice",initialSkill:"frost_shuriken",color:"#f1f5f9",accentColor:"#38bdf8",visorColor:"#0ea5e9",weaponType:"shuriken",baseHp:110,baseSpeed:7.3,baseDamage:1,passiveName:"钛合金核心",passiveDesc:"自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。",spinjitzuName:"极寒冰晶旋风",spinjitzuDesc:"掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。"},cole:{id:"cole",name:"寇 (Cole)",title:"磐石土之忍者",element:"earth",initialSkill:"earth_hammer",color:"#27272a",accentColor:"#f59e0b",visorColor:"#f97316",weaponType:"scythe",baseHp:150,baseSpeed:6.9,baseDamage:1.12,passiveName:"大地体魄",passiveDesc:"初始生命 +30，重击击退效果与近战范围 +15%。",spinjitzuName:"碎岩震荡旋风",spinjitzuDesc:"厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。"},lloyd:{id:"lloyd",name:"劳埃德 (Lloyd)",title:"传奇绿色能量忍者",element:"energy",initialSkill:"green_orb",color:"#16a34a",accentColor:"#facc15",visorColor:"#14532d",weaponType:"dao",baseHp:125,baseSpeed:7.6,baseDamage:1.1,passiveName:"终极之子",passiveDesc:"全伤害 +10%，经验宝石吸取收益 +15%。",spinjitzuName:"黄金神龙旋风",spinjitzuDesc:"绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。"}},gm=[ue.kai,ue.jay,ue.zane,ue.cole,ue.lloyd],ae={flame_slash:{id:"flame_slash",name:"烈焰斩",element:"fire",color:"#ff5722",iconLabel:"炎",description:"向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。",lv5Name:"阳炎双极斩 [黄金终阶]",lv5Description:"360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。",baseCooldown:1.15,baseDamage:26,range:4.4,projectileCount:1,tag:"近战扇形 · 灼烧"},thunder_shuriken:{id:"thunder_shuriken",name:"雷电手里剑",element:"lightning",color:"#3b82f6",iconLabel:"雷",description:"朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。",lv5Name:"天雷连锁阵 [黄金终阶]",lv5Description:"齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。",baseCooldown:.95,baseDamage:20,range:13.5,projectileCount:2,tag:"远程弹射 · 感电"},frost_shuriken:{id:"frost_shuriken",name:"寒冰飞镖",element:"ice",color:"#38bdf8",iconLabel:"冰",description:"发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。",lv5Name:"绝对零度星环 [黄金终阶]",lv5Description:"发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。",baseCooldown:1.05,baseDamage:19,range:12.5,projectileCount:3,tag:"散射控制 · 冰霜"},earth_hammer:{id:"earth_hammer",name:"大地重锤",element:"earth",color:"#d97706",iconLabel:"岩",description:"朝周围重砸引发范围地震波，击退敌群并造成高额钝击。",lv5Name:"崩山地震波 [黄金终阶]",lv5Description:"连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。",baseCooldown:1.75,baseDamage:36,range:4.8,projectileCount:1,tag:"范围重击 · 击退"},green_orb:{id:"green_orb",name:"绿能灵球",element:"energy",color:"#22c55e",iconLabel:"能",description:"生成环绕自身的绿能光球，自动穿透撞击附近敌群。",lv5Name:"神龙圣域卫星 [黄金终阶]",lv5Description:"5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。",baseCooldown:1.4,baseDamage:22,range:5.5,projectileCount:2,tag:"环绕护体 · 穿透"},cyclone_chain:{id:"cyclone_chain",name:"旋风锁链",element:"wind",color:"#10b981",iconLabel:"风",description:"挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。",lv5Name:"疾风龙卷涡流 [黄金终阶]",lv5Description:"形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。",baseCooldown:1.35,baseDamage:21,range:5.4,projectileCount:1,tag:"旋风聚怪 · 切割"},water_shield:{id:"water_shield",name:"水流护盾",element:"water",color:"#06b6d4",iconLabel:"水",description:"定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。",lv5Name:"沧海潮汐壁垒 [黄金终阶]",lv5Description:"护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。",baseCooldown:3,baseDamage:24,range:5,projectileCount:1,tag:"护盾回复 · 击退"},gold_kunai:{id:"gold_kunai",name:"黄金苦无",element:"gold",color:"#fbbf24",iconLabel:"金",description:"自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。",lv5Name:"大师神兵雨 [黄金终阶]",lv5Description:"高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。",baseCooldown:.72,baseDamage:20,range:14.5,projectileCount:2,tag:"自动锁敌 · 高暴"}},Jl=Object.values(ae),kn={overload_blast:{id:"overload_blast",name:"过载爆炎",elements:["fire","lightning"],skillsHint:["flame_slash","thunder_shuriken"],color:"#ff6b35",description:"火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！",cooldown:.65,baseDamage:56,radius:4.5},superconduct_storm:{id:"superconduct_storm",name:"超导霜雷",elements:["ice","lightning"],skillsHint:["frost_shuriken","thunder_shuriken"],color:"#60a5fa",description:"冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。",cooldown:.75,baseDamage:50,radius:5},quake_pull:{id:"quake_pull",name:"聚怪震地",elements:["earth","wind"],skillsHint:["earth_hammer","cyclone_chain"],color:"#eab308",description:"疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。",cooldown:.9,baseDamage:62,radius:5.4},melt_steam:{id:"melt_steam",name:"融化蒸汽波",elements:["fire","ice"],skillsHint:["flame_slash","frost_shuriken"],color:"#fb7185",description:"极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。",cooldown:.7,baseDamage:60,radius:4.6},golden_barrage:{id:"golden_barrage",name:"黄金齐射",elements:["gold","energy"],skillsHint:["gold_kunai","green_orb"],color:"#fde047",description:"黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。",cooldown:.85,baseDamage:54,radius:6},tide_counter:{id:"tide_counter",name:"蓄浪反击",elements:["water","lightning"],skillsHint:["water_shield","thunder_shuriken"],color:"#22d3ee",description:"水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。",cooldown:.8,baseDamage:58,radius:5.5}},tn=Object.values(kn),Ho={twin_echo:{id:"twin_echo",name:"双生回响卷轴",color:"#a855f7",description:"所有武器技能冷却缩减 12%，每层额外提高触发频率。",maxStacks:3},magnet_amp:{id:"magnet_amp",name:"聚宝磁力核心",color:"#38bdf8",description:"拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。",maxStacks:3},wind_step:{id:"wind_step",name:"神行疾风步",color:"#34d399",description:"移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。",maxStacks:3},crit_art:{id:"crit_art",name:"黄金秘传剑意",color:"#facc15",description:"暴击率 +10%，暴击伤害额外 +20%。",maxStacks:3},elem_overload:{id:"elem_overload",name:"元素共鸣核心",color:"#f97316",description:"全元素伤害 +12%，且元素连携爆发伤害提升 25%。",maxStacks:3},shield_regen:{id:"shield_regen",name:"磐石护盾法阵",color:"#06b6d4",description:"护盾上限 +25，每秒自动恢复 2.5 点护盾。",maxStacks:3},spin_extend:{id:"spin_extend",name:"旋风永动秘诀",color:"#ec4899",description:"旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。",maxStacks:3},reroll_blessing:{id:"reroll_blessing",name:"吴大师的赐福",color:"#eab308",description:"立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。",maxStacks:3}},vm=Object.values(Ho),Mi={gold_titan:{id:"gold_titan",name:"黄金机械泰坦",subtitle:"第5格重装机甲援护",color:"#f59e0b",description:"定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。",cooldown:11,duration:5.5},element_dragon:{id:"element_dragon",name:"四元素神龙",subtitle:"第5格空中巡航龙息",color:"#22c55e",description:"神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。",cooldown:9.5,duration:5},bounty_barrage:{id:"bounty_barrage",name:"命运赏金号炮击",subtitle:"第5格浮空战舰轰炸",color:"#ef4444",description:"呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。",cooldown:10,duration:3.5},spinjitzu_turret:{id:"spinjitzu_turret",name:"乐高旋转炮台",subtitle:"第5格自动火力矩阵",color:"#3b82f6",description:"在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。",cooldown:8.5,duration:6},wu_lantern:{id:"wu_lantern",name:"吴大师圣光灯笼",subtitle:"第5格守护与净化结界",color:"#fde047",description:"持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。",cooldown:10,duration:5}},Ql=Object.values(Mi),Si=[{id:"dojo_plaza",name:"旋风道场广场",subtitle:"安全起点 · 吴大师修道院",themeColor:"#f59e0b",groundColor:"#3f3b36",minX:-24,maxX:24,minZ:-24,maxZ:24,dangerLevel:1,description:"红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。"},{id:"sakura_alley",name:"樱花灯笼巷",subtitle:"北部街区 · 元素神坛所在",themeColor:"#f472b6",groundColor:"#312b38",minX:-80,maxX:80,minZ:-80,maxZ:-24,dangerLevel:2,description:"飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。"},{id:"forge_quarter",name:"凯氏铁匠坊",subtitle:"西部街区 · 炽热熔炉所在",themeColor:"#ef4444",groundColor:"#382926",minX:-80,maxX:-24,minZ:-24,maxZ:24,dangerLevel:3,description:"火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。"},{id:"bell_courtyard",name:"翡翠钟楼台",subtitle:"东部街区 · 古钟守卫所在",themeColor:"#10b981",groundColor:"#253530",minX:24,maxX:80,minZ:-24,maxZ:24,dangerLevel:3,description:"青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。"},{id:"noodle_market",name:"陈大师面馆街",subtitle:"西南街区 · 补给镖车起点",themeColor:"#fb923c",groundColor:"#3a3026",minX:-80,maxX:0,minZ:24,maxZ:80,dangerLevel:2,description:"热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。"},{id:"ninjago_harbor",name:"幻影旧港湾",subtitle:"东南街区 · 港湾灯塔所在",themeColor:"#38bdf8",groundColor:"#22313f",minX:0,maxX:80,minZ:24,maxZ:80,dangerLevel:4,description:"海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。"}],En=[{id:"fac_altar",type:"altar_hold",name:"元素神坛净化",zoneId:"sakura_alley",zoneName:"樱花灯笼巷",x:0,z:-54,radius:7.5,target:12,duration:12,rewardDesc:"完成立刻全员回血 + 召唤援护补给卡",color:"#f472b6"},{id:"fac_cart",type:"escort_cart",name:"面条补给车护送",zoneId:"noodle_market",zoneName:"陈大师面馆街",x:-48,z:54,radius:7,target:100,duration:20,rewardDesc:"护送抵达道场南门，爆出大量 Studs 与经验块",color:"#fb923c"},{id:"fac_forge",type:"forge_purge",name:"铁匠熔炉净化",zoneId:"forge_quarter",zoneName:"凯氏铁匠坊",x:-54,z:2,radius:8,target:1,duration:30,rewardDesc:"击破熔炉守卫精英，永久强化武器伤害并掉落金币雨",color:"#ef4444"},{id:"fac_bell",type:"bell_guardian",name:"翡翠古钟充能",zoneId:"bell_courtyard",zoneName:"翡翠钟楼台",x:54,z:2,radius:7.5,target:10,duration:10,rewardDesc:"古钟鸣响震晕全场敌人，并解锁/升级第5格援护",color:"#10b981"},{id:"fac_beacon",type:"harbor_beacon",name:"旧港灯塔点火",zoneId:"ninjago_harbor",zoneName:"幻影旧港湾",x:48,z:54,radius:7.5,target:10,duration:10,rewardDesc:"点亮灯塔触发全屏赏金炮击清场并获得大量 Studs",color:"#38bdf8"}],ge={boss_samukai:{kind:"boss_samukai",name:"萨穆凯 (Samukai)",title:"血雷四臂战将",spawnTimeSec:180,baseHp:6200,speed:5.4,damage:32,radius:1.65,color:"#e2e8f0",accentColor:"#ef4444",skillsDesc:"血雷跃空砸地 · 血雷图腾减伤阵 · 全屏血雷天罚(需闪避) · 猩红雷暴狂暴"},boss_pythor:{kind:"boss_pythor",name:"派梭 (Pythor)",title:"蛇怪大将军",spawnTimeSec:360,baseHp:5600,speed:4.9,damage:32,radius:1.65,color:"#7c3aed",accentColor:"#a3e635",skillsDesc:"毒液扇形弹幕、隐身突袭与蛇怪大军围剿"},boss_garmadon:{kind:"boss_garmadon",name:"加满都魔王 (Lord Garmadon)",title:"暗影四臂霸主",spawnTimeSec:600,baseHp:11500,speed:5.1,damage:42,radius:1.95,color:"#18181b",accentColor:"#a855f7",skillsDesc:"暗影冲击波、四武器毁灭旋风与暗影精英召唤"}},si={enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1},_m={standard:{name:"标准忍者",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1},hard:{name:"大师炼狱",enemyHpMult:1.45,enemyDamageMult:1.35,enemySpeedMult:1.12,spawnRateMult:1.25,studsMult:1.5},custom:{name:"自定义",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1}};function Ni(a,t){if(a!=="custom")return _m[a];const e=t??si,i=Math.max(.5,Math.min(3,e.enemyHpMult)),n=Math.max(.5,Math.min(3,e.enemyDamageMult)),s=Math.max(.7,Math.min(1.8,e.enemySpeedMult)),r=Math.max(.5,Math.min(2.5,e.spawnRateMult)),o=i*.32+n*.3+s*.16+r*.22,l=Math.max(.5,Math.min(2.5,Number(o.toFixed(2))));return{name:"自定义",enemyHpMult:i,enemyDamageMult:n,enemySpeedMult:s,spawnRateMult:r,studsMult:l}}const ii={hp:{id:"hp",name:"铁骨体魄",description:"每级永久增加所有忍者初始最大生命值。",maxLevel:8,baseCost:60,costStep:50,bonusPerLevel:15,unit:"HP"},attack:{id:"attack",name:"黄金武器锻造",description:"每级永久提升全技能与连携伤害倍率。",maxLevel:8,baseCost:80,costStep:65,bonusPerLevel:6,unit:"%"},magnet:{id:"magnet",name:"旋风引力场",description:"每级永久扩大经验方块与 Studs 拾取半径。",maxLevel:6,baseCost:50,costStep:45,bonusPerLevel:.75,unit:"m"},speed:{id:"speed",name:"忍者疾行术",description:"每级永久提高基础移动速度。",maxLevel:6,baseCost:70,costStep:55,bonusPerLevel:4,unit:"%"},revive:{id:"revive",name:"吴大师的不屈契约",description:"每级提供 1 次局内免费原地复活并震退周围敌人。",maxLevel:2,baseCost:300,costStep:450,bonusPerLevel:1,unit:"次"}},xm=Object.values(ii),He={skeleton:"骷髅战士",serpentine:"蛇怪游击兵",stone_charger:"石甲冲锋怪",bone_archer:"白骨弓箭手",shadow_elite:"暗影精英",treasure_goblin:"黄金盗宝骷髅",blood_totem:"血雷图腾",boss_samukai:"萨穆凯 (Samukai)",boss_pythor:"派梭 (Pythor)",boss_garmadon:"加满都魔王 (Lord Garmadon)"},tc={sfxVolume:.7,bgmVolume:.45,showDamageNumbers:!0,screenShake:!0,cameraDistance:1,quality:"high",showTouchControls:"auto",flowDirectorEnabled:!0,cinematicsEnabled:!0},Fa=["intro_kai","intro_jay","intro_zane","intro_cole","intro_lloyd","boss_samukai","boss_pythor","boss_garmadon","victory_kai","victory_jay","victory_zane","victory_cole","victory_lloyd"],ai={dojo_plaza:{x:0,z:14},sakura_alley:{x:0,z:-43},forge_quarter:{x:-45,z:2},bell_courtyard:{x:45,z:2},noodle_market:{x:-38,z:50},ninjago_harbor:{x:42,z:46}};function Xn(a,t,e=0){const i=ue[a],n=ai[t]??ai.dojo_plaza;return{slotId:`intro_${a}`,kind:"intro",label:`${i.name.split(" ")[0]} · 出场`,badge:"英雄登场 · SPINJITZU",title:i.name,subtitle:`${i.title} · ${i.spinjitzuName}`,accentColor:i.accentColor,ninjaId:a,defaultZoneId:t,defaultPos:{...n},fallbackFile:"intro_default",startPreset:{yaw:.52+e,pitch:.14,distance:9.2,heightOffset:1.05,lateralOffset:-.6,actorFacing:.18,pose:"spinjitzu"},endPreset:{yaw:-.22+e,pitch:.18,distance:4.9,heightOffset:1.15,lateralOffset:.35,actorFacing:0,pose:"dash"}}}function jn(a,t){const e=ue[a],i=ai[t]??ai.dojo_plaza;return{slotId:`victory_${a}`,kind:"victory",label:`${e.name.split(" ")[0]} · 胜利`,badge:"决战凯旋 · VICTORY",title:`${e.name} 守护幻影忍者城！`,subtitle:`${e.title} · 旋风电涌终极胜利`,accentColor:"#fbbf24",ninjaId:a,defaultZoneId:t,defaultPos:{...i},fallbackFile:"victory_default",startPreset:{yaw:-.65,pitch:.16,distance:5.4,heightOffset:1.1,lateralOffset:.4,actorFacing:.1,pose:"victory"},endPreset:{yaw:.15,pitch:.24,distance:7.4,heightOffset:1.45,lateralOffset:0,actorFacing:0,pose:"victory"}}}const Ee={intro_kai:Xn("kai","forge_quarter",0),intro_jay:Xn("jay","noodle_market",.12),intro_zane:Xn("zane","ninjago_harbor",-.15),intro_cole:Xn("cole","bell_courtyard",.1),intro_lloyd:Xn("lloyd","dojo_plaza",0),boss_samukai:{slotId:"boss_samukai",kind:"boss_intro",label:"萨穆凯 · Boss登场",badge:"警告 · 阶段霸主降临",title:ge.boss_samukai.name,subtitle:`${ge.boss_samukai.title} · ${ge.boss_samukai.skillsDesc}`,accentColor:"#ef4444",bossKind:"boss_samukai",defaultZoneId:"forge_quarter",defaultPos:{...ai.forge_quarter},startPreset:{yaw:.65,pitch:.08,distance:8.6,heightOffset:1.25,lateralOffset:.4,actorFacing:.2,pose:"boss_roar"},endPreset:{yaw:-.18,pitch:.05,distance:5.4,heightOffset:1.6,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_pythor:{slotId:"boss_pythor",kind:"boss_intro",label:"派梭 · Boss登场",badge:"警告 · 蛇怪统帅突袭",title:ge.boss_pythor.name,subtitle:`${ge.boss_pythor.title} · ${ge.boss_pythor.skillsDesc}`,accentColor:"#a855f7",bossKind:"boss_pythor",defaultZoneId:"sakura_alley",defaultPos:{...ai.sakura_alley},startPreset:{yaw:-.7,pitch:.1,distance:8.8,heightOffset:1.35,lateralOffset:-.5,actorFacing:-.25,pose:"boss_roar"},endPreset:{yaw:.12,pitch:.06,distance:5.5,heightOffset:1.65,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_garmadon:{slotId:"boss_garmadon",kind:"boss_intro",label:"加满都 · 终极Boss",badge:"终极决战 · 暗影四臂降临",title:ge.boss_garmadon.name,subtitle:`${ge.boss_garmadon.title} · ${ge.boss_garmadon.skillsDesc}`,accentColor:"#c084fc",bossKind:"boss_garmadon",defaultZoneId:"dojo_plaza",defaultPos:{...ai.dojo_plaza},startPreset:{yaw:.45,pitch:.04,distance:9.8,heightOffset:1.45,lateralOffset:0,actorFacing:.1,pose:"boss_roar"},endPreset:{yaw:.02,pitch:.03,distance:5.9,heightOffset:1.85,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},victory_kai:jn("kai","dojo_plaza"),victory_jay:jn("jay","dojo_plaza"),victory_zane:jn("zane","ninjago_harbor"),victory_cole:jn("cole","bell_courtyard"),victory_lloyd:jn("lloyd","sakura_alley")},Ds={studs:0,talents:{hp:0,attack:0,magnet:0,speed:0,revive:0},customDifficulty:{...si},records:{boss_10m:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},endless:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0}}};function Po(a,t){const e=ii[a];return e.baseCost+t*e.costStep}const it={C3:130.81,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},el=[it.E5,0,it.G5,it.E5,it.D5,it.C5,it.D5,0,it.A4,it.C5,it.D5,it.E5,it.G5,0,it.E5,it.D5,it.C5,it.D5,it.E5,it.G5,it.A5,0,it.G5,it.E5,it.D5,it.E5,it.C5,it.A4,it.G4,0,it.A4,it.C5],Mm=[it.C3,0,0,0,it.G3,0,0,0,it.A3,0,0,0,it.G3,0,it.A3,0,it.C3,0,0,0,it.A3,0,0,0,it.G3,0,0,0,it.C3,0,it.G3,0];class ym{constructor(){_(this,"ctx",null);_(this,"compressor",null);_(this,"sfxGain",null);_(this,"bgmGain",null);_(this,"noiseBuffer",null);_(this,"sfxVolume",.7);_(this,"bgmVolume",.45);_(this,"paused",!1);_(this,"bgmRunning",!1);_(this,"bgmTimerId",null);_(this,"bgmStep",0);_(this,"nextNoteTime",0);_(this,"lowHpWarningActive",!1);_(this,"lowHpTimerId",null);_(this,"lastSfxTime",{});_(this,"disposed",!1);_(this,"handleFirstInteraction",()=>{this.ensureContext()});typeof window<"u"&&(window.addEventListener("pointerdown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("keydown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("touchstart",this.handleFirstInteraction,{passive:!0}))}applySettings(t){this.sfxVolume=Math.max(0,Math.min(1,t.sfxVolume)),this.bgmVolume=Math.max(0,Math.min(1,t.bgmVolume)),this.syncGains()}setPaused(t){this.paused=t,this.syncGains(),t?this.stopHeartbeatTimer():this.lowHpWarningActive&&this.startHeartbeatTimer()}setLowHpWarning(t){this.lowHpWarningActive!==t&&(this.lowHpWarningActive=t,t&&!this.paused&&!this.disposed?this.startHeartbeatTimer():this.stopHeartbeatTimer())}startBgm(){if(this.disposed||this.bgmRunning)return;this.bgmRunning=!0;const t=this.ensureContext();t&&(this.nextNoteTime=t.currentTime+.05),this.bgmTimerId=window.setInterval(()=>this.scheduleBgmLookahead(),50)}stopBgm(){this.bgmRunning=!1,this.bgmTimerId!==null&&(window.clearInterval(this.bgmTimerId),this.bgmTimerId=null)}playSfx(t){if(this.disposed||this.sfxVolume<=.005)return;const e=this.ensureContext();if(!e||!this.sfxGain)return;e.state==="suspended"&&e.resume();const i=performance.now(),n=this.getThrottleMs(t);if(n>0){const r=this.lastSfxTime[t]??0;if(i-r<n)return;this.lastSfxTime[t]=i}const s=e.currentTime;switch(t){case"brick_break":this.playBrickBreak(e,s);break;case"stud_pickup":this.playStudPickup(e,s);break;case"xp_pickup":this.playXpPickup(e,s);break;case"hit":this.playHit(e,s,!1);break;case"crit":this.playHit(e,s,!0);break;case"synergy":this.playSynergy(e,s);break;case"dash":this.playDash(e,s);break;case"spinjitzu":this.playSpinjitzu(e,s);break;case"levelup":this.playLevelUp(e,s);break;case"upgrade_pick":this.playUpgradePick(e,s);break;case"boss_spawn":this.playBossSpawn(e,s);break;case"facility_start":this.playFacilityStart(e,s);break;case"facility_done":this.playFacilityDone(e,s);break;case"hurt":this.playHurt(e,s);break;case"shield_hit":this.playShieldHit(e,s);break;case"revive":this.playRevive(e,s);break;case"second_wind":this.playSecondWind(e,s);break;case"magnet_pickup":this.playMagnetPickup(e,s);break;case"heal_pickup":this.playHealPickup(e,s);break;case"frenzy_pickup":this.playFrenzyPickup(e,s);break;case"tide_warn":this.playTideWarn(e,s);break;case"goblin_spawn":this.playGoblinSpawn(e,s);break;case"dodge_warn":this.playDodgeWarn(e,s);break;case"blood_thunder":this.playBloodThunder(e,s);break;case"perfect_dodge":this.playPerfectDodge(e,s);break;case"totem_break":this.playTotemBreak(e,s);break;case"victory":this.playVictory(e,s);break;case"gameover":this.playGameOver(e,s);break;case"ui_click":default:this.playUiClick(e,s);break}}dispose(){this.disposed=!0,this.lowHpWarningActive=!1,this.stopHeartbeatTimer(),this.stopBgm(),typeof window<"u"&&(window.removeEventListener("pointerdown",this.handleFirstInteraction),window.removeEventListener("keydown",this.handleFirstInteraction),window.removeEventListener("touchstart",this.handleFirstInteraction)),this.ctx&&(this.ctx.close(),this.ctx=null),this.compressor=null,this.sfxGain=null,this.bgmGain=null,this.noiseBuffer=null}ensureContext(){if(this.disposed)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.12,this.compressor.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.compressor),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.getEffectiveBgmVolume(),this.bgmGain.connect(this.compressor),this.noiseBuffer=this.createNoiseBuffer(this.ctx)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getEffectiveBgmVolume(){const t=this.paused?.28:1;return this.bgmVolume*.42*t}syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,t,.03),this.bgmGain&&this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(),t,.08)}createNoiseBuffer(t){const e=t.sampleRate,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;return i}getThrottleMs(t){switch(t){case"hit":return 42;case"crit":return 48;case"brick_break":return 45;case"xp_pickup":return 38;case"stud_pickup":return 45;default:return 0}}scheduleBgmLookahead(){if(!this.bgmRunning||this.disposed)return;const t=this.ctx;if(!t||t.state!=="running"||!this.bgmGain||this.bgmVolume<=.005)return;const e=.145,i=.18;for(this.nextNoteTime<t.currentTime&&(this.nextNoteTime=t.currentTime+.03);this.nextNoteTime<t.currentTime+i;)this.scheduleBgmStep(t,this.bgmStep,this.nextNoteTime),this.nextNoteTime+=e,this.bgmStep=(this.bgmStep+1)%el.length}scheduleBgmStep(t,e,i){if(!this.bgmGain)return;const n=el[e];n>0&&this.playPluckNote(t,this.bgmGain,n,i,.24,.26);const s=Mm[e];if(s>0){const o=t.createOscillator(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(s,i),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.22,i+.03),l.gain.exponentialRampToValueAtTime(.001,i+.55),o.connect(l),l.connect(this.bgmGain),o.start(i),o.stop(i+.58)}const r=e%8;r===0?this.playTaikoHit(t,this.bgmGain,i,.28,105,42):r===4?this.playTaikoHit(t,this.bgmGain,i,.18,92,46):(r===2||r===6)&&this.playWoodblock(t,this.bgmGain,i,r===2?780:940,.11)}playPluckNote(t,e,i,n,s,r){const o=t.createOscillator(),l=t.createOscillator(),d=t.createBiquadFilter(),c=t.createGain();o.type="triangle",o.frequency.setValueAtTime(i,n),l.type="sine",l.frequency.setValueAtTime(i*2,n),d.type="lowpass",d.frequency.setValueAtTime(i*4.5,n),d.frequency.exponentialRampToValueAtTime(i*1.4,n+s),c.gain.setValueAtTime(.001,n),c.gain.linearRampToValueAtTime(r,n+.01),c.gain.exponentialRampToValueAtTime(.001,n+s);const h=t.createGain();h.gain.value=.25,o.connect(d),l.connect(h),h.connect(d),d.connect(c),c.connect(e),o.start(n),l.start(n),o.stop(n+s+.02),l.stop(n+s+.02)}playTaikoHit(t,e,i,n,s,r){const o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(s,i),o.frequency.exponentialRampToValueAtTime(r,i+.14),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(n,i+.008),l.gain.exponentialRampToValueAtTime(.001,i+.22),o.connect(l),l.connect(e),o.start(i),o.stop(i+.24)}playWoodblock(t,e,i,n,s){const r=t.createOscillator(),o=t.createGain();r.type="sine",r.frequency.setValueAtTime(n,i),r.frequency.exponentialRampToValueAtTime(n*.85,i+.045),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(s,i+.003),o.gain.exponentialRampToValueAtTime(.001,i+.06),r.connect(o),o.connect(e),r.start(i),r.stop(i+.07)}playBrickBreak(t,e){if(!this.sfxGain)return;const i=[1180,1520,860];for(let n=0;n<i.length;n++){const s=n*.028,r=.92+Math.random()*.16,o=t.createOscillator(),l=t.createGain();o.type="square",o.frequency.setValueAtTime(i[n]*r,e+s),o.frequency.exponentialRampToValueAtTime(i[n]*.55*r,e+s+.045),l.gain.setValueAtTime(.11,e+s),l.gain.exponentialRampToValueAtTime(.001,e+s+.055),o.connect(l),l.connect(this.sfxGain),o.start(e+s),o.stop(e+s+.06)}this.playNoiseBurst(t,e,.07,2200,.12)}playStudPickup(t,e){if(!this.sfxGain)return;const i=.98+Math.random()*.05;this.playTone(t,this.sfxGain,"sine",1318.5*i,1318.5*i,e,.065,.16),this.playTone(t,this.sfxGain,"triangle",1760*i,1975.5*i,e+.04,.11,.14)}playXpPickup(t,e){if(!this.sfxGain)return;const i=.95+Math.random()*.12;this.playTone(t,this.sfxGain,"sine",784*i,1174*i,e,.07,.11)}playHit(t,e,i){if(!this.sfxGain)return;const n=.93+Math.random()*.14;i?(this.playTone(t,this.sfxGain,"sawtooth",620*n,1180*n,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",260*n,95,e,.08,.18)):this.playTone(t,this.sfxGain,"triangle",240*n,85,e,.065,.14)}playSynergy(t,e){if(!this.sfxGain)return;[it.C5,it.E5,it.G5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.03,.24,.15)}),this.playNoiseBurst(t,e,.18,1200,.16)}playDash(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.16,1800,380,.22),this.playTone(t,this.sfxGain,"sine",420,180,e,.12,.12))}playSpinjitzu(t,e){if(!this.sfxGain)return;this.playNoiseSweep(t,e,.42,420,2200,.24),[it.C5,it.D5,it.G5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.06,e+s*.05,.2,.11)})}playLevelUp(t,e){if(!this.sfxGain)return;[it.C5,it.D5,it.E5,it.G5,it.A5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.055,.22,.16)})}playUpgradePick(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"triangle",it.E5,it.E5,e,.08,.18),this.playTone(t,this.sfxGain,"triangle",it.A5,it.C6,e+.055,.15,.18))}playBossSpawn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.45,130,38),this.playTaikoHit(t,this.sfxGain,e+.22,.48,120,36),this.playTone(t,this.sfxGain,"sawtooth",146.83,138.59,e+.1,.65,.18),this.playTone(t,this.sfxGain,"sawtooth",220,207.65,e+.1,.65,.14))}playFacilityStart(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",it.D5,it.G5,e,.2,.18),this.playTone(t,this.sfxGain,"triangle",it.A5,it.A5,e+.08,.22,.15))}playFacilityDone(t,e){if(!this.sfxGain)return;[523.25,783.99,1046.5,1567.98].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n,e,.7-s*.1,.14/(s+1))})}playHurt(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",180,52,e,.18,.28),this.playTone(t,this.sfxGain,"triangle",95,42,e,.2,.26),this.playNoiseBurst(t,e,.11,520,.2))}playShieldHit(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",640,920,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",420,310,e+.02,.1,.12))}startHeartbeatTimer(){if(this.lowHpTimerId!==null||this.disposed)return;const t=()=>{if(this.disposed||this.paused||!this.lowHpWarningActive||this.sfxVolume<=.005)return;const e=this.ctx;if(!e||!this.sfxGain||e.state!=="running")return;const i=e.currentTime;this.playTone(e,this.sfxGain,"sine",62,42,i,.13,.13),this.playTone(e,this.sfxGain,"sine",56,38,i+.18,.15,.095)};t(),this.lowHpTimerId=window.setInterval(t,920)}stopHeartbeatTimer(){this.lowHpTimerId!==null&&(window.clearInterval(this.lowHpTimerId),this.lowHpTimerId=null)}playRevive(t,e){if(!this.sfxGain)return;[it.C4,it.G4,it.C5,it.E5,it.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.02,e+s*.07,.4,.16)})}playSecondWind(t,e){if(!this.sfxGain)return;this.playTaikoHit(t,this.sfxGain,e,.5,110,34),[it.C4,it.E4,it.G4,it.C5,it.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.05,.45,.18)})}playMagnetPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",280,1120,e,.28,.2),this.playTone(t,this.sfxGain,"triangle",420,1480,e+.05,.25,.16))}playHealPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",it.G4,it.C5,e,.2,.18),this.playTone(t,this.sfxGain,"sine",it.E5,it.G5,e+.08,.28,.16))}playFrenzyPickup(t,e){if(!this.sfxGain)return;[it.E5,it.G5,it.A5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.05,e+s*.045,.14,.12)})}playTideWarn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.42,105,36),this.playTaikoHit(t,this.sfxGain,e+.24,.44,98,34))}playGoblinSpawn(t,e){if(!this.sfxGain)return;[1180,1480,1760].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.08,e+s*.065,.11,.15)})}playDodgeWarn(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"square",880,1320,e,.11,.14),this.playTone(t,this.sfxGain,"square",980,1520,e+.16,.12,.16),this.playTone(t,this.sfxGain,"triangle",1320,1760,e+.32,.16,.18))}playBloodThunder(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.55,130,32),this.playTone(t,this.sfxGain,"sawtooth",260,48,e,.36,.24),this.playNoiseSweep(t,e,.42,3200,380,.28))}playPerfectDodge(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",920,1480,e,.14,.2),this.playTone(t,this.sfxGain,"triangle",1480,1980,e+.06,.2,.22))}playTotemBreak(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.2,2200,.26),this.playTone(t,this.sfxGain,"triangle",523.25,783.99,e+.04,.22,.22),this.playTone(t,this.sfxGain,"sine",1046.5,1318.5,e+.14,.26,.18))}playVictory(t,e){if(!this.sfxGain)return;const i=[it.C5,it.E5,it.G5,it.A5,it.G5,it.C6];i.forEach((n,s)=>{if(!this.sfxGain)return;const r=s===i.length-1?.55:.16;this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.11,r,.2)})}playGameOver(t,e){if(!this.sfxGain)return;[it.E4,it.D4,it.C4,it.A3].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*.97,e+s*.16,.35,.18)})}playUiClick(t,e){this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",760,1140,e,.04,.12)}playTone(t,e,i,n,s,r,o,l){const d=t.createOscillator(),c=t.createGain();d.type=i,d.frequency.setValueAtTime(n,r),s!==n&&d.frequency.exponentialRampToValueAtTime(Math.max(20,s),r+o),c.gain.setValueAtTime(.001,r),c.gain.linearRampToValueAtTime(l,r+.006),c.gain.exponentialRampToValueAtTime(.001,r+o),d.connect(c),c.connect(e),d.start(r),d.stop(r+o+.02)}playNoiseBurst(t,e,i,n,s){if(!this.noiseBuffer||!this.sfxGain)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(n,e),o.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(.001,e+i),r.connect(o),o.connect(l),l.connect(this.sfxGain),r.start(e),r.stop(e+i+.01)}playNoiseSweep(t,e,i,n,s,r){if(!this.noiseBuffer||!this.sfxGain)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(80,s),e+i),l.Q.value=2;const d=t.createGain();d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(r,e+.02),d.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(l),l.connect(d),d.connect(this.sfxGain),o.start(e),o.stop(e+i+.02)}}const il=["boss_samukai.mp4"];function nl(a){const t=Math.max(0,Math.min(1,a));return 1-Math.pow(1-t,3)}function Ba(a){const t=Math.max(0,Math.min(1,a));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}class bm{constructor(){_(this,"localOverrides",new Map);_(this,"active",!1);_(this,"mode","3d");_(this,"request",null);_(this,"elapsed",0);_(this,"duration",2.8);_(this,"cueTriggered",new Set);_(this,"hooks",null);_(this,"overlay",null);_(this,"sfxVolume",.7)}isActive(){return this.active}getCurrentRequest(){return this.request}setSfxVolume(t){this.sfxVolume=Math.max(0,Math.min(1,t))}setLocalVideoOverride(t,e,i){const n=this.localOverrides.get(t);n&&n.url!==e&&URL.revokeObjectURL(n.url),this.localOverrides.set(t,{url:e,fileName:i})}clearLocalVideoOverride(t){const e=this.localOverrides.get(t);e&&(URL.revokeObjectURL(e.url),this.localOverrides.delete(t))}resolveVideoSource(t){const e=this.localOverrides.get(t);if(e)return{kind:"local_override",src:e.url,fileName:e.fileName};const i=this.findBundledFile(t);if(i)return{kind:"slot_file",src:`./videos/${i}`,fileName:i};const n=Ee[t];if(n?.fallbackFile){const s=this.findBundledFile(n.fallbackFile);if(s)return{kind:"fallback_file",src:`./videos/${s}`,fileName:s}}return{kind:"3d_realtime",src:null,fileName:null}}findBundledFile(t){const e=`${t}.mp4`;if(il.includes(e))return e;const i=`${t}.webm`;return il.includes(i)?i:null}start(t,e,i,n=!1){this.cleanupInternal(),this.active=!0,this.request=t,this.elapsed=0,this.cueTriggered.clear(),this.overlay=e,this.hooks=i;const s=n?{src:null}:this.resolveVideoSource(t.slotId);if(s.src){this.mode="video",e.showVideo(t,s.src,this.sfxVolume,()=>this.finish(!1),()=>{!this.active||!this.request||!this.overlay||this.enterRealtime3D(this.request,this.overlay)},()=>this.skip());return}this.enterRealtime3D(t,e)}enterRealtime3D(t,e){this.mode="3d",this.elapsed=0,this.cueTriggered.clear(),this.duration=t.kind==="intro"?2.8:t.kind==="boss_intro"?3:3.2,e.showLetterbox3D(t,()=>this.skip()),t.kind==="boss_intro"?(this.hooks?.onPlaySfx?.("boss_spawn"),this.hooks?.onScreenShake?.(.75)):t.kind==="victory"?this.hooks?.onPlaySfx?.("victory"):this.hooks?.onPlaySfx?.("spinjitzu")}skip(){this.active&&this.finish(!0)}finish(t){if(!this.active)return;const e=this.hooks;this.cleanupInternal(),e?.onComplete(t)}cleanupInternal(){this.active=!1,this.overlay?.hide(),this.overlay=null,this.hooks=null,this.request=null,this.elapsed=0,this.cueTriggered.clear()}update(t,e,i,n,s){if(!this.active||!this.request||this.mode==="video")return;this.elapsed+=t;const r=Math.min(1,this.elapsed/Math.max(.1,this.duration));this.overlay?.updateProgress(r);const{kind:o,focusX:l,focusZ:d,focusFacing:c,accentColor:h}=this.request;o==="intro"?this.updateIntro3D(r,t,e,i,s,l,d,c,h):o==="boss_intro"?this.updateBossIntro3D(r,t,e,n,s,l,d,c,h):this.updateVictory3D(r,t,e,i,s,l,d,c,h),this.elapsed>=this.duration&&this.finish(!1)}updateIntro3D(t,e,i,n,s,r,o,l,d){if(this.cueTriggered.has("intro_burst")||(this.cueTriggered.add("intro_burst"),s.spawnSkillFx("spinjitzu",{x:r,z:o,radius:3.4,duration:1.1,color:d}),s.spawnBrickBurst(r,o,d,14)),t>=.48&&!this.cueTriggered.has("intro_pose")&&(this.cueTriggered.add("intro_pose"),s.spawnSkillFx("shockwave",{x:r,z:o,radius:4.5,duration:.45,color:d}),this.hooks?.onPlaySfx?.("upgrade_pick")),n){const c=t<.46;n.update(e,c?6.5:0,l,!c&&t<.62,c,d),n.group.position.set(r,c?Math.sin(t*Math.PI*3)*.25:0,o)}if(t<.72){const c=nl(t/.72),h=l+.65-c*.85,u=10.5-c*5.2,f=1.9+Math.sin(c*Math.PI)*.65;i.position.set(r+Math.sin(h)*u,f,o+Math.cos(h)*u),i.lookAt(r,1.05,o)}else{const c=Ba((t-.72)/.28),h=l-.2,u=new B(r+Math.sin(h)*5.3,1.9,o+Math.cos(h)*5.3),f=new B(r,22.68,o+15.66);i.position.lerpVectors(u,f,c),i.lookAt(r,1.05-c*.4,o)}}updateBossIntro3D(t,e,i,n,s,r,o,l,d){this.cueTriggered.has("boss_ring")||(this.cueTriggered.add("boss_ring"),s.spawnSkillFx("warn_circle",{x:r,z:o,radius:5.2,duration:1.5,color:d}),s.spawnBrickBurst(r,o,d,18)),t>=.42&&!this.cueTriggered.has("boss_roar_wave")&&(this.cueTriggered.add("boss_roar_wave"),s.spawnSkillFx("shockwave",{x:r,z:o,radius:6.5,duration:.6,color:d}),this.hooks?.onScreenShake?.(.95)),n&&(n.update(e,4,l,t>.4&&t<.5?.08:0,0,0),n.group.position.set(r,0,o));const c=nl(Math.min(1,t/.8)),h=l+.72-c*1.1,u=10-c*4.4,f=1.65+(t>.8?Ba((t-.8)/.2)*8.5:0);i.position.set(r+Math.sin(h)*u,f,o+Math.cos(h)*u),i.lookAt(r,1.7,o)}updateVictory3D(t,e,i,n,s,r,o,l,d){if(!this.cueTriggered.has("vic_1")&&t>=.05&&(this.cueTriggered.add("vic_1"),s.spawnSkillFx("shockwave",{x:r,z:o,radius:5.5,duration:.75,color:"#fbbf24"}),s.spawnBrickBurst(r,o,"#fbbf24",18)),!this.cueTriggered.has("vic_2")&&t>=.45&&(this.cueTriggered.add("vic_2"),s.spawnBrickBurst(r+2.5,o-1.5,d,16),s.spawnBrickBurst(r-2.5,o-1.5,"#38bdf8",16)),!this.cueTriggered.has("vic_3")&&t>=.72&&(this.cueTriggered.add("vic_3"),s.spawnSkillFx("spinjitzu",{x:r,z:o,radius:3.8,duration:.9,color:"#fbbf24"})),n){n.update(e,0,l,!1,t>.65,"#fbbf24");const g=Math.abs(Math.sin(t*Math.PI*4))*.45;n.group.position.set(r,g,o)}const c=Ba(t),h=l-.6+c*Math.PI*1.45,u=5.2+Math.sin(t*Math.PI)*2.2,f=1.6+c*2.4;i.position.set(r+Math.sin(h)*u,f,o+Math.cos(h)*u),i.lookAt(r,1.15,o)}dispose(){this.cleanupInternal();for(const t of this.localOverrides.values())URL.revokeObjectURL(t.url);this.localOverrides.clear()}}const qs=new Map;function ss(a,t,e,i,n){const s=qs.get(a);if(s)return s;const r=document.createElement("canvas");r.width=t,r.height=e;const o=r.getContext("2d");o&&i(o,t,e);const l=new dm(r);return l.colorSpace=n?.srgb===!1?mi:Be,n?.repeatX||n?.repeatY?(l.wrapS=Kn,l.wrapT=Kn,l.repeat.set(n.repeatX??1,n.repeatY??1)):(l.wrapS=vi,l.wrapT=vi),n?.nearest?l.magFilter=$e:(l.magFilter=Je,l.minFilter=zi),l.needsUpdate=!0,qs.set(a,l),l}function Sm(){for(const a of qs.values())a.dispose();qs.clear()}function Qn(a,t,e,i,n,s){a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+i-s,e),a.quadraticCurveTo(t+i,e,t+i,e+s),a.lineTo(t+i,e+n-s),a.quadraticCurveTo(t+i,e+n,t+i-s,e+n),a.lineTo(t+s,e+n),a.quadraticCurveTo(t,e+n,t,e+n-s),a.lineTo(t,e+s),a.quadraticCurveTo(t,e,t+s,e),a.closePath()}function Em(a){const t=ue[a];return ss(`ninja_face_${a}`,256,128,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,0,i,16),e.fillRect(0,n-14,i,14),e.fillStyle=t.accentColor,e.fillRect(0,22,i,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,34,i,3);const s=104,r=44,o=(i-s)/2,l=44;e.fillStyle="#18181b",Qn(e,o-3,l-3,s+6,r+6,14),e.fill(),e.fillStyle="#ffd43b",Qn(e,o,l,s,r,12),e.fill(),e.fillStyle=t.color,e.beginPath(),e.moveTo(o-4,l+r-12),e.lineTo(o+s*.5,l+r+5),e.lineTo(o+s+4,l+r-12),e.lineTo(o+s+4,l+r+10),e.lineTo(o-4,l+r+10),e.closePath(),e.fill();const d=i/2-22,c=i/2+22,h=l+22;a==="zane"?(e.fillStyle="#0ea5e9",e.beginPath(),e.arc(d,h,8.5,0,Math.PI*2),e.arc(c,h,8.5,0,Math.PI*2),e.fill(),e.fillStyle="#e0f2fe",e.beginPath(),e.arc(d-2,h-2,3.2,0,Math.PI*2),e.arc(c-2,h-2,3.2,0,Math.PI*2),e.fill()):(e.fillStyle="#111827",e.beginPath(),e.arc(d,h,7.5,0,Math.PI*2),e.arc(c,h,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(d-2.3,h-2.5,2.7,0,Math.PI*2),e.arc(c-2.3,h-2.5,2.7,0,Math.PI*2),e.fill()),e.strokeStyle=a==="kai"?"#451a03":a==="lloyd"?"#a16207":"#111827",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),e.moveTo(d-11,h-12),e.lineTo(d+8,h-8),e.moveTo(c+11,h-12),e.lineTo(c-8,h-8),e.stroke(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i/2,29,5,0,Math.PI*2),e.fill()})}function wm(a){const t=ue[a];return ss(`ninja_torso_${a}`,256,256,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle=t.visorColor,e.beginPath(),e.moveTo(i*.25,0),e.lineTo(i*.52,n*.58),e.lineTo(i*.75,0),e.lineTo(i*.62,0),e.lineTo(i*.5,n*.36),e.lineTo(i*.38,0),e.closePath(),e.fill(),e.strokeStyle=t.accentColor,e.lineWidth=6,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.54,n*.58),e.moveTo(i*.7,0),e.lineTo(i*.46,n*.58),e.stroke(),e.fillStyle="#18181b",e.fillRect(0,n*.72,i,n*.16),e.fillStyle=t.accentColor,Qn(e,i*.4,n*.7,i*.2,n*.2,8),e.fill(),e.fillStyle=t.accentColor,e.beginPath(),e.arc(i*.68,n*.38,20,0,Math.PI*2),e.fill(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i*.68,n*.38,12,0,Math.PI*2),e.fill()})}function Tm(a){return ss(`enemy_face_${a}`,256,128,(t,e,i)=>{const n=e/2,s=i/2;if(a==="skeleton"||a==="bone_archer"||a==="treasure_goblin"){const o=a==="treasure_goblin";t.fillStyle=o?"#fef08a":a==="bone_archer"?"#cbd5e1":"#f1f5f9",t.fillRect(0,0,e,i),t.fillStyle="#0f172a",t.beginPath(),t.arc(n-24,s-8,13,0,Math.PI*2),t.arc(n+24,s-8,13,0,Math.PI*2),t.fill(),t.fillStyle=o?"#f59e0b":a==="bone_archer"?"#38bdf8":"#ef4444",t.beginPath(),t.arc(n-24,s-8,o?6:4.5,0,Math.PI*2),t.arc(n+24,s-8,o?6:4.5,0,Math.PI*2),t.fill(),t.fillStyle="#0f172a",t.beginPath(),t.moveTo(n,s+2),t.lineTo(n-6,s+14),t.lineTo(n+6,s+14),t.closePath(),t.fill(),t.fillRect(n-30,s+24,60,14),t.fillStyle="#f8fafc";for(let l=-24;l<=20;l+=12)t.fillRect(n+l,s+25,8,12);return}if(a==="serpentine"||a==="boss_pythor"){const o=a==="boss_pythor";t.fillStyle=o?"#7c3aed":"#4d7c0f",t.fillRect(0,0,e,i),t.fillStyle=o?"#5b21b6":"#365314";for(let l=0;l<e;l+=28)t.beginPath(),t.arc(l,18,9,0,Math.PI*2),t.fill();t.fillStyle=o?"#f43f5e":"#facc15",t.beginPath(),t.ellipse(n-24,s-6,13,9,-.25,0,Math.PI*2),t.ellipse(n+24,s-6,13,9,.25,0,Math.PI*2),t.fill(),t.fillStyle="#09090b",t.fillRect(n-26,s-14,4,16),t.fillRect(n+22,s-14,4,16),t.fillStyle="#18181b",Qn(t,n-32,s+16,64,18,6),t.fill(),t.fillStyle="#fef08a",t.beginPath(),t.moveTo(n-24,s+16),t.lineTo(n-18,s+30),t.lineTo(n-12,s+16),t.moveTo(n+12,s+16),t.lineTo(n+18,s+30),t.lineTo(n+24,s+16),t.fill();return}if(a==="stone_charger"){t.fillStyle="#27272a",t.fillRect(0,0,e,i),t.strokeStyle="#f97316",t.lineWidth=4,t.beginPath(),t.moveTo(n-48,12),t.lineTo(n-18,42),t.moveTo(n+48,16),t.lineTo(n+20,44),t.stroke(),t.fillStyle="#fb923c",t.fillRect(n-34,s-10,22,11),t.fillRect(n+12,s-10,22,11),t.fillStyle="#fef08a",t.fillRect(n-28,s-7,10,5),t.fillRect(n+18,s-7,10,5),t.fillStyle="#f97316",t.fillRect(n-26,s+20,52,8);return}if(a==="blood_totem"){t.fillStyle="#18181b",t.fillRect(0,0,e,i),t.fillStyle="#ef4444",t.fillRect(n-28,s-22,56,12),t.fillStyle="#fca5a5",t.fillRect(n-12,s-18,24,5);return}if(a==="boss_samukai"){t.fillStyle="#f8fafc",t.fillRect(0,0,e,i),t.fillStyle="#991b1b",t.fillRect(0,0,e,30),t.fillStyle="#dc2626",t.fillRect(n-46,s+12,92,34),t.fillStyle="#09090b",t.beginPath(),t.arc(n-24,s-7,15,0,Math.PI*2),t.arc(n+24,s-7,15,0,Math.PI*2),t.fill(),t.fillStyle="#ff3b3b",t.beginPath(),t.arc(n-24,s-7,8,0,Math.PI*2),t.arc(n+24,s-7,8,0,Math.PI*2),t.fill(),t.fillStyle="#fecaca",t.beginPath(),t.arc(n-24,s-7,3.5,0,Math.PI*2),t.arc(n+24,s-7,3.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-24,s+17,9,15),t.fillRect(n-5,s+17,10,15),t.fillRect(n+15,s+17,9,15);return}const r=a==="boss_garmadon";t.fillStyle="#141418",t.fillRect(0,0,e,i),t.fillStyle=r?"#a855f7":"#7c3aed",t.globalAlpha=.25,t.fillRect(0,0,e,i),t.globalAlpha=1,t.fillStyle=r?"#ef4444":"#c084fc",t.beginPath(),t.moveTo(n-38,s-16),t.lineTo(n-10,s-4),t.lineTo(n-34,s+4),t.closePath(),t.fill(),t.beginPath(),t.moveTo(n+38,s-16),t.lineTo(n+10,s-4),t.lineTo(n+34,s+4),t.closePath(),t.fill(),t.fillStyle="#f8fafc",Qn(t,n-28,s+18,56,15,5),t.fill(),t.fillStyle="#18181b";for(let o=n-18;o<=n+18;o+=12)t.fillRect(o,s+18,2.5,15)})}function Ls(a,t,e,i=12,n=12){return ss(`ground_stud_${a}_${i}_${n}`,256,256,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);const l=4,d=r/l;s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=3;for(let c=0;c<l;c++)for(let h=0;h<l;h++){const u=c*d,f=h*d;(c+h)%2===0&&(s.fillStyle=e,s.globalAlpha=.08,s.fillRect(u+2,f+2,d-4,d-4),s.globalAlpha=1),s.strokeRect(u,f,d,d);const g=u+d*.5,v=f+d*.5,m=d*.27;s.fillStyle="rgba(0,0,0,0.28)",s.beginPath(),s.arc(g+2,v+3,m,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(g,v,m,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2.5,s.beginPath(),s.arc(g-1,v-1,m*.85,Math.PI*.9,Math.PI*1.9),s.stroke()}},{repeatX:i,repeatY:n})}function Ii(a,t=4,e=4){return ss(`pattern_${a}_${t}_${e}`,256,256,(i,n,s)=>{if(a==="roof_red"||a==="roof_jade"){const l=a==="roof_red"?"#b91c1c":"#047857",d=a==="roof_red"?"#7f1d1d":"#064e3b",c=a==="roof_red"?"#ef4444":"#10b981";i.fillStyle=l,i.fillRect(0,0,n,s);const h=8,u=s/h;for(let f=0;f<h;f++){i.fillStyle=d,i.fillRect(0,f*u+u-5,n,5);for(let g=0;g<n;g+=32)i.fillStyle=c,i.globalAlpha=.25,i.beginPath(),i.arc(g+16,f*u+12,10,0,Math.PI),i.fill(),i.globalAlpha=1}return}if(a==="wood_plank"){i.fillStyle="#92400e",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=32){i.fillStyle=l%64===0?"#78350f":"#a16207",i.fillRect(0,l+2,n,28);for(let d=32;d<n;d+=64)i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.arc(d,l+16,6,0,Math.PI*2),i.fill()}return}if(a==="water_stud"){i.fillStyle="#0284c7",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=64)for(let d=0;d<n;d+=64)i.fillStyle="rgba(186, 230, 253, 0.22)",i.beginPath(),i.arc(d+32,l+32,18,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(224, 242, 254, 0.35)",i.lineWidth=3,i.beginPath(),i.arc(d+32,l+32,24,0,Math.PI*1.2),i.stroke();return}i.fillStyle="#991b1b",i.fillRect(0,0,n,s);const r=32,o=64;i.strokeStyle="rgba(0,0,0,0.32)",i.lineWidth=3;for(let l=0;l<s/r;l++){const d=l%2*(o/2);for(let c=-1;c<n/o+1;c++)i.strokeRect(c*o+d,l*r,o,r)}},{repeatX:t,repeatY:e})}let en=null;function Vo(){return en||(en={headCyl:new Dt(.27,.27,.44,16),stud:new Dt(.13,.13,.09,12),torso:new Rt(.56,.56,.34),hip:new Rt(.54,.14,.3),leg:new Rt(.22,.42,.28),arm:new Rt(.16,.44,.18),claw:new bi(.085,.032,8,12,Math.PI*1.45),shoulder:new Rt(.24,.2,.34),swordBlade:new Rt(.07,.72,.04),swordHilt:new Dt(.035,.035,.18,8),cape:new Rt(.56,.68,.06),tailSeg:new Dt(.2,.26,.34,12)},en)}const Ys=new Map;let gi=null;function sl(){return gi||(gi={flash:new ee({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.9,roughness:.2}),chill:new ee({color:"#bae6fd",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.25}),burn:new ee({color:"#fed7aa",emissive:"#f97316",emissiveIntensity:.5,roughness:.35})},gi)}function ks(a,t,e=.45,i=.15,n,s,r=0){const o=Ys.get(a);if(o)return o;const l=new ee({color:t,roughness:e,metalness:i,map:n??null,emissive:s?new Wt(s):new Wt("#000000"),emissiveIntensity:r});return Ys.set(a,l),l}function Cm(){en&&(Object.values(en).forEach(a=>a.dispose()),en=null);for(const a of Ys.values())a.dispose();Ys.clear(),gi&&(gi.flash.dispose(),gi.chill.dispose(),gi.burn.dispose(),gi=null)}function Zs(a){const t=Vo().claw,e=new U(t,a);return e.rotation.x=Math.PI*.5,e.rotation.z=-Math.PI*.22,e.position.set(0,-.25,.04),e}function Ks(a){a.traverse(t=>{t instanceof U&&(t.castShadow=!0,t.receiveShadow=!0)})}function ec(a){const t=ue[a],e=Vo(),i=new Tt,n=new Tt;i.add(n);const s=new ee({color:t.color,roughness:.35,metalness:.12}),r=new ee({color:t.accentColor,roughness:.28,metalness:.35}),o=new ee({color:t.visorColor,roughness:.45,metalness:.15}),l=new ee({color:"#ffd43b",roughness:.35,metalness:.05}),d=new ee({map:Em(a),roughness:.32,metalness:.05}),c=new ee({map:wm(a),roughness:.38,metalness:.1}),h=new ee({color:"#fbbf24",roughness:.2,metalness:.78,emissive:"#f59e0b",emissiveIntensity:.15}),u=[s,r,o,l,d,c],f=new U(e.hip,o);f.position.y=.46,n.add(f);const g=new Tt;g.position.set(-.14,.42,0);const v=new U(e.leg,s);v.position.y=-.21,g.add(v),n.add(g);const m=new Tt;m.position.set(.14,.42,0);const p=new U(e.leg,s);p.position.y=-.21,m.add(p),n.add(m);const M=[s,s,s,s,c,s],x=new U(e.torso,M);x.position.y=.81,n.add(x);const y=new U(e.shoulder,r);y.position.set(-.32,1.04,0),y.scale.set(.7,.65,.85),n.add(y);const R=new U(e.shoulder,r);R.position.set(.32,1.04,0),R.scale.set(.7,.65,.85),n.add(R);const T=new Tt;T.position.set(-.36,1,0);const P=new U(e.arm,s);P.position.y=-.18,T.add(P),T.add(Zs(l)),n.add(T);const D=new Tt;D.position.set(.36,1,0);const w=new U(e.arm,s);w.position.y=-.18,D.add(w),D.add(Zs(l)),n.add(D);const S=new Tt;S.position.y=1.32,n.add(S);const A=[d,s,s],k=new U(e.headCyl,A);k.rotation.y=Math.PI,S.add(k);const I=new U(new Dt(.285,.295,.14,16),s);I.position.y=.19,S.add(I);const W=new U(e.stud,r);W.position.y=.29,S.add(W);const j=new Rt(.08,.04,.42),$=new U(j,r);$.position.set(-.09,.09,-.34),$.rotation.y=.24,S.add($);const Z=new U(j,r);Z.position.set(.09,.06,-.34),Z.rotation.y=-.24,S.add(Z);const G=new Tt;if(G.position.set(0,.85,-.22),n.add(G),t.weaponType==="katana"||t.weaponType==="dao"){const Pt=t.weaponType==="katana"?2:1;for(let wt=0;wt<Pt;wt++){const $t=new Tt,z=new U(e.swordBlade,h);z.position.y=.22;const Se=new U(e.swordHilt,o);Se.position.y=-.22,$t.add(z,Se),$t.rotation.z=Pt===2?wt===0?.55:-.55:.48,$t.position.x=Pt===2?wt===0?-.05:.05:0,G.add($t)}}else if(t.weaponType==="nunchaku"){const Pt=new Dt(.04,.04,.36,8),wt=new U(Pt,h);wt.position.set(-.1,0,0),wt.rotation.z=.35;const $t=new U(Pt,h);$t.position.set(.1,0,0),$t.rotation.z=-.35,G.add(wt,$t)}else if(t.weaponType==="shuriken"){const Pt=new U(new wi(.24,0),h);Pt.scale.set(1,1,.24),G.add(Pt)}else{const Pt=new U(new Dt(.035,.035,1.05,8),o);Pt.rotation.z=-.45;const wt=new U(new Rt(.42,.14,.05),h);wt.position.set(-.18,.42,0),wt.rotation.z=-.2,G.add(Pt,wt)}Ks(n);const tt=new Tt;tt.visible=!1,i.add(tt);const at=new Wt(t.color),ft=new Wt(t.accentColor),kt=new oe({color:at,transparent:!0,opacity:.42,side:te,depthWrite:!1}),Kt=new oe({color:ft,transparent:!0,opacity:.62,side:te,depthWrite:!1}),q=new oe({color:ft,transparent:!0,opacity:.8,side:te,depthWrite:!1}),et=new U(new ye(1.55,2.3,18,1,!0),kt);et.rotation.x=Math.PI,et.position.y=1.15,tt.add(et);const pt=new U(new ye(1.02,2,14,1,!0),Kt);pt.rotation.x=Math.PI,pt.position.y=1.05,tt.add(pt);const rt=[];for(let Pt=0;Pt<3;Pt++){const wt=.68+Pt*.42,$t=new U(new bi(wt,.055,8,24),q);$t.rotation.x=Math.PI*.5+(Pt%2===0?.14:-.14),$t.position.y=.45+Pt*.52,tt.add($t),rt.push($t)}let yt=0,Ct=0,Bt=t.color;return{group:i,update(Pt,wt,$t,z,Se,Ht){if(i.rotation.y=$t,Se){tt.visible=!0,Ht&&Ht!==Bt&&(Bt=Ht,kt.color.set(Ht)),Ct+=Pt*24,n.rotation.y=Ct,n.position.y=.12+Math.sin(Ct*.6)*.05,n.rotation.x=0,et.rotation.y=Ct*.8,pt.rotation.y=-Ct*1.15,rt.forEach((Vt,bt)=>{Vt.rotation.z=Ct*(bt%2===0?1.2:-1.4);const ne=1+Math.sin(Ct*.35+bt)*.08;Vt.scale.set(ne,ne,1)}),T.rotation.z=-1.1,D.rotation.z=1.1,T.rotation.x=0,D.rotation.x=0,g.rotation.x=.25,m.rotation.x=-.25;return}if(tt.visible=!1,n.rotation.y=0,T.rotation.z=0,D.rotation.z=0,wt>.25||z){const Vt=z?18:Math.min(15,7+wt*.9);yt+=Pt*Vt;const bt=Math.sin(yt)*(z?.85:.62);g.rotation.x=bt,m.rotation.x=-bt,T.rotation.x=-bt*.85,D.rotation.x=bt*.85,n.position.y=Math.abs(Math.cos(yt))*.06,n.rotation.x=z?.32:.09,$.rotation.x=-.22+Math.sin(yt*1.5)*.16,Z.rotation.x=-.22-Math.sin(yt*1.5)*.16}else yt+=Pt*2.5,g.rotation.x*=.82,m.rotation.x*=.82,T.rotation.x*=.82,D.rotation.x*=.82,n.rotation.x*=.82,n.position.y=Math.sin(yt)*.025,$.rotation.x=-.08+Math.sin(yt)*.05,Z.rotation.x=-.08-Math.sin(yt)*.05},setFlash(Pt){for(const wt of u)wt.emissive.set(Pt?"#ffffff":"#000000"),wt.emissiveIntensity=Pt?.85:0}}}function ic(a){const t=Vo(),e=new Tt,i=new Tt;e.add(i);const n=a==="boss_samukai"||a==="boss_pythor"||a==="boss_garmadon",r={skeleton:{main:"#e2e8f0",accent:"#94a3b8",dark:"#334155",scale:.96},bone_archer:{main:"#cbd5e1",accent:"#38bdf8",dark:"#1e293b",scale:.96},serpentine:{main:"#65a30d",accent:"#facc15",dark:"#365314",scale:1},stone_charger:{main:"#3f3f46",accent:"#f97316",dark:"#18181b",scale:1.32},shadow_elite:{main:"#2e1065",accent:"#c084fc",dark:"#09090b",scale:1.24},treasure_goblin:{main:"#fef08a",accent:"#f59e0b",dark:"#78350f",scale:1.05},blood_totem:{main:"#1e1b2e",accent:"#ef4444",dark:"#09090b",scale:1.15},boss_samukai:{main:"#f8fafc",accent:"#ef4444",dark:"#7f1d1d",scale:2},boss_pythor:{main:"#7c3aed",accent:"#a3e635",dark:"#3b0764",scale:2.05},boss_garmadon:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:2.3}}[a];i.scale.setScalar(r.scale);const o=ks(`${a}_main`,r.main,.45,.15),l=ks(`${a}_accent`,r.accent,.3,.35,void 0,n||a==="stone_charger"||a==="shadow_elite"||a==="treasure_goblin"||a==="blood_totem"?r.accent:void 0,a==="boss_samukai"?.52:n||a==="blood_totem"?.36:a==="treasure_goblin"?.35:.15),d=ks(`${a}_dark`,r.dark,.55,.2),c=ks(`${a}_face`,"#ffffff",.35,.05,Tm(a)),h=[],u=(A,k)=>{A.userData.origMat=k,h.push(A)};if(a==="blood_totem"){const A=new U(new Dt(.62,.72,.28,8),d);A.position.y=.14,u(A,d);const k=new U(new Dt(.32,.44,1.45,8),o);k.position.y=.95,u(k,o);const I=new U(new Dt(.46,.46,.18,8),l);I.position.y=1.65,u(I,l);const W=new U(new wi(.42,0),l);W.position.y=2.25,u(W,l);const j=new U(new bi(.74,.06,6,20),l);j.rotation.x=Math.PI*.5,j.position.y=.08,u(j,l),i.add(A,k,I,W,j),Ks(i);let $=Math.random()*Math.PI*2,Z="normal";return{group:e,update(G,tt,at,ft,kt,Kt){$+=G*4.2,W.position.y=2.25+Math.sin($)*.16,W.rotation.y+=G*3.4,j.rotation.z+=G*2.2;const q=ft>0?"flash":kt>0?"chill":Kt>0?"burn":"normal";if(q!==Z){Z=q;const et=sl();for(const pt of h)pt.material=q==="normal"?pt.userData.origMat:et[q]}}}}let f=null,g=null;const v=[];if(a==="serpentine"||a==="boss_pythor"){const A=new U(t.tailSeg,o);A.position.set(0,.34,0),u(A,o),i.add(A);for(let k=0;k<3;k++){const I=new U(t.tailSeg,k%2===0?l:o);I.scale.set(.82-k*.16,.72,.82-k*.16),I.position.set(0,.18,-.28-k*.24),I.rotation.x=Math.PI*.38,u(I,I.material),i.add(I),v.push(I)}}else{const A=new U(t.hip,d);A.position.y=.46,u(A,d),i.add(A),f=new Tt,f.position.set(-.14,.42,0);const k=new U(t.leg,d);k.position.y=-.21,u(k,d),f.add(k),i.add(f),g=new Tt,g.position.set(.14,.42,0);const I=new U(t.leg,d);I.position.y=-.21,u(I,d),g.add(I),i.add(g)}const m=a==="serpentine"||a==="boss_pythor"?.76:.81,p=new U(t.torso,o);p.position.y=m,a==="stone_charger"&&p.scale.set(1.22,1.05,1.15),u(p,o),i.add(p);const M=new Tt;M.position.y=m+.51,i.add(M);const x=[c,o,o],y=new U(t.headCyl,x);y.rotation.y=Math.PI,u(y,x),M.add(y);const R=new U(t.stud,o);if(R.position.y=.25,u(R,o),M.add(R),a==="bone_archer"){const A=new U(new Dt(.3,.32,.22,12),d);A.position.y=.16,u(A,d),M.add(A)}else if(a==="serpentine"||a==="boss_pythor"){const A=new U(new ye(.18,.42,6),l);A.position.set(0,.34,-.05),A.rotation.x=-.4,u(A,l),M.add(A)}else if(a==="stone_charger"){const A=new U(new ye(.08,.28,6),l);A.position.set(-.22,.24,.06),A.rotation.z=.5;const k=new U(new ye(.08,.28,6),l);k.position.set(.22,.24,.06),k.rotation.z=-.5,u(A,l),u(k,l),M.add(A,k)}else if(a==="shadow_elite"){const A=new U(t.cape,d);A.position.set(0,m-.12,-.22),A.rotation.x=.16,u(A,d),i.add(A)}let T=null;if(a==="boss_samukai"){const A=new U(new Dt(.35,.36,.26,12),d);A.position.y=.21;const k=new U(new Rt(.64,.12,.58),d);k.position.y=.32;const I=new U(new Rt(.22,.15,.14),l);I.position.set(0,.31,.26),u(A,d),u(k,d),u(I,l),M.add(A,k,I),T=new U(new bi(.65,.045,6,22),l),T.rotation.x=Math.PI*.5,T.position.y=.08,u(T,l),i.add(T)}else if(a==="boss_garmadon"){const A=new U(new Dt(.33,.36,.24,12),d);A.position.y=.18;const k=new U(new Rt(.46,.16,.38),l);k.position.y=.36;const I=new U(new ye(.07,.35,6),l);I.position.set(-.26,.36,.08),I.rotation.z=.45;const W=new U(new ye(.07,.35,6),l);W.position.set(.26,.36,.08),W.rotation.z=-.45,u(A,d),u(k,l),u(I,l),u(W,l),M.add(A,k,I,W);const j=new U(t.cape,l);j.position.set(0,m-.14,-.24),j.rotation.x=.2,u(j,l),i.add(j)}else if(a==="treasure_goblin"){const A=new U(new Rt(.58,.42,.4),l);A.position.set(0,m+.04,-.34);const k=new U(new Rt(.6,.1,.42),d);k.position.set(0,m+.08,-.34);const I=new U(t.stud,l);I.position.set(0,m+.28,-.34),u(A,l),u(k,d),u(I,l),i.add(A,k,I)}const P=[],D=(A,k)=>{const I=new Tt;I.position.set(-.37,A,0);const W=new U(t.arm,o);W.position.y=-.18;const j=Zs(d);u(W,o),u(j,d),I.add(W,j);const $=new Tt;$.position.set(.37,A,0);const Z=new U(t.arm,o);Z.position.y=-.18;const G=Zs(d);if(u(Z,o),u(G,d),$.add(Z,G),a==="bone_archer"){const tt=new U(new bi(.26,.035,6,12,Math.PI),l);tt.rotation.z=-Math.PI*.5,tt.position.set(0,-.26,.22),u(tt,l),$.add(tt)}else if(a!=="treasure_goblin"){const tt=new U(t.swordBlade,l);if(tt.position.set(0,-.26,.34),tt.rotation.x=Math.PI*.45,u(tt,l),$.add(tt),a==="shadow_elite"||a==="boss_samukai"||a==="boss_garmadon"){const at=new U(t.swordBlade,l);at.position.set(0,-.26,.34),at.rotation.x=Math.PI*.45,u(at,l),I.add(at)}}i.add(I,$),P.push(I,$)};D(m+.19),(a==="boss_samukai"||a==="boss_garmadon")&&D(m-.07),Ks(i);let w=Math.random()*Math.PI*2,S="normal";return{group:e,update(A,k,I,W,j,$){e.rotation.y=I;const Z=k>.1?6+k*1.1:2.5;w+=A*Z;const G=k>.1?Math.sin(w)*.55:Math.sin(w)*.08;if(f&&g&&(f.rotation.x=G,g.rotation.x=-G),v.forEach((at,ft)=>{at.position.x=Math.sin(w-ft*.7)*(.09+ft*.05)}),P.forEach((at,ft)=>{const kt=ft%2===0?-1:1;a==="boss_samukai"&&e.position.y>.35?(at.rotation.x=-1.25,at.rotation.z=kt*.72):(at.rotation.z=0,at.rotation.x=-.35+G*.65*kt)}),T){T.rotation.z+=A*4;const at=e.position.y>.35?1.25+Math.sin(w*1.5)*.15:1;T.scale.setScalar(at)}i.position.y=k>.1?Math.abs(Math.cos(w))*.05:0;const tt=W>0?"flash":j>0?"chill":$>0?"burn":"normal";if(tt!==S){S=tt;const at=sl();for(const ft of h)ft.material=tt==="normal"?ft.userData.origMat:at[tt]}}}}function Am(a){const t=new Tt,e=new ee({color:"#fbbf24",roughness:.22,metalness:.78,emissive:"#d97706",emissiveIntensity:.25}),i=new ee({color:"#1e293b",roughness:.45,metalness:.35});if(a==="gold_titan"){const n=new U(new Rt(1.4,1.5,.9),e);n.position.y=2;const s=new U(new Dt(.28,.28,.15,16),new oe({color:"#38bdf8"}));s.rotation.x=Math.PI*.5,s.position.set(0,2.1,.45);const r=new U(new Rt(.68,.58,.62),e);r.position.y=3.05;const o=new U(new Rt(.48,1.2,.56),i);o.position.set(-.42,.6,0);const l=new U(new Rt(.48,1.2,.56),i);l.position.set(.42,.6,0);const d=new U(new Rt(.45,1.35,.48),e);d.position.set(-1.05,1.9,.2);const c=new U(new Rt(.45,1.35,.48),e);c.position.set(1.05,1.9,.2),t.add(n,s,r,o,l,d,c)}else if(a==="element_dragon"){const n=new ee({color:"#22c55e",emissive:"#15803d",emissiveIntensity:.3,roughness:.3}),s=new U(new Rt(.85,.65,1.15),n);s.position.set(0,2.5,1.2);const r=new U(new ye(.1,.6,6),e);r.position.set(-.28,2.95,.9),r.rotation.x=-.5;const o=r.clone();o.position.x=.28;const l=new U(new Rt(.95,.72,1.9),n);l.position.set(0,2.4,-.2);const d=new Rt(2.1,.08,1),c=new U(d,e);c.position.set(-1.45,2.65,-.1),c.rotation.z=.24;const h=new U(d,e);h.position.set(1.45,2.65,-.1),h.rotation.z=-.24,t.add(s,r,o,l,c,h)}else if(a==="bounty_barrage"){const n=new ee({color:"#dc2626",emissive:"#991b1b",emissiveIntensity:.35,transparent:!0,opacity:.88}),s=new U(new Rt(1.4,.7,3),n);s.position.y=4.2;const r=new U(new ye(.65,1.1,4),e);r.rotation.x=Math.PI*.5,r.rotation.y=Math.PI*.25,r.position.set(0,4.3,1.95);const o=new oe({color:"#fef3c7",transparent:!0,opacity:.85,side:te}),l=new U(new We(1.5,1.4),o);l.position.set(0,5.2,0),t.add(s,r,l)}else if(a==="spinjitzu_turret"){const n=new ee({color:"#2563eb",emissive:"#1d4ed8",emissiveIntensity:.25,roughness:.3}),s=new U(new Dt(.65,.8,.45,8),i);s.position.y=.22;const r=new U(new Dt(.48,.52,.62,12),n);r.position.y=.75;const o=new Dt(.08,.08,.95,8),l=new U(o,e);l.rotation.x=Math.PI*.5,l.position.set(-.22,.82,.55);const d=l.clone();d.position.x=.22,t.add(s,r,l,d)}else{const n=new oe({color:"#fef08a"}),s=new U(new Dt(.45,.38,.85,8),n);s.position.y=1.95;const r=new U(new ye(.62,.35,8),e);r.position.y=2.52;const o=new U(new Dt(.32,.2,.22,8),i);o.position.y=1.42;const l=new U(new bi(1.15,.05,8,28),new oe({color:"#fde047",transparent:!0,opacity:.75}));l.rotation.x=Math.PI*.5,l.position.y=.2,t.add(s,r,o,l)}return Ks(t),t}function Hs(a,t,e,i,n){const s=a.getPixelRatio(),r=e.aspect,o=Math.max(1,i.clientWidth),l=Math.max(1,i.clientHeight);try{a.setPixelRatio(1),a.setSize(1920,1080,!1),e.aspect=16/9,e.updateProjectionMatrix(),a.render(t,e);const d=a.domElement.toDataURL("image/png"),c=document.createElement("a");return c.href=d,c.download=n.endsWith(".png")?n:`${n}.png`,document.body.appendChild(c),c.click(),c.remove(),!0}catch{return!1}finally{a.setPixelRatio(s),a.setSize(o,l,!1),e.aspect=r,e.updateProjectionMatrix(),a.render(t,e)}}class Rm{constructor(t,e,i,n,s,r,o){_(this,"scene");_(this,"camera");_(this,"renderer");_(this,"container");_(this,"fxSystem");_(this,"cinematicDirector");_(this,"onStateChange");_(this,"active",!1);_(this,"state");_(this,"ninjaRig",null);_(this,"bossRig",null);_(this,"actorPos",{x:0,z:14});_(this,"actorFacing",0);_(this,"actorScaleHeight",1.1);_(this,"draggingMode","none");_(this,"lastPointerX",0);_(this,"lastPointerY",0);_(this,"animClock",0);_(this,"onPointerDown",t=>{!this.active||this.cinematicDirector.isActive()||t.target===this.renderer.domElement&&(this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.draggingMode=t.button===2||t.shiftKey?"pan":"orbit")});_(this,"onPointerMove",t=>{if(!this.active||this.draggingMode==="none")return;const e=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.state.keyframe="custom",this.draggingMode==="orbit"?(this.state.yaw-=e*.008,this.state.pitch=Math.max(-.15,Math.min(1.15,this.state.pitch+i*.006))):(this.state.lateralOffset=Math.max(-4,Math.min(4,this.state.lateralOffset-e*.012)),this.state.heightOffset=Math.max(.2,Math.min(4.2,this.state.heightOffset+i*.012))),this.emitState()});_(this,"onPointerUp",()=>{this.draggingMode="none"});_(this,"onWheel",t=>{!this.active||this.cinematicDirector.isActive()||(t.preventDefault(),this.state.keyframe="custom",this.state.distance=Math.max(2.6,Math.min(18,this.state.distance+t.deltaY*.006)),this.emitState())});_(this,"onContextMenu",t=>{this.active&&t.preventDefault()});this.scene=t,this.camera=e,this.renderer=i,this.container=n,this.fxSystem=s,this.cinematicDirector=r,this.onStateChange=o;const l=Ee.intro_kai;this.state={slotId:"intro_kai",zoneId:l.defaultZoneId,pose:l.startPreset.pose,frozen:!1,keyframe:"start",yaw:l.startPreset.yaw,pitch:l.startPreset.pitch,distance:l.startPreset.distance,heightOffset:l.startPreset.heightOffset,lateralOffset:l.startPreset.lateralOffset,videoSourceKind:"3d_realtime",videoFileName:null,expectedFileName:"intro_kai.mp4",statusMessage:"左键拖拽旋转视角 · 滚轮缩放 · 右键调整构图高度"};const d=this.renderer.domElement;d.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),d.addEventListener("wheel",this.onWheel,{passive:!1}),d.addEventListener("contextmenu",this.onContextMenu)}isActive(){return this.active}getState(){return{...this.state}}getActorFocus(){return{...this.actorPos}}getNinjaRig(){return this.ninjaRig}getBossRig(){return this.bossRig}enter(t="intro_kai"){this.active=!0,this.selectSlot(t)}exit(){this.active=!1,this.draggingMode="none",this.clearActors()}selectSlot(t){const e=Ee[t];this.state.slotId=t,this.state.zoneId=e.defaultZoneId,this.state.keyframe="start",this.state.frozen=!1,this.applyCameraPreset(e.startPreset),this.spawnActorForSlot(t),this.placeActorAtZone(e.defaultZoneId),this.refreshVideoStatus(),this.state.statusMessage=`已切换到【${e.label}】，推荐视频文件名：public/videos/${t}.mp4`,this.emitState()}selectZone(t){if(!ai[t])return;this.state.zoneId=t,this.placeActorAtZone(t);const e=Si.find(i=>i.id===t)?.name??t;this.state.statusMessage=`已转移拍摄场景到【${e}】`,this.emitState()}setPose(t){this.state.pose=t;const e=Ee[this.state.slotId];t==="spinjitzu"?this.fxSystem.spawnSkillFx("spinjitzu",{x:this.actorPos.x,z:this.actorPos.z,radius:3.2,duration:.9,color:e.accentColor}):(t==="victory"||t==="boss_roar")&&this.fxSystem.spawnSkillFx("shockwave",{x:this.actorPos.x,z:this.actorPos.z,radius:4.2,duration:.6,color:e.accentColor}),this.emitState()}toggleFrozen(){this.state.frozen=!this.state.frozen,this.state.statusMessage=this.state.frozen?"画面已定格，可自由绕行选角度后点击拍图":"动作已恢复播放",this.emitState()}applyKeyframe(t){const e=Ee[this.state.slotId],i=t==="start"?e.startPreset:e.endPreset;this.state.keyframe=t,this.applyCameraPreset(i),this.state.statusMessage=t==="start"?"已定位到推荐【首帧机位】":"已定位到推荐【尾帧机位】",this.emitState()}resetCamera(){const t=this.state.keyframe==="end"?"end":"start";this.applyKeyframe(t)}captureCurrentFrame(){const t=this.state.keyframe==="start"?"start":this.state.keyframe==="end"?"end":"custom",e=`${this.state.slotId}_${t}.png`,i=Hs(this.renderer,this.scene,this.camera,this.container,e);this.state.statusMessage=i?`✅ 已导出 1920×1080 纯净截图：${e}`:"❌ 截图导出失败，请重试",this.emitState()}captureStartAndEndPair(){const t=Ee[this.state.slotId],e={keyframe:this.state.keyframe,yaw:this.state.yaw,pitch:this.state.pitch,distance:this.state.distance,heightOffset:this.state.heightOffset,lateralOffset:this.state.lateralOffset,pose:this.state.pose,actorFacing:this.actorFacing};this.applyCameraPreset(t.startPreset),this.updateCameraNow(),this.stepActorPose(.016);const i=Hs(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_start.png`);this.applyCameraPreset(t.endPreset),this.updateCameraNow(),this.stepActorPose(.016);const n=Hs(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_end.png`);this.state.keyframe=e.keyframe,this.state.yaw=e.yaw,this.state.pitch=e.pitch,this.state.distance=e.distance,this.state.heightOffset=e.heightOffset,this.state.lateralOffset=e.lateralOffset,this.state.pose=e.pose,this.actorFacing=e.actorFacing,this.updateCameraNow(),this.state.statusMessage=i&&n?`✅ 已连拍首尾两帧：${this.state.slotId}_start.png & _end.png`:"⚠️ 部分截图导出未成功，请检查浏览器下载权限",this.emitState()}buildPreviewRequest(){const t=Ee[this.state.slotId];return{kind:t.kind,slotId:t.slotId,ninjaId:t.ninjaId,bossKind:t.bossKind,focusX:this.actorPos.x,focusZ:this.actorPos.z,focusFacing:this.actorFacing,title:t.title,subtitle:t.subtitle,accentColor:t.accentColor,badge:t.badge}}refreshVideoStatus(){const t=this.cinematicDirector.resolveVideoSource(this.state.slotId);this.state.videoSourceKind=t.kind,this.state.videoFileName=t.fileName,this.state.expectedFileName=`${this.state.slotId}.mp4`,this.emitState()}update(t){this.active&&(this.state.frozen||(this.animClock+=t,this.stepActorPose(t)),this.updateCameraNow())}stepActorPose(t){const e=this.state.frozen?0:t,i=this.state.pose,n=Ee[this.state.slotId];if(this.ninjaRig){const s=i==="run"||i==="spinjitzu"?6.5:i==="dash"?9:0,r=i==="dash",o=i==="spinjitzu",l=n.ninjaId?ue[n.ninjaId].accentColor:"#fbbf24";this.ninjaRig.update(e,s,this.actorFacing,r,o,l);const d=i==="victory"?Math.abs(Math.sin(this.animClock*4.5))*.42:i==="dash"?.14:0;this.ninjaRig.group.position.set(this.actorPos.x,d,this.actorPos.z)}if(this.bossRig){const s=i==="boss_roar"||i==="run"?4.4:0;this.bossRig.update(e,s,this.actorFacing,0,0,0);const r=i==="boss_roar"?Math.abs(Math.sin(this.animClock*3.8))*.18:0;this.bossRig.group.position.set(this.actorPos.x,r,this.actorPos.z)}}updateCameraNow(){const{yaw:t,pitch:e,distance:i,heightOffset:n,lateralOffset:s}=this.state,r=Math.cos(e),o=this.actorPos.x+Math.sin(t)*r*i+Math.cos(t)*s,l=Math.max(.45,n+Math.sin(e)*i),d=this.actorPos.z+Math.cos(t)*r*i-Math.sin(t)*s;this.camera.position.set(o,l,d),this.camera.lookAt(this.actorPos.x+Math.cos(t)*s*.35,this.actorScaleHeight,this.actorPos.z-Math.sin(t)*s*.35)}applyCameraPreset(t){this.state.yaw=t.yaw,this.state.pitch=t.pitch,this.state.distance=t.distance,this.state.heightOffset=t.heightOffset,this.state.lateralOffset=t.lateralOffset,this.state.pose=t.pose,this.actorFacing=t.actorFacing}spawnActorForSlot(t){this.clearActors();const e=Ee[t];e.ninjaId?(this.ninjaRig=ec(e.ninjaId),this.scene.add(this.ninjaRig.group),this.actorScaleHeight=1.05):e.bossKind&&(this.bossRig=ic(e.bossKind),this.scene.add(this.bossRig.group),this.actorScaleHeight=1.65)}placeActorAtZone(t){const e=ai[t]??ai.dojo_plaza;this.actorPos={x:e.x,z:e.z},this.ninjaRig&&this.ninjaRig.group.position.set(e.x,0,e.z),this.bossRig&&this.bossRig.group.position.set(e.x,0,e.z)}clearActors(){this.ninjaRig&&(this.scene.remove(this.ninjaRig.group),this.ninjaRig=null),this.bossRig&&(this.scene.remove(this.bossRig.group),this.bossRig=null)}emitState(){this.onStateChange(this.getState())}dispose(){this.clearActors();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("wheel",this.onWheel),t.removeEventListener("contextmenu",this.onContextMenu)}}const Pm=4.2;class Dm{constructor(){_(this,"statsMap",new Map);_(this,"cooldowns",new Map);_(this,"enemyAuras",new Map);_(this,"elapsedSec",0);_(this,"isResolvingReaction",!1);_(this,"ninjaId","kai");this.reset()}reset(t="kai"){this.ninjaId=t,this.elapsedSec=0,this.isResolvingReaction=!1,this.statsMap.clear(),this.cooldowns.clear(),this.enemyAuras.clear();for(const e of tn)this.statsMap.set(e.id,{id:e.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}),this.cooldowns.set(e.id,0)}setNinjaId(t){this.ninjaId=t}update(t,e){this.elapsedSec+=t;for(const[i,n]of this.cooldowns.entries())n>0&&this.cooldowns.set(i,Math.max(0,n-t));for(const[i,n]of this.enemyAuras.entries()){if(e&&!e.has(i)){this.enemyAuras.delete(i);continue}for(const[s,r]of n.entries())r<=this.elapsedSec&&n.delete(s);n.size===0&&this.enemyAuras.delete(i)}}syncActiveSynergies(t){const e=new Set,i=new Set;for(const n of t)e.add(n.id),i.add(ae[n.id].element);for(const n of tn){const s=this.statsMap.get(n.id);if(!s)continue;const r=i.has(n.elements[0])&&i.has(n.elements[1]),o=e.has(n.skillsHint[0])&&e.has(n.skillsHint[1]);s.active=r||o}return this.getStats()}previewNewSynergies(t,e){if(t.some(l=>l.id===e))return[];const i=new Set(t.map(l=>ae[l.id].element)),n=new Set(t.map(l=>l.id)),s=new Set(i);s.add(ae[e].element);const r=new Set(n);r.add(e);const o=[];for(const l of tn){if(i.has(l.elements[0])&&i.has(l.elements[1])||n.has(l.skillsHint[0])&&n.has(l.skillsHint[1]))continue;(s.has(l.elements[0])&&s.has(l.elements[1])||r.has(l.skillsHint[0])&&r.has(l.skillsHint[1]))&&o.push(l.id)}return o}getStats(){return tn.map(t=>{const e=this.statsMap.get(t.id);return e?{...e}:{id:t.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}})}isSynergyActive(t){return this.statsMap.get(t)?.active??!1}tryTriggerElementReaction(t,e,i,n,s,r){if(this.isResolvingReaction)return;const o=this.getOrCreateAuraMap(t.id);t.burnTimer>0&&!o.has("fire")&&o.set("fire",this.elapsedSec+Math.min(t.burnTimer,2.5)),t.shockTimer>0&&!o.has("lightning")&&o.set("lightning",this.elapsedSec+Math.min(t.shockTimer,2.5)),t.chillTimer>0&&!o.has("ice")&&o.set("ice",this.elapsedSec+Math.min(t.chillTimer,2.5));for(const l of tn){const d=this.statsMap.get(l.id);if(!d||!d.active||(this.cooldowns.get(l.id)??0)>0)continue;const[h,u]=l.elements;let f=null;if(e===h?f=u:e===u&&(f=h),!(!f||(o.get(f)??0)<=this.elapsedSec)){o.delete(f),this.executeSynergy(l.id,t,t.x,t.z,i,n,s,r);break}}o.set(e,this.elapsedSec+Pm)}triggerDirectSynergy(t,e,i,n,s,r,o){if(this.isResolvingReaction)return!1;const l=this.statsMap.get(t);return!l||!l.active||(this.cooldowns.get(t)??0)>0?!1:(this.executeSynergy(t,null,e,i,n,s,r,o),!0)}getOrCreateAuraMap(t){let e=this.enemyAuras.get(t);return e||(e=new Map,this.enemyAuras.set(t,e)),e}executeSynergy(t,e,i,n,s,r,o,l){const d=kn[t],c=this.statsMap.get(t);if(c){this.isResolvingReaction=!0,this.cooldowns.set(t,d.cooldown);try{const u=1+.25*(s.mods.elem_overload??0),f=this.ninjaId==="kai"?1.15:1,g=d.baseDamage*s.damageMultiplier*u*f,v=d.radius*d.radius;let m=0;const p=(x,y,R)=>{if(x.hp<=0)return;const T=x.hp;o(x,y,R,!0);const P=Math.max(0,Math.min(T,y));m+=P};switch(t){case"overload_blast":{for(const x of r){if(x.hp<=0)continue;const y=x.x-i,R=x.z-n,T=y*y+R*R;if(T<=v&&(p(x,g,"fire"),!x.isBoss&&T>.001)){const P=Math.sqrt(T),D=1.6;x.x+=y/P*D,x.z+=R/P*D}}l.onScreenShake(.28);break}case"superconduct_storm":{for(const x of r){if(x.hp<=0)continue;const y=x.x-i,R=x.z-n;y*y+R*R<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,4),x.chillTimer=Math.max(x.chillTimer,3.2))}l.onScreenShake(.2);break}case"quake_pull":{for(const x of r){if(x.hp<=0)continue;const y=i-x.x,R=n-x.z,T=y*y+R*R;if(T<=v){if(!x.isBoss&&T>.25){const P=Math.sqrt(T),D=Math.min(P*.55,2.6);x.x+=y/P*D,x.z+=R/P*D}p(x,g,"earth")}}l.onScreenShake(.32);break}case"melt_steam":{e&&e.hp>0&&p(e,g*1.8,"fire");for(const x of r){if(x.hp<=0||x===e)continue;const y=x.x-i,R=x.z-n;y*y+R*R<=v&&p(x,g*.9,"fire")}l.onScreenShake(.22);break}case"golden_barrage":{const x=[];for(const R of r){if(R.hp<=0)continue;const T=R.x-i,P=R.z-n,D=T*T+P*P;D<=v&&x.push({enemy:R,d2:D})}x.sort((R,T)=>R.d2-T.d2);const y=Math.min(5,x.length);for(let R=0;R<y;R++){const T=x[R].enemy;p(T,g*1.15,"gold"),l.onSpawnFx("gold_kunai",{x:s.x,z:s.z,targetX:T.x,targetZ:T.z,color:d.color,isGolden:1})}l.onScreenShake(.18);break}case"tide_counter":{for(const x of r){if(x.hp<=0)continue;const y=x.x-i,R=x.z-n,T=y*y+R*R;if(T<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,3),!x.isBoss&&T>.001)){const P=Math.sqrt(T),D=2.1;x.x+=y/P*D,x.z+=R/P*D}}l.onScreenShake(.25);break}}const M=Math.max(Math.round(m),Math.round(g));c.triggerCount+=1,c.totalDamage+=M,c.lastTriggeredAt=this.elapsedSec,l.onSynergyTriggered(t,M,i,n),l.onSpawnFx("synergy_burst",{x:i,z:n,radius:d.radius,color:d.color,synergyId:t}),l.onPlaySfx("synergy")}finally{this.isResolvingReaction=!1}}}}const Lm=.16,al=2.2,km=.22;class Im{constructor(){_(this,"skills",[]);_(this,"projectiles",[]);_(this,"delayedWaves",[]);_(this,"orbHitCooldowns",new Map);_(this,"synergySystem",new Dm);_(this,"ninjaId","kai");_(this,"nextProjId",1);_(this,"spinjitzuTickTimer",0);_(this,"dashTimer",0);_(this,"dashDirX",0);_(this,"dashDirZ",1);_(this,"orbitAngle",0);_(this,"fxPulseTimer",0);_(this,"shieldRegenCarry",0)}reset(t,e,i,n,s,r){this.ninjaId=t;const o=ue[t];this.skills=[{id:o.initialSkill,level:1,maxLevel:Ps,cooldownTimer:.2,maxCooldown:ae[o.initialSkill].baseCooldown,isGolden:!1}],this.projectiles=[],this.delayedWaves=[],this.orbHitCooldowns.clear(),this.synergySystem.reset(t),this.synergySystem.syncActiveSynergies(this.skills),this.nextProjId=1,this.spinjitzuTickTimer=0,this.dashTimer=0,this.orbitAngle=0,this.fxPulseTimer=0,this.shieldRegenCarry=0;const l=o.baseHp+i,d=t==="zane"?35:0,c=t==="jay"?al*.85:al,h={twin_echo:0,magnet_amp:0,wind_step:0,crit_art:0,elem_overload:0,shield_regen:0,spin_extend:0,reroll_blessing:0};return{x:0,z:0,vx:0,vz:0,facing:0,hp:l,maxHp:l,shield:d,maxShield:d,level:1,xp:0,xpToNext:24,revivesLeft:r,dashCooldown:0,dashMaxCooldown:c,isDashing:!1,spinjitzuCharge:50,spinjitzuActiveTimer:0,spinjitzuMaxTimer:4,invulnTimer:0,speedMultiplier:s,damageMultiplier:o.baseDamage*e,critChance:.05+(t==="kai"?.08:0),magnetRadius:3.6+n,rerollsLeft:1,frenzyTimer:0,frenzyMaxTimer:8,secondWindCount:0,secondWindCooldown:0,mods:h}}getSkills(){return this.skills.map(t=>({...t}))}getSynergies(){return this.synergySystem.getStats()}getSynergySystem(){return this.synergySystem}getProjectiles(){return this.projectiles}addCharge(t,e){const n=1+.2*(t.mods.spin_extend??0);t.spinjitzuCharge=Math.min(100,t.spinjitzuCharge+e*n)}triggerDash(t,e,i,n,s){if(t.dashCooldown>0||t.isDashing)return!1;let r=e,o=i;const l=Math.hypot(r,o);l<.01?(r=Math.sin(t.facing),o=Math.cos(t.facing)):(r/=l,o/=l),this.dashDirX=r,this.dashDirZ=o,this.dashTimer=km,t.isDashing=!0,t.dashCooldown=t.dashMaxCooldown,t.invulnTimer=Math.max(t.invulnTimer,.36);const d=ue[n].baseSpeed*t.speedMultiplier*2.85;return t.vx=r*d,t.vz=o*d,t.facing=Math.atan2(r,o),s.onPlaySfx("dash"),s.onSpawnFx("dash",{x:t.x,z:t.z,dirX:r,dirZ:o,color:ue[n].accentColor}),!0}triggerSpinjitzu(t,e,i){if(t.spinjitzuCharge<100||t.spinjitzuActiveTimer>0)return!1;const n=ue[e];return t.spinjitzuCharge=0,t.spinjitzuActiveTimer=t.spinjitzuMaxTimer,t.invulnTimer=Math.max(t.invulnTimer,.6),this.spinjitzuTickTimer=.01,i.onPlaySfx("spinjitzu"),i.onScreenShake(.24),i.onBanner(`${n.spinjitzuName}！`,n.accentColor),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.8,color:n.color,accentColor:n.accentColor}),!0}update(t,e,i,n,s){const r=new Set;for(const v of i)v.hp>0&&r.add(v.id);if(this.synergySystem.update(t,r),e.invulnTimer>0&&(e.invulnTimer=Math.max(0,e.invulnTimer-t)),e.frenzyTimer>0&&(e.frenzyTimer=Math.max(0,e.frenzyTimer-t)),e.secondWindCooldown>0&&(e.secondWindCooldown=Math.max(0,e.secondWindCooldown-t)),e.dashCooldown>0&&(e.dashCooldown=Math.max(0,e.dashCooldown-t)),this.dashTimer>0)if(this.dashTimer-=t,this.dashTimer<=0)this.dashTimer=0,e.isDashing=!1;else{const v=ue[this.ninjaId].baseSpeed*e.speedMultiplier*2.85;e.vx=this.dashDirX*v,e.vz=this.dashDirZ*v}const o=e.mods.shield_regen??0;if(o>0&&e.shield<e.maxShield&&(this.shieldRegenCarry+=2.5*o*t,this.shieldRegenCarry>=1)){const v=Math.floor(this.shieldRegenCarry);this.shieldRegenCarry-=v,e.shield=Math.min(e.maxShield,e.shield+v)}const l=this.ninjaId==="lloyd"?3.2:1.6;e.spinjitzuActiveTimer<=0&&this.addCharge(e,l*t),e.spinjitzuActiveTimer>0&&(e.spinjitzuActiveTimer=Math.max(0,e.spinjitzuActiveTimer-t),this.spinjitzuTickTimer-=t,this.spinjitzuTickTimer<=0&&(this.spinjitzuTickTimer=Lm,this.performSpinjitzuPulse(e,i,n,s)));for(let v=this.delayedWaves.length-1;v>=0;v--){const m=this.delayedWaves[v];m.delay-=t,m.delay<=0&&(this.delayedWaves.splice(v,1),this.executeEarthShockwave(m.x,m.z,m.radius,m.damage,m.isGolden,!0,e,i,n,s))}const d=e.spinjitzuActiveTimer>0?2:1,c=e.frenzyTimer>0?2:1,h=d*c,u=e.mods.twin_echo??0,f=Math.max(.45,1-.12*u);for(const v of this.skills){const m=ae[v.id],p=1-(v.level-1)*.05;v.maxCooldown=Math.max(.28,m.baseCooldown*p*f),v.cooldownTimer-=t*h,v.cooldownTimer<=0&&(v.cooldownTimer=v.maxCooldown,this.castSkill(v,e,i,n,s))}const g=this.skills.find(v=>v.id==="green_orb");g&&this.updateGreenOrbs(t,g,e,i,n,s),this.updateProjectiles(t,e,i,n,s)}rollUpgradeCards(t){const e=[];for(const s of this.skills){if(s.level>=s.maxLevel)continue;const r=ae[s.id],o=s.level+1,l=o===Ps;e.push({kind:"upgrade_skill",skillId:s.id,title:l?r.lv5Name:`${r.name} Lv.${o}`,subtitle:l?"黄金终阶觉醒":`武器强化 · ${r.tag}`,description:l?r.lv5Description:`伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${s.level} → Lv.${o}）。`,currentLevel:s.level,nextLevel:o,isGoldenNext:l,badgeColor:l?"#facc15":r.color})}if(this.skills.length<js)for(const s of Jl){if(this.skills.some(o=>o.id===s.id))continue;const r=this.synergySystem.previewNewSynergies(this.skills,s.id);e.push({kind:"new_skill",skillId:s.id,title:s.name,subtitle:`新忍术接入 · ${s.tag}`,description:s.description,currentLevel:0,nextLevel:1,unlocksSynergies:r.length>0?r:void 0,badgeColor:s.color})}for(const s of vm){const r=t.mods[s.id]??0;r>=s.maxStacks||e.push({kind:"mod",modId:s.id,title:s.name,subtitle:`秘卷改装 (${r}/${s.maxStacks})`,description:s.description,currentLevel:r,nextLevel:r+1,badgeColor:s.color})}this.shuffleInPlace(e),e.sort((s,r)=>{const o=(s.isGoldenNext?3:0)+(s.unlocksSynergies&&s.unlocksSynergies.length>0?2:0)+(s.kind==="new_skill"?1:0);return((r.isGoldenNext?3:0)+(r.unlocksSynergies&&r.unlocksSynergies.length>0?2:0)+(r.kind==="new_skill"?1:0)-o)*.4+(Math.random()-.5)});const i=[],n=new Set;for(const s of e){const r=s.skillId?`skill:${s.skillId}`:`mod:${s.modId??s.title}`;if(!n.has(r)&&(n.add(r),i.push(s),i.length>=3))break}for(;i.length<3;){const s=i.length;s===0?i.push({kind:"mod",modId:"reroll_blessing",title:"大师能量共鸣",subtitle:"终极强化祝福",description:"回复 35% 最大生命，并额外获得 +2 次重随次数。",badgeColor:"#eab308"}):s===1?i.push({kind:"mod",modId:"elem_overload",title:"元素极限增幅",subtitle:"终极强化祝福",description:"全元素伤害提升 +12%，元素连携爆伤 +25%。",badgeColor:"#f97316"}):i.push({kind:"mod",modId:"crit_art",title:"黄金忍道奥义",subtitle:"终极强化祝福",description:"暴击率提升 +10%，暴击伤害额外提升 +20%。",badgeColor:"#facc15"})}return i}applyUpgradeCard(t,e,i){const n=new Set(this.synergySystem.getStats().filter(r=>r.active).map(r=>r.id));if(e.kind==="new_skill"&&e.skillId){if(this.skills.length<js&&!this.skills.some(r=>r.id===e.skillId)){const r=ae[e.skillId];this.skills.push({id:e.skillId,level:1,maxLevel:Ps,cooldownTimer:.15,maxCooldown:r.baseCooldown,isGolden:!1})}}else if(e.kind==="upgrade_skill"&&e.skillId){const r=this.skills.find(o=>o.id===e.skillId);if(r&&r.level<r.maxLevel&&(r.level+=1,r.isGolden=r.level>=Ps,r.isGolden)){const o=ae[r.id];i.onBanner(`★ ${o.lv5Name} 已觉醒！`,"#facc15"),i.onScreenShake(.22)}}else if(e.kind==="mod"&&e.modId){const r=Ho[e.modId],o=t.mods[e.modId]??0;switch(t.mods[e.modId]=Math.min(r.maxStacks+3,o+1),e.modId){case"magnet_amp":t.magnetRadius*=1.4;break;case"wind_step":t.speedMultiplier*=1.1,t.dashMaxCooldown*=.8;break;case"crit_art":t.critChance=Math.min(.95,t.critChance+.1);break;case"shield_regen":t.maxShield+=25,t.shield=Math.min(t.maxShield,t.shield+25);break;case"spin_extend":t.spinjitzuMaxTimer+=1.2;break;case"reroll_blessing":t.rerollsLeft+=2,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.35));break}}const s=this.synergySystem.syncActiveSynergies(this.skills);for(const r of s)if(r.active&&!n.has(r.id)){const o=kn[r.id];i.onBanner(`元素连携点亮：${o.name}！`,o.color)}i.onPlaySfx("upgrade_pick")}performSpinjitzuPulse(t,e,i,n){const s=ue[this.ninjaId],r=s.element,o=3.6*(this.ninjaId==="cole"?1.15:1),l=(24+t.level*2.5)*this.getElementalMult(t,r);let d=!1,c=null;for(const h of e){if(h.hp<=0)continue;const u=h.x-t.x,f=h.z-t.z,g=u*u+f*f,v=o+h.radius;if(g<=v*v&&(d=!0,c||(c=h),this.applySkillDamage(h,l,r,t,e,i,n),!h.isBoss&&g>.001)){const m=Math.sqrt(g),p=this.ninjaId==="cole"?1.35:.75;h.x+=u/m*p,h.z+=f/m*p}}d&&c&&(this.ninjaId==="jay"?i.onSpawnFx("thunder_bolt",{x:t.x,z:t.z,targetX:c.x,targetZ:c.z,color:s.accentColor}):this.ninjaId==="zane"&&(c.chillTimer=Math.max(c.chillTimer,2.5))),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:o,color:s.color,accentColor:s.accentColor})}castSkill(t,e,i,n,s){const r=ae[t.id],o=r.element,l=1+(t.level-1)*.24+(t.isGolden?.45:0),d=r.baseDamage*l*this.getElementalMult(e,o);switch(t.id){case"flame_slash":{this.castFlameSlash(t,e,i,d,n,s);break}case"thunder_shuriken":{this.castThunderShuriken(t,e,i,d,n);break}case"frost_shuriken":{this.castFrostShuriken(t,e,i,d,n);break}case"earth_hammer":{this.castEarthHammer(t,e,i,d,n,s);break}case"green_orb":{this.castGreenOrbPulse(t,e,i,d,n);break}case"cyclone_chain":{this.castCycloneChain(t,e,i,d,n,s);break}case"water_shield":{this.castWaterShield(t,e,i,d,n,s);break}case"gold_kunai":{this.castGoldKunai(t,e,i,d,n);break}}}castFlameSlash(t,e,i,n,s,r){const o=ae.flame_slash,l=this.ninjaId==="cole"?1.15:1,d=o.range*(1+(t.level-1)*.1)*(t.isGolden?1.25:1)*l,c=this.findNearestEnemy(e.x,e.z,i,d+3),h=c?Math.atan2(c.x-e.x,c.z-e.z):e.facing,u=Math.sin(h),f=Math.cos(h),g=t.isGolden,v=Math.cos(135*Math.PI/180/2);for(const m of i){if(m.hp<=0)continue;const p=m.x-e.x,M=m.z-e.z,x=Math.hypot(p,M);x>d+m.radius||!g&&x>.05&&p/x*u+M/x*f<v||(this.applySkillDamage(m,n,"fire",e,i,s,r),m.burnTimer=Math.max(m.burnTimer,t.isGolden?4:3),m.burnDps=Math.max(m.burnDps,n*(t.isGolden?.45:.25)))}s.onSpawnFx("flame_slash",{x:e.x,z:e.z,angle:h,dirX:u,dirZ:f,radius:d,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castThunderShuriken(t,e,i,n,s){const r=ae.thunder_shuriken,o=this.findNearestEnemies(e.x,e.z,i,r.range,5),l=t.isGolden?5:2+Math.floor(t.level/2),d=t.isGolden?4:1+Math.floor(t.level/2);for(let c=0;c<l;c++){const h=o[c%Math.max(1,o.length)];let u=e.facing+(c-(l-1)/2)*.18;h&&(u=Math.atan2(h.x-e.x,h.z-e.z),o.length===1&&l>1&&(u+=(c-(l-1)/2)*.16));const f=22;this.projectiles.push({id:this.nextProjId++,kind:"thunder",element:"lightning",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.65,life:.75,pierceLeft:t.isGolden?2:0,chainLeft:d,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#fde047":r.color})}s.onSpawnFx("thunder_shuriken",{x:e.x,z:e.z,count:l,color:t.isGolden?"#fde047":r.color,isGolden:t.isGolden?1:0})}castFrostShuriken(t,e,i,n,s){const r=ae.frost_shuriken,o=this.findNearestEnemy(e.x,e.z,i,r.range),l=o?Math.atan2(o.x-e.x,o.z-e.z):e.facing,d=t.isGolden?7:3+Math.floor((t.level-1)/1),c=t.isGolden?.2:.18;for(let h=0;h<d;h++){const u=l+(h-(d-1)/2)*c,f=18.5;this.projectiles.push({id:this.nextProjId++,kind:"frost",element:"ice",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.6,life:.78,pierceLeft:t.isGolden?2:1,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#7dd3fc":r.color})}s.onSpawnFx("frost_shuriken",{x:e.x,z:e.z,angle:l,count:d,color:t.isGolden?"#7dd3fc":r.color,isGolden:t.isGolden?1:0})}castEarthHammer(t,e,i,n,s,r){const o=ae.earth_hammer,l=this.ninjaId==="cole"?1.15:1,d=o.range*(1+(t.level-1)*.08)*(t.isGolden?1.45:1)*l;this.executeEarthShockwave(e.x,e.z,d,n,t.isGolden,!1,e,i,s,r),t.isGolden&&this.delayedWaves.push({delay:.28,x:e.x,z:e.z,radius:d*1.12,damage:n*.85,isGolden:!0})}executeEarthShockwave(t,e,i,n,s,r,o,l,d,c){const h=this.ninjaId==="cole"?2.6:1.9;for(const u of l){if(u.hp<=0)continue;const f=u.x-t,g=u.z-e,v=f*f+g*g,m=i+u.radius;if(v<=m*m&&(this.applySkillDamage(u,n,"earth",o,l,d,c),!u.isBoss)){if(v>.001){const p=Math.sqrt(v);u.x+=f/p*h,u.z+=g/p*h}(s||r)&&(u.stateTimer=Math.max(u.stateTimer,.9))}}d.onScreenShake(s?.25:.16),d.onSpawnFx("earth_quake",{x:t,z:e,radius:i,color:s?"#facc15":ae.earth_hammer.color,isGolden:s?1:0})}castGreenOrbPulse(t,e,i,n,s){const r=t.isGolden?5:2+Math.floor(t.level/2),o=t.isGolden?3.5:2.9,l=t.isGolden?r:Math.min(2,r),d=this.findNearestEnemies(e.x,e.z,i,13.5,l);for(let c=0;c<l;c++){const h=d[c%Math.max(1,d.length)];if(!h)break;const u=this.orbitAngle+c*Math.PI*2/r,f=e.x+Math.cos(u)*o,g=e.z+Math.sin(u)*o,v=Math.atan2(h.x-f,h.z-g),m=16.5;this.projectiles.push({id:this.nextProjId++,kind:"energy_bolt",element:"energy",x:f,z:g,vx:Math.sin(v)*m,vz:Math.cos(v)*m,speed:m,damage:n*.75,radius:.55,life:1,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,targetEnemyId:h.id,color:t.isGolden?"#facc15":ae.green_orb.color})}}updateGreenOrbs(t,e,i,n,s,r){const o=e.isGolden?5:2+Math.floor(e.level/2),l=e.isGolden?3.5:2.9,d=e.isGolden?4.6:3.4;this.orbitAngle=(this.orbitAngle+d*t)%(Math.PI*2);for(const[f,g]of this.orbHitCooldowns.entries()){const v=g-t;v<=0?this.orbHitCooldowns.delete(f):this.orbHitCooldowns.set(f,v)}const c=1+(e.level-1)*.24+(e.isGolden?.45:0),h=ae.green_orb.baseDamage*.72*c*this.getElementalMult(i,"energy");this.fxPulseTimer-=t;const u=this.fxPulseTimer<=0;u&&(this.fxPulseTimer=.08);for(let f=0;f<o;f++){const g=this.orbitAngle+f*Math.PI*2/o,v=i.x+Math.cos(g)*l,m=i.z+Math.sin(g)*l;u&&s.onSpawnFx("green_orb",{x:v,z:m,radius:e.isGolden?.55:.42,color:e.isGolden?"#facc15":ae.green_orb.color,isGolden:e.isGolden?1:0});const p=e.isGolden?1.1:.9;for(const M of n){if(M.hp<=0||(this.orbHitCooldowns.get(M.id)??0)>0)continue;const x=M.x-v,y=M.z-m,R=p+M.radius;x*x+y*y<=R*R&&(this.orbHitCooldowns.set(M.id,.35),this.applySkillDamage(M,h,"energy",i,n,s,r))}}}castCycloneChain(t,e,i,n,s,r){const o=ae.cyclone_chain,l=o.range*(1+(t.level-1)*.09)*(t.isGolden?1.38:1),d=t.isGolden?2.4:1.25;for(const c of i){if(c.hp<=0)continue;const h=e.x-c.x,u=e.z-c.z,f=Math.hypot(h,u);if(!(f>l+c.radius)){if(!c.isBoss&&f>1.6){const g=Math.min(d,f-1.3);c.x+=h/f*g,c.z+=u/f*g}this.applySkillDamage(c,n,"wind",e,i,s,r),t.isGolden&&c.hp>0&&this.applySkillDamage(c,n*.55,"wind",e,i,s,r)}}s.onSpawnFx("cyclone_chain",{x:e.x,z:e.z,radius:l,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castWaterShield(t,e,i,n,s,r){const o=ae.water_shield,l=e.mods.shield_regen??0,d=(t.isGolden?120:40+t.level*14)+l*25;e.maxShield=Math.max(e.maxShield,d);const c=t.isGolden?60:16+t.level*6;e.shield=Math.min(e.maxShield,e.shield+c);const h=o.range*(1+(t.level-1)*.08)*(t.isGolden?1.4:1),u=t.isGolden?3.2:2.1;for(const f of i){if(f.hp<=0)continue;const g=f.x-e.x,v=f.z-e.z,m=g*g+v*v,p=h+f.radius;if(m<=p*p&&(this.applySkillDamage(f,n,"water",e,i,s,r),!f.isBoss&&m>.001)){const M=Math.sqrt(m);f.x+=g/M*u,f.z+=v/M*u}}this.synergySystem.isSynergyActive("tide_counter")&&this.synergySystem.triggerDirectSynergy("tide_counter",e.x,e.z,e,i,(f,g,v,m)=>r(f,g,v,!1,m),s),s.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:h,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castGoldKunai(t,e,i,n,s){const r=ae.gold_kunai,o=t.isGolden?5:2+Math.floor(t.level/2),l=this.findHighThreatEnemies(e.x,e.z,i,r.range,o),d=t.isGolden?.25:.15;for(let c=0;c<o;c++){const h=l[c%Math.max(1,l.length)];let u=e.facing+(c-(o-1)/2)*.14;h&&(u=Math.atan2(h.x-e.x,h.z-e.z),l.length===1&&o>1&&(u+=(c-(o-1)/2)*.1));const f=25;this.projectiles.push({id:this.nextProjId++,kind:"gold",element:"gold",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.55,life:.72,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:d,critMult:2,hitEnemyIds:new Set,color:r.color})}s.onSpawnFx("gold_kunai",{x:e.x,z:e.z,count:o,color:r.color,isGolden:t.isGolden?1:0})}updateProjectiles(t,e,i,n,s){for(let r=this.projectiles.length-1;r>=0;r--){const o=this.projectiles[r];if(o.life-=t,o.life<=0){this.projectiles.splice(r,1);continue}if(o.kind==="energy_bolt"&&o.targetEnemyId!==void 0){const h=i.find(u=>u.id===o.targetEnemyId&&u.hp>0);if(h){const u=h.x-o.x,f=h.z-o.z,g=Math.hypot(u,f);g>.1&&(o.vx=u/g*o.speed,o.vz=f/g*o.speed)}}const l=o.x,d=o.z;o.x+=o.vx*t,o.z+=o.vz*t;let c=!1;for(const h of i){if(h.hp<=0||o.hitEnemyIds.has(h.id))continue;const u=h.x-o.x,f=h.z-o.z,g=o.radius+h.radius;if(u*u+f*f<=g*g){if(o.hitEnemyIds.add(h.id),this.applySkillDamage(h,o.damage,o.element,e,i,n,s,o.extraCrit,o.critMult),o.kind==="frost"&&o.isGolden?(this.splashDamage(h.x,h.z,2.6,o.damage*.5,"ice",h,e,i,n,s),n.onSpawnFx("frost_ring",{x:h.x,z:h.z,radius:2.6,color:o.color})):o.kind==="thunder"&&o.isGolden&&(this.splashDamage(h.x,h.z,2.4,o.damage*.55,"lightning",h,e,i,n,s),n.onSpawnFx("thunder_bolt",{x:l,z:d,targetX:h.x,targetZ:h.z,color:o.color})),o.chainLeft>0){const v=this.findNearestEnemyExcluding(h.x,h.z,i,9,o.hitEnemyIds);if(v){o.chainLeft-=1;const m=Math.atan2(v.x-h.x,v.z-h.z);o.vx=Math.sin(m)*o.speed,o.vz=Math.cos(m)*o.speed,o.x=h.x,o.z=h.z,o.life=Math.max(o.life,.45),n.onSpawnFx("thunder_bolt",{x:h.x,z:h.z,targetX:v.x,targetZ:v.z,color:o.color});continue}}if(o.pierceLeft>0)o.pierceLeft-=1;else{c=!0;break}}}c&&this.projectiles.splice(r,1)}}splashDamage(t,e,i,n,s,r,o,l,d,c){const h=i*i;for(const u of l){if(u.hp<=0||u===r)continue;const f=u.x-t,g=u.z-e;f*f+g*g<=h&&this.applySkillDamage(u,n,s,o,l,d,c)}}applySkillDamage(t,e,i,n,s,r,o,l=0,d=1.65){const c=Math.min(.95,n.critChance+l),h=Math.random()<c,u=n.mods.crit_art??0,f=this.ninjaId==="kai"&&i==="fire"?.15:0,g=h?d+.2*u+f:1,v=e*g;o(t,v,i,h,!1),this.synergySystem.tryTriggerElementReaction(t,i,n,s,(m,p,M,x)=>o(m,p,M,!1,x),r)}getElementalMult(t,e){const n=1+.12*(t.mods.elem_overload??0),s=this.ninjaId==="kai"&&e==="fire"?1.15:1;return t.damageMultiplier*n*s}findNearestEnemy(t,e,i,n){let s=null,r=n*n;for(const o of i){if(o.hp<=0)continue;const l=o.x-t,d=o.z-e,c=l*l+d*d;c<=r&&(r=c,s=o)}return s}findNearestEnemyExcluding(t,e,i,n,s){let r=null,o=n*n;for(const l of i){if(l.hp<=0||s.has(l.id))continue;const d=l.x-t,c=l.z-e,h=d*d+c*c;h<=o&&(o=h,r=l)}return r}findNearestEnemies(t,e,i,n,s){const r=n*n,o=[];for(const l of i){if(l.hp<=0)continue;const d=l.x-t,c=l.z-e,h=d*d+c*c;h<=r&&o.push({e:l,d2:h})}return o.sort((l,d)=>l.d2-d.d2),o.slice(0,s).map(l=>l.e)}findHighThreatEnemies(t,e,i,n,s){const r=n*n,o=[];for(const l of i){if(l.hp<=0)continue;const d=l.x-t,c=l.z-e,h=d*d+c*c;if(h<=r){const u=(l.isBoss?1e5:l.isElite?1e4:0)+l.hp-Math.sqrt(h)*8;o.push({e:l,score:u})}}return o.sort((l,d)=>d.score-l.score),o.slice(0,s).map(l=>l.e)}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const ol=["fire","lightning","ice","energy"];class Um{constructor(){_(this,"state",null);_(this,"tickTimer",0);_(this,"orbitAngle",0);_(this,"stepIndex",0);_(this,"healCarry",0);_(this,"chargeCarry",0)}reset(){this.state=null,this.tickTimer=0,this.orbitAngle=0,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0}getState(){return this.state?{...this.state}:null}rollSupportCards(){const t=[...Ql];if(this.shuffleInPlace(t),!this.state)return t.slice(0,3).map(r=>({kind:"support",supportId:r.id,title:r.name,subtitle:r.subtitle,description:r.description,color:r.color}));const e=t.filter(r=>r.id!==this.state?.id),n=(e.length>=2?e:t).slice(0,2).map(r=>({kind:"support",supportId:r.id,title:r.name,subtitle:r.subtitle,description:r.description,color:r.color})),s=Mi[this.state.id];return n.push({kind:"supply",title:"维持当前援护 · 战地补给",subtitle:`保留「${s.name}」`,description:"维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！",color:"#22c55e"}),n}applySupportCard(t,e,i){if(t.kind==="supply"){e.hp=e.maxHp,e.maxShield=Math.max(e.maxShield,e.shield+60),e.shield=Math.min(e.maxShield,e.shield+60),i.onBanner("战地补给送达：生命全满 + 60 护盾！","#22c55e"),i.onPlaySfx("upgrade_pick"),i.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:4.5,color:"#22c55e"});return}if(!t.supportId)return;const n=Mi[t.supportId];this.state={id:n.id,cooldownTimer:.35,activeTimer:0,x:e.x+2.2,z:e.z+2.2},this.tickTimer=0,this.stepIndex=0,i.onBanner(`第5格援护就绪：${n.name}！`,n.color),i.onPlaySfx("upgrade_pick")}update(t,e,i,n,s){if(!this.state)return;const r=Mi[this.state.id];if(this.state.activeTimer>0){this.state.activeTimer=Math.max(0,this.state.activeTimer-t),this.updateActiveSupport(t,e,i,n,s),this.state.activeTimer<=0&&(this.state.cooldownTimer=r.cooldown);return}this.state.cooldownTimer-=t,this.state.cooldownTimer<=0&&(this.state.activeTimer=r.duration,this.state.cooldownTimer=0,this.tickTimer=.05,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0,this.state.id==="spinjitzu_turret"?(this.state.x=e.x+Math.sin(e.facing)*2,this.state.z=e.z+Math.cos(e.facing)*2):(this.state.x=e.x+2,this.state.z=e.z+2),n.onSpawnFx(`support_${this.state.id}`,{x:this.state.x,z:this.state.z,color:r.color,duration:r.duration}))}updateActiveSupport(t,e,i,n,s){if(!this.state)return;const r=Mi[this.state.id],o=e.damageMultiplier*(1+(e.level-1)*.08);switch(this.state.id){case"gold_titan":{const l=this.findNearestEnemy(this.state.x,this.state.z,i,22),d=l?l.x:e.x+2.5,c=l?l.z:e.z+2.5,h=d-this.state.x,u=c-this.state.z,f=Math.hypot(h,u);if(f>1.2&&(this.state.x+=h/f*Math.min(f,6.2*t),this.state.z+=u/f*Math.min(f,6.2*t)),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.05;const g=5.8,v=72*o;for(const m of i){if(m.hp<=0)continue;const p=m.x-this.state.x,M=m.z-this.state.z,x=Math.hypot(p,M);x<=g+m.radius?(s(m,v,"earth"),!m.isBoss&&x>.05&&(m.x+=p/x*1.9,m.z+=M/x*1.9)):!m.isBoss&&x<=11&&x>1&&(m.x-=p/x*1.2,m.z-=M/x*1.2)}n.onScreenShake(.24),n.onSpawnFx("earth_quake",{x:this.state.x,z:this.state.z,radius:g,color:r.color,isGolden:1})}break}case"element_dragon":{this.orbitAngle=(this.orbitAngle+2.35*t)%(Math.PI*2);const l=6;if(this.state.x=e.x+Math.cos(this.orbitAngle)*l,this.state.z=e.z+Math.sin(this.orbitAngle)*l,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.36;const d=ol[this.stepIndex%ol.length];this.stepIndex+=1;const c=this.findNearestEnemy(this.state.x,this.state.z,i,10.5)??this.findNearestEnemy(e.x,e.z,i,12),h=c?c.x:this.state.x,u=c?c.z:this.state.z,f=3.8,g=40*o;for(const v of i){if(v.hp<=0)continue;const m=v.x-h,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,d),d==="fire"?(v.burnTimer=Math.max(v.burnTimer,3),v.burnDps=Math.max(v.burnDps,g*.25)):d==="lightning"?v.shockTimer=Math.max(v.shockTimer,3):d==="ice"&&(v.chillTimer=Math.max(v.chillTimer,3)))}n.onSpawnFx("support_dragon",{x:this.state.x,z:this.state.z,targetX:h,targetZ:u,radius:f,element:d,color:r.color})}break}case"bounty_barrage":{if(this.state.x=e.x,this.state.z=e.z,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.65;const l=2;for(let d=0;d<l;d++){const c=this.pickRandomEnemyInRange(e.x,e.z,i,14.5),h=c?c.x+(Math.random()-.5)*2:e.x+(Math.random()-.5)*12,u=c?c.z+(Math.random()-.5)*2:e.z+(Math.random()-.5)*12,f=4.6,g=68*o;for(const v of i){if(v.hp<=0)continue;const m=v.x-h,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,"fire"),v.burnTimer=Math.max(v.burnTimer,3.5),v.burnDps=Math.max(v.burnDps,g*.25))}n.onSpawnFx("synergy_burst",{x:h,z:u,radius:f,color:r.color})}n.onScreenShake(.2)}break}case"spinjitzu_turret":{if(this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.16,this.stepIndex+=1;const l=this.findNearestEnemy(this.state.x,this.state.z,i,16.5);if(l){const d=28*o;s(l,d,"lightning"),n.onSpawnFx("thunder_bolt",{x:this.state.x,z:this.state.z,targetX:l.x,targetZ:l.z,color:r.color})}}break}case"wu_lantern":{if(this.state.x=e.x-1.4,this.state.z=e.z-1.2,this.healCarry+=e.maxHp*.06*t,this.healCarry>=1){const l=Math.floor(this.healCarry);this.healCarry-=l,e.hp=Math.min(e.maxHp,e.hp+l)}if(this.chargeCarry+=8.5*t,this.chargeCarry>=.5&&(e.spinjitzuCharge=Math.min(100,e.spinjitzuCharge+this.chargeCarry),this.chargeCarry=0),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.1;const l=6.2,d=45*o;for(const c of i){if(c.hp<=0)continue;const h=c.x-e.x,u=c.z-e.z,f=Math.hypot(h,u);f<=l+c.radius&&(s(c,d,"gold"),!c.isBoss&&f>.05&&(c.x+=h/f*2.5,c.z+=u/f*2.5))}n.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:l,color:r.color,isGolden:1})}break}}}findNearestEnemy(t,e,i,n){let s=null,r=n*n;for(const o of i){if(o.hp<=0)continue;const l=o.x-t,d=o.z-e,c=l*l+d*d;c<=r&&(r=c,s=o)}return s}pickRandomEnemyInRange(t,e,i,n){const s=n*n,r=[];for(const o of i){if(o.hp<=0)continue;const l=o.x-t,d=o.z-e;l*l+d*d<=s&&r.push(o)}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const zm={skeleton:{hp:48,speed:3.75,damage:13,radius:.55},serpentine:{hp:40,speed:4.8,damage:12,radius:.52},stone_charger:{hp:110,speed:3.1,damage:23,radius:.72},bone_archer:{hp:43,speed:3.4,damage:16,radius:.54},shadow_elite:{hp:245,speed:4.3,damage:29,radius:.85},treasure_goblin:{hp:155,speed:5.5,damage:0,radius:.62},blood_totem:{hp:550,speed:0,damage:0,radius:.72}},Nm={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},Is=3.5;class Fm{constructor(){_(this,"enemies",[]);_(this,"projectiles",[]);_(this,"stunTimers",new Map);_(this,"burnTickTimers",new Map);_(this,"bossStates",new Map);_(this,"spatialGrid",new Map);_(this,"pendingStrikes",[]);_(this,"activeDodgePrompt",null);_(this,"nextEnemyId",1);_(this,"elapsedSec",0);_(this,"ninjaId","kai");_(this,"lastDamageSourceName","暗影敌潮")}reset(t="kai"){this.enemies=[],this.projectiles=[],this.pendingStrikes=[],this.activeDodgePrompt=null,this.stunTimers.clear(),this.burnTickTimers.clear(),this.bossStates.clear(),this.spatialGrid.clear(),this.nextEnemyId=1,this.elapsedSec=0,this.ninjaId=t,this.lastDamageSourceName="暗影敌潮"}getActiveDodgePrompt(){return this.activeDodgePrompt}getLastDamageSource(){return this.lastDamageSourceName}setNinjaId(t){this.ninjaId=t}getProjectiles(){return this.projectiles}spawnEnemy(t,e,i,n,s,r=!1){if(t==="boss_samukai"||t==="boss_pythor"||t==="boss_garmadon"){const f=ge[t],g={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:Math.round(f.baseHp*n),maxHp:Math.round(f.baseHp*n),radius:f.radius,speed:f.speed,damage:Math.round(f.damage*s),isElite:!0,isBoss:!0,bossName:f.name,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,attackCooldown:1.75,visualY:0,damageReduction:0,vulnTimer:0};return this.enemies.push(g),this.bossStates.set(g.id,{skillStep:0,stage:1,phase:"chase",phaseTimer:0,phaseMaxTimer:1,targetX:e,targetZ:i,aoeRadius:4.5,whirlTick:0,phaseText:t==="boss_samukai"?"跃空砸地与赤刃冲锋":f.skillsDesc,leapSlamsLeft:1,p2Triggered:!1,p3Triggered:!1,hadTotemsAlive:!1,totemAttackTimer:2.2,totemLinkFxTimer:.3,p3StrikeTimer:3,chargeTrailTimer:.18}),g}const o=zm[t],l=r||t==="shadow_elite",d=r&&t!=="shadow_elite"?2.4:1,c=r&&t!=="shadow_elite"?1.35:1,h=Math.max(10,Math.round(o.hp*n*d)),u={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:h,maxHp:h,radius:o.radius*(r&&t!=="shadow_elite"?1.25:1),speed:o.speed,damage:Math.max(4,Math.round(o.damage*s*c)),isElite:l,isBoss:!1,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:t==="treasure_goblin"?22:0,chargePhase:t==="stone_charger"?"idle":void 0,attackCooldown:t==="stone_charger"?1.5+Math.random()*1.2:t==="bone_archer"?1.2+Math.random()*1:.4};return this.enemies.push(u),u}spawnBoss(t,e,i,n,s,r){const o=ge[t],l=this.spawnEnemy(t,e,i,n,s,!0);return r.onPlaySfx("boss_spawn"),r.onScreenShake(.45),r.onBanner(`⚠ ${o.title} · ${o.name} 降临战场！`,o.accentColor),r.onSpawnFx("synergy_burst",{x:e,z:i,radius:5.5,color:o.accentColor}),l}damageEnemy(t,e,i,n,s,r=!1,o=!1){if(t.hp<=0)return{killed:!1,finalDamage:0};const l=t.shockTimer>0?1.15:1,d=this.ninjaId==="zane"&&t.chillTimer>0?1.12:1,c=1-Math.max(0,Math.min(.9,t.damageReduction??0)),h=(t.vulnTimer??0)>0?1.4:1,u=Math.max(1,Math.round(e*l*d*c*h));t.hp-=u,t.flashTimer=.12,i==="fire"?(t.burnTimer=Math.max(t.burnTimer,3),t.burnDps=Math.max(t.burnDps,u*.24)):i==="lightning"?t.shockTimer=Math.max(t.shockTimer,3.5):i==="ice"&&(t.chillTimer=Math.max(t.chillTimer,3));const f=h>1;return s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x+(Math.random()-.5)*.4,worldY:t.isBoss?2.6+(t.visualY??0):1.35,worldZ:t.z,amount:u,color:f?"#f97316":o?"#fde047":r?"#fb923c":Nm[i],isCrit:r||f,isSynergy:o,label:f?"破防":o?"连携":r?"暴击":void 0}),s.onHitEnemy(t,u,i,r),t.hp<=0?(t.hp=0,s.onKillEnemy(t),s.onPlaySfx("brick_break"),{killed:!0,finalDamage:u}):{killed:!1,finalDamage:u}}stunAllEnemies(t){for(const e of this.enemies){if(e.hp<=0)continue;const i=e.isBoss?t*.45:t,n=this.stunTimers.get(e.id)??0;this.stunTimers.set(e.id,Math.max(n,i))}}getActiveBossHud(){let t=null;for(const s of this.enemies)s.isBoss&&s.hp>0&&(!t||s.maxHp>=t.maxHp)&&(t=s);if(!t||t.kind!=="boss_samukai"&&t.kind!=="boss_pythor"&&t.kind!=="boss_garmadon")return null;const e=ge[t.kind],i=this.bossStates.get(t.id);let n=i?.phaseText??e.skillsDesc;if(t.kind==="boss_samukai"&&i){const s=i.stage===3?"[P3 · 猩红雷暴狂暴]":i.stage===2?"[P2 · 血雷图腾阵]":"[P1 · 血雷降临]";if((t.vulnTimer??0)>0)n=`${s} 💥 破防眩晕！全伤害 ×1.4 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const r=this.enemies.filter(o=>o.kind==="blood_totem"&&o.ownerBossId===t.id&&o.hp>0).length;n=`${s} 🛡 图腾庇护 75% 减伤 · 剩 ${r}/3 根图腾`}else n=`${s} ${i.phaseText}`}return{id:t.id,kind:t.kind,name:e.name,title:e.title,hp:Math.ceil(t.hp),maxHp:t.maxHp,phaseText:n}}update(t,e,i,n,s,r,o){this.elapsedSec+=t,this.activeDodgePrompt=null;const l=[];for(const c of this.enemies){if(c.hp<=0){if(c.kind==="boss_samukai")for(const u of this.enemies)u.kind==="blood_totem"&&u.ownerBossId===c.id&&(u.hp=0);this.cleanupEnemyMaps(c.id);continue}c.flashTimer>0&&(c.flashTimer=Math.max(0,c.flashTimer-t)),c.shockTimer>0&&(c.shockTimer=Math.max(0,c.shockTimer-t)),c.chillTimer>0&&(c.chillTimer=Math.max(0,c.chillTimer-t)),(c.vulnTimer??0)>0&&(c.vulnTimer=Math.max(0,(c.vulnTimer??0)-t)),c.attackCooldown>0&&(c.attackCooldown=Math.max(0,c.attackCooldown-t));const h=this.stunTimers.get(c.id)??0;if(h>0){const u=h-t;u<=0?this.stunTimers.delete(c.id):this.stunTimers.set(c.id,u)}if(c.burnTimer>0){c.burnTimer=Math.max(0,c.burnTimer-t);const u=(this.burnTickTimers.get(c.id)??0)+t;if(u>=.5){this.burnTickTimers.set(c.id,u-.5);const f=Math.max(1,Math.round(c.burnDps*.5));if(this.damageEnemy(c,f,"fire",e,n,!1,!1).killed||c.hp<=0){this.cleanupEnemyMaps(c.id);continue}}else this.burnTickTimers.set(c.id,u)}l.push(c)}this.enemies=l,this.rebuildSpatialGrid();let d=!1;for(const c of this.enemies){if(c.hp<=0)continue;const h=(this.stunTimers.get(c.id)??0)>0,u=c.chillTimer>0?.55:1;if(h?(c.vx=0,c.vz=0,c.isBoss&&(c.visualY??0)>0&&(c.visualY=Math.max(0,(c.visualY??0)-t*18))):c.isBoss?this.updateBossBehavior(c,t,u,e,i,n,s,r,o):c.kind!=="blood_totem"&&this.updateMinionBehavior(c,t,u,e,n),c.chargePhase!=="charging"&&c.kind!=="blood_totem"){const v=this.computeSeparationForce(c);c.x+=v.fx*t,c.z+=v.fz*t}const f=i.resolveMovement(c.x,c.z,c.radius),g=i.clampToArena(f.x,f.z,c.radius+.5);if(c.x=g.x,c.z=g.z,c.kind!=="treasure_goblin"&&c.kind!=="blood_totem"&&(c.visualY??0)<=.8&&!d&&e.invulnTimer<=0&&e.hp>0){const v=e.x-c.x,m=e.z-c.z,p=c.radius+.52;v*v+m*m<=p*p&&(d=!0,this.applyDamageToPlayer(c.damage,e,n,s,r,He[c.kind]))}}this.updatePendingBloodStrikes(t,e,n,s,r),this.updateEnemyProjectiles(t,e,i,n,s,r)}updateMinionBehavior(t,e,i,n,s){if(t.kind!=="stone_charger"&&t.kind!=="treasure_goblin"&&t.stateTimer>0){t.stateTimer=Math.max(0,t.stateTimer-e),t.vx=0,t.vz=0;return}const r=n.x-t.x,o=n.z-t.z,l=Math.hypot(r,o)||.001,d=r/l,c=o/l;switch(t.kind){case"treasure_goblin":{if(t.stateTimer-=e,t.stateTimer<=0){t.hp=0,s.onBanner("💨 黄金盗宝骷髅带着宝箱逃走了…","#94a3b8");return}const h=t.speed*i,u=-d,f=-c,g=Math.max(Math.abs(t.x),Math.abs(t.z));let v=u,m=f;if(g>64){const p=t.id%2===0?1:-1;v=u*.35-f*.9*p,m=f*.35+u*.9*p;const M=Math.hypot(v,m)||1;v/=M,m/=M}t.vx=v*h,t.vz=m*h,t.x+=t.vx*e,t.z+=t.vz*e;break}case"skeleton":case"shadow_elite":{const h=t.speed*i;t.vx=d*h,t.vz=c*h,t.x+=t.vx*e,t.z+=t.vz*e;break}case"serpentine":{const h=Math.sin(this.elapsedSec*5.2+t.id*1.3)*.45,u=-c,f=d,g=t.speed*i;t.vx=(d+u*h)*g,t.vz=(c+f*h)*g,t.x+=t.vx*e,t.z+=t.vz*e;break}case"stone_charger":{if(t.chargePhase==="windup")t.vx=0,t.vz=0,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="charging",t.stateTimer=.55);else if(t.chargePhase==="charging"){const h=13.8*i,u=t.chargeDirX??d,f=t.chargeDirZ??c;t.vx=u*h,t.vz=f*h,t.x+=t.vx*e,t.z+=t.vz*e,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="idle",t.attackCooldown=3.6)}else if(l<=9.5&&t.attackCooldown<=0)t.chargePhase="windup",t.stateTimer=.8,t.chargeDirX=d,t.chargeDirZ=c,t.vx=0,t.vz=0,s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:d,dirZ:c,length:10.5,width:1.3,duration:.8,color:"#ef4444"});else{const h=t.speed*i;t.vx=d*h,t.vz=c*h,t.x+=t.vx*e,t.z+=t.vz*e}break}case"bone_archer":{const h=t.speed*i;if(l>11.5)t.vx=d*h,t.vz=c*h;else if(l<7.2)t.vx=-d*h*.75,t.vz=-c*h*.75;else{const u=(t.id%2===0?1:-1)*.55;t.vx=-c*h*u,t.vz=d*h*u}if(t.x+=t.vx*e,t.z+=t.vz*e,l<=14.5&&t.attackCooldown<=0){t.attackCooldown=2.45;const u=11.5;this.projectiles.push({x:t.x,z:t.z,vx:d*u,vz:c*u,radius:.35,damage:t.damage,life:1.75,color:"#e2e8f0",sourceName:He.bone_archer}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:d,dirZ:c,speed:u,life:1.75,color:"#e2e8f0"})}break}}}updateBossBehavior(t,e,i,n,s,r,o,l,d){const c=this.bossStates.get(t.id);if(!c)return;if(t.kind==="boss_samukai"){this.updateSamukaiBehavior(t,c,e,i,n,s,r,o,l,d);return}const h=n.x-t.x,u=n.z-t.z,f=Math.hypot(h,u)||.001,g=h/f,v=u/f;if(c.phase==="windup_aoe"){if(t.vx=0,t.vz=0,c.phaseTimer-=e,c.phaseTimer<=0){const M=c.aoeRadius,x=n.x-c.targetX,y=n.z-c.targetZ;x*x+y*y<=(M+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),n,r,o,l,He[t.kind]),r.onScreenShake(.3),r.onSpawnFx("synergy_burst",{x:c.targetX,z:c.targetZ,radius:M,color:t.kind==="boss_garmadon"?"#a855f7":t.kind==="boss_pythor"?"#a3e635":"#dc2626"}),t.kind==="boss_garmadon"&&this.spawnRadialProjectiles(t.x,t.z,8,10.5,Math.round(t.damage*.85),"#a855f7"),c.phase="chase",t.attackCooldown=2.6}return}if(c.phase==="windup_charge"){t.vx=0,t.vz=0,c.phaseTimer-=e,c.phaseTimer<=0&&(c.phase="charging",c.phaseTimer=.65);return}if(c.phase==="charging"){const M=15.5*i;t.vx=(t.chargeDirX??g)*M,t.vz=(t.chargeDirZ??v)*M,t.x+=t.vx*e,t.z+=t.vz*e,c.phaseTimer-=e,c.phaseTimer<=0&&(c.phase="chase",t.attackCooldown=2.5);return}if(c.phase==="whirlwind"){const M=t.speed*1.45*i;t.vx=g*M,t.vz=v*M,t.x+=t.vx*e,t.z+=t.vz*e,c.whirlTick-=e,c.whirlTick<=0&&(c.whirlTick=.45,r.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.4,color:"#18181b",accentColor:"#a855f7"}),f<=3.5&&this.applyDamageToPlayer(Math.round(t.damage*.75),n,r,o,l,He[t.kind])),c.phaseTimer-=e,c.phaseTimer<=0&&(c.phase="chase",t.attackCooldown=2.8);return}const m=t.speed*i;if(t.vx=g*m,t.vz=v*m,t.x+=t.vx*e,t.z+=t.vz*e,t.attackCooldown>0)return;const p=c.skillStep%3;if(c.skillStep+=1,t.kind==="boss_pythor")if(p===0){c.phaseText="毒液扇形弹幕！";const M=Math.atan2(g,v);for(let x=-2;x<=2;x++){const y=M+x*.22,R=10.5,T=Math.sin(y)*R,P=Math.cos(y)*R;this.projectiles.push({x:t.x,z:t.z,vx:T,vz:P,radius:.45,damage:Math.round(t.damage*.85),life:2,color:"#a3e635",sourceName:He.boss_pythor}),r.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:Math.sin(y),dirZ:Math.cos(y),speed:R,life:2,color:"#a3e635"})}t.attackCooldown=2.4}else p===1?(c.phase="windup_aoe",c.phaseTimer=.8,c.targetX=n.x,c.targetZ=n.z,c.aoeRadius=4.2,c.phaseText="蛇怪毒爆锁定！",r.onSpawnFx("warn_circle",{x:c.targetX,z:c.targetZ,radius:c.aoeRadius,duration:.8,color:"#a3e635"})):(c.phaseText="蛇怪大军围剿！",this.summonMinionsAround(t.x,t.z,"serpentine",4,t.maxHp/5600,t.damage/32),t.attackCooldown=2.6);else p===0?(c.phase="windup_aoe",c.phaseTimer=.95,c.targetX=t.x,c.targetZ=t.z,c.aoeRadius=6.2,c.phaseText="暗影冲击波蓄力！",r.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:c.aoeRadius,duration:.95,color:"#a855f7"})):p===1?(c.phase="whirlwind",c.phaseTimer=2.4,c.whirlTick=.1,c.phaseText="四武器毁灭旋风！",r.onBanner("加满都发动「四武器毁灭旋风」注意走位！","#a855f7")):(c.phaseText="暗影军团降临！",this.summonMinionsAround(t.x,t.z,"shadow_elite",2,t.maxHp/11500,t.damage/42),t.attackCooldown=3)}updateSamukaiBehavior(t,e,i,n,s,r,o,l,d,c){const h=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&h<=.7&&(e.p2Triggered=!0,e.stage=2,this.spawnSamukaiBloodTotems(t,e,r,o)),!e.p3Triggered&&h<=.35&&(e.p3Triggered=!0,e.stage=3,t.speed=Math.max(t.speed,6.3),o.onScreenShake(.65),o.onPlaySfx("blood_thunder"),o.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:6.2,color:"#ef4444"}),o.onBanner("🔥 萨穆凯狂暴觉醒【猩红雷暴形态】！二连跃空砸地 + 高频血雷天罚来袭！","#ef4444")),e.hadTotemsAlive){const R=this.enemies.filter(T=>T.kind==="blood_totem"&&T.ownerBossId===t.id&&T.hp>0);if(R.length>0){if(t.damageReduction=.75,e.totemLinkFxTimer-=i,e.totemLinkFxTimer<=0){e.totemLinkFxTimer=.45;for(const T of R)o.onSpawnFx("lightning",{x:T.x,z:T.z,tx:t.x,tz:t.z,color:"#ef4444"})}e.totemAttackTimer-=i,e.totemAttackTimer<=0&&(e.totemAttackTimer=2.6,this.scheduleBloodStrike(s.x+(Math.random()-.5)*1.6,s.z+(Math.random()-.5)*1.6,2.9,.9,Math.round(t.damage*.9),He.blood_totem,o))}else{e.hadTotemsAlive=!1,t.damageReduction=0,t.vulnTimer=6,t.visualY=0,e.phase="chase",this.activeDodgePrompt=null,this.stunTimers.set(t.id,3),o.onPlaySfx("totem_break"),o.onScreenShake(.7),o.onSpawnFx("shockwave",{x:t.x,z:t.z,radius:7.5,duration:.6,color:"#fde047"}),o.onBanner("💥 血雷图腾全破！萨穆凯破防眩晕 3 秒，承受全伤害 ×1.4！","#fde047");return}}if(e.stage===3&&e.phase!=="windup_screen_pulse"&&(e.p3StrikeTimer-=i,e.p3StrikeTimer<=0)){e.p3StrikeTimer=3.2;const R=s.x+s.vx*.35,T=s.z+s.vz*.35;this.scheduleBloodStrike(R,T,2.8,.85,Math.round(t.damage*.95),He.boss_samukai,o)}const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.65:1;if(e.phase==="leap_up"){t.vx=0,t.vz=0,e.phaseTimer-=i;const R=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.sin(Math.min(1,R)*Math.PI*.5)*7.5,R<.42&&(e.targetX+=(s.x-e.targetX)*Math.min(1,i*4.5),e.targetZ+=(s.z-e.targetZ)*Math.min(1,i*4.5)),e.phaseTimer<=0&&(e.phase="leap_slam",e.phaseMaxTimer=.2,e.phaseTimer=.2,e.phaseText="陨石赤刃砸地冲击！");return}if(e.phase==="leap_slam"){e.phaseTimer-=i;const R=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));if(t.x+=(e.targetX-t.x)*Math.min(1,i*16),t.z+=(e.targetZ-t.z)*Math.min(1,i*16),t.visualY=Math.max(0,(1-R)*7.5),t.vx=0,t.vz=0,e.phaseTimer<=0){t.x=e.targetX,t.z=e.targetZ,t.visualY=0;const T=e.aoeRadius,P=s.x-t.x,D=s.z-t.z;P*P+D*D<=(T+.55)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.45),s,o,l,d,He.boss_samukai),o.onPlaySfx("blood_thunder"),o.onScreenShake(.62),o.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:T,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage===3?8:4,11.2,Math.round(t.damage*.8),"#ef4444"),e.leapSlamsLeft-=1,e.leapSlamsLeft>0?(e.phase="leap_up",e.phaseMaxTimer=.68,e.phaseTimer=.68,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5,e.phaseText="猩红二连天降锁定！",o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.85,color:"#ef4444"})):(e.phase="chase",t.attackCooldown=1.85*p)}return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,e.phaseTimer-=i;const R=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(6,R*7.5),this.activeDodgePrompt={title:"⚡ 血雷天罚即将引爆！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#ef4444"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,o.onPlaySfx("blood_thunder"),o.onScreenShake(.85),o.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:30,color:"#ef4444"}),s.isDashing||s.invulnTimer>0?c?.():this.applyDamageToPlayer(Math.round(t.damage*1.45),s,o,l,d,`${He.boss_samukai} · 血雷天罚`),e.phase="chase",t.attackCooldown=2*p);return}if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const R=e.aoeRadius,T=s.x-e.targetX,P=s.z-e.targetZ;T*T+P*P<=(R+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.2),s,o,l,d,He.boss_samukai),o.onScreenShake(.35),o.onSpawnFx("blood_pillar",{x:e.targetX,z:e.targetZ,radius:R,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage>=2?6:4,10.5,Math.round(t.damage*.78),"#ef4444"),e.phase="chase",t.attackCooldown=1.8*p}return}if(e.phase==="windup_charge"){t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="charging",e.phaseTimer=.62,e.chargeTrailTimer=.14);return}if(e.phase==="charging"){const R=17.5*n;t.vx=(t.chargeDirX??v)*R,t.vz=(t.chargeDirZ??m)*R,t.x+=t.vx*i,t.z+=t.vz*i,e.chargeTrailTimer-=i,e.chargeTrailTimer<=0&&(e.chargeTrailTimer=.19,this.scheduleBloodStrike(t.x,t.z,2.6,.85,Math.round(t.damage*.9),He.boss_samukai,o)),e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="chase",t.attackCooldown=1.75*p);return}t.visualY=0;const M=t.speed*n;if(t.vx=v*M,t.vz=m*M,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?4:3,y=e.skillStep%x;e.skillStep+=1,y===0?(e.phase="leap_up",e.phaseMaxTimer=.72,e.phaseTimer=.72,e.leapSlamsLeft=e.stage===3?2:1,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5.2,e.phaseText=e.stage===3?"猩红二连血雷天降！":"血雷陨石天降蓄力！",o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.9,color:"#ef4444"})):y===1?(e.phase="windup_charge",e.phaseTimer=.75,t.chargeDirX=v,t.chargeDirZ=m,e.phaseText="赤刃雷影冲锋瞄准！",o.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:v,dirZ:m,length:14.5,width:2.3,duration:.75,color:"#ef4444"})):y===2?(e.phase="windup_aoe",e.phaseTimer=.75,e.targetX=t.x,e.targetZ=t.z,e.aoeRadius=4.8,e.phaseText="四臂赤刃横扫蓄力！",o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:e.aoeRadius,duration:.75,color:"#ef4444"})):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="⚡ 血雷天罚蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),o.onPlaySfx("dodge_warn"),o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.5,duration:1.35,color:"#ef4444"}),o.onBanner("⚡ 萨穆凯释放全屏【血雷天罚】！抓准时机按 [Space] 瞬步闪避！","#fca5a5"))}spawnSamukaiBloodTotems(t,e,i,n){e.hadTotemsAlive=!0,e.totemAttackTimer=2,t.damageReduction=.75;const s=Math.max(.85,t.maxHp/6200);for(let r=0;r<3;r++){const o=r*Math.PI*2/3+.35,l=t.x+Math.cos(o)*9.5,d=t.z+Math.sin(o)*9.5,c=i.resolveMovement(l,d,1),h=i.clampToArena(c.x,c.z,2.5),u=this.spawnEnemy("blood_totem",h.x,h.z,s,1,!1);u.ownerBossId=t.id,n.onSpawnFx("blood_pillar",{x:u.x,z:u.z,radius:2.2,color:"#ef4444"})}n.onPlaySfx("boss_spawn"),n.onScreenShake(.5),n.onBanner("🛡 萨穆凯开启【血雷图腾阵】获得 75% 减伤！快走近自动集火击碎 3 根图腾！","#ef4444")}scheduleBloodStrike(t,e,i,n,s,r,o){this.pendingStrikes.push({x:t,z:e,radius:i,timer:n,damage:s,sourceName:r}),o.onSpawnFx("warn_circle",{x:t,z:e,radius:i,duration:n,color:"#ef4444"})}updatePendingBloodStrikes(t,e,i,n,s){for(let r=this.pendingStrikes.length-1;r>=0;r--){const o=this.pendingStrikes[r];if(o.timer-=t,o.timer<=0){this.pendingStrikes.splice(r,1),i.onPlaySfx("blood_thunder"),i.onScreenShake(.24),i.onSpawnFx("blood_pillar",{x:o.x,z:o.z,radius:o.radius,color:"#ef4444"});const l=e.x-o.x,d=e.z-o.z;l*l+d*d<=(o.radius+.35)**2&&this.applyDamageToPlayer(o.damage,e,i,n,s,o.sourceName)}}}summonMinionsAround(t,e,i,n,s,r){if(!(this.enemies.length>=145))for(let o=0;o<n&&!(this.enemies.length>=148);o++){const l=o*Math.PI*2/n+Math.random()*.4,d=3.2+Math.random()*1.5;this.spawnEnemy(i,t+Math.cos(l)*d,e+Math.sin(l)*d,Math.max(.9,s),Math.max(.9,r))}}spawnRadialProjectiles(t,e,i,n,s,r){for(let o=0;o<i;o++){const l=o*Math.PI*2/i;this.projectiles.push({x:t,z:e,vx:Math.sin(l)*n,vz:Math.cos(l)*n,radius:.42,damage:s,life:2.2,color:r,sourceName:He.boss_garmadon})}}updateEnemyProjectiles(t,e,i,n,s,r){for(let o=this.projectiles.length-1;o>=0;o--){const l=this.projectiles[o];if(l.life-=t,l.life<=0){this.projectiles.splice(o,1);continue}l.x+=l.vx*t,l.z+=l.vz*t;const d=i.worldSize*.5;if(Math.abs(l.x)>d||Math.abs(l.z)>d){this.projectiles.splice(o,1);continue}if(e.invulnTimer<=0&&e.hp>0){const c=e.x-l.x,h=e.z-l.z,u=l.radius+.5;c*c+h*h<=u*u&&(this.projectiles.splice(o,1),this.applyDamageToPlayer(l.damage,e,n,s,r,l.sourceName??"敌方弹幕"))}}}applyDamageToPlayer(t,e,i,n,s,r="暗影敌潮"){if(e.invulnTimer>0||e.hp<=0)return;this.lastDamageSourceName=r;const o=Math.max(1,Math.round(t));let l=o,d=0;e.shield>0&&(d=Math.min(e.shield,l),e.shield-=d,l-=d);let c=0;if(l>0){const f=e.hp;e.hp=Math.max(0,e.hp-l),c=Math.max(0,Math.round(f-e.hp))}let h=!1;const u=e.hp/Math.max(1,e.maxHp);if(c>0&&e.secondWindCooldown<=0&&(e.hp<=0||u<=.15)){const f=e.secondWindCount===0?1:e.secondWindCount===1?.3:.03;if(Math.random()<f){h=!0,e.secondWindCount+=1,e.secondWindCooldown=45,e.hp<=0&&(e.hp=Math.max(1,Math.round(e.maxHp*.12))),e.invulnTimer=1.8;const g=81;for(const v of this.enemies){if(v.hp<=0||v.isBoss)continue;const m=v.x-e.x,p=v.z-e.z,M=m*m+p*p;if(M<=g&&M>.001){const x=Math.sqrt(M);v.x+=m/x*5.5,v.z+=p/x*5.5,this.stunTimers.set(v.id,1.2)}}i.onPlaySfx("second_wind"),i.onScreenShake(.5),i.onBanner(`⚡ 绝境逢生（第${e.secondWindCount}次）！黄金锁血 · 治愈茶碗已爆出！`,"#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:9,color:"#facc15"})}}if(h||(e.invulnTimer=.42,i.onPlaySfx(c>0?"hurt":"shield_hit"),i.onScreenShake(c>0?.34:.16)),n({totalDamage:o,hpLost:c,shieldLost:Math.round(d),sourceName:r,secondWindTriggered:h}),e.hp<=0&&e.revivesLeft>0){e.revivesLeft-=1,e.hp=Math.round(e.maxHp*.75),e.maxShield=Math.max(e.maxShield,40),e.shield=Math.round(e.maxShield*.6),e.invulnTimer=2.5;const f=100;for(const g of this.enemies){if(g.hp<=0||g.isBoss)continue;const v=g.x-e.x,m=g.z-e.z,p=v*v+m*m;if(p<=f&&p>.001){const M=Math.sqrt(p);g.x+=v/M*6.5,g.z+=m/M*6.5,this.stunTimers.set(g.id,1.5)}}i.onPlaySfx("revive"),i.onScreenShake(.45),i.onBanner("吴大师不屈契约生效！原地复苏震退敌群！","#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:10,color:"#facc15"}),s()}}rebuildSpatialGrid(){this.spatialGrid.clear();for(const t of this.enemies){if(t.hp<=0)continue;const e=this.cellKey(Math.floor(t.x/Is),Math.floor(t.z/Is));let i=this.spatialGrid.get(e);i||(i=[],this.spatialGrid.set(e,i)),i.push(t)}}computeSeparationForce(t){const e=Math.floor(t.x/Is),i=Math.floor(t.z/Is);let n=0,s=0,r=0;for(let o=e-1;o<=e+1;o++)for(let l=i-1;l<=i+1;l++){const d=this.spatialGrid.get(this.cellKey(o,l));if(d)for(const c of d){if(c===t)continue;const h=t.x-c.x,u=t.z-c.z,f=t.radius+c.radius+.12,g=h*h+u*u;if(g<f*f)if(g>4e-4){const v=Math.sqrt(g),m=(f-v)/f*5.2;n+=h/v*m,s+=u/v*m}else n+=(t.id%2===0?1:-1)*2.5,s+=(t.id%3===0?1:-1)*2.5;if(r+=1,r>=16)return{fx:n,fz:s}}}return{fx:n,fz:s}}cellKey(t,e){return t+512<<10|e+512}cleanupEnemyMaps(t){this.stunTimers.delete(t),this.burnTickTimers.delete(t),this.bossStates.delete(t)}}class Bm{constructor(){_(this,"enabled",!0);_(this,"bucketSizeSec",.5);_(this,"bucketCount",10);_(this,"buckets",new Array(10).fill(0));_(this,"bucketIdx",0);_(this,"bucketTimer",0);_(this,"hitTimestamps",[]);_(this,"elapsedSec",0);_(this,"graceTimer",0);_(this,"fatigueBreatherTimer",0);_(this,"fatigueCooldown",0);_(this,"currentSpawnFactor",1);_(this,"currentSpeedFactor",1);_(this,"currentDps",0);_(this,"peakDps",0);_(this,"recentKills",0);_(this,"killWindowTimer",0)}reset(t){this.enabled=t,this.buckets.fill(0),this.bucketIdx=0,this.bucketTimer=0,this.hitTimestamps=[],this.elapsedSec=0,this.graceTimer=10,this.fatigueBreatherTimer=0,this.fatigueCooldown=0,this.currentSpawnFactor=1,this.currentSpeedFactor=1,this.currentDps=0,this.peakDps=0,this.recentKills=0,this.killWindowTimer=0}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}recordDamage(t){t<=0||(this.buckets[this.bucketIdx]+=t)}recordKill(){this.recentKills+=1}recordPlayerHit(t){this.hitTimestamps.push(this.elapsedSec);const e=this.elapsedSec-10;for(;this.hitTimestamps.length>0&&this.hitTimestamps[0]<e;)this.hitTimestamps.shift();this.enabled&&this.fatigueCooldown<=0&&(this.hitTimestamps.length>=3||t<=.35)&&(this.fatigueBreatherTimer=8,this.fatigueCooldown=24)}notifyPowerSpike(t=12){this.graceTimer=Math.max(this.graceTimer,t)}update(t,e){for(this.elapsedSec+=t,this.bucketTimer+=t;this.bucketTimer>=this.bucketSizeSec;)this.bucketTimer-=this.bucketSizeSec,this.bucketIdx=(this.bucketIdx+1)%this.bucketCount,this.buckets[this.bucketIdx]=0;let i=0;for(let l=0;l<this.bucketCount;l++)i+=this.buckets[l];if(this.currentDps=i/(this.bucketSizeSec*this.bucketCount),this.currentDps>this.peakDps&&(this.peakDps=this.currentDps),this.killWindowTimer+=t,this.killWindowTimer>=5&&(this.killWindowTimer-=5,this.recentKills=Math.floor(this.recentKills*.35)),this.graceTimer>0&&(this.graceTimer=Math.max(0,this.graceTimer-t)),this.fatigueBreatherTimer>0&&(this.fatigueBreatherTimer=Math.max(0,this.fatigueBreatherTimer-t)),this.fatigueCooldown>0&&(this.fatigueCooldown=Math.max(0,this.fatigueCooldown-t)),!this.enabled)return this.currentSpawnFactor=1,this.currentSpeedFactor=1,{spawnRateFactor:1,enemySpeedFactor:1,isFatigueBreather:!1,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)};let n=1,s=1;const r=this.fatigueBreatherTimer>0;if(r)n=.8,s=.86;else{const l=48+this.elapsedSec*1.15,d=this.currentDps/Math.max(30,l);d>1.25||this.recentKills>=14?(n=Math.min(1.35,1+(d-1.15)*.28),s=1.04):d<.72&&e<.75&&(n=Math.max(.8,1-(.78-d)*.32),s=.94),this.graceTimer>0&&(n=Math.min(n,1),s=Math.min(s,1))}const o=Math.min(1,t*1.8);return this.currentSpawnFactor+=(n-this.currentSpawnFactor)*o,this.currentSpeedFactor+=(s-this.currentSpeedFactor)*o,{spawnRateFactor:Number(this.currentSpawnFactor.toFixed(3)),enemySpeedFactor:Number(this.currentSpeedFactor.toFixed(3)),isFatigueBreather:r,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)}}getPeakDps(){return Math.round(this.peakDps)}}const rl=["boss_samukai","boss_pythor","boss_garmadon"],Ui=[{id:"skeleton_ring",label:"骷髅围攻环",color:"#ef4444",banner:"💀 暗影潮汐 · 骷髅围攻环正在合围！"},{id:"serpentine_rush",label:"蛇怪疾风潮",color:"#84cc16",banner:"🐍 暗影潮汐 · 蛇怪疾风潮突袭来袭！"},{id:"stone_phalanx",label:"石甲冲锋阵",color:"#f97316",banner:"🛡 暗影潮汐 · 石甲冲锋阵集结推进！"}];class Om{constructor(){_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"customDifficulty",{...si});_(this,"spawnTimer",0);_(this,"samukaiSpawned",!1);_(this,"pythorSpawned",!1);_(this,"garmadonSpawned",!1);_(this,"garmadonId",null);_(this,"victoryEmitted",!1);_(this,"nextEndlessBossAtSec",120);_(this,"endlessBossCount",0);_(this,"lastEndlessTier",0);_(this,"pacingPhase","normal");_(this,"pacingTimer",42);_(this,"tideThemeIndex",0);_(this,"activeTideTheme","skeleton_ring");_(this,"tideBurstDone",!1);_(this,"nextGoblinAtSec",58)}reset(t,e,i){this.mode=t,this.difficulty=e,this.customDifficulty=i?{...i}:{...si},this.spawnTimer=.6,this.samukaiSpawned=!1,this.pythorSpawned=!1,this.garmadonSpawned=!1,this.garmadonId=null,this.victoryEmitted=!1,this.nextEndlessBossAtSec=120,this.endlessBossCount=0,this.lastEndlessTier=0,this.pacingPhase="normal",this.pacingTimer=42,this.tideThemeIndex=0,this.activeTideTheme="skeleton_ring",this.tideBurstDone=!1,this.nextGoblinAtSec=55+Math.random()*14}getDifficultyMods(){return Ni(this.difficulty,this.customDifficulty)}update(t,e,i,n,s,r,o,l){const d=this.getDifficultyMods(),c=l?.spawnRateFactor??1,h=l?.enemySpeedFactor??1,u=this.advancePacing(t,e,i,n,s,r,o,d,h);if(e>=this.nextGoblinAtSec){this.nextGoblinAtSec=e+75+Math.random()*20;const v=this.pickSpawnPoint(i,n,s,14,19),m=d.enemyHpMult*(1+Math.min(2.2,e/300)),p=r.spawnEnemy("treasure_goblin",v.x,v.z,m,1,!1);p.speed*=Math.min(1.18,d.enemySpeedMult),o.onPlaySfx("goblin_spawn"),o.onBanner("💰 黄金盗宝骷髅现身！快追击抢夺宝箱与免费升级（留意小地图金标）！","#fde047")}if(this.mode==="boss_10m"){if(this.garmadonSpawned&&!this.victoryEmitted&&!r.enemies.some(p=>(this.garmadonId!==null?p.id===this.garmadonId:p.kind==="boss_garmadon")&&p.hp>0))return this.victoryEmitted=!0,{victoryTriggered:!0,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud};let v;if(!this.samukaiSpawned&&e>=ge.boss_samukai.spawnTimeSec){this.samukaiSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=r.spawnBoss("boss_samukai",m.x,m.z,d.enemyHpMult*1.15,d.enemyDamageMult*1.2,o);p.speed*=d.enemySpeedMult,v=p}if(!this.pythorSpawned&&e>=ge.boss_pythor.spawnTimeSec){this.pythorSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=r.spawnBoss("boss_pythor",m.x,m.z,d.enemyHpMult*1.15,d.enemyDamageMult*1.2,o);p.speed*=d.enemySpeedMult,v=p}if(!this.garmadonSpawned&&e>=ge.boss_garmadon.spawnTimeSec){this.garmadonSpawned=!0;const m=this.pickSpawnPoint(i,n,s,18,22),p=r.spawnBoss("boss_garmadon",m.x,m.z,d.enemyHpMult*1.15,d.enemyDamageMult*1.2,o);p.speed*=d.enemySpeedMult,this.garmadonId=p.id,v=p}return this.updateBossModeWaves(t,e,i,n,s,r,c,h),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:v}}const f=Math.floor(e/30);f>this.lastEndlessTier&&(this.lastEndlessTier=f,f%2===0&&o.onBanner(`无尽第 ${f+1} 浪：敌潮强度再次提升！`,"#f97316"));let g;if(e>=this.nextEndlessBossAtSec){const v=rl[this.endlessBossCount%rl.length];this.endlessBossCount+=1,this.nextEndlessBossAtSec+=120;const m=1+(this.endlessBossCount-1)*.45,p=this.pickSpawnPoint(i,n,s,18,22),M=r.spawnBoss(v,p.x,p.z,d.enemyHpMult*1.15*m,d.enemyDamageMult*1.2*(1+(this.endlessBossCount-1)*.18),o);M.speed*=d.enemySpeedMult,g=M}return this.updateEndlessWaves(t,f,i,n,s,r,c,h),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:g}}advancePacing(t,e,i,n,s,r,o,l,d){let c=!1;if(this.pacingTimer-=t,this.pacingTimer<=0)if(this.pacingPhase==="normal"){const u=Ui[this.tideThemeIndex%Ui.length];this.tideThemeIndex+=1,this.activeTideTheme=u.id,this.pacingPhase="tide_warning",this.pacingTimer=3,this.tideBurstDone=!1,o.onPlaySfx("tide_warn"),o.onBanner(`⚠ 3秒后触发【${u.label}】！准备迎战！`,u.color)}else if(this.pacingPhase==="tide_warning"){const u=Ui.find(f=>f.id===this.activeTideTheme)??Ui[0];this.pacingPhase="tide_active",this.pacingTimer=18,o.onBanner(u.banner,u.color),this.tideBurstDone||(this.tideBurstDone=!0,this.spawnTideFormation(this.activeTideTheme,e,i,n,s,r,l,d))}else this.pacingPhase==="tide_active"?(this.pacingPhase="breather",this.pacingTimer=10,c=!0,o.onBanner("🍵 旋风喘息期！敌潮放缓，吴大师治愈茶碗已送达！","#34d399")):(this.pacingPhase="normal",this.pacingTimer=29);let h=null;if(this.pacingPhase==="tide_warning"){const u=Ui.find(f=>f.id===this.activeTideTheme)??Ui[0];h={kind:"tide_warning",label:`⚠ 潮汐预警 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else if(this.pacingPhase==="tide_active"){const u=Ui.find(f=>f.id===this.activeTideTheme)??Ui[0];h={kind:"tide_active",label:`🌊 暗影潮汐 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else this.pacingPhase==="breather"&&(h={kind:"breather",label:"🍵 旋风喘息期 · 恢复整备",timeLeftSec:Math.max(0,this.pacingTimer),color:"#34d399"});return{spawnBreatherHeal:c,hud:h}}spawnTideFormation(t,e,i,n,s,r,o,l){const d=Math.min(1.5,e/600),c=o.enemyHpMult*(1+d*1.9),h=o.enemyDamageMult*(1+d*.75),u=o.enemySpeedMult*l;if(t==="skeleton_ring"){for(let g=0;g<12;g++){const v=g/12*Math.PI*2,m=i+Math.cos(v)*15,p=n+Math.sin(v)*15,M=s.clampToArena(m,p,1.5),x=s.resolveMovement(M.x,M.z,.8),y=r.spawnEnemy(g%4===0?"bone_archer":"skeleton",x.x,x.z,c,h,g===0);y.speed*=u}return}if(t==="serpentine_rush"){const f=Math.random()*Math.PI*2;for(let g=0;g<12;g++){const v=f+(g-5.5)*.14,m=15+g%3*1.8,p=s.clampToArena(i+Math.cos(v)*m,n+Math.sin(v)*m,1.5),M=s.resolveMovement(p.x,p.z,.8),x=r.spawnEnemy("serpentine",M.x,M.z,c,h,g===6);x.speed*=u*1.08}return}for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=s.clampToArena(i+Math.cos(g)*16.5,n+Math.sin(g)*16.5,1.5),m=s.resolveMovement(v.x,v.z,.9),p=f%2===0?"stone_charger":"bone_archer",M=r.spawnEnemy(p,m.x,m.z,c,h,f===0);M.speed*=u}}getPacingSpawnMult(){return this.pacingPhase==="tide_active"?1.68:this.pacingPhase==="breather"?.45:1}pickEnemyByPacingOrDefault(t){if(this.pacingPhase!=="tide_active")return t;const e=Math.random();return this.activeTideTheme==="skeleton_ring"?e<.72?"skeleton":"bone_archer":this.activeTideTheme==="serpentine_rush"?e<.82?"serpentine":"shadow_elite":e<.55?"stone_charger":e<.85?"bone_archer":"skeleton"}updateBossModeWaves(t,e,i,n,s,r,o,l){const d=this.getDifficultyMods(),c=this.getPacingSpawnMult(),h=Math.min(1,e/600),u=Math.round((30+h*88)*Math.min(1.4,Math.max(.7,d.spawnRateMult))*(this.pacingPhase==="tide_active"?1.15:1));if(this.spawnTimer-=t,this.spawnTimer>0)return;const f=Math.max(.3,1.08-h*.75);if(this.spawnTimer=f/Math.max(.35,d.spawnRateMult*c*o),r.enemies.length>=u)return;const g=e<75?2:e<240?3:e<450?4:5,v=d.enemyHpMult*(1+h*2.2),m=d.enemyDamageMult*(1+h*.85);for(let p=0;p<g&&!(r.enemies.length>=u);p++){const M=this.pickEnemyByPacingOrDefault(this.pickBossModeEnemyKind(e)),x=M!=="shadow_elite"&&e>90&&Math.random()<.05+h*.07,y=this.pickSpawnPoint(i,n,s,17,23),R=r.spawnEnemy(M,y.x,y.z,v,m,x);R.speed*=d.enemySpeedMult*l}}updateEndlessWaves(t,e,i,n,s,r,o,l){const d=this.getDifficultyMods(),c=this.getPacingSpawnMult(),h=Math.min(155,Math.round((34+e*6)*Math.min(1.35,Math.max(.75,d.spawnRateMult))*(this.pacingPhase==="tide_active"?1.12:1)));if(this.spawnTimer-=t,this.spawnTimer>0)return;const u=Math.max(.22,1*Math.pow(.92,e));if(this.spawnTimer=u/Math.max(.35,d.spawnRateMult*c*o),r.enemies.length>=h)return;const f=Math.min(6,2+Math.floor(e/3)),g=d.enemyHpMult*(1+e*.25+Math.pow(e,1.32)*.038),v=d.enemyDamageMult*(1+e*.1),m=Math.min(1.55,1+e*.025)*d.enemySpeedMult*l;for(let p=0;p<f&&!(r.enemies.length>=h);p++){const M=this.pickEnemyByPacingOrDefault(this.pickEndlessEnemyKind(e)),x=M!=="shadow_elite"&&e>=2&&Math.random()<Math.min(.2,.04+e*.012),y=this.pickSpawnPoint(i,n,s,17,24),R=r.spawnEnemy(M,y.x,y.z,g,v,x);R.speed*=m}}pickBossModeEnemyKind(t){const e=Math.random();return t<40?e<.7?"skeleton":"serpentine":t<105?e<.44?"skeleton":e<.78?"serpentine":"stone_charger":t<220?e<.32?"skeleton":e<.6?"serpentine":e<.8?"stone_charger":"bone_archer":e<.26?"skeleton":e<.5?"serpentine":e<.7?"stone_charger":e<.88?"bone_archer":"shadow_elite"}pickEndlessEnemyKind(t){const e=Math.random();return t<2?e<.6?"skeleton":"serpentine":t<4?e<.4?"skeleton":e<.7?"serpentine":e<.88?"stone_charger":"bone_archer":e<.25?"skeleton":e<.48?"serpentine":e<.68?"stone_charger":e<.86?"bone_archer":"shadow_elite"}pickSpawnPoint(t,e,i,n,s){for(let o=0;o<5;o++){const l=Math.random()*Math.PI*2,d=n+Math.random()*(s-n),c=t+Math.cos(l)*d,h=e+Math.sin(l)*d,u=i.clampToArena(c,h,2),f=i.resolveMovement(u.x,u.z,1);if((f.x-t)*(f.x-t)+(f.z-e)*(f.z-e)>=121)return f}const r=i.clampToArena(t+(t>0?-n:n),e+(e>0?-n:n),2);return i.resolveMovement(r.x,r.z,1)}}class Gm{constructor(t=document.body){_(this,"container");_(this,"pressedKeys",new Set);_(this,"dashPressed",!1);_(this,"spinjitzuPressed",!1);_(this,"interactPressed",!1);_(this,"toggleMapPressed",!1);_(this,"togglePausePressed",!1);_(this,"pickCardIndex",null);_(this,"rerollPressed",!1);_(this,"zoomDelta",0);_(this,"resetZoomPressed",!1);_(this,"lastPinchDist",null);_(this,"touchMode","auto");_(this,"activeTouchDetected",!1);_(this,"inGame",!1);_(this,"joyPointerId",null);_(this,"joyMoveX",0);_(this,"joyMoveZ",0);_(this,"joyOriginX",0);_(this,"joyOriginY",0);_(this,"touchLayer");_(this,"joyBase");_(this,"joyStick");_(this,"btnDash");_(this,"btnSpin");_(this,"btnInteract");_(this,"btnMap");_(this,"btnPause");_(this,"disposed",!1);_(this,"onKeyDown",t=>{const e=t.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const i=t.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")){e==="Escape"&&i.blur();return}if(this.pressedKeys.add(e),this.activeTouchDetected&&this.touchMode==="auto"&&(this.activeTouchDetected=!1,this.updateTouchVisibility()),!t.repeat)switch(e){case"Space":case"ShiftLeft":case"ShiftRight":this.dashPressed=!0;break;case"KeyQ":this.spinjitzuPressed=!0;break;case"KeyE":this.interactPressed=!0;break;case"Tab":this.toggleMapPressed=!0;break;case"Escape":case"KeyP":this.togglePausePressed=!0;break;case"Digit1":case"Numpad1":this.pickCardIndex=0;break;case"Digit2":case"Numpad2":this.pickCardIndex=1;break;case"Digit3":case"Numpad3":this.pickCardIndex=2;break;case"KeyR":this.rerollPressed=!0;break;case"Equal":case"NumpadAdd":this.zoomDelta-=.14;break;case"Minus":case"NumpadSubtract":this.zoomDelta+=.14;break;case"Digit0":case"Numpad0":this.resetZoomPressed=!0;break}});_(this,"onKeyUp",t=>{this.pressedKeys.delete(t.code)});_(this,"onWindowBlur",()=>{this.pressedKeys.clear(),this.resetJoystick()});_(this,"onWheel",t=>{const e=t.target;if(e&&e.closest(".modal-scrollable"))return;const i=Math.sign(t.deltaY);i!==0&&(this.zoomDelta+=i*.08)});_(this,"onTouchPinchStart",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1];this.lastPinchDist=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY)});_(this,"onTouchPinchMove",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1],n=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY);if(this.lastPinchDist!==null&&n>10){const s=n-this.lastPinchDist;Math.abs(s)>1.5&&(this.zoomDelta-=s*.0055)}this.lastPinchDist=n});_(this,"onTouchPinchEnd",t=>{t.touches.length<2&&(this.lastPinchDist=null)});_(this,"onGlobalPointerDown",t=>{this.touchMode==="auto"&&(t.pointerType==="touch"?this.activeTouchDetected||(this.activeTouchDetected=!0,this.updateTouchVisibility()):t.pointerType==="mouse"&&this.activeTouchDetected&&(this.activeTouchDetected=!1,this.updateTouchVisibility()))});this.container=t,this.touchLayer=document.createElement("div"),this.touchLayer.className="touch-controls-layer hidden",this.joyBase=document.createElement("div"),this.joyBase.className="touch-joystick-base",this.joyStick=document.createElement("div"),this.joyStick.className="touch-joystick-knob",this.joyBase.appendChild(this.joyStick);const e=document.createElement("div");e.className="touch-action-cluster",this.btnInteract=this.createTouchButton("touch-btn touch-btn-interact","E","互动"),this.btnDash=this.createTouchButton("touch-btn touch-btn-dash","⚡","瞬步"),this.btnSpin=this.createTouchButton("touch-btn touch-btn-spin","旋","旋风"),e.appendChild(this.btnInteract),e.appendChild(this.btnDash),e.appendChild(this.btnSpin);const i=document.createElement("div");i.className="touch-util-cluster",this.btnMap=this.createTouchButton("touch-util-btn","图",""),this.btnPause=this.createTouchButton("touch-util-btn","停",""),i.appendChild(this.btnMap),i.appendChild(this.btnPause),this.touchLayer.appendChild(this.joyBase),this.touchLayer.appendChild(e),this.touchLayer.appendChild(i),this.container.appendChild(this.touchLayer),this.bindDesktopEvents(),this.bindTouchEvents(),this.updateTouchVisibility()}setTouchMode(t){this.touchMode=t,this.updateTouchVisibility()}setInGame(t){this.inGame=t,t||this.resetJoystick(),this.updateTouchVisibility()}setTouchButtonHints(t,e){this.btnSpin.classList.toggle("is-ready",t),this.btnInteract.classList.toggle("is-ready",e)}consumeInput(){let t=0,e=0;(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&(t-=1),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&(t+=1),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&(e-=1),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&(e+=1),(Math.abs(this.joyMoveX)>.01||Math.abs(this.joyMoveZ)>.01)&&(t+=this.joyMoveX,e+=this.joyMoveZ);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const n={moveX:t,moveZ:e,dashPressed:this.dashPressed,spinjitzuPressed:this.spinjitzuPressed,interactPressed:this.interactPressed,toggleMapPressed:this.toggleMapPressed,togglePausePressed:this.togglePausePressed,pickCardIndex:this.pickCardIndex,rerollPressed:this.rerollPressed,zoomDelta:this.zoomDelta,resetZoomPressed:this.resetZoomPressed};return this.dashPressed=!1,this.spinjitzuPressed=!1,this.interactPressed=!1,this.toggleMapPressed=!1,this.togglePausePressed=!1,this.pickCardIndex=null,this.rerollPressed=!1,this.zoomDelta=0,this.resetZoomPressed=!1,n}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointerdown",this.onGlobalPointerDown),window.removeEventListener("touchstart",this.onTouchPinchStart),window.removeEventListener("touchmove",this.onTouchPinchMove),window.removeEventListener("touchend",this.onTouchPinchEnd),window.removeEventListener("touchcancel",this.onTouchPinchEnd),this.container.classList.remove("has-touch-controls"),this.touchLayer.remove())}bindDesktopEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("pointerdown",this.onGlobalPointerDown,{passive:!0}),window.addEventListener("touchstart",this.onTouchPinchStart,{passive:!0}),window.addEventListener("touchmove",this.onTouchPinchMove,{passive:!0}),window.addEventListener("touchend",this.onTouchPinchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onTouchPinchEnd,{passive:!0})}createTouchButton(t,e,i){const n=document.createElement("button");n.type="button",n.className=t;const s=document.createElement("span");if(s.className="touch-btn-icon",s.textContent=e,n.appendChild(s),i){const r=document.createElement("span");r.className="touch-btn-label",r.textContent=i,n.appendChild(r)}return n}bindTouchEvents(){this.joyBase.addEventListener("pointerdown",n=>{if(this.joyPointerId!==null)return;n.preventDefault(),this.joyPointerId=n.pointerId,this.joyBase.setPointerCapture(n.pointerId);const s=this.joyBase.getBoundingClientRect();this.joyOriginX=s.left+s.width/2,this.joyOriginY=s.top+s.height/2,this.joyBase.classList.add("is-active"),this.updateJoystickFromPoint(n.clientX,n.clientY,46)}),this.joyBase.addEventListener("pointermove",n=>{n.pointerId===this.joyPointerId&&(n.preventDefault(),this.updateJoystickFromPoint(n.clientX,n.clientY,46))});const e=n=>{n.pointerId===this.joyPointerId&&this.resetJoystick()};this.joyBase.addEventListener("pointerup",e),this.joyBase.addEventListener("pointercancel",e);const i=(n,s)=>{n.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),n.classList.add("is-pressed"),s()});const r=()=>{n.classList.remove("is-pressed")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),n.addEventListener("pointerleave",r)};i(this.btnDash,()=>{this.dashPressed=!0}),i(this.btnSpin,()=>{this.spinjitzuPressed=!0}),i(this.btnInteract,()=>{this.interactPressed=!0}),i(this.btnMap,()=>{this.toggleMapPressed=!0}),i(this.btnPause,()=>{this.togglePausePressed=!0})}updateJoystickFromPoint(t,e,i){const n=t-this.joyOriginX,s=e-this.joyOriginY,r=Math.hypot(n,s),o=Math.min(r,i),l=Math.atan2(s,n),d=Math.cos(l)*o,c=Math.sin(l)*o;this.joyStick.style.transform=`translate(${d.toFixed(1)}px, ${c.toFixed(1)}px)`;const h=o/i;if(h<.12)this.joyMoveX=0,this.joyMoveZ=0;else{const u=(h-.12)/.88;this.joyMoveX=Math.cos(l)*u,this.joyMoveZ=Math.sin(l)*u}}resetJoystick(){this.joyPointerId=null,this.joyMoveX=0,this.joyMoveZ=0,this.joyBase.classList.remove("is-active"),this.joyStick.style.transform="translate(0px, 0px)"}isTouchEnabled(){if(this.touchMode==="on")return!0;if(this.touchMode==="off"||typeof window>"u")return!1;if(this.activeTouchDetected)return!0;const t=window.matchMedia?window.matchMedia("(pointer: coarse)").matches:!1,e=window.matchMedia?window.matchMedia("(any-pointer: fine)").matches:!1;return t&&!e}updateTouchVisibility(){const t=this.inGame&&this.isTouchEnabled();this.touchLayer.classList.toggle("hidden",!t),this.container.classList.toggle("has-touch-controls",t)}}const ll=280,Us={silver:"#cbd5e1",gold:"#facc15",blue:"#38bdf8",purple:"#c084fc"};class Hm{constructor(t){_(this,"scene");_(this,"root",new Tt);_(this,"brickGeo",new Rt(.26,.18,.36));_(this,"ringGeo",new Dn(.76,1,32));_(this,"discGeo",new ia(1,28));_(this,"slashGeo",new Dn(.55,1,20,1,-.85,1.7));_(this,"pillarGeo",new Dt(.55,.95,7.5,16,1,!0));_(this,"planeGeo",new We(1,1));_(this,"spikeGeo",new ye(.24,.95,5));_(this,"xpGeo",new wi(.26,0));_(this,"studBaseGeo",new Dt(.26,.26,.1,14));_(this,"studTopGeo",new Dt(.15,.15,.08,12));_(this,"bowlGeo",new Dt(.36,.2,.26,12));_(this,"frenzyGeo",new wi(.38,0));_(this,"magnetArcGeo",new bi(.28,.09,8,16,Math.PI));_(this,"colorMatCache",new Map);_(this,"xpMat",new ee({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.18,metalness:.2}));_(this,"healMat",new ee({color:"#10b981",emissive:"#34d399",emissiveIntensity:.55,roughness:.25,metalness:.2}));_(this,"frenzyMat",new ee({color:"#fbbf24",emissive:"#f97316",emissiveIntensity:.78,roughness:.15,metalness:.65}));_(this,"magnetRedMat",new ee({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"magnetBlueMat",new ee({color:"#3b82f6",emissive:"#2563eb",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"studMats");_(this,"brickPool",[]);_(this,"brickCursor",0);_(this,"activeFxList",[]);_(this,"activePickups",new Map);_(this,"freeXpPool",[]);_(this,"freeStudPool",[]);_(this,"freeRelicPools",{magnet:[],heal:[],frenzy:[]});_(this,"elapsedTime",0);this.scene=t,this.root.name="LegoFxRoot",this.scene.add(this.root),this.studMats={silver:this.makeStudMat(Us.silver),gold:this.makeStudMat(Us.gold),blue:this.makeStudMat(Us.blue),purple:this.makeStudMat(Us.purple)};const e=this.getBrickMat("#e2e8f0");for(let i=0;i<ll;i++){const n=new U(this.brickGeo,e);n.visible=!1,this.root.add(n),this.brickPool.push({active:!1,mesh:n,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,life:.8,baseScale:1})}}makeStudMat(t){return new ee({color:t,emissive:t,emissiveIntensity:.28,roughness:.22,metalness:.72})}getBrickMat(t){const e=this.colorMatCache.get(t);if(e)return e;const i=new ee({color:t,roughness:.38,metalness:.18});return this.colorMatCache.set(t,i),i}spawnBrickBurst(t,e,i,n=10){const s=this.getBrickMat(i),r=Math.min(28,Math.max(1,n));for(let o=0;o<r;o++){const l=this.brickPool[this.brickCursor];this.brickCursor=(this.brickCursor+1)%ll;const d=Math.random()*Math.PI*2,c=2.6+Math.random()*5.8;l.active=!0,l.mesh.material=s,l.mesh.visible=!0,l.mesh.position.set(t+(Math.random()-.5)*.45,.55+Math.random()*.6,e+(Math.random()-.5)*.45),l.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),l.baseScale=.65+Math.random()*.65,l.mesh.scale.setScalar(l.baseScale),l.vx=Math.cos(d)*c,l.vy=3.8+Math.random()*4.5,l.vz=Math.sin(d)*c,l.rx=(Math.random()-.5)*14,l.ry=(Math.random()-.5)*14,l.rz=(Math.random()-.5)*14,l.age=0,l.life=.65+Math.random()*.4}}spawnSkillFx(t,e){const i=Number(e.x??0),n=Number(e.z??0),s=e.tx!==void 0?Number(e.tx):e.toX!==void 0?Number(e.toX):i,r=e.tz!==void 0?Number(e.tz):e.toZ!==void 0?Number(e.toZ):n,o=Math.max(.5,Number(e.radius??e.range??3.6)),l=Number(e.angle??e.facing??0),d=Math.max(.12,Number(e.duration??.38)),c=String(e.color??this.defaultColorForFx(t));if(t==="charge_line"){const g=Math.max(2,Number(e.length??11)),v=Math.max(.6,Number(e.width??1.5)),m=e.tx!==void 0||e.toX!==void 0?Math.atan2(s-i,r-n):l,p=new Tt;p.position.set(i,.06,n),p.rotation.y=m;const M=new oe({color:"#ef4444",transparent:!0,opacity:.36,side:te,depthWrite:!1}),x=new oe({color:"#fca5a5",transparent:!0,opacity:.85,side:te,depthWrite:!1}),y=new U(this.planeGeo,M);y.rotation.x=-Math.PI*.5,y.scale.set(v,g,1),y.position.set(0,0,g*.5);const R=new U(this.planeGeo,x);R.rotation.x=-Math.PI*.5,R.scale.set(.1,g,1),R.position.set(-v*.5,.01,g*.5);const T=R.clone();T.position.x=v*.5,p.add(y,R,T),this.root.add(p),this.activeFxList.push({kind:"charge_line",group:p,age:0,duration:Math.max(.35,d),startScale:1,endScale:1,spinSpeed:0,mats:[M,x]});return}if(t==="warn_circle"||t==="danger_circle"){const g=new Tt;g.position.set(i,.06,n);const v=new oe({color:"#ef4444",transparent:!0,opacity:.82,side:te,depthWrite:!1}),m=new oe({color:"#dc2626",transparent:!0,opacity:.28,side:te,depthWrite:!1}),p=new U(this.ringGeo,v);p.rotation.x=-Math.PI*.5,p.scale.setScalar(o);const M=new U(this.discGeo,m);M.rotation.x=-Math.PI*.5,M.scale.setScalar(.05),g.add(p,M),this.root.add(g),this.activeFxList.push({kind:"warn_circle",group:g,age:0,duration:Math.max(.45,d),startScale:o,endScale:o,spinSpeed:0,mats:[v,m],innerFill:M});return}if(t==="thunder_shuriken"||t==="lightning"||t==="chain_lightning"){const g=new Tt,v=s-i,m=r-n,p=Math.hypot(v,m)||4,M=6,x=[];for(let w=0;w<=M;w++){const S=w/M,A=w===0||w===M?0:(Math.random()-.5)*.85,k=i+v*S+-m/p*A,I=n+m*S+v/p*A;x.push(new B(k,.85+w%2*.25,I))}const y=new Pe().setFromPoints(x),R=new Yl({color:c,transparent:!0,opacity:1}),T=new Ua(y,R);g.add(T);const P=new oe({color:"#fde047",transparent:!0,opacity:.75,side:te,depthWrite:!1}),D=new U(this.ringGeo,P);D.rotation.x=-Math.PI*.5,D.position.set(s,.08,r),D.scale.setScalar(1.2),g.add(D),this.root.add(g),this.activeFxList.push({kind:"lightning",group:g,age:0,duration:.24,startScale:1,endScale:1,spinSpeed:0,mats:[R,P]});return}if(t==="flame_slash"||t==="slash"){const g=new Tt;g.position.set(i,.78,n),g.rotation.y=l;const v=new oe({color:c,transparent:!0,opacity:.85,side:te,depthWrite:!1}),m=new U(this.slashGeo,v);m.rotation.x=-Math.PI*.5,m.rotation.z=-Math.PI*.5,g.add(m),this.root.add(g),this.activeFxList.push({kind:"flame_slash",group:g,age:0,duration:.28,startScale:o*.45,endScale:o,spinSpeed:3.5,mats:[v]});return}if(t==="earth_hammer"||t==="quake"||t==="shockwave"){const g=new Tt;g.position.set(i,.08,n);const v=new oe({color:c,transparent:!0,opacity:.85,side:te,depthWrite:!1}),m=new U(this.ringGeo,v);m.rotation.x=-Math.PI*.5,g.add(m);const p=new ee({color:"#92400e",emissive:c,emissiveIntensity:.3,roughness:.7,transparent:!0,opacity:.9});for(let M=0;M<6;M++){const x=M/6*Math.PI*2,y=new U(this.spikeGeo,p);y.position.set(Math.cos(x)*.72,.35,Math.sin(x)*.72),y.rotation.z=-Math.cos(x)*.25,y.rotation.x=Math.sin(x)*.25,g.add(y)}this.root.add(g),this.activeFxList.push({kind:"quake",group:g,age:0,duration:.45,startScale:.4,endScale:o,spinSpeed:0,mats:[v,p]});return}if(t==="screen_pulse"){const g=new Tt;g.position.set(i,.14,n);const v=new oe({color:c,transparent:!0,opacity:.95,side:te,depthWrite:!1}),m=new oe({color:"#fca5a5",transparent:!0,opacity:.42,side:te,depthWrite:!1}),p=new U(this.ringGeo,v);p.rotation.x=-Math.PI*.5;const M=new U(this.discGeo,m);M.rotation.x=-Math.PI*.5,g.add(p,M),this.root.add(g),this.activeFxList.push({kind:"screen_pulse",group:g,age:0,duration:.52,startScale:1.2,endScale:Math.max(26,o),spinSpeed:0,mats:[v,m]});return}if(t==="blood_pillar"){const g=new Tt;g.position.set(i,.08,n);const v=new oe({color:c,transparent:!0,opacity:.82,side:te,depthWrite:!1}),m=new U(this.pillarGeo,v);m.position.y=4.8,m.scale.set(o*.36,1.35,o*.36);const p=new oe({color:"#fca5a5",transparent:!0,opacity:.92,side:te,depthWrite:!1}),M=new U(this.ringGeo,p);M.rotation.x=-Math.PI*.5,g.add(m,M),this.root.add(g),this.spawnBrickBurst(i,n,"#7f1d1d",16),this.spawnBrickBurst(i,n,c,8),this.activeFxList.push({kind:"blood_pillar",group:g,age:0,duration:.52,startScale:.45,endScale:o,spinSpeed:6.5,mats:[v,p]});return}if(t.includes("synergy")||t.includes("blast")||t.includes("storm")||t.includes("barrage")||t.includes("steam")||t.includes("pillar")||t==="facility_complete"||t==="levelup"){const g=new Tt;g.position.set(i,.08,n);const v=new oe({color:c,transparent:!0,opacity:.62,side:te,depthWrite:!1}),m=new U(this.pillarGeo,v);m.position.y=3.7,m.scale.set(o*.28,1,o*.28);const p=new oe({color:c,transparent:!0,opacity:.9,side:te,depthWrite:!1}),M=new U(this.ringGeo,p);M.rotation.x=-Math.PI*.5,g.add(m,M),this.root.add(g),this.spawnBrickBurst(i,n,c,12),this.activeFxList.push({kind:"synergy_pillar",group:g,age:0,duration:.55,startScale:.35,endScale:o,spinSpeed:4.5,mats:[v,p]});return}const h=new Tt;h.position.set(i,.28,n);const u=new oe({color:c,transparent:!0,opacity:.82,side:te,depthWrite:!1}),f=new U(this.ringGeo,u);if(f.rotation.x=-Math.PI*.5,h.add(f),t==="gold_kunai"||t==="frost_shuriken"||t==="green_orb"){const g=new U(this.xpGeo,u);g.position.set(0,.4,0),g.scale.setScalar(1.35),h.add(g)}this.root.add(h),this.activeFxList.push({kind:t,group:h,age:0,duration:d,startScale:.35,endScale:o,spinSpeed:t==="cyclone_chain"?10:3,mats:[u]})}defaultColorForFx(t){return t.includes("flame")||t.includes("fire")?"#ff5722":t.includes("thunder")||t.includes("lightning")?"#3b82f6":t.includes("frost")||t.includes("ice")?"#38bdf8":t.includes("earth")||t.includes("quake")?"#d97706":t.includes("green")||t.includes("energy")?"#22c55e":t.includes("cyclone")||t.includes("wind")?"#10b981":t.includes("water")||t.includes("tide")?"#06b6d4":t.includes("warn")||t.includes("charge")?"#ef4444":"#fbbf24"}syncPickups(t){const e=new Set;for(let i=0;i<t.length;i++){const n=t[i];e.add(n.id);let s=this.activePickups.get(n.id);if(!s){if(n.kind==="xp"){const l=this.freeXpPool.pop()??new U(this.xpGeo,this.xpMat);l.visible=!0,this.root.add(l),s={group:l,kind:"xp"}}else if(n.kind==="stud"){const l=this.freeStudPool.pop()??this.createStudMesh(),d=n.tier??"gold",c=this.studMats[d];l.children.forEach(h=>{h instanceof U&&(h.material=c)}),l.visible=!0,this.root.add(l),s={group:l,kind:"stud"}}else{const l=this.freeRelicPools[n.kind].pop()??this.createRelicMesh(n.kind);l.visible=!0,this.root.add(l),s={group:l,kind:n.kind}}this.activePickups.set(n.id,s)}const r=n.kind==="magnet"||n.kind==="heal"||n.kind==="frenzy",o=Math.sin(this.elapsedTime*(r?5.2:4.5)+n.id*.7)*(r?.16:.1);s.group.position.set(n.x,(r?.65:n.magnetized?.58:.34)+o,n.z),s.group.rotation.y=this.elapsedTime*(r?3.2:n.magnetized?6.5:2.6)+n.id}for(const[i,n]of this.activePickups)e.has(i)||(n.group.visible=!1,n.kind==="xp"?this.freeXpPool.push(n.group):n.kind==="stud"?this.freeStudPool.push(n.group):this.freeRelicPools[n.kind].push(n.group),this.activePickups.delete(i))}createRelicMesh(t){const e=new Tt;if(t==="heal"){const i=new U(this.bowlGeo,this.healMat),n=new U(this.studBaseGeo,this.studMats.gold);n.scale.set(1.45,.5,1.45),n.position.y=.14;const s=new U(this.studTopGeo,this.frenzyMat);s.position.y=.2,e.add(i,n,s)}else if(t==="magnet"){const i=new U(this.magnetArcGeo,this.magnetRedMat);i.position.y=.08;const n=new U(this.studTopGeo,this.magnetBlueMat);n.position.set(-.28,-.02,0);const s=new U(this.studTopGeo,this.magnetBlueMat);s.position.set(.28,-.02,0),e.add(i,n,s)}else{const i=new U(this.frenzyGeo,this.frenzyMat);i.scale.set(.85,1.45,.85);const n=new U(this.studBaseGeo,this.studMats.gold);n.position.y=-.34,e.add(i,n)}return e}createStudMesh(){const t=new Tt,e=new U(this.studBaseGeo,this.studMats.gold),i=new U(this.studTopGeo,this.studMats.gold);return i.position.y=.08,t.add(e,i),t}update(t){this.elapsedTime+=t;const e=22;for(let i=0;i<this.brickPool.length;i++){const n=this.brickPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}n.vy-=e*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t,n.mesh.position.y<.1&&(n.mesh.position.y=.1,n.vy=Math.abs(n.vy)*.42,n.vx*=.72,n.vz*=.72);const s=n.age/n.life;if(s>.65){const r=Math.max(.01,(1-s)/.35);n.mesh.scale.setScalar(n.baseScale*r)}}for(let i=this.activeFxList.length-1;i>=0;i--){const n=this.activeFxList[i];n.age+=t;const s=Math.min(1,n.age/n.duration);if(n.kind==="warn_circle"&&n.innerFill){const r=Math.max(.05,n.startScale*s);n.innerFill.scale.setScalar(r)}else if(n.kind==="charge_line"){const r=.45+Math.sin(n.age*24)*.25;n.mats.forEach(o=>{"opacity"in o&&(o.opacity=r)})}else{const r=n.startScale+(n.endScale-n.startScale)*s;if(n.kind==="synergy_pillar"){const l=n.group.children[1];l&&l.scale.setScalar(r)}else n.kind!=="lightning"&&n.group.scale.setScalar(r);n.group.rotation.y+=n.spinSpeed*t;const o=Math.max(0,1-s);n.mats.forEach(l=>{"opacity"in l&&(l.opacity=o*.85)})}n.age>=n.duration&&(this.root.remove(n.group),n.group.traverse(r=>{r instanceof Ua&&r.geometry.dispose()}),n.mats.forEach(r=>r.dispose()),this.activeFxList.splice(i,1))}}dispose(){for(const t of this.activeFxList)t.group.traverse(e=>{e instanceof Ua&&e.geometry.dispose()}),t.mats.forEach(e=>e.dispose());this.activeFxList.length=0,this.brickGeo.dispose(),this.ringGeo.dispose(),this.discGeo.dispose(),this.slashGeo.dispose(),this.pillarGeo.dispose(),this.planeGeo.dispose(),this.spikeGeo.dispose(),this.xpGeo.dispose(),this.studBaseGeo.dispose(),this.studTopGeo.dispose(),this.bowlGeo.dispose(),this.frenzyGeo.dispose(),this.magnetArcGeo.dispose(),this.xpMat.dispose(),this.healMat.dispose(),this.frenzyMat.dispose(),this.magnetRedMat.dispose(),this.magnetBlueMat.dispose(),Object.values(this.studMats).forEach(t=>t.dispose());for(const t of this.colorMatCache.values())t.dispose();this.colorMatCache.clear(),this.activePickups.clear(),this.freeXpPool.length=0,this.freeStudPool.length=0,this.freeRelicPools.magnet.length=0,this.freeRelicPools.heal.length=0,this.freeRelicPools.frenzy.length=0,this.scene.remove(this.root)}}function Fe(a,t,e){return Math.max(t,Math.min(e,a))}function Vm(){return{studs:Ds.studs,talents:{...Ds.talents},settings:{...tc},customDifficulty:{...si},records:{boss_10m:{...Ds.records.boss_10m},endless:{...Ds.records.endless}}}}class Wm{constructor(t=mm){_(this,"storageKey");this.storageKey=t}load(){const t=Vm();if(typeof window>"u"||!window.localStorage)return t;try{const e=window.localStorage.getItem(this.storageKey);if(!e)return t;const i=JSON.parse(e);if(!i||typeof i!="object")return t;const n=i;if(typeof n.studs=="number"&&Number.isFinite(n.studs)&&n.studs>=0&&(t.studs=Math.floor(n.studs)),n.talents&&typeof n.talents=="object"){const s=n.talents;Object.keys(t.talents).forEach(r=>{const o=s[r];typeof o=="number"&&Number.isFinite(o)&&(t.talents[r]=Fe(Math.floor(o),0,ii[r].maxLevel))})}if(n.settings&&typeof n.settings=="object"){const s=n.settings;t.settings=this.sanitizeSettings(s)}if(n.customDifficulty&&typeof n.customDifficulty=="object"){const s=n.customDifficulty;t.customDifficulty=this.sanitizeCustomDifficulty(s)}if(n.records&&typeof n.records=="object"){const s=n.records;["boss_10m","endless"].forEach(r=>{const o=s[r];o&&typeof o=="object"&&(t.records[r]=this.sanitizeRecord(o))})}return t}catch{return t}}save(t){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(this.storageKey,JSON.stringify(t))}catch{}}upgradeTalent(t,e){const i=ii[e],n=t.talents[e]??0;if(n>=i.maxLevel)return t;const s=Po(e,n);if(t.studs<s)return t;const r={...t,studs:t.studs-s,talents:{...t.talents,[e]:n+1}};return this.save(r),r}refundAllTalents(t){let e=0;const i={hp:0,attack:0,magnet:0,speed:0,revive:0};if(Object.keys(ii).forEach(s=>{const r=Fe(t.talents[s]??0,0,ii[s].maxLevel);for(let o=0;o<r;o++)e+=Po(s,o)}),e===0)return t;const n={...t,studs:t.studs+e,talents:i};return this.save(n),n}recordRun(t,e){const i=t.records[e.mode]??{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},n={bestTimeSec:Math.max(i.bestTimeSec,Math.floor(e.elapsedSec)),bestKills:Math.max(i.bestKills,e.kills),bestCombo:Math.max(i.bestCombo,e.maxCombo),clearedCount:i.clearedCount+(e.victory?1:0)},s={...t,studs:t.studs+Math.max(0,Math.floor(e.studsEarned)),records:{...t.records,[e.mode]:n}};return this.save(s),s}updateSettings(t,e){const i={...t.settings,...e,sfxVolume:Fe(e.sfxVolume??t.settings.sfxVolume,0,1),bgmVolume:Fe(e.bgmVolume??t.settings.bgmVolume,0,1),cameraDistance:Fe(e.cameraDistance??t.settings.cameraDistance,Ao,Ro),flowDirectorEnabled:e.flowDirectorEnabled??t.settings.flowDirectorEnabled??!0,cinematicsEnabled:e.cinematicsEnabled??t.settings.cinematicsEnabled??!0},n={...t,settings:i};return this.save(n),n}updateCustomDifficulty(t,e){const i=t.customDifficulty??si,n={enemyHpMult:Number(Fe(e.enemyHpMult??i.enemyHpMult,.5,3).toFixed(2)),enemyDamageMult:Number(Fe(e.enemyDamageMult??i.enemyDamageMult,.5,3).toFixed(2)),enemySpeedMult:Number(Fe(e.enemySpeedMult??i.enemySpeedMult,.7,1.8).toFixed(2)),spawnRateMult:Number(Fe(e.spawnRateMult??i.spawnRateMult,.5,2.5).toFixed(2))},s={...t,customDifficulty:n};return this.save(s),s}resetCustomDifficulty(t){const e={...t,customDifficulty:{...si}};return this.save(e),e}sanitizeSettings(t){const e=tc,i=typeof t.sfxVolume=="number"&&Number.isFinite(t.sfxVolume)?Fe(t.sfxVolume,0,1):e.sfxVolume,n=typeof t.bgmVolume=="number"&&Number.isFinite(t.bgmVolume)?Fe(t.bgmVolume,0,1):e.bgmVolume,s=typeof t.cameraDistance=="number"&&Number.isFinite(t.cameraDistance)?Fe(t.cameraDistance,Ao,Ro):e.cameraDistance;return{sfxVolume:i,bgmVolume:n,showDamageNumbers:typeof t.showDamageNumbers=="boolean"?t.showDamageNumbers:e.showDamageNumbers,screenShake:typeof t.screenShake=="boolean"?t.screenShake:e.screenShake,cameraDistance:s,quality:t.quality==="low"||t.quality==="high"?t.quality:e.quality,showTouchControls:t.showTouchControls==="auto"||t.showTouchControls==="on"||t.showTouchControls==="off"?t.showTouchControls:e.showTouchControls,flowDirectorEnabled:typeof t.flowDirectorEnabled=="boolean"?t.flowDirectorEnabled:e.flowDirectorEnabled,cinematicsEnabled:typeof t.cinematicsEnabled=="boolean"?t.cinematicsEnabled:e.cinematicsEnabled}}sanitizeCustomDifficulty(t){const e=si,i=(n,s,r,o)=>typeof n=="number"&&Number.isFinite(n)?Number(Fe(n,s,r).toFixed(2)):o;return{enemyHpMult:i(t.enemyHpMult,.5,3,e.enemyHpMult),enemyDamageMult:i(t.enemyDamageMult,.5,3,e.enemyDamageMult),enemySpeedMult:i(t.enemySpeedMult,.7,1.8,e.enemySpeedMult),spawnRateMult:i(t.spawnRateMult,.5,2.5,e.spawnRateMult)}}sanitizeRecord(t){const e=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?Math.floor(i):0;return{bestTimeSec:e(t.bestTimeSec),bestKills:e(t.bestKills),bestCombo:e(t.bestCombo),clearedCount:e(t.clearedCount)}}}const cl=0,dl=22;class $m{constructor(t){_(this,"scene");_(this,"root",new Tt);_(this,"states",[]);_(this,"visuals",new Map);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"elapsed",0);this.scene=t,this.root.name="FacilityManagerRoot",this.scene.add(this.root),this.initVisuals(),this.reset()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}initVisuals(){const t=this.trackGeo(new Dt(.45,.75,11,14,1,!0));for(const e of En){const i=new Tt;i.position.set(e.x,0,e.z),this.root.add(i);const n=this.trackMat(new oe({color:e.color,transparent:!0,opacity:.48,side:te,depthWrite:!1})),s=new U(this.trackGeo(new Dn(e.radius-.35,e.radius,40)),n);s.rotation.x=-Math.PI*.5,s.position.y=.165;const r=this.trackMat(new oe({color:"#facc15",transparent:!0,opacity:.28,side:te,depthWrite:!1})),o=new U(this.trackGeo(new ia(e.radius-.35,36)),r);o.rotation.x=-Math.PI*.5,o.position.y=.158,o.scale.setScalar(.01);const l=this.trackMat(new oe({color:e.color,transparent:!0,opacity:.22,side:te,depthWrite:!1})),d=new U(t,l);d.position.y=5.5;const c=new Tt,h=this.buildFacilityProp(e,c);i.add(s,o,d,c),this.visuals.set(e.id,{root:i,propGroup:c,ringMesh:s,progressRing:o,beamMesh:d,animatedPart:h,ringMat:n,progressMat:r,beamMat:l})}}buildFacilityProp(t,e){const i=this.trackMat(new ee({color:t.color,emissive:t.color,emissiveIntensity:.45,roughness:.25,metalness:.35})),n=this.trackMat(new ee({color:"#a8a29e",roughness:.68})),s=this.trackMat(new ee({color:"#fbbf24",roughness:.25,metalness:.78})),r=this.trackMat(new ee({color:"#1e293b",roughness:.45,metalness:.4}));if(t.type==="altar_hold"){const h=new U(this.trackGeo(new Dt(1.7,2.1,.7,8)),n);h.position.y=.35,h.castShadow=!0;const u=new U(this.trackGeo(new wi(.95,0)),i);return u.position.y=2.4,u.castShadow=!0,e.add(h,u),u}if(t.type==="escort_cart"){const h=new Tt,u=new U(this.trackGeo(new Rt(2,1.35,3)),i);u.position.y=1.05,u.castShadow=!0;const f=new U(this.trackGeo(new Rt(2.3,.22,3.3)),s);f.position.y=2.45,f.castShadow=!0;const g=this.trackGeo(new Dt(.1,.1,1,8));for(const[p,M]of[[-.95,-1.35],[.95,-1.35],[-.95,1.35],[.95,1.35]]){const x=new U(g,r);x.position.set(p,1.95,M),h.add(x)}const v=new U(this.trackGeo(new Dt(.68,.42,.55,12)),this.trackMat(new ee({color:"#ffffff",roughness:.3})));v.position.y=2.85;const m=this.trackGeo(new Dt(.42,.42,.24,12));for(const[p,M]of[[-1.08,-1],[1.08,-1],[-1.08,1],[1.08,1]]){const x=new U(m,r);x.rotation.z=Math.PI*.5,x.position.set(p,.42,M),h.add(x)}return h.add(u,f,v),e.add(h),v}if(t.type==="forge_purge"){const h=new U(this.trackGeo(new Rt(2.4,2.2,2.4)),r);h.position.y=1.1,h.castShadow=!0;const u=new U(this.trackGeo(new wi(.85,0)),i);return u.position.y=2.7,e.add(h,u),u}if(t.type==="bell_guardian"){const h=new Tt,u=this.trackGeo(new Dt(.18,.22,3.2,8)),f=new U(u,r);f.position.set(-1.1,1.6,0);const g=new U(u,r);g.position.set(1.1,1.6,0);const v=new U(this.trackGeo(new Rt(2.8,.35,.45)),n);v.position.y=3.25;const m=new U(this.trackGeo(new Dt(.55,.85,1.2,12)),s);return m.position.y=2.35,m.castShadow=!0,h.add(f,g,v,m),e.add(h),m}const o=new U(this.trackGeo(new Dt(.85,1.35,4.4,10)),n);o.position.y=2.2,o.castShadow=!0;const l=new U(this.trackGeo(new Dt(1.06,1.18,1.2,10)),i);l.position.y=2.4;const d=new U(this.trackGeo(new Dt(.65,.65,.85,10)),s);d.position.y=4.8;const c=new U(this.trackGeo(new ye(.9,.7,10)),r);return c.position.y=5.55,e.add(o,l,d,c),d}reset(){this.states.length=0;for(const t of En){const e={id:t.id,type:t.type,name:t.name,zoneName:t.zoneName,x:t.x,z:t.z,radius:t.radius,state:"idle",progress:0,target:t.target,timer:0,spawnedGuard:!1};t.type==="escort_cart"&&(e.cartX=t.x,e.cartZ=t.z),this.states.push(e);const i=this.visuals.get(t.id);i&&(i.root.position.set(t.x,0,t.z),i.progressRing.scale.setScalar(.01),i.ringMat.color.set(t.color),i.ringMat.opacity=.48,i.beamMat.opacity=.22,i.beamMesh.visible=!0)}}getStates(){return this.states}getFacCenter(t){return t.type==="escort_cart"&&t.cartX!==void 0&&t.cartZ!==void 0?{x:t.cartX,z:t.cartZ}:{x:t.x,z:t.z}}getNearbyInteractable(t,e){let i=null,n=1/0;for(const s of this.states){if(s.state!=="idle")continue;const r=this.getFacCenter(s),o=t-r.x,l=e-r.z,d=o*o+l*l;d<=s.radius*s.radius&&d<n&&(n=d,i=s)}return i}tryInteract(t,e){const i=this.getNearbyInteractable(t,e);return i?(i.state="active",i.timer=0,i):null}onGuardKilled(t){const e=this.states.find(i=>i.id===t);!e||e.state!=="active"||(e.progress=Math.min(e.target,e.progress+1))}update(t,e,i,n,s,r){this.elapsed+=t;for(const o of this.states){const l=En.find(c=>c.id===o.id),d=this.visuals.get(o.id);if(o.state==="active"){o.timer+=t,o.spawnedGuard||(o.spawnedGuard=!0,s(o));const c=this.getFacCenter(o),h=(e-c.x)**2+(i-c.z)**2<=o.radius*o.radius;if(o.type==="altar_hold")h&&(o.progress=Math.min(o.target,o.progress+t*(1+n*.12)));else if(o.type==="escort_cart"){const u=100/Math.max(1,l.duration);h&&(o.progress=Math.min(o.target,o.progress+t*(u+n*.6)));const f=Math.min(1,o.progress/o.target),g=l.x+(cl-l.x)*f,v=l.z+(dl-l.z)*f,m=o.cartX??l.x,p=o.cartZ??l.z;o.cartX=g,o.cartZ=v,d&&(d.root.position.set(g,0,v),Math.hypot(g-m,v-p)>.001&&(d.propGroup.rotation.y=Math.atan2(cl-l.x,dl-l.z)))}else o.type==="forge_purge"||(o.type==="bell_guardian"||o.type==="harbor_beacon")&&h&&(o.progress=Math.min(o.target,o.progress+t*(1+n*.18)));o.progress>=o.target&&(o.progress=o.target,o.state="completed",r(o))}if(d){const c=Math.max(.01,Math.min(1,o.progress/Math.max(1,o.target)));o.state==="idle"?(d.ringMat.opacity=.35+Math.sin(this.elapsed*3)*.14,d.beamMat.opacity=.18+Math.sin(this.elapsed*2.4)*.08,d.progressRing.scale.setScalar(.01)):o.state==="active"?(d.ringMat.opacity=.72+Math.sin(this.elapsed*7)*.2,d.beamMat.opacity=.36,d.progressRing.scale.setScalar(c),d.progressMat.opacity=.35):(d.ringMat.color.set("#facc15"),d.ringMat.opacity=.24,d.progressRing.scale.setScalar(1),d.progressMat.opacity=.12,d.beamMesh.visible=!1),d.animatedPart&&(o.type==="altar_hold"||o.type==="forge_purge"?(d.animatedPart.rotation.y+=t*(o.state==="active"?3.8:1.4),d.animatedPart.position.y=2.4+Math.sin(this.elapsed*3.2)*.22):o.type==="bell_guardian"?d.animatedPart.rotation.z=o.state==="active"?Math.sin(this.elapsed*8)*.22:Math.sin(this.elapsed*1.5)*.05:o.type==="harbor_beacon"&&(d.animatedPart.rotation.y+=t*(o.state==="active"?6:1.5)))}}}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.visuals.clear(),this.scene.remove(this.root)}}class Xm{constructor(t){_(this,"worldSize",Oi);_(this,"scene");_(this,"root",new Tt);_(this,"sunLight");_(this,"hemiLight");_(this,"fillLight");_(this,"circleColliders",[]);_(this,"boxColliders",[]);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"dojoRoofGroup",new Tt);_(this,"dojoRoofMats",[]);_(this,"dojoRoofOpacity",1);_(this,"sakuraCanopies",[]);_(this,"lanterns",[]);_(this,"sakuraPetals",[]);_(this,"waterMesh",null);_(this,"waterTex",null);_(this,"elapsed",0);this.scene=t,this.root.name="LegoWorldRoot",this.scene.add(this.root),this.scene.background=new Wt("#dbeafe"),this.scene.fog=new Zn("#fef3c7",.002),this.hemiLight=new hm("#fffbeb","#475569",.9),this.root.add(this.hemiLight),this.sunLight=new tl("#fff1d0",2.05),this.sunLight.position.set(34,48,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=175;const e=54;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.root.add(this.sunLight),this.root.add(this.sunLight.target),this.fillLight=new tl("#93c5fd",.45),this.fillLight.position.set(-28,22,-24),this.root.add(this.fillLight),this.buildGroundAndZones(),this.buildArenaFence(),this.buildCenterDojo(),this.buildSakuraAlley(),this.buildForgeQuarter(),this.buildBellCourtyard(),this.buildNoodleMarket(),this.buildNinjagoHarbor()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}makeStdMat(t){return this.trackMat(new ee(t))}addBoxProp(t,e,i,n,s,r,o,l,d=!1){const c=new U(this.trackGeo(new Rt(e,i,n)),l);return c.position.set(s,r,o),c.castShadow=!0,c.receiveShadow=!0,t.add(c),d&&this.boxColliders.push({minX:s-e*.5,maxX:s+e*.5,minZ:o-n*.5,maxZ:o+n*.5}),c}buildGroundAndZones(){const t=this.trackGeo(new We(Oi,Oi)),e=this.makeStdMat({map:Ls("base_stone","#475569","#94a3b8",32,32),roughness:.78}),i=new U(t,e);i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,this.root.add(i);const n=(c,h,u,f,g,v,m,p,M,x=.016,y=-1)=>{const R=this.makeStdMat({map:Ls(c,v,m,p,M),roughness:.72,polygonOffset:!0,polygonOffsetFactor:y,polygonOffsetUnits:y}),T=new U(this.trackGeo(new We(h,u)),R);T.rotation.x=-Math.PI*.5,T.position.set(f,x,g),T.receiveShadow=!0,this.root.add(T)};n("sakura",160,56,0,-52,"#4c3549","#f472b6",24,9),n("forge",56,48,-52,0,"#4a2f2b","#fb7185",9,8),n("bell",56,48,52,0,"#28453b","#34d399",9,8),n("noodle",80,56,-40,52,"#4d3b2c","#fb923c",13,9),n("harbor",80,56,40,52,"#2d4152","#38bdf8",13,9),n("dojo",48,48,0,0,"#57534e","#f59e0b",10,10,.03,-2);const s=this.makeStdMat({map:Ls("road","#78716c","#e7e5e4",2,24),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),r=new U(this.trackGeo(new We(8.5,152)),s);r.rotation.x=-Math.PI*.5,r.position.set(0,.045,0),r.receiveShadow=!0;const o=this.makeStdMat({map:Ls("road_ew","#78716c","#e7e5e4",11,2),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new U(this.trackGeo(new We(71.75,8.5)),o);l.rotation.x=-Math.PI*.5,l.position.set(-40.125,.045,0),l.receiveShadow=!0;const d=new U(this.trackGeo(new We(71.75,8.5)),o);d.rotation.x=-Math.PI*.5,d.position.set(40.125,.045,0),d.receiveShadow=!0,this.root.add(r,l,d)}buildArenaFence(){const t=this.makeStdMat({color:"#334155",roughness:.4,metalness:.6}),e=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.75}),i=this.trackGeo(new Rt(16,.26,.28)),n=this.trackGeo(new Dt(.32,.36,2.2,8)),s=this.trackGeo(new Dt(.22,.22,.14,8)),r=Ln-.8,o=16,l=(d,c)=>{for(let h=-r;h<=r;h+=o){const u=d?h:c,f=d?c:h,g=new U(n,t);g.position.set(u,1.1,f),g.castShadow=!0;const v=new U(s,e);if(v.position.set(u,2.26,f),this.root.add(g,v),h<r)for(const m of[.7,1.45]){const p=new U(i,t);p.position.set(d?u+o*.5:c,m,d?c:f+o*.5),d||(p.rotation.y=Math.PI*.5),p.castShadow=!0,this.root.add(p)}}};l(!0,-r),l(!0,r),l(!1,-r),l(!1,r)}buildCenterDojo(){const t=new Tt;this.root.add(t);const e=this.makeStdMat({map:Ii("wood_plank",6,6),roughness:.6}),i=new U(this.trackGeo(new Rt(22,.08,22)),e);i.position.set(0,.095,0),i.receiveShadow=!0,t.add(i);const n=this.makeStdMat({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.22,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new U(this.trackGeo(new Dn(2.6,3.2,24)),n);s.rotation.x=-Math.PI*.5,s.position.set(0,.142,0),t.add(s);const r=this.makeStdMat({color:"#dc2626",roughness:.35}),o=this.makeStdMat({map:Ii("brick_wall",2,2),roughness:.55}),l=this.trackGeo(new Dt(.55,.62,5.2,12)),d=this.makeStdMat({color:"#d6d3d1",roughness:.6}),c=[[-10.2,-10.2],[10.2,-10.2],[-10.2,10.2],[10.2,10.2]];for(const[M,x]of c){const y=new U(l,r);y.position.set(M,2.6,x),y.castShadow=!0,y.receiveShadow=!0;const R=new U(this.trackGeo(new Rt(1.5,.45,1.5)),d);R.position.set(M,.22,x),t.add(y,R),this.circleColliders.push({x:M,z:x,r:.85});const T=Math.sign(M),P=Math.sign(x);this.addBoxProp(t,4.2,3.8,.9,M-T*2.1,1.9,x,o,!0),this.addBoxProp(t,.9,3.8,4.2,M,1.9,x-P*2.1,o,!0)}const h=this.makeStdMat({color:"#a8a29e",roughness:.65}),u=this.makeStdMat({color:"#fef08a",emissive:"#facc15",emissiveIntensity:.7});for(const[M,x]of[[-17,-17],[17,-17],[-17,17],[17,17]]){const y=new U(this.trackGeo(new Rt(.9,2.4,.9)),h);y.position.set(M,1.2,x),y.castShadow=!0;const R=new U(this.trackGeo(new Rt(1.1,.75,1.1)),u);R.position.set(M,2.75,x),t.add(y,R),this.circleColliders.push({x:M,z:x,r:.75})}const f=this.makeStdMat({map:Ii("roof_red",6,4),roughness:.45,transparent:!0,opacity:1}),g=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.7,transparent:!0,opacity:1});this.dojoRoofMats.push(f,g);const v=new U(this.trackGeo(new ye(17.5,3.2,4)),f);v.rotation.y=Math.PI*.25,v.position.y=6.7,v.castShadow=!0;const m=new U(this.trackGeo(new ye(10.8,3,4)),f);m.rotation.y=Math.PI*.25,m.position.y=9.2,m.castShadow=!0;const p=new U(this.trackGeo(new Dt(.45,.85,1.6,8)),g);p.position.y=11.1,this.dojoRoofGroup.add(v,m,p),t.add(this.dojoRoofGroup)}buildSakuraAlley(){const t=new Tt;this.root.add(t);const e=this.makeStdMat({color:"#5c3a21",roughness:.75}),i=this.makeStdMat({color:"#f9a8d4",roughness:.55}),n=this.makeStdMat({color:"#f472b6",roughness:.55}),s=this.makeStdMat({color:"#b91c1c",roughness:.4}),r=this.makeStdMat({color:"#fef08a",emissive:"#f97316",emissiveIntensity:.75}),o=[[-18,-38],[18,-38],[-32,-52],[32,-52],[-52,-38],[52,-38],[-56,-64],[56,-64],[-22,-68],[22,-68]],l=this.trackGeo(new Dt(.42,.58,3.2,8)),d=this.trackGeo(new Rt(3.8,1.6,3.8)),c=this.trackGeo(new Rt(2.6,1.4,2.6)),h=this.trackGeo(new Rt(.28,.06,.28));o.forEach(([v,m],p)=>{const M=new Tt;M.position.set(v,0,m);const x=new U(l,e);x.position.y=1.6,x.castShadow=!0;const y=new Tt;y.position.y=3.6;const R=new U(d,i),T=new U(c,n);T.position.y=1.15,R.castShadow=!0,T.castShadow=!0,y.add(R,T),this.sakuraCanopies.push(y),M.add(x,y),t.add(M),this.circleColliders.push({x:v,z:m,r:.8});const P=new U(h,n);P.position.set(v,2.5,m),t.add(P),this.sakuraPetals.push({mesh:P,baseX:v,baseZ:m,phase:p*1.1})});const u=[[-9,-34],[9,-34],[-12,-54],[12,-54],[-38,-32],[38,-32]],f=this.trackGeo(new Dt(.18,.24,3.6,8)),g=this.trackGeo(new Dt(.45,.45,.72,8));for(const[v,m]of u){const p=new U(f,s);p.position.set(v,1.8,m),p.castShadow=!0;const M=new U(g,r);M.position.set(v,3.85,m),t.add(p,M),this.lanterns.push(M),this.circleColliders.push({x:v,z:m,r:.45})}}buildForgeQuarter(){const t=new Tt;this.root.add(t);const e=this.makeStdMat({color:"#57534e",roughness:.72}),i=this.makeStdMat({color:"#1e293b",roughness:.35,metalness:.7}),n=this.makeStdMat({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.9}),s=this.makeStdMat({map:Ii("roof_red",4,3),roughness:.45});this.addBoxProp(t,8.5,4.4,7,-67,2.2,-12,e,!0);const r=new U(this.trackGeo(new ye(6.8,2.6,4)),s);r.rotation.y=Math.PI*.25,r.position.set(-67,5.7,-12),r.castShadow=!0,t.add(r),this.addBoxProp(t,2,7.2,2,-70,3.6,-14,i,!1);const o=new U(this.trackGeo(new Dt(.7,.7,.3,10)),n);o.position.set(-70,7.25,-14),t.add(o);for(const[l,d]of[[-40,-14],[-42,18],[-68,16]]){this.addBoxProp(t,2.4,1.1,1.4,l,.55,d,i,!0);const c=new U(this.trackGeo(new Rt(1,.25,.8)),n);c.position.set(l,1.15,d),t.add(c)}}buildBellCourtyard(){const t=new Tt;this.root.add(t);const e=this.makeStdMat({map:Ii("roof_jade",4,4),roughness:.42}),i=this.makeStdMat({color:"#d6d3d1",roughness:.68}),n=this.makeStdMat({color:"#059669",roughness:.38}),s=this.makeStdMat({color:"#facc15",roughness:.22,metalness:.85,emissive:"#ca8a04",emissiveIntensity:.25}),r=66,o=-12;this.addBoxProp(t,9.5,.5,9.5,r,.25,o,i,!1);const l=this.trackGeo(new Dt(.45,.5,5.4,10));for(const[f,g]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){const v=new U(l,n);v.position.set(r+f,2.9,o+g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:r+f,z:o+g,r:.75})}const d=new U(this.trackGeo(new ye(7.8,3.4,4)),e);d.rotation.y=Math.PI*.25,d.position.set(r,7.2,o),d.castShadow=!0;const c=new U(this.trackGeo(new Dt(.95,1.45,2.1,14)),s);c.position.set(r,4.1,o),c.castShadow=!0,t.add(d,c);const h=this.makeStdMat({color:"#16a34a",roughness:.45}),u=this.trackGeo(new Dt(.24,.28,4.8,8));for(const[f,g]of[[38,-14],[40,-16],[42,18],[68,18],[70,16]]){const v=new U(u,h);v.position.set(f,2.4,g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:f,z:g,r:.48})}}buildNoodleMarket(){const t=new Tt;this.root.add(t);const e=this.makeStdMat({map:Ii("wood_plank",2,2),roughness:.65}),i=this.makeStdMat({color:"#fb923c",roughness:.45}),n=this.makeStdMat({color:"#ef4444",roughness:.45}),s=this.makeStdMat({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.7}),r=[{x:-64,z:40,rotY:0,orange:!0},{x:-64,z:64,rotY:0,orange:!1},{x:-24,z:66,rotY:Math.PI*.5,orange:!0},{x:-16,z:42,rotY:-Math.PI*.5,orange:!1}];for(const o of r){const l=new Tt;l.position.set(o.x,0,o.z),l.rotation.y=o.rotY;const d=new U(this.trackGeo(new Rt(5.2,1.3,2.8)),e);d.position.y=.65,d.castShadow=!0,d.receiveShadow=!0;const c=new U(this.trackGeo(new Rt(5.6,.35,3.4)),o.orange?i:n);c.position.y=3.2,c.castShadow=!0;const h=new U(this.trackGeo(new Rt(2.6,.7,.25)),s);h.position.set(0,3.85,1.2);const u=this.trackGeo(new Dt(.14,.14,3.2,8));for(const f of[-2.3,2.3]){const g=new U(u,e);g.position.set(f,1.6,1.2),l.add(g)}l.add(d,c,h),t.add(l),o.rotY===0?this.boxColliders.push({minX:o.x-2.7,maxX:o.x+2.7,minZ:o.z-1.5,maxZ:o.z+1.5}):this.boxColliders.push({minX:o.x-1.5,maxX:o.x+1.5,minZ:o.z-2.7,maxZ:o.z+2.7})}}buildNinjagoHarbor(){const t=new Tt;this.root.add(t),this.waterTex=Ii("water_stud",8,8);const e=this.makeStdMat({map:this.waterTex,color:"#38bdf8",roughness:.2,metalness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.waterMesh=new U(this.trackGeo(new We(46,44)),e),this.waterMesh.rotation.x=-Math.PI*.5,this.waterMesh.position.set(55,.06,56),this.waterMesh.receiveShadow=!0,t.add(this.waterMesh);const i=this.makeStdMat({map:Ii("wood_plank",5,5),roughness:.62}),n=new U(this.trackGeo(new Rt(22,.08,22)),i);n.position.set(48,.105,54),n.receiveShadow=!0,t.add(n);const s=new U(this.trackGeo(new Rt(17,.08,10)),i);s.position.set(28.5,.105,54),s.receiveShadow=!0,t.add(s);const r=new U(this.trackGeo(new Rt(12,.08,19)),i);r.position.set(48,.105,33.5),r.receiveShadow=!0,t.add(r);const o=this.makeStdMat({color:"#1d4ed8",roughness:.5}),l=this.makeStdMat({color:"#eab308",roughness:.5});this.addBoxProp(t,3.6,2.4,2.4,20,1.2,40,o,!0),this.addBoxProp(t,2.2,1.8,2.2,22,.9,68,l,!0),this.addBoxProp(t,3.2,2.2,2.2,66,1.1,36,o,!0);const d=this.makeStdMat({color:"#78350f",roughness:.75}),c=this.trackGeo(new Dt(.32,.36,1.8,8));for(const[h,u]of[[37.5,43.5],[58.5,43.5],[37.5,64.5],[58.5,64.5]]){const f=new U(c,d);f.position.set(h,.9,u),f.castShadow=!0,t.add(f),this.circleColliders.push({x:h,z:u,r:.45})}}resolveMovement(t,e,i){let n=t,s=e;for(let r=0;r<this.boxColliders.length;r++){const o=this.boxColliders[r],l=Math.max(o.minX,Math.min(n,o.maxX)),d=Math.max(o.minZ,Math.min(s,o.maxZ)),c=n-l,h=s-d,u=c*c+h*h;if(u<i*i)if(u>1e-6){const f=Math.sqrt(u),g=i-f;n+=c/f*g,s+=h/f*g}else{const f=Math.abs(n-o.minX),g=Math.abs(o.maxX-n),v=Math.abs(s-o.minZ),m=Math.abs(o.maxZ-s),p=Math.min(f,g,v,m);p===f?n=o.minX-i:p===g?n=o.maxX+i:p===v?s=o.minZ-i:s=o.maxZ+i}}for(let r=0;r<this.circleColliders.length;r++){const o=this.circleColliders[r],l=n-o.x,d=s-o.z,c=i+o.r,h=l*l+d*d;if(h<c*c){const u=Math.sqrt(h)||.001,f=c-u;n+=l/u*f,s+=d/u*f}}return this.clampToArena(n,s,i+1)}getZoneAt(t,e){for(let i=0;i<Si.length;i++){const n=Si[i];if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return n}return Si[0]}isInsideDojo(t,e){return Math.abs(t)<=11.4&&Math.abs(e)<=11.4}clampToArena(t,e,i=1.2){const n=Ln-i;return{x:Math.max(-n,Math.min(n,t)),z:Math.max(-n,Math.min(n,e))}}setQuality(t){const e=t==="high",i=e?2048:1024;this.sunLight.shadow.mapSize.width!==i&&(this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null),this.scene.fog=e?new Zn("#fef3c7",.002):new Zn("#fef3c7",.001)}update(t,e,i){this.elapsed+=t,this.sunLight.position.set(e+34,48,i+28),this.sunLight.target.position.set(e,0,i),this.sunLight.target.updateMatrixWorld();const n=this.isInsideDojo(e,i),s=n?.14:1;this.dojoRoofOpacity+=(s-this.dojoRoofOpacity)*Math.min(1,t*8);for(const r of this.dojoRoofMats)r.opacity=this.dojoRoofOpacity;this.dojoRoofGroup.visible=this.dojoRoofOpacity>.08,this.dojoRoofGroup.children.forEach(r=>{r.castShadow=!n});for(let r=0;r<this.sakuraCanopies.length;r++)this.sakuraCanopies[r].rotation.z=Math.sin(this.elapsed*1.4+r)*.035;for(const r of this.sakuraPetals){const o=(this.elapsed*.35+r.phase)%1;r.mesh.position.set(r.baseX+Math.sin(this.elapsed*2+r.phase)*1.4,3.5-o*3.3,r.baseZ+Math.cos(this.elapsed*1.6+r.phase)*1.4),r.mesh.rotation.y+=t*1.8}for(let r=0;r<this.lanterns.length;r++)this.lanterns[r].position.y=3.85+Math.sin(this.elapsed*2.5+r)*.06;this.waterTex&&(this.waterTex.offset.x=this.elapsed*.04%1,this.waterTex.offset.y=Math.sin(this.elapsed*.6)*.04)}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.sunLight.shadow.map?.dispose(),this.scene.remove(this.root)}}class jm{constructor(t){_(this,"root");_(this,"videoEl");_(this,"badgeEl");_(this,"titleEl");_(this,"subtitleEl");_(this,"accentBarEl");_(this,"progressFillEl");_(this,"modeTagEl");_(this,"skipBtn");_(this,"active",!1);_(this,"onEndedCb",null);_(this,"onErrorCb",null);_(this,"onSkipCb",null);_(this,"disposed",!1);this.root=document.createElement("div"),this.root.className="cinematic-overlay hidden",this.root.innerHTML=`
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
    `,t.appendChild(this.root),this.videoEl=this.root.querySelector(".cinematic-video"),this.badgeEl=this.root.querySelector("[data-cin-badge]"),this.titleEl=this.root.querySelector("[data-cin-title]"),this.subtitleEl=this.root.querySelector("[data-cin-subtitle]"),this.accentBarEl=this.root.querySelector("[data-cin-accent]"),this.progressFillEl=this.root.querySelector("[data-cin-progress]"),this.modeTagEl=this.root.querySelector("[data-cin-mode]"),this.skipBtn=this.root.querySelector("[data-cin-skip]"),this.skipBtn.addEventListener("click",e=>{e.stopPropagation(),this.onSkipCb?.()}),this.root.addEventListener("click",()=>{this.active&&this.onSkipCb?.()}),this.videoEl.addEventListener("ended",()=>{this.active&&this.onEndedCb?.()}),this.videoEl.addEventListener("error",()=>{this.active&&this.onErrorCb?.()}),this.videoEl.addEventListener("timeupdate",()=>{!this.active||!this.videoEl.duration||!Number.isFinite(this.videoEl.duration)||this.updateProgress(this.videoEl.currentTime/this.videoEl.duration)})}showVideo(t,e,i,n,s,r){this.applyCaption(t,"🎬 高清过场视频"),this.active=!0,this.onEndedCb=n,this.onErrorCb=s,this.onSkipCb=r,this.root.classList.remove("hidden","is-3d"),this.root.classList.add("is-video"),this.videoEl.classList.remove("hidden"),this.progressFillEl.style.width="0%",this.videoEl.src=e,this.videoEl.currentTime=0,this.videoEl.volume=Math.max(0,Math.min(1,i)),this.videoEl.muted=i<=.01;const o=this.videoEl.play();o&&typeof o.catch=="function"&&o.catch(()=>{if(!this.active||this.disposed)return;this.videoEl.muted=!0;const l=this.videoEl.play();l&&typeof l.catch=="function"&&l.catch(()=>{this.active&&!this.disposed&&this.onErrorCb?.()})})}showLetterbox3D(t,e){this.stopVideoPlayback(),this.applyCaption(t,"🎥 3D 实时运镜演出"),this.active=!0,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=e,this.root.classList.remove("hidden","is-video"),this.root.classList.add("is-3d"),this.videoEl.classList.add("hidden"),this.progressFillEl.style.width="0%"}updateProgress(t){const e=Math.max(0,Math.min(100,t*100));this.progressFillEl.style.width=`${e.toFixed(1)}%`}hide(){this.active=!1,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=null,this.stopVideoPlayback(),this.root.classList.add("hidden"),this.root.classList.remove("is-video","is-3d")}applyCaption(t,e){this.modeTagEl.textContent=e,this.badgeEl.textContent=t.badge,this.badgeEl.style.color=t.accentColor,this.titleEl.textContent=t.title,this.subtitleEl.textContent=t.subtitle,this.accentBarEl.style.background=t.accentColor,this.progressFillEl.style.background=t.accentColor}stopVideoPlayback(){try{this.videoEl.pause(),this.videoEl.getAttribute("src")&&(this.videoEl.removeAttribute("src"),this.videoEl.load())}catch{}}dispose(){this.disposed=!0,this.hide(),this.root.remove()}}const qm=[{id:"idle",label:"站立待机"},{id:"run",label:"疾跑冲锋"},{id:"dash",label:"瞬步挥刃"},{id:"spinjitzu",label:"旋风发光"},{id:"victory",label:"跳跃欢呼"},{id:"boss_roar",label:"Boss 威慑"}];class Ym{constructor(t,e){_(this,"studioRoot");_(this,"battleBarRoot");_(this,"callbacks");_(this,"devModeEnabled",!1);_(this,"currentPhase","menu");_(this,"panelHidden",!1);_(this,"battleBarExpanded",!1);_(this,"godMode",!1);_(this,"studioState",null);this.callbacks=e,this.studioRoot=document.createElement("div"),this.studioRoot.className="dev-studio-overlay hidden",t.appendChild(this.studioRoot),this.battleBarRoot=document.createElement("div"),this.battleBarRoot.className="dev-battle-bar hidden",t.appendChild(this.battleBarRoot)}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.updateVisibility())}setGodMode(t){this.godMode!==t&&(this.godMode=t,this.devModeEnabled&&this.currentPhase==="playing"&&this.renderBattleBar())}setPhase(t){this.currentPhase!==t&&(this.currentPhase=t,this.updateVisibility())}updateStudioState(t){this.studioState=t,this.currentPhase==="dev_studio"&&this.renderStudioPanel()}updateVisibility(){const t=this.devModeEnabled&&this.currentPhase==="dev_studio";this.studioRoot.classList.toggle("hidden",!t),t&&this.studioState&&this.renderStudioPanel();const e=this.devModeEnabled&&this.currentPhase==="playing";this.battleBarRoot.classList.toggle("hidden",!e),e&&this.renderBattleBar()}renderStudioPanel(){const t=this.studioState;if(!t)return;if(this.panelHidden){this.studioRoot.innerHTML=`
        <div class="dev-studio-collapsed-bar">
          <button type="button" class="btn-lego btn-lego-primary" data-ds="show-panel">👁 显示摄影棚控制台</button>
          <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 1080p</button>
        </div>
      `,this.studioRoot.querySelector('[data-ds="show-panel"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.panelHidden=!1,this.renderStudioPanel()}),this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCaptureCurrent()});return}const e=Ee[t.slotId],i=Fa.filter(l=>Ee[l].kind==="intro"),n=Fa.filter(l=>Ee[l].kind==="boss_intro"),s=Fa.filter(l=>Ee[l].kind==="victory"),r=t.videoSourceKind==="local_override"?`🟡 本地试播：${t.videoFileName}`:t.videoSourceKind==="slot_file"?`🟢 已加载内置视频：${t.videoFileName}`:t.videoSourceKind==="fallback_file"?`🔵 使用通用视频回退：${t.videoFileName}`:"🎥 使用 3D 实时运镜兜底",o=l=>l.map(d=>{const c=Ee[d];return`<button type="button" class="dev-chip ${d===t.slotId?"is-selected":""}" data-ds-slot="${d}" style="--chip-accent:${c.accentColor};">${c.label}</button>`}).join("");this.studioRoot.innerHTML=`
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
            <div class="dev-chip-grid">${o(i)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">阶段 Boss 登场 (3)</div>
            <div class="dev-chip-grid">${o(n)}</div>
            <div class="dev-sub-label" style="margin-top:6px;">决战胜利凯旋 (5)</div>
            <div class="dev-chip-grid">${o(s)}</div>
          </div>

          <div class="dev-block">
            <div class="dev-block-title">2. 场景街区与动作姿势</div>
            <div class="dev-chip-grid">
              ${Si.map(l=>`<button type="button" class="dev-chip ${l.id===t.zoneId?"is-selected":""}" data-ds-zone="${l.id}" style="--chip-accent:${l.themeColor};">${l.name}</button>`).join("")}
            </div>
            <div class="dev-chip-grid" style="margin-top:6px;">
              ${qm.map(l=>`<button type="button" class="dev-chip ${l.id===t.pose?"is-selected":""}" data-ds-pose="${l.id}">${l.label}</button>`).join("")}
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
              当前槽位状态：<b>${r}</b>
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
    `,this.battleBarRoot.querySelector('[data-db="toggle"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.battleBarExpanded=!this.battleBarExpanded,this.renderBattleBar()}),this.battleBarRoot.querySelector('[data-db="boss_samukai"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_samukai")}),this.battleBarRoot.querySelector('[data-db="boss_pythor"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_pythor")}),this.battleBarRoot.querySelector('[data-db="boss_garmadon"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_garmadon")}),this.battleBarRoot.querySelector('[data-db="victory"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevTriggerVictory()}),this.battleBarRoot.querySelector('[data-db="god"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevToggleGodMode()}),this.battleBarRoot.querySelector('[data-db="levelup"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevLevelUp()}),this.battleBarRoot.querySelector('[data-db="dmg-boss"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevDamageBoss()}),this.battleBarRoot.querySelector('[data-db="shot"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevCaptureBattle1080p()})}dispose(){this.studioRoot.remove(),this.battleBarRoot.remove()}}const Zm=48;function Oa(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Km{constructor(t,e){_(this,"hudRoot");_(this,"dmgLayer");_(this,"callbacks");_(this,"avatarEl");_(this,"ninjaNameEl");_(this,"lvEl");_(this,"xpFillEl");_(this,"reviveEl");_(this,"spinBadgeEl");_(this,"spinFillEl");_(this,"centerHpWrapEl");_(this,"shieldTrackEl");_(this,"shieldFillEl");_(this,"hpFillEl");_(this,"hpTextEl");_(this,"lowHpTagEl");_(this,"damageFlashEl");_(this,"lowHpVignetteEl");_(this,"hitFlashTimeoutId",null);_(this,"worldHpEl");_(this,"worldShieldTrackEl");_(this,"worldShieldFillEl");_(this,"worldHpFillEl");_(this,"zoneEl");_(this,"timerEl");_(this,"killsEl");_(this,"studsEl");_(this,"minimapCanvas");_(this,"minimapCtx",null);_(this,"zoomResetBtn");_(this,"pacingBadgeEl");_(this,"frenzyBadgeEl");_(this,"bannerEl");_(this,"bossBoxEl");_(this,"bossNameEl");_(this,"bossPhaseEl");_(this,"bossFillEl");_(this,"bossHpTextEl");_(this,"dodgePromptEl");_(this,"dodgeTitleEl");_(this,"dodgeHintEl");_(this,"dodgeFillEl");_(this,"dodgeVignetteEl");_(this,"synergyStripEl");_(this,"lastSynergyKey","");_(this,"skillSlots",[]);_(this,"supportSlotEl");_(this,"supportIconEl");_(this,"supportCdEl");_(this,"supportLvEl");_(this,"supportTooltipEl");_(this,"lastSupportKey","");_(this,"dashHintEl");_(this,"interactHintEl");_(this,"comboBoxEl");_(this,"comboNumEl");_(this,"comboDecayFillEl");_(this,"facGuideBoxEl");_(this,"facArrowEl");_(this,"facNameEl");_(this,"facMetaEl");_(this,"dmgPool",[]);_(this,"projVec",new B);this.callbacks=e,this.dmgLayer=document.createElement("div"),this.dmgLayer.className="damage-numbers-layer hidden",t.appendChild(this.dmgLayer),this.hudRoot=document.createElement("div"),this.hudRoot.className="hud-layer hidden",t.appendChild(this.hudRoot),this.buildDom(),this.initDamagePool()}setVisible(t){this.hudRoot.classList.toggle("hidden",!t),this.dmgLayer.classList.toggle("hidden",!t),t||(this.lowHpVignetteEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden"),this.dodgePromptEl.classList.add("hidden"),this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.worldHpEl.classList.add("hidden"))}triggerHitFeedback(t){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,t.hpLost>0?this.damageFlashEl.classList.add("is-hp-hit"):t.shieldLost>0&&this.damageFlashEl.classList.add("is-shield-hit"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},340)}triggerPerfectDodgeFeedback(){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("is-perfect-dodge"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},380)}updateWorldPlayerHp(t,e,i,n){if(t.hp<=0){this.worldHpEl.classList.add("hidden");return}if(this.projVec.set(t.x,2.75,t.z),this.projVec.project(e),this.projVec.z>1){this.worldHpEl.classList.add("hidden");return}const s=(this.projVec.x*.5+.5)*i,r=(-this.projVec.y*.5+.5)*n,o=t.maxHp>0?Math.max(0,Math.min(100,t.hp/t.maxHp*100)):0,l=t.maxShield>0&&t.shield>0,d=l?Math.min(100,t.shield/t.maxShield*100):0;this.worldHpEl.classList.remove("hidden"),this.worldHpEl.classList.toggle("is-low-hp",o<=30),this.worldHpEl.style.transform=`translate3d(${s.toFixed(1)}px, ${r.toFixed(1)}px, 0) translate(-50%, -100%)`,this.worldHpFillEl.style.width=`${o.toFixed(1)}%`,this.worldShieldTrackEl.classList.toggle("hidden",!l),l&&(this.worldShieldFillEl.style.width=`${d.toFixed(1)}%`)}update(t){const{player:e}=t,i=ue[t.ninjaId];this.avatarEl.style.background=i.color,this.avatarEl.style.borderColor=i.accentColor,this.avatarEl.textContent=i.name.slice(0,1),this.ninjaNameEl.textContent=i.name,this.lvEl.textContent=`LV.${e.level}`,this.reviveEl.textContent=e.revivesLeft>0?`契约×${e.revivesLeft}`:"";const n=e.xpToNext>0?Math.min(100,e.xp/e.xpToNext*100):0;this.xpFillEl.style.width=`${n.toFixed(1)}%`;const s=e.maxShield>0||e.shield>0;if(this.shieldTrackEl.classList.toggle("hidden",!s),s){const l=e.maxShield>0?Math.min(100,e.shield/e.maxShield*100):0;this.shieldFillEl.style.width=`${l.toFixed(1)}%`}const r=e.maxHp>0?Math.max(0,Math.min(100,e.hp/e.maxHp*100)):0;this.hpFillEl.style.width=`${r.toFixed(1)}%`,this.hpTextEl.textContent=e.shield>0?`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)} (+${Math.ceil(e.shield)} 护盾)`:`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`;const o=t.isLowHp&&t.phase==="playing";if(this.centerHpWrapEl.classList.toggle("is-low-hp",t.isLowHp),this.lowHpTagEl.classList.toggle("hidden",!t.isLowHp),this.lowHpVignetteEl.classList.toggle("hidden",!o),e.spinjitzuActiveTimer>0){this.spinBadgeEl.textContent=`Q 旋风 ${e.spinjitzuActiveTimer.toFixed(1)}s`,this.spinBadgeEl.classList.add("is-ready");const l=e.spinjitzuMaxTimer>0?e.spinjitzuActiveTimer/e.spinjitzuMaxTimer*100:0;this.spinFillEl.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`}else e.spinjitzuCharge>=100?(this.spinBadgeEl.textContent="Q 旋风就绪",this.spinBadgeEl.classList.add("is-ready"),this.spinFillEl.style.width="100%"):(this.spinBadgeEl.textContent=`Q 充能 ${Math.floor(e.spinjitzuCharge)}%`,this.spinBadgeEl.classList.remove("is-ready"),this.spinFillEl.style.width=`${Math.max(0,Math.min(100,e.spinjitzuCharge)).toFixed(1)}%`);if(this.zoneEl.textContent=t.zone.name,this.zoneEl.style.borderColor=t.zone.themeColor,this.timerEl.textContent=t.mode==="boss_10m"?`${Oa(t.elapsedSec)} / ${Oa(pm)}`:`${Oa(t.elapsedSec)} · 无尽`,this.killsEl.textContent=`💀 ${t.kills}`,this.studsEl.textContent=`${t.studsThisRun}`,this.zoomResetBtn.textContent=`${t.cameraZoom.toFixed(2).replace(/\.?0+$/,"")}x`,this.renderMinimap(t),t.pacing?(this.pacingBadgeEl.classList.remove("hidden"),this.pacingBadgeEl.textContent=`${t.pacing.label} · ${Math.ceil(t.pacing.timeLeftSec)}s`,this.pacingBadgeEl.style.borderColor=t.pacing.color,this.pacingBadgeEl.style.color=t.pacing.color):this.pacingBadgeEl.classList.add("hidden"),t.frenzyTimer>0?(this.frenzyBadgeEl.classList.remove("hidden"),this.frenzyBadgeEl.textContent=`⚡ 黄金狂热 · 冷却减半 ${t.frenzyTimer.toFixed(1)}s`):this.frenzyBadgeEl.classList.add("hidden"),t.bannerText?(this.bannerEl.classList.remove("hidden"),this.bannerEl.textContent=t.bannerText,this.bannerEl.style.borderColor=t.bannerColor||"#fbbf24"):this.bannerEl.classList.add("hidden"),t.boss){this.bossBoxEl.classList.remove("hidden"),this.bossNameEl.textContent=`${t.boss.name} · ${t.boss.title}`,this.bossPhaseEl.textContent=t.boss.phaseText||"Boss 激战中";const l=t.boss.maxHp>0?Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)):0;this.bossFillEl.style.width=`${l.toFixed(2)}%`,this.bossHpTextEl.textContent=`${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()} (${Math.ceil(l)}%)`}else this.bossBoxEl.classList.add("hidden");if(t.dodgePrompt){const l=t.dodgePrompt;this.dodgePromptEl.classList.remove("hidden"),this.dodgeVignetteEl.classList.remove("hidden"),this.dodgeTitleEl.textContent=l.title,this.dodgeHintEl.textContent=`${l.keyHint} (${l.timeLeftSec.toFixed(2)}s)`;const d=l.maxSec>0?Math.max(0,Math.min(100,l.timeLeftSec/l.maxSec*100)):0;this.dodgeFillEl.style.width=`${d.toFixed(1)}%`}else this.dodgePromptEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden");if(this.updateSynergyStrip(t),this.updateSkillSlots(t.skills),this.updateSupportSlot(t.support),e.dashCooldown>.05?(this.dashHintEl.textContent=`[Space] 瞬步 ${e.dashCooldown.toFixed(1)}s`,this.dashHintEl.classList.remove("is-highlight")):(this.dashHintEl.textContent="[Space] 瞬步就绪",this.dashHintEl.classList.remove("is-highlight")),t.nearbyFacility?(this.interactHintEl.classList.remove("hidden"),this.interactHintEl.classList.add("is-highlight"),this.interactHintEl.textContent=`[E] 激活 ${t.nearbyFacility.name}`):this.interactHintEl.classList.add("hidden"),t.combo>=2){this.comboBoxEl.classList.remove("hidden"),this.comboNumEl.textContent=`${t.combo}`;const l=Math.max(0,Math.min(100,t.comboTimer/Kl*100));this.comboDecayFillEl.style.width=`${l.toFixed(1)}%`}else this.comboBoxEl.classList.add("hidden");this.updateFacilityGuide(t.player.x,t.player.z,t.facilities)}spawnDamageNumber(t,e,i,n){let s=this.dmgPool.find(o=>!o.active);if(s||(s=this.dmgPool.reduce((o,l)=>l.age>o.age?l:o,this.dmgPool[0])),!s)return;s.active=!0,s.worldX=t.worldX,s.worldY=t.worldY,s.worldZ=t.worldZ,s.age=0,s.duration=t.isSynergy?1.05:t.isCrit?.85:.68,s.driftX=(Math.random()-.5)*24,s.isCrit=!!t.isCrit,s.isSynergy=!!t.isSynergy;const r=Math.max(1,Math.round(t.amount)).toString();s.el.textContent=t.label?`${t.label} ${r}`:t.isCrit?`${r}!`:r,s.el.style.color=t.color,s.el.classList.toggle("is-crit",s.isCrit),s.el.classList.toggle("is-synergy",s.isSynergy),s.el.classList.remove("hidden"),this.positionDamageSlot(s,e,i,n)}updateDamageNumbers(t,e,i,n){for(let s=0;s<this.dmgPool.length;s++){const r=this.dmgPool[s];if(r.active){if(r.age+=t,r.age>=r.duration){r.active=!1,r.el.classList.add("hidden");continue}this.positionDamageSlot(r,e,i,n)}}}clearDamageNumbers(){for(let t=0;t<this.dmgPool.length;t++){const e=this.dmgPool[t];e.active=!1,e.el.classList.add("hidden")}}dispose(){this.hitFlashTimeoutId!==null&&(window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=null),this.hudRoot.remove(),this.dmgLayer.remove()}buildDom(){this.hudRoot.innerHTML=`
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
    `;const t=n=>{const s=this.hudRoot.querySelector(n);if(!s)throw new Error(`HUD 元素缺失: ${n}`);return s};this.damageFlashEl=t('[data-hud="damage-flash"]'),this.lowHpVignetteEl=t('[data-hud="low-hp-vignette"]'),this.dodgeVignetteEl=t('[data-hud="dodge-vignette"]'),this.avatarEl=t('[data-hud="avatar"]'),this.ninjaNameEl=t('[data-hud="ninja-name"]'),this.lvEl=t('[data-hud="lv"]'),this.xpFillEl=t('[data-hud="xp-fill"]'),this.reviveEl=t('[data-hud="revive"]'),this.spinBadgeEl=t('[data-hud="spin-badge"]'),this.spinFillEl=t('[data-hud="spin-fill"]'),this.centerHpWrapEl=t('[data-hud="center-hp-wrap"]'),this.lowHpTagEl=t('[data-hud="low-hp-tag"]'),this.shieldTrackEl=t('[data-hud="shield-track"]'),this.shieldFillEl=t('[data-hud="shield-fill"]'),this.hpFillEl=t('[data-hud="hp-fill"]'),this.hpTextEl=t('[data-hud="hp-text"]'),this.zoneEl=t('[data-hud="zone"]'),this.timerEl=t('[data-hud="timer"]'),this.killsEl=t('[data-hud="kills"]'),this.studsEl=t('[data-hud="studs"]'),this.minimapCanvas=t('[data-hud="minimap-canvas"]'),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.zoomResetBtn=t('[data-hud-btn="zoom-reset"]'),this.worldHpEl=document.createElement("div"),this.worldHpEl.className="hud-world-player-hp hidden",this.worldShieldTrackEl=document.createElement("div"),this.worldShieldTrackEl.className="world-hp-shield-track hidden",this.worldShieldFillEl=document.createElement("div"),this.worldShieldFillEl.className="world-hp-shield-fill",this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);const e=document.createElement("div");e.className="world-hp-track",this.worldHpFillEl=document.createElement("div"),this.worldHpFillEl.className="world-hp-fill",e.appendChild(this.worldHpFillEl),this.worldHpEl.appendChild(this.worldShieldTrackEl),this.worldHpEl.appendChild(e),this.dmgLayer.appendChild(this.worldHpEl),this.pacingBadgeEl=t('[data-hud="pacing-pill"]'),this.frenzyBadgeEl=t('[data-hud="frenzy-pill"]'),this.bannerEl=t('[data-hud="banner"]'),this.bossBoxEl=t('[data-hud="boss-box"]'),this.bossNameEl=t('[data-hud="boss-name"]'),this.bossPhaseEl=t('[data-hud="boss-phase"]'),this.bossFillEl=t('[data-hud="boss-fill"]'),this.bossHpTextEl=t('[data-hud="boss-hp-text"]'),this.dodgePromptEl=t('[data-hud="dodge-prompt"]'),this.dodgeTitleEl=t('[data-hud="dodge-title"]'),this.dodgeHintEl=t('[data-hud="dodge-hint"]'),this.dodgeFillEl=t('[data-hud="dodge-fill"]'),this.synergyStripEl=t('[data-hud="synergies"]');const i=t('[data-hud="skills-row"]');this.dashHintEl=t('[data-hud="dash-hint"]'),this.interactHintEl=t('[data-hud="interact-hint"]'),this.comboBoxEl=t('[data-hud="combo-box"]'),this.comboNumEl=t('[data-hud="combo-num"]'),this.comboDecayFillEl=t('[data-hud="combo-decay"]'),this.facGuideBoxEl=t('[data-hud="fac-guide"]'),this.facArrowEl=t('[data-hud="fac-arrow"]'),this.facNameEl=t('[data-hud="fac-name"]'),this.facMetaEl=t('[data-hud="fac-meta"]');for(let n=0;n<js;n++){const s=document.createElement("div");s.className="skill-slot";const r=document.createElement("div");r.className="skill-slot-cd hidden";const o=document.createElement("span");o.className="skill-slot-icon",o.textContent="空";const l=document.createElement("span");l.className="skill-slot-lv",l.textContent="槽位";const d=document.createElement("div");d.className="skill-tooltip",d.textContent="空技能槽：升级三选一时可学习新元素忍术。",s.appendChild(r),s.appendChild(o),s.appendChild(l),s.appendChild(d),i.appendChild(s),this.skillSlots.push({root:s,cdMask:r,iconEl:o,lvEl:l,tooltipEl:d,lastKey:""})}this.supportSlotEl=document.createElement("div"),this.supportSlotEl.className="support-slot-circle",this.supportCdEl=document.createElement("div"),this.supportCdEl.className="skill-slot-cd hidden",this.supportCdEl.style.borderRadius="50%",this.supportIconEl=document.createElement("span"),this.supportIconEl.className="skill-slot-icon",this.supportIconEl.style.fontSize="14px",this.supportIconEl.textContent="援",this.supportLvEl=document.createElement("span"),this.supportLvEl.className="skill-slot-lv",this.supportLvEl.textContent="第5格",this.supportTooltipEl=document.createElement("div"),this.supportTooltipEl.className="skill-tooltip",this.supportTooltipEl.textContent="第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！",this.supportSlotEl.appendChild(this.supportCdEl),this.supportSlotEl.appendChild(this.supportIconEl),this.supportSlotEl.appendChild(this.supportLvEl),this.supportSlotEl.appendChild(this.supportTooltipEl),i.appendChild(this.supportSlotEl),t('[data-hud-btn="map"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="minimap-open"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="pause"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onTogglePause()}),t('[data-hud-btn="zoom-in"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(-.15)}),t('[data-hud-btn="zoom-out"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(.15)}),this.zoomResetBtn.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomReset()})}renderMinimap(t){const e=this.minimapCtx;if(!e)return;const i=this.minimapCanvas.width,n=(c,h)=>[(c+Ln)/Oi*i,(h+Ln)/Oi*i];e.clearRect(0,0,i,i),e.fillStyle="#0f172a",e.fillRect(0,0,i,i);for(let c=Si.length-1;c>=0;c--){const h=Si[c],[u,f]=n(h.minX,h.minZ),[g,v]=n(h.maxX,h.maxZ);e.fillStyle=`${h.themeColor}28`,e.fillRect(u,f,g-u,v-f),e.strokeStyle=`${h.themeColor}55`,e.lineWidth=1,e.strokeRect(u,f,g-u,v-f)}const[s,r]=n(0,0);e.strokeStyle="rgba(226, 232, 240, 0.25)",e.lineWidth=4,e.beginPath(),e.moveTo(s,4),e.lineTo(s,i-4),e.moveTo(4,r),e.lineTo(i-4,r),e.stroke();for(const c of t.facilities){const h=c.type==="escort_cart"&&c.cartX!==void 0?c.cartX:c.x,u=c.type==="escort_cart"&&c.cartZ!==void 0?c.cartZ:c.z,[f,g]=n(h,u);e.beginPath(),e.arc(f,g,c.state==="active"?4.2:3.2,0,Math.PI*2),e.fillStyle=c.state==="completed"?"#64748b":c.state==="active"?"#fde047":"#38bdf8",e.fill(),c.state!=="completed"&&(e.strokeStyle="#0f172a",e.lineWidth=1,e.stroke())}for(let c=0;c<t.minimapEnemies.length;c++){const h=t.minimapEnemies[c],[u,f]=n(h.x,h.z);h.isTreasure?(e.save(),e.translate(u,f),e.rotate(Math.PI*.25),e.fillStyle="#fef08a",e.fillRect(-3.6,-3.6,7.2,7.2),e.strokeStyle="#f59e0b",e.lineWidth=1.6,e.strokeRect(-3.6,-3.6,7.2,7.2),e.restore()):h.isBoss?(e.beginPath(),e.arc(u,f,5.2,0,Math.PI*2),e.fillStyle="#e11d48",e.fill(),e.strokeStyle="#fde047",e.lineWidth=1.5,e.stroke()):h.isElite?(e.beginPath(),e.arc(u,f,3,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()):(e.fillStyle="#f87171",e.fillRect(u-1.3,f-1.3,2.6,2.6))}const[o,l]=n(t.player.x,t.player.z);e.save(),e.translate(o,l);const d=Math.atan2(Math.sin(t.player.facing),Math.cos(t.player.facing));e.rotate(-d+Math.PI*.5),e.beginPath(),e.moveTo(6.5,0),e.lineTo(-4.2,-4.2),e.lineTo(-2.2,0),e.lineTo(-4.2,4.2),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#22c55e",e.lineWidth=1.6,e.stroke(),e.restore()}initDamagePool(){for(let t=0;t<Zm;t++){const e=document.createElement("div");e.className="dmg-float hidden",this.dmgLayer.appendChild(e),this.dmgPool.push({el:e,active:!1,worldX:0,worldY:0,worldZ:0,age:0,duration:.7,driftX:0,isCrit:!1,isSynergy:!1})}}positionDamageSlot(t,e,i,n){const s=Math.min(1,t.age/t.duration);if(this.projVec.set(t.worldX,t.worldY+s*1.15,t.worldZ),this.projVec.project(e),this.projVec.z>1){t.el.style.opacity="0";return}const r=(this.projVec.x*.5+.5)*i+t.driftX*s,o=(-this.projVec.y*.5+.5)*n-s*26,l=t.isCrit||t.isSynergy?1.15-s*.2:1-s*.1,d=s<.7?1:Math.max(0,1-(s-.7)/.3);t.el.style.opacity=d.toFixed(2),t.el.style.transform=`translate3d(${r.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(2)})`}updateSynergyStrip(t){const e=t.synergies.filter(n=>n.active).map(n=>n.id),i=e.join(",");if(i!==this.lastSynergyKey){if(this.lastSynergyKey=i,e.length===0){this.synergyStripEl.innerHTML="";return}this.synergyStripEl.innerHTML=e.map(n=>{const s=kn[n];return`<span class="hud-synergy-badge" style="--syn-color:${s.color};">⚡ ${s.name}</span>`}).join("")}}updateSkillSlots(t){for(let e=0;e<js;e++){const i=this.skillSlots[e],n=t[e];if(!n){i.lastKey!=="empty"&&(i.lastKey="empty",i.root.className="skill-slot",i.root.style.removeProperty("--slot-color"),i.iconEl.textContent="空",i.iconEl.style.color="#64748b",i.lvEl.textContent=`槽${e+1}`,i.cdMask.classList.add("hidden"),i.tooltipEl.textContent="空忍术槽：升级三选一时可习得全新元素忍术。");continue}const s=ae[n.id],r=`${n.id}:${n.level}:${n.isGolden?1:0}`;if(i.lastKey!==r&&(i.lastKey=r,i.root.className=`skill-slot is-filled ${n.isGolden?"is-golden":""}`,i.root.style.setProperty("--slot-color",s.color),i.iconEl.textContent=s.iconLabel,i.iconEl.style.color=n.isGolden?"#fef08a":s.color,i.lvEl.textContent=n.isGolden?"黄金★":`Lv.${n.level}`,i.tooltipEl.innerHTML=`
          <div style="font-weight:900;color:${n.isGolden?"#fde047":s.color};margin-bottom:3px;">
            ${n.isGolden?s.lv5Name:s.name} (Lv.${n.level}/5)
          </div>
          <div>${n.isGolden?s.lv5Description:s.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${n.maxCooldown.toFixed(2)}s · ${s.tag}</div>
        `),n.cooldownTimer>.04&&n.maxCooldown>0){const o=Math.min(1,n.cooldownTimer/n.maxCooldown);i.cdMask.classList.remove("hidden"),i.cdMask.style.transform=`scaleY(${o.toFixed(3)})`}else i.cdMask.classList.add("hidden")}}updateSupportSlot(t){if(!t){this.lastSupportKey!=="none"&&(this.lastSupportKey="none",this.supportSlotEl.className="support-slot-circle",this.supportSlotEl.style.removeProperty("--sup-color"),this.supportIconEl.textContent="援",this.supportIconEl.style.color="#64748b",this.supportLvEl.textContent="第5格",this.supportCdEl.classList.add("hidden"),this.supportTooltipEl.textContent="第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！");return}const e=Mi[t.id],i=t.id;if(this.lastSupportKey!==i&&(this.lastSupportKey=i,this.supportSlotEl.className="support-slot-circle is-active",this.supportSlotEl.style.setProperty("--sup-color",e.color),this.supportIconEl.textContent=e.name.slice(0,1),this.supportIconEl.style.color=e.color,this.supportTooltipEl.innerHTML=`
        <div style="font-weight:900;color:${e.color};margin-bottom:3px;">${e.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${e.subtitle}</div>
        <div>${e.description}</div>
      `),t.activeTimer>0)this.supportLvEl.textContent=`${t.activeTimer.toFixed(1)}s`,this.supportCdEl.classList.add("hidden");else if(t.cooldownTimer>.05){this.supportLvEl.textContent=`${Math.ceil(t.cooldownTimer)}s`;const n=Math.min(1,t.cooldownTimer/e.cooldown);this.supportCdEl.classList.remove("hidden"),this.supportCdEl.style.transform=`scaleY(${n.toFixed(3)})`}else this.supportLvEl.textContent="就绪",this.supportCdEl.classList.add("hidden")}updateFacilityGuide(t,e,i){const n=i.filter(f=>f.state!=="completed");if(n.length===0){this.facGuideBoxEl.classList.add("hidden");return}let s=n.find(f=>f.state==="active")??n[0],r=1/0;if(s.state!=="active")for(const f of n){const g=Math.hypot(f.x-t,f.z-e);g<r&&(r=g,s=f)}const o=s.type==="escort_cart"&&s.cartX!==void 0?s.cartX:s.x,l=s.type==="escort_cart"&&s.cartZ!==void 0?s.cartZ:s.z,d=o-t,c=l-e,h=Math.hypot(d,c),u=Math.atan2(c,d)*180/Math.PI;if(this.facGuideBoxEl.classList.remove("hidden"),this.facArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`,this.facArrowEl.style.borderColor=s.state==="active"?"#34d399":"#fbbf24",this.facNameEl.textContent=s.name,s.state==="active"){const f=s.target>0?Math.min(100,Math.round(s.progress/s.target*100)):0;this.facMetaEl.textContent=`进行中 ${f}% · 距 ${Math.round(h)}m`}else this.facMetaEl.textContent=`${s.zoneName} · 距 ${Math.round(h)}m`}}const hl=["① 键鼠与触屏操作","② 8大忍术与6条连携","③ E键设施与第5格援护","④ 双模式与Boss攻略"];class Jm{constructor(t,e){_(this,"backdrop");_(this,"tabsEl");_(this,"contentEl");_(this,"callbacks");_(this,"activeTab",0);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.style.zIndex="55",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector("[data-manual-tabs]"),n=this.backdrop.querySelector("[data-manual-content]");if(!i||!n)throw new Error("教学手册容器缺失");this.tabsEl=i,this.contentEl=n,this.backdrop.querySelector("[data-manual-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.close()}),this.renderTabs(),this.renderContent()}open(t=0){this.activeTab=Math.max(0,Math.min(hl.length-1,t)),this.renderTabs(),this.renderContent(),this.backdrop.classList.remove("hidden")}close(){this.backdrop.classList.add("hidden"),this.callbacks.onClose?.()}isOpen(){return!this.backdrop.classList.contains("hidden")}dispose(){this.backdrop.remove()}renderTabs(){this.tabsEl.innerHTML=hl.map((t,e)=>`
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
    `}buildSkillsSynergiesHtml(){const t=Jl.map(i=>`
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
      <div class="manual-grid" style="margin-bottom:14px;">${tn.map(i=>{const n=ae[i.skillsHint[0]],s=ae[i.skillsHint[1]];return`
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
    `}buildFacilitiesSupportHtml(){const t=En.map(i=>`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${i.color};">${i.name}</span>
            <span style="font-size:11px;color:#fde68a;">${i.zoneName}</span>
          </div>
          <div style="margin-top:4px;">${i.rewardDesc}</div>
        </div>
      `).join(""),e=Ql.map(i=>`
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
      <div class="manual-grid">${Object.values(ge).map(e=>{const i=Math.floor(e.spawnTimeSec/60),n=String(e.spawnTimeSec%60).padStart(2,"0");return`
          <div class="manual-card" style="border-left:3px solid ${e.accentColor};">
            <div style="display:flex;justify-content:space-between;font-weight:900;">
              <span style="color:${e.accentColor};">${e.name} · ${e.title}</span>
              <span style="color:#fde047;">${i}:${n} 降临</span>
            </div>
            <div style="margin-top:5px;">技能威胁：${e.skillsDesc}</div>
            <div style="margin-top:4px;color:#94a3b8;">基础生命 ${e.baseHp.toLocaleString()} · 移动速度 ${e.speed}</div>
          </div>
        `}).join("")}</div>
    `}}function ul(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Qm{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"saveData");_(this,"selectedMode","boss_10m");_(this,"selectedDifficulty","standard");_(this,"selectedNinja","kai");_(this,"devModeEnabled",!1);_(this,"brandTapCount",0);_(this,"lastBrandTapMs",0);this.saveData=e,this.callbacks=i,this.root=document.createElement("div"),this.root.className="main-menu-overlay",t.appendChild(this.root),this.render()}setVisible(t){this.root.classList.toggle("hidden",!t)}setSaveData(t){this.saveData=t,this.render()}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.render())}dispose(){this.root.remove()}render(){const t=ue[this.selectedNinja],e=ae[t.initialSkill],i=this.saveData.records.boss_10m,n=this.saveData.records.endless,s=Object.values(this.saveData.talents).some(r=>r>0);this.root.innerHTML=`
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
                    最佳 ${ul(i.bestTimeSec)} · 通关 ${i.clearedCount} 次 · 最高击破 ${i.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode==="endless"?"is-selected":""}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${ul(n.bestTimeSec)} · 最高击破 ${n.bestKills} · 连击 ${n.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${["standard","hard","custom"].map(r=>{const o=Ni(r,this.saveData.customDifficulty);return`
                      <button type="button" class="diff-pill ${this.selectedDifficulty===r?"is-selected":""}" data-diff="${r}">
                        <span>${r==="hard"?"🔥 ":r==="custom"?"⚙ ":"🛡 "}${o.name}</span>
                        <span style="color:var(--text-dim);font-weight:600;">
                          敌血×${o.enemyHpMult} · Studs×${o.studsMult}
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
                ${gm.map(r=>`
                    <button
                      type="button"
                      class="ninja-card ${r.id===this.selectedNinja?"is-selected":""}"
                      data-ninja="${r.id}"
                      style="--ninja-color:${r.color};--ninja-accent:${r.accentColor};"
                    >
                      <div class="lego-head-avatar" style="--ninja-color:${r.color};">
                        <div class="lego-head-visor" style="background:${r.accentColor};">
                          <span class="lego-head-eye"></span>
                          <span class="lego-head-eye"></span>
                        </div>
                      </div>
                      <div class="ninja-name">${r.name}</div>
                      <div class="ninja-title-tag">${r.title}</div>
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
                ${xm.map(r=>{const o=this.saveData.talents[r.id]??0,l=o>=r.maxLevel,d=l?0:Po(r.id,o),c=!l&&this.saveData.studs>=d,h=+(o*r.bonusPerLevel).toFixed(2),u=Array.from({length:r.maxLevel},(f,g)=>`<span class="talent-pip ${g<o?"is-filled":""}"></span>`).join("");return`
                    <div class="talent-item">
                      <div class="talent-info">
                        <div class="talent-name-row">
                          <span>${r.name}</span>
                          <span class="talent-lv-badge">Lv.${o}/${r.maxLevel}</span>
                          ${o>0?`<span style="font-size:11px;color:#34d399;">+${h}${r.unit}</span>`:""}
                        </div>
                        <div class="talent-desc">${r.description}</div>
                        <div class="talent-pips">${u}</div>
                      </div>
                      <button
                        type="button"
                        class="btn-lego ${c?"btn-lego-primary":""}"
                        data-upgrade-talent="${r.id}"
                        ${c?"":"disabled"}
                        style="min-width:86px;padding:7px 10px;font-size:12px;"
                      >
                        ${l?"已满级":`<span class="stud-coin-icon" style="width:13px;height:13px;"></span>${d}`}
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
    `,this.bindEvents()}bindEvents(){this.root.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;e!==this.selectedMode&&(this.callbacks.onUiClick(),this.selectedMode=e,this.render())})}),this.root.querySelectorAll("[data-diff]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.diff;e!==this.selectedDifficulty&&(this.callbacks.onUiClick(),this.selectedDifficulty=e,this.render())})}),this.root.querySelectorAll("[data-ninja]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.ninja;e!==this.selectedNinja&&(this.callbacks.onUiClick(),this.selectedNinja=e,this.render())})}),this.root.querySelectorAll("[data-upgrade-talent]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.upgradeTalent;this.callbacks.onUiClick(),this.callbacks.onUpgradeTalent(e)})}),this.root.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRefundTalents()}),this.root.querySelector('[data-action="manual"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenManual()}),this.root.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenSettings()}),this.root.querySelector('[data-action="dev-studio"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onEnterDevStudio()}),this.root.querySelector(".menu-brand")?.addEventListener("click",()=>{const t=Date.now();t-this.lastBrandTapMs>1800&&(this.brandTapCount=0),this.lastBrandTapMs=t,this.brandTapCount+=1,this.brandTapCount>=5&&(this.brandTapCount=0,this.callbacks.onToggleDevMode())}),this.root.querySelector('[data-action="start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onStartRun(this.selectedMode,this.selectedDifficulty,this.selectedNinja)}),this.root.querySelectorAll("[data-custom-diff]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.customDiff,i=Number(t.value),n=this.root.querySelector(`[data-custom-val="${e}"]`);n&&(n.textContent=`${i.toFixed(2).replace(/\.?0+$/,"")}x`);const s={...this.saveData.customDifficulty??si,[e]:i};this.saveData={...this.saveData,customDifficulty:s};const r=Ni("custom",s),o=this.root.querySelector("[data-custom-studs]");o&&(o.textContent=`Studs 收益 ×${r.studsMult}`);const l=this.root.querySelector('[data-diff="custom"] span:last-child');l&&(l.textContent=`敌血×${r.enemyHpMult} · Studs×${r.studsMult}`)}),t.addEventListener("change",()=>{const e=t.dataset.customDiff;this.callbacks.onUpdateCustomDifficulty({[e]:Number(t.value)})})}),this.root.querySelector("[data-custom-reset]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCustomDifficulty()}),this.root.querySelector('[data-action="toggle-flow"]')?.addEventListener("click",()=>{this.callbacks.onUiClick();const t=!this.saveData.settings.flowDirectorEnabled;this.callbacks.onToggleFlowDirector(t)})}renderCustomDifficultyHtml(){const t=this.saveData.customDifficulty??si,e=Ni("custom",t),i=[{key:"enemyHpMult",label:"怪物血量",min:.5,max:3,step:.1,val:t.enemyHpMult},{key:"enemyDamageMult",label:"怪物伤害",min:.5,max:3,step:.1,val:t.enemyDamageMult},{key:"enemySpeedMult",label:"怪物移速",min:.7,max:1.8,step:.05,val:t.enemySpeedMult},{key:"spawnRateMult",label:"刷怪速率",min:.5,max:2.5,step:.1,val:t.spawnRateMult}];return`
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
    `}}function fl(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class tg{constructor(t,e,i){_(this,"modalBackdrop");_(this,"settingsBackdrop");_(this,"callbacks");_(this,"settings");_(this,"lastRenderSig","");_(this,"currentPhase","menu");this.settings={...e},this.callbacks=i,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop hidden",t.appendChild(this.modalBackdrop),this.settingsBackdrop=document.createElement("div"),this.settingsBackdrop.className="modal-backdrop hidden",this.settingsBackdrop.style.zIndex="50",t.appendChild(this.settingsBackdrop)}setSettings(t){this.settings={...t}}openSettings(){this.renderSettingsModal(),this.settingsBackdrop.classList.remove("hidden")}closeSettings(){this.settingsBackdrop.classList.add("hidden")}isSettingsOpen(){return!this.settingsBackdrop.classList.contains("hidden")}sync(t){if(this.currentPhase=t.phase,!["levelup","support_pick","paused","victory","gameover"].includes(t.phase)){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig="";return}if(this.modalBackdrop.classList.remove("hidden"),t.phase==="levelup"){const i=this.buildLevelupSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderLevelUp(t));return}if(t.phase==="support_pick"){const i=this.buildSupportSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSupportPick(t));return}if(t.phase==="paused"){const i=this.buildPausedSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderPaused(t));return}if(t.phase==="victory"||t.phase==="gameover"){const i=`${t.phase}:${Math.floor(t.elapsedSec)}:${t.kills}`;i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSummary(t))}}hidePhaseModal(){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig=""}dispose(){this.modalBackdrop.remove(),this.settingsBackdrop.remove()}buildLevelupSignature(t){const i=(t.upgradeCards??[]).map(n=>`${n.kind}:${n.skillId??n.modId??n.title}:${n.nextLevel??0}`).join("|");return`levelup:${t.player.level}:${t.player.rerollsLeft}:${i}`}renderLevelUp(t){const e=t.upgradeCards??[],i=t.player.rerollsLeft;this.modalBackdrop.innerHTML=`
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
    `,this.modalBackdrop.querySelector("[data-reroll]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRerollUpgrades()}),this.modalBackdrop.querySelectorAll("[data-pick-upgrade]").forEach(n=>{n.addEventListener("click",()=>{const s=Number(n.dataset.pickUpgrade);this.callbacks.onUiClick(),this.callbacks.onPickUpgrade(s)})})}renderUpgradeCardHtml(t,e){const i=(t.unlocksSynergies??[]).map(r=>`<div class="synergy-unlock-pill">⚡ 接入后点亮【${kn[r].name}】连携</div>`).join(""),n=t.isGoldenNext?'<div class="golden-next-pill">★ 黄金终阶觉醒！质变全屏/多段强化</div>':"",s=t.nextLevel!==void 0?`<span style="font-size:11px;color:#fde047;margin-left:6px;">Lv.${t.currentLevel??0} → Lv.${t.nextLevel}</span>`:"";return`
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
    `,this.modalBackdrop.querySelectorAll("[data-pick-support]").forEach(i=>{i.addEventListener("click",()=>{const n=Number(i.dataset.pickSupport);this.callbacks.onUiClick(),this.callbacks.onPickSupport(n)})})}buildPausedSignature(t){const e=t.synergies.map(n=>`${n.id}:${n.active?1:0}:${n.triggerCount}:${Math.round(n.totalDamage)}`).join(","),i=t.skills.map(n=>`${n.id}:${n.level}`).join(",");return`paused:${t.player.level}:${t.kills}:${i}:${e}`}renderPaused(t){const e=ue[t.ninjaId],{player:i}=t,n=t.skills.map(c=>{const h=ae[c.id];return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${c.isGolden?"#fde047":h.color};font-size:12px;">
            <span style="font-weight:800;">${c.isGolden?`★ ${h.lv5Name}`:h.name}</span>
            <span style="color:${c.isGolden?"#fde047":"#cbd5e1"};font-weight:800;">Lv.${c.level}/5</span>
          </div>
        `}).join(""),s=t.support?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${Mi[t.support.id].color};font-size:12px;">
          <b>第 5 格援护：</b>${Mi[t.support.id].name}
        </div>`:'<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>',r=Object.entries(i.mods).filter(([,c])=>c>0),o=r.length>0?r.map(([c,h])=>{const u=Ho[c];return`<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${u.color};font-size:11px;font-weight:700;">${u.name} ×${h}</span>`}).join(""):'<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>',l=tn.map(c=>{const h=t.synergies.find(v=>v.id===c.id),u=h?.active??!1,f=h?.triggerCount??0,g=Math.round(h?.totalDamage??0);return`
        <div class="synergy-stat-item ${u?"is-active":""}" style="--syn-color:${c.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
            <span style="color:${u?c.color:"#94a3b8"};">⚡ ${c.name}</span>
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
            ${e.name} · LV.${i.level} · 存活 ${fl(t.elapsedSec)}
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
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${o}</div>
              </div>

              <div class="build-block">
                <div class="build-block-title">6 条元素连携触发次数与累计联动伤害</div>
                <div class="synergy-stat-grid">${l}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;const d=(c,h)=>{this.modalBackdrop.querySelector(`[data-pause-action="${c}"]`)?.addEventListener("click",()=>{this.callbacks.onUiClick(),h()})};d("resume",()=>this.callbacks.onResume()),d("map",()=>this.callbacks.onOpenMap()),d("manual",()=>this.callbacks.onOpenManual()),d("settings",()=>this.openSettings()),d("restart",()=>this.callbacks.onRestart()),d("menu",()=>this.callbacks.onReturnToMenu())}renderSummary(t){const e=t.phase==="victory",i=t.summary,n=ue[i?.ninjaId??t.ninjaId],s=i?.synergies??t.synergies,r=i?.skills??t.skills,o=i?.elapsedSec??t.elapsedSec,l=i?.kills??t.kills,d=i?.maxCombo??t.combo,c=i?.studsEarned??t.studsThisRun,h=s.filter(u=>u.active||u.triggerCount>0).map(u=>{const f=kn[u.id];return`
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
              <div style="font-size:20px;font-weight:900;color:#fde047;">${fl(o)}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">总击破数</div>
              <div style="font-size:20px;font-weight:900;">${l.toLocaleString()}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">最高连击</div>
              <div style="font-size:20px;font-weight:900;color:#fb923c;">${d}</div>
            </div>
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">收获 Studs</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">+${c.toLocaleString()}</div>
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
              ${r.map(u=>{const f=ae[u.id];return`<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${u.isGolden?"#fde047":f.color};font-size:12px;font-weight:800;">${f.name} Lv.${u.level}${u.isGolden?" ★黄金":""}</span>`}).join("")}
              ${i?.support?`<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${Mi[i.support].name}</span>`:""}
            </div>
          </div>

          <div class="build-block" style="margin-bottom:16px;">
            <div class="build-block-title">本局元素连携战绩统计</div>
            ${h?`<div class="synergy-stat-grid">${h}</div>`:'<div style="font-size:12px;color:var(--text-dim);">本局未触发元素连携，下次可尝试同时学习双元素忍术！</div>'}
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
                <div style="font-size:11px;color:var(--text-dim);">东方五声音阶古风战曲</div>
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
    `,this.settingsBackdrop.querySelector("[data-set-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.closeSettings()});const n=()=>{this.callbacks.onUpdateSettings({...this.settings})};this.settingsBackdrop.querySelectorAll("[data-set]").forEach(s=>{s.addEventListener("input",()=>{const r=s.dataset.set,o=Number(s.value);this.settings[r]=o;const l=this.settingsBackdrop.querySelector(`[data-val="${r}"]`);l&&(r==="cameraDistance"?l.textContent=`${Math.round(o*100)}% (${Math.round(o*27)}m)`:l.textContent=`${Math.round(o*100)}%`),n()})}),this.settingsBackdrop.querySelectorAll("[data-quality]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.quality=s.dataset.quality,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-touch]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.showTouchControls=s.dataset.touch,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const r=s.dataset.toggle;this.settings[r]=!this.settings[r],n(),this.renderSettingsModal()})})}getCurrentPhase(){return this.currentPhase}}class eg{constructor(t,e){_(this,"backdrop");_(this,"canvas");_(this,"ctx");_(this,"legendEl");_(this,"callbacks");_(this,"visible",!1);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector(".tactical-canvas");if(!i)throw new Error("战术地图 Canvas 初始化失败");const n=i.getContext("2d");if(!n)throw new Error("战术地图 2D 上下文获取失败");const s=this.backdrop.querySelector("[data-map-legend]");if(!s)throw new Error("战术地图图例容器缺失");this.canvas=i,this.ctx=n,this.legendEl=s,this.backdrop.querySelector("[data-map-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClose()})}setVisible(t){this.visible=t,this.backdrop.classList.toggle("hidden",!t)}render(t){this.visible&&(this.drawCanvas(t),this.renderLegend(t))}dispose(){this.backdrop.remove()}worldToCanvas(t,e,i){const s=i-36;return{x:18+(t+Ln)/Oi*s,y:18+(e+Ln)/Oi*s}}drawCanvas(t){const e=this.ctx,i=this.canvas.width,n=this.canvas.height,s=18,r=i-s*2;e.clearRect(0,0,i,n),e.fillStyle="#0f172a",e.fillRect(0,0,i,n);const o=[...Si].sort((c,h)=>c.id==="dojo_plaza"?1:h.id==="dojo_plaza"?-1:0);for(const c of o){const h=this.worldToCanvas(c.minX,c.minZ,i),u=this.worldToCanvas(c.maxX,c.maxZ,i),f=u.x-h.x,g=u.y-h.y;e.fillStyle=c.groundColor,e.fillRect(h.x,h.y,f,g),e.strokeStyle=`${c.themeColor}88`,e.lineWidth=c.id==="dojo_plaza"?2.5:1.5,e.strokeRect(h.x,h.y,f,g),e.fillStyle=c.themeColor,e.font='bold 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(c.name,h.x+f/2,h.y+(c.id==="dojo_plaza"?20:18))}e.strokeStyle="rgba(255, 255, 255, 0.05)",e.lineWidth=1;for(let c=-60;c<=60;c+=20){const h=this.worldToCanvas(c,c,i);e.beginPath(),e.moveTo(h.x,s),e.lineTo(h.x,s+r),e.stroke(),e.beginPath(),e.moveTo(s,h.y),e.lineTo(s+r,h.y),e.stroke()}const l=this.worldToCanvas(0,0,i);e.fillStyle="rgba(220, 38, 38, 0.38)",e.strokeStyle="#fbbf24",e.lineWidth=2,e.fillRect(l.x-24,l.y-20,48,40),e.strokeRect(l.x-24,l.y-20,48,40),e.fillStyle="#fef08a",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("修道院",l.x,l.y+4);for(const c of t.facilities){const u=En.find(m=>m.id===c.id)?.color??"#fbbf24",f=c.type==="escort_cart"&&c.cartX!==void 0?c.cartX:c.x,g=c.type==="escort_cart"&&c.cartZ!==void 0?c.cartZ:c.z,v=this.worldToCanvas(f,g,i);e.beginPath(),e.arc(v.x,v.y,13,0,Math.PI*2),c.state==="completed"?(e.fillStyle="rgba(16, 185, 129, 0.25)",e.strokeStyle="#34d399"):c.state==="active"?(e.fillStyle=`${u}44`,e.strokeStyle="#fde047"):(e.fillStyle=`${u}28`,e.strokeStyle=u),e.lineWidth=2,e.fill(),e.stroke(),e.fillStyle=c.state==="completed"?"#6ee7b7":"#ffffff",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText(c.state==="completed"?"✓":c.state==="active"?"⚡":"E",v.x,v.y+4),e.fillStyle="#e2e8f0",e.font="10px sans-serif",e.fillText(c.name,v.x,v.y+24)}if(t.boss){const c=this.worldToCanvas(0,-14,i);e.save(),e.beginPath(),e.arc(c.x,c.y,12,0,Math.PI*2),e.fillStyle="rgba(239, 68, 68, 0.85)",e.fill(),e.strokeStyle="#fecaca",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffffff",e.font="bold 10px sans-serif",e.textAlign="center",e.fillText("BOSS",c.x,c.y-16),e.restore()}const d=this.worldToCanvas(t.player.x,t.player.z,i);e.save(),e.translate(d.x,d.y),e.rotate(-t.player.facing),e.beginPath(),e.moveTo(0,12),e.lineTo(8,-8),e.lineTo(0,-4),e.lineTo(-8,-8),e.closePath(),e.fillStyle="#fde047",e.fill(),e.strokeStyle="#0f172a",e.lineWidth=2,e.stroke(),e.restore(),e.fillStyle="rgba(226, 232, 240, 0.7)",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("北 · 樱花灯笼巷",i/2,13),e.fillText("南 · 面馆街 / 旧港湾",i/2,n-5)}renderLegend(t){const e=t.boss?`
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
            03:00 ${ge.boss_samukai.name}<br/>
            06:00 ${ge.boss_pythor.name}<br/>
            10:00 ${ge.boss_garmadon.name}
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
          ${t.facilities.map(i=>{const n=En.find(r=>r.id===i.id),s=i.state==="completed"?'<span style="color:#34d399;font-weight:800;">已完成</span>':i.state==="active"?`<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(i.progress/Math.max(1,i.target)*100)}%</span>`:'<span style="color:#cbd5e1;">待探索 (按 E)</span>';return`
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
    `}}class ig{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"mainMenu");_(this,"hud");_(this,"modals");_(this,"tacticalMap");_(this,"manual");_(this,"cinematicOverlay");_(this,"devStudioView");_(this,"showDamageNumbers",!0);this.callbacks=i,this.showDamageNumbers=e.settings.showDamageNumbers,this.root=document.createElement("div"),this.root.className="ui-root",t.appendChild(this.root);const n=()=>{this.callbacks.onPlayUiSfx?.()};this.mainMenu=new Qm(this.root,e,{onStartRun:(s,r,o)=>this.callbacks.onStartRun(s,r,o),onToggleFlowDirector:s=>this.callbacks.onToggleFlowDirector(s),onUpdateCustomDifficulty:s=>this.callbacks.onUpdateCustomDifficulty(s),onResetCustomDifficulty:()=>this.callbacks.onResetCustomDifficulty(),onUpgradeTalent:s=>this.callbacks.onUpgradeTalent(s),onRefundTalents:()=>this.callbacks.onRefundTalents(),onOpenManual:()=>this.openManual(0),onOpenSettings:()=>this.openSettings(),onEnterDevStudio:()=>this.callbacks.onEnterDevStudio(),onToggleDevMode:()=>this.callbacks.onToggleDevMode(),onUiClick:n}),this.hud=new Km(this.root,{onToggleMap:()=>this.callbacks.onToggleMap(),onTogglePause:()=>this.callbacks.onTogglePause(),onZoomStep:s=>this.callbacks.onZoomStep(s),onZoomReset:()=>this.callbacks.onZoomReset(),onUiClick:n}),this.modals=new tg(this.root,e.settings,{onResume:()=>this.callbacks.onResume(),onRestart:()=>this.callbacks.onRestart(),onReturnToMenu:()=>this.callbacks.onReturnToMenu(),onPickUpgrade:s=>this.callbacks.onPickUpgrade(s),onRerollUpgrades:()=>this.callbacks.onRerollUpgrades(),onPickSupport:s=>this.callbacks.onPickSupport(s),onOpenMap:()=>this.callbacks.onToggleMap(),onOpenManual:()=>this.openManual(0),onUpdateSettings:s=>{this.showDamageNumbers=s.showDamageNumbers,this.callbacks.onUpdateSettings(s)},onUiClick:n}),this.tacticalMap=new eg(this.root,{onClose:()=>this.callbacks.onToggleMap(),onUiClick:n}),this.manual=new Jm(this.root,{onUiClick:n}),this.cinematicOverlay=new jm(this.root),this.devStudioView=new Ym(this.root,{onExitStudio:()=>this.callbacks.onExitDevStudio(),onSelectSlot:s=>this.callbacks.onStudioSelectSlot(s),onSelectZone:s=>this.callbacks.onStudioSelectZone(s),onSelectPose:s=>this.callbacks.onStudioSelectPose(s),onToggleFrozen:()=>this.callbacks.onStudioToggleFrozen(),onApplyKeyframe:s=>this.callbacks.onStudioApplyKeyframe(s),onResetCamera:()=>this.callbacks.onStudioResetCamera(),onCaptureCurrent:()=>this.callbacks.onStudioCaptureCurrent(),onCapturePair:()=>this.callbacks.onStudioCapturePair(),onPreview3D:()=>this.callbacks.onStudioPreview3D(),onPreviewBest:()=>this.callbacks.onStudioPreviewBest(),onBindLocalVideo:(s,r)=>this.callbacks.onStudioBindLocalVideo(s,r),onClearLocalVideo:s=>this.callbacks.onStudioClearLocalVideo(s),onDevSpawnBoss:s=>this.callbacks.onDevSpawnBoss(s),onDevTriggerVictory:()=>this.callbacks.onDevTriggerVictory(),onDevToggleGodMode:()=>this.callbacks.onDevToggleGodMode(),onDevLevelUp:()=>this.callbacks.onDevLevelUp(),onDevDamageBoss:()=>this.callbacks.onDevDamageBoss(),onDevCaptureBattle1080p:()=>this.callbacks.onDevCaptureBattle1080p(),onUiClick:n}),this.showScreen("menu")}getCinematicOverlay(){return this.cinematicOverlay}setDevModeEnabled(t){this.mainMenu.setDevModeEnabled(t),this.devStudioView.setDevModeEnabled(t)}setDevGodMode(t){this.devStudioView.setGodMode(t)}updateDevStudioState(t){this.devStudioView.updateStudioState(t)}showScreen(t){const e=t==="menu",i=e||t==="cinematic"||t==="dev_studio";this.mainMenu.setVisible(e),this.hud.setVisible(!i),this.tacticalMap.setVisible(t==="map"),this.devStudioView.setPhase(t),(e||t==="playing"||t==="map"||t==="cinematic"||t==="dev_studio")&&this.modals.hidePhaseModal(),i&&this.hud.clearDamageNumbers()}setSaveData(t){this.showDamageNumbers=t.settings.showDamageNumbers,this.mainMenu.setSaveData(t),this.modals.setSettings(t.settings)}updateHud(t){this.showScreen(t.phase),t.phase!=="menu"&&(this.hud.update(t),this.modals.sync(t),t.phase==="map"&&this.tacticalMap.render(t))}spawnDamageNumber(t,e,i,n){this.showDamageNumbers&&this.hud.spawnDamageNumber(t,e,i,n)}triggerHitFeedback(t){this.hud.triggerHitFeedback(t)}triggerPerfectDodgeFeedback(){this.hud.triggerPerfectDodgeFeedback()}updateWorldPlayerHp(t,e,i,n){this.hud.updateWorldPlayerHp(t,e,i,n)}renderDamageNumbers(t,e,i,n){if(!this.showDamageNumbers){this.hud.clearDamageNumbers();return}this.hud.updateDamageNumbers(t,e,i,n)}clearDamageNumbers(){this.hud.clearDamageNumbers()}openManual(t=0){this.manual.open(t)}openSettings(){this.modals.openSettings()}hasOverlayOpen(){return this.manual.isOpen()||this.modals.isSettingsOpen()}closeTopOverlay(){return this.manual.isOpen()?(this.manual.close(),!0):this.modals.isSettingsOpen()?(this.modals.closeSettings(),!0):!1}dispose(){this.cinematicOverlay.dispose(),this.devStudioView.dispose(),this.mainMenu.dispose(),this.hud.dispose(),this.modals.dispose(),this.tacticalMap.dispose(),this.manual.dispose(),this.root.remove()}}const ng=27,sg=220,ag={skeleton:"#e2e8f0",serpentine:"#38bdf8",stone_charger:"#dc2626",bone_archer:"#cbd5e1",shadow_elite:"#7c3aed",treasure_goblin:"#facc15",blood_totem:"#ef4444",boss_samukai:"#f87171",boss_pythor:"#a855f7",boss_garmadon:"#3f3f46"};class og{constructor(t){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"world");_(this,"facilityManager");_(this,"fxSystem");_(this,"combatSystem",new Im);_(this,"supportSystem",new Um);_(this,"enemyManager",new Fm);_(this,"flowDirector",new Bm);_(this,"waveSpawner",new Om);_(this,"soundEngine",new ym);_(this,"inputManager");_(this,"storageManager",new Wm);_(this,"uiManager");_(this,"cinematicDirector",new bm);_(this,"devStudio");_(this,"devModeEnabled",!1);_(this,"devCheatUsedThisRun",!1);_(this,"devGodMode",!1);_(this,"cinematicReturnPhase","playing");_(this,"cinematicFocusBossId",null);_(this,"cinematicAfterBanner",null);_(this,"studioPrevZoneId","dojo_plaza");_(this,"saveData");_(this,"phase","menu");_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"ninjaId","kai");_(this,"player");_(this,"playerRig",null);_(this,"enemyRigs",new Map);_(this,"supportMesh",null);_(this,"supportMeshId",null);_(this,"projRoot",new Tt);_(this,"projGeoStar",new wi(.28,0));_(this,"projGeoOrb",new Go(.22,8,8));_(this,"projMatCache",new Map);_(this,"activeProjMeshes",new Map);_(this,"freeProjStarPool",[]);_(this,"freeProjOrbPool",[]);_(this,"pickups",[]);_(this,"nextPickupId",1);_(this,"elapsedSec",0);_(this,"kills",0);_(this,"combo",0);_(this,"comboTimer",0);_(this,"maxCombo",0);_(this,"studsThisRun",0);_(this,"recentKillsInZone",0);_(this,"recentKillsDecayTimer",0);_(this,"goblinsKilled",0);_(this,"currentPacing",null);_(this,"forgeGuardIds",new Set);_(this,"bannerText","");_(this,"bannerColor","#facc15");_(this,"bannerTimer",0);_(this,"currentUpgradeCards",[]);_(this,"currentSupportCards",[]);_(this,"currentSummary");_(this,"pendingLevelUps",0);_(this,"shakeTimer",0);_(this,"shakeIntensity",0);_(this,"menuOrbitAngle",0);_(this,"camTargetX",0);_(this,"camTargetZ",0);_(this,"currentCamZoom",Na);_(this,"playerHitFlashTimer",0);_(this,"perfectDodgeBoostTimer",0);_(this,"nextDamageFloatId",9e5);_(this,"rafId",null);_(this,"lastTimeMs",0);_(this,"disposed",!1);_(this,"combatCallbacks");_(this,"handleGlobalKeyDown",t=>{if(!this.disposed){if(t.key==="F9"){t.preventDefault(),this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click"),this.phase==="playing"&&this.showBanner(this.devModeEnabled?"🛠️ 开发者模式已解锁（调试局不入真实存档）":"开发者模式已关闭","#38bdf8");return}this.phase==="cinematic"&&(t.key===" "||t.key==="Escape"||t.key==="Enter")&&(t.preventDefault(),t.stopPropagation(),this.cinematicDirector.skip())}});_(this,"loop",t=>{if(this.disposed)return;const e=(t-this.lastTimeMs)/1e3;this.lastTimeMs=t;const i=Math.min(Math.max(e,0),.05);this.tick(i),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)});_(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e)});this.container=t,this.saveData=this.storageManager.load(),this.renderer=new lm({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(Math.max(1,t.clientWidth),Math.max(1,t.clientHeight)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ml,this.renderer.toneMapping=vl,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",t.appendChild(this.renderer.domElement),this.scene=new cm;const e=Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);this.camera=new Ve(44,e,.5,280),this.projRoot.name="ProjectilePoolRoot",this.scene.add(this.projRoot),this.world=new Xm(this.scene),this.facilityManager=new $m(this.scene),this.fxSystem=new Hm(this.scene),this.player=this.combatSystem.reset("kai",1,0,0,1,0),this.inputManager=new Gm(t),this.currentCamZoom=this.saveData.settings.cameraDistance,this.applySettings(this.saveData.settings),this.uiManager=new ig(t,this.saveData,{onStartRun:(n,s,r)=>this.startRun(n,s,r),onResume:()=>this.resumeGame(),onRestart:()=>this.startRun(this.mode,this.difficulty,this.ninjaId),onReturnToMenu:()=>this.returnToMenu(),onPickUpgrade:n=>this.pickUpgradeCard(n),onRerollUpgrades:()=>this.rerollUpgradeCards(),onPickSupport:n=>this.pickSupportCard(n),onToggleMap:()=>this.toggleMap(),onTogglePause:()=>this.togglePause(),onUpdateSettings:n=>this.updateAndSaveSettings(n),onToggleFlowDirector:n=>{this.updateAndSaveSettings({...this.saveData.settings,flowDirectorEnabled:n})},onUpdateCustomDifficulty:n=>this.handleUpdateCustomDifficulty(n),onResetCustomDifficulty:()=>this.handleResetCustomDifficulty(),onZoomStep:n=>this.adjustCameraZoom(n),onZoomReset:()=>this.resetCameraZoom(),onUpgradeTalent:n=>this.handleUpgradeTalent(n),onRefundTalents:()=>this.handleRefundTalents(),onEnterDevStudio:()=>this.enterDevStudio(),onToggleDevMode:()=>{this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click")},onExitDevStudio:()=>this.exitDevStudio(),onStudioSelectSlot:n=>this.devStudio.selectSlot(n),onStudioSelectZone:n=>this.devStudio.selectZone(n),onStudioSelectPose:n=>this.devStudio.setPose(n),onStudioToggleFrozen:()=>this.devStudio.toggleFrozen(),onStudioApplyKeyframe:n=>this.devStudio.applyKeyframe(n),onStudioResetCamera:()=>this.devStudio.resetCamera(),onStudioCaptureCurrent:()=>this.devStudio.captureCurrentFrame(),onStudioCapturePair:()=>this.devStudio.captureStartAndEndPair(),onStudioPreview3D:()=>this.previewStudioCinematic(!0),onStudioPreviewBest:()=>this.previewStudioCinematic(!1),onStudioBindLocalVideo:(n,s)=>this.bindStudioLocalVideo(n,s),onStudioClearLocalVideo:n=>{this.cinematicDirector.clearLocalVideoOverride(n),this.devStudio.refreshVideoStatus()},onDevSpawnBoss:n=>this.devSpawnBoss(n),onDevTriggerVictory:()=>this.devTriggerVictory(),onDevToggleGodMode:()=>this.devToggleGodMode(),onDevLevelUp:()=>this.devLevelUp(),onDevDamageBoss:()=>this.devDamageBoss(),onDevCaptureBattle1080p:()=>this.devCaptureBattleScreenshot(),onPlayUiSfx:()=>this.soundEngine.playSfx("ui_click")}),this.devStudio=new Rm(this.scene,this.camera,this.renderer,this.container,this.fxSystem,this.cinematicDirector,n=>this.uiManager.updateDevStudioState(n));const i=typeof window<"u"&&(new URLSearchParams(window.location.search).get("dev")==="1"||new URLSearchParams(window.location.search).get("dev")==="true"||window.location.hash==="#dev"||window.location.hash==="#dev=1");this.setDevModeEnabled(i),window.addEventListener("keydown",this.handleGlobalKeyDown,!0),this.combatCallbacks={onDamageNumber:n=>this.handleDamageNumber(n),onHitEnemy:()=>{},onKillEnemy:n=>this.handleKillEnemy(n),onSynergyTriggered:(n,s,r,o)=>this.handleSynergyTriggered(n),onSpawnFx:(n,s)=>this.dispatchSpawnFx(n,s),onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onBanner:(n,s)=>this.showBanner(n,s??"#facc15")},window.addEventListener("resize",this.handleResize),this.handleResize(),this.uiManager.showScreen("menu"),this.lastTimeMs=performance.now(),this.loop(this.lastTimeMs)}startRun(t,e,i){this.clearRunEntities(),this.mode=t,this.difficulty=e,this.ninjaId=i;const n=this.saveData.talents,s=(n.hp??0)*ii.hp.bonusPerLevel,r=1+(n.attack??0)*ii.attack.bonusPerLevel/100,o=(n.magnet??0)*ii.magnet.bonusPerLevel,l=1+(n.speed??0)*ii.speed.bonusPerLevel/100,d=n.revive??0;this.player=this.combatSystem.reset(i,r,s,o,l,d),this.supportSystem.reset(),this.enemyManager.reset(i),this.flowDirector.reset(this.saveData.settings.flowDirectorEnabled),this.waveSpawner.reset(t,e,this.saveData.customDifficulty),this.facilityManager.reset(),this.playerRig=ec(i),this.playerRig.group.position.set(this.player.x,0,this.player.z),this.scene.add(this.playerRig.group),this.camTargetX=this.player.x,this.camTargetZ=this.player.z,this.elapsedSec=0,this.kills=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.studsThisRun=0,this.recentKillsInZone=0,this.recentKillsDecayTimer=0,this.goblinsKilled=0,this.currentPacing=null,this.pendingLevelUps=0,this.currentUpgradeCards=[],this.currentSupportCards=[],this.currentSummary=void 0,this.shakeTimer=0,this.shakeIntensity=0,this.playerHitFlashTimer=0,this.perfectDodgeBoostTimer=0,this.devCheatUsedThisRun=!1,this.devGodMode=!1,this.uiManager.setDevGodMode(!1);const c=t==="boss_10m"?"10分钟 Boss 决战":"无尽波次挑战",h=ue[i],u={text:`${h.name} 出击！目标：${c}`,color:h.accentColor};if(this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(0),this.world.update(0,this.player.x,this.player.z);const f=`intro_${i}`,g=Ee[f];this.cinematicAfterBanner=u,this.playCinematic({kind:"intro",slotId:f,ninjaId:i,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:g.title,subtitle:g.subtitle,accentColor:g.accentColor,badge:g.badge},"playing");return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.showBanner(u.text,u.color),this.syncHudSnapshot()}returnToMenu(){this.cinematicDirector.skip(),this.devStudio.exit(),this.clearRunEntities(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}resumeGame(){(this.phase==="paused"||this.phase==="map")&&(this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}togglePause(){if(!this.uiManager.closeTopOverlay()&&!(this.phase==="menu"||this.phase==="victory"||this.phase==="gameover")){if(this.phase==="map"){this.resumeGame();return}this.phase==="playing"?(this.phase="paused",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="paused"&&this.resumeGame()}}toggleMap(){this.phase==="playing"?(this.phase="map",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="map"&&this.resumeGame()}finishRun(t){if(!(this.phase==="victory"||this.phase==="gameover")){if(t&&this.saveData.settings.cinematicsEnabled){const e=`victory_${this.ninjaId}`,i=Ee[e];this.playCinematic({kind:"victory",slotId:e,ninjaId:this.ninjaId,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"victory_summary");return}this.finalizeFinishRun(t)}}finalizeFinishRun(t){if(this.phase==="victory"||this.phase==="gameover")return;const e=Ni(this.difficulty,this.saveData.customDifficulty).studsMult,i=t?Math.round(150*e):0,n=this.studsThisRun+i;this.studsThisRun=n;const s={mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,victory:t,elapsedSec:this.elapsedSec,level:this.player.level,kills:this.kills,maxCombo:this.maxCombo,studsEarned:this.devCheatUsedThisRun?0:n,peakDps:this.flowDirector.getPeakDps(),secondWindCount:this.player.secondWindCount,goblinsKilled:this.goblinsKilled,defeatedBy:t?void 0:this.enemyManager.getLastDamageSource(),flowDirectorEnabled:this.saveData.settings.flowDirectorEnabled,devModeRun:this.devCheatUsedThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState()?.id??null,mods:{...this.player.mods}};this.currentSummary=s,this.devCheatUsedThisRun||(this.saveData=this.storageManager.recordRun(this.saveData,s),this.uiManager.setSaveData(this.saveData)),this.phase=t?"victory":"gameover",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx(t?"victory":"gameover"),this.syncHudSnapshot()}openLevelUpModal(){this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.phase="levelup",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx("levelup"),this.syncHudSnapshot()}pickUpgradeCard(t){if(this.phase!=="levelup")return;const e=this.currentUpgradeCards[t];if(e){if(this.combatSystem.applyUpgradeCard(this.player,e,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.soundEngine.playSfx("upgrade_pick"),this.currentUpgradeCards=[],this.pendingLevelUps>0){this.pendingLevelUps-=1,this.openLevelUpModal();return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot()}}rerollUpgradeCards(){this.phase!=="levelup"||this.player.rerollsLeft<=0||(this.player.rerollsLeft-=1,this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.soundEngine.playSfx("ui_click"),this.syncHudSnapshot())}openSupportPickModal(){this.currentSupportCards=this.supportSystem.rollSupportCards(),this.phase="support_pick",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()}pickSupportCard(t){if(this.phase!=="support_pick")return;const e=this.currentSupportCards[t];e&&(this.supportSystem.applySupportCard(e,this.player,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.currentSupportCards=[],this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}applySettings(t){this.soundEngine.applySettings(t),this.cinematicDirector.setSfxVolume(t.sfxVolume),this.world.setQuality(t.quality),this.inputManager.setTouchMode(t.showTouchControls),this.flowDirector.setEnabled(t.flowDirectorEnabled)}updateAndSaveSettings(t){this.saveData=this.storageManager.updateSettings(this.saveData,t),this.applySettings(this.saveData.settings),this.uiManager.setSaveData(this.saveData),this.phase!=="menu"&&this.syncHudSnapshot()}handleUpdateCustomDifficulty(t){this.saveData=this.storageManager.updateCustomDifficulty(this.saveData,t),this.uiManager.setSaveData(this.saveData)}handleResetCustomDifficulty(){this.saveData=this.storageManager.resetCustomDifficulty(this.saveData),this.uiManager.setSaveData(this.saveData)}adjustCameraZoom(t){const e=Math.max(Ao,Math.min(Ro,this.saveData.settings.cameraDistance+t));Math.abs(e-this.saveData.settings.cameraDistance)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Number(e.toFixed(2))})}resetCameraZoom(){Math.abs(this.saveData.settings.cameraDistance-Na)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Na})}handleUpgradeTalent(t){this.saveData=this.storageManager.upgradeTalent(this.saveData,t),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("upgrade_pick")}handleRefundTalents(){this.saveData=this.storageManager.refundAllTalents(this.saveData),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("ui_click")}setDevModeEnabled(t){this.devModeEnabled=t,this.uiManager.setDevModeEnabled(t),!t&&this.phase==="dev_studio"&&this.exitDevStudio()}enterDevStudio(){this.devModeEnabled&&(this.clearRunEntities(),this.phase="dev_studio",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.devStudio.enter("intro_kai"),this.uiManager.showScreen("dev_studio"))}exitDevStudio(){this.cinematicDirector.skip(),this.devStudio.exit(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}previewStudioCinematic(t){if(this.phase!=="dev_studio")return;const e=this.devStudio.buildPreviewRequest();this.playCinematic(e,"dev_studio",t)}bindStudioLocalVideo(t,e){const i=URL.createObjectURL(e);this.cinematicDirector.setLocalVideoOverride(t,i,e.name),this.devStudio.refreshVideoStatus()}triggerBossIntroCinematic(t){const e=t.kind,i=Ee[e];i&&(this.cinematicFocusBossId=t.id,this.playCinematic({kind:"boss_intro",slotId:e,bossKind:e,focusX:t.x,focusZ:t.z,focusFacing:Math.atan2(this.player.x-t.x,this.player.z-t.z),title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"playing"))}playCinematic(t,e,i=!1){this.cinematicReturnPhase=e,this.phase="cinematic",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.showScreen("cinematic"),this.cinematicDirector.start(t,this.uiManager.getCinematicOverlay(),{onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onComplete:()=>{if(this.cinematicFocusBossId=null,this.cinematicReturnPhase==="dev_studio"){this.phase="dev_studio",this.uiManager.showScreen("dev_studio");return}if(this.cinematicReturnPhase==="victory_summary"){this.finalizeFinishRun(!0);return}this.player.invulnTimer=Math.max(this.player.invulnTimer,1),this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.cinematicAfterBanner&&(this.showBanner(this.cinematicAfterBanner.text,this.cinematicAfterBanner.color),this.cinematicAfterBanner=null),this.syncHudSnapshot()}},i)}devSpawnBoss(t){if(!this.devModeEnabled||this.phase!=="playing")return;this.devCheatUsedThisRun=!0;const e=this.player.facing,i=this.player.x+Math.sin(e)*14,n=this.player.z+Math.cos(e)*14,s=this.world.resolveMovement(i,n,1.8),r=Ni(this.difficulty,this.saveData.customDifficulty),o=this.enemyManager.spawnBoss(t,s.x,s.z,r.enemyHpMult,r.enemyDamageMult,this.combatCallbacks);this.syncPlayerRig(0),this.syncEnemyRigs(0),this.saveData.settings.cinematicsEnabled?this.triggerBossIntroCinematic(o):this.showBanner(`🛠️ 调试召唤：${ge[t].name}`,"#c084fc")}devTriggerVictory(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.finishRun(!0))}devToggleGodMode(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.devGodMode=!this.devGodMode,this.uiManager.setDevGodMode(this.devGodMode),this.showBanner(this.devGodMode?"🛠️ 调试无敌已开启（本局不计入真实存档）":"🛠️ 调试无敌已关闭","#38bdf8"))}devLevelUp(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.player.level+=1,this.player.xp=0,this.player.xpToNext=Math.round(this.player.xpToNext*1.15),this.soundEngine.playSfx("levelup"),this.openLevelUpModal())}devDamageBoss(){if(!this.devModeEnabled||this.phase!=="playing")return;const t=this.enemyManager.enemies.find(i=>i.isBoss&&i.hp>0);if(!t){this.showBanner("🛠️ 当前场上没有存活 Boss，请先召唤 Boss","#fca5a5");return}this.devCheatUsedThisRun=!0;const e=Math.max(1,Math.round(t.maxHp*.35));t.hp=Math.max(1,t.hp-e),t.flashTimer=.16,this.soundEngine.playSfx("hit"),this.showBanner(`🛠️ 已削减 ${t.bossName??"Boss"} 35% 生命值`,"#fde047")}devCaptureBattleScreenshot(){if(!this.devModeEnabled)return;const t=Hs(this.renderer,this.scene,this.camera,this.container,`battle_${this.ninjaId}_${Math.floor(this.elapsedSec)}s.png`);this.phase==="playing"&&this.showBanner(t?"📸 已导出 1920×1080 纯净战局截图":"❌ 战局截图失败","#34d399")}tick(t){const e=this.inputManager.consumeInput();if(this.phase!=="dev_studio"&&this.phase!=="cinematic"&&(e.resetZoomPressed?this.resetCameraZoom():Math.abs(e.zoomDelta)>.001&&this.adjustCameraZoom(e.zoomDelta)),this.phase==="menu"){this.menuOrbitAngle+=t*.14;const c=34;this.camera.position.set(Math.sin(this.menuOrbitAngle)*c,24,Math.cos(this.menuOrbitAngle)*c),this.camera.lookAt(0,1.5,0),this.world.update(t,0,0);return}if(this.phase==="dev_studio"){this.devStudio.update(t);const c=this.devStudio.getActorFocus(),h=this.devStudio.getState().zoneId;h!==this.studioPrevZoneId&&(this.studioPrevZoneId=h),this.world.update(t,c.x,c.z),this.fxSystem.update(t);return}if(this.phase==="cinematic"){const c=this.cinematicDirector.getCurrentRequest(),h=c?.focusX??this.player.x,u=c?.focusZ??this.player.z,f=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getNinjaRig():this.playerRig,g=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getBossRig():this.cinematicFocusBossId!==null?this.enemyRigs.get(this.cinematicFocusBossId)??null:null;this.cinematicDirector.update(t,this.camera,f,g,this.fxSystem),this.world.update(t,h,u),this.fxSystem.update(t);return}if(e.togglePausePressed){this.togglePause();return}if(e.toggleMapPressed&&(this.phase==="playing"||this.phase==="map")){this.toggleMap();return}if(this.phase==="levelup"){e.rerollPressed?this.rerollUpgradeCards():e.pickCardIndex!==null&&this.pickUpgradeCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase==="support_pick"){e.pickCardIndex!==null&&this.pickSupportCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase!=="playing"){this.updateCamera(t);return}if(this.elapsedSec+=t,e.dashPressed&&this.combatSystem.triggerDash(this.player,e.moveX,e.moveZ,this.ninjaId,this.combatCallbacks),e.spinjitzuPressed&&this.combatSystem.triggerSpinjitzu(this.player,this.ninjaId,this.combatCallbacks),e.interactPressed){const c=this.facilityManager.tryInteract(this.player.x,this.player.z);c&&(this.soundEngine.playSfx("facility_start"),this.showBanner(`启动设施事件：${c.name}`,"#38bdf8"))}this.updatePlayerMovement(t,e.moveX,e.moveZ);const i=(c,h,u,f,g)=>{const v=this.enemyManager.damageEnemy(c,h,u,this.player,this.combatCallbacks,f,g);v.finalDamage>0&&this.flowDirector.recordDamage(v.finalDamage)};this.combatSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,i),this.supportSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,(c,h,u)=>i(c,h,u,!1,!1));const n=this.flowDirector.update(t,this.player.hp/Math.max(1,this.player.maxHp)),s=this.waveSpawner.update(t,this.elapsedSec,this.player.x,this.player.z,this.world,this.enemyManager,this.combatCallbacks,n);if(this.currentPacing=s.pacing,s.spawnBreatherHeal){const c=Math.random()*Math.PI*2,h=this.world.clampToArena(this.player.x+Math.cos(c)*4.5,this.player.z+Math.sin(c)*4.5,2);this.spawnPickup("heal",18,h.x,h.z)}if(this.devGodMode&&(this.player.invulnTimer=Math.max(this.player.invulnTimer,.25)),this.enemyManager.update(t,this.player,this.world,this.combatCallbacks,c=>this.handlePlayerDamaged(c),()=>{},()=>this.handlePerfectDodge()),this.player.hp<=0&&this.player.revivesLeft<=0){this.finishRun(!1);return}if(s.victoryTriggered){this.finishRun(!0);return}if(s.spawnedBoss&&this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(t),this.syncEnemyRigs(0),this.triggerBossIntroCinematic(s.spawnedBoss);return}this.recentKillsDecayTimer>0&&(this.recentKillsDecayTimer-=t,this.recentKillsDecayTimer<=0&&(this.recentKillsInZone=0)),this.facilityManager.update(t,this.player.x,this.player.z,this.recentKillsInZone,c=>this.handleFacilitySpawnGuard(c),c=>this.handleFacilityCompleted(c)),this.updatePickups(t),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.syncSupportMesh(t),this.syncProjectiles(t),this.world.update(t,this.player.x,this.player.z),this.fxSystem.update(t),this.perfectDodgeBoostTimer>0&&(this.perfectDodgeBoostTimer=Math.max(0,this.perfectDodgeBoostTimer-t)),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-t),this.bannerTimer<=0&&(this.bannerText="")),this.updateCamera(t);const r=Math.max(1,this.container.clientWidth),o=Math.max(1,this.container.clientHeight);this.uiManager.renderDamageNumbers(t,this.camera,r,o),this.uiManager.updateWorldPlayerHp(this.player,this.camera,r,o);const l=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3;if(this.soundEngine.setLowHpWarning(l&&this.phase==="playing"),this.pendingLevelUps>0&&this.phase==="playing"){this.pendingLevelUps-=1,this.openLevelUpModal();return}const d=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z);this.inputManager.setTouchButtonHints(this.player.spinjitzuCharge>=100&&this.player.spinjitzuActiveTimer<=0,d!==null),this.syncHudSnapshot()}updatePlayerMovement(t,e,i){if(!this.player.isDashing){const o=Math.hypot(e,i),l=this.player.frenzyTimer>0?1.25:1,d=this.perfectDodgeBoostTimer>0?1.2:1,c=ue[this.ninjaId].baseSpeed*this.player.speedMultiplier*l*d;if(o>.01){const h=e/Math.max(1,o),u=i/Math.max(1,o);this.player.vx=h*c,this.player.vz=u*c,this.player.facing=Math.atan2(h,u)}else this.player.vx=0,this.player.vz=0}const n=this.player.x+this.player.vx*t,s=this.player.z+this.player.vz*t,r=this.world.resolveMovement(n,s,.55);this.player.x=r.x,this.player.z=r.z}updateCamera(t){const e=Math.min(1,t*8.5);this.camTargetX+=(this.player.x-this.camTargetX)*e,this.camTargetZ+=(this.player.z-this.camTargetZ)*e;const i=Math.min(1,t*10);this.currentCamZoom+=(this.saveData.settings.cameraDistance-this.currentCamZoom)*i;const n=ng*this.currentCamZoom;let s=0,r=0,o=0;if(this.shakeTimer>0&&this.saveData.settings.screenShake){this.shakeTimer=Math.max(0,this.shakeTimer-t);const l=this.shakeIntensity*(this.shakeTimer/.28);s=(Math.random()-.5)*l,r=(Math.random()-.5)*l*.5,o=(Math.random()-.5)*l}this.camera.position.set(this.camTargetX+s,n*.84+r,this.camTargetZ+n*.58+o),this.camera.lookAt(this.camTargetX,.65,this.camTargetZ)}syncPlayerRig(t){if(!this.playerRig)return;this.playerHitFlashTimer>0&&(this.playerHitFlashTimer=Math.max(0,this.playerHitFlashTimer-t));const e=ue[this.ninjaId],i=Math.hypot(this.player.vx,this.player.vz);this.playerRig.group.position.set(this.player.x,0,this.player.z),this.playerRig.setFlash(this.playerHitFlashTimer>0||this.player.invulnTimer>0&&Math.floor(this.player.invulnTimer*18)%2===0),this.playerRig.update(t,i,this.player.facing,this.player.isDashing,this.player.spinjitzuActiveTimer>0,e.accentColor)}syncEnemyRigs(t){const e=new Set;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;e.add(i.id);let n=this.enemyRigs.get(i.id);n||(n=ic(i.kind),i.isElite&&!i.isBoss&&n.group.scale.setScalar(1.24),this.scene.add(n.group),this.enemyRigs.set(i.id,n)),n.group.position.set(i.x,i.visualY??0,i.z);const s=Math.hypot(i.vx,i.vz),r=s>.15?Math.atan2(i.vx,i.vz):Math.atan2(this.player.x-i.x,this.player.z-i.z);n.update(t,s,r,i.flashTimer,i.chillTimer,i.burnTimer)}for(const[i,n]of this.enemyRigs.entries())e.has(i)||(this.scene.remove(n.group),this.enemyRigs.delete(i))}syncSupportMesh(t){const e=this.supportSystem.getState();if(!e){this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);return}(!this.supportMesh||this.supportMeshId!==e.id)&&(this.supportMesh&&this.scene.remove(this.supportMesh),this.supportMesh=Am(e.id),this.supportMeshId=e.id,this.scene.add(this.supportMesh)),this.supportMesh.visible=e.activeTimer>0,this.supportMesh.visible&&(this.supportMesh.position.set(e.x,Math.sin(this.elapsedSec*4)*.14,e.z),e.id==="spinjitzu_turret"||e.id==="wu_lantern"?this.supportMesh.rotation.y+=t*3.2:this.supportMesh.rotation.y=Math.atan2(this.player.x-e.x,this.player.z-e.z))}syncProjectiles(t){const e=new Set,i=(s,r,o,l,d,c,h)=>{e.add(s);let u=this.activeProjMeshes.get(s);u||(u=(r?this.freeProjOrbPool:this.freeProjStarPool).pop()??new U(r?this.projGeoOrb:this.projGeoStar,this.getProjMat(c)),u.material=this.getProjMat(c),u.visible=!0,this.projRoot.add(u),this.activeProjMeshes.set(s,u)),u.position.set(o,l,d),u.scale.setScalar(h),u.rotation.y+=t*14,u.rotation.x+=t*8};for(const s of this.combatSystem.getProjectiles())i(`p:${s.id}`,s.kind==="energy_bolt",s.x,.95,s.z,s.color,s.isGolden?1.35:1);const n=this.enemyManager.getProjectiles();for(let s=0;s<n.length;s++){const r=n[s];i(`e:${s}`,!0,r.x,.95,r.z,r.color,1.15)}for(const[s,r]of this.activeProjMeshes.entries())e.has(s)||(r.visible=!1,r.geometry===this.projGeoOrb?this.freeProjOrbPool.push(r):this.freeProjStarPool.push(r),this.activeProjMeshes.delete(s))}getProjMat(t){let e=this.projMatCache.get(t);return e||(e=new oe({color:t}),this.projMatCache.set(t,e)),e}handlePlayerDamaged(t){if(this.flowDirector.recordPlayerHit(this.player.hp/Math.max(1,this.player.maxHp)),this.uiManager.triggerHitFeedback(t),t.secondWindTriggered){this.combatSystem.addCharge(this.player,45);for(let e=0;e<3;e++){const i=e/3*Math.PI*2+Math.random()*.4,n=this.world.clampToArena(this.player.x+Math.cos(i)*2.5,this.player.z+Math.sin(i)*2.5,1.5);this.spawnPickup("heal",18,n.x,n.z)}}t.hpLost>0?(this.playerHitFlashTimer=.24,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.hpLost,color:"#ef4444",isCrit:!0,label:"-"})):t.shieldLost>0&&this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.shieldLost,color:"#38bdf8",label:"盾 -"})}handleDamageNumber(t){const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight);this.uiManager.spawnDamageNumber(t,this.camera,e,i)}handleSynergyTriggered(t){this.soundEngine.playSfx("synergy"),this.triggerScreenShake(t==="quake_pull"?.25:.16)}handlePerfectDodge(){this.soundEngine.playSfx("perfect_dodge"),this.uiManager.triggerPerfectDodgeFeedback(),this.combatSystem.addCharge(this.player,25),this.perfectDodgeBoostTimer=2.5,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:25,color:"#38bdf8",isCrit:!0,label:"✨ 极限闪避 +"}),this.showBanner("✨ 极限闪避成功！免伤并奖励 +25% 旋风充能与 2.5s 疾行！","#38bdf8")}handleKillEnemy(t){this.kills+=1,this.flowDirector.recordKill();const e=this.player.frenzyTimer>0?2:1;this.combo+=e,this.comboTimer=Kl,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.recentKillsInZone+=1,this.recentKillsDecayTimer=2.5;const i=t.isBoss?36:t.kind==="blood_totem"?15:t.isElite?12:4;if(this.combatSystem.addCharge(this.player,i),t.kind==="blood_totem"&&(this.soundEngine.playSfx("totem_break"),this.spawnPickup("heal",18,t.x,t.z)),this.fxSystem.spawnBrickBurst(t.x,t.z,ag[t.kind]??"#e2e8f0",t.kind==="treasure_goblin"?22:t.isBoss?26:t.isElite?15:8),t.kind==="treasure_goblin"){this.goblinsKilled+=1,this.pendingLevelUps+=1;for(let o=0;o<8;o++){const l=o/8*Math.PI*2;this.spawnPickup("stud",o%2===0?25:15,t.x+Math.cos(l)*1.6,t.z+Math.sin(l)*1.6,o%3===0?"purple":"gold")}const r=Math.random()<.5?"magnet":"frenzy";this.spawnPickup(r,1,t.x,t.z),this.showBanner("🎉 击破黄金盗宝骷髅！爆出宝箱金币雨与免费升级！","#fde047")}const n=t.isBoss?75:t.isElite?22:7;if(this.spawnPickup("xp",n,t.x,t.z),t.isElite&&!t.isBoss&&Math.random()<.28){const r=Math.random(),o=r<.42?"heal":r<.72?"magnet":"frenzy";this.spawnPickup(o,18,t.x+.6,t.z-.6)}const s=t.isBoss?1:t.isElite?.95:.34;if(Math.random()<s){const r=Ni(this.difficulty,this.saveData.customDifficulty).studsMult,o=t.isBoss?"purple":t.isElite?"blue":Math.random()<.35?"gold":"silver",l=o==="purple"?80:o==="blue"?25:o==="gold"?10:4;this.spawnPickup("stud",Math.round(l*r),t.x+(Math.random()-.5)*.7,t.z+(Math.random()-.5)*.7,o)}if(this.forgeGuardIds.has(t.id)&&(this.forgeGuardIds.delete(t.id),this.facilityManager.onGuardKilled("fac_forge")),t.isBoss&&t.kind!=="boss_garmadon"){const r=ge[t.kind];this.showBanner(`✔ 已击败 ${r.name}！爆出大量 Studs！`,"#facc15")}}spawnPickup(t,e,i,n,s){if(!(t==="magnet"||t==="heal"||t==="frenzy")&&this.pickups.length>=sg){const o=this.pickups.findIndex(d=>d.kind===t&&!d.magnetized);if(o>=0){this.pickups[o].value+=e;return}const l=this.pickups.findIndex(d=>d.kind==="xp"||d.kind==="stud");l>=0&&this.pickups.splice(l,1)}this.pickups.push({id:this.nextPickupId++,kind:t,value:e,x:i,z:n,tier:s,magnetized:!1})}updatePickups(t){const e=this.player.magnetRadius*this.player.magnetRadius,i=this.ninjaId==="lloyd"?1.15:1;for(let n=this.pickups.length-1;n>=0;n--){const s=this.pickups[n],r=this.player.x-s.x,o=this.player.z-s.z,l=r*r+o*o;if(l<=e&&(s.magnetized=!0),s.magnetized){const d=Math.sqrt(l)||.001,c=16.5;s.x+=r/d*c*t,s.z+=o/d*c*t}if(l<=.95*.95)if(this.pickups.splice(n,1),s.kind==="xp")for(this.player.xp+=Math.max(1,Math.round(s.value*i)),this.soundEngine.playSfx("xp_pickup");this.player.xp>=this.player.xpToNext;)this.player.xp-=this.player.xpToNext,this.player.level+=1,this.player.xpToNext=Math.round(this.player.xpToNext*1.24+10),this.pendingLevelUps+=1;else if(s.kind==="stud")this.studsThisRun+=s.value,this.soundEngine.playSfx("stud_pickup");else if(s.kind==="heal"){const d=Math.max(12,Math.round(this.player.maxHp*.18));this.player.hp=Math.min(this.player.maxHp,this.player.hp+d),this.soundEngine.playSfx("heal_pickup"),this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:d,color:"#34d399",label:"治愈 +"})}else if(s.kind==="magnet"){for(let d=0;d<this.pickups.length;d++){const c=this.pickups[d];(c.kind==="xp"||c.kind==="stud")&&(c.magnetized=!0)}this.soundEngine.playSfx("magnet_pickup"),this.showBanner("🧲 旋风吸星！全图经验与 Studs 极速汇聚！","#38bdf8")}else s.kind==="frenzy"&&(this.player.frenzyTimer=8,this.player.frenzyMaxTimer=8,this.soundEngine.playSfx("frenzy_pickup"),this.triggerScreenShake(.24),this.showBanner("⚡ 黄金狂热！8 秒全忍术冷却减半 · 移速与连击飙升！","#fde047"))}this.fxSystem.syncPickups(this.pickups)}handleFacilitySpawnGuard(t){const e=Ni(this.difficulty,this.saveData.customDifficulty),i=1+this.elapsedSec/360,n=e.enemyHpMult*i,s=e.enemyDamageMult;if(t.type==="forge_purge"){const o=this.enemyManager.spawnEnemy("shadow_elite",t.x+3.5,t.z+2.5,n*1.35,s,!0);o.speed*=e.enemySpeedMult,this.forgeGuardIds.add(o.id),this.showBanner("熔炉暗影守卫现身！击败它以净化熔炉！","#ef4444");for(let l=0;l<4;l++){const d=l/4*Math.PI*2,c=this.enemyManager.spawnEnemy("skeleton",t.x+Math.cos(d)*5,t.z+Math.sin(d)*5,n,s);c.speed*=e.enemySpeedMult}return}const r=t.type==="escort_cart"?["serpentine","serpentine","bone_archer","skeleton","serpentine"]:["skeleton","skeleton","stone_charger","bone_archer","serpentine"];for(let o=0;o<r.length;o++){const l=o/r.length*Math.PI*2,d=this.enemyManager.spawnEnemy(r[o],t.x+Math.cos(l)*(t.radius+1.5),t.z+Math.sin(l)*(t.radius+1.5),n,s);d.speed*=e.enemySpeedMult}}handleFacilityCompleted(t){if(this.soundEngine.playSfx("facility_done"),this.triggerScreenShake(.28),this.fxSystem.spawnSkillFx("facility_complete",{x:t.cartX??t.x,z:t.cartZ??t.z,radius:7,color:"#facc15"}),t.type==="altar_hold"){this.player.hp=Math.min(this.player.maxHp,this.player.hp+Math.round(this.player.maxHp*.55)),this.player.maxShield=Math.max(this.player.maxShield,40),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.showBanner("元素神坛净化成功！全员恢复 + 援护增援！","#f472b6"),this.openSupportPickModal();return}if(t.type==="escort_cart"){const i=t.cartX??0,n=t.cartZ??22;for(let s=0;s<10;s++){const r=s/10*Math.PI*2;this.spawnPickup("stud",20,i+Math.cos(r)*2.2,n+Math.sin(r)*2.2,s%3===0?"blue":"gold"),this.spawnPickup("xp",15,i+Math.cos(r+.3)*1.6,n+Math.sin(r+.3)*1.6)}this.showBanner("面条补给车安全抵达！爆出海量 Studs 与经验！","#fb923c");return}if(t.type==="forge_purge"){this.player.damageMultiplier*=1.15;for(let i=0;i<8;i++){const n=i/8*Math.PI*2;this.spawnPickup("stud",25,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"blue")}this.showBanner("凯氏熔炉净化完成！全武器伤害永久 +15%！","#ef4444");return}if(t.type==="bell_guardian"){this.enemyManager.stunAllEnemies(4.5),this.combatSystem.addCharge(this.player,60),this.showBanner("翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！","#10b981"),this.openSupportPickModal();return}const e=784;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;const n=i.x-t.x,s=i.z-t.z;if(n*n+s*s<=e){const r=i.isBoss?480:9999;this.enemyManager.damageEnemy(i,r,"fire",this.player,this.combatCallbacks,!0,!0)}}for(let i=0;i<10;i++){const n=i/10*Math.PI*2;this.spawnPickup("stud",22,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"gold")}this.showBanner("旧港灯塔已点亮！命运赏金号完成火力洗地清场！","#38bdf8")}dispatchSpawnFx(t,e){const i={...e};let n=t;if(i.targetX!==void 0&&i.tx===void 0&&(i.tx=i.targetX),i.targetZ!==void 0&&i.tz===void 0&&(i.tz=i.targetZ),i.dirX!==void 0&&i.dirZ!==void 0&&i.angle===void 0&&(i.angle=Math.atan2(Number(i.dirX),Number(i.dirZ))),t==="thunder_bolt")n="lightning";else if(t==="earth_quake")n="quake";else if(t==="revive_wave")n="shockwave";else if(t==="enemy_projectile")return;this.fxSystem.spawnSkillFx(n,i)}triggerScreenShake(t){this.saveData.settings.screenShake&&(this.shakeIntensity=Math.max(this.shakeIntensity,t*1.8),this.shakeTimer=Math.max(this.shakeTimer,.28))}showBanner(t,e="#facc15"){this.bannerText=t,this.bannerColor=e,this.bannerTimer=3.6}syncHudSnapshot(){const t=this.world.getZoneAt(this.player.x,this.player.z)??Si[0],e=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z),i=[];for(let r=0;r<this.enemyManager.enemies.length;r++){const o=this.enemyManager.enemies[r];o.hp<=0||i.push({x:o.x,z:o.z,isElite:o.isElite,isBoss:o.isBoss,isTreasure:o.kind==="treasure_goblin"})}const n=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3,s={phase:this.phase,mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,player:{...this.player,mods:{...this.player.mods}},zone:t,elapsedSec:this.elapsedSec,kills:this.kills,combo:this.combo,comboTimer:this.comboTimer,studsThisRun:this.studsThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState(),boss:this.enemyManager.getActiveBossHud(),dodgePrompt:this.enemyManager.getActiveDodgePrompt(),nearbyFacility:e,facilities:this.facilityManager.getStates(),minimapEnemies:i,cameraZoom:this.saveData.settings.cameraDistance,isLowHp:n,pacing:this.currentPacing,frenzyTimer:this.player.frenzyTimer,frenzyMaxTimer:this.player.frenzyMaxTimer,flowDirectorActive:this.saveData.settings.flowDirectorEnabled,bannerText:this.bannerTimer>0?this.bannerText:void 0,bannerColor:this.bannerTimer>0?this.bannerColor:void 0,upgradeCards:this.phase==="levelup"?this.currentUpgradeCards:void 0,supportCards:this.phase==="support_pick"?this.currentSupportCards:void 0,summary:this.phase==="victory"||this.phase==="gameover"?this.currentSummary:void 0};this.uiManager.updateHud(s)}clearRunEntities(){this.playerRig&&(this.scene.remove(this.playerRig.group),this.playerRig=null);for(const t of this.enemyRigs.values())this.scene.remove(t.group);this.enemyRigs.clear(),this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);for(const t of this.activeProjMeshes.values())t.visible=!1,t.geometry===this.projGeoOrb?this.freeProjOrbPool.push(t):this.freeProjStarPool.push(t);this.activeProjMeshes.clear(),this.pickups=[],this.forgeGuardIds.clear(),this.fxSystem.syncPickups([]),this.uiManager.clearDamageNumbers()}dispose(){if(!this.disposed){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleGlobalKeyDown,!0),this.cinematicDirector.dispose(),this.devStudio.dispose(),this.clearRunEntities(),this.projGeoStar.dispose(),this.projGeoOrb.dispose();for(const t of this.projMatCache.values())t.dispose();this.projMatCache.clear(),this.scene.remove(this.projRoot),this.fxSystem.dispose(),this.facilityManager.dispose(),this.world.dispose(),this.soundEngine.dispose(),this.inputManager.dispose(),this.uiManager.dispose(),Cm(),Sm(),this.renderer.dispose(),this.renderer.domElement.remove()}}}const nc=document.getElementById("app");if(!nc)throw new Error("未找到 #app 挂载容器");const rg=new og(nc);window.addEventListener("beforeunload",()=>{rg.dispose()});
