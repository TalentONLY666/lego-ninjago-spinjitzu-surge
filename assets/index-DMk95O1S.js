var oc=Object.defineProperty;var rc=(a,t,e)=>t in a?oc(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var _=(a,t,e)=>rc(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Po="170",lc=0,Jo=1,cc=2,fl=1,pl=2,fi=3,Fi=0,Ie=1,re=2,Ui=0,bn=1,Qo=2,tr=3,er=4,dc=5,Zi=100,hc=101,uc=102,fc=103,pc=104,mc=200,gc=201,vc=202,_c=203,Oa=204,Ga=205,xc=206,Mc=207,bc=208,yc=209,Sc=210,Ec=211,wc=212,Tc=213,Cc=214,Ha=0,Va=1,Wa=2,wn=3,$a=4,Xa=5,ja=6,qa=7,ml=0,Ac=1,Rc=2,Ni=0,Pc=1,Dc=2,Lc=3,gl=4,kc=5,Ic=6,Uc=7,vl=300,Tn=301,Cn=302,Ya=303,Za=304,Ks=306,Kn=1e3,gi=1001,Ka=1002,We=1003,Nc=1004,rs=1005,Ke=1006,na=1007,ki=1008,yi=1009,_l=1010,xl=1011,Jn=1012,Do=1013,tn=1014,vi=1015,ts=1016,Lo=1017,ko=1018,An=1020,Ml=35902,bl=1021,yl=1022,Je=1023,Sl=1024,El=1025,yn=1026,Rn=1027,wl=1028,Io=1029,Tl=1030,Uo=1031,No=1033,Ns=33776,zs=33777,Fs=33778,Bs=33779,Ja=35840,Qa=35841,to=35842,eo=35843,io=36196,no=37492,so=37496,ao=37808,oo=37809,ro=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,vo=37819,_o=37820,xo=37821,Os=36492,Mo=36494,bo=36495,Cl=36283,yo=36284,So=36285,Eo=36286,zc=3200,Fc=3201,Al=0,Bc=1,pi="",Be="srgb",In="srgb-linear",Js="linear",ne="srgb",an=7680,ir=519,Oc=512,Gc=513,Hc=514,Rl=515,Vc=516,Wc=517,$c=518,Xc=519,nr=35044,sr="300 es",_i=2e3,Vs=2001;class Un{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,wo=180/Math.PI;function es(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Te[a&255]+Te[a>>8&255]+Te[a>>16&255]+Te[a>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]).toLowerCase()}function ke(a,t,e){return Math.max(t,Math.min(e,a))}function jc(a,t){return(a%t+t)%t}function aa(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Le(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,n,s,o,r,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const d=this.elements;return d[0]=t,d[1]=n,d[2]=r,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],M=n[1],x=n[4],b=n[7],P=n[2],T=n[5],A=n[8];return s[0]=o*v+r*M+l*P,s[3]=o*m+r*x+l*T,s[6]=o*p+r*b+l*A,s[1]=c*v+d*M+h*P,s[4]=c*m+d*x+h*T,s[7]=c*p+d*b+h*A,s[2]=u*v+f*M+g*P,s[5]=u*m+f*x+g*T,s[8]=u*p+f*b+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*r*c-i*s*d+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=d*o-r*c,u=r*l-d*s,f=c*s-o*l,g=e*h+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(n*c-d*i)*v,t[2]=(r*i-n*o)*v,t[3]=u*v,t[4]=(d*e-n*l)*v,t[5]=(n*s-r*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new zt;function Pl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Ws(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function qc(){const a=Ws("canvas");return a.style.display="block",a}const ar={};function qn(a){a in ar||(ar[a]=!0,console.warn(a))}function Yc(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Zc(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kc(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:In,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(a.r=Mi(a.r),a.g=Mi(a.g),a.b=Mi(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(a.r=Sn(a.r),a.g=Sn(a.g),a.b=Sn(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===pi?Js:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Mi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Sn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const or=[.64,.33,.3,.6,.15,.06],rr=[.2126,.7152,.0722],lr=[.3127,.329],cr=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[In]:{primaries:or,whitePoint:lr,transfer:Js,toXYZ:cr,fromXYZ:dr,luminanceCoefficients:rr,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:or,whitePoint:lr,transfer:ne,toXYZ:cr,fromXYZ:dr,luminanceCoefficients:rr,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let on;class Jc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{on===void 0&&(on=Ws("canvas")),on.width=t.width,on.height=t.height;const i=on.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=on}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qc=0;class Dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(ra(n[o].image)):s.push(ra(n[o]))}else s=ra(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ra(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Jc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let td=0;class Re extends Un{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,i=gi,n=gi,s=Ke,o=ki,r=Je,l=yi,c=Re.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=es(),this.name="",this.source=new Dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=vl;Re.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,n=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,b=(f+1)/2,P=(p+1)/2,T=(d+u)/4,A=(h+v)/4,D=(g+m)/4;return x>b&&x>P?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=A/i):b>P?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=T/n,s=D/n):P<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(P),i=A/s,n=D/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends Un{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Re(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Dl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends ed{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ll extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==u||c!==f||d!==g){let m=1-r;const p=l*u+c*f+d*g+h*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),T=Math.atan2(P,p*M);m=Math.sin(m*T)/P,r=Math.sin(r*T)/P}const b=r*M;if(l=l*m+u*b,c=c*m+f*b,d=d*m+g*b,h=h*m+v*b,m===1-r){const P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=r*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-r*f,t[e+2]=c*g+d*f+r*u-l*h,t[e+3]=d*g-r*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),d=r(n/2),h=r(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+r+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>h){const f=2*Math.sqrt(1+i-r-h);this._w=(d-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>h){const f=2*Math.sqrt(1+r-i-h);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+o*r+n*c-s*l,this._y=n*d+o*l+s*r-i*c,this._z=s*d+o*c+i*l-n*r,this._w=o*d-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,r),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),d=2*(r*e-s*n),h=2*(s*i-o*e);return this.x=e+l*c+o*h-r*d,this.y=i+l*d+r*c-s*h,this.z=n+l*h+s*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return la.copy(this).projectOnVector(t),this.sub(la)}reflect(t){return this.sub(la.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new F,hr=new is;class ns{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(s,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ls.copy(i.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gn),cs.subVectors(this.max,Gn),rn.subVectors(t.a,Gn),ln.subVectors(t.b,Gn),cn.subVectors(t.c,Gn),wi.subVectors(ln,rn),Ti.subVectors(cn,ln),Hi.subVectors(rn,cn);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Hi.z,Hi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Hi.z,0,-Hi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Hi.y,Hi.x,0];return!ca(e,rn,ln,cn,cs)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,rn,ln,cn,cs))?!1:(ds.crossVectors(wi,Ti),e=[ds.x,ds.y,ds.z],ca(e,rn,ln,cn,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const li=[new F,new F,new F,new F,new F,new F,new F,new F],je=new F,ls=new ns,rn=new F,ln=new F,cn=new F,wi=new F,Ti=new F,Hi=new F,Gn=new F,cs=new F,ds=new F,Vi=new F;function ca(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){Vi.fromArray(a,s);const r=n.x*Math.abs(Vi.x)+n.y*Math.abs(Vi.y)+n.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),d=i.dot(Vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>r)return!1}return!0}const nd=new ns,Hn=new F,da=new F;class Qs{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):nd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);const e=Hn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(da)),this.expandByPoint(Hn.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new F,ha=new F,hs=new F,Ci=new F,ua=new F,us=new F,fa=new F;class kl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ha.copy(t).add(e).multiplyScalar(.5),hs.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(ha);const s=t.distanceTo(e)*.5,o=-this.direction.dot(hs),r=Ci.dot(this.direction),l=-Ci.dot(hs),c=Ci.lengthSq(),d=Math.abs(1-o*o);let h,u,f,g;if(d>0)if(h=o*l-r,u=o*r-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,f=h*(h+o*u+2*r)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*s+r)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(h=Math.max(0,-(o*s+r)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+r)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ha).addScaledVector(hs,u),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),n=ci.dot(ci)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),h>=0?(r=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(r=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,n,s){ua.subVectors(e,t),us.subVectors(i,t),fa.crossVectors(ua,us);let o=this.direction.dot(fa),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ci.subVectors(this.origin,t);const l=r*this.direction.dot(us.crossVectors(Ci,us));if(l<0)return null;const c=r*this.direction.dot(ua.cross(Ci));if(c<0||l+c>o)return null;const d=-r*Ci.dot(fa);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,n,s,o,r,l,c,d,h,u,f,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,d,h,u,f,g,v,m)}set(t,e,i,n,s,o,r,l,c,d,h,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/dn.setFromMatrixColumn(t,0).length(),s=1/dn.setFromMatrixColumn(t,1).length(),o=1/dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=o*d,f=o*h,g=r*d,v=r*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u+v*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-r,e[2]=f*r-g,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,v=c*h;e[0]=u-v*r,e[4]=-o*h,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*d,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*d,f=o*h,g=r*d,v=r*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*h,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-r*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=r*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,ad)}lookAt(t,e,i){const n=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Ai.crossVectors(i,Ne),Ai.lengthSq()===0&&(Math.abs(i.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Ai.crossVectors(i,Ne)),Ai.normalize(),fs.crossVectors(Ne,Ai),n[0]=Ai.x,n[4]=fs.x,n[8]=Ne.x,n[1]=Ai.y,n[5]=fs.y,n[9]=Ne.y,n[2]=Ai.z,n[6]=fs.z,n[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],x=i[7],b=i[11],P=i[15],T=n[0],A=n[4],D=n[8],w=n[12],y=n[1],R=n[5],N=n[9],B=n[13],X=n[2],j=n[6],W=n[10],Z=n[14],G=n[3],tt=n[7],ot=n[11],vt=n[15];return s[0]=o*T+r*y+l*X+c*G,s[4]=o*A+r*R+l*j+c*tt,s[8]=o*D+r*N+l*W+c*ot,s[12]=o*w+r*B+l*Z+c*vt,s[1]=d*T+h*y+u*X+f*G,s[5]=d*A+h*R+u*j+f*tt,s[9]=d*D+h*N+u*W+f*ot,s[13]=d*w+h*B+u*Z+f*vt,s[2]=g*T+v*y+m*X+p*G,s[6]=g*A+v*R+m*j+p*tt,s[10]=g*D+v*N+m*W+p*ot,s[14]=g*w+v*B+m*Z+p*vt,s[3]=M*T+x*y+b*X+P*G,s[7]=M*A+x*R+b*j+P*tt,s[11]=M*D+x*N+b*W+P*ot,s[15]=M*w+x*B+b*Z+P*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*h-n*c*h-s*r*u+i*c*u+n*r*f-i*l*f)+v*(+e*l*f-e*c*u+s*o*u-n*o*f+n*c*d-s*l*d)+m*(+e*c*h-e*r*f-s*o*h+i*o*f+s*r*d-i*c*d)+p*(-n*r*d-e*l*h+e*r*u+n*o*h-i*o*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=h*m*c-v*u*c+v*l*f-r*m*f-h*l*p+r*u*p,x=g*u*c-d*m*c-g*l*f+o*m*f+d*l*p-o*u*p,b=d*v*c-g*h*c+g*r*f-o*v*f-d*r*p+o*h*p,P=g*h*l-d*v*l-g*r*u+o*v*u+d*r*m-o*h*m,T=e*M+i*x+n*b+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(v*u*s-h*m*s-v*n*f+i*m*f+h*n*p-i*u*p)*A,t[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*p+i*l*p)*A,t[3]=(h*l*s-r*u*s-h*n*c+i*u*c+r*n*f-i*l*f)*A,t[4]=x*A,t[5]=(d*m*s-g*u*s+g*n*f-e*m*f-d*n*p+e*u*p)*A,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*u*s-d*l*s+d*n*c-e*u*c-o*n*f+e*l*f)*A,t[8]=b*A,t[9]=(g*h*s-d*v*s-g*i*f+e*v*f+d*i*p-e*h*p)*A,t[10]=(o*v*s-g*r*s+g*i*c-e*v*c-o*i*p+e*r*p)*A,t[11]=(d*r*s-o*h*s-d*i*c+e*h*c+o*i*f-e*r*f)*A,t[12]=P*A,t[13]=(d*v*n-g*h*n+g*i*u-e*v*u-d*i*m+e*h*m)*A,t[14]=(g*r*n-o*v*n-g*i*l+e*v*l+o*i*m-e*r*m)*A,t[15]=(o*h*n-d*r*n+d*i*l-e*h*l-o*i*u+e*r*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,d=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,d*r+i,d*l-n*o,0,c*l-n*r,d*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,d=o+o,h=r+r,u=s*c,f=s*d,g=s*h,v=o*d,m=o*h,p=r*h,M=l*c,x=l*d,b=l*h,P=i.x,T=i.y,A=i.z;return n[0]=(1-(v+p))*P,n[1]=(f+b)*P,n[2]=(g-x)*P,n[3]=0,n[4]=(f-b)*T,n[5]=(1-(u+p))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(g+x)*A,n[9]=(m-M)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=dn.set(n[0],n[1],n[2]).length();const o=dn.set(n[4],n[5],n[6]).length(),r=dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],qe.copy(this);const c=1/s,d=1/o,h=1/r;return qe.elements[0]*=c,qe.elements[1]*=c,qe.elements[2]*=c,qe.elements[4]*=d,qe.elements[5]*=d,qe.elements[6]*=d,qe.elements[8]*=h,qe.elements[9]*=h,qe.elements[10]*=h,e.setFromRotationMatrix(qe),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,n,s,o,r=_i){const l=this.elements,c=2*s/(e-t),d=2*s/(i-n),h=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(r===_i)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===Vs)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=_i){const l=this.elements,c=1/(e-t),d=1/(i-n),h=1/(o-s),u=(e+t)*c,f=(i+n)*d;let g,v;if(r===_i)g=(o+s)*h,v=-2*h;else if(r===Vs)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const dn=new F,qe=new fe,sd=new F(0,0,0),ad=new F(1,1,1),Ai=new F,fs=new F,Ne=new F,ur=new fe,fr=new is;class ai{constructor(t=0,e=0,i=0,n=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ur.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ur,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fr.setFromEuler(this),this.setFromQuaternion(fr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let od=0;const pr=new F,hn=new is,di=new fe,ps=new F,Vn=new F,rd=new F,ld=new is,mr=new F(1,0,0),gr=new F(0,1,0),vr=new F(0,0,1),_r={type:"added"},cd={type:"removed"},un={type:"childadded",child:null},pa={type:"childremoved",child:null};class ye extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new F,e=new ai,i=new is,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new fe},normalMatrix:{value:new zt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.multiply(hn),this}rotateOnWorldAxis(t,e){return hn.setFromAxisAngle(t,e),this.quaternion.premultiply(hn),this}rotateX(t){return this.rotateOnAxis(mr,t)}rotateY(t){return this.rotateOnAxis(gr,t)}rotateZ(t){return this.rotateOnAxis(vr,t)}translateOnAxis(t,e){return pr.copy(t).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mr,t)}translateY(t){return this.translateOnAxis(gr,t)}translateZ(t){return this.translateOnAxis(vr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ps.copy(t):ps.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Vn,ps,this.up):di.lookAt(ps,Vn,this.up),this.quaternion.setFromRotationMatrix(di),n&&(di.extractRotation(n.matrixWorld),hn.setFromRotationMatrix(di),this.quaternion.premultiply(hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_r),un.child=t,this.dispatchEvent(un),un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_r),un.child=t,this.dispatchEvent(un),un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const d=r[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}ye.DEFAULT_UP=new F(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ye=new F,hi=new F,ma=new F,ui=new F,fn=new F,pn=new F,xr=new F,ga=new F,va=new F,_a=new F,xa=new me,Ma=new me,ba=new me;class Ze{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ye.subVectors(t,e),n.cross(Ye);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ye.subVectors(n,e),hi.subVectors(i,e),ma.subVectors(t,e);const o=Ye.dot(Ye),r=Ye.dot(hi),l=Ye.dot(ma),c=hi.dot(hi),d=hi.dot(ma),h=o*c-r*r;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(c*l-r*d)*u,g=(o*d-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(r,ui.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return xa.setScalar(0),Ma.setScalar(0),ba.setScalar(0),xa.fromBufferAttribute(t,e),Ma.fromBufferAttribute(t,i),ba.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(xa,s.x),o.addScaledVector(Ma,s.y),o.addScaledVector(ba,s.z),o}static isFrontFacing(t,e,i,n){return Ye.subVectors(i,e),hi.subVectors(t,e),Ye.cross(hi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Ye.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ze.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;fn.subVectors(n,i),pn.subVectors(s,i),ga.subVectors(t,i);const l=fn.dot(ga),c=pn.dot(ga);if(l<=0&&c<=0)return e.copy(i);va.subVectors(t,n);const d=fn.dot(va),h=pn.dot(va);if(d>=0&&h<=d)return e.copy(n);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(fn,o);_a.subVectors(t,s);const f=fn.dot(_a),g=pn.dot(_a);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(pn,r);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return xr.subVectors(s,n),r=(h-d)/(h-d+(f-g)),e.copy(n).addScaledVector(xr,r);const p=1/(m+v+u);return o=v*p,r=u*p,e.copy(i).addScaledVector(fn,o).addScaledVector(pn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ms={h:0,s:0,l:0};function ya(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=jc(t,1),e=ke(e,0,1),i=ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ya(o,s,t+1/3),this.g=ya(o,s,t),this.b=ya(o,s,t-1/3)}return Yt.toWorkingColorSpace(this,n),this}setStyle(t,e=Be){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=Ul[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Yt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(ke(Ce.r*255,0,255))*65536+Math.round(ke(Ce.g*255,0,255))*256+Math.round(ke(Ce.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,n=Ce.g,s=Ce.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const d=(r+o)/2;if(r===o)l=0,c=0;else{const h=o-r;switch(c=d<=.5?h/(o+r):h/(2-o-r),o){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Be){Yt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,n=Ce.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ms);const i=aa(Ri.h,ms.h,e),n=aa(Ri.s,ms.s,e),s=aa(Ri.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Wt;Wt.NAMES=Ul;let dd=0;class Nn extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=es(),this.name="",this.blending=bn,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ga,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ir,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=an,this.stencilZFail=an,this.stencilZPass=an,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bn&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ir&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==an&&(i.stencilFail=this.stencilFail),this.stencilZFail!==an&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==an&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ue extends Nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new F,gs=new Xt;class ii{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nr,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nr&&(t.usage=this.usage),t}}class Nl extends ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zl extends ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class le extends ii{constructor(t,e,i){super(new Float32Array(t),e,i)}}let hd=0;const Ge=new fe,Sa=new ye,mn=new F,ze=new ns,Wn=new ns,Me=new F;class Pe extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pl(t)?zl:Nl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,i){return Ge.makeTranslation(t,e,i),this.applyMatrix4(Ge),this}scale(t,e,i){return Ge.makeScale(t,e,i),this.applyMatrix4(Ge),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mn).negate(),this.translate(mn.x,mn.y,mn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ze.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(ze.min,Wn.min),ze.expandByPoint(Me),Me.addVectors(ze.max,Wn.max),ze.expandByPoint(Me)):(ze.expandByPoint(Wn.min),ze.expandByPoint(Wn.max))}ze.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Me.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Me));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,d=r.count;c<d;c++)Me.fromBufferAttribute(r,c),l&&(mn.fromBufferAttribute(t,c),Me.add(mn)),n=Math.max(n,i.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let D=0;D<i.count;D++)r[D]=new F,l[D]=new F;const c=new F,d=new F,h=new F,u=new Xt,f=new Xt,g=new Xt,v=new F,m=new F;function p(D,w,y){c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),u.fromBufferAttribute(s,D),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,y),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),r[D].add(v),r[w].add(v),r[y].add(v),l[D].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,w=M.length;D<w;++D){const y=M[D],R=y.start,N=y.count;for(let B=R,X=R+N;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new F,b=new F,P=new F,T=new F;function A(D){P.fromBufferAttribute(n,D),T.copy(P);const w=r[D];x.copy(w),x.sub(P.multiplyScalar(P.dot(w))).normalize(),b.crossVectors(T,w);const R=b.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,w=M.length;D<w;++D){const y=M[D],R=y.start,N=y.count;for(let B=R,X=R+N;B<X;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new F,s=new F,o=new F,r=new F,l=new F,c=new F,d=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(d),l.add(d),c.add(d),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,s),h.subVectors(n,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(r,l){const c=r.array,d=r.itemSize,h=r.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new ii(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(n[l]=d,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mr=new fe,Wi=new kl,vs=new Qs,br=new F,_s=new F,xs=new F,Ms=new F,Ea=new F,bs=new F,yr=new F,ys=new F;class z extends ye{constructor(t=new Pe,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){bs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=r[l],h=s[l];d!==0&&(Ea.fromBufferAttribute(h,t),o?bs.addScaledVector(Ea,d):bs.addScaledVector(Ea.sub(e),d))}e.add(bs)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(s),Wi.copy(t.ray).recast(t.near),!(vs.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(vs,br)===null||Wi.origin.distanceToSquared(br)>(t.far-t.near)**2))&&(Mr.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(Mr),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,P=x;b<P;b+=3){const T=r.getX(b),A=r.getX(b+1),D=r.getX(b+2);n=Ss(this,p,t,i,c,d,h,T,A,D),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=r.getX(m),x=r.getX(m+1),b=r.getX(m+2);n=Ss(this,o,t,i,c,d,h,M,x,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,P=x;b<P;b+=3){const T=b,A=b+1,D=b+2;n=Ss(this,p,t,i,c,d,h,T,A,D),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,b=m+2;n=Ss(this,o,t,i,c,d,h,M,x,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function ud(a,t,e,i,n,s,o,r){let l;if(t.side===Ie?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===Fi,r),l===null)return null;ys.copy(r),ys.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(ys);return c<e.near||c>e.far?null:{distance:c,point:ys.clone(),object:a}}function Ss(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,_s),a.getVertexPosition(l,xs),a.getVertexPosition(c,Ms);const d=ud(a,t,e,i,_s,xs,Ms,yr);if(d){const h=new F;Ze.getBarycoord(yr,_s,xs,Ms,h),n&&(d.uv=Ze.getInterpolatedAttribute(n,r,l,c,h,new Xt)),s&&(d.uv1=Ze.getInterpolatedAttribute(s,r,l,c,h,new Xt)),o&&(d.normal=Ze.getInterpolatedAttribute(o,r,l,c,h,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new F,materialIndex:0};Ze.getNormal(_s,xs,Ms,u.normal),d.face=u,d.barycoord=h}return d}class Rt extends Pe{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(h,2));function g(v,m,p,M,x,b,P,T,A,D,w){const y=b/A,R=P/D,N=b/2,B=P/2,X=T/2,j=A+1,W=D+1;let Z=0,G=0;const tt=new F;for(let ot=0;ot<W;ot++){const vt=ot*R-B;for(let Ft=0;Ft<j;Ft++){const te=Ft*y-N;tt[v]=te*M,tt[m]=vt*x,tt[p]=X,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=T>0?1:-1,d.push(tt.x,tt.y,tt.z),h.push(Ft/A),h.push(1-ot/D),Z+=1}}for(let ot=0;ot<D;ot++)for(let vt=0;vt<A;vt++){const Ft=u+vt+j*ot,te=u+vt+j*(ot+1),q=u+(vt+1)+j*(ot+1),et=u+(vt+1)+j*ot;l.push(Ft,te,et),l.push(te,q,et),G+=6}r.addGroup(f,G,w),f+=G,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ae(a){const t={};for(let e=0;e<a.length;e++){const i=Pn(a[e]);for(const n in i)t[n]=i[n]}return t}function fd(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Fl(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const pd={clone:Pn,merge:Ae};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends Nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pn(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Bl extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new F,Sr=new Xt,Er=new Xt;class He extends Bl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Sr,Er),e.subVectors(Er,Sr)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gn=-90,vn=1;class vd extends ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new He(gn,vn,t,e);n.layers=this.layers,this.add(n);const s=new He(gn,vn,t,e);s.layers=this.layers,this.add(s);const o=new He(gn,vn,t,e);o.layers=this.layers,this.add(o);const r=new He(gn,vn,t,e);r.layers=this.layers,this.add(r);const l=new He(gn,vn,t,e);l.layers=this.layers,this.add(l);const c=new He(gn,vn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ol extends Re{constructor(t,e,i,n,s,o,r,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Tn,super(t,e,i,n,s,o,r,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _d extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ol(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Rt(5,5,5),s=new Bi({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:Ui});s.uniforms.tEquirect.value=e;const o=new z(n,s),r=e.minFilter;return e.minFilter===ki&&(e.minFilter=Ke),new vd(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const wa=new F,xd=new F,Md=new zt;class qi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=wa.subVectors(i,e).cross(xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(wa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Md.getNormalMatrix(t),n=this.coplanarPoint(wa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Qs,Es=new F;class zo{constructor(t=new qi,e=new qi,i=new qi,n=new qi,s=new qi,o=new qi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){const i=this.planes,n=t.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],d=n[5],h=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],M=n[13],x=n[14],b=n[15];if(i[0].setComponents(l-s,u-c,m-f,b-p).normalize(),i[1].setComponents(l+s,u+c,m+f,b+p).normalize(),i[2].setComponents(l+o,u+d,m+g,b+M).normalize(),i[3].setComponents(l-o,u-d,m-g,b-M).normalize(),i[4].setComponents(l-r,u-h,m-v,b-x).normalize(),e===_i)i[5].setComponents(l+r,u+h,m+v,b+x).normalize();else if(e===Vs)i[5].setComponents(r,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Es.x=n.normal.x>0?t.max.x:t.min.x,Es.y=n.normal.y>0?t.max.y:t.min.y,Es.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Es)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gl(){let a=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function bd(a){const t=new WeakMap;function e(r,l){const c=r.array,d=r.usage,h=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,d),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function i(r,l,c){const d=l.array,h=l.updateRanges;if(a.bindBuffer(c,r),h.length===0)a.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];a.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}class Ve extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,d=l+1,h=t/r,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const M=p*u-o;for(let x=0;x<c;x++){const b=x*h-s;g.push(b,-M,0),v.push(0,0,1),m.push(x/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<r;M++){const x=M+c*p,b=M+c*(p+1),P=M+1+c*(p+1),T=M+1+c*p;f.push(x,b,T),f.push(b,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ud=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,th=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ih=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sh=`#ifdef USE_ENVMAP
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
#endif`,ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ch=`#ifdef USE_GRADIENTMAP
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
}`,dh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fh=`uniform bool receiveShadow;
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
#endif`,ph=`#ifdef USE_ENVMAP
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
#endif`,mh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xh=`PhysicalMaterial material;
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
#endif`,Mh=`struct PhysicalMaterial {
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
#endif`,yh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Th=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ch=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ah=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ph=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Lh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ih=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uh=`#if defined( USE_MORPHCOLORS )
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
#endif`,zh=`#ifdef USE_MORPHTARGETS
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
#endif`,Fh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wh=`#ifdef USE_NORMALMAP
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
#endif`,$h=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ou=`float getShadowMask() {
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
}`,ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lu=`#ifdef USE_SKINNING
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
#endif`,cu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,du=`#ifdef USE_SKINNING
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
#endif`,hu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mu=`#ifdef USE_TRANSMISSION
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
#endif`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,yu=`uniform sampler2D t2D;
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cu=`#include <common>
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
}`,Au=`#if DEPTH_PACKING == 3200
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
}`,Ru=`#define DISTANCE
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
}`,Pu=`#define DISTANCE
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`uniform float scale;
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Uu=`#include <common>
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
}`,zu=`#define LAMBERT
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
}`,Fu=`#define LAMBERT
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
}`,Bu=`#define MATCAP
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
}`,Ou=`#define MATCAP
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
}`,Gu=`#define NORMAL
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
}`,Hu=`#define NORMAL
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
}`,Vu=`#define PHONG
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
}`,Wu=`#define PHONG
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
}`,$u=`#define STANDARD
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
}`,Xu=`#define STANDARD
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
}`,ju=`#define TOON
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
}`,qu=`#define TOON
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
}`,Yu=`uniform float size;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Ju=`uniform vec3 color;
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
}`,Qu=`uniform float rotation;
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
}`,tf=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:yd,alphahash_pars_fragment:Sd,alphamap_fragment:Ed,alphamap_pars_fragment:wd,alphatest_fragment:Td,alphatest_pars_fragment:Cd,aomap_fragment:Ad,aomap_pars_fragment:Rd,batching_pars_vertex:Pd,batching_vertex:Dd,begin_vertex:Ld,beginnormal_vertex:kd,bsdfs:Id,iridescence_fragment:Ud,bumpmap_pars_fragment:Nd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:Od,color_fragment:Gd,color_pars_fragment:Hd,color_pars_vertex:Vd,color_vertex:Wd,common:$d,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:jd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Kd,colorspace_fragment:Jd,colorspace_pars_fragment:Qd,envmap_fragment:th,envmap_common_pars_fragment:eh,envmap_pars_fragment:ih,envmap_pars_vertex:nh,envmap_physical_pars_fragment:ph,envmap_vertex:sh,fog_vertex:ah,fog_pars_vertex:oh,fog_fragment:rh,fog_pars_fragment:lh,gradientmap_pars_fragment:ch,lightmap_pars_fragment:dh,lights_lambert_fragment:hh,lights_lambert_pars_fragment:uh,lights_pars_begin:fh,lights_toon_fragment:mh,lights_toon_pars_fragment:gh,lights_phong_fragment:vh,lights_phong_pars_fragment:_h,lights_physical_fragment:xh,lights_physical_pars_fragment:Mh,lights_fragment_begin:bh,lights_fragment_maps:yh,lights_fragment_end:Sh,logdepthbuf_fragment:Eh,logdepthbuf_pars_fragment:wh,logdepthbuf_pars_vertex:Th,logdepthbuf_vertex:Ch,map_fragment:Ah,map_pars_fragment:Rh,map_particle_fragment:Ph,map_particle_pars_fragment:Dh,metalnessmap_fragment:Lh,metalnessmap_pars_fragment:kh,morphinstance_vertex:Ih,morphcolor_vertex:Uh,morphnormal_vertex:Nh,morphtarget_pars_vertex:zh,morphtarget_vertex:Fh,normal_fragment_begin:Bh,normal_fragment_maps:Oh,normal_pars_fragment:Gh,normal_pars_vertex:Hh,normal_vertex:Vh,normalmap_pars_fragment:Wh,clearcoat_normal_fragment_begin:$h,clearcoat_normal_fragment_maps:Xh,clearcoat_pars_fragment:jh,iridescence_pars_fragment:qh,opaque_fragment:Yh,packing:Zh,premultiplied_alpha_fragment:Kh,project_vertex:Jh,dithering_fragment:Qh,dithering_pars_fragment:tu,roughnessmap_fragment:eu,roughnessmap_pars_fragment:iu,shadowmap_pars_fragment:nu,shadowmap_pars_vertex:su,shadowmap_vertex:au,shadowmask_pars_fragment:ou,skinbase_vertex:ru,skinning_pars_vertex:lu,skinning_vertex:cu,skinnormal_vertex:du,specularmap_fragment:hu,specularmap_pars_fragment:uu,tonemapping_fragment:fu,tonemapping_pars_fragment:pu,transmission_fragment:mu,transmission_pars_fragment:gu,uv_pars_fragment:vu,uv_pars_vertex:_u,uv_vertex:xu,worldpos_vertex:Mu,background_vert:bu,background_frag:yu,backgroundCube_vert:Su,backgroundCube_frag:Eu,cube_vert:wu,cube_frag:Tu,depth_vert:Cu,depth_frag:Au,distanceRGBA_vert:Ru,distanceRGBA_frag:Pu,equirect_vert:Du,equirect_frag:Lu,linedashed_vert:ku,linedashed_frag:Iu,meshbasic_vert:Uu,meshbasic_frag:Nu,meshlambert_vert:zu,meshlambert_frag:Fu,meshmatcap_vert:Bu,meshmatcap_frag:Ou,meshnormal_vert:Gu,meshnormal_frag:Hu,meshphong_vert:Vu,meshphong_frag:Wu,meshphysical_vert:$u,meshphysical_frag:Xu,meshtoon_vert:ju,meshtoon_frag:qu,points_vert:Yu,points_frag:Zu,shadow_vert:Ku,shadow_frag:Ju,sprite_vert:Qu,sprite_frag:tf},at={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ti={basic:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ae([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ae([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ae([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ae([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ae([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ae([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ae([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ae([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ae([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ae([at.common,at.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ae([at.lights,at.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ti.physical={uniforms:Ae([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ws={r:0,b:0,g:0},Xi=new ai,ef=new fe;function nf(a,t,e,i,n,s,o){const r=new Wt(0);let l=s===!0?0:1,c,d,h=null,u=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const b=g(M);b===null?p(r,l):b&&b.isColor&&(p(b,1),x=!0);const P=a.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===Ks)?(d===void 0&&(d=new z(new Rt(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Pn(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),Xi.copy(x.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(Xi)),d.material.toneMapped=Yt.getTransfer(b.colorSpace)!==ne,(h!==b||u!==b.version||f!==a.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,f=a.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new z(new Ve(2,2),new Bi({name:"BackgroundMaterial",uniforms:Pn(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(b.colorSpace)!==ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(ws,Fl(a)),i.buffers.color.setClear(ws.r,ws.g,ws.b,x,o)}return{getClearColor:function(){return r},setClearColor:function(M,x=1){r.set(M),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(r,l)},render:v,addToRenderList:m}}function sf(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(y,R,N,B,X){let j=!1;const W=h(B,N,R);s!==W&&(s=W,c(s.object)),j=f(y,B,N,X),j&&g(y,B,N,X),X!==null&&t.update(X,a.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(y,R,N,B),X!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return a.createVertexArray()}function c(y){return a.bindVertexArray(y)}function d(y){return a.deleteVertexArray(y)}function h(y,R,N){const B=N.wireframe===!0;let X=i[y.id];X===void 0&&(X={},i[y.id]=X);let j=X[R.id];j===void 0&&(j={},X[R.id]=j);let W=j[B];return W===void 0&&(W=u(l()),j[B]=W),W}function u(y){const R=[],N=[],B=[];for(let X=0;X<e;X++)R[X]=0,N[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:B,object:y,attributes:{},index:null}}function f(y,R,N,B){const X=s.attributes,j=R.attributes;let W=0;const Z=N.getAttributes();for(const G in Z)if(Z[G].location>=0){const ot=X[G];let vt=j[G];if(vt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),ot===void 0||ot.attribute!==vt||vt&&ot.data!==vt.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(y,R,N,B){const X={},j=R.attributes;let W=0;const Z=N.getAttributes();for(const G in Z)if(Z[G].location>=0){let ot=j[G];ot===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const vt={};vt.attribute=ot,ot&&ot.data&&(vt.data=ot.data),X[G]=vt,W++}s.attributes=X,s.attributesNum=W,s.index=B}function v(){const y=s.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const N=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,B[y]===0&&(a.enableVertexAttribArray(y),B[y]=1),X[y]!==R&&(a.vertexAttribDivisor(y,R),X[y]=R)}function M(){const y=s.newAttributes,R=s.enabledAttributes;for(let N=0,B=R.length;N<B;N++)R[N]!==y[N]&&(a.disableVertexAttribArray(N),R[N]=0)}function x(y,R,N,B,X,j,W){W===!0?a.vertexAttribIPointer(y,R,N,X,j):a.vertexAttribPointer(y,R,N,B,X,j)}function b(y,R,N,B){v();const X=B.attributes,j=N.getAttributes(),W=R.defaultAttributeValues;for(const Z in j){const G=j[Z];if(G.location>=0){let tt=X[Z];if(tt===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const ot=tt.normalized,vt=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;const te=Ft.buffer,q=Ft.type,et=Ft.bytesPerElement,gt=q===a.INT||q===a.UNSIGNED_INT||tt.gpuType===Do;if(tt.isInterleavedBufferAttribute){const rt=tt.data,bt=rt.stride,Tt=tt.offset;if(rt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);a.bindBuffer(a.ARRAY_BUFFER,te);for(let Bt=0;Bt<G.locationSize;Bt++)x(G.location+Bt,vt/G.locationSize,q,ot,bt*et,(Tt+vt/G.locationSize*Bt)*et,gt)}else{if(tt.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);a.bindBuffer(a.ARRAY_BUFFER,te);for(let rt=0;rt<G.locationSize;rt++)x(G.location+rt,vt/G.locationSize,q,ot,vt*et,vt/G.locationSize*rt*et,gt)}}else if(W!==void 0){const ot=W[Z];if(ot!==void 0)switch(ot.length){case 2:a.vertexAttrib2fv(G.location,ot);break;case 3:a.vertexAttrib3fv(G.location,ot);break;case 4:a.vertexAttrib4fv(G.location,ot);break;default:a.vertexAttrib1fv(G.location,ot)}}}}M()}function P(){D();for(const y in i){const R=i[y];for(const N in R){const B=R[N];for(const X in B)d(B[X].object),delete B[X];delete R[N]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const N in R){const B=R[N];for(const X in B)d(B[X].object),delete B[X];delete R[N]}delete i[y.id]}function A(y){for(const R in i){const N=i[R];if(N[y.id]===void 0)continue;const B=N[y.id];for(const X in B)d(B[X].object),delete B[X];delete N[y.id]}}function D(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:D,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function af(a,t,e){let i;function n(c){i=c}function s(c,d){a.drawArrays(i,c,d),e.update(d,i,1)}function o(c,d,h){h!==0&&(a.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function r(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function of(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==Je&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const D=A===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==yi&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!D)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),b=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:P,maxSamples:T}}function rf(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new qi,r=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=a.get(h);if(!n||g===null||g.length===0||s&&!m)s?d(null):c();else{const M=s?0:i,x=M*4;let b=p.clippingState||null;l.value=b,b=d(g,u,x,f);for(let P=0;P!==x;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(M,r),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function lf(a){let t=new WeakMap;function e(o,r){return r===Ya?o.mapping=Tn:r===Za&&(o.mapping=Cn),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ya||r===Za)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new _d(l.height);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Hl extends Bl{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mn=4,wr=[.125,.215,.35,.446,.526,.582],Ki=20,Ta=new Hl,Tr=new Wt;let Ca=null,Aa=0,Ra=0,Pa=!1;const Yi=(1+Math.sqrt(5))/2,_n=1/Yi,Cr=[new F(-Yi,_n,0),new F(Yi,_n,0),new F(-_n,0,Yi),new F(_n,0,Yi),new F(0,Yi,-_n),new F(0,Yi,_n),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Ar{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ca=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,Aa,Ra),this._renderer.xr.enabled=Pa,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tn||t.mapping===Cn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:ts,format:Je,colorSpace:In,depthBuffer:!1},n=Rr(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rr(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cf(s)),this._blurMaterial=df(s,t,e)}return n}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,i,n){const r=new He(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tr),d.toneMapping=Ni,d.autoClear=!1;const f=new ue({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new z(new Rt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Tr),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):M===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;Ts(n,M*x,p>2?x:0,x,x),d.setRenderTarget(n),v&&d.render(g,r),d.render(t,r)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Tn||t.mapping===Cn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pr());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ta)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Cr[(n-s-1)%Cr.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new z(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),v=s/g,m=isFinite(s)?1+Math.floor(d*v):Ki;m>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);const p=[];let M=0;for(let A=0;A<Ki;++A){const D=A/v,w=Math.exp(-D*D/2);p.push(w),A===0?M+=w:A<m&&(M+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const b=this._sizeLods[n],P=3*b*(n>x-Mn?n-x+Mn:0),T=4*(this._cubeSize-b);Ts(e,P,T,3*b,2*b),l.setRenderTarget(e),l.render(h,Ta)}}function cf(a){const t=[],e=[],i=[];let n=a;const s=a-Mn+1+wr.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);e.push(r);let l=1/r;o>a-Mn?l=wr[o-a+Mn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,D=T>2?0:-1,w=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];M.set(w,v*g*T),x.set(u,m*g*T);const y=[T,T,T,T,T,T];b.set(y,p*g*T)}const P=new Pe;P.setAttribute("position",new ii(M,v)),P.setAttribute("uv",new ii(x,m)),P.setAttribute("faceIndex",new ii(b,p)),t.push(P),n>Mn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Rr(a,t,e){const i=new en(a,t,e);return i.texture.mapping=Ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ts(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function df(a,t,e){const i=new Float32Array(Ki),n=new F(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Pr(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Dr(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Fo(){return`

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
	`}function hf(a){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Ya||l===Za,d=l===Tn||l===Cn;if(c||d){let h=t.get(r);const u=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Ar(a)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const f=r.image;return c&&f&&f.height>0||d&&f&&n(f)?(e===null&&(e=new Ar(a)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",s),h.texture):null}}}return r}function n(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function uf(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&qn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ff(a,t,e,i){const n={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(h,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],a.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,b=M.length;x<b;x+=3){const P=M[x+0],T=M[x+1],A=M[x+2];u.push(P,T,T,A,A,P)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,b=M.length/3-1;x<b;x+=3){const P=x+0,T=x+1,A=x+2;u.push(P,T,T,A,A,P)}}else return;const m=new(Pl(u)?zl:Nl)(u,1);m.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function d(h){const u=s.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:r,update:l,getWireframeAttribute:d}}function pf(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*o,g),e.update(f,i,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function h(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function mf(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function gf(a,t,e){const i=new WeakMap,n=new me;function s(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(r);if(u===void 0||u.count!==h){let y=function(){D.dispose(),i.delete(r),r.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let P=r.attributes.position.count*b,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*T*4*h),D=new Ll(A,P,T,h);D.type=vi,D.needsUpdate=!0;const w=b*4;for(let R=0;R<h;R++){const N=p[R],B=M[R],X=x[R],j=P*T*4*R;for(let W=0;W<N.count;W++){const Z=W*w;g===!0&&(n.fromBufferAttribute(N,W),A[j+Z+0]=n.x,A[j+Z+1]=n.y,A[j+Z+2]=n.z,A[j+Z+3]=0),v===!0&&(n.fromBufferAttribute(B,W),A[j+Z+4]=n.x,A[j+Z+5]=n.y,A[j+Z+6]=n.z,A[j+Z+7]=0),m===!0&&(n.fromBufferAttribute(X,W),A[j+Z+8]=n.x,A[j+Z+9]=n.y,A[j+Z+10]=n.z,A[j+Z+11]=X.itemSize===4?n.w:1)}}u={count:h,texture:D,size:new Xt(P,T)},i.set(r,u),r.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function vf(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return h}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Vl extends Re{constructor(t,e,i,n,s,o,r,l,c,d=yn){if(d!==yn&&d!==Rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===yn&&(i=tn),i===void 0&&d===Rn&&(i=An),super(null,n,s,o,r,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wl=new Re,Lr=new Vl(1,1),$l=new Ll,Xl=new id,jl=new Ol,kr=[],Ir=[],Ur=new Float32Array(16),Nr=new Float32Array(9),zr=new Float32Array(4);function zn(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=kr[n];if(s===void 0&&(s=new Float32Array(n),kr[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function _e(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function xe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function ta(a,t){let e=Ir[t];e===void 0&&(e=new Int32Array(t),Ir[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function _f(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function xf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2fv(this.addr,t),xe(e,t)}}function Mf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;a.uniform3fv(this.addr,t),xe(e,t)}}function bf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4fv(this.addr,t),xe(e,t)}}function yf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;zr.set(i),a.uniformMatrix2fv(this.addr,!1,zr),xe(e,i)}}function Sf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;Nr.set(i),a.uniformMatrix3fv(this.addr,!1,Nr),xe(e,i)}}function Ef(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,i))return;Ur.set(i),a.uniformMatrix4fv(this.addr,!1,Ur),xe(e,i)}}function wf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Tf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2iv(this.addr,t),xe(e,t)}}function Cf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;a.uniform3iv(this.addr,t),xe(e,t)}}function Af(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4iv(this.addr,t),xe(e,t)}}function Rf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Pf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;a.uniform2uiv(this.addr,t),xe(e,t)}}function Df(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;a.uniform3uiv(this.addr,t),xe(e,t)}}function Lf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;a.uniform4uiv(this.addr,t),xe(e,t)}}function kf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Lr.compareFunction=Rl,s=Lr):s=Wl,e.setTexture2D(t||s,n)}function If(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xl,n)}function Uf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||jl,n)}function Nf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||$l,n)}function zf(a){switch(a){case 5126:return _f;case 35664:return xf;case 35665:return Mf;case 35666:return bf;case 35674:return yf;case 35675:return Sf;case 35676:return Ef;case 5124:case 35670:return wf;case 35667:case 35671:return Tf;case 35668:case 35672:return Cf;case 35669:case 35673:return Af;case 5125:return Rf;case 36294:return Pf;case 36295:return Df;case 36296:return Lf;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Uf;case 36289:case 36303:case 36311:case 36292:return Nf}}function Ff(a,t){a.uniform1fv(this.addr,t)}function Bf(a,t){const e=zn(t,this.size,2);a.uniform2fv(this.addr,e)}function Of(a,t){const e=zn(t,this.size,3);a.uniform3fv(this.addr,e)}function Gf(a,t){const e=zn(t,this.size,4);a.uniform4fv(this.addr,e)}function Hf(a,t){const e=zn(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Vf(a,t){const e=zn(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Wf(a,t){const e=zn(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function $f(a,t){a.uniform1iv(this.addr,t)}function Xf(a,t){a.uniform2iv(this.addr,t)}function jf(a,t){a.uniform3iv(this.addr,t)}function qf(a,t){a.uniform4iv(this.addr,t)}function Yf(a,t){a.uniform1uiv(this.addr,t)}function Zf(a,t){a.uniform2uiv(this.addr,t)}function Kf(a,t){a.uniform3uiv(this.addr,t)}function Jf(a,t){a.uniform4uiv(this.addr,t)}function Qf(a,t,e){const i=this.cache,n=t.length,s=ta(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Wl,s[o])}function tp(a,t,e){const i=this.cache,n=t.length,s=ta(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Xl,s[o])}function ep(a,t,e){const i=this.cache,n=t.length,s=ta(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||jl,s[o])}function ip(a,t,e){const i=this.cache,n=t.length,s=ta(e,n);_e(i,s)||(a.uniform1iv(this.addr,s),xe(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||$l,s[o])}function np(a){switch(a){case 5126:return Ff;case 35664:return Bf;case 35665:return Of;case 35666:return Gf;case 35674:return Hf;case 35675:return Vf;case 35676:return Wf;case 5124:case 35670:return $f;case 35667:case 35671:return Xf;case 35668:case 35672:return jf;case 35669:case 35673:return qf;case 5125:return Yf;case 36294:return Zf;case 36295:return Kf;case 36296:return Jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return ip}}class sp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zf(e.type)}}class ap{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=np(e.type)}}class op{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Fr(a,t){a.seq.push(t),a.map[t.id]=t}function rp(a,t,e){const i=a.name,n=i.length;for(Da.lastIndex=0;;){const s=Da.exec(i),o=Da.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Fr(e,c===void 0?new sp(r,a,t):new ap(r,a,t));break}else{let h=e.map[r];h===void 0&&(h=new op(r),Fr(e,h)),e=h}}}class Gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);rp(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Br(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const lp=37297;let cp=0;function dp(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Or=new zt;function hp(a){Yt._getMatrix(Or,Yt.workingColorSpace,a);const t=`mat3( ${Or.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(a)){case Js:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Gr(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+dp(a.getShaderSource(t),o)}else return n}function up(a,t){const e=hp(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fp(a,t){let e;switch(t){case Pc:e="Linear";break;case Dc:e="Reinhard";break;case Lc:e="Cineon";break;case gl:e="ACESFilmic";break;case Ic:e="AgX";break;case Uc:e="Neutral";break;case kc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cs=new F;function pp(){Yt.getLuminanceCoefficients(Cs);const a=Cs.x.toFixed(4),t=Cs.y.toFixed(4),e=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function gp(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vp(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function Yn(a){return a!==""}function Hr(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vr(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _p=/^[ \t]*#include +<([\w\d./]+)>/gm;function To(a){return a.replace(_p,Mp)}const xp=new Map;function Mp(a,t){let e=Gt[t];if(e===void 0){const i=xp.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return To(e)}const bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wr(a){return a.replace(bp,yp)}function yp(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function $r(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function Sp(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===fl?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ep(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Tn:case Cn:t="ENVMAP_TYPE_CUBE";break;case Ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wp(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Cn:t="ENVMAP_MODE_REFRACTION";break}return t}function Tp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case ml:t="ENVMAP_BLENDING_MULTIPLY";break;case Ac:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function Cp(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ap(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Sp(e),c=Ep(e),d=wp(e),h=Tp(e),u=Cp(e),f=mp(e),g=gp(s),v=n.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),p.length>0&&(p+=`
`)):(m=[$r(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),p=[$r(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,up("linearToOutputTexel",e.outputColorSpace),pp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yn).join(`
`)),o=To(o),o=Hr(o,e),o=Vr(o,e),r=To(r),r=Hr(r,e),r=Vr(r,e),o=Wr(o),r=Wr(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,b=M+p+r,P=Br(n,n.VERTEX_SHADER,x),T=Br(n,n.FRAGMENT_SHADER,b);n.attachShader(v,P),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(R){if(a.debug.checkShaderErrors){const N=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(P).trim(),X=n.getShaderInfoLog(T).trim();let j=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(j=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,P,T);else{const Z=Gr(n,P,"vertex"),G=Gr(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||X==="")&&(W=!1);W&&(R.diagnostics={runnable:j,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}n.deleteShader(P),n.deleteShader(T),D=new Gs(n,v),w=vp(n,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(v,lp)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let Rp=0;class Pp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Dp(t),e.set(t,i)),i}}class Dp{constructor(t){this.id=Rp++,this.code=t,this.usedTimes=0}}function Lp(a,t,e,i,n,s,o){const r=new Il,l=new Pp,c=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,R,N,B){const X=N.fog,j=B.geometry,W=w.isMeshStandardMaterial?N.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),G=Z&&Z.mapping===Ks?Z.image.height:null,tt=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=ot!==void 0?ot.length:0;let Ft=0;j.morphAttributes.position!==void 0&&(Ft=1),j.morphAttributes.normal!==void 0&&(Ft=2),j.morphAttributes.color!==void 0&&(Ft=3);let te,q,et,gt;if(tt){const ee=ti[tt];te=ee.vertexShader,q=ee.fragmentShader}else te=w.vertexShader,q=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),gt=l.getFragmentShaderID(w);const rt=a.getRenderTarget(),bt=a.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,Bt=B.isBatchedMesh===!0,At=!!w.map,wt=!!w.matcap,$t=!!Z,k=!!w.aoMap,Se=!!w.lightMap,Ht=!!w.bumpMap,Vt=!!w.normalMap,yt=!!w.displacementMap,ie=!!w.emissiveMap,Ct=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,O=w.clearcoat>0,K=w.dispersion>0,Q=w.iridescence>0,Y=w.sheen>0,St=w.transmission>0,ct=S&&!!w.anisotropyMap,ft=O&&!!w.clearcoatMap,qt=O&&!!w.clearcoatNormalMap,nt=O&&!!w.clearcoatRoughnessMap,pt=Q&&!!w.iridescenceMap,Dt=Q&&!!w.iridescenceThicknessMap,kt=Y&&!!w.sheenColorMap,mt=Y&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Ot=!!w.specularColorMap,ae=!!w.specularIntensityMap,L=St&&!!w.transmissionMap,lt=St&&!!w.thicknessMap,$=!!w.gradientMap,J=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Ut=!!w.extensions;let pe=Ni;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(pe=a.toneMapping);const we={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:q,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?a.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:In,alphaToCoverage:!!w.alphaToCoverage,map:At,matcap:wt,envMap:$t,envMapMode:$t&&Z.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:Se,bumpMap:Ht,normalMap:Vt,displacementMap:u&&yt,emissiveMap:ie,normalMapObjectSpace:Vt&&w.normalMapType===Bc,normalMapTangentSpace:Vt&&w.normalMapType===Al,metalnessMap:Ct,roughnessMap:C,anisotropy:S,anisotropyMap:ct,clearcoat:O,clearcoatMap:ft,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:K,iridescence:Q,iridescenceMap:pt,iridescenceThicknessMap:Dt,sheen:Y,sheenColorMap:kt,sheenRoughnessMap:mt,specularMap:jt,specularColorMap:Ot,specularIntensityMap:ae,transmission:St,transmissionMap:L,thicknessMap:lt,gradientMap:$,opaque:w.transparent===!1&&w.blending===bn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:At&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:Se&&v(w.lightMap.channel),bumpMapUv:Ht&&v(w.bumpMap.channel),normalMapUv:Vt&&v(w.normalMap.channel),displacementMapUv:yt&&v(w.displacementMap.channel),emissiveMapUv:ie&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:ft&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(w.sheenRoughnessMap.channel),specularMapUv:jt&&v(w.specularMap.channel),specularColorMapUv:Ot&&v(w.specularColorMap.channel),specularIntensityMapUv:ae&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:lt&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Vt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(At||J),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:pe,decodeVideoTexture:At&&w.map.isVideoTexture===!0&&Yt.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===re,flipSided:w.side===Ie,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(M(y,w),x(y,w),y.push(a.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),w.push(r.mask)}function b(w){const y=g[w.type];let R;if(y){const N=ti[y];R=pd.clone(N.uniforms)}else R=w.uniforms;return R}function P(w,y){let R;for(let N=0,B=d.length;N<B;N++){const X=d[N];if(X.cacheKey===y){R=X,++R.usedTimes;break}}return R===void 0&&(R=new Ap(a,y,w,s),d.push(R)),R}function T(w){if(--w.usedTimes===0){const y=d.indexOf(w);d[y]=d[d.length-1],d.pop(),w.destroy()}}function A(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:d,dispose:D}}function kp(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ip(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Xr(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function jr(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(h,u,f,g,v,m){let p=a[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},a[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function r(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(h,u,f,g,v,m){const p=o(h,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||Ip),i.length>1&&i.sort(u||Xr),n.length>1&&n.sort(u||Xr)}function d(){for(let h=t,u=a.length;h<u;h++){const f=a[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:d,sort:c}}function Up(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new jr,a.set(i,[o])):n>=s.length?(o=new jr,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function Np(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Wt};break;case"SpotLight":e={position:new F,direction:new F,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new F,halfWidth:new F,halfHeight:new F};break}return a[t.id]=e,e}}}function zp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Fp=0;function Bp(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Op(a){const t=new Np,e=zp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const n=new F,s=new fe,o=new fe;function r(c){let d=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,b=0,P=0,T=0,A=0;c.sort(Bp);for(let w=0,y=c.length;w<y;w++){const R=c[w],N=R.color,B=R.intensity,X=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=N.r*B,h+=N.g*B,u+=N.b*B;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],B);A++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=W,f++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=X,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[v]=W;const Z=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=Z.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=j,b++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Z=R.shadow,G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(B),W.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==x||D.numSpotShadows!==b||D.numSpotMaps!==P||D.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=b+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=x,D.numSpotShadows=b,D.numSpotMaps=P,D.numLightProbes=A,i.version=Fp++)}function l(c,d){let h=0,u=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const b=i.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),h++}else if(x.isSpotLight){const b=i.spot[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const b=i.point[u];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function qr(a){const t=new Op(a),e=[],i=[];function n(d){c.camera=d,e.length=0,i.length=0}function s(d){e.push(d)}function o(d){i.push(d)}function r(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Gp(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new qr(a),t.set(n,[r])):s>=o.length?(r=new qr(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class Hp extends Nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vp extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$p=`uniform sampler2D shadow_pass;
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
}`;function Xp(a,t,e){let i=new zo;const n=new Xt,s=new Xt,o=new me,r=new Hp({depthPacking:Fc}),l=new Vp,c={},d=e.maxTextureSize,h={[Fi]:Ie,[Ie]:Fi,[re]:re},u=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Wp,fragmentShader:$p}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let p=this.type;this.render=function(T,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=a.getRenderTarget(),y=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),N=a.state;N.setBlending(Ui),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==fi&&this.type===fi,X=p===fi&&this.type!==fi;for(let j=0,W=T.length;j<W;j++){const Z=T[j],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const tt=G.getFrameExtents();if(n.multiply(tt),s.copy(G.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(s.x=Math.floor(d/tt.x),n.x=s.x*tt.x,G.mapSize.x=s.x),n.y>d&&(s.y=Math.floor(d/tt.y),n.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||B===!0||X===!0){const vt=this.type!==fi?{minFilter:We,magFilter:We}:{};G.map!==null&&G.map.dispose(),G.map=new en(n.x,n.y,vt),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}a.setRenderTarget(G.map),a.clear();const ot=G.getViewportCount();for(let vt=0;vt<ot;vt++){const Ft=G.getViewport(vt);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),N.viewport(o),G.updateMatrices(Z,vt),i=G.getFrustum(),b(A,D,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===fi&&M(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(w,y,R)};function M(T,A){const D=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new en(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(A,null,D,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(A,null,D,f,v,null)}function x(T,A,D,w){let y=null;const R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:r,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=y.uuid,B=A.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let j=X[B];j===void 0&&(j=y.clone(),X[B]=j,A.addEventListener("dispose",P)),y=j}if(y.visible=A.visible,y.wireframe=A.wireframe,w===fi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=a.properties.get(y);N.light=D}return y}function b(T,A,D,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===fi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const B=t.update(T),X=T.material;if(Array.isArray(X)){const j=B.groups;for(let W=0,Z=j.length;W<Z;W++){const G=j[W],tt=X[G.materialIndex];if(tt&&tt.visible){const ot=x(T,tt,w,y);T.onBeforeShadow(a,T,A,D,B,ot,G),a.renderBufferDirect(D,null,B,ot,T,G),T.onAfterShadow(a,T,A,D,B,ot,G)}}}else if(X.visible){const j=x(T,X,w,y);T.onBeforeShadow(a,T,A,D,B,j,null),a.renderBufferDirect(D,null,B,j,T,null),T.onAfterShadow(a,T,A,D,B,j,null)}}const N=T.children;for(let B=0,X=N.length;B<X;B++)b(N[B],A,D,w,y)}function P(T){T.target.removeEventListener("dispose",P);for(const D in c){const w=c[D],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const jp={[Ha]:Va,[Wa]:ja,[$a]:qa,[wn]:Xa,[Va]:Ha,[ja]:Wa,[qa]:$a,[Xa]:wn};function qp(a,t){function e(){let L=!1;const lt=new me;let $=null;const J=new me(0,0,0,0);return{setMask:function(ut){$!==ut&&!L&&(a.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){L=ut},setClear:function(ut,dt,Ut,pe,we){we===!0&&(ut*=pe,dt*=pe,Ut*=pe),lt.set(ut,dt,Ut,pe),J.equals(lt)===!1&&(a.clearColor(ut,dt,Ut,pe),J.copy(lt))},reset:function(){L=!1,$=null,J.set(-1,0,0,0)}}}function i(){let L=!1,lt=!1,$=null,J=null,ut=null;return{setReversed:function(dt){if(lt!==dt){const Ut=t.get("EXT_clip_control");lt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const pe=ut;ut=null,this.setClear(pe)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?rt(a.DEPTH_TEST):bt(a.DEPTH_TEST)},setMask:function(dt){$!==dt&&!L&&(a.depthMask(dt),$=dt)},setFunc:function(dt){if(lt&&(dt=jp[dt]),J!==dt){switch(dt){case Ha:a.depthFunc(a.NEVER);break;case Va:a.depthFunc(a.ALWAYS);break;case Wa:a.depthFunc(a.LESS);break;case wn:a.depthFunc(a.LEQUAL);break;case $a:a.depthFunc(a.EQUAL);break;case Xa:a.depthFunc(a.GEQUAL);break;case ja:a.depthFunc(a.GREATER);break;case qa:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=dt}},setLocked:function(dt){L=dt},setClear:function(dt){ut!==dt&&(lt&&(dt=1-dt),a.clearDepth(dt),ut=dt)},reset:function(){L=!1,$=null,J=null,ut=null,lt=!1}}}function n(){let L=!1,lt=null,$=null,J=null,ut=null,dt=null,Ut=null,pe=null,we=null;return{setTest:function(ee){L||(ee?rt(a.STENCIL_TEST):bt(a.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!L&&(a.stencilMask(ee),lt=ee)},setFunc:function(ee,$e,oi){($!==ee||J!==$e||ut!==oi)&&(a.stencilFunc(ee,$e,oi),$=ee,J=$e,ut=oi)},setOp:function(ee,$e,oi){(dt!==ee||Ut!==$e||pe!==oi)&&(a.stencilOp(ee,$e,oi),dt=ee,Ut=$e,pe=oi)},setLocked:function(ee){L=ee},setClear:function(ee){we!==ee&&(a.clearStencil(ee),we=ee)},reset:function(){L=!1,lt=null,$=null,J=null,ut=null,dt=null,Ut=null,pe=null,we=null}}}const s=new e,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,b=null,P=null,T=null,A=new Wt(0,0,0),D=0,w=!1,y=null,R=null,N=null,B=null,X=null;const j=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=a.getParameter(a.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let tt=null,ot={};const vt=a.getParameter(a.SCISSOR_BOX),Ft=a.getParameter(a.VIEWPORT),te=new me().fromArray(vt),q=new me().fromArray(Ft);function et(L,lt,$,J){const ut=new Uint8Array(4),dt=a.createTexture();a.bindTexture(L,dt),a.texParameteri(L,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(L,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ut=0;Ut<$;Ut++)L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY?a.texImage3D(lt,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D(lt+Ut,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return dt}const gt={};gt[a.TEXTURE_2D]=et(a.TEXTURE_2D,a.TEXTURE_2D,1),gt[a.TEXTURE_CUBE_MAP]=et(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[a.TEXTURE_2D_ARRAY]=et(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),gt[a.TEXTURE_3D]=et(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),rt(a.DEPTH_TEST),o.setFunc(wn),Ht(!1),Vt(Jo),rt(a.CULL_FACE),k(Ui);function rt(L){d[L]!==!0&&(a.enable(L),d[L]=!0)}function bt(L){d[L]!==!1&&(a.disable(L),d[L]=!1)}function Tt(L,lt){return h[L]!==lt?(a.bindFramebuffer(L,lt),h[L]=lt,L===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=lt),L===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=lt),!0):!1}function Bt(L,lt){let $=f,J=!1;if(L){$=u.get(lt),$===void 0&&($=[],u.set(lt,$));const ut=L.textures;if($.length!==ut.length||$[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Ut=ut.length;dt<Ut;dt++)$[dt]=a.COLOR_ATTACHMENT0+dt;$.length=ut.length,J=!0}}else $[0]!==a.BACK&&($[0]=a.BACK,J=!0);J&&a.drawBuffers($)}function At(L){return g!==L?(a.useProgram(L),g=L,!0):!1}const wt={[Zi]:a.FUNC_ADD,[hc]:a.FUNC_SUBTRACT,[uc]:a.FUNC_REVERSE_SUBTRACT};wt[fc]=a.MIN,wt[pc]=a.MAX;const $t={[mc]:a.ZERO,[gc]:a.ONE,[vc]:a.SRC_COLOR,[Oa]:a.SRC_ALPHA,[Sc]:a.SRC_ALPHA_SATURATE,[bc]:a.DST_COLOR,[xc]:a.DST_ALPHA,[_c]:a.ONE_MINUS_SRC_COLOR,[Ga]:a.ONE_MINUS_SRC_ALPHA,[yc]:a.ONE_MINUS_DST_COLOR,[Mc]:a.ONE_MINUS_DST_ALPHA,[Ec]:a.CONSTANT_COLOR,[wc]:a.ONE_MINUS_CONSTANT_COLOR,[Tc]:a.CONSTANT_ALPHA,[Cc]:a.ONE_MINUS_CONSTANT_ALPHA};function k(L,lt,$,J,ut,dt,Ut,pe,we,ee){if(L===Ui){v===!0&&(bt(a.BLEND),v=!1);return}if(v===!1&&(rt(a.BLEND),v=!0),L!==dc){if(L!==m||ee!==w){if((p!==Zi||b!==Zi)&&(a.blendEquation(a.FUNC_ADD),p=Zi,b=Zi),ee)switch(L){case bn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFunc(a.ONE,a.ONE);break;case tr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case er:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case bn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Qo:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case tr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case er:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,x=null,P=null,T=null,A.set(0,0,0),D=0,m=L,w=ee}return}ut=ut||lt,dt=dt||$,Ut=Ut||J,(lt!==p||ut!==b)&&(a.blendEquationSeparate(wt[lt],wt[ut]),p=lt,b=ut),($!==M||J!==x||dt!==P||Ut!==T)&&(a.blendFuncSeparate($t[$],$t[J],$t[dt],$t[Ut]),M=$,x=J,P=dt,T=Ut),(pe.equals(A)===!1||we!==D)&&(a.blendColor(pe.r,pe.g,pe.b,we),A.copy(pe),D=we),m=L,w=!1}function Se(L,lt){L.side===re?bt(a.CULL_FACE):rt(a.CULL_FACE);let $=L.side===Ie;lt&&($=!$),Ht($),L.blending===bn&&L.transparent===!1?k(Ui):k(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;r.setTest(J),J&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(a.SAMPLE_ALPHA_TO_COVERAGE):bt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){y!==L&&(L?a.frontFace(a.CW):a.frontFace(a.CCW),y=L)}function Vt(L){L!==lc?(rt(a.CULL_FACE),L!==R&&(L===Jo?a.cullFace(a.BACK):L===cc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):bt(a.CULL_FACE),R=L}function yt(L){L!==N&&(W&&a.lineWidth(L),N=L)}function ie(L,lt,$){L?(rt(a.POLYGON_OFFSET_FILL),(B!==lt||X!==$)&&(a.polygonOffset(lt,$),B=lt,X=$)):bt(a.POLYGON_OFFSET_FILL)}function Ct(L){L?rt(a.SCISSOR_TEST):bt(a.SCISSOR_TEST)}function C(L){L===void 0&&(L=a.TEXTURE0+j-1),tt!==L&&(a.activeTexture(L),tt=L)}function S(L,lt,$){$===void 0&&(tt===null?$=a.TEXTURE0+j-1:$=tt);let J=ot[$];J===void 0&&(J={type:void 0,texture:void 0},ot[$]=J),(J.type!==L||J.texture!==lt)&&(tt!==$&&(a.activeTexture($),tt=$),a.bindTexture(L,lt||gt[L]),J.type=L,J.texture=lt)}function O(){const L=ot[tt];L!==void 0&&L.type!==void 0&&(a.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{a.texSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{a.texSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{a.texStorage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{a.texStorage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{a.texImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{a.texImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(L){te.equals(L)===!1&&(a.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function mt(L){q.equals(L)===!1&&(a.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function jt(L,lt){let $=c.get(lt);$===void 0&&($=new WeakMap,c.set(lt,$));let J=$.get(L);J===void 0&&(J=a.getUniformBlockIndex(lt,L.name),$.set(L,J))}function Ot(L,lt){const J=c.get(lt).get(L);l.get(lt)!==J&&(a.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function ae(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),d={},tt=null,ot={},h={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,b=null,P=null,T=null,A=new Wt(0,0,0),D=0,w=!1,y=null,R=null,N=null,B=null,X=null,te.set(0,0,a.canvas.width,a.canvas.height),q.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:rt,disable:bt,bindFramebuffer:Tt,drawBuffers:Bt,useProgram:At,setBlending:k,setMaterial:Se,setFlipSided:Ht,setCullFace:Vt,setLineWidth:yt,setPolygonOffset:ie,setScissorTest:Ct,activeTexture:C,bindTexture:S,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:pt,texImage3D:Dt,updateUBOMapping:jt,uniformBlockBinding:Ot,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:kt,viewport:mt,reset:ae}}function Yr(a,t,e,i){const n=Yp(i);switch(e){case bl:return a*t;case Sl:return a*t;case El:return a*t*2;case wl:return a*t/n.components*n.byteLength;case Io:return a*t/n.components*n.byteLength;case Tl:return a*t*2/n.components*n.byteLength;case Uo:return a*t*2/n.components*n.byteLength;case yl:return a*t*3/n.components*n.byteLength;case Je:return a*t*4/n.components*n.byteLength;case No:return a*t*4/n.components*n.byteLength;case Ns:case zs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Bs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(a,16)*Math.max(t,8)/4;case Ja:case to:return Math.max(a,8)*Math.max(t,8)/2;case io:case no:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case so:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case ho:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case uo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Os:case Mo:case bo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Cl:case yo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case So:case Eo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(a){switch(a){case yi:case _l:return{byteLength:1,components:1};case Jn:case xl:case ts:return{byteLength:2,components:1};case Lo:case ko:return{byteLength:2,components:4};case tn:case Do:case vi:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function Zp(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Ws("canvas")}function v(C,S,O){let K=1;const Q=Ct(C);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(K*Q.width),St=Math.floor(K*Q.height);h===void 0&&(h=g(Y,St));const ct=S?g(Y,St):h;return ct.width=Y,ct.height=St,ct.getContext("2d").drawImage(C,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+St+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){a.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(C,S,O,K,Q=!1){if(C!==null){if(a[C]!==void 0)return a[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===a.RED&&(O===a.FLOAT&&(Y=a.R32F),O===a.HALF_FLOAT&&(Y=a.R16F),O===a.UNSIGNED_BYTE&&(Y=a.R8)),S===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.R8UI),O===a.UNSIGNED_SHORT&&(Y=a.R16UI),O===a.UNSIGNED_INT&&(Y=a.R32UI),O===a.BYTE&&(Y=a.R8I),O===a.SHORT&&(Y=a.R16I),O===a.INT&&(Y=a.R32I)),S===a.RG&&(O===a.FLOAT&&(Y=a.RG32F),O===a.HALF_FLOAT&&(Y=a.RG16F),O===a.UNSIGNED_BYTE&&(Y=a.RG8)),S===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RG8UI),O===a.UNSIGNED_SHORT&&(Y=a.RG16UI),O===a.UNSIGNED_INT&&(Y=a.RG32UI),O===a.BYTE&&(Y=a.RG8I),O===a.SHORT&&(Y=a.RG16I),O===a.INT&&(Y=a.RG32I)),S===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),O===a.UNSIGNED_INT&&(Y=a.RGB32UI),O===a.BYTE&&(Y=a.RGB8I),O===a.SHORT&&(Y=a.RGB16I),O===a.INT&&(Y=a.RGB32I)),S===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),O===a.UNSIGNED_INT&&(Y=a.RGBA32UI),O===a.BYTE&&(Y=a.RGBA8I),O===a.SHORT&&(Y=a.RGBA16I),O===a.INT&&(Y=a.RGBA32I)),S===a.RGB&&O===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),S===a.RGBA){const St=Q?Js:Yt.getTransfer(K);O===a.FLOAT&&(Y=a.RGBA32F),O===a.HALF_FLOAT&&(Y=a.RGBA16F),O===a.UNSIGNED_BYTE&&(Y=St===ne?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(C,S){let O;return C?S===null||S===tn||S===An?O=a.DEPTH24_STENCIL8:S===vi?O=a.DEPTH32F_STENCIL8:S===Jn&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===tn||S===An?O=a.DEPTH_COMPONENT24:S===vi?O=a.DEPTH_COMPONENT32F:S===Jn&&(O=a.DEPTH_COMPONENT16),O}function P(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==Ke?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){const S=C.target;S.removeEventListener("dispose",T),D(S),S.isVideoTexture&&d.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),y(S)}function D(C){const S=i.get(C);if(S.__webglInit===void 0)return;const O=C.source,K=u.get(O);if(K){const Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(C),Object.keys(K).length===0&&u.delete(O)}i.remove(C)}function w(C){const S=i.get(C);a.deleteTexture(S.__webglTexture);const O=C.source,K=u.get(O);delete K[S.__cacheKey],o.memory.textures--}function y(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)a.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else a.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)a.deleteFramebuffer(S.__webglFramebuffer[K]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=C.textures;for(let K=0,Q=O.length;K<Q;K++){const Y=i.get(O[K]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[K])}i.remove(C)}let R=0;function N(){R=0}function B(){const C=R;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),R+=1,C}function X(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function j(C,S){const O=i.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,S);return}}e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+S)}function W(C,S){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,S);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+S)}function Z(C,S){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,S);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+S)}function G(C,S){const O=i.get(C);if(C.version>0&&O.__version!==C.version){et(O,C,S);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+S)}const tt={[Kn]:a.REPEAT,[gi]:a.CLAMP_TO_EDGE,[Ka]:a.MIRRORED_REPEAT},ot={[We]:a.NEAREST,[Nc]:a.NEAREST_MIPMAP_NEAREST,[rs]:a.NEAREST_MIPMAP_LINEAR,[Ke]:a.LINEAR,[na]:a.LINEAR_MIPMAP_NEAREST,[ki]:a.LINEAR_MIPMAP_LINEAR},vt={[Oc]:a.NEVER,[Xc]:a.ALWAYS,[Gc]:a.LESS,[Rl]:a.LEQUAL,[Hc]:a.EQUAL,[$c]:a.GEQUAL,[Vc]:a.GREATER,[Wc]:a.NOTEQUAL};function Ft(C,S){if(S.type===vi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ke||S.magFilter===na||S.magFilter===rs||S.magFilter===ki||S.minFilter===Ke||S.minFilter===na||S.minFilter===rs||S.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(C,a.TEXTURE_WRAP_S,tt[S.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,tt[S.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,tt[S.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,ot[S.magFilter]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==rs&&S.minFilter!==ki||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function te(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));const K=S.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Y=X(S);if(Y!==C.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[Y].usedTimes++;const St=Q[C.__cacheKey];St!==void 0&&(Q[C.__cacheKey].usedTimes--,St.usedTimes===0&&w(S)),C.__cacheKey=Y,C.__webglTexture=Q[Y].texture}return O}function q(C,S,O){let K=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=a.TEXTURE_3D);const Q=te(C,S),Y=S.source;e.bindTexture(K,C.__webglTexture,a.TEXTURE0+O);const St=i.get(Y);if(Y.version!==St.__version||Q===!0){e.activeTexture(a.TEXTURE0+O);const ct=Yt.getPrimaries(Yt.workingColorSpace),ft=S.colorSpace===pi?null:Yt.getPrimaries(S.colorSpace),qt=S.colorSpace===pi||ct===ft?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(S.image,!1,n.maxTextureSize);nt=ie(S,nt);const pt=s.convert(S.format,S.colorSpace),Dt=s.convert(S.type);let kt=x(S.internalFormat,pt,Dt,S.colorSpace,S.isVideoTexture);Ft(K,S);let mt;const jt=S.mipmaps,Ot=S.isVideoTexture!==!0,ae=St.__version===void 0||Q===!0,L=Y.dataReady,lt=P(S,nt);if(S.isDepthTexture)kt=b(S.format===Rn,S.type),ae&&(Ot?e.texStorage2D(a.TEXTURE_2D,1,kt,nt.width,nt.height):e.texImage2D(a.TEXTURE_2D,0,kt,nt.width,nt.height,0,pt,Dt,null));else if(S.isDataTexture)if(jt.length>0){Ot&&ae&&e.texStorage2D(a.TEXTURE_2D,lt,kt,jt[0].width,jt[0].height);for(let $=0,J=jt.length;$<J;$++)mt=jt[$],Ot?L&&e.texSubImage2D(a.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,Dt,mt.data):e.texImage2D(a.TEXTURE_2D,$,kt,mt.width,mt.height,0,pt,Dt,mt.data);S.generateMipmaps=!1}else Ot?(ae&&e.texStorage2D(a.TEXTURE_2D,lt,kt,nt.width,nt.height),L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,nt.width,nt.height,pt,Dt,nt.data)):e.texImage2D(a.TEXTURE_2D,0,kt,nt.width,nt.height,0,pt,Dt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ot&&ae&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,kt,jt[0].width,jt[0].height,nt.depth);for(let $=0,J=jt.length;$<J;$++)if(mt=jt[$],S.format!==Je)if(pt!==null)if(Ot){if(L)if(S.layerUpdates.size>0){const ut=Yr(mt.width,mt.height,S.format,S.type);for(const dt of S.layerUpdates){const Ut=mt.data.subarray(dt*ut/mt.data.BYTES_PER_ELEMENT,(dt+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,dt,mt.width,mt.height,1,pt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,nt.depth,pt,mt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,$,kt,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,mt.width,mt.height,nt.depth,pt,Dt,mt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,$,kt,mt.width,mt.height,nt.depth,0,pt,Dt,mt.data)}else{Ot&&ae&&e.texStorage2D(a.TEXTURE_2D,lt,kt,jt[0].width,jt[0].height);for(let $=0,J=jt.length;$<J;$++)mt=jt[$],S.format!==Je?pt!==null?Ot?L&&e.compressedTexSubImage2D(a.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(a.TEXTURE_2D,$,kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(a.TEXTURE_2D,$,0,0,mt.width,mt.height,pt,Dt,mt.data):e.texImage2D(a.TEXTURE_2D,$,kt,mt.width,mt.height,0,pt,Dt,mt.data)}else if(S.isDataArrayTexture)if(Ot){if(ae&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,kt,nt.width,nt.height,nt.depth),L)if(S.layerUpdates.size>0){const $=Yr(nt.width,nt.height,S.format,S.type);for(const J of S.layerUpdates){const ut=nt.data.subarray(J*$/nt.data.BYTES_PER_ELEMENT,(J+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,pt,Dt,ut)}S.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Dt,nt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,kt,nt.width,nt.height,nt.depth,0,pt,Dt,nt.data);else if(S.isData3DTexture)Ot?(ae&&e.texStorage3D(a.TEXTURE_3D,lt,kt,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Dt,nt.data)):e.texImage3D(a.TEXTURE_3D,0,kt,nt.width,nt.height,nt.depth,0,pt,Dt,nt.data);else if(S.isFramebufferTexture){if(ae)if(Ot)e.texStorage2D(a.TEXTURE_2D,lt,kt,nt.width,nt.height);else{let $=nt.width,J=nt.height;for(let ut=0;ut<lt;ut++)e.texImage2D(a.TEXTURE_2D,ut,kt,$,J,0,pt,Dt,null),$>>=1,J>>=1}}else if(jt.length>0){if(Ot&&ae){const $=Ct(jt[0]);e.texStorage2D(a.TEXTURE_2D,lt,kt,$.width,$.height)}for(let $=0,J=jt.length;$<J;$++)mt=jt[$],Ot?L&&e.texSubImage2D(a.TEXTURE_2D,$,0,0,pt,Dt,mt):e.texImage2D(a.TEXTURE_2D,$,kt,pt,Dt,mt);S.generateMipmaps=!1}else if(Ot){if(ae){const $=Ct(nt);e.texStorage2D(a.TEXTURE_2D,lt,kt,$.width,$.height)}L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,Dt,nt)}else e.texImage2D(a.TEXTURE_2D,0,kt,pt,Dt,nt);m(S)&&p(K),St.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function et(C,S,O){if(S.image.length!==6)return;const K=te(C,S),Q=S.source;e.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+O);const Y=i.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(a.TEXTURE0+O);const St=Yt.getPrimaries(Yt.workingColorSpace),ct=S.colorSpace===pi?null:Yt.getPrimaries(S.colorSpace),ft=S.colorSpace===pi||St===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!qt&&!nt?pt[J]=v(S.image[J],!0,n.maxCubemapSize):pt[J]=nt?S.image[J].image:S.image[J],pt[J]=ie(S,pt[J]);const Dt=pt[0],kt=s.convert(S.format,S.colorSpace),mt=s.convert(S.type),jt=x(S.internalFormat,kt,mt,S.colorSpace),Ot=S.isVideoTexture!==!0,ae=Y.__version===void 0||K===!0,L=Q.dataReady;let lt=P(S,Dt);Ft(a.TEXTURE_CUBE_MAP,S);let $;if(qt){Ot&&ae&&e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,Dt.width,Dt.height);for(let J=0;J<6;J++){$=pt[J].mipmaps;for(let ut=0;ut<$.length;ut++){const dt=$[ut];S.format!==Je?kt!==null?Ot?L&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,kt,dt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,kt,mt,dt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,dt.width,dt.height,0,kt,mt,dt.data)}}}else{if($=S.mipmaps,Ot&&ae){$.length>0&&lt++;const J=Ct(pt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,kt,mt,pt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,pt[J].width,pt[J].height,0,kt,mt,pt[J].data);for(let ut=0;ut<$.length;ut++){const Ut=$[ut].image[J].image;Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Ut.width,Ut.height,kt,mt,Ut.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,Ut.width,Ut.height,0,kt,mt,Ut.data)}}else{Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,kt,mt,pt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,kt,mt,pt[J]);for(let ut=0;ut<$.length;ut++){const dt=$[ut];Ot?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,kt,mt,dt.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,kt,mt,dt.image[J])}}}m(S)&&p(a.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function gt(C,S,O,K,Q,Y){const St=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),ft=x(O.internalFormat,St,ct,O.colorSpace),qt=i.get(S),nt=i.get(O);if(nt.__renderTarget=S,!qt.__hasExternalTextures){const pt=Math.max(1,S.width>>Y),Dt=Math.max(1,S.height>>Y);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,ft,pt,Dt,S.depth,0,St,ct,null):e.texImage2D(Q,Y,ft,pt,Dt,0,St,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,C),Vt(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,Q,nt.__webglTexture,0,Ht(S)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,Q,nt.__webglTexture,Y),e.bindFramebuffer(a.FRAMEBUFFER,null)}function rt(C,S,O){if(a.bindRenderbuffer(a.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=b(S.stencilBuffer,Q),St=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Ht(S);Vt(S)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,Y,S.width,S.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,Y,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,Y,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,St,a.RENDERBUFFER,C)}else{const K=S.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],St=s.convert(Y.format,Y.colorSpace),ct=s.convert(Y.type),ft=x(Y.internalFormat,St,ct,Y.colorSpace),qt=Ht(S);O&&Vt(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,qt,ft,S.width,S.height):Vt(S)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,qt,ft,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,ft,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function bt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const Q=K.__webglTexture,Y=Ht(S);if(S.depthTexture.format===yn)Vt(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Rn)Vt(S)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Tt(C){const S=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");bt(S.__webglFramebuffer,C)}else if(O){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=a.createRenderbuffer(),rt(S.__webglDepthbuffer[K],C,!1);else{const Q=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),rt(S.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,Q)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Bt(C,S,O){const K=i.get(C);S!==void 0&&gt(K.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&Tt(C)}function At(C){const S=C.texture,O=i.get(C),K=i.get(S);C.addEventListener("dispose",A);const Q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=S.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let ft=0;ft<S.mipmaps.length;ft++)O.__webglFramebuffer[ct][ft]=a.createFramebuffer()}else O.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)O.__webglFramebuffer[ct]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(St)for(let ct=0,ft=Q.length;ct<ft;ct++){const qt=i.get(Q[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=a.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const ft=Q[ct];O.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const qt=s.convert(ft.format,ft.colorSpace),nt=s.convert(ft.type),pt=x(ft.internalFormat,qt,nt,ft.colorSpace,C.isXRRenderTarget===!0),Dt=Ht(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,Dt,pt,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){e.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),Ft(a.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)gt(O.__webglFramebuffer[ct][ft],C,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else gt(O.__webglFramebuffer[ct],C,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,ft=Q.length;ct<ft;ct++){const qt=Q[ct],nt=i.get(qt);e.bindTexture(a.TEXTURE_2D,nt.__webglTexture),Ft(a.TEXTURE_2D,qt),gt(O.__webglFramebuffer,C,qt,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,0),m(qt)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),Ft(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)gt(O.__webglFramebuffer[ft],C,S,a.COLOR_ATTACHMENT0,ct,ft);else gt(O.__webglFramebuffer,C,S,a.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}C.depthBuffer&&Tt(C)}function wt(C){const S=C.textures;for(let O=0,K=S.length;O<K;O++){const Q=S[O];if(m(Q)){const Y=M(C),St=i.get(Q).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}const $t=[],k=[];function Se(C){if(C.samples>0){if(Vt(C)===!1){const S=C.textures,O=C.width,K=C.height;let Q=a.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,St=i.get(C),ct=S.length>1;if(ct)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(a.FRAMEBUFFER,St.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,St.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);const qt=i.get(S[ft]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,qt,0)}a.blitFramebuffer(0,0,O,K,0,0,O,K,Q,a.NEAREST),l===!0&&($t.length=0,k.length=0,$t.push(a.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&($t.push(Y),k.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(a.FRAMEBUFFER,St.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.RENDERBUFFER,St.__webglColorRenderbuffer[ft]);const qt=i.get(S[ft]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,St.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.TEXTURE_2D,qt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Ht(C){return Math.min(n.maxSamples,C.samples)}function Vt(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function yt(C){const S=o.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function ie(C,S){const O=C.colorSpace,K=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==In&&O!==pi&&(Yt.getTransfer(O)===ne?(K!==Je||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function Kp(a,t){function e(i,n=pi){let s;const o=Yt.getTransfer(n);if(i===yi)return a.UNSIGNED_BYTE;if(i===Lo)return a.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===_l)return a.BYTE;if(i===xl)return a.SHORT;if(i===Jn)return a.UNSIGNED_SHORT;if(i===Do)return a.INT;if(i===tn)return a.UNSIGNED_INT;if(i===vi)return a.FLOAT;if(i===ts)return a.HALF_FLOAT;if(i===bl)return a.ALPHA;if(i===yl)return a.RGB;if(i===Je)return a.RGBA;if(i===Sl)return a.LUMINANCE;if(i===El)return a.LUMINANCE_ALPHA;if(i===yn)return a.DEPTH_COMPONENT;if(i===Rn)return a.DEPTH_STENCIL;if(i===wl)return a.RED;if(i===Io)return a.RED_INTEGER;if(i===Tl)return a.RG;if(i===Uo)return a.RG_INTEGER;if(i===No)return a.RGBA_INTEGER;if(i===Ns||i===zs||i===Fs||i===Bs)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Qa||i===to||i===eo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===to)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===io||i===no||i===so)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===io||i===no)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===so)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ao||i===oo||i===ro||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ao)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===co)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ho)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===po)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===go)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Os||i===Mo||i===bo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Os)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===yo||i===So||i===Eo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Os)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}class Jp extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`;class im{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Re,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Bi({vertexShader:tm,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nm extends Un{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const v=new im,m=e.getContextAttributes();let p=null,M=null;const x=[],b=[],P=new Xt;let T=null;const A=new He;A.viewport=new me;const D=new He;D.viewport=new me;const w=[A,D],y=new Jp;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=x[q];return et===void 0&&(et=new La,x[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=x[q];return et===void 0&&(et=new La,x[q]=et),et.getGripSpace()},this.getHand=function(q){let et=x[q];return et===void 0&&(et=new La,x[q]=et),et.getHandSpace()};function B(q){const et=b.indexOf(q.inputSource);if(et===-1)return;const gt=x[et];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||o),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",j);for(let q=0;q<x.length;q++){const et=b[q];et!==null&&(b[q]=null,x[q].disconnect(et))}R=null,N=null,v.reset(),t.setRenderTarget(p),f=null,u=null,h=null,n=null,M=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new en(f.framebufferWidth,f.framebufferHeight,{format:Je,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,gt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Rn:yn,gt=m.stencil?An:tn);const bt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=new XRWebGLBinding(n,e),u=h.createProjectionLayer(bt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new en(u.textureWidth,u.textureHeight,{format:Je,type:yi,depthTexture:new Vl(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),te.setContext(n),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(q){for(let et=0;et<q.removed.length;et++){const gt=q.removed[et],rt=b.indexOf(gt);rt>=0&&(b[rt]=null,x[rt].disconnect(gt))}for(let et=0;et<q.added.length;et++){const gt=q.added[et];let rt=b.indexOf(gt);if(rt===-1){for(let Tt=0;Tt<x.length;Tt++)if(Tt>=b.length){b.push(gt),rt=Tt;break}else if(b[Tt]===null){b[Tt]=gt,rt=Tt;break}if(rt===-1)break}const bt=x[rt];bt&&bt.connect(gt)}}const W=new F,Z=new F;function G(q,et,gt){W.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);const rt=W.distanceTo(Z),bt=et.projectionMatrix.elements,Tt=gt.projectionMatrix.elements,Bt=bt[14]/(bt[10]-1),At=bt[14]/(bt[10]+1),wt=(bt[9]+1)/bt[5],$t=(bt[9]-1)/bt[5],k=(bt[8]-1)/bt[0],Se=(Tt[8]+1)/Tt[0],Ht=Bt*k,Vt=Bt*Se,yt=rt/(-k+Se),ie=yt*-k;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ie),q.translateZ(yt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),bt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ct=Bt+yt,C=At+yt,S=Ht-ie,O=Vt+(rt-ie),K=wt*At/C*Ct,Q=$t*At/C*Ct;q.projectionMatrix.makePerspective(S,O,K,Q,Ct,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let et=q.near,gt=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),y.near=D.near=A.near=et,y.far=D.far=A.far=gt,(R!==y.near||N!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,N=y.far),A.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|D.layers.mask;const rt=q.parent,bt=y.cameras;tt(y,rt);for(let Tt=0;Tt<bt.length;Tt++)tt(bt[Tt],rt);bt.length===2?G(y,A,D):y.projectionMatrix.copy(A.projectionMatrix),ot(q,y,rt)};function ot(q,et,gt){gt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let vt=null;function Ft(q,et){if(d=et.getViewerPose(c||o),g=et,d!==null){const gt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let rt=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Tt=0;Tt<gt.length;Tt++){const Bt=gt[Tt];let At=null;if(f!==null)At=f.getViewport(Bt);else{const $t=h.getViewSubImage(u,Bt);At=$t.viewport,Tt===0&&(t.setRenderTargetTextures(M,$t.colorTexture,u.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(M))}let wt=w[Tt];wt===void 0&&(wt=new He,wt.layers.enable(Tt),wt.viewport=new me,w[Tt]=wt),wt.matrix.fromArray(Bt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Bt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(At.x,At.y,At.width,At.height),Tt===0&&(y.matrix.copy(wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(wt)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Tt=h.getDepthInformation(gt[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,n.renderState)}}for(let gt=0;gt<x.length;gt++){const rt=b[gt],bt=x[gt];rt!==null&&bt!==void 0&&bt.update(rt,et,c||o)}vt&&vt(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const te=new Gl;te.setAnimationLoop(Ft),this.setAnimationLoop=function(q){vt=q},this.dispose=function(){}}}const ji=new ai,sm=new fe;function am(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fl(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,b=M.envMapRotation;x&&(m.envMap.value=x,ji.copy(b),ji.x*=-1,ji.y*=-1,ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(ji)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function om(a,t,e,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const b=x.program;i.uniformBlockBinding(M,b)}function c(M,x){let b=n[M.id];b===void 0&&(g(M),b=d(M),n[M.id]=b,M.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(M,P);const T=t.render.frame;s[M.id]!==T&&(u(M),s[M.id]=T)}function d(M){const x=h();M.__bindingPointIndex=x;const b=a.createBuffer(),P=M.__size,T=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,b),a.bufferData(a.UNIFORM_BUFFER,P,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,b),b}function h(){for(let M=0;M<r;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=n[M.id],b=M.uniforms,P=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let T=0,A=b.length;T<A;T++){const D=Array.isArray(b[T])?b[T]:[b[T]];for(let w=0,y=D.length;w<y;w++){const R=D[w];if(f(R,T,w,P)===!0){const N=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let j=0;j<B.length;j++){const W=B[j],Z=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,a.bufferSubData(a.UNIFORM_BUFFER,N+X,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,N,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,x,b,P){const T=M.value,A=x+"_"+b;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{const D=P[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return P[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const x=M.uniforms;let b=0;const P=16;for(let A=0,D=x.length;A<D;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,R=w.length;y<R;y++){const N=w[y],B=Array.isArray(N.value)?N.value:[N.value];for(let X=0,j=B.length;X<j;X++){const W=B[X],Z=v(W),G=b%P,tt=G%Z.boundary,ot=G+tt;b+=tt,ot!==0&&P-ot<Z.storage&&(b+=P-ot),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=Z.storage}}}const T=b%P;return T>0&&(b+=P-T),M.__size=b,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),a.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const M in n)a.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class rm{constructor(t={}){const{canvas:e=qc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Ni,this.toneMappingExposure=1;const b=this;let P=!1,T=0,A=0,D=null,w=-1,y=null;const R=new me,N=new me;let B=null;const X=new Wt(0);let j=0,W=e.width,Z=e.height,G=1,tt=null,ot=null;const vt=new me(0,0,W,Z),Ft=new me(0,0,W,Z);let te=!1;const q=new zo;let et=!1,gt=!1;const rt=new fe,bt=new fe,Tt=new F,Bt=new me,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function $t(){return D===null?G:1}let k=i;function Se(E,I){return e.getContext(E,I)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Po}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),k===null){const I="webgl2";if(k=Se(I,E),k===null)throw Se(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Vt,yt,ie,Ct,C,S,O,K,Q,Y,St,ct,ft,qt,nt,pt,Dt,kt,mt,jt,Ot,ae,L;function lt(){Ht=new uf(k),Ht.init(),Ot=new Kp(k,Ht),Vt=new of(k,Ht,t,Ot),yt=new qp(k,Ht),Vt.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),ie=new mf(k),Ct=new kp,C=new Zp(k,Ht,yt,Ct,Vt,Ot,ie),S=new lf(b),O=new hf(b),K=new bd(k),ae=new sf(k,K),Q=new ff(k,K,ie,ae),Y=new vf(k,Q,K,ie),kt=new gf(k,Vt,C),nt=new rf(Ct),St=new Lp(b,S,O,Ht,Vt,ae,nt),ct=new am(b,Ct),ft=new Up,qt=new Gp(Ht),Dt=new nf(b,S,O,yt,Y,f,l),pt=new Xp(b,Y,Vt),L=new om(k,ie,Vt,yt),mt=new af(k,Ht,ie),jt=new pf(k,Ht,ie),ie.programs=St.programs,b.capabilities=Vt,b.extensions=Ht,b.properties=Ct,b.renderLists=ft,b.shadowMap=pt,b.state=yt,b.info=ie}lt();const $=new nm(b,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,Z,!1))},this.getSize=function(E){return E.set(W,Z)},this.setSize=function(E,I,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Z=I,e.width=Math.floor(E*G),e.height=Math.floor(I*G),H===!0&&(e.style.width=E+"px",e.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(E,I,H){W=E,Z=I,G=H,e.width=Math.floor(E*H),e.height=Math.floor(I*H),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,I,H,V){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,I,H,V),yt.viewport(R.copy(vt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,I,H,V){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,I,H,V),yt.scissor(N.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){yt.setScissorTest(te=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(E=!0,I=!0,H=!0){let V=0;if(E){let U=!1;if(D!==null){const st=D.texture.format;U=st===No||st===Uo||st===Io}if(U){const st=D.texture.type,ht=st===yi||st===tn||st===Jn||st===An||st===Lo||st===ko,_t=Dt.getClearColor(),xt=Dt.getClearAlpha(),It=_t.r,Nt=_t.g,Mt=_t.b;ht?(g[0]=It,g[1]=Nt,g[2]=Mt,g[3]=xt,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=It,v[1]=Nt,v[2]=Mt,v[3]=xt,k.clearBufferiv(k.COLOR,0,v))}else V|=k.COLOR_BUFFER_BIT}I&&(V|=k.DEPTH_BUFFER_BIT),H&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ft.dispose(),qt.dispose(),Ct.dispose(),S.dispose(),O.dispose(),Y.dispose(),ae.dispose(),L.dispose(),St.dispose(),$.dispose(),$.removeEventListener("sessionstart",Wo),$.removeEventListener("sessionend",$o),Gi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=ie.autoReset,I=pt.enabled,H=pt.autoUpdate,V=pt.needsUpdate,U=pt.type;lt(),ie.autoReset=E,pt.enabled=I,pt.autoUpdate=H,pt.needsUpdate=V,pt.type=U}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){const I=E.target;I.removeEventListener("dispose",Ut),pe(I)}function pe(E){we(E),Ct.remove(E)}function we(E){const I=Ct.get(E).programs;I!==void 0&&(I.forEach(function(H){St.releaseProgram(H)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,H,V,U,st){I===null&&(I=At);const ht=U.isMesh&&U.matrixWorld.determinant()<0,_t=nc(E,I,H,V,U);yt.setMaterial(V,ht);let xt=H.index,It=1;if(V.wireframe===!0){if(xt=Q.getWireframeAttribute(H),xt===void 0)return;It=2}const Nt=H.drawRange,Mt=H.attributes.position;let Zt=Nt.start*It,oe=(Nt.start+Nt.count)*It;st!==null&&(Zt=Math.max(Zt,st.start*It),oe=Math.min(oe,(st.start+st.count)*It)),xt!==null?(Zt=Math.max(Zt,0),oe=Math.min(oe,xt.count)):Mt!=null&&(Zt=Math.max(Zt,0),oe=Math.min(oe,Mt.count));const ce=oe-Zt;if(ce<0||ce===1/0)return;ae.setup(U,V,_t,H,xt);let De,Kt=mt;if(xt!==null&&(De=K.get(xt),Kt=jt,Kt.setIndex(De)),U.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*$t()),Kt.setMode(k.LINES)):Kt.setMode(k.TRIANGLES);else if(U.isLine){let Et=V.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*$t()),U.isLineSegments?Kt.setMode(k.LINES):U.isLineLoop?Kt.setMode(k.LINE_LOOP):Kt.setMode(k.LINE_STRIP)}else U.isPoints?Kt.setMode(k.POINTS):U.isSprite&&Kt.setMode(k.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Kt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Et=U._multiDrawStarts,ri=U._multiDrawCounts,Jt=U._multiDrawCount,Xe=xt?K.get(xt).bytesPerElement:1,sn=Ct.get(V).currentProgram.getUniforms();for(let Ue=0;Ue<Jt;Ue++)sn.setValue(k,"_gl_DrawID",Ue),Kt.render(Et[Ue]/Xe,ri[Ue])}else if(U.isInstancedMesh)Kt.renderInstances(Zt,ce,U.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ri=Math.min(H.instanceCount,Et);Kt.renderInstances(Zt,ce,ri)}else Kt.render(Zt,ce)};function ee(E,I,H){E.transparent===!0&&E.side===re&&E.forceSinglePass===!1?(E.side=Ie,E.needsUpdate=!0,os(E,I,H),E.side=Fi,E.needsUpdate=!0,os(E,I,H),E.side=re):os(E,I,H)}this.compile=function(E,I,H=null){H===null&&(H=E),p=qt.get(H),p.init(I),x.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==H&&E.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const V=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const st=U.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){const _t=st[ht];ee(_t,H,U),V.add(_t)}else ee(st,H,U),V.add(st)}),x.pop(),p=null,V},this.compileAsync=function(E,I,H=null){const V=this.compile(E,I,H);return new Promise(U=>{function st(){if(V.forEach(function(ht){Ct.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){U(E);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let $e=null;function oi(E){$e&&$e(E)}function Wo(){Gi.stop()}function $o(){Gi.start()}const Gi=new Gl;Gi.setAnimationLoop(oi),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(E){$e=E,$.setAnimationLoop(E),E===null?Gi.stop():Gi.start()},$.addEventListener("sessionstart",Wo),$.addEventListener("sessionend",$o),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(I),I=$.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,I,D),p=qt.get(E,x.length),p.init(I),x.push(p),bt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),q.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,gt),m=ft.get(E,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const st=b.xr.getDepthSensingMesh();st!==null&&ia(st,I,-1/0,b.sortObjects)}ia(E,I,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(tt,ot),wt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,wt&&Dt.addToRenderList(m,E),this.info.render.frame++,et===!0&&nt.beginShadows();const H=p.state.shadowsArray;pt.render(H,E,I),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,U=m.transmissive;if(p.setupLights(),I.isArrayCamera){const st=I.cameras;if(U.length>0)for(let ht=0,_t=st.length;ht<_t;ht++){const xt=st[ht];jo(V,U,E,xt)}wt&&Dt.render(E);for(let ht=0,_t=st.length;ht<_t;ht++){const xt=st[ht];Xo(m,E,xt,xt.viewport)}}else U.length>0&&jo(V,U,E,I),wt&&Dt.render(E),Xo(m,E,I);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(b,E,I),ae.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],et===!0&&nt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ia(E,I,H,V){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){V&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const ht=Y.update(E),_t=E.material;_t.visible&&m.push(E,ht,_t,H,Bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const ht=Y.update(E),_t=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Bt.copy(ht.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(_t)){const xt=ht.groups;for(let It=0,Nt=xt.length;It<Nt;It++){const Mt=xt[It],Zt=_t[Mt.materialIndex];Zt&&Zt.visible&&m.push(E,ht,Zt,H,Bt.z,Mt)}}else _t.visible&&m.push(E,ht,_t,H,Bt.z,null)}}const st=E.children;for(let ht=0,_t=st.length;ht<_t;ht++)ia(st[ht],I,H,V)}function Xo(E,I,H,V){const U=E.opaque,st=E.transmissive,ht=E.transparent;p.setupLightsView(H),et===!0&&nt.setGlobalState(b.clippingPlanes,H),V&&yt.viewport(R.copy(V)),U.length>0&&as(U,I,H),st.length>0&&as(st,I,H),ht.length>0&&as(ht,I,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function jo(E,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new en(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ts:yi,minFilter:ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const st=p.state.transmissionRenderTarget[V.id],ht=V.viewport||R;st.setSize(ht.z,ht.w);const _t=b.getRenderTarget();b.setRenderTarget(st),b.getClearColor(X),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),wt&&Dt.render(H);const xt=b.toneMapping;b.toneMapping=Ni;const It=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&nt.setGlobalState(b.clippingPlanes,V),as(E,H,V),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Mt=0,Zt=I.length;Mt<Zt;Mt++){const oe=I[Mt],ce=oe.object,De=oe.geometry,Kt=oe.material,Et=oe.group;if(Kt.side===re&&ce.layers.test(V.layers)){const ri=Kt.side;Kt.side=Ie,Kt.needsUpdate=!0,qo(ce,H,V,De,Kt,Et),Kt.side=ri,Kt.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}b.setRenderTarget(_t),b.setClearColor(X,j),It!==void 0&&(V.viewport=It),b.toneMapping=xt}function as(E,I,H){const V=I.isScene===!0?I.overrideMaterial:null;for(let U=0,st=E.length;U<st;U++){const ht=E[U],_t=ht.object,xt=ht.geometry,It=V===null?ht.material:V,Nt=ht.group;_t.layers.test(H.layers)&&qo(_t,I,H,xt,It,Nt)}}function qo(E,I,H,V,U,st){E.onBeforeRender(b,I,H,V,U,st),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(b,I,H,V,E,st),U.transparent===!0&&U.side===re&&U.forceSinglePass===!1?(U.side=Ie,U.needsUpdate=!0,b.renderBufferDirect(H,I,V,U,E,st),U.side=Fi,U.needsUpdate=!0,b.renderBufferDirect(H,I,V,U,E,st),U.side=re):b.renderBufferDirect(H,I,V,U,E,st),E.onAfterRender(b,I,H,V,U,st)}function os(E,I,H){I.isScene!==!0&&(I=At);const V=Ct.get(E),U=p.state.lights,st=p.state.shadowsArray,ht=U.state.version,_t=St.getParameters(E,U.state,st,I,H),xt=St.getProgramCacheKey(_t);let It=V.programs;V.environment=E.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(E.isMeshStandardMaterial?O:S).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Ut),It=new Map,V.programs=It);let Nt=It.get(xt);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===ht)return Zo(E,_t),Nt}else _t.uniforms=St.getUniforms(E),E.onBeforeCompile(_t,b),Nt=St.acquireProgram(_t,xt),It.set(xt,Nt),V.uniforms=_t.uniforms;const Mt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Zo(E,_t),V.needsLights=ac(E),V.lightsStateVersion=ht,V.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=Nt,V.uniformsList=null,Nt}function Yo(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Zo(E,I){const H=Ct.get(E);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function nc(E,I,H,V,U){I.isScene!==!0&&(I=At),C.resetTextureUnits();const st=I.fog,ht=V.isMeshStandardMaterial?I.environment:null,_t=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:In,xt=(V.isMeshStandardMaterial?O:S).get(V.envMap||ht),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,oe=!!H.morphAttributes.color;let ce=Ni;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ce=b.toneMapping);const De=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=De!==void 0?De.length:0,Et=Ct.get(V),ri=p.state.lights;if(et===!0&&(gt===!0||E!==y)){const Oe=E===y&&V.id===w;nt.setState(V,E,Oe)}let Jt=!1;V.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==ri.state.version||Et.outputColorSpace!==_t||U.isBatchedMesh&&Et.batching===!1||!U.isBatchedMesh&&Et.batching===!0||U.isBatchedMesh&&Et.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Et.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Et.instancing===!1||!U.isInstancedMesh&&Et.instancing===!0||U.isSkinnedMesh&&Et.skinning===!1||!U.isSkinnedMesh&&Et.skinning===!0||U.isInstancedMesh&&Et.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Et.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Et.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Et.instancingMorph===!1&&U.morphTexture!==null||Et.envMap!==xt||V.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==It||Et.vertexTangents!==Nt||Et.morphTargets!==Mt||Et.morphNormals!==Zt||Et.morphColors!==oe||Et.toneMapping!==ce||Et.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,Et.__version=V.version);let Xe=Et.currentProgram;Jt===!0&&(Xe=os(V,I,U));let sn=!1,Ue=!1,Fn=!1;const de=Xe.getUniforms(),Qe=Et.uniforms;if(yt.useProgram(Xe.program)&&(sn=!0,Ue=!0,Fn=!0),V.id!==w&&(w=V.id,Ue=!0),sn||y!==E){yt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),Zc(rt),Kc(rt),de.setValue(k,"projectionMatrix",rt)):de.setValue(k,"projectionMatrix",E.projectionMatrix),de.setValue(k,"viewMatrix",E.matrixWorldInverse);const Si=de.map.cameraPosition;Si!==void 0&&Si.setValue(k,Tt.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ue=!0,Fn=!0)}if(U.isSkinnedMesh){de.setOptional(k,U,"bindMatrix"),de.setOptional(k,U,"bindMatrixInverse");const Oe=U.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),de.setValue(k,"boneTexture",Oe.boneTexture,C))}U.isBatchedMesh&&(de.setOptional(k,U,"batchingTexture"),de.setValue(k,"batchingTexture",U._matricesTexture,C),de.setOptional(k,U,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",U._indirectTexture,C),de.setOptional(k,U,"batchingColorTexture"),U._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",U._colorsTexture,C));const Bn=H.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&kt.update(U,H,Xe),(Ue||Et.receiveShadow!==U.receiveShadow)&&(Et.receiveShadow=U.receiveShadow,de.setValue(k,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Qe.envMap.value=xt,Qe.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(Qe.envMapIntensity.value=I.environmentIntensity),Ue&&(de.setValue(k,"toneMappingExposure",b.toneMappingExposure),Et.needsLights&&sc(Qe,Fn),st&&V.fog===!0&&ct.refreshFogUniforms(Qe,st),ct.refreshMaterialUniforms(Qe,V,G,Z,p.state.transmissionRenderTarget[E.id]),Gs.upload(k,Yo(Et),Qe,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gs.upload(k,Yo(Et),Qe,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(k,"center",U.center),de.setValue(k,"modelViewMatrix",U.modelViewMatrix),de.setValue(k,"normalMatrix",U.normalMatrix),de.setValue(k,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Oe=V.uniformsGroups;for(let Si=0,Ei=Oe.length;Si<Ei;Si++){const Ko=Oe[Si];L.update(Ko,Xe),L.bind(Ko,Xe)}}return Xe}function sc(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function ac(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,I,H){Ct.get(E.texture).__webglTexture=I,Ct.get(E.depthTexture).__webglTexture=H;const V=Ct.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,I){const H=Ct.get(E);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,H=0){D=E,T=I,A=H;let V=!0,U=null,st=!1,ht=!1;if(E){const xt=Ct.get(E);if(xt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(xt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(xt.__hasExternalTextures)C.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Mt=E.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&Ct.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ht=!0);const Nt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?U=Nt[I][H]:U=Nt[I],st=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?U=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[H]:U=Nt,R.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else R.copy(vt).multiplyScalar(G).floor(),N.copy(Ft).multiplyScalar(G).floor(),B=te;if(yt.bindFramebuffer(k.FRAMEBUFFER,U)&&V&&yt.drawBuffers(E,U),yt.viewport(R),yt.scissor(N),yt.setScissorTest(B),st){const xt=Ct.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,xt.__webglTexture,H)}else if(ht){const xt=Ct.get(E.texture),It=I||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.__webglTexture,H||0,It)}w=-1},this.readRenderTargetPixels=function(E,I,H,V,U,st,ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){yt.bindFramebuffer(k.FRAMEBUFFER,_t);try{const xt=E.texture,It=xt.format,Nt=xt.type;if(!Vt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-V&&H>=0&&H<=E.height-U&&k.readPixels(I,H,V,U,Ot.convert(It),Ot.convert(Nt),st)}finally{const xt=D!==null?Ct.get(D).__webglFramebuffer:null;yt.bindFramebuffer(k.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(E,I,H,V,U,st,ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const xt=E.texture,It=xt.format,Nt=xt.type;if(!Vt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=E.width-V&&H>=0&&H<=E.height-U){yt.bindFramebuffer(k.FRAMEBUFFER,_t);const Mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(I,H,V,U,Ot.convert(It),Ot.convert(Nt),0);const Zt=D!==null?Ct.get(D).__webglFramebuffer:null;yt.bindFramebuffer(k.FRAMEBUFFER,Zt);const oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yc(k,oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(Mt),k.deleteSync(oe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,I=null,H=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),U=Math.floor(E.image.width*V),st=Math.floor(E.image.height*V),ht=I!==null?I.x:0,_t=I!==null?I.y:0;C.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,ht,_t,U,st),yt.unbindTexture()},this.copyTextureToTexture=function(E,I,H=null,V=null,U=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],I=arguments[2],U=arguments[3]||0,H=null);let st,ht,_t,xt,It,Nt,Mt,Zt,oe;const ce=E.isCompressedTexture?E.mipmaps[U]:E.image;H!==null?(st=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,xt=H.min.x,It=H.min.y,Nt=H.isBox3?H.min.z:0):(st=ce.width,ht=ce.height,_t=ce.depth||1,xt=0,It=0,Nt=0),V!==null?(Mt=V.x,Zt=V.y,oe=V.z):(Mt=0,Zt=0,oe=0);const De=Ot.convert(I.format),Kt=Ot.convert(I.type);let Et;I.isData3DTexture?(C.setTexture3D(I,0),Et=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(C.setTexture2DArray(I,0),Et=k.TEXTURE_2D_ARRAY):(C.setTexture2D(I,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);const ri=k.getParameter(k.UNPACK_ROW_LENGTH),Jt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xe=k.getParameter(k.UNPACK_SKIP_PIXELS),sn=k.getParameter(k.UNPACK_SKIP_ROWS),Ue=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ce.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,xt),k.pixelStorei(k.UNPACK_SKIP_ROWS,It),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nt);const Fn=E.isDataArrayTexture||E.isData3DTexture,de=I.isDataArrayTexture||I.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Qe=Ct.get(E),Bn=Ct.get(I),Oe=Ct.get(Qe.__renderTarget),Si=Ct.get(Bn.__renderTarget);yt.bindFramebuffer(k.READ_FRAMEBUFFER,Oe.__webglFramebuffer),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Ei=0;Ei<_t;Ei++)Fn&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,U,Nt+Ei),E.isDepthTexture?(de&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,U,oe+Ei),k.blitFramebuffer(xt,It,st,ht,Mt,Zt,st,ht,k.DEPTH_BUFFER_BIT,k.NEAREST)):de?k.copyTexSubImage3D(Et,U,Mt,Zt,oe+Ei,xt,It,st,ht):k.copyTexSubImage2D(Et,U,Mt,Zt,oe+Ei,xt,It,st,ht);yt.bindFramebuffer(k.READ_FRAMEBUFFER,null),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Et,U,Mt,Zt,oe,st,ht,_t,De,Kt,ce.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,U,Mt,Zt,oe,st,ht,_t,De,ce.data):k.texSubImage3D(Et,U,Mt,Zt,oe,st,ht,_t,De,Kt,ce):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,U,Mt,Zt,st,ht,De,Kt,ce.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,U,Mt,Zt,ce.width,ce.height,De,ce.data):k.texSubImage2D(k.TEXTURE_2D,U,Mt,Zt,st,ht,De,Kt,ce);k.pixelStorei(k.UNPACK_ROW_LENGTH,ri),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Jt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,sn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ue),U===0&&I.generateMipmaps&&k.generateMipmap(Et),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,I,H=null,V=null,U=0){return E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],I=arguments[3],U=arguments[4]||0),qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,I,H,V,U)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){T=0,A=0,D=null,yt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Zn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Zn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lm extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ql extends Nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $s=new F,Xs=new F,Zr=new fe,$n=new kl,As=new Qs,ka=new F,Kr=new F;class Ia extends ye{constructor(t=new Pe,e=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)$s.fromBufferAttribute(e,n-1),Xs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=$s.distanceTo(Xs);t.setAttribute("lineDistance",new le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(n),As.radius+=s,t.ray.intersectsSphere(As)===!1)return;Zr.copy(n).invert(),$n.copy(t.ray).applyMatrix4(Zr);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=d.getX(v),M=d.getX(v+1),x=Rs(this,t,$n,l,p,M);x&&e.push(x)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(f),p=Rs(this,t,$n,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Rs(this,t,$n,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Rs(this,t,$n,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Rs(a,t,e,i,n,s){const o=a.geometry.attributes.position;if($s.fromBufferAttribute(o,n),Xs.fromBufferAttribute(o,s),e.distanceSqToSegment($s,Xs,ka,Kr)>i)return;ka.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(ka);if(!(l<t.near||l>t.far))return{distance:l,point:Kr.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}class cm extends Re{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ea extends Pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new F,d=new Xt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends Pe{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const d=[],h=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function M(){const b=new F,P=new F;let T=0;const A=(e-t)/i;for(let D=0;D<=s;D++){const w=[],y=D/s,R=y*(e-t)+t;for(let N=0;N<=n;N++){const B=N/n,X=B*l+r,j=Math.sin(X),W=Math.cos(X);P.x=R*j,P.y=-y*i+m,P.z=R*W,h.push(P.x,P.y,P.z),b.set(j,A,W).normalize(),u.push(b.x,b.y,b.z),f.push(B,1-y),w.push(g++)}v.push(w)}for(let D=0;D<n;D++)for(let w=0;w<s;w++){const y=v[w][D],R=v[w+1][D],N=v[w+1][D+1],B=v[w][D+1];(t>0||w!==0)&&(d.push(y,R,B),T+=3),(e>0||w!==s-1)&&(d.push(R,N,B),T+=3)}c.addGroup(p,T,0),p+=T}function x(b){const P=g,T=new Xt,A=new F;let D=0;const w=b===!0?t:e,y=b===!0?1:-1;for(let N=1;N<=n;N++)h.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let N=0;N<=n;N++){const X=N/n*l+r,j=Math.cos(X),W=Math.sin(X);A.x=w*W,A.y=m*y,A.z=w*j,h.push(A.x,A.y,A.z),u.push(0,y,0),T.x=j*.5+.5,T.y=W*.5*y+.5,f.push(T.x,T.y),g++}for(let N=0;N<n;N++){const B=P+N,X=R+N;b===!0?d.push(X,X+1,B):d.push(X+1,X,B),D+=3}c.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class be extends Lt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends Pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),d(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const x=new F,b=new F,P=new F;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],b),f(e[T+2],P),l(x,b,P,M)}function l(M,x,b,P){const T=P+1,A=[];for(let D=0;D<=T;D++){A[D]=[];const w=M.clone().lerp(b,D/T),y=x.clone().lerp(b,D/T),R=T-D;for(let N=0;N<=R;N++)N===0&&D===T?A[D][N]=w:A[D][N]=w.clone().lerp(y,N/R)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){const y=Math.floor(w/2);w%2===0?(u(A[D][y+1]),u(A[D+1][y]),u(A[D][y])):(u(A[D][y+1]),u(A[D+1][y+1]),u(A[D+1][y]))}}function c(M){const x=new F;for(let b=0;b<s.length;b+=3)x.x=s[b+0],x.y=s[b+1],x.z=s[b+2],x.normalize().multiplyScalar(M),s[b+0]=x.x,s[b+1]=x.y,s[b+2]=x.z}function d(){const M=new F;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const b=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(b,1-P)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const x=o[M+0],b=o[M+2],P=o[M+4],T=Math.max(x,b,P),A=Math.min(x,b,P);T>.9&&A<.1&&(x<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,x){const b=M*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){const M=new F,x=new F,b=new F,P=new F,T=new Xt,A=new Xt,D=new Xt;for(let w=0,y=0;w<s.length;w+=9,y+=6){M.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),b.set(s[w+6],s[w+7],s[w+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),P.copy(M).add(x).add(b).divideScalar(3);const R=m(P);v(T,y+0,M,R),v(A,y+2,x,R),v(D,y+4,b,R)}}function v(M,x,b,P){P<0&&M.x===1&&(o[x]=M.x-1),b.x===0&&b.z===0&&(o[x]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.vertices,t.indices,t.radius,t.details)}}class Oi extends Bo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oi(t.radius,t.detail)}}class Dn extends Pe{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],d=[];let h=t;const u=(e-t)/n,f=new F,g=new Xt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,x=M,b=M+i+1,P=M+i+2,T=M+1;r.push(x,b,T),r.push(b,P,T)}}this.setIndex(r),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oo extends Pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const d=[],h=new F,u=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let b=0;p===0&&o===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){const T=P/e;h.x=-t*Math.cos(n+T*s)*Math.sin(o+x*r),h.y=t*Math.cos(o+x*r),h.z=t*Math.sin(n+T*s)*Math.sin(o+x*r),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(T+b,1-x),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const x=d[p][M+1],b=d[p][M],P=d[p+1][M],T=d[p+1][M+1];(p!==0||o>0)&&f.push(x,b,T),(p!==i-1||l<Math.PI)&&f.push(b,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nn extends Pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],d=new F,h=new F,u=new F;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),r.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,M=(n+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qt extends Nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yl extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class dm extends Yl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ua=new fe,Jr=new F,Qr=new F;class hm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Jr.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jr),Qr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qr),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class um extends hm{constructor(){super(new Hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tl extends Yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new um}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);const zi=160,Ln=zi/2,Co=.55,Ao=2,Na=1,js=4,Ps=5,fm=600,Zl=4,pm="lego_ninjago_spinjitzu_surge_save_v1",he={kai:{id:"kai",name:"凯 (Kai)",title:"烈焰火之忍者",element:"fire",initialSkill:"flame_slash",color:"#e63946",accentColor:"#ffb703",visorColor:"#1d1e22",weaponType:"katana",baseHp:120,baseSpeed:7.4,baseDamage:1.05,passiveName:"赤焰斗志",passiveDesc:"暴击率 +8%，火焰与连携爆伤提高 15%。",spinjitzuName:"烈焰旋风斩",spinjitzuDesc:"化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。"},jay:{id:"jay",name:"杰 (Jay)",title:"疾电雷之忍者",element:"lightning",initialSkill:"thunder_shuriken",color:"#2563eb",accentColor:"#fde047",visorColor:"#0f172a",weaponType:"nunchaku",baseHp:105,baseSpeed:8.1,baseDamage:1,passiveName:"疾电身法",passiveDesc:"基础移速 +10%，瞬步冷却缩短 15%。",spinjitzuName:"雷霆暴走旋风",spinjitzuDesc:"释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。"},zane:{id:"zane",name:"赞 (Zane)",title:"极寒冰之忍者",element:"ice",initialSkill:"frost_shuriken",color:"#f1f5f9",accentColor:"#38bdf8",visorColor:"#0ea5e9",weaponType:"shuriken",baseHp:110,baseSpeed:7.3,baseDamage:1,passiveName:"钛合金核心",passiveDesc:"自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。",spinjitzuName:"极寒冰晶旋风",spinjitzuDesc:"掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。"},cole:{id:"cole",name:"寇 (Cole)",title:"磐石土之忍者",element:"earth",initialSkill:"earth_hammer",color:"#27272a",accentColor:"#f59e0b",visorColor:"#f97316",weaponType:"scythe",baseHp:150,baseSpeed:6.9,baseDamage:1.12,passiveName:"大地体魄",passiveDesc:"初始生命 +30，重击击退效果与近战范围 +15%。",spinjitzuName:"碎岩震荡旋风",spinjitzuDesc:"厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。"},lloyd:{id:"lloyd",name:"劳埃德 (Lloyd)",title:"传奇绿色能量忍者",element:"energy",initialSkill:"green_orb",color:"#16a34a",accentColor:"#facc15",visorColor:"#14532d",weaponType:"dao",baseHp:125,baseSpeed:7.6,baseDamage:1.1,passiveName:"终极之子",passiveDesc:"全伤害 +10%，经验宝石吸取收益 +15%。",spinjitzuName:"黄金神龙旋风",spinjitzuDesc:"绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。"}},mm=[he.kai,he.jay,he.zane,he.cole,he.lloyd],se={flame_slash:{id:"flame_slash",name:"烈焰斩",element:"fire",color:"#ff5722",iconLabel:"炎",description:"向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。",lv5Name:"阳炎双极斩 [黄金终阶]",lv5Description:"360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。",baseCooldown:1.15,baseDamage:26,range:4.4,projectileCount:1,tag:"近战扇形 · 灼烧"},thunder_shuriken:{id:"thunder_shuriken",name:"雷电手里剑",element:"lightning",color:"#3b82f6",iconLabel:"雷",description:"朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。",lv5Name:"天雷连锁阵 [黄金终阶]",lv5Description:"齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。",baseCooldown:.95,baseDamage:20,range:13.5,projectileCount:2,tag:"远程弹射 · 感电"},frost_shuriken:{id:"frost_shuriken",name:"寒冰飞镖",element:"ice",color:"#38bdf8",iconLabel:"冰",description:"发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。",lv5Name:"绝对零度星环 [黄金终阶]",lv5Description:"发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。",baseCooldown:1.05,baseDamage:19,range:12.5,projectileCount:3,tag:"散射控制 · 冰霜"},earth_hammer:{id:"earth_hammer",name:"大地重锤",element:"earth",color:"#d97706",iconLabel:"岩",description:"朝周围重砸引发范围地震波，击退敌群并造成高额钝击。",lv5Name:"崩山地震波 [黄金终阶]",lv5Description:"连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。",baseCooldown:1.75,baseDamage:36,range:4.8,projectileCount:1,tag:"范围重击 · 击退"},green_orb:{id:"green_orb",name:"绿能灵球",element:"energy",color:"#22c55e",iconLabel:"能",description:"生成环绕自身的绿能光球，自动穿透撞击附近敌群。",lv5Name:"神龙圣域卫星 [黄金终阶]",lv5Description:"5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。",baseCooldown:1.4,baseDamage:22,range:5.5,projectileCount:2,tag:"环绕护体 · 穿透"},cyclone_chain:{id:"cyclone_chain",name:"旋风锁链",element:"wind",color:"#10b981",iconLabel:"风",description:"挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。",lv5Name:"疾风龙卷涡流 [黄金终阶]",lv5Description:"形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。",baseCooldown:1.35,baseDamage:21,range:5.4,projectileCount:1,tag:"旋风聚怪 · 切割"},water_shield:{id:"water_shield",name:"水流护盾",element:"water",color:"#06b6d4",iconLabel:"水",description:"定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。",lv5Name:"沧海潮汐壁垒 [黄金终阶]",lv5Description:"护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。",baseCooldown:3,baseDamage:24,range:5,projectileCount:1,tag:"护盾回复 · 击退"},gold_kunai:{id:"gold_kunai",name:"黄金苦无",element:"gold",color:"#fbbf24",iconLabel:"金",description:"自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。",lv5Name:"大师神兵雨 [黄金终阶]",lv5Description:"高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。",baseCooldown:.72,baseDamage:20,range:14.5,projectileCount:2,tag:"自动锁敌 · 高暴"}},Kl=Object.values(se),kn={overload_blast:{id:"overload_blast",name:"过载爆炎",elements:["fire","lightning"],skillsHint:["flame_slash","thunder_shuriken"],color:"#ff6b35",description:"火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！",cooldown:.65,baseDamage:56,radius:4.5},superconduct_storm:{id:"superconduct_storm",name:"超导霜雷",elements:["ice","lightning"],skillsHint:["frost_shuriken","thunder_shuriken"],color:"#60a5fa",description:"冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。",cooldown:.75,baseDamage:50,radius:5},quake_pull:{id:"quake_pull",name:"聚怪震地",elements:["earth","wind"],skillsHint:["earth_hammer","cyclone_chain"],color:"#eab308",description:"疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。",cooldown:.9,baseDamage:62,radius:5.4},melt_steam:{id:"melt_steam",name:"融化蒸汽波",elements:["fire","ice"],skillsHint:["flame_slash","frost_shuriken"],color:"#fb7185",description:"极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。",cooldown:.7,baseDamage:60,radius:4.6},golden_barrage:{id:"golden_barrage",name:"黄金齐射",elements:["gold","energy"],skillsHint:["gold_kunai","green_orb"],color:"#fde047",description:"黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。",cooldown:.85,baseDamage:54,radius:6},tide_counter:{id:"tide_counter",name:"蓄浪反击",elements:["water","lightning"],skillsHint:["water_shield","thunder_shuriken"],color:"#22d3ee",description:"水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。",cooldown:.8,baseDamage:58,radius:5.5}},Ji=Object.values(kn),Go={twin_echo:{id:"twin_echo",name:"双生回响卷轴",color:"#a855f7",description:"所有武器技能冷却缩减 12%，每层额外提高触发频率。",maxStacks:3},magnet_amp:{id:"magnet_amp",name:"聚宝磁力核心",color:"#38bdf8",description:"拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。",maxStacks:3},wind_step:{id:"wind_step",name:"神行疾风步",color:"#34d399",description:"移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。",maxStacks:3},crit_art:{id:"crit_art",name:"黄金秘传剑意",color:"#facc15",description:"暴击率 +10%，暴击伤害额外 +20%。",maxStacks:3},elem_overload:{id:"elem_overload",name:"元素共鸣核心",color:"#f97316",description:"全元素伤害 +12%，且元素连携爆发伤害提升 25%。",maxStacks:3},shield_regen:{id:"shield_regen",name:"磐石护盾法阵",color:"#06b6d4",description:"护盾上限 +25，每秒自动恢复 2.5 点护盾。",maxStacks:3},spin_extend:{id:"spin_extend",name:"旋风永动秘诀",color:"#ec4899",description:"旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。",maxStacks:3},reroll_blessing:{id:"reroll_blessing",name:"吴大师的赐福",color:"#eab308",description:"立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。",maxStacks:3}},gm=Object.values(Go),xi={gold_titan:{id:"gold_titan",name:"黄金机械泰坦",subtitle:"第5格重装机甲援护",color:"#f59e0b",description:"定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。",cooldown:11,duration:5.5},element_dragon:{id:"element_dragon",name:"四元素神龙",subtitle:"第5格空中巡航龙息",color:"#22c55e",description:"神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。",cooldown:9.5,duration:5},bounty_barrage:{id:"bounty_barrage",name:"命运赏金号炮击",subtitle:"第5格浮空战舰轰炸",color:"#ef4444",description:"呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。",cooldown:10,duration:3.5},spinjitzu_turret:{id:"spinjitzu_turret",name:"乐高旋转炮台",subtitle:"第5格自动火力矩阵",color:"#3b82f6",description:"在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。",cooldown:8.5,duration:6},wu_lantern:{id:"wu_lantern",name:"吴大师圣光灯笼",subtitle:"第5格守护与净化结界",color:"#fde047",description:"持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。",cooldown:10,duration:5}},Jl=Object.values(xi),bi=[{id:"dojo_plaza",name:"旋风道场广场",subtitle:"安全起点 · 吴大师修道院",themeColor:"#f59e0b",groundColor:"#3f3b36",minX:-24,maxX:24,minZ:-24,maxZ:24,dangerLevel:1,description:"红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。"},{id:"sakura_alley",name:"樱花灯笼巷",subtitle:"北部街区 · 元素神坛所在",themeColor:"#f472b6",groundColor:"#312b38",minX:-80,maxX:80,minZ:-80,maxZ:-24,dangerLevel:2,description:"飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。"},{id:"forge_quarter",name:"凯氏铁匠坊",subtitle:"西部街区 · 炽热熔炉所在",themeColor:"#ef4444",groundColor:"#382926",minX:-80,maxX:-24,minZ:-24,maxZ:24,dangerLevel:3,description:"火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。"},{id:"bell_courtyard",name:"翡翠钟楼台",subtitle:"东部街区 · 古钟守卫所在",themeColor:"#10b981",groundColor:"#253530",minX:24,maxX:80,minZ:-24,maxZ:24,dangerLevel:3,description:"青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。"},{id:"noodle_market",name:"陈大师面馆街",subtitle:"西南街区 · 补给镖车起点",themeColor:"#fb923c",groundColor:"#3a3026",minX:-80,maxX:0,minZ:24,maxZ:80,dangerLevel:2,description:"热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。"},{id:"ninjago_harbor",name:"幻影旧港湾",subtitle:"东南街区 · 港湾灯塔所在",themeColor:"#38bdf8",groundColor:"#22313f",minX:0,maxX:80,minZ:24,maxZ:80,dangerLevel:4,description:"海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。"}],En=[{id:"fac_altar",type:"altar_hold",name:"元素神坛净化",zoneId:"sakura_alley",zoneName:"樱花灯笼巷",x:0,z:-54,radius:7.5,target:12,duration:12,rewardDesc:"完成立刻全员回血 + 召唤援护补给卡",color:"#f472b6"},{id:"fac_cart",type:"escort_cart",name:"面条补给车护送",zoneId:"noodle_market",zoneName:"陈大师面馆街",x:-48,z:54,radius:7,target:100,duration:20,rewardDesc:"护送抵达道场南门，爆出大量 Studs 与经验块",color:"#fb923c"},{id:"fac_forge",type:"forge_purge",name:"铁匠熔炉净化",zoneId:"forge_quarter",zoneName:"凯氏铁匠坊",x:-54,z:2,radius:8,target:1,duration:30,rewardDesc:"击破熔炉守卫精英，永久强化武器伤害并掉落金币雨",color:"#ef4444"},{id:"fac_bell",type:"bell_guardian",name:"翡翠古钟充能",zoneId:"bell_courtyard",zoneName:"翡翠钟楼台",x:54,z:2,radius:7.5,target:10,duration:10,rewardDesc:"古钟鸣响震晕全场敌人，并解锁/升级第5格援护",color:"#10b981"},{id:"fac_beacon",type:"harbor_beacon",name:"旧港灯塔点火",zoneId:"ninjago_harbor",zoneName:"幻影旧港湾",x:48,z:54,radius:7.5,target:10,duration:10,rewardDesc:"点亮灯塔触发全屏赏金炮击清场并获得大量 Studs",color:"#38bdf8"}],ge={boss_samukai:{kind:"boss_samukai",name:"萨穆凯 (Samukai)",title:"四臂骷髅将军",spawnTimeSec:180,baseHp:2600,speed:4.3,damage:24,radius:1.55,color:"#e2e8f0",accentColor:"#dc2626",skillsDesc:"四臂骨刃横扫、狂暴冲锋、召唤骷髅突击队"},boss_pythor:{kind:"boss_pythor",name:"派梭 (Pythor)",title:"蛇怪大将军",spawnTimeSec:360,baseHp:5600,speed:4.9,damage:32,radius:1.65,color:"#7c3aed",accentColor:"#a3e635",skillsDesc:"毒液扇形弹幕、隐身突袭与蛇怪大军围剿"},boss_garmadon:{kind:"boss_garmadon",name:"加满都魔王 (Lord Garmadon)",title:"暗影四臂霸主",spawnTimeSec:600,baseHp:11500,speed:5.1,damage:42,radius:1.95,color:"#18181b",accentColor:"#a855f7",skillsDesc:"暗影冲击波、四武器毁灭旋风与暗影精英召唤"}},ni={enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1},vm={standard:{name:"标准忍者",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1},hard:{name:"大师炼狱",enemyHpMult:1.45,enemyDamageMult:1.35,enemySpeedMult:1.12,spawnRateMult:1.25,studsMult:1.5},custom:{name:"自定义",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1}};function Ii(a,t){if(a!=="custom")return vm[a];const e=t??ni,i=Math.max(.5,Math.min(3,e.enemyHpMult)),n=Math.max(.5,Math.min(3,e.enemyDamageMult)),s=Math.max(.7,Math.min(1.8,e.enemySpeedMult)),o=Math.max(.5,Math.min(2.5,e.spawnRateMult)),r=i*.32+n*.3+s*.16+o*.22,l=Math.max(.5,Math.min(2.5,Number(r.toFixed(2))));return{name:"自定义",enemyHpMult:i,enemyDamageMult:n,enemySpeedMult:s,spawnRateMult:o,studsMult:l}}const ei={hp:{id:"hp",name:"铁骨体魄",description:"每级永久增加所有忍者初始最大生命值。",maxLevel:8,baseCost:60,costStep:50,bonusPerLevel:15,unit:"HP"},attack:{id:"attack",name:"黄金武器锻造",description:"每级永久提升全技能与连携伤害倍率。",maxLevel:8,baseCost:80,costStep:65,bonusPerLevel:6,unit:"%"},magnet:{id:"magnet",name:"旋风引力场",description:"每级永久扩大经验方块与 Studs 拾取半径。",maxLevel:6,baseCost:50,costStep:45,bonusPerLevel:.75,unit:"m"},speed:{id:"speed",name:"忍者疾行术",description:"每级永久提高基础移动速度。",maxLevel:6,baseCost:70,costStep:55,bonusPerLevel:4,unit:"%"},revive:{id:"revive",name:"吴大师的不屈契约",description:"每级提供 1 次局内免费原地复活并震退周围敌人。",maxLevel:2,baseCost:300,costStep:450,bonusPerLevel:1,unit:"次"}},_m=Object.values(ei),xn={skeleton:"骷髅战士",serpentine:"蛇怪游击兵",stone_charger:"石甲冲锋怪",bone_archer:"白骨弓箭手",shadow_elite:"暗影精英",treasure_goblin:"黄金盗宝骷髅",boss_samukai:"萨穆凯 (Samukai)",boss_pythor:"派梭 (Pythor)",boss_garmadon:"加满都魔王 (Lord Garmadon)"},Ql={sfxVolume:.7,bgmVolume:.45,showDamageNumbers:!0,screenShake:!0,cameraDistance:1,quality:"high",showTouchControls:"auto",flowDirectorEnabled:!0,cinematicsEnabled:!0},za=["intro_kai","intro_jay","intro_zane","intro_cole","intro_lloyd","boss_samukai","boss_pythor","boss_garmadon","victory_kai","victory_jay","victory_zane","victory_cole","victory_lloyd"],si={dojo_plaza:{x:0,z:14},sakura_alley:{x:0,z:-43},forge_quarter:{x:-45,z:2},bell_courtyard:{x:45,z:2},noodle_market:{x:-38,z:50},ninjago_harbor:{x:42,z:46}};function Xn(a,t,e=0){const i=he[a],n=si[t]??si.dojo_plaza;return{slotId:`intro_${a}`,kind:"intro",label:`${i.name.split(" ")[0]} · 出场`,badge:"英雄登场 · SPINJITZU",title:i.name,subtitle:`${i.title} · ${i.spinjitzuName}`,accentColor:i.accentColor,ninjaId:a,defaultZoneId:t,defaultPos:{...n},fallbackFile:"intro_default",startPreset:{yaw:.52+e,pitch:.14,distance:9.2,heightOffset:1.05,lateralOffset:-.6,actorFacing:.18,pose:"spinjitzu"},endPreset:{yaw:-.22+e,pitch:.18,distance:4.9,heightOffset:1.15,lateralOffset:.35,actorFacing:0,pose:"dash"}}}function jn(a,t){const e=he[a],i=si[t]??si.dojo_plaza;return{slotId:`victory_${a}`,kind:"victory",label:`${e.name.split(" ")[0]} · 胜利`,badge:"决战凯旋 · VICTORY",title:`${e.name} 守护幻影忍者城！`,subtitle:`${e.title} · 旋风电涌终极胜利`,accentColor:"#fbbf24",ninjaId:a,defaultZoneId:t,defaultPos:{...i},fallbackFile:"victory_default",startPreset:{yaw:-.65,pitch:.16,distance:5.4,heightOffset:1.1,lateralOffset:.4,actorFacing:.1,pose:"victory"},endPreset:{yaw:.15,pitch:.24,distance:7.4,heightOffset:1.45,lateralOffset:0,actorFacing:0,pose:"victory"}}}const Ee={intro_kai:Xn("kai","forge_quarter",0),intro_jay:Xn("jay","noodle_market",.12),intro_zane:Xn("zane","ninjago_harbor",-.15),intro_cole:Xn("cole","bell_courtyard",.1),intro_lloyd:Xn("lloyd","dojo_plaza",0),boss_samukai:{slotId:"boss_samukai",kind:"boss_intro",label:"萨穆凯 · Boss登场",badge:"警告 · 阶段霸主降临",title:ge.boss_samukai.name,subtitle:`${ge.boss_samukai.title} · ${ge.boss_samukai.skillsDesc}`,accentColor:"#ef4444",bossKind:"boss_samukai",defaultZoneId:"forge_quarter",defaultPos:{...si.forge_quarter},startPreset:{yaw:.65,pitch:.08,distance:8.6,heightOffset:1.25,lateralOffset:.4,actorFacing:.2,pose:"boss_roar"},endPreset:{yaw:-.18,pitch:.05,distance:5.4,heightOffset:1.6,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_pythor:{slotId:"boss_pythor",kind:"boss_intro",label:"派梭 · Boss登场",badge:"警告 · 蛇怪统帅突袭",title:ge.boss_pythor.name,subtitle:`${ge.boss_pythor.title} · ${ge.boss_pythor.skillsDesc}`,accentColor:"#a855f7",bossKind:"boss_pythor",defaultZoneId:"sakura_alley",defaultPos:{...si.sakura_alley},startPreset:{yaw:-.7,pitch:.1,distance:8.8,heightOffset:1.35,lateralOffset:-.5,actorFacing:-.25,pose:"boss_roar"},endPreset:{yaw:.12,pitch:.06,distance:5.5,heightOffset:1.65,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_garmadon:{slotId:"boss_garmadon",kind:"boss_intro",label:"加满都 · 终极Boss",badge:"终极决战 · 暗影四臂降临",title:ge.boss_garmadon.name,subtitle:`${ge.boss_garmadon.title} · ${ge.boss_garmadon.skillsDesc}`,accentColor:"#c084fc",bossKind:"boss_garmadon",defaultZoneId:"dojo_plaza",defaultPos:{...si.dojo_plaza},startPreset:{yaw:.45,pitch:.04,distance:9.8,heightOffset:1.45,lateralOffset:0,actorFacing:.1,pose:"boss_roar"},endPreset:{yaw:.02,pitch:.03,distance:5.9,heightOffset:1.85,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},victory_kai:jn("kai","dojo_plaza"),victory_jay:jn("jay","dojo_plaza"),victory_zane:jn("zane","ninjago_harbor"),victory_cole:jn("cole","bell_courtyard"),victory_lloyd:jn("lloyd","sakura_alley")},Ds={studs:0,talents:{hp:0,attack:0,magnet:0,speed:0,revive:0},customDifficulty:{...ni},records:{boss_10m:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},endless:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0}}};function Ro(a,t){const e=ei[a];return e.baseCost+t*e.costStep}const it={C3:130.81,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},el=[it.E5,0,it.G5,it.E5,it.D5,it.C5,it.D5,0,it.A4,it.C5,it.D5,it.E5,it.G5,0,it.E5,it.D5,it.C5,it.D5,it.E5,it.G5,it.A5,0,it.G5,it.E5,it.D5,it.E5,it.C5,it.A4,it.G4,0,it.A4,it.C5],xm=[it.C3,0,0,0,it.G3,0,0,0,it.A3,0,0,0,it.G3,0,it.A3,0,it.C3,0,0,0,it.A3,0,0,0,it.G3,0,0,0,it.C3,0,it.G3,0];class Mm{constructor(){_(this,"ctx",null);_(this,"compressor",null);_(this,"sfxGain",null);_(this,"bgmGain",null);_(this,"noiseBuffer",null);_(this,"sfxVolume",.7);_(this,"bgmVolume",.45);_(this,"paused",!1);_(this,"bgmRunning",!1);_(this,"bgmTimerId",null);_(this,"bgmStep",0);_(this,"nextNoteTime",0);_(this,"lowHpWarningActive",!1);_(this,"lowHpTimerId",null);_(this,"lastSfxTime",{});_(this,"disposed",!1);_(this,"handleFirstInteraction",()=>{this.ensureContext()});typeof window<"u"&&(window.addEventListener("pointerdown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("keydown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("touchstart",this.handleFirstInteraction,{passive:!0}))}applySettings(t){this.sfxVolume=Math.max(0,Math.min(1,t.sfxVolume)),this.bgmVolume=Math.max(0,Math.min(1,t.bgmVolume)),this.syncGains()}setPaused(t){this.paused=t,this.syncGains(),t?this.stopHeartbeatTimer():this.lowHpWarningActive&&this.startHeartbeatTimer()}setLowHpWarning(t){this.lowHpWarningActive!==t&&(this.lowHpWarningActive=t,t&&!this.paused&&!this.disposed?this.startHeartbeatTimer():this.stopHeartbeatTimer())}startBgm(){if(this.disposed||this.bgmRunning)return;this.bgmRunning=!0;const t=this.ensureContext();t&&(this.nextNoteTime=t.currentTime+.05),this.bgmTimerId=window.setInterval(()=>this.scheduleBgmLookahead(),50)}stopBgm(){this.bgmRunning=!1,this.bgmTimerId!==null&&(window.clearInterval(this.bgmTimerId),this.bgmTimerId=null)}playSfx(t){if(this.disposed||this.sfxVolume<=.005)return;const e=this.ensureContext();if(!e||!this.sfxGain)return;e.state==="suspended"&&e.resume();const i=performance.now(),n=this.getThrottleMs(t);if(n>0){const o=this.lastSfxTime[t]??0;if(i-o<n)return;this.lastSfxTime[t]=i}const s=e.currentTime;switch(t){case"brick_break":this.playBrickBreak(e,s);break;case"stud_pickup":this.playStudPickup(e,s);break;case"xp_pickup":this.playXpPickup(e,s);break;case"hit":this.playHit(e,s,!1);break;case"crit":this.playHit(e,s,!0);break;case"synergy":this.playSynergy(e,s);break;case"dash":this.playDash(e,s);break;case"spinjitzu":this.playSpinjitzu(e,s);break;case"levelup":this.playLevelUp(e,s);break;case"upgrade_pick":this.playUpgradePick(e,s);break;case"boss_spawn":this.playBossSpawn(e,s);break;case"facility_start":this.playFacilityStart(e,s);break;case"facility_done":this.playFacilityDone(e,s);break;case"hurt":this.playHurt(e,s);break;case"shield_hit":this.playShieldHit(e,s);break;case"revive":this.playRevive(e,s);break;case"second_wind":this.playSecondWind(e,s);break;case"magnet_pickup":this.playMagnetPickup(e,s);break;case"heal_pickup":this.playHealPickup(e,s);break;case"frenzy_pickup":this.playFrenzyPickup(e,s);break;case"tide_warn":this.playTideWarn(e,s);break;case"goblin_spawn":this.playGoblinSpawn(e,s);break;case"victory":this.playVictory(e,s);break;case"gameover":this.playGameOver(e,s);break;case"ui_click":default:this.playUiClick(e,s);break}}dispose(){this.disposed=!0,this.lowHpWarningActive=!1,this.stopHeartbeatTimer(),this.stopBgm(),typeof window<"u"&&(window.removeEventListener("pointerdown",this.handleFirstInteraction),window.removeEventListener("keydown",this.handleFirstInteraction),window.removeEventListener("touchstart",this.handleFirstInteraction)),this.ctx&&(this.ctx.close(),this.ctx=null),this.compressor=null,this.sfxGain=null,this.bgmGain=null,this.noiseBuffer=null}ensureContext(){if(this.disposed)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.12,this.compressor.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.compressor),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.getEffectiveBgmVolume(),this.bgmGain.connect(this.compressor),this.noiseBuffer=this.createNoiseBuffer(this.ctx)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getEffectiveBgmVolume(){const t=this.paused?.28:1;return this.bgmVolume*.42*t}syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,t,.03),this.bgmGain&&this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(),t,.08)}createNoiseBuffer(t){const e=t.sampleRate,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;return i}getThrottleMs(t){switch(t){case"hit":return 42;case"crit":return 48;case"brick_break":return 45;case"xp_pickup":return 38;case"stud_pickup":return 45;default:return 0}}scheduleBgmLookahead(){if(!this.bgmRunning||this.disposed)return;const t=this.ctx;if(!t||t.state!=="running"||!this.bgmGain||this.bgmVolume<=.005)return;const e=.145,i=.18;for(this.nextNoteTime<t.currentTime&&(this.nextNoteTime=t.currentTime+.03);this.nextNoteTime<t.currentTime+i;)this.scheduleBgmStep(t,this.bgmStep,this.nextNoteTime),this.nextNoteTime+=e,this.bgmStep=(this.bgmStep+1)%el.length}scheduleBgmStep(t,e,i){if(!this.bgmGain)return;const n=el[e];n>0&&this.playPluckNote(t,this.bgmGain,n,i,.24,.26);const s=xm[e];if(s>0){const r=t.createOscillator(),l=t.createGain();r.type="triangle",r.frequency.setValueAtTime(s,i),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.22,i+.03),l.gain.exponentialRampToValueAtTime(.001,i+.55),r.connect(l),l.connect(this.bgmGain),r.start(i),r.stop(i+.58)}const o=e%8;o===0?this.playTaikoHit(t,this.bgmGain,i,.28,105,42):o===4?this.playTaikoHit(t,this.bgmGain,i,.18,92,46):(o===2||o===6)&&this.playWoodblock(t,this.bgmGain,i,o===2?780:940,.11)}playPluckNote(t,e,i,n,s,o){const r=t.createOscillator(),l=t.createOscillator(),c=t.createBiquadFilter(),d=t.createGain();r.type="triangle",r.frequency.setValueAtTime(i,n),l.type="sine",l.frequency.setValueAtTime(i*2,n),c.type="lowpass",c.frequency.setValueAtTime(i*4.5,n),c.frequency.exponentialRampToValueAtTime(i*1.4,n+s),d.gain.setValueAtTime(.001,n),d.gain.linearRampToValueAtTime(o,n+.01),d.gain.exponentialRampToValueAtTime(.001,n+s);const h=t.createGain();h.gain.value=.25,r.connect(c),l.connect(h),h.connect(c),c.connect(d),d.connect(e),r.start(n),l.start(n),r.stop(n+s+.02),l.stop(n+s+.02)}playTaikoHit(t,e,i,n,s,o){const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(s,i),r.frequency.exponentialRampToValueAtTime(o,i+.14),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(n,i+.008),l.gain.exponentialRampToValueAtTime(.001,i+.22),r.connect(l),l.connect(e),r.start(i),r.stop(i+.24)}playWoodblock(t,e,i,n,s){const o=t.createOscillator(),r=t.createGain();o.type="sine",o.frequency.setValueAtTime(n,i),o.frequency.exponentialRampToValueAtTime(n*.85,i+.045),r.gain.setValueAtTime(.001,i),r.gain.linearRampToValueAtTime(s,i+.003),r.gain.exponentialRampToValueAtTime(.001,i+.06),o.connect(r),r.connect(e),o.start(i),o.stop(i+.07)}playBrickBreak(t,e){if(!this.sfxGain)return;const i=[1180,1520,860];for(let n=0;n<i.length;n++){const s=n*.028,o=.92+Math.random()*.16,r=t.createOscillator(),l=t.createGain();r.type="square",r.frequency.setValueAtTime(i[n]*o,e+s),r.frequency.exponentialRampToValueAtTime(i[n]*.55*o,e+s+.045),l.gain.setValueAtTime(.11,e+s),l.gain.exponentialRampToValueAtTime(.001,e+s+.055),r.connect(l),l.connect(this.sfxGain),r.start(e+s),r.stop(e+s+.06)}this.playNoiseBurst(t,e,.07,2200,.12)}playStudPickup(t,e){if(!this.sfxGain)return;const i=.98+Math.random()*.05;this.playTone(t,this.sfxGain,"sine",1318.5*i,1318.5*i,e,.065,.16),this.playTone(t,this.sfxGain,"triangle",1760*i,1975.5*i,e+.04,.11,.14)}playXpPickup(t,e){if(!this.sfxGain)return;const i=.95+Math.random()*.12;this.playTone(t,this.sfxGain,"sine",784*i,1174*i,e,.07,.11)}playHit(t,e,i){if(!this.sfxGain)return;const n=.93+Math.random()*.14;i?(this.playTone(t,this.sfxGain,"sawtooth",620*n,1180*n,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",260*n,95,e,.08,.18)):this.playTone(t,this.sfxGain,"triangle",240*n,85,e,.065,.14)}playSynergy(t,e){if(!this.sfxGain)return;[it.C5,it.E5,it.G5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.03,.24,.15)}),this.playNoiseBurst(t,e,.18,1200,.16)}playDash(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.16,1800,380,.22),this.playTone(t,this.sfxGain,"sine",420,180,e,.12,.12))}playSpinjitzu(t,e){if(!this.sfxGain)return;this.playNoiseSweep(t,e,.42,420,2200,.24),[it.C5,it.D5,it.G5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.06,e+s*.05,.2,.11)})}playLevelUp(t,e){if(!this.sfxGain)return;[it.C5,it.D5,it.E5,it.G5,it.A5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.055,.22,.16)})}playUpgradePick(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"triangle",it.E5,it.E5,e,.08,.18),this.playTone(t,this.sfxGain,"triangle",it.A5,it.C6,e+.055,.15,.18))}playBossSpawn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.45,130,38),this.playTaikoHit(t,this.sfxGain,e+.22,.48,120,36),this.playTone(t,this.sfxGain,"sawtooth",146.83,138.59,e+.1,.65,.18),this.playTone(t,this.sfxGain,"sawtooth",220,207.65,e+.1,.65,.14))}playFacilityStart(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",it.D5,it.G5,e,.2,.18),this.playTone(t,this.sfxGain,"triangle",it.A5,it.A5,e+.08,.22,.15))}playFacilityDone(t,e){if(!this.sfxGain)return;[523.25,783.99,1046.5,1567.98].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n,e,.7-s*.1,.14/(s+1))})}playHurt(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",180,52,e,.18,.28),this.playTone(t,this.sfxGain,"triangle",95,42,e,.2,.26),this.playNoiseBurst(t,e,.11,520,.2))}playShieldHit(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",640,920,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",420,310,e+.02,.1,.12))}startHeartbeatTimer(){if(this.lowHpTimerId!==null||this.disposed)return;const t=()=>{if(this.disposed||this.paused||!this.lowHpWarningActive||this.sfxVolume<=.005)return;const e=this.ctx;if(!e||!this.sfxGain||e.state!=="running")return;const i=e.currentTime;this.playTone(e,this.sfxGain,"sine",62,42,i,.13,.13),this.playTone(e,this.sfxGain,"sine",56,38,i+.18,.15,.095)};t(),this.lowHpTimerId=window.setInterval(t,920)}stopHeartbeatTimer(){this.lowHpTimerId!==null&&(window.clearInterval(this.lowHpTimerId),this.lowHpTimerId=null)}playRevive(t,e){if(!this.sfxGain)return;[it.C4,it.G4,it.C5,it.E5,it.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.02,e+s*.07,.4,.16)})}playSecondWind(t,e){if(!this.sfxGain)return;this.playTaikoHit(t,this.sfxGain,e,.5,110,34),[it.C4,it.E4,it.G4,it.C5,it.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.05,.45,.18)})}playMagnetPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",280,1120,e,.28,.2),this.playTone(t,this.sfxGain,"triangle",420,1480,e+.05,.25,.16))}playHealPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",it.G4,it.C5,e,.2,.18),this.playTone(t,this.sfxGain,"sine",it.E5,it.G5,e+.08,.28,.16))}playFrenzyPickup(t,e){if(!this.sfxGain)return;[it.E5,it.G5,it.A5,it.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.05,e+s*.045,.14,.12)})}playTideWarn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.42,105,36),this.playTaikoHit(t,this.sfxGain,e+.24,.44,98,34))}playGoblinSpawn(t,e){if(!this.sfxGain)return;[1180,1480,1760].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.08,e+s*.065,.11,.15)})}playVictory(t,e){if(!this.sfxGain)return;const i=[it.C5,it.E5,it.G5,it.A5,it.G5,it.C6];i.forEach((n,s)=>{if(!this.sfxGain)return;const o=s===i.length-1?.55:.16;this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.11,o,.2)})}playGameOver(t,e){if(!this.sfxGain)return;[it.E4,it.D4,it.C4,it.A3].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*.97,e+s*.16,.35,.18)})}playUiClick(t,e){this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",760,1140,e,.04,.12)}playTone(t,e,i,n,s,o,r,l){const c=t.createOscillator(),d=t.createGain();c.type=i,c.frequency.setValueAtTime(n,o),s!==n&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+r),d.gain.setValueAtTime(.001,o),d.gain.linearRampToValueAtTime(l,o+.006),d.gain.exponentialRampToValueAtTime(.001,o+r),c.connect(d),d.connect(e),c.start(o),c.stop(o+r+.02)}playNoiseBurst(t,e,i,n,s){if(!this.noiseBuffer||!this.sfxGain)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n,e),r.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(r),r.connect(l),l.connect(this.sfxGain),o.start(e),o.stop(e+i+.01)}playNoiseSweep(t,e,i,n,s,o){if(!this.noiseBuffer||!this.sfxGain)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(80,s),e+i),l.Q.value=2;const c=t.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(o,e+.02),c.gain.exponentialRampToValueAtTime(.001,e+i),r.connect(l),l.connect(c),c.connect(this.sfxGain),r.start(e),r.stop(e+i+.02)}}const il=[];function nl(a){const t=Math.max(0,Math.min(1,a));return 1-Math.pow(1-t,3)}function Fa(a){const t=Math.max(0,Math.min(1,a));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}class bm{constructor(){_(this,"localOverrides",new Map);_(this,"active",!1);_(this,"mode","3d");_(this,"request",null);_(this,"elapsed",0);_(this,"duration",2.8);_(this,"cueTriggered",new Set);_(this,"hooks",null);_(this,"overlay",null);_(this,"sfxVolume",.7)}isActive(){return this.active}getCurrentRequest(){return this.request}setSfxVolume(t){this.sfxVolume=Math.max(0,Math.min(1,t))}setLocalVideoOverride(t,e,i){const n=this.localOverrides.get(t);n&&n.url!==e&&URL.revokeObjectURL(n.url),this.localOverrides.set(t,{url:e,fileName:i})}clearLocalVideoOverride(t){const e=this.localOverrides.get(t);e&&(URL.revokeObjectURL(e.url),this.localOverrides.delete(t))}resolveVideoSource(t){const e=this.localOverrides.get(t);if(e)return{kind:"local_override",src:e.url,fileName:e.fileName};const i=this.findBundledFile(t);if(i)return{kind:"slot_file",src:`./videos/${i}`,fileName:i};const n=Ee[t];if(n?.fallbackFile){const s=this.findBundledFile(n.fallbackFile);if(s)return{kind:"fallback_file",src:`./videos/${s}`,fileName:s}}return{kind:"3d_realtime",src:null,fileName:null}}findBundledFile(t){const e=`${t}.mp4`;if(il.includes(e))return e;const i=`${t}.webm`;return il.includes(i)?i:null}start(t,e,i,n=!1){this.cleanupInternal(),this.active=!0,this.request=t,this.elapsed=0,this.cueTriggered.clear(),this.overlay=e,this.hooks=i;const s=n?{src:null}:this.resolveVideoSource(t.slotId);if(s.src){this.mode="video",e.showVideo(t,s.src,this.sfxVolume,()=>this.finish(!1),()=>{!this.active||!this.request||!this.overlay||this.enterRealtime3D(this.request,this.overlay)},()=>this.skip());return}this.enterRealtime3D(t,e)}enterRealtime3D(t,e){this.mode="3d",this.elapsed=0,this.cueTriggered.clear(),this.duration=t.kind==="intro"?2.8:t.kind==="boss_intro"?3:3.2,e.showLetterbox3D(t,()=>this.skip()),t.kind==="boss_intro"?(this.hooks?.onPlaySfx?.("boss_spawn"),this.hooks?.onScreenShake?.(.75)):t.kind==="victory"?this.hooks?.onPlaySfx?.("victory"):this.hooks?.onPlaySfx?.("spinjitzu")}skip(){this.active&&this.finish(!0)}finish(t){if(!this.active)return;const e=this.hooks;this.cleanupInternal(),e?.onComplete(t)}cleanupInternal(){this.active=!1,this.overlay?.hide(),this.overlay=null,this.hooks=null,this.request=null,this.elapsed=0,this.cueTriggered.clear()}update(t,e,i,n,s){if(!this.active||!this.request||this.mode==="video")return;this.elapsed+=t;const o=Math.min(1,this.elapsed/Math.max(.1,this.duration));this.overlay?.updateProgress(o);const{kind:r,focusX:l,focusZ:c,focusFacing:d,accentColor:h}=this.request;r==="intro"?this.updateIntro3D(o,t,e,i,s,l,c,d,h):r==="boss_intro"?this.updateBossIntro3D(o,t,e,n,s,l,c,d,h):this.updateVictory3D(o,t,e,i,s,l,c,d,h),this.elapsed>=this.duration&&this.finish(!1)}updateIntro3D(t,e,i,n,s,o,r,l,c){if(this.cueTriggered.has("intro_burst")||(this.cueTriggered.add("intro_burst"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.4,duration:1.1,color:c}),s.spawnBrickBurst(o,r,c,14)),t>=.48&&!this.cueTriggered.has("intro_pose")&&(this.cueTriggered.add("intro_pose"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:4.5,duration:.45,color:c}),this.hooks?.onPlaySfx?.("upgrade_pick")),n){const d=t<.46;n.update(e,d?6.5:0,l,!d&&t<.62,d,c),n.group.position.set(o,d?Math.sin(t*Math.PI*3)*.25:0,r)}if(t<.72){const d=nl(t/.72),h=l+.65-d*.85,u=10.5-d*5.2,f=1.9+Math.sin(d*Math.PI)*.65;i.position.set(o+Math.sin(h)*u,f,r+Math.cos(h)*u),i.lookAt(o,1.05,r)}else{const d=Fa((t-.72)/.28),h=l-.2,u=new F(o+Math.sin(h)*5.3,1.9,r+Math.cos(h)*5.3),f=new F(o,22.68,r+15.66);i.position.lerpVectors(u,f,d),i.lookAt(o,1.05-d*.4,r)}}updateBossIntro3D(t,e,i,n,s,o,r,l,c){this.cueTriggered.has("boss_ring")||(this.cueTriggered.add("boss_ring"),s.spawnSkillFx("warn_circle",{x:o,z:r,radius:5.2,duration:1.5,color:c}),s.spawnBrickBurst(o,r,c,18)),t>=.42&&!this.cueTriggered.has("boss_roar_wave")&&(this.cueTriggered.add("boss_roar_wave"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:6.5,duration:.6,color:c}),this.hooks?.onScreenShake?.(.95)),n&&(n.update(e,4,l,t>.4&&t<.5?.08:0,0,0),n.group.position.set(o,0,r));const d=nl(Math.min(1,t/.8)),h=l+.72-d*1.1,u=10-d*4.4,f=1.65+(t>.8?Fa((t-.8)/.2)*8.5:0);i.position.set(o+Math.sin(h)*u,f,r+Math.cos(h)*u),i.lookAt(o,1.7,r)}updateVictory3D(t,e,i,n,s,o,r,l,c){if(!this.cueTriggered.has("vic_1")&&t>=.05&&(this.cueTriggered.add("vic_1"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:5.5,duration:.75,color:"#fbbf24"}),s.spawnBrickBurst(o,r,"#fbbf24",18)),!this.cueTriggered.has("vic_2")&&t>=.45&&(this.cueTriggered.add("vic_2"),s.spawnBrickBurst(o+2.5,r-1.5,c,16),s.spawnBrickBurst(o-2.5,r-1.5,"#38bdf8",16)),!this.cueTriggered.has("vic_3")&&t>=.72&&(this.cueTriggered.add("vic_3"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.8,duration:.9,color:"#fbbf24"})),n){n.update(e,0,l,!1,t>.65,"#fbbf24");const g=Math.abs(Math.sin(t*Math.PI*4))*.45;n.group.position.set(o,g,r)}const d=Fa(t),h=l-.6+d*Math.PI*1.45,u=5.2+Math.sin(t*Math.PI)*2.2,f=1.6+d*2.4;i.position.set(o+Math.sin(h)*u,f,r+Math.cos(h)*u),i.lookAt(o,1.15,r)}dispose(){this.cleanupInternal();for(const t of this.localOverrides.values())URL.revokeObjectURL(t.url);this.localOverrides.clear()}}const qs=new Map;function ss(a,t,e,i,n){const s=qs.get(a);if(s)return s;const o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d");r&&i(r,t,e);const l=new cm(o);return l.colorSpace=n?.srgb===!1?pi:Be,n?.repeatX||n?.repeatY?(l.wrapS=Kn,l.wrapT=Kn,l.repeat.set(n.repeatX??1,n.repeatY??1)):(l.wrapS=gi,l.wrapT=gi),n?.nearest?l.magFilter=We:(l.magFilter=Ke,l.minFilter=ki),l.needsUpdate=!0,qs.set(a,l),l}function ym(){for(const a of qs.values())a.dispose();qs.clear()}function Qn(a,t,e,i,n,s){a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+i-s,e),a.quadraticCurveTo(t+i,e,t+i,e+s),a.lineTo(t+i,e+n-s),a.quadraticCurveTo(t+i,e+n,t+i-s,e+n),a.lineTo(t+s,e+n),a.quadraticCurveTo(t,e+n,t,e+n-s),a.lineTo(t,e+s),a.quadraticCurveTo(t,e,t+s,e),a.closePath()}function Sm(a){const t=he[a];return ss(`ninja_face_${a}`,256,128,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,0,i,16),e.fillRect(0,n-14,i,14),e.fillStyle=t.accentColor,e.fillRect(0,22,i,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,34,i,3);const s=104,o=44,r=(i-s)/2,l=44;e.fillStyle="#18181b",Qn(e,r-3,l-3,s+6,o+6,14),e.fill(),e.fillStyle="#ffd43b",Qn(e,r,l,s,o,12),e.fill(),e.fillStyle=t.color,e.beginPath(),e.moveTo(r-4,l+o-12),e.lineTo(r+s*.5,l+o+5),e.lineTo(r+s+4,l+o-12),e.lineTo(r+s+4,l+o+10),e.lineTo(r-4,l+o+10),e.closePath(),e.fill();const c=i/2-22,d=i/2+22,h=l+22;a==="zane"?(e.fillStyle="#0ea5e9",e.beginPath(),e.arc(c,h,8.5,0,Math.PI*2),e.arc(d,h,8.5,0,Math.PI*2),e.fill(),e.fillStyle="#e0f2fe",e.beginPath(),e.arc(c-2,h-2,3.2,0,Math.PI*2),e.arc(d-2,h-2,3.2,0,Math.PI*2),e.fill()):(e.fillStyle="#111827",e.beginPath(),e.arc(c,h,7.5,0,Math.PI*2),e.arc(d,h,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(c-2.3,h-2.5,2.7,0,Math.PI*2),e.arc(d-2.3,h-2.5,2.7,0,Math.PI*2),e.fill()),e.strokeStyle=a==="kai"?"#451a03":a==="lloyd"?"#a16207":"#111827",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),e.moveTo(c-11,h-12),e.lineTo(c+8,h-8),e.moveTo(d+11,h-12),e.lineTo(d-8,h-8),e.stroke(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i/2,29,5,0,Math.PI*2),e.fill()})}function Em(a){const t=he[a];return ss(`ninja_torso_${a}`,256,256,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle=t.visorColor,e.beginPath(),e.moveTo(i*.25,0),e.lineTo(i*.52,n*.58),e.lineTo(i*.75,0),e.lineTo(i*.62,0),e.lineTo(i*.5,n*.36),e.lineTo(i*.38,0),e.closePath(),e.fill(),e.strokeStyle=t.accentColor,e.lineWidth=6,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.54,n*.58),e.moveTo(i*.7,0),e.lineTo(i*.46,n*.58),e.stroke(),e.fillStyle="#18181b",e.fillRect(0,n*.72,i,n*.16),e.fillStyle=t.accentColor,Qn(e,i*.4,n*.7,i*.2,n*.2,8),e.fill(),e.fillStyle=t.accentColor,e.beginPath(),e.arc(i*.68,n*.38,20,0,Math.PI*2),e.fill(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i*.68,n*.38,12,0,Math.PI*2),e.fill()})}function wm(a){return ss(`enemy_face_${a}`,256,128,(t,e,i)=>{const n=e/2,s=i/2;if(a==="skeleton"||a==="bone_archer"||a==="treasure_goblin"){const r=a==="treasure_goblin";t.fillStyle=r?"#fef08a":a==="bone_archer"?"#cbd5e1":"#f1f5f9",t.fillRect(0,0,e,i),t.fillStyle="#0f172a",t.beginPath(),t.arc(n-24,s-8,13,0,Math.PI*2),t.arc(n+24,s-8,13,0,Math.PI*2),t.fill(),t.fillStyle=r?"#f59e0b":a==="bone_archer"?"#38bdf8":"#ef4444",t.beginPath(),t.arc(n-24,s-8,r?6:4.5,0,Math.PI*2),t.arc(n+24,s-8,r?6:4.5,0,Math.PI*2),t.fill(),t.fillStyle="#0f172a",t.beginPath(),t.moveTo(n,s+2),t.lineTo(n-6,s+14),t.lineTo(n+6,s+14),t.closePath(),t.fill(),t.fillRect(n-30,s+24,60,14),t.fillStyle="#f8fafc";for(let l=-24;l<=20;l+=12)t.fillRect(n+l,s+25,8,12);return}if(a==="serpentine"||a==="boss_pythor"){const r=a==="boss_pythor";t.fillStyle=r?"#7c3aed":"#4d7c0f",t.fillRect(0,0,e,i),t.fillStyle=r?"#5b21b6":"#365314";for(let l=0;l<e;l+=28)t.beginPath(),t.arc(l,18,9,0,Math.PI*2),t.fill();t.fillStyle=r?"#f43f5e":"#facc15",t.beginPath(),t.ellipse(n-24,s-6,13,9,-.25,0,Math.PI*2),t.ellipse(n+24,s-6,13,9,.25,0,Math.PI*2),t.fill(),t.fillStyle="#09090b",t.fillRect(n-26,s-14,4,16),t.fillRect(n+22,s-14,4,16),t.fillStyle="#18181b",Qn(t,n-32,s+16,64,18,6),t.fill(),t.fillStyle="#fef08a",t.beginPath(),t.moveTo(n-24,s+16),t.lineTo(n-18,s+30),t.lineTo(n-12,s+16),t.moveTo(n+12,s+16),t.lineTo(n+18,s+30),t.lineTo(n+24,s+16),t.fill();return}if(a==="stone_charger"){t.fillStyle="#27272a",t.fillRect(0,0,e,i),t.strokeStyle="#f97316",t.lineWidth=4,t.beginPath(),t.moveTo(n-48,12),t.lineTo(n-18,42),t.moveTo(n+48,16),t.lineTo(n+20,44),t.stroke(),t.fillStyle="#fb923c",t.fillRect(n-34,s-10,22,11),t.fillRect(n+12,s-10,22,11),t.fillStyle="#fef08a",t.fillRect(n-28,s-7,10,5),t.fillRect(n+18,s-7,10,5),t.fillStyle="#f97316",t.fillRect(n-26,s+20,52,8);return}if(a==="boss_samukai"){t.fillStyle="#e2e8f0",t.fillRect(0,0,e,i),t.fillStyle="#7f1d1d",t.fillRect(0,0,e,28),t.fillStyle="#b91c1c",t.fillRect(n-42,s+12,84,34),t.fillStyle="#09090b",t.beginPath(),t.arc(n-24,s-8,14,0,Math.PI*2),t.arc(n+24,s-8,14,0,Math.PI*2),t.fill(),t.fillStyle="#ef4444",t.beginPath(),t.arc(n-24,s-8,6,0,Math.PI*2),t.arc(n+24,s-8,6,0,Math.PI*2),t.fill(),t.fillStyle="#f8fafc",t.fillRect(n-22,s+18,8,14),t.fillRect(n-4,s+18,8,14),t.fillRect(n+14,s+18,8,14);return}const o=a==="boss_garmadon";t.fillStyle="#141418",t.fillRect(0,0,e,i),t.fillStyle=o?"#a855f7":"#7c3aed",t.globalAlpha=.25,t.fillRect(0,0,e,i),t.globalAlpha=1,t.fillStyle=o?"#ef4444":"#c084fc",t.beginPath(),t.moveTo(n-38,s-16),t.lineTo(n-10,s-4),t.lineTo(n-34,s+4),t.closePath(),t.fill(),t.beginPath(),t.moveTo(n+38,s-16),t.lineTo(n+10,s-4),t.lineTo(n+34,s+4),t.closePath(),t.fill(),t.fillStyle="#f8fafc",Qn(t,n-28,s+18,56,15,5),t.fill(),t.fillStyle="#18181b";for(let r=n-18;r<=n+18;r+=12)t.fillRect(r,s+18,2.5,15)})}function Ls(a,t,e,i=12,n=12){return ss(`ground_stud_${a}_${i}_${n}`,256,256,(s,o,r)=>{s.fillStyle=t,s.fillRect(0,0,o,r);const l=4,c=o/l;s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=3;for(let d=0;d<l;d++)for(let h=0;h<l;h++){const u=d*c,f=h*c;(d+h)%2===0&&(s.fillStyle=e,s.globalAlpha=.08,s.fillRect(u+2,f+2,c-4,c-4),s.globalAlpha=1),s.strokeRect(u,f,c,c);const g=u+c*.5,v=f+c*.5,m=c*.27;s.fillStyle="rgba(0,0,0,0.28)",s.beginPath(),s.arc(g+2,v+3,m,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(g,v,m,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2.5,s.beginPath(),s.arc(g-1,v-1,m*.85,Math.PI*.9,Math.PI*1.9),s.stroke()}},{repeatX:i,repeatY:n})}function Di(a,t=4,e=4){return ss(`pattern_${a}_${t}_${e}`,256,256,(i,n,s)=>{if(a==="roof_red"||a==="roof_jade"){const l=a==="roof_red"?"#b91c1c":"#047857",c=a==="roof_red"?"#7f1d1d":"#064e3b",d=a==="roof_red"?"#ef4444":"#10b981";i.fillStyle=l,i.fillRect(0,0,n,s);const h=8,u=s/h;for(let f=0;f<h;f++){i.fillStyle=c,i.fillRect(0,f*u+u-5,n,5);for(let g=0;g<n;g+=32)i.fillStyle=d,i.globalAlpha=.25,i.beginPath(),i.arc(g+16,f*u+12,10,0,Math.PI),i.fill(),i.globalAlpha=1}return}if(a==="wood_plank"){i.fillStyle="#92400e",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=32){i.fillStyle=l%64===0?"#78350f":"#a16207",i.fillRect(0,l+2,n,28);for(let c=32;c<n;c+=64)i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.arc(c,l+16,6,0,Math.PI*2),i.fill()}return}if(a==="water_stud"){i.fillStyle="#0284c7",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=64)for(let c=0;c<n;c+=64)i.fillStyle="rgba(186, 230, 253, 0.22)",i.beginPath(),i.arc(c+32,l+32,18,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(224, 242, 254, 0.35)",i.lineWidth=3,i.beginPath(),i.arc(c+32,l+32,24,0,Math.PI*1.2),i.stroke();return}i.fillStyle="#991b1b",i.fillRect(0,0,n,s);const o=32,r=64;i.strokeStyle="rgba(0,0,0,0.32)",i.lineWidth=3;for(let l=0;l<s/o;l++){const c=l%2*(r/2);for(let d=-1;d<n/r+1;d++)i.strokeRect(d*r+c,l*o,r,o)}},{repeatX:t,repeatY:e})}let Qi=null;function Ho(){return Qi||(Qi={headCyl:new Lt(.27,.27,.44,16),stud:new Lt(.13,.13,.09,12),torso:new Rt(.56,.56,.34),hip:new Rt(.54,.14,.3),leg:new Rt(.22,.42,.28),arm:new Rt(.16,.44,.18),claw:new nn(.085,.032,8,12,Math.PI*1.45),shoulder:new Rt(.24,.2,.34),swordBlade:new Rt(.07,.72,.04),swordHilt:new Lt(.035,.035,.18,8),cape:new Rt(.56,.68,.06),tailSeg:new Lt(.2,.26,.34,12)},Qi)}const Ys=new Map;let mi=null;function Tm(){return mi||(mi={flash:new Qt({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.9,roughness:.2}),chill:new Qt({color:"#bae6fd",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.25}),burn:new Qt({color:"#fed7aa",emissive:"#f97316",emissiveIntensity:.5,roughness:.35})},mi)}function ks(a,t,e=.45,i=.15,n,s,o=0){const r=Ys.get(a);if(r)return r;const l=new Qt({color:t,roughness:e,metalness:i,map:n??null,emissive:s?new Wt(s):new Wt("#000000"),emissiveIntensity:o});return Ys.set(a,l),l}function Cm(){Qi&&(Object.values(Qi).forEach(a=>a.dispose()),Qi=null);for(const a of Ys.values())a.dispose();Ys.clear(),mi&&(mi.flash.dispose(),mi.chill.dispose(),mi.burn.dispose(),mi=null)}function Zs(a){const t=Ho().claw,e=new z(t,a);return e.rotation.x=Math.PI*.5,e.rotation.z=-Math.PI*.22,e.position.set(0,-.25,.04),e}function Vo(a){a.traverse(t=>{t instanceof z&&(t.castShadow=!0,t.receiveShadow=!0)})}function tc(a){const t=he[a],e=Ho(),i=new Pt,n=new Pt;i.add(n);const s=new Qt({color:t.color,roughness:.35,metalness:.12}),o=new Qt({color:t.accentColor,roughness:.28,metalness:.35}),r=new Qt({color:t.visorColor,roughness:.45,metalness:.15}),l=new Qt({color:"#ffd43b",roughness:.35,metalness:.05}),c=new Qt({map:Sm(a),roughness:.32,metalness:.05}),d=new Qt({map:Em(a),roughness:.38,metalness:.1}),h=new Qt({color:"#fbbf24",roughness:.2,metalness:.78,emissive:"#f59e0b",emissiveIntensity:.15}),u=[s,o,r,l,c,d],f=new z(e.hip,r);f.position.y=.46,n.add(f);const g=new Pt;g.position.set(-.14,.42,0);const v=new z(e.leg,s);v.position.y=-.21,g.add(v),n.add(g);const m=new Pt;m.position.set(.14,.42,0);const p=new z(e.leg,s);p.position.y=-.21,m.add(p),n.add(m);const M=[s,s,s,s,d,s],x=new z(e.torso,M);x.position.y=.81,n.add(x);const b=new z(e.shoulder,o);b.position.set(-.32,1.04,0),b.scale.set(.7,.65,.85),n.add(b);const P=new z(e.shoulder,o);P.position.set(.32,1.04,0),P.scale.set(.7,.65,.85),n.add(P);const T=new Pt;T.position.set(-.36,1,0);const A=new z(e.arm,s);A.position.y=-.18,T.add(A),T.add(Zs(l)),n.add(T);const D=new Pt;D.position.set(.36,1,0);const w=new z(e.arm,s);w.position.y=-.18,D.add(w),D.add(Zs(l)),n.add(D);const y=new Pt;y.position.y=1.32,n.add(y);const R=[c,s,s],N=new z(e.headCyl,R);N.rotation.y=Math.PI,y.add(N);const B=new z(new Lt(.285,.295,.14,16),s);B.position.y=.19,y.add(B);const X=new z(e.stud,o);X.position.y=.29,y.add(X);const j=new Rt(.08,.04,.42),W=new z(j,o);W.position.set(-.09,.09,-.34),W.rotation.y=.24,y.add(W);const Z=new z(j,o);Z.position.set(.09,.06,-.34),Z.rotation.y=-.24,y.add(Z);const G=new Pt;if(G.position.set(0,.85,-.22),n.add(G),t.weaponType==="katana"||t.weaponType==="dao"){const At=t.weaponType==="katana"?2:1;for(let wt=0;wt<At;wt++){const $t=new Pt,k=new z(e.swordBlade,h);k.position.y=.22;const Se=new z(e.swordHilt,r);Se.position.y=-.22,$t.add(k,Se),$t.rotation.z=At===2?wt===0?.55:-.55:.48,$t.position.x=At===2?wt===0?-.05:.05:0,G.add($t)}}else if(t.weaponType==="nunchaku"){const At=new Lt(.04,.04,.36,8),wt=new z(At,h);wt.position.set(-.1,0,0),wt.rotation.z=.35;const $t=new z(At,h);$t.position.set(.1,0,0),$t.rotation.z=-.35,G.add(wt,$t)}else if(t.weaponType==="shuriken"){const At=new z(new Oi(.24,0),h);At.scale.set(1,1,.24),G.add(At)}else{const At=new z(new Lt(.035,.035,1.05,8),r);At.rotation.z=-.45;const wt=new z(new Rt(.42,.14,.05),h);wt.position.set(-.18,.42,0),wt.rotation.z=-.2,G.add(At,wt)}Vo(n);const tt=new Pt;tt.visible=!1,i.add(tt);const ot=new Wt(t.color),vt=new Wt(t.accentColor),Ft=new ue({color:ot,transparent:!0,opacity:.42,side:re,depthWrite:!1}),te=new ue({color:vt,transparent:!0,opacity:.62,side:re,depthWrite:!1}),q=new ue({color:vt,transparent:!0,opacity:.8,side:re,depthWrite:!1}),et=new z(new be(1.55,2.3,18,1,!0),Ft);et.rotation.x=Math.PI,et.position.y=1.15,tt.add(et);const gt=new z(new be(1.02,2,14,1,!0),te);gt.rotation.x=Math.PI,gt.position.y=1.05,tt.add(gt);const rt=[];for(let At=0;At<3;At++){const wt=.68+At*.42,$t=new z(new nn(wt,.055,8,24),q);$t.rotation.x=Math.PI*.5+(At%2===0?.14:-.14),$t.position.y=.45+At*.52,tt.add($t),rt.push($t)}let bt=0,Tt=0,Bt=t.color;return{group:i,update(At,wt,$t,k,Se,Ht){if(i.rotation.y=$t,Se){tt.visible=!0,Ht&&Ht!==Bt&&(Bt=Ht,Ft.color.set(Ht)),Tt+=At*24,n.rotation.y=Tt,n.position.y=.12+Math.sin(Tt*.6)*.05,n.rotation.x=0,et.rotation.y=Tt*.8,gt.rotation.y=-Tt*1.15,rt.forEach((Vt,yt)=>{Vt.rotation.z=Tt*(yt%2===0?1.2:-1.4);const ie=1+Math.sin(Tt*.35+yt)*.08;Vt.scale.set(ie,ie,1)}),T.rotation.z=-1.1,D.rotation.z=1.1,T.rotation.x=0,D.rotation.x=0,g.rotation.x=.25,m.rotation.x=-.25;return}if(tt.visible=!1,n.rotation.y=0,T.rotation.z=0,D.rotation.z=0,wt>.25||k){const Vt=k?18:Math.min(15,7+wt*.9);bt+=At*Vt;const yt=Math.sin(bt)*(k?.85:.62);g.rotation.x=yt,m.rotation.x=-yt,T.rotation.x=-yt*.85,D.rotation.x=yt*.85,n.position.y=Math.abs(Math.cos(bt))*.06,n.rotation.x=k?.32:.09,W.rotation.x=-.22+Math.sin(bt*1.5)*.16,Z.rotation.x=-.22-Math.sin(bt*1.5)*.16}else bt+=At*2.5,g.rotation.x*=.82,m.rotation.x*=.82,T.rotation.x*=.82,D.rotation.x*=.82,n.rotation.x*=.82,n.position.y=Math.sin(bt)*.025,W.rotation.x=-.08+Math.sin(bt)*.05,Z.rotation.x=-.08-Math.sin(bt)*.05},setFlash(At){for(const wt of u)wt.emissive.set(At?"#ffffff":"#000000"),wt.emissiveIntensity=At?.85:0}}}function ec(a){const t=Ho(),e=new Pt,i=new Pt;e.add(i);const n=a==="boss_samukai"||a==="boss_pythor"||a==="boss_garmadon",o={skeleton:{main:"#e2e8f0",accent:"#94a3b8",dark:"#334155",scale:.96},bone_archer:{main:"#cbd5e1",accent:"#38bdf8",dark:"#1e293b",scale:.96},serpentine:{main:"#65a30d",accent:"#facc15",dark:"#365314",scale:1},stone_charger:{main:"#3f3f46",accent:"#f97316",dark:"#18181b",scale:1.32},shadow_elite:{main:"#2e1065",accent:"#c084fc",dark:"#09090b",scale:1.24},treasure_goblin:{main:"#fef08a",accent:"#f59e0b",dark:"#78350f",scale:1.05},boss_samukai:{main:"#f1f5f9",accent:"#dc2626",dark:"#450a0a",scale:1.95},boss_pythor:{main:"#7c3aed",accent:"#a3e635",dark:"#3b0764",scale:2.05},boss_garmadon:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:2.3}}[a];i.scale.setScalar(o.scale);const r=ks(`${a}_main`,o.main,.45,.15),l=ks(`${a}_accent`,o.accent,.35,.3,void 0,n||a==="stone_charger"||a==="shadow_elite"||a==="treasure_goblin"?o.accent:void 0,n?.28:a==="treasure_goblin"?.35:.15),c=ks(`${a}_dark`,o.dark,.55,.2),d=ks(`${a}_face`,"#ffffff",.35,.05,wm(a)),h=[],u=(y,R)=>{y.userData.origMat=R,h.push(y)};let f=null,g=null;const v=[];if(a==="serpentine"||a==="boss_pythor"){const y=new z(t.tailSeg,r);y.position.set(0,.34,0),u(y,r),i.add(y);for(let R=0;R<3;R++){const N=new z(t.tailSeg,R%2===0?l:r);N.scale.set(.82-R*.16,.72,.82-R*.16),N.position.set(0,.18,-.28-R*.24),N.rotation.x=Math.PI*.38,u(N,N.material),i.add(N),v.push(N)}}else{const y=new z(t.hip,c);y.position.y=.46,u(y,c),i.add(y),f=new Pt,f.position.set(-.14,.42,0);const R=new z(t.leg,c);R.position.y=-.21,u(R,c),f.add(R),i.add(f),g=new Pt,g.position.set(.14,.42,0);const N=new z(t.leg,c);N.position.y=-.21,u(N,c),g.add(N),i.add(g)}const m=a==="serpentine"||a==="boss_pythor"?.76:.81,p=new z(t.torso,r);p.position.y=m,a==="stone_charger"&&p.scale.set(1.22,1.05,1.15),u(p,r),i.add(p);const M=new Pt;M.position.y=m+.51,i.add(M);const x=[d,r,r],b=new z(t.headCyl,x);b.rotation.y=Math.PI,u(b,x),M.add(b);const P=new z(t.stud,r);if(P.position.y=.25,u(P,r),M.add(P),a==="bone_archer"){const y=new z(new Lt(.3,.32,.22,12),c);y.position.y=.16,u(y,c),M.add(y)}else if(a==="serpentine"||a==="boss_pythor"){const y=new z(new be(.18,.42,6),l);y.position.set(0,.34,-.05),y.rotation.x=-.4,u(y,l),M.add(y)}else if(a==="stone_charger"){const y=new z(new be(.08,.28,6),l);y.position.set(-.22,.24,.06),y.rotation.z=.5;const R=new z(new be(.08,.28,6),l);R.position.set(.22,.24,.06),R.rotation.z=-.5,u(y,l),u(R,l),M.add(y,R)}else if(a==="shadow_elite"){const y=new z(t.cape,c);y.position.set(0,m-.12,-.22),y.rotation.x=.16,u(y,c),i.add(y)}else if(a==="boss_samukai"){const y=new z(new Lt(.32,.34,.2,12),c);y.position.y=.2;const R=new z(new Rt(.54,.14,.12),l);R.position.y=.32,u(y,c),u(R,l),M.add(y,R)}else if(a==="boss_garmadon"){const y=new z(new Lt(.33,.36,.24,12),c);y.position.y=.18;const R=new z(new Rt(.46,.16,.38),l);R.position.y=.36;const N=new z(new be(.07,.35,6),l);N.position.set(-.26,.36,.08),N.rotation.z=.45;const B=new z(new be(.07,.35,6),l);B.position.set(.26,.36,.08),B.rotation.z=-.45,u(y,c),u(R,l),u(N,l),u(B,l),M.add(y,R,N,B);const X=new z(t.cape,l);X.position.set(0,m-.14,-.24),X.rotation.x=.2,u(X,l),i.add(X)}else if(a==="treasure_goblin"){const y=new z(new Rt(.58,.42,.4),l);y.position.set(0,m+.04,-.34);const R=new z(new Rt(.6,.1,.42),c);R.position.set(0,m+.08,-.34);const N=new z(t.stud,l);N.position.set(0,m+.28,-.34),u(y,l),u(R,c),u(N,l),i.add(y,R,N)}const T=[],A=(y,R)=>{const N=new Pt;N.position.set(-.37,y,0);const B=new z(t.arm,r);B.position.y=-.18;const X=Zs(c);u(B,r),u(X,c),N.add(B,X);const j=new Pt;j.position.set(.37,y,0);const W=new z(t.arm,r);W.position.y=-.18;const Z=Zs(c);if(u(W,r),u(Z,c),j.add(W,Z),a==="bone_archer"){const G=new z(new nn(.26,.035,6,12,Math.PI),l);G.rotation.z=-Math.PI*.5,G.position.set(0,-.26,.22),u(G,l),j.add(G)}else if(a!=="treasure_goblin"){const G=new z(t.swordBlade,l);if(G.position.set(0,-.26,.34),G.rotation.x=Math.PI*.45,u(G,l),j.add(G),a==="shadow_elite"||a==="boss_samukai"||a==="boss_garmadon"){const tt=new z(t.swordBlade,l);tt.position.set(0,-.26,.34),tt.rotation.x=Math.PI*.45,u(tt,l),N.add(tt)}}i.add(N,j),T.push(N,j)};A(m+.19),(a==="boss_samukai"||a==="boss_garmadon")&&A(m-.07),Vo(i);let D=Math.random()*Math.PI*2,w="normal";return{group:e,update(y,R,N,B,X,j){e.rotation.y=N;const W=R>.1?6+R*1.1:2.5;D+=y*W;const Z=R>.1?Math.sin(D)*.55:Math.sin(D)*.08;f&&g&&(f.rotation.x=Z,g.rotation.x=-Z),v.forEach((tt,ot)=>{tt.position.x=Math.sin(D-ot*.7)*(.09+ot*.05)}),T.forEach((tt,ot)=>{const vt=ot%2===0?-1:1;tt.rotation.x=-.35+Z*.65*vt}),i.position.y=R>.1?Math.abs(Math.cos(D))*.05:0;const G=B>0?"flash":X>0?"chill":j>0?"burn":"normal";if(G!==w){w=G;const tt=Tm();for(const ot of h)ot.material=G==="normal"?ot.userData.origMat:tt[G]}}}}function Am(a){const t=new Pt,e=new Qt({color:"#fbbf24",roughness:.22,metalness:.78,emissive:"#d97706",emissiveIntensity:.25}),i=new Qt({color:"#1e293b",roughness:.45,metalness:.35});if(a==="gold_titan"){const n=new z(new Rt(1.4,1.5,.9),e);n.position.y=2;const s=new z(new Lt(.28,.28,.15,16),new ue({color:"#38bdf8"}));s.rotation.x=Math.PI*.5,s.position.set(0,2.1,.45);const o=new z(new Rt(.68,.58,.62),e);o.position.y=3.05;const r=new z(new Rt(.48,1.2,.56),i);r.position.set(-.42,.6,0);const l=new z(new Rt(.48,1.2,.56),i);l.position.set(.42,.6,0);const c=new z(new Rt(.45,1.35,.48),e);c.position.set(-1.05,1.9,.2);const d=new z(new Rt(.45,1.35,.48),e);d.position.set(1.05,1.9,.2),t.add(n,s,o,r,l,c,d)}else if(a==="element_dragon"){const n=new Qt({color:"#22c55e",emissive:"#15803d",emissiveIntensity:.3,roughness:.3}),s=new z(new Rt(.85,.65,1.15),n);s.position.set(0,2.5,1.2);const o=new z(new be(.1,.6,6),e);o.position.set(-.28,2.95,.9),o.rotation.x=-.5;const r=o.clone();r.position.x=.28;const l=new z(new Rt(.95,.72,1.9),n);l.position.set(0,2.4,-.2);const c=new Rt(2.1,.08,1),d=new z(c,e);d.position.set(-1.45,2.65,-.1),d.rotation.z=.24;const h=new z(c,e);h.position.set(1.45,2.65,-.1),h.rotation.z=-.24,t.add(s,o,r,l,d,h)}else if(a==="bounty_barrage"){const n=new Qt({color:"#dc2626",emissive:"#991b1b",emissiveIntensity:.35,transparent:!0,opacity:.88}),s=new z(new Rt(1.4,.7,3),n);s.position.y=4.2;const o=new z(new be(.65,1.1,4),e);o.rotation.x=Math.PI*.5,o.rotation.y=Math.PI*.25,o.position.set(0,4.3,1.95);const r=new ue({color:"#fef3c7",transparent:!0,opacity:.85,side:re}),l=new z(new Ve(1.5,1.4),r);l.position.set(0,5.2,0),t.add(s,o,l)}else if(a==="spinjitzu_turret"){const n=new Qt({color:"#2563eb",emissive:"#1d4ed8",emissiveIntensity:.25,roughness:.3}),s=new z(new Lt(.65,.8,.45,8),i);s.position.y=.22;const o=new z(new Lt(.48,.52,.62,12),n);o.position.y=.75;const r=new Lt(.08,.08,.95,8),l=new z(r,e);l.rotation.x=Math.PI*.5,l.position.set(-.22,.82,.55);const c=l.clone();c.position.x=.22,t.add(s,o,l,c)}else{const n=new ue({color:"#fef08a"}),s=new z(new Lt(.45,.38,.85,8),n);s.position.y=1.95;const o=new z(new be(.62,.35,8),e);o.position.y=2.52;const r=new z(new Lt(.32,.2,.22,8),i);r.position.y=1.42;const l=new z(new nn(1.15,.05,8,28),new ue({color:"#fde047",transparent:!0,opacity:.75}));l.rotation.x=Math.PI*.5,l.position.y=.2,t.add(s,o,r,l)}return Vo(t),t}function Hs(a,t,e,i,n){const s=a.getPixelRatio(),o=e.aspect,r=Math.max(1,i.clientWidth),l=Math.max(1,i.clientHeight);try{a.setPixelRatio(1),a.setSize(1920,1080,!1),e.aspect=16/9,e.updateProjectionMatrix(),a.render(t,e);const c=a.domElement.toDataURL("image/png"),d=document.createElement("a");return d.href=c,d.download=n.endsWith(".png")?n:`${n}.png`,document.body.appendChild(d),d.click(),d.remove(),!0}catch{return!1}finally{a.setPixelRatio(s),a.setSize(r,l,!1),e.aspect=o,e.updateProjectionMatrix(),a.render(t,e)}}class Rm{constructor(t,e,i,n,s,o,r){_(this,"scene");_(this,"camera");_(this,"renderer");_(this,"container");_(this,"fxSystem");_(this,"cinematicDirector");_(this,"onStateChange");_(this,"active",!1);_(this,"state");_(this,"ninjaRig",null);_(this,"bossRig",null);_(this,"actorPos",{x:0,z:14});_(this,"actorFacing",0);_(this,"actorScaleHeight",1.1);_(this,"draggingMode","none");_(this,"lastPointerX",0);_(this,"lastPointerY",0);_(this,"animClock",0);_(this,"onPointerDown",t=>{!this.active||this.cinematicDirector.isActive()||t.target===this.renderer.domElement&&(this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.draggingMode=t.button===2||t.shiftKey?"pan":"orbit")});_(this,"onPointerMove",t=>{if(!this.active||this.draggingMode==="none")return;const e=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.state.keyframe="custom",this.draggingMode==="orbit"?(this.state.yaw-=e*.008,this.state.pitch=Math.max(-.15,Math.min(1.15,this.state.pitch+i*.006))):(this.state.lateralOffset=Math.max(-4,Math.min(4,this.state.lateralOffset-e*.012)),this.state.heightOffset=Math.max(.2,Math.min(4.2,this.state.heightOffset+i*.012))),this.emitState()});_(this,"onPointerUp",()=>{this.draggingMode="none"});_(this,"onWheel",t=>{!this.active||this.cinematicDirector.isActive()||(t.preventDefault(),this.state.keyframe="custom",this.state.distance=Math.max(2.6,Math.min(18,this.state.distance+t.deltaY*.006)),this.emitState())});_(this,"onContextMenu",t=>{this.active&&t.preventDefault()});this.scene=t,this.camera=e,this.renderer=i,this.container=n,this.fxSystem=s,this.cinematicDirector=o,this.onStateChange=r;const l=Ee.intro_kai;this.state={slotId:"intro_kai",zoneId:l.defaultZoneId,pose:l.startPreset.pose,frozen:!1,keyframe:"start",yaw:l.startPreset.yaw,pitch:l.startPreset.pitch,distance:l.startPreset.distance,heightOffset:l.startPreset.heightOffset,lateralOffset:l.startPreset.lateralOffset,videoSourceKind:"3d_realtime",videoFileName:null,expectedFileName:"intro_kai.mp4",statusMessage:"左键拖拽旋转视角 · 滚轮缩放 · 右键调整构图高度"};const c=this.renderer.domElement;c.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),c.addEventListener("wheel",this.onWheel,{passive:!1}),c.addEventListener("contextmenu",this.onContextMenu)}isActive(){return this.active}getState(){return{...this.state}}getActorFocus(){return{...this.actorPos}}getNinjaRig(){return this.ninjaRig}getBossRig(){return this.bossRig}enter(t="intro_kai"){this.active=!0,this.selectSlot(t)}exit(){this.active=!1,this.draggingMode="none",this.clearActors()}selectSlot(t){const e=Ee[t];this.state.slotId=t,this.state.zoneId=e.defaultZoneId,this.state.keyframe="start",this.state.frozen=!1,this.applyCameraPreset(e.startPreset),this.spawnActorForSlot(t),this.placeActorAtZone(e.defaultZoneId),this.refreshVideoStatus(),this.state.statusMessage=`已切换到【${e.label}】，推荐视频文件名：public/videos/${t}.mp4`,this.emitState()}selectZone(t){if(!si[t])return;this.state.zoneId=t,this.placeActorAtZone(t);const e=bi.find(i=>i.id===t)?.name??t;this.state.statusMessage=`已转移拍摄场景到【${e}】`,this.emitState()}setPose(t){this.state.pose=t;const e=Ee[this.state.slotId];t==="spinjitzu"?this.fxSystem.spawnSkillFx("spinjitzu",{x:this.actorPos.x,z:this.actorPos.z,radius:3.2,duration:.9,color:e.accentColor}):(t==="victory"||t==="boss_roar")&&this.fxSystem.spawnSkillFx("shockwave",{x:this.actorPos.x,z:this.actorPos.z,radius:4.2,duration:.6,color:e.accentColor}),this.emitState()}toggleFrozen(){this.state.frozen=!this.state.frozen,this.state.statusMessage=this.state.frozen?"画面已定格，可自由绕行选角度后点击拍图":"动作已恢复播放",this.emitState()}applyKeyframe(t){const e=Ee[this.state.slotId],i=t==="start"?e.startPreset:e.endPreset;this.state.keyframe=t,this.applyCameraPreset(i),this.state.statusMessage=t==="start"?"已定位到推荐【首帧机位】":"已定位到推荐【尾帧机位】",this.emitState()}resetCamera(){const t=this.state.keyframe==="end"?"end":"start";this.applyKeyframe(t)}captureCurrentFrame(){const t=this.state.keyframe==="start"?"start":this.state.keyframe==="end"?"end":"custom",e=`${this.state.slotId}_${t}.png`,i=Hs(this.renderer,this.scene,this.camera,this.container,e);this.state.statusMessage=i?`✅ 已导出 1920×1080 纯净截图：${e}`:"❌ 截图导出失败，请重试",this.emitState()}captureStartAndEndPair(){const t=Ee[this.state.slotId],e={keyframe:this.state.keyframe,yaw:this.state.yaw,pitch:this.state.pitch,distance:this.state.distance,heightOffset:this.state.heightOffset,lateralOffset:this.state.lateralOffset,pose:this.state.pose,actorFacing:this.actorFacing};this.applyCameraPreset(t.startPreset),this.updateCameraNow(),this.stepActorPose(.016);const i=Hs(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_start.png`);this.applyCameraPreset(t.endPreset),this.updateCameraNow(),this.stepActorPose(.016);const n=Hs(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_end.png`);this.state.keyframe=e.keyframe,this.state.yaw=e.yaw,this.state.pitch=e.pitch,this.state.distance=e.distance,this.state.heightOffset=e.heightOffset,this.state.lateralOffset=e.lateralOffset,this.state.pose=e.pose,this.actorFacing=e.actorFacing,this.updateCameraNow(),this.state.statusMessage=i&&n?`✅ 已连拍首尾两帧：${this.state.slotId}_start.png & _end.png`:"⚠️ 部分截图导出未成功，请检查浏览器下载权限",this.emitState()}buildPreviewRequest(){const t=Ee[this.state.slotId];return{kind:t.kind,slotId:t.slotId,ninjaId:t.ninjaId,bossKind:t.bossKind,focusX:this.actorPos.x,focusZ:this.actorPos.z,focusFacing:this.actorFacing,title:t.title,subtitle:t.subtitle,accentColor:t.accentColor,badge:t.badge}}refreshVideoStatus(){const t=this.cinematicDirector.resolveVideoSource(this.state.slotId);this.state.videoSourceKind=t.kind,this.state.videoFileName=t.fileName,this.state.expectedFileName=`${this.state.slotId}.mp4`,this.emitState()}update(t){this.active&&(this.state.frozen||(this.animClock+=t,this.stepActorPose(t)),this.updateCameraNow())}stepActorPose(t){const e=this.state.frozen?0:t,i=this.state.pose,n=Ee[this.state.slotId];if(this.ninjaRig){const s=i==="run"||i==="spinjitzu"?6.5:i==="dash"?9:0,o=i==="dash",r=i==="spinjitzu",l=n.ninjaId?he[n.ninjaId].accentColor:"#fbbf24";this.ninjaRig.update(e,s,this.actorFacing,o,r,l);const c=i==="victory"?Math.abs(Math.sin(this.animClock*4.5))*.42:i==="dash"?.14:0;this.ninjaRig.group.position.set(this.actorPos.x,c,this.actorPos.z)}if(this.bossRig){const s=i==="boss_roar"||i==="run"?4.4:0;this.bossRig.update(e,s,this.actorFacing,0,0,0);const o=i==="boss_roar"?Math.abs(Math.sin(this.animClock*3.8))*.18:0;this.bossRig.group.position.set(this.actorPos.x,o,this.actorPos.z)}}updateCameraNow(){const{yaw:t,pitch:e,distance:i,heightOffset:n,lateralOffset:s}=this.state,o=Math.cos(e),r=this.actorPos.x+Math.sin(t)*o*i+Math.cos(t)*s,l=Math.max(.45,n+Math.sin(e)*i),c=this.actorPos.z+Math.cos(t)*o*i-Math.sin(t)*s;this.camera.position.set(r,l,c),this.camera.lookAt(this.actorPos.x+Math.cos(t)*s*.35,this.actorScaleHeight,this.actorPos.z-Math.sin(t)*s*.35)}applyCameraPreset(t){this.state.yaw=t.yaw,this.state.pitch=t.pitch,this.state.distance=t.distance,this.state.heightOffset=t.heightOffset,this.state.lateralOffset=t.lateralOffset,this.state.pose=t.pose,this.actorFacing=t.actorFacing}spawnActorForSlot(t){this.clearActors();const e=Ee[t];e.ninjaId?(this.ninjaRig=tc(e.ninjaId),this.scene.add(this.ninjaRig.group),this.actorScaleHeight=1.05):e.bossKind&&(this.bossRig=ec(e.bossKind),this.scene.add(this.bossRig.group),this.actorScaleHeight=1.65)}placeActorAtZone(t){const e=si[t]??si.dojo_plaza;this.actorPos={x:e.x,z:e.z},this.ninjaRig&&this.ninjaRig.group.position.set(e.x,0,e.z),this.bossRig&&this.bossRig.group.position.set(e.x,0,e.z)}clearActors(){this.ninjaRig&&(this.scene.remove(this.ninjaRig.group),this.ninjaRig=null),this.bossRig&&(this.scene.remove(this.bossRig.group),this.bossRig=null)}emitState(){this.onStateChange(this.getState())}dispose(){this.clearActors();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("wheel",this.onWheel),t.removeEventListener("contextmenu",this.onContextMenu)}}const Pm=4.2;class Dm{constructor(){_(this,"statsMap",new Map);_(this,"cooldowns",new Map);_(this,"enemyAuras",new Map);_(this,"elapsedSec",0);_(this,"isResolvingReaction",!1);_(this,"ninjaId","kai");this.reset()}reset(t="kai"){this.ninjaId=t,this.elapsedSec=0,this.isResolvingReaction=!1,this.statsMap.clear(),this.cooldowns.clear(),this.enemyAuras.clear();for(const e of Ji)this.statsMap.set(e.id,{id:e.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}),this.cooldowns.set(e.id,0)}setNinjaId(t){this.ninjaId=t}update(t,e){this.elapsedSec+=t;for(const[i,n]of this.cooldowns.entries())n>0&&this.cooldowns.set(i,Math.max(0,n-t));for(const[i,n]of this.enemyAuras.entries()){if(e&&!e.has(i)){this.enemyAuras.delete(i);continue}for(const[s,o]of n.entries())o<=this.elapsedSec&&n.delete(s);n.size===0&&this.enemyAuras.delete(i)}}syncActiveSynergies(t){const e=new Set,i=new Set;for(const n of t)e.add(n.id),i.add(se[n.id].element);for(const n of Ji){const s=this.statsMap.get(n.id);if(!s)continue;const o=i.has(n.elements[0])&&i.has(n.elements[1]),r=e.has(n.skillsHint[0])&&e.has(n.skillsHint[1]);s.active=o||r}return this.getStats()}previewNewSynergies(t,e){if(t.some(l=>l.id===e))return[];const i=new Set(t.map(l=>se[l.id].element)),n=new Set(t.map(l=>l.id)),s=new Set(i);s.add(se[e].element);const o=new Set(n);o.add(e);const r=[];for(const l of Ji){if(i.has(l.elements[0])&&i.has(l.elements[1])||n.has(l.skillsHint[0])&&n.has(l.skillsHint[1]))continue;(s.has(l.elements[0])&&s.has(l.elements[1])||o.has(l.skillsHint[0])&&o.has(l.skillsHint[1]))&&r.push(l.id)}return r}getStats(){return Ji.map(t=>{const e=this.statsMap.get(t.id);return e?{...e}:{id:t.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}})}isSynergyActive(t){return this.statsMap.get(t)?.active??!1}tryTriggerElementReaction(t,e,i,n,s,o){if(this.isResolvingReaction)return;const r=this.getOrCreateAuraMap(t.id);t.burnTimer>0&&!r.has("fire")&&r.set("fire",this.elapsedSec+Math.min(t.burnTimer,2.5)),t.shockTimer>0&&!r.has("lightning")&&r.set("lightning",this.elapsedSec+Math.min(t.shockTimer,2.5)),t.chillTimer>0&&!r.has("ice")&&r.set("ice",this.elapsedSec+Math.min(t.chillTimer,2.5));for(const l of Ji){const c=this.statsMap.get(l.id);if(!c||!c.active||(this.cooldowns.get(l.id)??0)>0)continue;const[h,u]=l.elements;let f=null;if(e===h?f=u:e===u&&(f=h),!(!f||(r.get(f)??0)<=this.elapsedSec)){r.delete(f),this.executeSynergy(l.id,t,t.x,t.z,i,n,s,o);break}}r.set(e,this.elapsedSec+Pm)}triggerDirectSynergy(t,e,i,n,s,o,r){if(this.isResolvingReaction)return!1;const l=this.statsMap.get(t);return!l||!l.active||(this.cooldowns.get(t)??0)>0?!1:(this.executeSynergy(t,null,e,i,n,s,o,r),!0)}getOrCreateAuraMap(t){let e=this.enemyAuras.get(t);return e||(e=new Map,this.enemyAuras.set(t,e)),e}executeSynergy(t,e,i,n,s,o,r,l){const c=kn[t],d=this.statsMap.get(t);if(d){this.isResolvingReaction=!0,this.cooldowns.set(t,c.cooldown);try{const u=1+.25*(s.mods.elem_overload??0),f=this.ninjaId==="kai"?1.15:1,g=c.baseDamage*s.damageMultiplier*u*f,v=c.radius*c.radius;let m=0;const p=(x,b,P)=>{if(x.hp<=0)return;const T=x.hp;r(x,b,P,!0);const A=Math.max(0,Math.min(T,b));m+=A};switch(t){case"overload_blast":{for(const x of o){if(x.hp<=0)continue;const b=x.x-i,P=x.z-n,T=b*b+P*P;if(T<=v&&(p(x,g,"fire"),!x.isBoss&&T>.001)){const A=Math.sqrt(T),D=1.6;x.x+=b/A*D,x.z+=P/A*D}}l.onScreenShake(.28);break}case"superconduct_storm":{for(const x of o){if(x.hp<=0)continue;const b=x.x-i,P=x.z-n;b*b+P*P<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,4),x.chillTimer=Math.max(x.chillTimer,3.2))}l.onScreenShake(.2);break}case"quake_pull":{for(const x of o){if(x.hp<=0)continue;const b=i-x.x,P=n-x.z,T=b*b+P*P;if(T<=v){if(!x.isBoss&&T>.25){const A=Math.sqrt(T),D=Math.min(A*.55,2.6);x.x+=b/A*D,x.z+=P/A*D}p(x,g,"earth")}}l.onScreenShake(.32);break}case"melt_steam":{e&&e.hp>0&&p(e,g*1.8,"fire");for(const x of o){if(x.hp<=0||x===e)continue;const b=x.x-i,P=x.z-n;b*b+P*P<=v&&p(x,g*.9,"fire")}l.onScreenShake(.22);break}case"golden_barrage":{const x=[];for(const P of o){if(P.hp<=0)continue;const T=P.x-i,A=P.z-n,D=T*T+A*A;D<=v&&x.push({enemy:P,d2:D})}x.sort((P,T)=>P.d2-T.d2);const b=Math.min(5,x.length);for(let P=0;P<b;P++){const T=x[P].enemy;p(T,g*1.15,"gold"),l.onSpawnFx("gold_kunai",{x:s.x,z:s.z,targetX:T.x,targetZ:T.z,color:c.color,isGolden:1})}l.onScreenShake(.18);break}case"tide_counter":{for(const x of o){if(x.hp<=0)continue;const b=x.x-i,P=x.z-n,T=b*b+P*P;if(T<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,3),!x.isBoss&&T>.001)){const A=Math.sqrt(T),D=2.1;x.x+=b/A*D,x.z+=P/A*D}}l.onScreenShake(.25);break}}const M=Math.max(Math.round(m),Math.round(g));d.triggerCount+=1,d.totalDamage+=M,d.lastTriggeredAt=this.elapsedSec,l.onSynergyTriggered(t,M,i,n),l.onSpawnFx("synergy_burst",{x:i,z:n,radius:c.radius,color:c.color,synergyId:t}),l.onPlaySfx("synergy")}finally{this.isResolvingReaction=!1}}}}const Lm=.16,sl=2.2,km=.22;class Im{constructor(){_(this,"skills",[]);_(this,"projectiles",[]);_(this,"delayedWaves",[]);_(this,"orbHitCooldowns",new Map);_(this,"synergySystem",new Dm);_(this,"ninjaId","kai");_(this,"nextProjId",1);_(this,"spinjitzuTickTimer",0);_(this,"dashTimer",0);_(this,"dashDirX",0);_(this,"dashDirZ",1);_(this,"orbitAngle",0);_(this,"fxPulseTimer",0);_(this,"shieldRegenCarry",0)}reset(t,e,i,n,s,o){this.ninjaId=t;const r=he[t];this.skills=[{id:r.initialSkill,level:1,maxLevel:Ps,cooldownTimer:.2,maxCooldown:se[r.initialSkill].baseCooldown,isGolden:!1}],this.projectiles=[],this.delayedWaves=[],this.orbHitCooldowns.clear(),this.synergySystem.reset(t),this.synergySystem.syncActiveSynergies(this.skills),this.nextProjId=1,this.spinjitzuTickTimer=0,this.dashTimer=0,this.orbitAngle=0,this.fxPulseTimer=0,this.shieldRegenCarry=0;const l=r.baseHp+i,c=t==="zane"?35:0,d=t==="jay"?sl*.85:sl,h={twin_echo:0,magnet_amp:0,wind_step:0,crit_art:0,elem_overload:0,shield_regen:0,spin_extend:0,reroll_blessing:0};return{x:0,z:0,vx:0,vz:0,facing:0,hp:l,maxHp:l,shield:c,maxShield:c,level:1,xp:0,xpToNext:24,revivesLeft:o,dashCooldown:0,dashMaxCooldown:d,isDashing:!1,spinjitzuCharge:50,spinjitzuActiveTimer:0,spinjitzuMaxTimer:4,invulnTimer:0,speedMultiplier:s,damageMultiplier:r.baseDamage*e,critChance:.05+(t==="kai"?.08:0),magnetRadius:3.6+n,rerollsLeft:1,frenzyTimer:0,frenzyMaxTimer:8,secondWindCount:0,secondWindCooldown:0,mods:h}}getSkills(){return this.skills.map(t=>({...t}))}getSynergies(){return this.synergySystem.getStats()}getSynergySystem(){return this.synergySystem}getProjectiles(){return this.projectiles}addCharge(t,e){const n=1+.2*(t.mods.spin_extend??0);t.spinjitzuCharge=Math.min(100,t.spinjitzuCharge+e*n)}triggerDash(t,e,i,n,s){if(t.dashCooldown>0||t.isDashing)return!1;let o=e,r=i;const l=Math.hypot(o,r);l<.01?(o=Math.sin(t.facing),r=Math.cos(t.facing)):(o/=l,r/=l),this.dashDirX=o,this.dashDirZ=r,this.dashTimer=km,t.isDashing=!0,t.dashCooldown=t.dashMaxCooldown,t.invulnTimer=Math.max(t.invulnTimer,.36);const c=he[n].baseSpeed*t.speedMultiplier*2.85;return t.vx=o*c,t.vz=r*c,t.facing=Math.atan2(o,r),s.onPlaySfx("dash"),s.onSpawnFx("dash",{x:t.x,z:t.z,dirX:o,dirZ:r,color:he[n].accentColor}),!0}triggerSpinjitzu(t,e,i){if(t.spinjitzuCharge<100||t.spinjitzuActiveTimer>0)return!1;const n=he[e];return t.spinjitzuCharge=0,t.spinjitzuActiveTimer=t.spinjitzuMaxTimer,t.invulnTimer=Math.max(t.invulnTimer,.6),this.spinjitzuTickTimer=.01,i.onPlaySfx("spinjitzu"),i.onScreenShake(.24),i.onBanner(`${n.spinjitzuName}！`,n.accentColor),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.8,color:n.color,accentColor:n.accentColor}),!0}update(t,e,i,n,s){const o=new Set;for(const v of i)v.hp>0&&o.add(v.id);if(this.synergySystem.update(t,o),e.invulnTimer>0&&(e.invulnTimer=Math.max(0,e.invulnTimer-t)),e.frenzyTimer>0&&(e.frenzyTimer=Math.max(0,e.frenzyTimer-t)),e.secondWindCooldown>0&&(e.secondWindCooldown=Math.max(0,e.secondWindCooldown-t)),e.dashCooldown>0&&(e.dashCooldown=Math.max(0,e.dashCooldown-t)),this.dashTimer>0)if(this.dashTimer-=t,this.dashTimer<=0)this.dashTimer=0,e.isDashing=!1;else{const v=he[this.ninjaId].baseSpeed*e.speedMultiplier*2.85;e.vx=this.dashDirX*v,e.vz=this.dashDirZ*v}const r=e.mods.shield_regen??0;if(r>0&&e.shield<e.maxShield&&(this.shieldRegenCarry+=2.5*r*t,this.shieldRegenCarry>=1)){const v=Math.floor(this.shieldRegenCarry);this.shieldRegenCarry-=v,e.shield=Math.min(e.maxShield,e.shield+v)}const l=this.ninjaId==="lloyd"?3.2:1.6;e.spinjitzuActiveTimer<=0&&this.addCharge(e,l*t),e.spinjitzuActiveTimer>0&&(e.spinjitzuActiveTimer=Math.max(0,e.spinjitzuActiveTimer-t),this.spinjitzuTickTimer-=t,this.spinjitzuTickTimer<=0&&(this.spinjitzuTickTimer=Lm,this.performSpinjitzuPulse(e,i,n,s)));for(let v=this.delayedWaves.length-1;v>=0;v--){const m=this.delayedWaves[v];m.delay-=t,m.delay<=0&&(this.delayedWaves.splice(v,1),this.executeEarthShockwave(m.x,m.z,m.radius,m.damage,m.isGolden,!0,e,i,n,s))}const c=e.spinjitzuActiveTimer>0?2:1,d=e.frenzyTimer>0?2:1,h=c*d,u=e.mods.twin_echo??0,f=Math.max(.45,1-.12*u);for(const v of this.skills){const m=se[v.id],p=1-(v.level-1)*.05;v.maxCooldown=Math.max(.28,m.baseCooldown*p*f),v.cooldownTimer-=t*h,v.cooldownTimer<=0&&(v.cooldownTimer=v.maxCooldown,this.castSkill(v,e,i,n,s))}const g=this.skills.find(v=>v.id==="green_orb");g&&this.updateGreenOrbs(t,g,e,i,n,s),this.updateProjectiles(t,e,i,n,s)}rollUpgradeCards(t){const e=[];for(const s of this.skills){if(s.level>=s.maxLevel)continue;const o=se[s.id],r=s.level+1,l=r===Ps;e.push({kind:"upgrade_skill",skillId:s.id,title:l?o.lv5Name:`${o.name} Lv.${r}`,subtitle:l?"黄金终阶觉醒":`武器强化 · ${o.tag}`,description:l?o.lv5Description:`伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${s.level} → Lv.${r}）。`,currentLevel:s.level,nextLevel:r,isGoldenNext:l,badgeColor:l?"#facc15":o.color})}if(this.skills.length<js)for(const s of Kl){if(this.skills.some(r=>r.id===s.id))continue;const o=this.synergySystem.previewNewSynergies(this.skills,s.id);e.push({kind:"new_skill",skillId:s.id,title:s.name,subtitle:`新忍术接入 · ${s.tag}`,description:s.description,currentLevel:0,nextLevel:1,unlocksSynergies:o.length>0?o:void 0,badgeColor:s.color})}for(const s of gm){const o=t.mods[s.id]??0;o>=s.maxStacks||e.push({kind:"mod",modId:s.id,title:s.name,subtitle:`秘卷改装 (${o}/${s.maxStacks})`,description:s.description,currentLevel:o,nextLevel:o+1,badgeColor:s.color})}this.shuffleInPlace(e),e.sort((s,o)=>{const r=(s.isGoldenNext?3:0)+(s.unlocksSynergies&&s.unlocksSynergies.length>0?2:0)+(s.kind==="new_skill"?1:0);return((o.isGoldenNext?3:0)+(o.unlocksSynergies&&o.unlocksSynergies.length>0?2:0)+(o.kind==="new_skill"?1:0)-r)*.4+(Math.random()-.5)});const i=[],n=new Set;for(const s of e){const o=s.skillId?`skill:${s.skillId}`:`mod:${s.modId??s.title}`;if(!n.has(o)&&(n.add(o),i.push(s),i.length>=3))break}for(;i.length<3;){const s=i.length;s===0?i.push({kind:"mod",modId:"reroll_blessing",title:"大师能量共鸣",subtitle:"终极强化祝福",description:"回复 35% 最大生命，并额外获得 +2 次重随次数。",badgeColor:"#eab308"}):s===1?i.push({kind:"mod",modId:"elem_overload",title:"元素极限增幅",subtitle:"终极强化祝福",description:"全元素伤害提升 +12%，元素连携爆伤 +25%。",badgeColor:"#f97316"}):i.push({kind:"mod",modId:"crit_art",title:"黄金忍道奥义",subtitle:"终极强化祝福",description:"暴击率提升 +10%，暴击伤害额外提升 +20%。",badgeColor:"#facc15"})}return i}applyUpgradeCard(t,e,i){const n=new Set(this.synergySystem.getStats().filter(o=>o.active).map(o=>o.id));if(e.kind==="new_skill"&&e.skillId){if(this.skills.length<js&&!this.skills.some(o=>o.id===e.skillId)){const o=se[e.skillId];this.skills.push({id:e.skillId,level:1,maxLevel:Ps,cooldownTimer:.15,maxCooldown:o.baseCooldown,isGolden:!1})}}else if(e.kind==="upgrade_skill"&&e.skillId){const o=this.skills.find(r=>r.id===e.skillId);if(o&&o.level<o.maxLevel&&(o.level+=1,o.isGolden=o.level>=Ps,o.isGolden)){const r=se[o.id];i.onBanner(`★ ${r.lv5Name} 已觉醒！`,"#facc15"),i.onScreenShake(.22)}}else if(e.kind==="mod"&&e.modId){const o=Go[e.modId],r=t.mods[e.modId]??0;switch(t.mods[e.modId]=Math.min(o.maxStacks+3,r+1),e.modId){case"magnet_amp":t.magnetRadius*=1.4;break;case"wind_step":t.speedMultiplier*=1.1,t.dashMaxCooldown*=.8;break;case"crit_art":t.critChance=Math.min(.95,t.critChance+.1);break;case"shield_regen":t.maxShield+=25,t.shield=Math.min(t.maxShield,t.shield+25);break;case"spin_extend":t.spinjitzuMaxTimer+=1.2;break;case"reroll_blessing":t.rerollsLeft+=2,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.35));break}}const s=this.synergySystem.syncActiveSynergies(this.skills);for(const o of s)if(o.active&&!n.has(o.id)){const r=kn[o.id];i.onBanner(`元素连携点亮：${r.name}！`,r.color)}i.onPlaySfx("upgrade_pick")}performSpinjitzuPulse(t,e,i,n){const s=he[this.ninjaId],o=s.element,r=3.6*(this.ninjaId==="cole"?1.15:1),l=(24+t.level*2.5)*this.getElementalMult(t,o);let c=!1,d=null;for(const h of e){if(h.hp<=0)continue;const u=h.x-t.x,f=h.z-t.z,g=u*u+f*f,v=r+h.radius;if(g<=v*v&&(c=!0,d||(d=h),this.applySkillDamage(h,l,o,t,e,i,n),!h.isBoss&&g>.001)){const m=Math.sqrt(g),p=this.ninjaId==="cole"?1.35:.75;h.x+=u/m*p,h.z+=f/m*p}}c&&d&&(this.ninjaId==="jay"?i.onSpawnFx("thunder_bolt",{x:t.x,z:t.z,targetX:d.x,targetZ:d.z,color:s.accentColor}):this.ninjaId==="zane"&&(d.chillTimer=Math.max(d.chillTimer,2.5))),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:r,color:s.color,accentColor:s.accentColor})}castSkill(t,e,i,n,s){const o=se[t.id],r=o.element,l=1+(t.level-1)*.24+(t.isGolden?.45:0),c=o.baseDamage*l*this.getElementalMult(e,r);switch(t.id){case"flame_slash":{this.castFlameSlash(t,e,i,c,n,s);break}case"thunder_shuriken":{this.castThunderShuriken(t,e,i,c,n);break}case"frost_shuriken":{this.castFrostShuriken(t,e,i,c,n);break}case"earth_hammer":{this.castEarthHammer(t,e,i,c,n,s);break}case"green_orb":{this.castGreenOrbPulse(t,e,i,c,n);break}case"cyclone_chain":{this.castCycloneChain(t,e,i,c,n,s);break}case"water_shield":{this.castWaterShield(t,e,i,c,n,s);break}case"gold_kunai":{this.castGoldKunai(t,e,i,c,n);break}}}castFlameSlash(t,e,i,n,s,o){const r=se.flame_slash,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.1)*(t.isGolden?1.25:1)*l,d=this.findNearestEnemy(e.x,e.z,i,c+3),h=d?Math.atan2(d.x-e.x,d.z-e.z):e.facing,u=Math.sin(h),f=Math.cos(h),g=t.isGolden,v=Math.cos(135*Math.PI/180/2);for(const m of i){if(m.hp<=0)continue;const p=m.x-e.x,M=m.z-e.z,x=Math.hypot(p,M);x>c+m.radius||!g&&x>.05&&p/x*u+M/x*f<v||(this.applySkillDamage(m,n,"fire",e,i,s,o),m.burnTimer=Math.max(m.burnTimer,t.isGolden?4:3),m.burnDps=Math.max(m.burnDps,n*(t.isGolden?.45:.25)))}s.onSpawnFx("flame_slash",{x:e.x,z:e.z,angle:h,dirX:u,dirZ:f,radius:c,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castThunderShuriken(t,e,i,n,s){const o=se.thunder_shuriken,r=this.findNearestEnemies(e.x,e.z,i,o.range,5),l=t.isGolden?5:2+Math.floor(t.level/2),c=t.isGolden?4:1+Math.floor(t.level/2);for(let d=0;d<l;d++){const h=r[d%Math.max(1,r.length)];let u=e.facing+(d-(l-1)/2)*.18;h&&(u=Math.atan2(h.x-e.x,h.z-e.z),r.length===1&&l>1&&(u+=(d-(l-1)/2)*.16));const f=22;this.projectiles.push({id:this.nextProjId++,kind:"thunder",element:"lightning",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.65,life:.75,pierceLeft:t.isGolden?2:0,chainLeft:c,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#fde047":o.color})}s.onSpawnFx("thunder_shuriken",{x:e.x,z:e.z,count:l,color:t.isGolden?"#fde047":o.color,isGolden:t.isGolden?1:0})}castFrostShuriken(t,e,i,n,s){const o=se.frost_shuriken,r=this.findNearestEnemy(e.x,e.z,i,o.range),l=r?Math.atan2(r.x-e.x,r.z-e.z):e.facing,c=t.isGolden?7:3+Math.floor((t.level-1)/1),d=t.isGolden?.2:.18;for(let h=0;h<c;h++){const u=l+(h-(c-1)/2)*d,f=18.5;this.projectiles.push({id:this.nextProjId++,kind:"frost",element:"ice",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.6,life:.78,pierceLeft:t.isGolden?2:1,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#7dd3fc":o.color})}s.onSpawnFx("frost_shuriken",{x:e.x,z:e.z,angle:l,count:c,color:t.isGolden?"#7dd3fc":o.color,isGolden:t.isGolden?1:0})}castEarthHammer(t,e,i,n,s,o){const r=se.earth_hammer,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.45:1)*l;this.executeEarthShockwave(e.x,e.z,c,n,t.isGolden,!1,e,i,s,o),t.isGolden&&this.delayedWaves.push({delay:.28,x:e.x,z:e.z,radius:c*1.12,damage:n*.85,isGolden:!0})}executeEarthShockwave(t,e,i,n,s,o,r,l,c,d){const h=this.ninjaId==="cole"?2.6:1.9;for(const u of l){if(u.hp<=0)continue;const f=u.x-t,g=u.z-e,v=f*f+g*g,m=i+u.radius;if(v<=m*m&&(this.applySkillDamage(u,n,"earth",r,l,c,d),!u.isBoss)){if(v>.001){const p=Math.sqrt(v);u.x+=f/p*h,u.z+=g/p*h}(s||o)&&(u.stateTimer=Math.max(u.stateTimer,.9))}}c.onScreenShake(s?.25:.16),c.onSpawnFx("earth_quake",{x:t,z:e,radius:i,color:s?"#facc15":se.earth_hammer.color,isGolden:s?1:0})}castGreenOrbPulse(t,e,i,n,s){const o=t.isGolden?5:2+Math.floor(t.level/2),r=t.isGolden?3.5:2.9,l=t.isGolden?o:Math.min(2,o),c=this.findNearestEnemies(e.x,e.z,i,13.5,l);for(let d=0;d<l;d++){const h=c[d%Math.max(1,c.length)];if(!h)break;const u=this.orbitAngle+d*Math.PI*2/o,f=e.x+Math.cos(u)*r,g=e.z+Math.sin(u)*r,v=Math.atan2(h.x-f,h.z-g),m=16.5;this.projectiles.push({id:this.nextProjId++,kind:"energy_bolt",element:"energy",x:f,z:g,vx:Math.sin(v)*m,vz:Math.cos(v)*m,speed:m,damage:n*.75,radius:.55,life:1,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,targetEnemyId:h.id,color:t.isGolden?"#facc15":se.green_orb.color})}}updateGreenOrbs(t,e,i,n,s,o){const r=e.isGolden?5:2+Math.floor(e.level/2),l=e.isGolden?3.5:2.9,c=e.isGolden?4.6:3.4;this.orbitAngle=(this.orbitAngle+c*t)%(Math.PI*2);for(const[f,g]of this.orbHitCooldowns.entries()){const v=g-t;v<=0?this.orbHitCooldowns.delete(f):this.orbHitCooldowns.set(f,v)}const d=1+(e.level-1)*.24+(e.isGolden?.45:0),h=se.green_orb.baseDamage*.72*d*this.getElementalMult(i,"energy");this.fxPulseTimer-=t;const u=this.fxPulseTimer<=0;u&&(this.fxPulseTimer=.08);for(let f=0;f<r;f++){const g=this.orbitAngle+f*Math.PI*2/r,v=i.x+Math.cos(g)*l,m=i.z+Math.sin(g)*l;u&&s.onSpawnFx("green_orb",{x:v,z:m,radius:e.isGolden?.55:.42,color:e.isGolden?"#facc15":se.green_orb.color,isGolden:e.isGolden?1:0});const p=e.isGolden?1.1:.9;for(const M of n){if(M.hp<=0||(this.orbHitCooldowns.get(M.id)??0)>0)continue;const x=M.x-v,b=M.z-m,P=p+M.radius;x*x+b*b<=P*P&&(this.orbHitCooldowns.set(M.id,.35),this.applySkillDamage(M,h,"energy",i,n,s,o))}}}castCycloneChain(t,e,i,n,s,o){const r=se.cyclone_chain,l=r.range*(1+(t.level-1)*.09)*(t.isGolden?1.38:1),c=t.isGolden?2.4:1.25;for(const d of i){if(d.hp<=0)continue;const h=e.x-d.x,u=e.z-d.z,f=Math.hypot(h,u);if(!(f>l+d.radius)){if(!d.isBoss&&f>1.6){const g=Math.min(c,f-1.3);d.x+=h/f*g,d.z+=u/f*g}this.applySkillDamage(d,n,"wind",e,i,s,o),t.isGolden&&d.hp>0&&this.applySkillDamage(d,n*.55,"wind",e,i,s,o)}}s.onSpawnFx("cyclone_chain",{x:e.x,z:e.z,radius:l,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castWaterShield(t,e,i,n,s,o){const r=se.water_shield,l=e.mods.shield_regen??0,c=(t.isGolden?120:40+t.level*14)+l*25;e.maxShield=Math.max(e.maxShield,c);const d=t.isGolden?60:16+t.level*6;e.shield=Math.min(e.maxShield,e.shield+d);const h=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.4:1),u=t.isGolden?3.2:2.1;for(const f of i){if(f.hp<=0)continue;const g=f.x-e.x,v=f.z-e.z,m=g*g+v*v,p=h+f.radius;if(m<=p*p&&(this.applySkillDamage(f,n,"water",e,i,s,o),!f.isBoss&&m>.001)){const M=Math.sqrt(m);f.x+=g/M*u,f.z+=v/M*u}}this.synergySystem.isSynergyActive("tide_counter")&&this.synergySystem.triggerDirectSynergy("tide_counter",e.x,e.z,e,i,(f,g,v,m)=>o(f,g,v,!1,m),s),s.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:h,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castGoldKunai(t,e,i,n,s){const o=se.gold_kunai,r=t.isGolden?5:2+Math.floor(t.level/2),l=this.findHighThreatEnemies(e.x,e.z,i,o.range,r),c=t.isGolden?.25:.15;for(let d=0;d<r;d++){const h=l[d%Math.max(1,l.length)];let u=e.facing+(d-(r-1)/2)*.14;h&&(u=Math.atan2(h.x-e.x,h.z-e.z),l.length===1&&r>1&&(u+=(d-(r-1)/2)*.1));const f=25;this.projectiles.push({id:this.nextProjId++,kind:"gold",element:"gold",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.55,life:.72,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:c,critMult:2,hitEnemyIds:new Set,color:o.color})}s.onSpawnFx("gold_kunai",{x:e.x,z:e.z,count:r,color:o.color,isGolden:t.isGolden?1:0})}updateProjectiles(t,e,i,n,s){for(let o=this.projectiles.length-1;o>=0;o--){const r=this.projectiles[o];if(r.life-=t,r.life<=0){this.projectiles.splice(o,1);continue}if(r.kind==="energy_bolt"&&r.targetEnemyId!==void 0){const h=i.find(u=>u.id===r.targetEnemyId&&u.hp>0);if(h){const u=h.x-r.x,f=h.z-r.z,g=Math.hypot(u,f);g>.1&&(r.vx=u/g*r.speed,r.vz=f/g*r.speed)}}const l=r.x,c=r.z;r.x+=r.vx*t,r.z+=r.vz*t;let d=!1;for(const h of i){if(h.hp<=0||r.hitEnemyIds.has(h.id))continue;const u=h.x-r.x,f=h.z-r.z,g=r.radius+h.radius;if(u*u+f*f<=g*g){if(r.hitEnemyIds.add(h.id),this.applySkillDamage(h,r.damage,r.element,e,i,n,s,r.extraCrit,r.critMult),r.kind==="frost"&&r.isGolden?(this.splashDamage(h.x,h.z,2.6,r.damage*.5,"ice",h,e,i,n,s),n.onSpawnFx("frost_ring",{x:h.x,z:h.z,radius:2.6,color:r.color})):r.kind==="thunder"&&r.isGolden&&(this.splashDamage(h.x,h.z,2.4,r.damage*.55,"lightning",h,e,i,n,s),n.onSpawnFx("thunder_bolt",{x:l,z:c,targetX:h.x,targetZ:h.z,color:r.color})),r.chainLeft>0){const v=this.findNearestEnemyExcluding(h.x,h.z,i,9,r.hitEnemyIds);if(v){r.chainLeft-=1;const m=Math.atan2(v.x-h.x,v.z-h.z);r.vx=Math.sin(m)*r.speed,r.vz=Math.cos(m)*r.speed,r.x=h.x,r.z=h.z,r.life=Math.max(r.life,.45),n.onSpawnFx("thunder_bolt",{x:h.x,z:h.z,targetX:v.x,targetZ:v.z,color:r.color});continue}}if(r.pierceLeft>0)r.pierceLeft-=1;else{d=!0;break}}}d&&this.projectiles.splice(o,1)}}splashDamage(t,e,i,n,s,o,r,l,c,d){const h=i*i;for(const u of l){if(u.hp<=0||u===o)continue;const f=u.x-t,g=u.z-e;f*f+g*g<=h&&this.applySkillDamage(u,n,s,r,l,c,d)}}applySkillDamage(t,e,i,n,s,o,r,l=0,c=1.65){const d=Math.min(.95,n.critChance+l),h=Math.random()<d,u=n.mods.crit_art??0,f=this.ninjaId==="kai"&&i==="fire"?.15:0,g=h?c+.2*u+f:1,v=e*g;r(t,v,i,h,!1),this.synergySystem.tryTriggerElementReaction(t,i,n,s,(m,p,M,x)=>r(m,p,M,!1,x),o)}getElementalMult(t,e){const n=1+.12*(t.mods.elem_overload??0),s=this.ninjaId==="kai"&&e==="fire"?1.15:1;return t.damageMultiplier*n*s}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,d=l*l+c*c;d<=o&&(o=d,s=r)}return s}findNearestEnemyExcluding(t,e,i,n,s){let o=null,r=n*n;for(const l of i){if(l.hp<=0||s.has(l.id))continue;const c=l.x-t,d=l.z-e,h=c*c+d*d;h<=r&&(r=h,o=l)}return o}findNearestEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,d=l.z-e,h=c*c+d*d;h<=o&&r.push({e:l,d2:h})}return r.sort((l,c)=>l.d2-c.d2),r.slice(0,s).map(l=>l.e)}findHighThreatEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,d=l.z-e,h=c*c+d*d;if(h<=o){const u=(l.isBoss?1e5:l.isElite?1e4:0)+l.hp-Math.sqrt(h)*8;r.push({e:l,score:u})}}return r.sort((l,c)=>c.score-l.score),r.slice(0,s).map(l=>l.e)}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const al=["fire","lightning","ice","energy"];class Um{constructor(){_(this,"state",null);_(this,"tickTimer",0);_(this,"orbitAngle",0);_(this,"stepIndex",0);_(this,"healCarry",0);_(this,"chargeCarry",0)}reset(){this.state=null,this.tickTimer=0,this.orbitAngle=0,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0}getState(){return this.state?{...this.state}:null}rollSupportCards(){const t=[...Jl];if(this.shuffleInPlace(t),!this.state)return t.slice(0,3).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color}));const e=t.filter(o=>o.id!==this.state?.id),n=(e.length>=2?e:t).slice(0,2).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color})),s=xi[this.state.id];return n.push({kind:"supply",title:"维持当前援护 · 战地补给",subtitle:`保留「${s.name}」`,description:"维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！",color:"#22c55e"}),n}applySupportCard(t,e,i){if(t.kind==="supply"){e.hp=e.maxHp,e.maxShield=Math.max(e.maxShield,e.shield+60),e.shield=Math.min(e.maxShield,e.shield+60),i.onBanner("战地补给送达：生命全满 + 60 护盾！","#22c55e"),i.onPlaySfx("upgrade_pick"),i.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:4.5,color:"#22c55e"});return}if(!t.supportId)return;const n=xi[t.supportId];this.state={id:n.id,cooldownTimer:.35,activeTimer:0,x:e.x+2.2,z:e.z+2.2},this.tickTimer=0,this.stepIndex=0,i.onBanner(`第5格援护就绪：${n.name}！`,n.color),i.onPlaySfx("upgrade_pick")}update(t,e,i,n,s){if(!this.state)return;const o=xi[this.state.id];if(this.state.activeTimer>0){this.state.activeTimer=Math.max(0,this.state.activeTimer-t),this.updateActiveSupport(t,e,i,n,s),this.state.activeTimer<=0&&(this.state.cooldownTimer=o.cooldown);return}this.state.cooldownTimer-=t,this.state.cooldownTimer<=0&&(this.state.activeTimer=o.duration,this.state.cooldownTimer=0,this.tickTimer=.05,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0,this.state.id==="spinjitzu_turret"?(this.state.x=e.x+Math.sin(e.facing)*2,this.state.z=e.z+Math.cos(e.facing)*2):(this.state.x=e.x+2,this.state.z=e.z+2),n.onSpawnFx(`support_${this.state.id}`,{x:this.state.x,z:this.state.z,color:o.color,duration:o.duration}))}updateActiveSupport(t,e,i,n,s){if(!this.state)return;const o=xi[this.state.id],r=e.damageMultiplier*(1+(e.level-1)*.08);switch(this.state.id){case"gold_titan":{const l=this.findNearestEnemy(this.state.x,this.state.z,i,22),c=l?l.x:e.x+2.5,d=l?l.z:e.z+2.5,h=c-this.state.x,u=d-this.state.z,f=Math.hypot(h,u);if(f>1.2&&(this.state.x+=h/f*Math.min(f,6.2*t),this.state.z+=u/f*Math.min(f,6.2*t)),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.05;const g=5.8,v=72*r;for(const m of i){if(m.hp<=0)continue;const p=m.x-this.state.x,M=m.z-this.state.z,x=Math.hypot(p,M);x<=g+m.radius?(s(m,v,"earth"),!m.isBoss&&x>.05&&(m.x+=p/x*1.9,m.z+=M/x*1.9)):!m.isBoss&&x<=11&&x>1&&(m.x-=p/x*1.2,m.z-=M/x*1.2)}n.onScreenShake(.24),n.onSpawnFx("earth_quake",{x:this.state.x,z:this.state.z,radius:g,color:o.color,isGolden:1})}break}case"element_dragon":{this.orbitAngle=(this.orbitAngle+2.35*t)%(Math.PI*2);const l=6;if(this.state.x=e.x+Math.cos(this.orbitAngle)*l,this.state.z=e.z+Math.sin(this.orbitAngle)*l,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.36;const c=al[this.stepIndex%al.length];this.stepIndex+=1;const d=this.findNearestEnemy(this.state.x,this.state.z,i,10.5)??this.findNearestEnemy(e.x,e.z,i,12),h=d?d.x:this.state.x,u=d?d.z:this.state.z,f=3.8,g=40*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-h,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,c),c==="fire"?(v.burnTimer=Math.max(v.burnTimer,3),v.burnDps=Math.max(v.burnDps,g*.25)):c==="lightning"?v.shockTimer=Math.max(v.shockTimer,3):c==="ice"&&(v.chillTimer=Math.max(v.chillTimer,3)))}n.onSpawnFx("support_dragon",{x:this.state.x,z:this.state.z,targetX:h,targetZ:u,radius:f,element:c,color:o.color})}break}case"bounty_barrage":{if(this.state.x=e.x,this.state.z=e.z,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.65;const l=2;for(let c=0;c<l;c++){const d=this.pickRandomEnemyInRange(e.x,e.z,i,14.5),h=d?d.x+(Math.random()-.5)*2:e.x+(Math.random()-.5)*12,u=d?d.z+(Math.random()-.5)*2:e.z+(Math.random()-.5)*12,f=4.6,g=68*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-h,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,"fire"),v.burnTimer=Math.max(v.burnTimer,3.5),v.burnDps=Math.max(v.burnDps,g*.25))}n.onSpawnFx("synergy_burst",{x:h,z:u,radius:f,color:o.color})}n.onScreenShake(.2)}break}case"spinjitzu_turret":{if(this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.16,this.stepIndex+=1;const l=this.findNearestEnemy(this.state.x,this.state.z,i,16.5);if(l){const c=28*r;s(l,c,"lightning"),n.onSpawnFx("thunder_bolt",{x:this.state.x,z:this.state.z,targetX:l.x,targetZ:l.z,color:o.color})}}break}case"wu_lantern":{if(this.state.x=e.x-1.4,this.state.z=e.z-1.2,this.healCarry+=e.maxHp*.06*t,this.healCarry>=1){const l=Math.floor(this.healCarry);this.healCarry-=l,e.hp=Math.min(e.maxHp,e.hp+l)}if(this.chargeCarry+=8.5*t,this.chargeCarry>=.5&&(e.spinjitzuCharge=Math.min(100,e.spinjitzuCharge+this.chargeCarry),this.chargeCarry=0),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.1;const l=6.2,c=45*r;for(const d of i){if(d.hp<=0)continue;const h=d.x-e.x,u=d.z-e.z,f=Math.hypot(h,u);f<=l+d.radius&&(s(d,c,"gold"),!d.isBoss&&f>.05&&(d.x+=h/f*2.5,d.z+=u/f*2.5))}n.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:l,color:o.color,isGolden:1})}break}}}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,d=l*l+c*c;d<=o&&(o=d,s=r)}return s}pickRandomEnemyInRange(t,e,i,n){const s=n*n,o=[];for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e;l*l+c*c<=s&&o.push(r)}return o.length===0?null:o[Math.floor(Math.random()*o.length)]}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const Nm={skeleton:{hp:48,speed:3.75,damage:13,radius:.55},serpentine:{hp:40,speed:4.8,damage:12,radius:.52},stone_charger:{hp:110,speed:3.1,damage:23,radius:.72},bone_archer:{hp:43,speed:3.4,damage:16,radius:.54},shadow_elite:{hp:245,speed:4.3,damage:29,radius:.85},treasure_goblin:{hp:155,speed:5.5,damage:0,radius:.62}},zm={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},Is=3.5;class Fm{constructor(){_(this,"enemies",[]);_(this,"projectiles",[]);_(this,"stunTimers",new Map);_(this,"burnTickTimers",new Map);_(this,"bossStates",new Map);_(this,"spatialGrid",new Map);_(this,"nextEnemyId",1);_(this,"elapsedSec",0);_(this,"ninjaId","kai");_(this,"lastDamageSourceName","暗影敌潮")}reset(t="kai"){this.enemies=[],this.projectiles=[],this.stunTimers.clear(),this.burnTickTimers.clear(),this.bossStates.clear(),this.spatialGrid.clear(),this.nextEnemyId=1,this.elapsedSec=0,this.ninjaId=t,this.lastDamageSourceName="暗影敌潮"}getLastDamageSource(){return this.lastDamageSourceName}setNinjaId(t){this.ninjaId=t}getProjectiles(){return this.projectiles}spawnEnemy(t,e,i,n,s,o=!1){if(t==="boss_samukai"||t==="boss_pythor"||t==="boss_garmadon"){const f=ge[t],g={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:Math.round(f.baseHp*n),maxHp:Math.round(f.baseHp*n),radius:f.radius,speed:f.speed,damage:Math.round(f.damage*s),isElite:!0,isBoss:!0,bossName:f.name,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,attackCooldown:2.2};return this.enemies.push(g),this.bossStates.set(g.id,{skillStep:0,phase:"chase",phaseTimer:0,targetX:e,targetZ:i,aoeRadius:4.5,whirlTick:0,phaseText:f.skillsDesc}),g}const r=Nm[t],l=o||t==="shadow_elite",c=o&&t!=="shadow_elite"?2.4:1,d=o&&t!=="shadow_elite"?1.35:1,h=Math.max(10,Math.round(r.hp*n*c)),u={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:h,maxHp:h,radius:r.radius*(o&&t!=="shadow_elite"?1.25:1),speed:r.speed,damage:Math.max(4,Math.round(r.damage*s*d)),isElite:l,isBoss:!1,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:t==="treasure_goblin"?22:0,chargePhase:t==="stone_charger"?"idle":void 0,attackCooldown:t==="stone_charger"?1.5+Math.random()*1.2:t==="bone_archer"?1.2+Math.random()*1:.4};return this.enemies.push(u),u}spawnBoss(t,e,i,n,s,o){const r=ge[t],l=this.spawnEnemy(t,e,i,n,s,!0);return o.onPlaySfx("boss_spawn"),o.onScreenShake(.45),o.onBanner(`⚠ ${r.title} · ${r.name} 降临战场！`,r.accentColor),o.onSpawnFx("synergy_burst",{x:e,z:i,radius:5.5,color:r.accentColor}),l}damageEnemy(t,e,i,n,s,o=!1,r=!1){if(t.hp<=0)return{killed:!1,finalDamage:0};const l=t.shockTimer>0?1.15:1,c=this.ninjaId==="zane"&&t.chillTimer>0?1.12:1,d=Math.max(1,Math.round(e*l*c));return t.hp-=d,t.flashTimer=.12,i==="fire"?(t.burnTimer=Math.max(t.burnTimer,3),t.burnDps=Math.max(t.burnDps,d*.24)):i==="lightning"?t.shockTimer=Math.max(t.shockTimer,3.5):i==="ice"&&(t.chillTimer=Math.max(t.chillTimer,3)),s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x+(Math.random()-.5)*.4,worldY:t.isBoss?2.6:1.35,worldZ:t.z,amount:d,color:r?"#fde047":o?"#fb923c":zm[i],isCrit:o,isSynergy:r,label:r?"连携":o?"暴击":void 0}),s.onHitEnemy(t,d,i,o),t.hp<=0?(t.hp=0,s.onKillEnemy(t),s.onPlaySfx("brick_break"),{killed:!0,finalDamage:d}):{killed:!1,finalDamage:d}}stunAllEnemies(t){for(const e of this.enemies){if(e.hp<=0)continue;const i=e.isBoss?t*.45:t,n=this.stunTimers.get(e.id)??0;this.stunTimers.set(e.id,Math.max(n,i))}}getActiveBossHud(){let t=null;for(const n of this.enemies)n.isBoss&&n.hp>0&&(!t||n.maxHp>=t.maxHp)&&(t=n);if(!t||t.kind!=="boss_samukai"&&t.kind!=="boss_pythor"&&t.kind!=="boss_garmadon")return null;const e=ge[t.kind],i=this.bossStates.get(t.id);return{id:t.id,kind:t.kind,name:e.name,title:e.title,hp:Math.ceil(t.hp),maxHp:t.maxHp,phaseText:i?.phaseText??e.skillsDesc}}update(t,e,i,n,s,o){this.elapsedSec+=t;const r=[];for(const c of this.enemies){if(c.hp<=0){this.cleanupEnemyMaps(c.id);continue}c.flashTimer>0&&(c.flashTimer=Math.max(0,c.flashTimer-t)),c.shockTimer>0&&(c.shockTimer=Math.max(0,c.shockTimer-t)),c.chillTimer>0&&(c.chillTimer=Math.max(0,c.chillTimer-t)),c.attackCooldown>0&&(c.attackCooldown=Math.max(0,c.attackCooldown-t));const d=this.stunTimers.get(c.id)??0;if(d>0){const h=d-t;h<=0?this.stunTimers.delete(c.id):this.stunTimers.set(c.id,h)}if(c.burnTimer>0){c.burnTimer=Math.max(0,c.burnTimer-t);const h=(this.burnTickTimers.get(c.id)??0)+t;if(h>=.5){this.burnTickTimers.set(c.id,h-.5);const u=Math.max(1,Math.round(c.burnDps*.5));if(this.damageEnemy(c,u,"fire",e,n,!1,!1).killed||c.hp<=0){this.cleanupEnemyMaps(c.id);continue}}else this.burnTickTimers.set(c.id,h)}r.push(c)}this.enemies=r,this.rebuildSpatialGrid();let l=!1;for(const c of this.enemies){if(c.hp<=0)continue;const d=(this.stunTimers.get(c.id)??0)>0,h=c.chillTimer>0?.55:1;if(d?(c.vx=0,c.vz=0):c.isBoss?this.updateBossBehavior(c,t,h,e,n,s,o):this.updateMinionBehavior(c,t,h,e,n),c.chargePhase!=="charging"){const g=this.computeSeparationForce(c);c.x+=g.fx*t,c.z+=g.fz*t}const u=i.resolveMovement(c.x,c.z,c.radius),f=i.clampToArena(u.x,u.z,c.radius+.5);if(c.x=f.x,c.z=f.z,c.kind!=="treasure_goblin"&&!l&&e.invulnTimer<=0&&e.hp>0){const g=e.x-c.x,v=e.z-c.z,m=c.radius+.52;g*g+v*v<=m*m&&(l=!0,this.applyDamageToPlayer(c.damage,e,n,s,o,xn[c.kind]))}}this.updateEnemyProjectiles(t,e,i,n,s,o)}updateMinionBehavior(t,e,i,n,s){if(t.kind!=="stone_charger"&&t.kind!=="treasure_goblin"&&t.stateTimer>0){t.stateTimer=Math.max(0,t.stateTimer-e),t.vx=0,t.vz=0;return}const o=n.x-t.x,r=n.z-t.z,l=Math.hypot(o,r)||.001,c=o/l,d=r/l;switch(t.kind){case"treasure_goblin":{if(t.stateTimer-=e,t.stateTimer<=0){t.hp=0,s.onBanner("💨 黄金盗宝骷髅带着宝箱逃走了…","#94a3b8");return}const h=t.speed*i,u=-c,f=-d,g=Math.max(Math.abs(t.x),Math.abs(t.z));let v=u,m=f;if(g>64){const p=t.id%2===0?1:-1;v=u*.35-f*.9*p,m=f*.35+u*.9*p;const M=Math.hypot(v,m)||1;v/=M,m/=M}t.vx=v*h,t.vz=m*h,t.x+=t.vx*e,t.z+=t.vz*e;break}case"skeleton":case"shadow_elite":{const h=t.speed*i;t.vx=c*h,t.vz=d*h,t.x+=t.vx*e,t.z+=t.vz*e;break}case"serpentine":{const h=Math.sin(this.elapsedSec*5.2+t.id*1.3)*.45,u=-d,f=c,g=t.speed*i;t.vx=(c+u*h)*g,t.vz=(d+f*h)*g,t.x+=t.vx*e,t.z+=t.vz*e;break}case"stone_charger":{if(t.chargePhase==="windup")t.vx=0,t.vz=0,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="charging",t.stateTimer=.55);else if(t.chargePhase==="charging"){const h=13.8*i,u=t.chargeDirX??c,f=t.chargeDirZ??d;t.vx=u*h,t.vz=f*h,t.x+=t.vx*e,t.z+=t.vz*e,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="idle",t.attackCooldown=3.6)}else if(l<=9.5&&t.attackCooldown<=0)t.chargePhase="windup",t.stateTimer=.8,t.chargeDirX=c,t.chargeDirZ=d,t.vx=0,t.vz=0,s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:c,dirZ:d,length:10.5,width:1.3,duration:.8,color:"#ef4444"});else{const h=t.speed*i;t.vx=c*h,t.vz=d*h,t.x+=t.vx*e,t.z+=t.vz*e}break}case"bone_archer":{const h=t.speed*i;if(l>11.5)t.vx=c*h,t.vz=d*h;else if(l<7.2)t.vx=-c*h*.75,t.vz=-d*h*.75;else{const u=(t.id%2===0?1:-1)*.55;t.vx=-d*h*u,t.vz=c*h*u}if(t.x+=t.vx*e,t.z+=t.vz*e,l<=14.5&&t.attackCooldown<=0){t.attackCooldown=2.45;const u=11.5;this.projectiles.push({x:t.x,z:t.z,vx:c*u,vz:d*u,radius:.35,damage:t.damage,life:1.75,color:"#e2e8f0",sourceName:xn.bone_archer}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:c,dirZ:d,speed:u,life:1.75,color:"#e2e8f0"})}break}}}updateBossBehavior(t,e,i,n,s,o,r){const l=this.bossStates.get(t.id);if(!l)return;const c=n.x-t.x,d=n.z-t.z,h=Math.hypot(c,d)||.001,u=c/h,f=d/h;if(l.phase==="windup_aoe"){if(t.vx=0,t.vz=0,l.phaseTimer-=e,l.phaseTimer<=0){const m=l.aoeRadius,p=n.x-l.targetX,M=n.z-l.targetZ;p*p+M*M<=(m+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),n,s,o,r,xn[t.kind]),s.onScreenShake(.3),s.onSpawnFx("synergy_burst",{x:l.targetX,z:l.targetZ,radius:m,color:t.kind==="boss_garmadon"?"#a855f7":t.kind==="boss_pythor"?"#a3e635":"#dc2626"}),t.kind==="boss_garmadon"&&this.spawnRadialProjectiles(t.x,t.z,8,10.5,Math.round(t.damage*.85),"#a855f7"),l.phase="chase",t.attackCooldown=2.6}return}if(l.phase==="windup_charge"){t.vx=0,t.vz=0,l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="charging",l.phaseTimer=.65);return}if(l.phase==="charging"){const m=15.5*i;t.vx=(t.chargeDirX??u)*m,t.vz=(t.chargeDirZ??f)*m,t.x+=t.vx*e,t.z+=t.vz*e,l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="chase",t.attackCooldown=2.5);return}if(l.phase==="whirlwind"){const m=t.speed*1.45*i;t.vx=u*m,t.vz=f*m,t.x+=t.vx*e,t.z+=t.vz*e,l.whirlTick-=e,l.whirlTick<=0&&(l.whirlTick=.45,s.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.4,color:"#18181b",accentColor:"#a855f7"}),h<=3.5&&this.applyDamageToPlayer(Math.round(t.damage*.75),n,s,o,r,xn[t.kind])),l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="chase",t.attackCooldown=2.8);return}const g=t.speed*i;if(t.vx=u*g,t.vz=f*g,t.x+=t.vx*e,t.z+=t.vz*e,t.attackCooldown>0)return;const v=l.skillStep%3;if(l.skillStep+=1,t.kind==="boss_samukai")v===0?(l.phase="windup_aoe",l.phaseTimer=.85,l.targetX=t.x,l.targetZ=t.z,l.aoeRadius=4.6,l.phaseText="四臂骨刃横扫蓄力中！",s.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:l.aoeRadius,duration:.85,color:"#ef4444"})):v===1?(l.phase="windup_charge",l.phaseTimer=.9,t.chargeDirX=u,t.chargeDirZ=f,l.phaseText="狂暴冲锋瞄准！",s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:u,dirZ:f,length:13,width:2.2,duration:.9,color:"#ef4444"})):(l.phaseText="召唤骷髅突击队！",this.summonMinionsAround(t.x,t.z,"skeleton",4,t.maxHp/2600,t.damage/24),t.attackCooldown=2.6);else if(t.kind==="boss_pythor")if(v===0){l.phaseText="毒液扇形弹幕！";const m=Math.atan2(u,f);for(let p=-2;p<=2;p++){const M=m+p*.22,x=10.5,b=Math.sin(M)*x,P=Math.cos(M)*x;this.projectiles.push({x:t.x,z:t.z,vx:b,vz:P,radius:.45,damage:Math.round(t.damage*.85),life:2,color:"#a3e635",sourceName:xn.boss_pythor}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:Math.sin(M),dirZ:Math.cos(M),speed:x,life:2,color:"#a3e635"})}t.attackCooldown=2.4}else v===1?(l.phase="windup_aoe",l.phaseTimer=.8,l.targetX=n.x,l.targetZ=n.z,l.aoeRadius=4.2,l.phaseText="蛇怪毒爆锁定！",s.onSpawnFx("warn_circle",{x:l.targetX,z:l.targetZ,radius:l.aoeRadius,duration:.8,color:"#a3e635"})):(l.phaseText="蛇怪大军围剿！",this.summonMinionsAround(t.x,t.z,"serpentine",4,t.maxHp/5600,t.damage/32),t.attackCooldown=2.6);else v===0?(l.phase="windup_aoe",l.phaseTimer=.95,l.targetX=t.x,l.targetZ=t.z,l.aoeRadius=6.2,l.phaseText="暗影冲击波蓄力！",s.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:l.aoeRadius,duration:.95,color:"#a855f7"})):v===1?(l.phase="whirlwind",l.phaseTimer=2.4,l.whirlTick=.1,l.phaseText="四武器毁灭旋风！",s.onBanner("加满都发动「四武器毁灭旋风」注意走位！","#a855f7")):(l.phaseText="暗影军团降临！",this.summonMinionsAround(t.x,t.z,"shadow_elite",2,t.maxHp/11500,t.damage/42),t.attackCooldown=3)}summonMinionsAround(t,e,i,n,s,o){if(!(this.enemies.length>=145))for(let r=0;r<n&&!(this.enemies.length>=148);r++){const l=r*Math.PI*2/n+Math.random()*.4,c=3.2+Math.random()*1.5;this.spawnEnemy(i,t+Math.cos(l)*c,e+Math.sin(l)*c,Math.max(.9,s),Math.max(.9,o))}}spawnRadialProjectiles(t,e,i,n,s,o){for(let r=0;r<i;r++){const l=r*Math.PI*2/i;this.projectiles.push({x:t,z:e,vx:Math.sin(l)*n,vz:Math.cos(l)*n,radius:.42,damage:s,life:2.2,color:o,sourceName:xn.boss_garmadon})}}updateEnemyProjectiles(t,e,i,n,s,o){for(let r=this.projectiles.length-1;r>=0;r--){const l=this.projectiles[r];if(l.life-=t,l.life<=0){this.projectiles.splice(r,1);continue}l.x+=l.vx*t,l.z+=l.vz*t;const c=i.worldSize*.5;if(Math.abs(l.x)>c||Math.abs(l.z)>c){this.projectiles.splice(r,1);continue}if(e.invulnTimer<=0&&e.hp>0){const d=e.x-l.x,h=e.z-l.z,u=l.radius+.5;d*d+h*h<=u*u&&(this.projectiles.splice(r,1),this.applyDamageToPlayer(l.damage,e,n,s,o,l.sourceName??"敌方弹幕"))}}}applyDamageToPlayer(t,e,i,n,s,o="暗影敌潮"){if(e.invulnTimer>0||e.hp<=0)return;this.lastDamageSourceName=o;const r=Math.max(1,Math.round(t));let l=r,c=0;e.shield>0&&(c=Math.min(e.shield,l),e.shield-=c,l-=c);let d=0;if(l>0){const f=e.hp;e.hp=Math.max(0,e.hp-l),d=Math.max(0,Math.round(f-e.hp))}let h=!1;const u=e.hp/Math.max(1,e.maxHp);if(d>0&&e.secondWindCooldown<=0&&(e.hp<=0||u<=.15)){const f=e.secondWindCount===0?1:e.secondWindCount===1?.3:.03;if(Math.random()<f){h=!0,e.secondWindCount+=1,e.secondWindCooldown=45,e.hp<=0&&(e.hp=Math.max(1,Math.round(e.maxHp*.12))),e.invulnTimer=1.8;const g=81;for(const v of this.enemies){if(v.hp<=0||v.isBoss)continue;const m=v.x-e.x,p=v.z-e.z,M=m*m+p*p;if(M<=g&&M>.001){const x=Math.sqrt(M);v.x+=m/x*5.5,v.z+=p/x*5.5,this.stunTimers.set(v.id,1.2)}}i.onPlaySfx("second_wind"),i.onScreenShake(.5),i.onBanner(`⚡ 绝境逢生（第${e.secondWindCount}次）！黄金锁血 · 治愈茶碗已爆出！`,"#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:9,color:"#facc15"})}}if(h||(e.invulnTimer=.42,i.onPlaySfx(d>0?"hurt":"shield_hit"),i.onScreenShake(d>0?.34:.16)),n({totalDamage:r,hpLost:d,shieldLost:Math.round(c),sourceName:o,secondWindTriggered:h}),e.hp<=0&&e.revivesLeft>0){e.revivesLeft-=1,e.hp=Math.round(e.maxHp*.75),e.maxShield=Math.max(e.maxShield,40),e.shield=Math.round(e.maxShield*.6),e.invulnTimer=2.5;const f=100;for(const g of this.enemies){if(g.hp<=0||g.isBoss)continue;const v=g.x-e.x,m=g.z-e.z,p=v*v+m*m;if(p<=f&&p>.001){const M=Math.sqrt(p);g.x+=v/M*6.5,g.z+=m/M*6.5,this.stunTimers.set(g.id,1.5)}}i.onPlaySfx("revive"),i.onScreenShake(.45),i.onBanner("吴大师不屈契约生效！原地复苏震退敌群！","#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:10,color:"#facc15"}),s()}}rebuildSpatialGrid(){this.spatialGrid.clear();for(const t of this.enemies){if(t.hp<=0)continue;const e=this.cellKey(Math.floor(t.x/Is),Math.floor(t.z/Is));let i=this.spatialGrid.get(e);i||(i=[],this.spatialGrid.set(e,i)),i.push(t)}}computeSeparationForce(t){const e=Math.floor(t.x/Is),i=Math.floor(t.z/Is);let n=0,s=0,o=0;for(let r=e-1;r<=e+1;r++)for(let l=i-1;l<=i+1;l++){const c=this.spatialGrid.get(this.cellKey(r,l));if(c)for(const d of c){if(d===t)continue;const h=t.x-d.x,u=t.z-d.z,f=t.radius+d.radius+.12,g=h*h+u*u;if(g<f*f)if(g>4e-4){const v=Math.sqrt(g),m=(f-v)/f*5.2;n+=h/v*m,s+=u/v*m}else n+=(t.id%2===0?1:-1)*2.5,s+=(t.id%3===0?1:-1)*2.5;if(o+=1,o>=16)return{fx:n,fz:s}}}return{fx:n,fz:s}}cellKey(t,e){return t+512<<10|e+512}cleanupEnemyMaps(t){this.stunTimers.delete(t),this.burnTickTimers.delete(t),this.bossStates.delete(t)}}class Bm{constructor(){_(this,"enabled",!0);_(this,"bucketSizeSec",.5);_(this,"bucketCount",10);_(this,"buckets",new Array(10).fill(0));_(this,"bucketIdx",0);_(this,"bucketTimer",0);_(this,"hitTimestamps",[]);_(this,"elapsedSec",0);_(this,"graceTimer",0);_(this,"fatigueBreatherTimer",0);_(this,"fatigueCooldown",0);_(this,"currentSpawnFactor",1);_(this,"currentSpeedFactor",1);_(this,"currentDps",0);_(this,"peakDps",0);_(this,"recentKills",0);_(this,"killWindowTimer",0)}reset(t){this.enabled=t,this.buckets.fill(0),this.bucketIdx=0,this.bucketTimer=0,this.hitTimestamps=[],this.elapsedSec=0,this.graceTimer=10,this.fatigueBreatherTimer=0,this.fatigueCooldown=0,this.currentSpawnFactor=1,this.currentSpeedFactor=1,this.currentDps=0,this.peakDps=0,this.recentKills=0,this.killWindowTimer=0}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}recordDamage(t){t<=0||(this.buckets[this.bucketIdx]+=t)}recordKill(){this.recentKills+=1}recordPlayerHit(t){this.hitTimestamps.push(this.elapsedSec);const e=this.elapsedSec-10;for(;this.hitTimestamps.length>0&&this.hitTimestamps[0]<e;)this.hitTimestamps.shift();this.enabled&&this.fatigueCooldown<=0&&(this.hitTimestamps.length>=3||t<=.35)&&(this.fatigueBreatherTimer=8,this.fatigueCooldown=24)}notifyPowerSpike(t=12){this.graceTimer=Math.max(this.graceTimer,t)}update(t,e){for(this.elapsedSec+=t,this.bucketTimer+=t;this.bucketTimer>=this.bucketSizeSec;)this.bucketTimer-=this.bucketSizeSec,this.bucketIdx=(this.bucketIdx+1)%this.bucketCount,this.buckets[this.bucketIdx]=0;let i=0;for(let l=0;l<this.bucketCount;l++)i+=this.buckets[l];if(this.currentDps=i/(this.bucketSizeSec*this.bucketCount),this.currentDps>this.peakDps&&(this.peakDps=this.currentDps),this.killWindowTimer+=t,this.killWindowTimer>=5&&(this.killWindowTimer-=5,this.recentKills=Math.floor(this.recentKills*.35)),this.graceTimer>0&&(this.graceTimer=Math.max(0,this.graceTimer-t)),this.fatigueBreatherTimer>0&&(this.fatigueBreatherTimer=Math.max(0,this.fatigueBreatherTimer-t)),this.fatigueCooldown>0&&(this.fatigueCooldown=Math.max(0,this.fatigueCooldown-t)),!this.enabled)return this.currentSpawnFactor=1,this.currentSpeedFactor=1,{spawnRateFactor:1,enemySpeedFactor:1,isFatigueBreather:!1,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)};let n=1,s=1;const o=this.fatigueBreatherTimer>0;if(o)n=.8,s=.86;else{const l=48+this.elapsedSec*1.15,c=this.currentDps/Math.max(30,l);c>1.25||this.recentKills>=14?(n=Math.min(1.35,1+(c-1.15)*.28),s=1.04):c<.72&&e<.75&&(n=Math.max(.8,1-(.78-c)*.32),s=.94),this.graceTimer>0&&(n=Math.min(n,1),s=Math.min(s,1))}const r=Math.min(1,t*1.8);return this.currentSpawnFactor+=(n-this.currentSpawnFactor)*r,this.currentSpeedFactor+=(s-this.currentSpeedFactor)*r,{spawnRateFactor:Number(this.currentSpawnFactor.toFixed(3)),enemySpeedFactor:Number(this.currentSpeedFactor.toFixed(3)),isFatigueBreather:o,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)}}getPeakDps(){return Math.round(this.peakDps)}}const ol=["boss_samukai","boss_pythor","boss_garmadon"],Li=[{id:"skeleton_ring",label:"骷髅围攻环",color:"#ef4444",banner:"💀 暗影潮汐 · 骷髅围攻环正在合围！"},{id:"serpentine_rush",label:"蛇怪疾风潮",color:"#84cc16",banner:"🐍 暗影潮汐 · 蛇怪疾风潮突袭来袭！"},{id:"stone_phalanx",label:"石甲冲锋阵",color:"#f97316",banner:"🛡 暗影潮汐 · 石甲冲锋阵集结推进！"}];class Om{constructor(){_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"customDifficulty",{...ni});_(this,"spawnTimer",0);_(this,"samukaiSpawned",!1);_(this,"pythorSpawned",!1);_(this,"garmadonSpawned",!1);_(this,"garmadonId",null);_(this,"victoryEmitted",!1);_(this,"nextEndlessBossAtSec",120);_(this,"endlessBossCount",0);_(this,"lastEndlessTier",0);_(this,"pacingPhase","normal");_(this,"pacingTimer",42);_(this,"tideThemeIndex",0);_(this,"activeTideTheme","skeleton_ring");_(this,"tideBurstDone",!1);_(this,"nextGoblinAtSec",58)}reset(t,e,i){this.mode=t,this.difficulty=e,this.customDifficulty=i?{...i}:{...ni},this.spawnTimer=.6,this.samukaiSpawned=!1,this.pythorSpawned=!1,this.garmadonSpawned=!1,this.garmadonId=null,this.victoryEmitted=!1,this.nextEndlessBossAtSec=120,this.endlessBossCount=0,this.lastEndlessTier=0,this.pacingPhase="normal",this.pacingTimer=42,this.tideThemeIndex=0,this.activeTideTheme="skeleton_ring",this.tideBurstDone=!1,this.nextGoblinAtSec=55+Math.random()*14}getDifficultyMods(){return Ii(this.difficulty,this.customDifficulty)}update(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),d=l?.spawnRateFactor??1,h=l?.enemySpeedFactor??1,u=this.advancePacing(t,e,i,n,s,o,r,c,h);if(e>=this.nextGoblinAtSec){this.nextGoblinAtSec=e+75+Math.random()*20;const v=this.pickSpawnPoint(i,n,s,14,19),m=c.enemyHpMult*(1+Math.min(2.2,e/300)),p=o.spawnEnemy("treasure_goblin",v.x,v.z,m,1,!1);p.speed*=Math.min(1.18,c.enemySpeedMult),r.onPlaySfx("goblin_spawn"),r.onBanner("💰 黄金盗宝骷髅现身！快追击抢夺宝箱与免费升级（留意小地图金标）！","#fde047")}if(this.mode==="boss_10m"){if(this.garmadonSpawned&&!this.victoryEmitted&&!o.enemies.some(p=>(this.garmadonId!==null?p.id===this.garmadonId:p.kind==="boss_garmadon")&&p.hp>0))return this.victoryEmitted=!0,{victoryTriggered:!0,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud};let v;if(!this.samukaiSpawned&&e>=ge.boss_samukai.spawnTimeSec){this.samukaiSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_samukai",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.pythorSpawned&&e>=ge.boss_pythor.spawnTimeSec){this.pythorSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_pythor",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.garmadonSpawned&&e>=ge.boss_garmadon.spawnTimeSec){this.garmadonSpawned=!0;const m=this.pickSpawnPoint(i,n,s,18,22),p=o.spawnBoss("boss_garmadon",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,this.garmadonId=p.id,v=p}return this.updateBossModeWaves(t,e,i,n,s,o,d,h),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:v}}const f=Math.floor(e/30);f>this.lastEndlessTier&&(this.lastEndlessTier=f,f%2===0&&r.onBanner(`无尽第 ${f+1} 浪：敌潮强度再次提升！`,"#f97316"));let g;if(e>=this.nextEndlessBossAtSec){const v=ol[this.endlessBossCount%ol.length];this.endlessBossCount+=1,this.nextEndlessBossAtSec+=120;const m=1+(this.endlessBossCount-1)*.45,p=this.pickSpawnPoint(i,n,s,18,22),M=o.spawnBoss(v,p.x,p.z,c.enemyHpMult*1.15*m,c.enemyDamageMult*1.2*(1+(this.endlessBossCount-1)*.18),r);M.speed*=c.enemySpeedMult,g=M}return this.updateEndlessWaves(t,f,i,n,s,o,d,h),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:g}}advancePacing(t,e,i,n,s,o,r,l,c){let d=!1;if(this.pacingTimer-=t,this.pacingTimer<=0)if(this.pacingPhase==="normal"){const u=Li[this.tideThemeIndex%Li.length];this.tideThemeIndex+=1,this.activeTideTheme=u.id,this.pacingPhase="tide_warning",this.pacingTimer=3,this.tideBurstDone=!1,r.onPlaySfx("tide_warn"),r.onBanner(`⚠ 3秒后触发【${u.label}】！准备迎战！`,u.color)}else if(this.pacingPhase==="tide_warning"){const u=Li.find(f=>f.id===this.activeTideTheme)??Li[0];this.pacingPhase="tide_active",this.pacingTimer=18,r.onBanner(u.banner,u.color),this.tideBurstDone||(this.tideBurstDone=!0,this.spawnTideFormation(this.activeTideTheme,e,i,n,s,o,l,c))}else this.pacingPhase==="tide_active"?(this.pacingPhase="breather",this.pacingTimer=10,d=!0,r.onBanner("🍵 旋风喘息期！敌潮放缓，吴大师治愈茶碗已送达！","#34d399")):(this.pacingPhase="normal",this.pacingTimer=29);let h=null;if(this.pacingPhase==="tide_warning"){const u=Li.find(f=>f.id===this.activeTideTheme)??Li[0];h={kind:"tide_warning",label:`⚠ 潮汐预警 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else if(this.pacingPhase==="tide_active"){const u=Li.find(f=>f.id===this.activeTideTheme)??Li[0];h={kind:"tide_active",label:`🌊 暗影潮汐 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else this.pacingPhase==="breather"&&(h={kind:"breather",label:"🍵 旋风喘息期 · 恢复整备",timeLeftSec:Math.max(0,this.pacingTimer),color:"#34d399"});return{spawnBreatherHeal:d,hud:h}}spawnTideFormation(t,e,i,n,s,o,r,l){const c=Math.min(1.5,e/600),d=r.enemyHpMult*(1+c*1.9),h=r.enemyDamageMult*(1+c*.75),u=r.enemySpeedMult*l;if(t==="skeleton_ring"){for(let g=0;g<12;g++){const v=g/12*Math.PI*2,m=i+Math.cos(v)*15,p=n+Math.sin(v)*15,M=s.clampToArena(m,p,1.5),x=s.resolveMovement(M.x,M.z,.8),b=o.spawnEnemy(g%4===0?"bone_archer":"skeleton",x.x,x.z,d,h,g===0);b.speed*=u}return}if(t==="serpentine_rush"){const f=Math.random()*Math.PI*2;for(let g=0;g<12;g++){const v=f+(g-5.5)*.14,m=15+g%3*1.8,p=s.clampToArena(i+Math.cos(v)*m,n+Math.sin(v)*m,1.5),M=s.resolveMovement(p.x,p.z,.8),x=o.spawnEnemy("serpentine",M.x,M.z,d,h,g===6);x.speed*=u*1.08}return}for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=s.clampToArena(i+Math.cos(g)*16.5,n+Math.sin(g)*16.5,1.5),m=s.resolveMovement(v.x,v.z,.9),p=f%2===0?"stone_charger":"bone_archer",M=o.spawnEnemy(p,m.x,m.z,d,h,f===0);M.speed*=u}}getPacingSpawnMult(){return this.pacingPhase==="tide_active"?1.68:this.pacingPhase==="breather"?.45:1}pickEnemyByPacingOrDefault(t){if(this.pacingPhase!=="tide_active")return t;const e=Math.random();return this.activeTideTheme==="skeleton_ring"?e<.72?"skeleton":"bone_archer":this.activeTideTheme==="serpentine_rush"?e<.82?"serpentine":"shadow_elite":e<.55?"stone_charger":e<.85?"bone_archer":"skeleton"}updateBossModeWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),d=this.getPacingSpawnMult(),h=Math.min(1,e/600),u=Math.round((30+h*88)*Math.min(1.4,Math.max(.7,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.15:1));if(this.spawnTimer-=t,this.spawnTimer>0)return;const f=Math.max(.3,1.08-h*.75);if(this.spawnTimer=f/Math.max(.35,c.spawnRateMult*d*r),o.enemies.length>=u)return;const g=e<75?2:e<240?3:e<450?4:5,v=c.enemyHpMult*(1+h*2.2),m=c.enemyDamageMult*(1+h*.85);for(let p=0;p<g&&!(o.enemies.length>=u);p++){const M=this.pickEnemyByPacingOrDefault(this.pickBossModeEnemyKind(e)),x=M!=="shadow_elite"&&e>90&&Math.random()<.05+h*.07,b=this.pickSpawnPoint(i,n,s,17,23),P=o.spawnEnemy(M,b.x,b.z,v,m,x);P.speed*=c.enemySpeedMult*l}}updateEndlessWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),d=this.getPacingSpawnMult(),h=Math.min(155,Math.round((34+e*6)*Math.min(1.35,Math.max(.75,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.12:1)));if(this.spawnTimer-=t,this.spawnTimer>0)return;const u=Math.max(.22,1*Math.pow(.92,e));if(this.spawnTimer=u/Math.max(.35,c.spawnRateMult*d*r),o.enemies.length>=h)return;const f=Math.min(6,2+Math.floor(e/3)),g=c.enemyHpMult*(1+e*.25+Math.pow(e,1.32)*.038),v=c.enemyDamageMult*(1+e*.1),m=Math.min(1.55,1+e*.025)*c.enemySpeedMult*l;for(let p=0;p<f&&!(o.enemies.length>=h);p++){const M=this.pickEnemyByPacingOrDefault(this.pickEndlessEnemyKind(e)),x=M!=="shadow_elite"&&e>=2&&Math.random()<Math.min(.2,.04+e*.012),b=this.pickSpawnPoint(i,n,s,17,24),P=o.spawnEnemy(M,b.x,b.z,g,v,x);P.speed*=m}}pickBossModeEnemyKind(t){const e=Math.random();return t<40?e<.7?"skeleton":"serpentine":t<105?e<.44?"skeleton":e<.78?"serpentine":"stone_charger":t<220?e<.32?"skeleton":e<.6?"serpentine":e<.8?"stone_charger":"bone_archer":e<.26?"skeleton":e<.5?"serpentine":e<.7?"stone_charger":e<.88?"bone_archer":"shadow_elite"}pickEndlessEnemyKind(t){const e=Math.random();return t<2?e<.6?"skeleton":"serpentine":t<4?e<.4?"skeleton":e<.7?"serpentine":e<.88?"stone_charger":"bone_archer":e<.25?"skeleton":e<.48?"serpentine":e<.68?"stone_charger":e<.86?"bone_archer":"shadow_elite"}pickSpawnPoint(t,e,i,n,s){for(let r=0;r<5;r++){const l=Math.random()*Math.PI*2,c=n+Math.random()*(s-n),d=t+Math.cos(l)*c,h=e+Math.sin(l)*c,u=i.clampToArena(d,h,2),f=i.resolveMovement(u.x,u.z,1);if((f.x-t)*(f.x-t)+(f.z-e)*(f.z-e)>=121)return f}const o=i.clampToArena(t+(t>0?-n:n),e+(e>0?-n:n),2);return i.resolveMovement(o.x,o.z,1)}}class Gm{constructor(t=document.body){_(this,"container");_(this,"pressedKeys",new Set);_(this,"dashPressed",!1);_(this,"spinjitzuPressed",!1);_(this,"interactPressed",!1);_(this,"toggleMapPressed",!1);_(this,"togglePausePressed",!1);_(this,"pickCardIndex",null);_(this,"rerollPressed",!1);_(this,"zoomDelta",0);_(this,"resetZoomPressed",!1);_(this,"lastPinchDist",null);_(this,"touchMode","auto");_(this,"activeTouchDetected",!1);_(this,"inGame",!1);_(this,"joyPointerId",null);_(this,"joyMoveX",0);_(this,"joyMoveZ",0);_(this,"joyOriginX",0);_(this,"joyOriginY",0);_(this,"touchLayer");_(this,"joyBase");_(this,"joyStick");_(this,"btnDash");_(this,"btnSpin");_(this,"btnInteract");_(this,"btnMap");_(this,"btnPause");_(this,"disposed",!1);_(this,"onKeyDown",t=>{const e=t.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const i=t.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")){e==="Escape"&&i.blur();return}if(this.pressedKeys.add(e),this.activeTouchDetected&&this.touchMode==="auto"&&(this.activeTouchDetected=!1,this.updateTouchVisibility()),!t.repeat)switch(e){case"Space":case"ShiftLeft":case"ShiftRight":this.dashPressed=!0;break;case"KeyQ":this.spinjitzuPressed=!0;break;case"KeyE":this.interactPressed=!0;break;case"Tab":this.toggleMapPressed=!0;break;case"Escape":case"KeyP":this.togglePausePressed=!0;break;case"Digit1":case"Numpad1":this.pickCardIndex=0;break;case"Digit2":case"Numpad2":this.pickCardIndex=1;break;case"Digit3":case"Numpad3":this.pickCardIndex=2;break;case"KeyR":this.rerollPressed=!0;break;case"Equal":case"NumpadAdd":this.zoomDelta-=.14;break;case"Minus":case"NumpadSubtract":this.zoomDelta+=.14;break;case"Digit0":case"Numpad0":this.resetZoomPressed=!0;break}});_(this,"onKeyUp",t=>{this.pressedKeys.delete(t.code)});_(this,"onWindowBlur",()=>{this.pressedKeys.clear(),this.resetJoystick()});_(this,"onWheel",t=>{const e=t.target;if(e&&e.closest(".modal-scrollable"))return;const i=Math.sign(t.deltaY);i!==0&&(this.zoomDelta+=i*.08)});_(this,"onTouchPinchStart",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1];this.lastPinchDist=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY)});_(this,"onTouchPinchMove",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1],n=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY);if(this.lastPinchDist!==null&&n>10){const s=n-this.lastPinchDist;Math.abs(s)>1.5&&(this.zoomDelta-=s*.0055)}this.lastPinchDist=n});_(this,"onTouchPinchEnd",t=>{t.touches.length<2&&(this.lastPinchDist=null)});_(this,"onGlobalPointerDown",t=>{this.touchMode==="auto"&&(t.pointerType==="touch"?this.activeTouchDetected||(this.activeTouchDetected=!0,this.updateTouchVisibility()):t.pointerType==="mouse"&&this.activeTouchDetected&&(this.activeTouchDetected=!1,this.updateTouchVisibility()))});this.container=t,this.touchLayer=document.createElement("div"),this.touchLayer.className="touch-controls-layer hidden",this.joyBase=document.createElement("div"),this.joyBase.className="touch-joystick-base",this.joyStick=document.createElement("div"),this.joyStick.className="touch-joystick-knob",this.joyBase.appendChild(this.joyStick);const e=document.createElement("div");e.className="touch-action-cluster",this.btnInteract=this.createTouchButton("touch-btn touch-btn-interact","E","互动"),this.btnDash=this.createTouchButton("touch-btn touch-btn-dash","⚡","瞬步"),this.btnSpin=this.createTouchButton("touch-btn touch-btn-spin","旋","旋风"),e.appendChild(this.btnInteract),e.appendChild(this.btnDash),e.appendChild(this.btnSpin);const i=document.createElement("div");i.className="touch-util-cluster",this.btnMap=this.createTouchButton("touch-util-btn","图",""),this.btnPause=this.createTouchButton("touch-util-btn","停",""),i.appendChild(this.btnMap),i.appendChild(this.btnPause),this.touchLayer.appendChild(this.joyBase),this.touchLayer.appendChild(e),this.touchLayer.appendChild(i),this.container.appendChild(this.touchLayer),this.bindDesktopEvents(),this.bindTouchEvents(),this.updateTouchVisibility()}setTouchMode(t){this.touchMode=t,this.updateTouchVisibility()}setInGame(t){this.inGame=t,t||this.resetJoystick(),this.updateTouchVisibility()}setTouchButtonHints(t,e){this.btnSpin.classList.toggle("is-ready",t),this.btnInteract.classList.toggle("is-ready",e)}consumeInput(){let t=0,e=0;(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&(t-=1),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&(t+=1),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&(e-=1),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&(e+=1),(Math.abs(this.joyMoveX)>.01||Math.abs(this.joyMoveZ)>.01)&&(t+=this.joyMoveX,e+=this.joyMoveZ);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const n={moveX:t,moveZ:e,dashPressed:this.dashPressed,spinjitzuPressed:this.spinjitzuPressed,interactPressed:this.interactPressed,toggleMapPressed:this.toggleMapPressed,togglePausePressed:this.togglePausePressed,pickCardIndex:this.pickCardIndex,rerollPressed:this.rerollPressed,zoomDelta:this.zoomDelta,resetZoomPressed:this.resetZoomPressed};return this.dashPressed=!1,this.spinjitzuPressed=!1,this.interactPressed=!1,this.toggleMapPressed=!1,this.togglePausePressed=!1,this.pickCardIndex=null,this.rerollPressed=!1,this.zoomDelta=0,this.resetZoomPressed=!1,n}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointerdown",this.onGlobalPointerDown),window.removeEventListener("touchstart",this.onTouchPinchStart),window.removeEventListener("touchmove",this.onTouchPinchMove),window.removeEventListener("touchend",this.onTouchPinchEnd),window.removeEventListener("touchcancel",this.onTouchPinchEnd),this.container.classList.remove("has-touch-controls"),this.touchLayer.remove())}bindDesktopEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("pointerdown",this.onGlobalPointerDown,{passive:!0}),window.addEventListener("touchstart",this.onTouchPinchStart,{passive:!0}),window.addEventListener("touchmove",this.onTouchPinchMove,{passive:!0}),window.addEventListener("touchend",this.onTouchPinchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onTouchPinchEnd,{passive:!0})}createTouchButton(t,e,i){const n=document.createElement("button");n.type="button",n.className=t;const s=document.createElement("span");if(s.className="touch-btn-icon",s.textContent=e,n.appendChild(s),i){const o=document.createElement("span");o.className="touch-btn-label",o.textContent=i,n.appendChild(o)}return n}bindTouchEvents(){this.joyBase.addEventListener("pointerdown",n=>{if(this.joyPointerId!==null)return;n.preventDefault(),this.joyPointerId=n.pointerId,this.joyBase.setPointerCapture(n.pointerId);const s=this.joyBase.getBoundingClientRect();this.joyOriginX=s.left+s.width/2,this.joyOriginY=s.top+s.height/2,this.joyBase.classList.add("is-active"),this.updateJoystickFromPoint(n.clientX,n.clientY,46)}),this.joyBase.addEventListener("pointermove",n=>{n.pointerId===this.joyPointerId&&(n.preventDefault(),this.updateJoystickFromPoint(n.clientX,n.clientY,46))});const e=n=>{n.pointerId===this.joyPointerId&&this.resetJoystick()};this.joyBase.addEventListener("pointerup",e),this.joyBase.addEventListener("pointercancel",e);const i=(n,s)=>{n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),n.classList.add("is-pressed"),s()});const o=()=>{n.classList.remove("is-pressed")};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o)};i(this.btnDash,()=>{this.dashPressed=!0}),i(this.btnSpin,()=>{this.spinjitzuPressed=!0}),i(this.btnInteract,()=>{this.interactPressed=!0}),i(this.btnMap,()=>{this.toggleMapPressed=!0}),i(this.btnPause,()=>{this.togglePausePressed=!0})}updateJoystickFromPoint(t,e,i){const n=t-this.joyOriginX,s=e-this.joyOriginY,o=Math.hypot(n,s),r=Math.min(o,i),l=Math.atan2(s,n),c=Math.cos(l)*r,d=Math.sin(l)*r;this.joyStick.style.transform=`translate(${c.toFixed(1)}px, ${d.toFixed(1)}px)`;const h=r/i;if(h<.12)this.joyMoveX=0,this.joyMoveZ=0;else{const u=(h-.12)/.88;this.joyMoveX=Math.cos(l)*u,this.joyMoveZ=Math.sin(l)*u}}resetJoystick(){this.joyPointerId=null,this.joyMoveX=0,this.joyMoveZ=0,this.joyBase.classList.remove("is-active"),this.joyStick.style.transform="translate(0px, 0px)"}isTouchEnabled(){if(this.touchMode==="on")return!0;if(this.touchMode==="off"||typeof window>"u")return!1;if(this.activeTouchDetected)return!0;const t=window.matchMedia?window.matchMedia("(pointer: coarse)").matches:!1,e=window.matchMedia?window.matchMedia("(any-pointer: fine)").matches:!1;return t&&!e}updateTouchVisibility(){const t=this.inGame&&this.isTouchEnabled();this.touchLayer.classList.toggle("hidden",!t),this.container.classList.toggle("has-touch-controls",t)}}const rl=280,Us={silver:"#cbd5e1",gold:"#facc15",blue:"#38bdf8",purple:"#c084fc"};class Hm{constructor(t){_(this,"scene");_(this,"root",new Pt);_(this,"brickGeo",new Rt(.26,.18,.36));_(this,"ringGeo",new Dn(.76,1,32));_(this,"discGeo",new ea(1,28));_(this,"slashGeo",new Dn(.55,1,20,1,-.85,1.7));_(this,"pillarGeo",new Lt(.55,.95,7.5,16,1,!0));_(this,"planeGeo",new Ve(1,1));_(this,"spikeGeo",new be(.24,.95,5));_(this,"xpGeo",new Oi(.26,0));_(this,"studBaseGeo",new Lt(.26,.26,.1,14));_(this,"studTopGeo",new Lt(.15,.15,.08,12));_(this,"bowlGeo",new Lt(.36,.2,.26,12));_(this,"frenzyGeo",new Oi(.38,0));_(this,"magnetArcGeo",new nn(.28,.09,8,16,Math.PI));_(this,"colorMatCache",new Map);_(this,"xpMat",new Qt({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.18,metalness:.2}));_(this,"healMat",new Qt({color:"#10b981",emissive:"#34d399",emissiveIntensity:.55,roughness:.25,metalness:.2}));_(this,"frenzyMat",new Qt({color:"#fbbf24",emissive:"#f97316",emissiveIntensity:.78,roughness:.15,metalness:.65}));_(this,"magnetRedMat",new Qt({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"magnetBlueMat",new Qt({color:"#3b82f6",emissive:"#2563eb",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"studMats");_(this,"brickPool",[]);_(this,"brickCursor",0);_(this,"activeFxList",[]);_(this,"activePickups",new Map);_(this,"freeXpPool",[]);_(this,"freeStudPool",[]);_(this,"freeRelicPools",{magnet:[],heal:[],frenzy:[]});_(this,"elapsedTime",0);this.scene=t,this.root.name="LegoFxRoot",this.scene.add(this.root),this.studMats={silver:this.makeStudMat(Us.silver),gold:this.makeStudMat(Us.gold),blue:this.makeStudMat(Us.blue),purple:this.makeStudMat(Us.purple)};const e=this.getBrickMat("#e2e8f0");for(let i=0;i<rl;i++){const n=new z(this.brickGeo,e);n.visible=!1,this.root.add(n),this.brickPool.push({active:!1,mesh:n,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,life:.8,baseScale:1})}}makeStudMat(t){return new Qt({color:t,emissive:t,emissiveIntensity:.28,roughness:.22,metalness:.72})}getBrickMat(t){const e=this.colorMatCache.get(t);if(e)return e;const i=new Qt({color:t,roughness:.38,metalness:.18});return this.colorMatCache.set(t,i),i}spawnBrickBurst(t,e,i,n=10){const s=this.getBrickMat(i),o=Math.min(28,Math.max(1,n));for(let r=0;r<o;r++){const l=this.brickPool[this.brickCursor];this.brickCursor=(this.brickCursor+1)%rl;const c=Math.random()*Math.PI*2,d=2.6+Math.random()*5.8;l.active=!0,l.mesh.material=s,l.mesh.visible=!0,l.mesh.position.set(t+(Math.random()-.5)*.45,.55+Math.random()*.6,e+(Math.random()-.5)*.45),l.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),l.baseScale=.65+Math.random()*.65,l.mesh.scale.setScalar(l.baseScale),l.vx=Math.cos(c)*d,l.vy=3.8+Math.random()*4.5,l.vz=Math.sin(c)*d,l.rx=(Math.random()-.5)*14,l.ry=(Math.random()-.5)*14,l.rz=(Math.random()-.5)*14,l.age=0,l.life=.65+Math.random()*.4}}spawnSkillFx(t,e){const i=Number(e.x??0),n=Number(e.z??0),s=e.tx!==void 0?Number(e.tx):e.toX!==void 0?Number(e.toX):i,o=e.tz!==void 0?Number(e.tz):e.toZ!==void 0?Number(e.toZ):n,r=Math.max(.5,Number(e.radius??e.range??3.6)),l=Number(e.angle??e.facing??0),c=Math.max(.12,Number(e.duration??.38)),d=String(e.color??this.defaultColorForFx(t));if(t==="charge_line"){const g=Math.max(2,Number(e.length??11)),v=Math.max(.6,Number(e.width??1.5)),m=e.tx!==void 0||e.toX!==void 0?Math.atan2(s-i,o-n):l,p=new Pt;p.position.set(i,.06,n),p.rotation.y=m;const M=new ue({color:"#ef4444",transparent:!0,opacity:.36,side:re,depthWrite:!1}),x=new ue({color:"#fca5a5",transparent:!0,opacity:.85,side:re,depthWrite:!1}),b=new z(this.planeGeo,M);b.rotation.x=-Math.PI*.5,b.scale.set(v,g,1),b.position.set(0,0,g*.5);const P=new z(this.planeGeo,x);P.rotation.x=-Math.PI*.5,P.scale.set(.1,g,1),P.position.set(-v*.5,.01,g*.5);const T=P.clone();T.position.x=v*.5,p.add(b,P,T),this.root.add(p),this.activeFxList.push({kind:"charge_line",group:p,age:0,duration:Math.max(.35,c),startScale:1,endScale:1,spinSpeed:0,mats:[M,x]});return}if(t==="warn_circle"||t==="danger_circle"){const g=new Pt;g.position.set(i,.06,n);const v=new ue({color:"#ef4444",transparent:!0,opacity:.82,side:re,depthWrite:!1}),m=new ue({color:"#dc2626",transparent:!0,opacity:.28,side:re,depthWrite:!1}),p=new z(this.ringGeo,v);p.rotation.x=-Math.PI*.5,p.scale.setScalar(r);const M=new z(this.discGeo,m);M.rotation.x=-Math.PI*.5,M.scale.setScalar(.05),g.add(p,M),this.root.add(g),this.activeFxList.push({kind:"warn_circle",group:g,age:0,duration:Math.max(.45,c),startScale:r,endScale:r,spinSpeed:0,mats:[v,m],innerFill:M});return}if(t==="thunder_shuriken"||t==="lightning"||t==="chain_lightning"){const g=new Pt,v=s-i,m=o-n,p=Math.hypot(v,m)||4,M=6,x=[];for(let w=0;w<=M;w++){const y=w/M,R=w===0||w===M?0:(Math.random()-.5)*.85,N=i+v*y+-m/p*R,B=n+m*y+v/p*R;x.push(new F(N,.85+w%2*.25,B))}const b=new Pe().setFromPoints(x),P=new ql({color:d,transparent:!0,opacity:1}),T=new Ia(b,P);g.add(T);const A=new ue({color:"#fde047",transparent:!0,opacity:.75,side:re,depthWrite:!1}),D=new z(this.ringGeo,A);D.rotation.x=-Math.PI*.5,D.position.set(s,.08,o),D.scale.setScalar(1.2),g.add(D),this.root.add(g),this.activeFxList.push({kind:"lightning",group:g,age:0,duration:.24,startScale:1,endScale:1,spinSpeed:0,mats:[P,A]});return}if(t==="flame_slash"||t==="slash"){const g=new Pt;g.position.set(i,.78,n),g.rotation.y=l;const v=new ue({color:d,transparent:!0,opacity:.85,side:re,depthWrite:!1}),m=new z(this.slashGeo,v);m.rotation.x=-Math.PI*.5,m.rotation.z=-Math.PI*.5,g.add(m),this.root.add(g),this.activeFxList.push({kind:"flame_slash",group:g,age:0,duration:.28,startScale:r*.45,endScale:r,spinSpeed:3.5,mats:[v]});return}if(t==="earth_hammer"||t==="quake"||t==="shockwave"){const g=new Pt;g.position.set(i,.08,n);const v=new ue({color:d,transparent:!0,opacity:.85,side:re,depthWrite:!1}),m=new z(this.ringGeo,v);m.rotation.x=-Math.PI*.5,g.add(m);const p=new Qt({color:"#92400e",emissive:d,emissiveIntensity:.3,roughness:.7,transparent:!0,opacity:.9});for(let M=0;M<6;M++){const x=M/6*Math.PI*2,b=new z(this.spikeGeo,p);b.position.set(Math.cos(x)*.72,.35,Math.sin(x)*.72),b.rotation.z=-Math.cos(x)*.25,b.rotation.x=Math.sin(x)*.25,g.add(b)}this.root.add(g),this.activeFxList.push({kind:"quake",group:g,age:0,duration:.45,startScale:.4,endScale:r,spinSpeed:0,mats:[v,p]});return}if(t.includes("synergy")||t.includes("blast")||t.includes("storm")||t.includes("barrage")||t.includes("steam")||t.includes("pillar")||t==="facility_complete"||t==="levelup"){const g=new Pt;g.position.set(i,.08,n);const v=new ue({color:d,transparent:!0,opacity:.62,side:re,depthWrite:!1}),m=new z(this.pillarGeo,v);m.position.y=3.7,m.scale.set(r*.28,1,r*.28);const p=new ue({color:d,transparent:!0,opacity:.9,side:re,depthWrite:!1}),M=new z(this.ringGeo,p);M.rotation.x=-Math.PI*.5,g.add(m,M),this.root.add(g),this.spawnBrickBurst(i,n,d,12),this.activeFxList.push({kind:"synergy_pillar",group:g,age:0,duration:.55,startScale:.35,endScale:r,spinSpeed:4.5,mats:[v,p]});return}const h=new Pt;h.position.set(i,.28,n);const u=new ue({color:d,transparent:!0,opacity:.82,side:re,depthWrite:!1}),f=new z(this.ringGeo,u);if(f.rotation.x=-Math.PI*.5,h.add(f),t==="gold_kunai"||t==="frost_shuriken"||t==="green_orb"){const g=new z(this.xpGeo,u);g.position.set(0,.4,0),g.scale.setScalar(1.35),h.add(g)}this.root.add(h),this.activeFxList.push({kind:t,group:h,age:0,duration:c,startScale:.35,endScale:r,spinSpeed:t==="cyclone_chain"?10:3,mats:[u]})}defaultColorForFx(t){return t.includes("flame")||t.includes("fire")?"#ff5722":t.includes("thunder")||t.includes("lightning")?"#3b82f6":t.includes("frost")||t.includes("ice")?"#38bdf8":t.includes("earth")||t.includes("quake")?"#d97706":t.includes("green")||t.includes("energy")?"#22c55e":t.includes("cyclone")||t.includes("wind")?"#10b981":t.includes("water")||t.includes("tide")?"#06b6d4":t.includes("warn")||t.includes("charge")?"#ef4444":"#fbbf24"}syncPickups(t){const e=new Set;for(let i=0;i<t.length;i++){const n=t[i];e.add(n.id);let s=this.activePickups.get(n.id);if(!s){if(n.kind==="xp"){const l=this.freeXpPool.pop()??new z(this.xpGeo,this.xpMat);l.visible=!0,this.root.add(l),s={group:l,kind:"xp"}}else if(n.kind==="stud"){const l=this.freeStudPool.pop()??this.createStudMesh(),c=n.tier??"gold",d=this.studMats[c];l.children.forEach(h=>{h instanceof z&&(h.material=d)}),l.visible=!0,this.root.add(l),s={group:l,kind:"stud"}}else{const l=this.freeRelicPools[n.kind].pop()??this.createRelicMesh(n.kind);l.visible=!0,this.root.add(l),s={group:l,kind:n.kind}}this.activePickups.set(n.id,s)}const o=n.kind==="magnet"||n.kind==="heal"||n.kind==="frenzy",r=Math.sin(this.elapsedTime*(o?5.2:4.5)+n.id*.7)*(o?.16:.1);s.group.position.set(n.x,(o?.65:n.magnetized?.58:.34)+r,n.z),s.group.rotation.y=this.elapsedTime*(o?3.2:n.magnetized?6.5:2.6)+n.id}for(const[i,n]of this.activePickups)e.has(i)||(n.group.visible=!1,n.kind==="xp"?this.freeXpPool.push(n.group):n.kind==="stud"?this.freeStudPool.push(n.group):this.freeRelicPools[n.kind].push(n.group),this.activePickups.delete(i))}createRelicMesh(t){const e=new Pt;if(t==="heal"){const i=new z(this.bowlGeo,this.healMat),n=new z(this.studBaseGeo,this.studMats.gold);n.scale.set(1.45,.5,1.45),n.position.y=.14;const s=new z(this.studTopGeo,this.frenzyMat);s.position.y=.2,e.add(i,n,s)}else if(t==="magnet"){const i=new z(this.magnetArcGeo,this.magnetRedMat);i.position.y=.08;const n=new z(this.studTopGeo,this.magnetBlueMat);n.position.set(-.28,-.02,0);const s=new z(this.studTopGeo,this.magnetBlueMat);s.position.set(.28,-.02,0),e.add(i,n,s)}else{const i=new z(this.frenzyGeo,this.frenzyMat);i.scale.set(.85,1.45,.85);const n=new z(this.studBaseGeo,this.studMats.gold);n.position.y=-.34,e.add(i,n)}return e}createStudMesh(){const t=new Pt,e=new z(this.studBaseGeo,this.studMats.gold),i=new z(this.studTopGeo,this.studMats.gold);return i.position.y=.08,t.add(e,i),t}update(t){this.elapsedTime+=t;const e=22;for(let i=0;i<this.brickPool.length;i++){const n=this.brickPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}n.vy-=e*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t,n.mesh.position.y<.1&&(n.mesh.position.y=.1,n.vy=Math.abs(n.vy)*.42,n.vx*=.72,n.vz*=.72);const s=n.age/n.life;if(s>.65){const o=Math.max(.01,(1-s)/.35);n.mesh.scale.setScalar(n.baseScale*o)}}for(let i=this.activeFxList.length-1;i>=0;i--){const n=this.activeFxList[i];n.age+=t;const s=Math.min(1,n.age/n.duration);if(n.kind==="warn_circle"&&n.innerFill){const o=Math.max(.05,n.startScale*s);n.innerFill.scale.setScalar(o)}else if(n.kind==="charge_line"){const o=.45+Math.sin(n.age*24)*.25;n.mats.forEach(r=>{"opacity"in r&&(r.opacity=o)})}else{const o=n.startScale+(n.endScale-n.startScale)*s;if(n.kind==="synergy_pillar"){const l=n.group.children[1];l&&l.scale.setScalar(o)}else n.kind!=="lightning"&&n.group.scale.setScalar(o);n.group.rotation.y+=n.spinSpeed*t;const r=Math.max(0,1-s);n.mats.forEach(l=>{"opacity"in l&&(l.opacity=r*.85)})}n.age>=n.duration&&(this.root.remove(n.group),n.group.traverse(o=>{o instanceof Ia&&o.geometry.dispose()}),n.mats.forEach(o=>o.dispose()),this.activeFxList.splice(i,1))}}dispose(){for(const t of this.activeFxList)t.group.traverse(e=>{e instanceof Ia&&e.geometry.dispose()}),t.mats.forEach(e=>e.dispose());this.activeFxList.length=0,this.brickGeo.dispose(),this.ringGeo.dispose(),this.discGeo.dispose(),this.slashGeo.dispose(),this.pillarGeo.dispose(),this.planeGeo.dispose(),this.spikeGeo.dispose(),this.xpGeo.dispose(),this.studBaseGeo.dispose(),this.studTopGeo.dispose(),this.bowlGeo.dispose(),this.frenzyGeo.dispose(),this.magnetArcGeo.dispose(),this.xpMat.dispose(),this.healMat.dispose(),this.frenzyMat.dispose(),this.magnetRedMat.dispose(),this.magnetBlueMat.dispose(),Object.values(this.studMats).forEach(t=>t.dispose());for(const t of this.colorMatCache.values())t.dispose();this.colorMatCache.clear(),this.activePickups.clear(),this.freeXpPool.length=0,this.freeStudPool.length=0,this.freeRelicPools.magnet.length=0,this.freeRelicPools.heal.length=0,this.freeRelicPools.frenzy.length=0,this.scene.remove(this.root)}}function Fe(a,t,e){return Math.max(t,Math.min(e,a))}function Vm(){return{studs:Ds.studs,talents:{...Ds.talents},settings:{...Ql},customDifficulty:{...ni},records:{boss_10m:{...Ds.records.boss_10m},endless:{...Ds.records.endless}}}}class Wm{constructor(t=pm){_(this,"storageKey");this.storageKey=t}load(){const t=Vm();if(typeof window>"u"||!window.localStorage)return t;try{const e=window.localStorage.getItem(this.storageKey);if(!e)return t;const i=JSON.parse(e);if(!i||typeof i!="object")return t;const n=i;if(typeof n.studs=="number"&&Number.isFinite(n.studs)&&n.studs>=0&&(t.studs=Math.floor(n.studs)),n.talents&&typeof n.talents=="object"){const s=n.talents;Object.keys(t.talents).forEach(o=>{const r=s[o];typeof r=="number"&&Number.isFinite(r)&&(t.talents[o]=Fe(Math.floor(r),0,ei[o].maxLevel))})}if(n.settings&&typeof n.settings=="object"){const s=n.settings;t.settings=this.sanitizeSettings(s)}if(n.customDifficulty&&typeof n.customDifficulty=="object"){const s=n.customDifficulty;t.customDifficulty=this.sanitizeCustomDifficulty(s)}if(n.records&&typeof n.records=="object"){const s=n.records;["boss_10m","endless"].forEach(o=>{const r=s[o];r&&typeof r=="object"&&(t.records[o]=this.sanitizeRecord(r))})}return t}catch{return t}}save(t){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(this.storageKey,JSON.stringify(t))}catch{}}upgradeTalent(t,e){const i=ei[e],n=t.talents[e]??0;if(n>=i.maxLevel)return t;const s=Ro(e,n);if(t.studs<s)return t;const o={...t,studs:t.studs-s,talents:{...t.talents,[e]:n+1}};return this.save(o),o}refundAllTalents(t){let e=0;const i={hp:0,attack:0,magnet:0,speed:0,revive:0};if(Object.keys(ei).forEach(s=>{const o=Fe(t.talents[s]??0,0,ei[s].maxLevel);for(let r=0;r<o;r++)e+=Ro(s,r)}),e===0)return t;const n={...t,studs:t.studs+e,talents:i};return this.save(n),n}recordRun(t,e){const i=t.records[e.mode]??{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},n={bestTimeSec:Math.max(i.bestTimeSec,Math.floor(e.elapsedSec)),bestKills:Math.max(i.bestKills,e.kills),bestCombo:Math.max(i.bestCombo,e.maxCombo),clearedCount:i.clearedCount+(e.victory?1:0)},s={...t,studs:t.studs+Math.max(0,Math.floor(e.studsEarned)),records:{...t.records,[e.mode]:n}};return this.save(s),s}updateSettings(t,e){const i={...t.settings,...e,sfxVolume:Fe(e.sfxVolume??t.settings.sfxVolume,0,1),bgmVolume:Fe(e.bgmVolume??t.settings.bgmVolume,0,1),cameraDistance:Fe(e.cameraDistance??t.settings.cameraDistance,Co,Ao),flowDirectorEnabled:e.flowDirectorEnabled??t.settings.flowDirectorEnabled??!0,cinematicsEnabled:e.cinematicsEnabled??t.settings.cinematicsEnabled??!0},n={...t,settings:i};return this.save(n),n}updateCustomDifficulty(t,e){const i=t.customDifficulty??ni,n={enemyHpMult:Number(Fe(e.enemyHpMult??i.enemyHpMult,.5,3).toFixed(2)),enemyDamageMult:Number(Fe(e.enemyDamageMult??i.enemyDamageMult,.5,3).toFixed(2)),enemySpeedMult:Number(Fe(e.enemySpeedMult??i.enemySpeedMult,.7,1.8).toFixed(2)),spawnRateMult:Number(Fe(e.spawnRateMult??i.spawnRateMult,.5,2.5).toFixed(2))},s={...t,customDifficulty:n};return this.save(s),s}resetCustomDifficulty(t){const e={...t,customDifficulty:{...ni}};return this.save(e),e}sanitizeSettings(t){const e=Ql,i=typeof t.sfxVolume=="number"&&Number.isFinite(t.sfxVolume)?Fe(t.sfxVolume,0,1):e.sfxVolume,n=typeof t.bgmVolume=="number"&&Number.isFinite(t.bgmVolume)?Fe(t.bgmVolume,0,1):e.bgmVolume,s=typeof t.cameraDistance=="number"&&Number.isFinite(t.cameraDistance)?Fe(t.cameraDistance,Co,Ao):e.cameraDistance;return{sfxVolume:i,bgmVolume:n,showDamageNumbers:typeof t.showDamageNumbers=="boolean"?t.showDamageNumbers:e.showDamageNumbers,screenShake:typeof t.screenShake=="boolean"?t.screenShake:e.screenShake,cameraDistance:s,quality:t.quality==="low"||t.quality==="high"?t.quality:e.quality,showTouchControls:t.showTouchControls==="auto"||t.showTouchControls==="on"||t.showTouchControls==="off"?t.showTouchControls:e.showTouchControls,flowDirectorEnabled:typeof t.flowDirectorEnabled=="boolean"?t.flowDirectorEnabled:e.flowDirectorEnabled,cinematicsEnabled:typeof t.cinematicsEnabled=="boolean"?t.cinematicsEnabled:e.cinematicsEnabled}}sanitizeCustomDifficulty(t){const e=ni,i=(n,s,o,r)=>typeof n=="number"&&Number.isFinite(n)?Number(Fe(n,s,o).toFixed(2)):r;return{enemyHpMult:i(t.enemyHpMult,.5,3,e.enemyHpMult),enemyDamageMult:i(t.enemyDamageMult,.5,3,e.enemyDamageMult),enemySpeedMult:i(t.enemySpeedMult,.7,1.8,e.enemySpeedMult),spawnRateMult:i(t.spawnRateMult,.5,2.5,e.spawnRateMult)}}sanitizeRecord(t){const e=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?Math.floor(i):0;return{bestTimeSec:e(t.bestTimeSec),bestKills:e(t.bestKills),bestCombo:e(t.bestCombo),clearedCount:e(t.clearedCount)}}}const ll=0,cl=22;class $m{constructor(t){_(this,"scene");_(this,"root",new Pt);_(this,"states",[]);_(this,"visuals",new Map);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"elapsed",0);this.scene=t,this.root.name="FacilityManagerRoot",this.scene.add(this.root),this.initVisuals(),this.reset()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}initVisuals(){const t=this.trackGeo(new Lt(.45,.75,11,14,1,!0));for(const e of En){const i=new Pt;i.position.set(e.x,0,e.z),this.root.add(i);const n=this.trackMat(new ue({color:e.color,transparent:!0,opacity:.48,side:re,depthWrite:!1})),s=new z(this.trackGeo(new Dn(e.radius-.35,e.radius,40)),n);s.rotation.x=-Math.PI*.5,s.position.y=.165;const o=this.trackMat(new ue({color:"#facc15",transparent:!0,opacity:.28,side:re,depthWrite:!1})),r=new z(this.trackGeo(new ea(e.radius-.35,36)),o);r.rotation.x=-Math.PI*.5,r.position.y=.158,r.scale.setScalar(.01);const l=this.trackMat(new ue({color:e.color,transparent:!0,opacity:.22,side:re,depthWrite:!1})),c=new z(t,l);c.position.y=5.5;const d=new Pt,h=this.buildFacilityProp(e,d);i.add(s,r,c,d),this.visuals.set(e.id,{root:i,propGroup:d,ringMesh:s,progressRing:r,beamMesh:c,animatedPart:h,ringMat:n,progressMat:o,beamMat:l})}}buildFacilityProp(t,e){const i=this.trackMat(new Qt({color:t.color,emissive:t.color,emissiveIntensity:.45,roughness:.25,metalness:.35})),n=this.trackMat(new Qt({color:"#a8a29e",roughness:.68})),s=this.trackMat(new Qt({color:"#fbbf24",roughness:.25,metalness:.78})),o=this.trackMat(new Qt({color:"#1e293b",roughness:.45,metalness:.4}));if(t.type==="altar_hold"){const h=new z(this.trackGeo(new Lt(1.7,2.1,.7,8)),n);h.position.y=.35,h.castShadow=!0;const u=new z(this.trackGeo(new Oi(.95,0)),i);return u.position.y=2.4,u.castShadow=!0,e.add(h,u),u}if(t.type==="escort_cart"){const h=new Pt,u=new z(this.trackGeo(new Rt(2,1.35,3)),i);u.position.y=1.05,u.castShadow=!0;const f=new z(this.trackGeo(new Rt(2.3,.22,3.3)),s);f.position.y=2.45,f.castShadow=!0;const g=this.trackGeo(new Lt(.1,.1,1,8));for(const[p,M]of[[-.95,-1.35],[.95,-1.35],[-.95,1.35],[.95,1.35]]){const x=new z(g,o);x.position.set(p,1.95,M),h.add(x)}const v=new z(this.trackGeo(new Lt(.68,.42,.55,12)),this.trackMat(new Qt({color:"#ffffff",roughness:.3})));v.position.y=2.85;const m=this.trackGeo(new Lt(.42,.42,.24,12));for(const[p,M]of[[-1.08,-1],[1.08,-1],[-1.08,1],[1.08,1]]){const x=new z(m,o);x.rotation.z=Math.PI*.5,x.position.set(p,.42,M),h.add(x)}return h.add(u,f,v),e.add(h),v}if(t.type==="forge_purge"){const h=new z(this.trackGeo(new Rt(2.4,2.2,2.4)),o);h.position.y=1.1,h.castShadow=!0;const u=new z(this.trackGeo(new Oi(.85,0)),i);return u.position.y=2.7,e.add(h,u),u}if(t.type==="bell_guardian"){const h=new Pt,u=this.trackGeo(new Lt(.18,.22,3.2,8)),f=new z(u,o);f.position.set(-1.1,1.6,0);const g=new z(u,o);g.position.set(1.1,1.6,0);const v=new z(this.trackGeo(new Rt(2.8,.35,.45)),n);v.position.y=3.25;const m=new z(this.trackGeo(new Lt(.55,.85,1.2,12)),s);return m.position.y=2.35,m.castShadow=!0,h.add(f,g,v,m),e.add(h),m}const r=new z(this.trackGeo(new Lt(.85,1.35,4.4,10)),n);r.position.y=2.2,r.castShadow=!0;const l=new z(this.trackGeo(new Lt(1.06,1.18,1.2,10)),i);l.position.y=2.4;const c=new z(this.trackGeo(new Lt(.65,.65,.85,10)),s);c.position.y=4.8;const d=new z(this.trackGeo(new be(.9,.7,10)),o);return d.position.y=5.55,e.add(r,l,c,d),c}reset(){this.states.length=0;for(const t of En){const e={id:t.id,type:t.type,name:t.name,zoneName:t.zoneName,x:t.x,z:t.z,radius:t.radius,state:"idle",progress:0,target:t.target,timer:0,spawnedGuard:!1};t.type==="escort_cart"&&(e.cartX=t.x,e.cartZ=t.z),this.states.push(e);const i=this.visuals.get(t.id);i&&(i.root.position.set(t.x,0,t.z),i.progressRing.scale.setScalar(.01),i.ringMat.color.set(t.color),i.ringMat.opacity=.48,i.beamMat.opacity=.22,i.beamMesh.visible=!0)}}getStates(){return this.states}getFacCenter(t){return t.type==="escort_cart"&&t.cartX!==void 0&&t.cartZ!==void 0?{x:t.cartX,z:t.cartZ}:{x:t.x,z:t.z}}getNearbyInteractable(t,e){let i=null,n=1/0;for(const s of this.states){if(s.state!=="idle")continue;const o=this.getFacCenter(s),r=t-o.x,l=e-o.z,c=r*r+l*l;c<=s.radius*s.radius&&c<n&&(n=c,i=s)}return i}tryInteract(t,e){const i=this.getNearbyInteractable(t,e);return i?(i.state="active",i.timer=0,i):null}onGuardKilled(t){const e=this.states.find(i=>i.id===t);!e||e.state!=="active"||(e.progress=Math.min(e.target,e.progress+1))}update(t,e,i,n,s,o){this.elapsed+=t;for(const r of this.states){const l=En.find(d=>d.id===r.id),c=this.visuals.get(r.id);if(r.state==="active"){r.timer+=t,r.spawnedGuard||(r.spawnedGuard=!0,s(r));const d=this.getFacCenter(r),h=(e-d.x)**2+(i-d.z)**2<=r.radius*r.radius;if(r.type==="altar_hold")h&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.12)));else if(r.type==="escort_cart"){const u=100/Math.max(1,l.duration);h&&(r.progress=Math.min(r.target,r.progress+t*(u+n*.6)));const f=Math.min(1,r.progress/r.target),g=l.x+(ll-l.x)*f,v=l.z+(cl-l.z)*f,m=r.cartX??l.x,p=r.cartZ??l.z;r.cartX=g,r.cartZ=v,c&&(c.root.position.set(g,0,v),Math.hypot(g-m,v-p)>.001&&(c.propGroup.rotation.y=Math.atan2(ll-l.x,cl-l.z)))}else r.type==="forge_purge"||(r.type==="bell_guardian"||r.type==="harbor_beacon")&&h&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.18)));r.progress>=r.target&&(r.progress=r.target,r.state="completed",o(r))}if(c){const d=Math.max(.01,Math.min(1,r.progress/Math.max(1,r.target)));r.state==="idle"?(c.ringMat.opacity=.35+Math.sin(this.elapsed*3)*.14,c.beamMat.opacity=.18+Math.sin(this.elapsed*2.4)*.08,c.progressRing.scale.setScalar(.01)):r.state==="active"?(c.ringMat.opacity=.72+Math.sin(this.elapsed*7)*.2,c.beamMat.opacity=.36,c.progressRing.scale.setScalar(d),c.progressMat.opacity=.35):(c.ringMat.color.set("#facc15"),c.ringMat.opacity=.24,c.progressRing.scale.setScalar(1),c.progressMat.opacity=.12,c.beamMesh.visible=!1),c.animatedPart&&(r.type==="altar_hold"||r.type==="forge_purge"?(c.animatedPart.rotation.y+=t*(r.state==="active"?3.8:1.4),c.animatedPart.position.y=2.4+Math.sin(this.elapsed*3.2)*.22):r.type==="bell_guardian"?c.animatedPart.rotation.z=r.state==="active"?Math.sin(this.elapsed*8)*.22:Math.sin(this.elapsed*1.5)*.05:r.type==="harbor_beacon"&&(c.animatedPart.rotation.y+=t*(r.state==="active"?6:1.5)))}}}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.visuals.clear(),this.scene.remove(this.root)}}class Xm{constructor(t){_(this,"worldSize",zi);_(this,"scene");_(this,"root",new Pt);_(this,"sunLight");_(this,"hemiLight");_(this,"fillLight");_(this,"circleColliders",[]);_(this,"boxColliders",[]);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"dojoRoofGroup",new Pt);_(this,"dojoRoofMats",[]);_(this,"dojoRoofOpacity",1);_(this,"sakuraCanopies",[]);_(this,"lanterns",[]);_(this,"sakuraPetals",[]);_(this,"waterMesh",null);_(this,"waterTex",null);_(this,"elapsed",0);this.scene=t,this.root.name="LegoWorldRoot",this.scene.add(this.root),this.scene.background=new Wt("#dbeafe"),this.scene.fog=new Zn("#fef3c7",.002),this.hemiLight=new dm("#fffbeb","#475569",.9),this.root.add(this.hemiLight),this.sunLight=new tl("#fff1d0",2.05),this.sunLight.position.set(34,48,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=175;const e=54;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.root.add(this.sunLight),this.root.add(this.sunLight.target),this.fillLight=new tl("#93c5fd",.45),this.fillLight.position.set(-28,22,-24),this.root.add(this.fillLight),this.buildGroundAndZones(),this.buildArenaFence(),this.buildCenterDojo(),this.buildSakuraAlley(),this.buildForgeQuarter(),this.buildBellCourtyard(),this.buildNoodleMarket(),this.buildNinjagoHarbor()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}makeStdMat(t){return this.trackMat(new Qt(t))}addBoxProp(t,e,i,n,s,o,r,l,c=!1){const d=new z(this.trackGeo(new Rt(e,i,n)),l);return d.position.set(s,o,r),d.castShadow=!0,d.receiveShadow=!0,t.add(d),c&&this.boxColliders.push({minX:s-e*.5,maxX:s+e*.5,minZ:r-n*.5,maxZ:r+n*.5}),d}buildGroundAndZones(){const t=this.trackGeo(new Ve(zi,zi)),e=this.makeStdMat({map:Ls("base_stone","#475569","#94a3b8",32,32),roughness:.78}),i=new z(t,e);i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,this.root.add(i);const n=(d,h,u,f,g,v,m,p,M,x=.016,b=-1)=>{const P=this.makeStdMat({map:Ls(d,v,m,p,M),roughness:.72,polygonOffset:!0,polygonOffsetFactor:b,polygonOffsetUnits:b}),T=new z(this.trackGeo(new Ve(h,u)),P);T.rotation.x=-Math.PI*.5,T.position.set(f,x,g),T.receiveShadow=!0,this.root.add(T)};n("sakura",160,56,0,-52,"#4c3549","#f472b6",24,9),n("forge",56,48,-52,0,"#4a2f2b","#fb7185",9,8),n("bell",56,48,52,0,"#28453b","#34d399",9,8),n("noodle",80,56,-40,52,"#4d3b2c","#fb923c",13,9),n("harbor",80,56,40,52,"#2d4152","#38bdf8",13,9),n("dojo",48,48,0,0,"#57534e","#f59e0b",10,10,.03,-2);const s=this.makeStdMat({map:Ls("road","#78716c","#e7e5e4",2,24),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o=new z(this.trackGeo(new Ve(8.5,152)),s);o.rotation.x=-Math.PI*.5,o.position.set(0,.045,0),o.receiveShadow=!0;const r=this.makeStdMat({map:Ls("road_ew","#78716c","#e7e5e4",11,2),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new z(this.trackGeo(new Ve(71.75,8.5)),r);l.rotation.x=-Math.PI*.5,l.position.set(-40.125,.045,0),l.receiveShadow=!0;const c=new z(this.trackGeo(new Ve(71.75,8.5)),r);c.rotation.x=-Math.PI*.5,c.position.set(40.125,.045,0),c.receiveShadow=!0,this.root.add(o,l,c)}buildArenaFence(){const t=this.makeStdMat({color:"#334155",roughness:.4,metalness:.6}),e=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.75}),i=this.trackGeo(new Rt(16,.26,.28)),n=this.trackGeo(new Lt(.32,.36,2.2,8)),s=this.trackGeo(new Lt(.22,.22,.14,8)),o=Ln-.8,r=16,l=(c,d)=>{for(let h=-o;h<=o;h+=r){const u=c?h:d,f=c?d:h,g=new z(n,t);g.position.set(u,1.1,f),g.castShadow=!0;const v=new z(s,e);if(v.position.set(u,2.26,f),this.root.add(g,v),h<o)for(const m of[.7,1.45]){const p=new z(i,t);p.position.set(c?u+r*.5:d,m,c?d:f+r*.5),c||(p.rotation.y=Math.PI*.5),p.castShadow=!0,this.root.add(p)}}};l(!0,-o),l(!0,o),l(!1,-o),l(!1,o)}buildCenterDojo(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Di("wood_plank",6,6),roughness:.6}),i=new z(this.trackGeo(new Rt(22,.08,22)),e);i.position.set(0,.095,0),i.receiveShadow=!0,t.add(i);const n=this.makeStdMat({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.22,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new z(this.trackGeo(new Dn(2.6,3.2,24)),n);s.rotation.x=-Math.PI*.5,s.position.set(0,.142,0),t.add(s);const o=this.makeStdMat({color:"#dc2626",roughness:.35}),r=this.makeStdMat({map:Di("brick_wall",2,2),roughness:.55}),l=this.trackGeo(new Lt(.55,.62,5.2,12)),c=this.makeStdMat({color:"#d6d3d1",roughness:.6}),d=[[-10.2,-10.2],[10.2,-10.2],[-10.2,10.2],[10.2,10.2]];for(const[M,x]of d){const b=new z(l,o);b.position.set(M,2.6,x),b.castShadow=!0,b.receiveShadow=!0;const P=new z(this.trackGeo(new Rt(1.5,.45,1.5)),c);P.position.set(M,.22,x),t.add(b,P),this.circleColliders.push({x:M,z:x,r:.85});const T=Math.sign(M),A=Math.sign(x);this.addBoxProp(t,4.2,3.8,.9,M-T*2.1,1.9,x,r,!0),this.addBoxProp(t,.9,3.8,4.2,M,1.9,x-A*2.1,r,!0)}const h=this.makeStdMat({color:"#a8a29e",roughness:.65}),u=this.makeStdMat({color:"#fef08a",emissive:"#facc15",emissiveIntensity:.7});for(const[M,x]of[[-17,-17],[17,-17],[-17,17],[17,17]]){const b=new z(this.trackGeo(new Rt(.9,2.4,.9)),h);b.position.set(M,1.2,x),b.castShadow=!0;const P=new z(this.trackGeo(new Rt(1.1,.75,1.1)),u);P.position.set(M,2.75,x),t.add(b,P),this.circleColliders.push({x:M,z:x,r:.75})}const f=this.makeStdMat({map:Di("roof_red",6,4),roughness:.45,transparent:!0,opacity:1}),g=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.7,transparent:!0,opacity:1});this.dojoRoofMats.push(f,g);const v=new z(this.trackGeo(new be(17.5,3.2,4)),f);v.rotation.y=Math.PI*.25,v.position.y=6.7,v.castShadow=!0;const m=new z(this.trackGeo(new be(10.8,3,4)),f);m.rotation.y=Math.PI*.25,m.position.y=9.2,m.castShadow=!0;const p=new z(this.trackGeo(new Lt(.45,.85,1.6,8)),g);p.position.y=11.1,this.dojoRoofGroup.add(v,m,p),t.add(this.dojoRoofGroup)}buildSakuraAlley(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#5c3a21",roughness:.75}),i=this.makeStdMat({color:"#f9a8d4",roughness:.55}),n=this.makeStdMat({color:"#f472b6",roughness:.55}),s=this.makeStdMat({color:"#b91c1c",roughness:.4}),o=this.makeStdMat({color:"#fef08a",emissive:"#f97316",emissiveIntensity:.75}),r=[[-18,-38],[18,-38],[-32,-52],[32,-52],[-52,-38],[52,-38],[-56,-64],[56,-64],[-22,-68],[22,-68]],l=this.trackGeo(new Lt(.42,.58,3.2,8)),c=this.trackGeo(new Rt(3.8,1.6,3.8)),d=this.trackGeo(new Rt(2.6,1.4,2.6)),h=this.trackGeo(new Rt(.28,.06,.28));r.forEach(([v,m],p)=>{const M=new Pt;M.position.set(v,0,m);const x=new z(l,e);x.position.y=1.6,x.castShadow=!0;const b=new Pt;b.position.y=3.6;const P=new z(c,i),T=new z(d,n);T.position.y=1.15,P.castShadow=!0,T.castShadow=!0,b.add(P,T),this.sakuraCanopies.push(b),M.add(x,b),t.add(M),this.circleColliders.push({x:v,z:m,r:.8});const A=new z(h,n);A.position.set(v,2.5,m),t.add(A),this.sakuraPetals.push({mesh:A,baseX:v,baseZ:m,phase:p*1.1})});const u=[[-9,-34],[9,-34],[-12,-54],[12,-54],[-38,-32],[38,-32]],f=this.trackGeo(new Lt(.18,.24,3.6,8)),g=this.trackGeo(new Lt(.45,.45,.72,8));for(const[v,m]of u){const p=new z(f,s);p.position.set(v,1.8,m),p.castShadow=!0;const M=new z(g,o);M.position.set(v,3.85,m),t.add(p,M),this.lanterns.push(M),this.circleColliders.push({x:v,z:m,r:.45})}}buildForgeQuarter(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#57534e",roughness:.72}),i=this.makeStdMat({color:"#1e293b",roughness:.35,metalness:.7}),n=this.makeStdMat({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.9}),s=this.makeStdMat({map:Di("roof_red",4,3),roughness:.45});this.addBoxProp(t,8.5,4.4,7,-67,2.2,-12,e,!0);const o=new z(this.trackGeo(new be(6.8,2.6,4)),s);o.rotation.y=Math.PI*.25,o.position.set(-67,5.7,-12),o.castShadow=!0,t.add(o),this.addBoxProp(t,2,7.2,2,-70,3.6,-14,i,!1);const r=new z(this.trackGeo(new Lt(.7,.7,.3,10)),n);r.position.set(-70,7.25,-14),t.add(r);for(const[l,c]of[[-40,-14],[-42,18],[-68,16]]){this.addBoxProp(t,2.4,1.1,1.4,l,.55,c,i,!0);const d=new z(this.trackGeo(new Rt(1,.25,.8)),n);d.position.set(l,1.15,c),t.add(d)}}buildBellCourtyard(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Di("roof_jade",4,4),roughness:.42}),i=this.makeStdMat({color:"#d6d3d1",roughness:.68}),n=this.makeStdMat({color:"#059669",roughness:.38}),s=this.makeStdMat({color:"#facc15",roughness:.22,metalness:.85,emissive:"#ca8a04",emissiveIntensity:.25}),o=66,r=-12;this.addBoxProp(t,9.5,.5,9.5,o,.25,r,i,!1);const l=this.trackGeo(new Lt(.45,.5,5.4,10));for(const[f,g]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){const v=new z(l,n);v.position.set(o+f,2.9,r+g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:o+f,z:r+g,r:.75})}const c=new z(this.trackGeo(new be(7.8,3.4,4)),e);c.rotation.y=Math.PI*.25,c.position.set(o,7.2,r),c.castShadow=!0;const d=new z(this.trackGeo(new Lt(.95,1.45,2.1,14)),s);d.position.set(o,4.1,r),d.castShadow=!0,t.add(c,d);const h=this.makeStdMat({color:"#16a34a",roughness:.45}),u=this.trackGeo(new Lt(.24,.28,4.8,8));for(const[f,g]of[[38,-14],[40,-16],[42,18],[68,18],[70,16]]){const v=new z(u,h);v.position.set(f,2.4,g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:f,z:g,r:.48})}}buildNoodleMarket(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Di("wood_plank",2,2),roughness:.65}),i=this.makeStdMat({color:"#fb923c",roughness:.45}),n=this.makeStdMat({color:"#ef4444",roughness:.45}),s=this.makeStdMat({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.7}),o=[{x:-64,z:40,rotY:0,orange:!0},{x:-64,z:64,rotY:0,orange:!1},{x:-24,z:66,rotY:Math.PI*.5,orange:!0},{x:-16,z:42,rotY:-Math.PI*.5,orange:!1}];for(const r of o){const l=new Pt;l.position.set(r.x,0,r.z),l.rotation.y=r.rotY;const c=new z(this.trackGeo(new Rt(5.2,1.3,2.8)),e);c.position.y=.65,c.castShadow=!0,c.receiveShadow=!0;const d=new z(this.trackGeo(new Rt(5.6,.35,3.4)),r.orange?i:n);d.position.y=3.2,d.castShadow=!0;const h=new z(this.trackGeo(new Rt(2.6,.7,.25)),s);h.position.set(0,3.85,1.2);const u=this.trackGeo(new Lt(.14,.14,3.2,8));for(const f of[-2.3,2.3]){const g=new z(u,e);g.position.set(f,1.6,1.2),l.add(g)}l.add(c,d,h),t.add(l),r.rotY===0?this.boxColliders.push({minX:r.x-2.7,maxX:r.x+2.7,minZ:r.z-1.5,maxZ:r.z+1.5}):this.boxColliders.push({minX:r.x-1.5,maxX:r.x+1.5,minZ:r.z-2.7,maxZ:r.z+2.7})}}buildNinjagoHarbor(){const t=new Pt;this.root.add(t),this.waterTex=Di("water_stud",8,8);const e=this.makeStdMat({map:this.waterTex,color:"#38bdf8",roughness:.2,metalness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.waterMesh=new z(this.trackGeo(new Ve(46,44)),e),this.waterMesh.rotation.x=-Math.PI*.5,this.waterMesh.position.set(55,.06,56),this.waterMesh.receiveShadow=!0,t.add(this.waterMesh);const i=this.makeStdMat({map:Di("wood_plank",5,5),roughness:.62}),n=new z(this.trackGeo(new Rt(22,.08,22)),i);n.position.set(48,.105,54),n.receiveShadow=!0,t.add(n);const s=new z(this.trackGeo(new Rt(17,.08,10)),i);s.position.set(28.5,.105,54),s.receiveShadow=!0,t.add(s);const o=new z(this.trackGeo(new Rt(12,.08,19)),i);o.position.set(48,.105,33.5),o.receiveShadow=!0,t.add(o);const r=this.makeStdMat({color:"#1d4ed8",roughness:.5}),l=this.makeStdMat({color:"#eab308",roughness:.5});this.addBoxProp(t,3.6,2.4,2.4,20,1.2,40,r,!0),this.addBoxProp(t,2.2,1.8,2.2,22,.9,68,l,!0),this.addBoxProp(t,3.2,2.2,2.2,66,1.1,36,r,!0);const c=this.makeStdMat({color:"#78350f",roughness:.75}),d=this.trackGeo(new Lt(.32,.36,1.8,8));for(const[h,u]of[[37.5,43.5],[58.5,43.5],[37.5,64.5],[58.5,64.5]]){const f=new z(d,c);f.position.set(h,.9,u),f.castShadow=!0,t.add(f),this.circleColliders.push({x:h,z:u,r:.45})}}resolveMovement(t,e,i){let n=t,s=e;for(let o=0;o<this.boxColliders.length;o++){const r=this.boxColliders[o],l=Math.max(r.minX,Math.min(n,r.maxX)),c=Math.max(r.minZ,Math.min(s,r.maxZ)),d=n-l,h=s-c,u=d*d+h*h;if(u<i*i)if(u>1e-6){const f=Math.sqrt(u),g=i-f;n+=d/f*g,s+=h/f*g}else{const f=Math.abs(n-r.minX),g=Math.abs(r.maxX-n),v=Math.abs(s-r.minZ),m=Math.abs(r.maxZ-s),p=Math.min(f,g,v,m);p===f?n=r.minX-i:p===g?n=r.maxX+i:p===v?s=r.minZ-i:s=r.maxZ+i}}for(let o=0;o<this.circleColliders.length;o++){const r=this.circleColliders[o],l=n-r.x,c=s-r.z,d=i+r.r,h=l*l+c*c;if(h<d*d){const u=Math.sqrt(h)||.001,f=d-u;n+=l/u*f,s+=c/u*f}}return this.clampToArena(n,s,i+1)}getZoneAt(t,e){for(let i=0;i<bi.length;i++){const n=bi[i];if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return n}return bi[0]}isInsideDojo(t,e){return Math.abs(t)<=11.4&&Math.abs(e)<=11.4}clampToArena(t,e,i=1.2){const n=Ln-i;return{x:Math.max(-n,Math.min(n,t)),z:Math.max(-n,Math.min(n,e))}}setQuality(t){const e=t==="high",i=e?2048:1024;this.sunLight.shadow.mapSize.width!==i&&(this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null),this.scene.fog=e?new Zn("#fef3c7",.002):new Zn("#fef3c7",.001)}update(t,e,i){this.elapsed+=t,this.sunLight.position.set(e+34,48,i+28),this.sunLight.target.position.set(e,0,i),this.sunLight.target.updateMatrixWorld();const n=this.isInsideDojo(e,i),s=n?.14:1;this.dojoRoofOpacity+=(s-this.dojoRoofOpacity)*Math.min(1,t*8);for(const o of this.dojoRoofMats)o.opacity=this.dojoRoofOpacity;this.dojoRoofGroup.visible=this.dojoRoofOpacity>.08,this.dojoRoofGroup.children.forEach(o=>{o.castShadow=!n});for(let o=0;o<this.sakuraCanopies.length;o++)this.sakuraCanopies[o].rotation.z=Math.sin(this.elapsed*1.4+o)*.035;for(const o of this.sakuraPetals){const r=(this.elapsed*.35+o.phase)%1;o.mesh.position.set(o.baseX+Math.sin(this.elapsed*2+o.phase)*1.4,3.5-r*3.3,o.baseZ+Math.cos(this.elapsed*1.6+o.phase)*1.4),o.mesh.rotation.y+=t*1.8}for(let o=0;o<this.lanterns.length;o++)this.lanterns[o].position.y=3.85+Math.sin(this.elapsed*2.5+o)*.06;this.waterTex&&(this.waterTex.offset.x=this.elapsed*.04%1,this.waterTex.offset.y=Math.sin(this.elapsed*.6)*.04)}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.sunLight.shadow.map?.dispose(),this.scene.remove(this.root)}}class jm{constructor(t){_(this,"root");_(this,"videoEl");_(this,"badgeEl");_(this,"titleEl");_(this,"subtitleEl");_(this,"accentBarEl");_(this,"progressFillEl");_(this,"modeTagEl");_(this,"skipBtn");_(this,"active",!1);_(this,"onEndedCb",null);_(this,"onErrorCb",null);_(this,"onSkipCb",null);_(this,"disposed",!1);this.root=document.createElement("div"),this.root.className="cinematic-overlay hidden",this.root.innerHTML=`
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
    `,t.appendChild(this.root),this.videoEl=this.root.querySelector(".cinematic-video"),this.badgeEl=this.root.querySelector("[data-cin-badge]"),this.titleEl=this.root.querySelector("[data-cin-title]"),this.subtitleEl=this.root.querySelector("[data-cin-subtitle]"),this.accentBarEl=this.root.querySelector("[data-cin-accent]"),this.progressFillEl=this.root.querySelector("[data-cin-progress]"),this.modeTagEl=this.root.querySelector("[data-cin-mode]"),this.skipBtn=this.root.querySelector("[data-cin-skip]"),this.skipBtn.addEventListener("click",e=>{e.stopPropagation(),this.onSkipCb?.()}),this.root.addEventListener("click",()=>{this.active&&this.onSkipCb?.()}),this.videoEl.addEventListener("ended",()=>{this.active&&this.onEndedCb?.()}),this.videoEl.addEventListener("error",()=>{this.active&&this.onErrorCb?.()}),this.videoEl.addEventListener("timeupdate",()=>{!this.active||!this.videoEl.duration||!Number.isFinite(this.videoEl.duration)||this.updateProgress(this.videoEl.currentTime/this.videoEl.duration)})}showVideo(t,e,i,n,s,o){this.applyCaption(t,"🎬 高清过场视频"),this.active=!0,this.onEndedCb=n,this.onErrorCb=s,this.onSkipCb=o,this.root.classList.remove("hidden","is-3d"),this.root.classList.add("is-video"),this.videoEl.classList.remove("hidden"),this.progressFillEl.style.width="0%",this.videoEl.src=e,this.videoEl.currentTime=0,this.videoEl.volume=Math.max(0,Math.min(1,i)),this.videoEl.muted=i<=.01;const r=this.videoEl.play();r&&typeof r.catch=="function"&&r.catch(()=>{if(!this.active||this.disposed)return;this.videoEl.muted=!0;const l=this.videoEl.play();l&&typeof l.catch=="function"&&l.catch(()=>{this.active&&!this.disposed&&this.onErrorCb?.()})})}showLetterbox3D(t,e){this.stopVideoPlayback(),this.applyCaption(t,"🎥 3D 实时运镜演出"),this.active=!0,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=e,this.root.classList.remove("hidden","is-video"),this.root.classList.add("is-3d"),this.videoEl.classList.add("hidden"),this.progressFillEl.style.width="0%"}updateProgress(t){const e=Math.max(0,Math.min(100,t*100));this.progressFillEl.style.width=`${e.toFixed(1)}%`}hide(){this.active=!1,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=null,this.stopVideoPlayback(),this.root.classList.add("hidden"),this.root.classList.remove("is-video","is-3d")}applyCaption(t,e){this.modeTagEl.textContent=e,this.badgeEl.textContent=t.badge,this.badgeEl.style.color=t.accentColor,this.titleEl.textContent=t.title,this.subtitleEl.textContent=t.subtitle,this.accentBarEl.style.background=t.accentColor,this.progressFillEl.style.background=t.accentColor}stopVideoPlayback(){try{this.videoEl.pause(),this.videoEl.getAttribute("src")&&(this.videoEl.removeAttribute("src"),this.videoEl.load())}catch{}}dispose(){this.disposed=!0,this.hide(),this.root.remove()}}const qm=[{id:"idle",label:"站立待机"},{id:"run",label:"疾跑冲锋"},{id:"dash",label:"瞬步挥刃"},{id:"spinjitzu",label:"旋风发光"},{id:"victory",label:"跳跃欢呼"},{id:"boss_roar",label:"Boss 威慑"}];class Ym{constructor(t,e){_(this,"studioRoot");_(this,"battleBarRoot");_(this,"callbacks");_(this,"devModeEnabled",!1);_(this,"currentPhase","menu");_(this,"panelHidden",!1);_(this,"battleBarExpanded",!1);_(this,"godMode",!1);_(this,"studioState",null);this.callbacks=e,this.studioRoot=document.createElement("div"),this.studioRoot.className="dev-studio-overlay hidden",t.appendChild(this.studioRoot),this.battleBarRoot=document.createElement("div"),this.battleBarRoot.className="dev-battle-bar hidden",t.appendChild(this.battleBarRoot)}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.updateVisibility())}setGodMode(t){this.godMode!==t&&(this.godMode=t,this.devModeEnabled&&this.currentPhase==="playing"&&this.renderBattleBar())}setPhase(t){this.currentPhase!==t&&(this.currentPhase=t,this.updateVisibility())}updateStudioState(t){this.studioState=t,this.currentPhase==="dev_studio"&&this.renderStudioPanel()}updateVisibility(){const t=this.devModeEnabled&&this.currentPhase==="dev_studio";this.studioRoot.classList.toggle("hidden",!t),t&&this.studioState&&this.renderStudioPanel();const e=this.devModeEnabled&&this.currentPhase==="playing";this.battleBarRoot.classList.toggle("hidden",!e),e&&this.renderBattleBar()}renderStudioPanel(){const t=this.studioState;if(!t)return;if(this.panelHidden){this.studioRoot.innerHTML=`
        <div class="dev-studio-collapsed-bar">
          <button type="button" class="btn-lego btn-lego-primary" data-ds="show-panel">👁 显示摄影棚控制台</button>
          <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 1080p</button>
        </div>
      `,this.studioRoot.querySelector('[data-ds="show-panel"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.panelHidden=!1,this.renderStudioPanel()}),this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCaptureCurrent()});return}const e=Ee[t.slotId],i=za.filter(l=>Ee[l].kind==="intro"),n=za.filter(l=>Ee[l].kind==="boss_intro"),s=za.filter(l=>Ee[l].kind==="victory"),o=t.videoSourceKind==="local_override"?`🟡 本地试播：${t.videoFileName}`:t.videoSourceKind==="slot_file"?`🟢 已加载内置视频：${t.videoFileName}`:t.videoSourceKind==="fallback_file"?`🔵 使用通用视频回退：${t.videoFileName}`:"🎥 使用 3D 实时运镜兜底",r=l=>l.map(c=>{const d=Ee[c];return`<button type="button" class="dev-chip ${c===t.slotId?"is-selected":""}" data-ds-slot="${c}" style="--chip-accent:${d.accentColor};">${d.label}</button>`}).join("");this.studioRoot.innerHTML=`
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
              ${bi.map(l=>`<button type="button" class="dev-chip ${l.id===t.zoneId?"is-selected":""}" data-ds-zone="${l.id}" style="--chip-accent:${l.themeColor};">${l.name}</button>`).join("")}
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
            <button type="button" class="dev-chip" data-db="shot">📸 无UI截图</button>
          </div>
        `:""}
      </div>
    `,this.battleBarRoot.querySelector('[data-db="toggle"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.battleBarExpanded=!this.battleBarExpanded,this.renderBattleBar()}),this.battleBarRoot.querySelector('[data-db="boss_samukai"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_samukai")}),this.battleBarRoot.querySelector('[data-db="boss_pythor"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_pythor")}),this.battleBarRoot.querySelector('[data-db="boss_garmadon"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_garmadon")}),this.battleBarRoot.querySelector('[data-db="victory"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevTriggerVictory()}),this.battleBarRoot.querySelector('[data-db="god"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevToggleGodMode()}),this.battleBarRoot.querySelector('[data-db="levelup"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevLevelUp()}),this.battleBarRoot.querySelector('[data-db="shot"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevCaptureBattle1080p()})}dispose(){this.studioRoot.remove(),this.battleBarRoot.remove()}}const Zm=48;function Ba(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Km{constructor(t,e){_(this,"hudRoot");_(this,"dmgLayer");_(this,"callbacks");_(this,"avatarEl");_(this,"ninjaNameEl");_(this,"lvEl");_(this,"xpFillEl");_(this,"reviveEl");_(this,"spinBadgeEl");_(this,"spinFillEl");_(this,"centerHpWrapEl");_(this,"shieldTrackEl");_(this,"shieldFillEl");_(this,"hpFillEl");_(this,"hpTextEl");_(this,"lowHpTagEl");_(this,"damageFlashEl");_(this,"lowHpVignetteEl");_(this,"hitFlashTimeoutId",null);_(this,"worldHpEl");_(this,"worldShieldTrackEl");_(this,"worldShieldFillEl");_(this,"worldHpFillEl");_(this,"zoneEl");_(this,"timerEl");_(this,"killsEl");_(this,"studsEl");_(this,"minimapCanvas");_(this,"minimapCtx",null);_(this,"zoomResetBtn");_(this,"pacingBadgeEl");_(this,"frenzyBadgeEl");_(this,"bannerEl");_(this,"bossBoxEl");_(this,"bossNameEl");_(this,"bossPhaseEl");_(this,"bossFillEl");_(this,"bossHpTextEl");_(this,"synergyStripEl");_(this,"lastSynergyKey","");_(this,"skillSlots",[]);_(this,"supportSlotEl");_(this,"supportIconEl");_(this,"supportCdEl");_(this,"supportLvEl");_(this,"supportTooltipEl");_(this,"lastSupportKey","");_(this,"dashHintEl");_(this,"interactHintEl");_(this,"comboBoxEl");_(this,"comboNumEl");_(this,"comboDecayFillEl");_(this,"facGuideBoxEl");_(this,"facArrowEl");_(this,"facNameEl");_(this,"facMetaEl");_(this,"dmgPool",[]);_(this,"projVec",new F);this.callbacks=e,this.dmgLayer=document.createElement("div"),this.dmgLayer.className="damage-numbers-layer hidden",t.appendChild(this.dmgLayer),this.hudRoot=document.createElement("div"),this.hudRoot.className="hud-layer hidden",t.appendChild(this.hudRoot),this.buildDom(),this.initDamagePool()}setVisible(t){this.hudRoot.classList.toggle("hidden",!t),this.dmgLayer.classList.toggle("hidden",!t),t||(this.lowHpVignetteEl.classList.add("hidden"),this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.worldHpEl.classList.add("hidden"))}triggerHitFeedback(t){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.damageFlashEl.offsetWidth,t.hpLost>0?this.damageFlashEl.classList.add("is-hp-hit"):t.shieldLost>0&&this.damageFlashEl.classList.add("is-shield-hit"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.hitFlashTimeoutId=null},340)}updateWorldPlayerHp(t,e,i,n){if(t.hp<=0){this.worldHpEl.classList.add("hidden");return}if(this.projVec.set(t.x,2.75,t.z),this.projVec.project(e),this.projVec.z>1){this.worldHpEl.classList.add("hidden");return}const s=(this.projVec.x*.5+.5)*i,o=(-this.projVec.y*.5+.5)*n,r=t.maxHp>0?Math.max(0,Math.min(100,t.hp/t.maxHp*100)):0,l=t.maxShield>0&&t.shield>0,c=l?Math.min(100,t.shield/t.maxShield*100):0;this.worldHpEl.classList.remove("hidden"),this.worldHpEl.classList.toggle("is-low-hp",r<=30),this.worldHpEl.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -100%)`,this.worldHpFillEl.style.width=`${r.toFixed(1)}%`,this.worldShieldTrackEl.classList.toggle("hidden",!l),l&&(this.worldShieldFillEl.style.width=`${c.toFixed(1)}%`)}update(t){const{player:e}=t,i=he[t.ninjaId];this.avatarEl.style.background=i.color,this.avatarEl.style.borderColor=i.accentColor,this.avatarEl.textContent=i.name.slice(0,1),this.ninjaNameEl.textContent=i.name,this.lvEl.textContent=`LV.${e.level}`,this.reviveEl.textContent=e.revivesLeft>0?`契约×${e.revivesLeft}`:"";const n=e.xpToNext>0?Math.min(100,e.xp/e.xpToNext*100):0;this.xpFillEl.style.width=`${n.toFixed(1)}%`;const s=e.maxShield>0||e.shield>0;if(this.shieldTrackEl.classList.toggle("hidden",!s),s){const l=e.maxShield>0?Math.min(100,e.shield/e.maxShield*100):0;this.shieldFillEl.style.width=`${l.toFixed(1)}%`}const o=e.maxHp>0?Math.max(0,Math.min(100,e.hp/e.maxHp*100)):0;this.hpFillEl.style.width=`${o.toFixed(1)}%`,this.hpTextEl.textContent=e.shield>0?`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)} (+${Math.ceil(e.shield)} 护盾)`:`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`;const r=t.isLowHp&&t.phase==="playing";if(this.centerHpWrapEl.classList.toggle("is-low-hp",t.isLowHp),this.lowHpTagEl.classList.toggle("hidden",!t.isLowHp),this.lowHpVignetteEl.classList.toggle("hidden",!r),e.spinjitzuActiveTimer>0){this.spinBadgeEl.textContent=`Q 旋风 ${e.spinjitzuActiveTimer.toFixed(1)}s`,this.spinBadgeEl.classList.add("is-ready");const l=e.spinjitzuMaxTimer>0?e.spinjitzuActiveTimer/e.spinjitzuMaxTimer*100:0;this.spinFillEl.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`}else e.spinjitzuCharge>=100?(this.spinBadgeEl.textContent="Q 旋风就绪",this.spinBadgeEl.classList.add("is-ready"),this.spinFillEl.style.width="100%"):(this.spinBadgeEl.textContent=`Q 充能 ${Math.floor(e.spinjitzuCharge)}%`,this.spinBadgeEl.classList.remove("is-ready"),this.spinFillEl.style.width=`${Math.max(0,Math.min(100,e.spinjitzuCharge)).toFixed(1)}%`);if(this.zoneEl.textContent=t.zone.name,this.zoneEl.style.borderColor=t.zone.themeColor,this.timerEl.textContent=t.mode==="boss_10m"?`${Ba(t.elapsedSec)} / ${Ba(fm)}`:`${Ba(t.elapsedSec)} · 无尽`,this.killsEl.textContent=`💀 ${t.kills}`,this.studsEl.textContent=`${t.studsThisRun}`,this.zoomResetBtn.textContent=`${t.cameraZoom.toFixed(2).replace(/\.?0+$/,"")}x`,this.renderMinimap(t),t.pacing?(this.pacingBadgeEl.classList.remove("hidden"),this.pacingBadgeEl.textContent=`${t.pacing.label} · ${Math.ceil(t.pacing.timeLeftSec)}s`,this.pacingBadgeEl.style.borderColor=t.pacing.color,this.pacingBadgeEl.style.color=t.pacing.color):this.pacingBadgeEl.classList.add("hidden"),t.frenzyTimer>0?(this.frenzyBadgeEl.classList.remove("hidden"),this.frenzyBadgeEl.textContent=`⚡ 黄金狂热 · 冷却减半 ${t.frenzyTimer.toFixed(1)}s`):this.frenzyBadgeEl.classList.add("hidden"),t.bannerText?(this.bannerEl.classList.remove("hidden"),this.bannerEl.textContent=t.bannerText,this.bannerEl.style.borderColor=t.bannerColor||"#fbbf24"):this.bannerEl.classList.add("hidden"),t.boss){this.bossBoxEl.classList.remove("hidden"),this.bossNameEl.textContent=`${t.boss.name} · ${t.boss.title}`,this.bossPhaseEl.textContent=t.boss.phaseText||"Boss 激战中";const l=t.boss.maxHp>0?Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)):0;this.bossFillEl.style.width=`${l.toFixed(2)}%`,this.bossHpTextEl.textContent=`${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()} (${Math.ceil(l)}%)`}else this.bossBoxEl.classList.add("hidden");if(this.updateSynergyStrip(t),this.updateSkillSlots(t.skills),this.updateSupportSlot(t.support),e.dashCooldown>.05?(this.dashHintEl.textContent=`[Space] 瞬步 ${e.dashCooldown.toFixed(1)}s`,this.dashHintEl.classList.remove("is-highlight")):(this.dashHintEl.textContent="[Space] 瞬步就绪",this.dashHintEl.classList.remove("is-highlight")),t.nearbyFacility?(this.interactHintEl.classList.remove("hidden"),this.interactHintEl.classList.add("is-highlight"),this.interactHintEl.textContent=`[E] 激活 ${t.nearbyFacility.name}`):this.interactHintEl.classList.add("hidden"),t.combo>=2){this.comboBoxEl.classList.remove("hidden"),this.comboNumEl.textContent=`${t.combo}`;const l=Math.max(0,Math.min(100,t.comboTimer/Zl*100));this.comboDecayFillEl.style.width=`${l.toFixed(1)}%`}else this.comboBoxEl.classList.add("hidden");this.updateFacilityGuide(t.player.x,t.player.z,t.facilities)}spawnDamageNumber(t,e,i,n){let s=this.dmgPool.find(r=>!r.active);if(s||(s=this.dmgPool.reduce((r,l)=>l.age>r.age?l:r,this.dmgPool[0])),!s)return;s.active=!0,s.worldX=t.worldX,s.worldY=t.worldY,s.worldZ=t.worldZ,s.age=0,s.duration=t.isSynergy?1.05:t.isCrit?.85:.68,s.driftX=(Math.random()-.5)*24,s.isCrit=!!t.isCrit,s.isSynergy=!!t.isSynergy;const o=Math.max(1,Math.round(t.amount)).toString();s.el.textContent=t.label?`${t.label} ${o}`:t.isCrit?`${o}!`:o,s.el.style.color=t.color,s.el.classList.toggle("is-crit",s.isCrit),s.el.classList.toggle("is-synergy",s.isSynergy),s.el.classList.remove("hidden"),this.positionDamageSlot(s,e,i,n)}updateDamageNumbers(t,e,i,n){for(let s=0;s<this.dmgPool.length;s++){const o=this.dmgPool[s];if(o.active){if(o.age+=t,o.age>=o.duration){o.active=!1,o.el.classList.add("hidden");continue}this.positionDamageSlot(o,e,i,n)}}}clearDamageNumbers(){for(let t=0;t<this.dmgPool.length;t++){const e=this.dmgPool[t];e.active=!1,e.el.classList.add("hidden")}}dispose(){this.hitFlashTimeoutId!==null&&(window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=null),this.hudRoot.remove(),this.dmgLayer.remove()}buildDom(){this.hudRoot.innerHTML=`
      <!-- 全屏受击红闪 & 残血脉动暗角 -->
      <div class="hud-damage-flash" data-hud="damage-flash"></div>
      <div class="hud-low-hp-vignette hidden" data-hud="low-hp-vignette"></div>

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
    `;const t=n=>{const s=this.hudRoot.querySelector(n);if(!s)throw new Error(`HUD 元素缺失: ${n}`);return s};this.damageFlashEl=t('[data-hud="damage-flash"]'),this.lowHpVignetteEl=t('[data-hud="low-hp-vignette"]'),this.avatarEl=t('[data-hud="avatar"]'),this.ninjaNameEl=t('[data-hud="ninja-name"]'),this.lvEl=t('[data-hud="lv"]'),this.xpFillEl=t('[data-hud="xp-fill"]'),this.reviveEl=t('[data-hud="revive"]'),this.spinBadgeEl=t('[data-hud="spin-badge"]'),this.spinFillEl=t('[data-hud="spin-fill"]'),this.centerHpWrapEl=t('[data-hud="center-hp-wrap"]'),this.lowHpTagEl=t('[data-hud="low-hp-tag"]'),this.shieldTrackEl=t('[data-hud="shield-track"]'),this.shieldFillEl=t('[data-hud="shield-fill"]'),this.hpFillEl=t('[data-hud="hp-fill"]'),this.hpTextEl=t('[data-hud="hp-text"]'),this.zoneEl=t('[data-hud="zone"]'),this.timerEl=t('[data-hud="timer"]'),this.killsEl=t('[data-hud="kills"]'),this.studsEl=t('[data-hud="studs"]'),this.minimapCanvas=t('[data-hud="minimap-canvas"]'),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.zoomResetBtn=t('[data-hud-btn="zoom-reset"]'),this.worldHpEl=document.createElement("div"),this.worldHpEl.className="hud-world-player-hp hidden",this.worldShieldTrackEl=document.createElement("div"),this.worldShieldTrackEl.className="world-hp-shield-track hidden",this.worldShieldFillEl=document.createElement("div"),this.worldShieldFillEl.className="world-hp-shield-fill",this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);const e=document.createElement("div");e.className="world-hp-track",this.worldHpFillEl=document.createElement("div"),this.worldHpFillEl.className="world-hp-fill",e.appendChild(this.worldHpFillEl),this.worldHpEl.appendChild(this.worldShieldTrackEl),this.worldHpEl.appendChild(e),this.dmgLayer.appendChild(this.worldHpEl),this.pacingBadgeEl=t('[data-hud="pacing-pill"]'),this.frenzyBadgeEl=t('[data-hud="frenzy-pill"]'),this.bannerEl=t('[data-hud="banner"]'),this.bossBoxEl=t('[data-hud="boss-box"]'),this.bossNameEl=t('[data-hud="boss-name"]'),this.bossPhaseEl=t('[data-hud="boss-phase"]'),this.bossFillEl=t('[data-hud="boss-fill"]'),this.bossHpTextEl=t('[data-hud="boss-hp-text"]'),this.synergyStripEl=t('[data-hud="synergies"]');const i=t('[data-hud="skills-row"]');this.dashHintEl=t('[data-hud="dash-hint"]'),this.interactHintEl=t('[data-hud="interact-hint"]'),this.comboBoxEl=t('[data-hud="combo-box"]'),this.comboNumEl=t('[data-hud="combo-num"]'),this.comboDecayFillEl=t('[data-hud="combo-decay"]'),this.facGuideBoxEl=t('[data-hud="fac-guide"]'),this.facArrowEl=t('[data-hud="fac-arrow"]'),this.facNameEl=t('[data-hud="fac-name"]'),this.facMetaEl=t('[data-hud="fac-meta"]');for(let n=0;n<js;n++){const s=document.createElement("div");s.className="skill-slot";const o=document.createElement("div");o.className="skill-slot-cd hidden";const r=document.createElement("span");r.className="skill-slot-icon",r.textContent="空";const l=document.createElement("span");l.className="skill-slot-lv",l.textContent="槽位";const c=document.createElement("div");c.className="skill-tooltip",c.textContent="空技能槽：升级三选一时可学习新元素忍术。",s.appendChild(o),s.appendChild(r),s.appendChild(l),s.appendChild(c),i.appendChild(s),this.skillSlots.push({root:s,cdMask:o,iconEl:r,lvEl:l,tooltipEl:c,lastKey:""})}this.supportSlotEl=document.createElement("div"),this.supportSlotEl.className="support-slot-circle",this.supportCdEl=document.createElement("div"),this.supportCdEl.className="skill-slot-cd hidden",this.supportCdEl.style.borderRadius="50%",this.supportIconEl=document.createElement("span"),this.supportIconEl.className="skill-slot-icon",this.supportIconEl.style.fontSize="14px",this.supportIconEl.textContent="援",this.supportLvEl=document.createElement("span"),this.supportLvEl.className="skill-slot-lv",this.supportLvEl.textContent="第5格",this.supportTooltipEl=document.createElement("div"),this.supportTooltipEl.className="skill-tooltip",this.supportTooltipEl.textContent="第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！",this.supportSlotEl.appendChild(this.supportCdEl),this.supportSlotEl.appendChild(this.supportIconEl),this.supportSlotEl.appendChild(this.supportLvEl),this.supportSlotEl.appendChild(this.supportTooltipEl),i.appendChild(this.supportSlotEl),t('[data-hud-btn="map"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="minimap-open"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="pause"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onTogglePause()}),t('[data-hud-btn="zoom-in"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(-.15)}),t('[data-hud-btn="zoom-out"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(.15)}),this.zoomResetBtn.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomReset()})}renderMinimap(t){const e=this.minimapCtx;if(!e)return;const i=this.minimapCanvas.width,n=(d,h)=>[(d+Ln)/zi*i,(h+Ln)/zi*i];e.clearRect(0,0,i,i),e.fillStyle="#0f172a",e.fillRect(0,0,i,i);for(let d=bi.length-1;d>=0;d--){const h=bi[d],[u,f]=n(h.minX,h.minZ),[g,v]=n(h.maxX,h.maxZ);e.fillStyle=`${h.themeColor}28`,e.fillRect(u,f,g-u,v-f),e.strokeStyle=`${h.themeColor}55`,e.lineWidth=1,e.strokeRect(u,f,g-u,v-f)}const[s,o]=n(0,0);e.strokeStyle="rgba(226, 232, 240, 0.25)",e.lineWidth=4,e.beginPath(),e.moveTo(s,4),e.lineTo(s,i-4),e.moveTo(4,o),e.lineTo(i-4,o),e.stroke();for(const d of t.facilities){const h=d.type==="escort_cart"&&d.cartX!==void 0?d.cartX:d.x,u=d.type==="escort_cart"&&d.cartZ!==void 0?d.cartZ:d.z,[f,g]=n(h,u);e.beginPath(),e.arc(f,g,d.state==="active"?4.2:3.2,0,Math.PI*2),e.fillStyle=d.state==="completed"?"#64748b":d.state==="active"?"#fde047":"#38bdf8",e.fill(),d.state!=="completed"&&(e.strokeStyle="#0f172a",e.lineWidth=1,e.stroke())}for(let d=0;d<t.minimapEnemies.length;d++){const h=t.minimapEnemies[d],[u,f]=n(h.x,h.z);h.isTreasure?(e.save(),e.translate(u,f),e.rotate(Math.PI*.25),e.fillStyle="#fef08a",e.fillRect(-3.6,-3.6,7.2,7.2),e.strokeStyle="#f59e0b",e.lineWidth=1.6,e.strokeRect(-3.6,-3.6,7.2,7.2),e.restore()):h.isBoss?(e.beginPath(),e.arc(u,f,5.2,0,Math.PI*2),e.fillStyle="#e11d48",e.fill(),e.strokeStyle="#fde047",e.lineWidth=1.5,e.stroke()):h.isElite?(e.beginPath(),e.arc(u,f,3,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()):(e.fillStyle="#f87171",e.fillRect(u-1.3,f-1.3,2.6,2.6))}const[r,l]=n(t.player.x,t.player.z);e.save(),e.translate(r,l);const c=Math.atan2(Math.sin(t.player.facing),Math.cos(t.player.facing));e.rotate(-c+Math.PI*.5),e.beginPath(),e.moveTo(6.5,0),e.lineTo(-4.2,-4.2),e.lineTo(-2.2,0),e.lineTo(-4.2,4.2),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#22c55e",e.lineWidth=1.6,e.stroke(),e.restore()}initDamagePool(){for(let t=0;t<Zm;t++){const e=document.createElement("div");e.className="dmg-float hidden",this.dmgLayer.appendChild(e),this.dmgPool.push({el:e,active:!1,worldX:0,worldY:0,worldZ:0,age:0,duration:.7,driftX:0,isCrit:!1,isSynergy:!1})}}positionDamageSlot(t,e,i,n){const s=Math.min(1,t.age/t.duration);if(this.projVec.set(t.worldX,t.worldY+s*1.15,t.worldZ),this.projVec.project(e),this.projVec.z>1){t.el.style.opacity="0";return}const o=(this.projVec.x*.5+.5)*i+t.driftX*s,r=(-this.projVec.y*.5+.5)*n-s*26,l=t.isCrit||t.isSynergy?1.15-s*.2:1-s*.1,c=s<.7?1:Math.max(0,1-(s-.7)/.3);t.el.style.opacity=c.toFixed(2),t.el.style.transform=`translate3d(${o.toFixed(1)}px, ${r.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(2)})`}updateSynergyStrip(t){const e=t.synergies.filter(n=>n.active).map(n=>n.id),i=e.join(",");if(i!==this.lastSynergyKey){if(this.lastSynergyKey=i,e.length===0){this.synergyStripEl.innerHTML="";return}this.synergyStripEl.innerHTML=e.map(n=>{const s=kn[n];return`<span class="hud-synergy-badge" style="--syn-color:${s.color};">⚡ ${s.name}</span>`}).join("")}}updateSkillSlots(t){for(let e=0;e<js;e++){const i=this.skillSlots[e],n=t[e];if(!n){i.lastKey!=="empty"&&(i.lastKey="empty",i.root.className="skill-slot",i.root.style.removeProperty("--slot-color"),i.iconEl.textContent="空",i.iconEl.style.color="#64748b",i.lvEl.textContent=`槽${e+1}`,i.cdMask.classList.add("hidden"),i.tooltipEl.textContent="空忍术槽：升级三选一时可习得全新元素忍术。");continue}const s=se[n.id],o=`${n.id}:${n.level}:${n.isGolden?1:0}`;if(i.lastKey!==o&&(i.lastKey=o,i.root.className=`skill-slot is-filled ${n.isGolden?"is-golden":""}`,i.root.style.setProperty("--slot-color",s.color),i.iconEl.textContent=s.iconLabel,i.iconEl.style.color=n.isGolden?"#fef08a":s.color,i.lvEl.textContent=n.isGolden?"黄金★":`Lv.${n.level}`,i.tooltipEl.innerHTML=`
          <div style="font-weight:900;color:${n.isGolden?"#fde047":s.color};margin-bottom:3px;">
            ${n.isGolden?s.lv5Name:s.name} (Lv.${n.level}/5)
          </div>
          <div>${n.isGolden?s.lv5Description:s.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${n.maxCooldown.toFixed(2)}s · ${s.tag}</div>
        `),n.cooldownTimer>.04&&n.maxCooldown>0){const r=Math.min(1,n.cooldownTimer/n.maxCooldown);i.cdMask.classList.remove("hidden"),i.cdMask.style.transform=`scaleY(${r.toFixed(3)})`}else i.cdMask.classList.add("hidden")}}updateSupportSlot(t){if(!t){this.lastSupportKey!=="none"&&(this.lastSupportKey="none",this.supportSlotEl.className="support-slot-circle",this.supportSlotEl.style.removeProperty("--sup-color"),this.supportIconEl.textContent="援",this.supportIconEl.style.color="#64748b",this.supportLvEl.textContent="第5格",this.supportCdEl.classList.add("hidden"),this.supportTooltipEl.textContent="第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！");return}const e=xi[t.id],i=t.id;if(this.lastSupportKey!==i&&(this.lastSupportKey=i,this.supportSlotEl.className="support-slot-circle is-active",this.supportSlotEl.style.setProperty("--sup-color",e.color),this.supportIconEl.textContent=e.name.slice(0,1),this.supportIconEl.style.color=e.color,this.supportTooltipEl.innerHTML=`
        <div style="font-weight:900;color:${e.color};margin-bottom:3px;">${e.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${e.subtitle}</div>
        <div>${e.description}</div>
      `),t.activeTimer>0)this.supportLvEl.textContent=`${t.activeTimer.toFixed(1)}s`,this.supportCdEl.classList.add("hidden");else if(t.cooldownTimer>.05){this.supportLvEl.textContent=`${Math.ceil(t.cooldownTimer)}s`;const n=Math.min(1,t.cooldownTimer/e.cooldown);this.supportCdEl.classList.remove("hidden"),this.supportCdEl.style.transform=`scaleY(${n.toFixed(3)})`}else this.supportLvEl.textContent="就绪",this.supportCdEl.classList.add("hidden")}updateFacilityGuide(t,e,i){const n=i.filter(f=>f.state!=="completed");if(n.length===0){this.facGuideBoxEl.classList.add("hidden");return}let s=n.find(f=>f.state==="active")??n[0],o=1/0;if(s.state!=="active")for(const f of n){const g=Math.hypot(f.x-t,f.z-e);g<o&&(o=g,s=f)}const r=s.type==="escort_cart"&&s.cartX!==void 0?s.cartX:s.x,l=s.type==="escort_cart"&&s.cartZ!==void 0?s.cartZ:s.z,c=r-t,d=l-e,h=Math.hypot(c,d),u=Math.atan2(d,c)*180/Math.PI;if(this.facGuideBoxEl.classList.remove("hidden"),this.facArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`,this.facArrowEl.style.borderColor=s.state==="active"?"#34d399":"#fbbf24",this.facNameEl.textContent=s.name,s.state==="active"){const f=s.target>0?Math.min(100,Math.round(s.progress/s.target*100)):0;this.facMetaEl.textContent=`进行中 ${f}% · 距 ${Math.round(h)}m`}else this.facMetaEl.textContent=`${s.zoneName} · 距 ${Math.round(h)}m`}}const dl=["① 键鼠与触屏操作","② 8大忍术与6条连携","③ E键设施与第5格援护","④ 双模式与Boss攻略"];class Jm{constructor(t,e){_(this,"backdrop");_(this,"tabsEl");_(this,"contentEl");_(this,"callbacks");_(this,"activeTab",0);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.style.zIndex="55",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector("[data-manual-tabs]"),n=this.backdrop.querySelector("[data-manual-content]");if(!i||!n)throw new Error("教学手册容器缺失");this.tabsEl=i,this.contentEl=n,this.backdrop.querySelector("[data-manual-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.close()}),this.renderTabs(),this.renderContent()}open(t=0){this.activeTab=Math.max(0,Math.min(dl.length-1,t)),this.renderTabs(),this.renderContent(),this.backdrop.classList.remove("hidden")}close(){this.backdrop.classList.add("hidden"),this.callbacks.onClose?.()}isOpen(){return!this.backdrop.classList.contains("hidden")}dispose(){this.backdrop.remove()}renderTabs(){this.tabsEl.innerHTML=dl.map((t,e)=>`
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
    `}buildSkillsSynergiesHtml(){const t=Kl.map(i=>`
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
      <div class="manual-grid" style="margin-bottom:14px;">${Ji.map(i=>{const n=se[i.skillsHint[0]],s=se[i.skillsHint[1]];return`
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
      `).join(""),e=Jl.map(i=>`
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
    `}}function hl(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Qm{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"saveData");_(this,"selectedMode","boss_10m");_(this,"selectedDifficulty","standard");_(this,"selectedNinja","kai");_(this,"devModeEnabled",!1);_(this,"brandTapCount",0);_(this,"lastBrandTapMs",0);this.saveData=e,this.callbacks=i,this.root=document.createElement("div"),this.root.className="main-menu-overlay",t.appendChild(this.root),this.render()}setVisible(t){this.root.classList.toggle("hidden",!t)}setSaveData(t){this.saveData=t,this.render()}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.render())}dispose(){this.root.remove()}render(){const t=he[this.selectedNinja],e=se[t.initialSkill],i=this.saveData.records.boss_10m,n=this.saveData.records.endless,s=Object.values(this.saveData.talents).some(o=>o>0);this.root.innerHTML=`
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
                    最佳 ${hl(i.bestTimeSec)} · 通关 ${i.clearedCount} 次 · 最高击破 ${i.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode==="endless"?"is-selected":""}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${hl(n.bestTimeSec)} · 最高击破 ${n.bestKills} · 连击 ${n.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${["standard","hard","custom"].map(o=>{const r=Ii(o,this.saveData.customDifficulty);return`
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
                ${mm.map(o=>`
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
                ${_m.map(o=>{const r=this.saveData.talents[o.id]??0,l=r>=o.maxLevel,c=l?0:Ro(o.id,r),d=!l&&this.saveData.studs>=c,h=+(r*o.bonusPerLevel).toFixed(2),u=Array.from({length:o.maxLevel},(f,g)=>`<span class="talent-pip ${g<r?"is-filled":""}"></span>`).join("");return`
                    <div class="talent-item">
                      <div class="talent-info">
                        <div class="talent-name-row">
                          <span>${o.name}</span>
                          <span class="talent-lv-badge">Lv.${r}/${o.maxLevel}</span>
                          ${r>0?`<span style="font-size:11px;color:#34d399;">+${h}${o.unit}</span>`:""}
                        </div>
                        <div class="talent-desc">${o.description}</div>
                        <div class="talent-pips">${u}</div>
                      </div>
                      <button
                        type="button"
                        class="btn-lego ${d?"btn-lego-primary":""}"
                        data-upgrade-talent="${o.id}"
                        ${d?"":"disabled"}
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
    `,this.bindEvents()}bindEvents(){this.root.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;e!==this.selectedMode&&(this.callbacks.onUiClick(),this.selectedMode=e,this.render())})}),this.root.querySelectorAll("[data-diff]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.diff;e!==this.selectedDifficulty&&(this.callbacks.onUiClick(),this.selectedDifficulty=e,this.render())})}),this.root.querySelectorAll("[data-ninja]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.ninja;e!==this.selectedNinja&&(this.callbacks.onUiClick(),this.selectedNinja=e,this.render())})}),this.root.querySelectorAll("[data-upgrade-talent]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.upgradeTalent;this.callbacks.onUiClick(),this.callbacks.onUpgradeTalent(e)})}),this.root.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRefundTalents()}),this.root.querySelector('[data-action="manual"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenManual()}),this.root.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenSettings()}),this.root.querySelector('[data-action="dev-studio"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onEnterDevStudio()}),this.root.querySelector(".menu-brand")?.addEventListener("click",()=>{const t=Date.now();t-this.lastBrandTapMs>1800&&(this.brandTapCount=0),this.lastBrandTapMs=t,this.brandTapCount+=1,this.brandTapCount>=5&&(this.brandTapCount=0,this.callbacks.onToggleDevMode())}),this.root.querySelector('[data-action="start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onStartRun(this.selectedMode,this.selectedDifficulty,this.selectedNinja)}),this.root.querySelectorAll("[data-custom-diff]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.customDiff,i=Number(t.value),n=this.root.querySelector(`[data-custom-val="${e}"]`);n&&(n.textContent=`${i.toFixed(2).replace(/\.?0+$/,"")}x`);const s={...this.saveData.customDifficulty??ni,[e]:i};this.saveData={...this.saveData,customDifficulty:s};const o=Ii("custom",s),r=this.root.querySelector("[data-custom-studs]");r&&(r.textContent=`Studs 收益 ×${o.studsMult}`);const l=this.root.querySelector('[data-diff="custom"] span:last-child');l&&(l.textContent=`敌血×${o.enemyHpMult} · Studs×${o.studsMult}`)}),t.addEventListener("change",()=>{const e=t.dataset.customDiff;this.callbacks.onUpdateCustomDifficulty({[e]:Number(t.value)})})}),this.root.querySelector("[data-custom-reset]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCustomDifficulty()}),this.root.querySelector('[data-action="toggle-flow"]')?.addEventListener("click",()=>{this.callbacks.onUiClick();const t=!this.saveData.settings.flowDirectorEnabled;this.callbacks.onToggleFlowDirector(t)})}renderCustomDifficultyHtml(){const t=this.saveData.customDifficulty??ni,e=Ii("custom",t),i=[{key:"enemyHpMult",label:"怪物血量",min:.5,max:3,step:.1,val:t.enemyHpMult},{key:"enemyDamageMult",label:"怪物伤害",min:.5,max:3,step:.1,val:t.enemyDamageMult},{key:"enemySpeedMult",label:"怪物移速",min:.7,max:1.8,step:.05,val:t.enemySpeedMult},{key:"spawnRateMult",label:"刷怪速率",min:.5,max:2.5,step:.1,val:t.spawnRateMult}];return`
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
    `}}function ul(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class tg{constructor(t,e,i){_(this,"modalBackdrop");_(this,"settingsBackdrop");_(this,"callbacks");_(this,"settings");_(this,"lastRenderSig","");_(this,"currentPhase","menu");this.settings={...e},this.callbacks=i,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop hidden",t.appendChild(this.modalBackdrop),this.settingsBackdrop=document.createElement("div"),this.settingsBackdrop.className="modal-backdrop hidden",this.settingsBackdrop.style.zIndex="50",t.appendChild(this.settingsBackdrop)}setSettings(t){this.settings={...t}}openSettings(){this.renderSettingsModal(),this.settingsBackdrop.classList.remove("hidden")}closeSettings(){this.settingsBackdrop.classList.add("hidden")}isSettingsOpen(){return!this.settingsBackdrop.classList.contains("hidden")}sync(t){if(this.currentPhase=t.phase,!["levelup","support_pick","paused","victory","gameover"].includes(t.phase)){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig="";return}if(this.modalBackdrop.classList.remove("hidden"),t.phase==="levelup"){const i=this.buildLevelupSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderLevelUp(t));return}if(t.phase==="support_pick"){const i=this.buildSupportSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSupportPick(t));return}if(t.phase==="paused"){const i=this.buildPausedSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderPaused(t));return}if(t.phase==="victory"||t.phase==="gameover"){const i=`${t.phase}:${Math.floor(t.elapsedSec)}:${t.kills}`;i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSummary(t))}}hidePhaseModal(){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig=""}dispose(){this.modalBackdrop.remove(),this.settingsBackdrop.remove()}buildLevelupSignature(t){const i=(t.upgradeCards??[]).map(n=>`${n.kind}:${n.skillId??n.modId??n.title}:${n.nextLevel??0}`).join("|");return`levelup:${t.player.level}:${t.player.rerollsLeft}:${i}`}renderLevelUp(t){const e=t.upgradeCards??[],i=t.player.rerollsLeft;this.modalBackdrop.innerHTML=`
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
    `,this.modalBackdrop.querySelector("[data-reroll]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRerollUpgrades()}),this.modalBackdrop.querySelectorAll("[data-pick-upgrade]").forEach(n=>{n.addEventListener("click",()=>{const s=Number(n.dataset.pickUpgrade);this.callbacks.onUiClick(),this.callbacks.onPickUpgrade(s)})})}renderUpgradeCardHtml(t,e){const i=(t.unlocksSynergies??[]).map(o=>`<div class="synergy-unlock-pill">⚡ 接入后点亮【${kn[o].name}】连携</div>`).join(""),n=t.isGoldenNext?'<div class="golden-next-pill">★ 黄金终阶觉醒！质变全屏/多段强化</div>':"",s=t.nextLevel!==void 0?`<span style="font-size:11px;color:#fde047;margin-left:6px;">Lv.${t.currentLevel??0} → Lv.${t.nextLevel}</span>`:"";return`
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
    `,this.modalBackdrop.querySelectorAll("[data-pick-support]").forEach(i=>{i.addEventListener("click",()=>{const n=Number(i.dataset.pickSupport);this.callbacks.onUiClick(),this.callbacks.onPickSupport(n)})})}buildPausedSignature(t){const e=t.synergies.map(n=>`${n.id}:${n.active?1:0}:${n.triggerCount}:${Math.round(n.totalDamage)}`).join(","),i=t.skills.map(n=>`${n.id}:${n.level}`).join(",");return`paused:${t.player.level}:${t.kills}:${i}:${e}`}renderPaused(t){const e=he[t.ninjaId],{player:i}=t,n=t.skills.map(d=>{const h=se[d.id];return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${d.isGolden?"#fde047":h.color};font-size:12px;">
            <span style="font-weight:800;">${d.isGolden?`★ ${h.lv5Name}`:h.name}</span>
            <span style="color:${d.isGolden?"#fde047":"#cbd5e1"};font-weight:800;">Lv.${d.level}/5</span>
          </div>
        `}).join(""),s=t.support?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${xi[t.support.id].color};font-size:12px;">
          <b>第 5 格援护：</b>${xi[t.support.id].name}
        </div>`:'<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>',o=Object.entries(i.mods).filter(([,d])=>d>0),r=o.length>0?o.map(([d,h])=>{const u=Go[d];return`<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${u.color};font-size:11px;font-weight:700;">${u.name} ×${h}</span>`}).join(""):'<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>',l=Ji.map(d=>{const h=t.synergies.find(v=>v.id===d.id),u=h?.active??!1,f=h?.triggerCount??0,g=Math.round(h?.totalDamage??0);return`
        <div class="synergy-stat-item ${u?"is-active":""}" style="--syn-color:${d.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
            <span style="color:${u?d.color:"#94a3b8"};">⚡ ${d.name}</span>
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
            ${e.name} · LV.${i.level} · 存活 ${ul(t.elapsedSec)}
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
    `;const c=(d,h)=>{this.modalBackdrop.querySelector(`[data-pause-action="${d}"]`)?.addEventListener("click",()=>{this.callbacks.onUiClick(),h()})};c("resume",()=>this.callbacks.onResume()),c("map",()=>this.callbacks.onOpenMap()),c("manual",()=>this.callbacks.onOpenManual()),c("settings",()=>this.openSettings()),c("restart",()=>this.callbacks.onRestart()),c("menu",()=>this.callbacks.onReturnToMenu())}renderSummary(t){const e=t.phase==="victory",i=t.summary,n=he[i?.ninjaId??t.ninjaId],s=i?.synergies??t.synergies,o=i?.skills??t.skills,r=i?.elapsedSec??t.elapsedSec,l=i?.kills??t.kills,c=i?.maxCombo??t.combo,d=i?.studsEarned??t.studsThisRun,h=s.filter(u=>u.active||u.triggerCount>0).map(u=>{const f=kn[u.id];return`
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
              <div style="font-size:20px;font-weight:900;color:#fde047;">${ul(r)}</div>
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
              <div style="font-size:20px;font-weight:900;color:#fde047;">+${d.toLocaleString()}</div>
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
              ${o.map(u=>{const f=se[u.id];return`<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${u.isGolden?"#fde047":f.color};font-size:12px;font-weight:800;">${f.name} Lv.${u.level}${u.isGolden?" ★黄金":""}</span>`}).join("")}
              ${i?.support?`<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${xi[i.support].name}</span>`:""}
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
    `,this.settingsBackdrop.querySelector("[data-set-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.closeSettings()});const n=()=>{this.callbacks.onUpdateSettings({...this.settings})};this.settingsBackdrop.querySelectorAll("[data-set]").forEach(s=>{s.addEventListener("input",()=>{const o=s.dataset.set,r=Number(s.value);this.settings[o]=r;const l=this.settingsBackdrop.querySelector(`[data-val="${o}"]`);l&&(o==="cameraDistance"?l.textContent=`${Math.round(r*100)}% (${Math.round(r*27)}m)`:l.textContent=`${Math.round(r*100)}%`),n()})}),this.settingsBackdrop.querySelectorAll("[data-quality]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.quality=s.dataset.quality,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-touch]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.showTouchControls=s.dataset.touch,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const o=s.dataset.toggle;this.settings[o]=!this.settings[o],n(),this.renderSettingsModal()})})}getCurrentPhase(){return this.currentPhase}}class eg{constructor(t,e){_(this,"backdrop");_(this,"canvas");_(this,"ctx");_(this,"legendEl");_(this,"callbacks");_(this,"visible",!1);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector(".tactical-canvas");if(!i)throw new Error("战术地图 Canvas 初始化失败");const n=i.getContext("2d");if(!n)throw new Error("战术地图 2D 上下文获取失败");const s=this.backdrop.querySelector("[data-map-legend]");if(!s)throw new Error("战术地图图例容器缺失");this.canvas=i,this.ctx=n,this.legendEl=s,this.backdrop.querySelector("[data-map-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClose()})}setVisible(t){this.visible=t,this.backdrop.classList.toggle("hidden",!t)}render(t){this.visible&&(this.drawCanvas(t),this.renderLegend(t))}dispose(){this.backdrop.remove()}worldToCanvas(t,e,i){const s=i-36;return{x:18+(t+Ln)/zi*s,y:18+(e+Ln)/zi*s}}drawCanvas(t){const e=this.ctx,i=this.canvas.width,n=this.canvas.height,s=18,o=i-s*2;e.clearRect(0,0,i,n),e.fillStyle="#0f172a",e.fillRect(0,0,i,n);const r=[...bi].sort((d,h)=>d.id==="dojo_plaza"?1:h.id==="dojo_plaza"?-1:0);for(const d of r){const h=this.worldToCanvas(d.minX,d.minZ,i),u=this.worldToCanvas(d.maxX,d.maxZ,i),f=u.x-h.x,g=u.y-h.y;e.fillStyle=d.groundColor,e.fillRect(h.x,h.y,f,g),e.strokeStyle=`${d.themeColor}88`,e.lineWidth=d.id==="dojo_plaza"?2.5:1.5,e.strokeRect(h.x,h.y,f,g),e.fillStyle=d.themeColor,e.font='bold 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(d.name,h.x+f/2,h.y+(d.id==="dojo_plaza"?20:18))}e.strokeStyle="rgba(255, 255, 255, 0.05)",e.lineWidth=1;for(let d=-60;d<=60;d+=20){const h=this.worldToCanvas(d,d,i);e.beginPath(),e.moveTo(h.x,s),e.lineTo(h.x,s+o),e.stroke(),e.beginPath(),e.moveTo(s,h.y),e.lineTo(s+o,h.y),e.stroke()}const l=this.worldToCanvas(0,0,i);e.fillStyle="rgba(220, 38, 38, 0.38)",e.strokeStyle="#fbbf24",e.lineWidth=2,e.fillRect(l.x-24,l.y-20,48,40),e.strokeRect(l.x-24,l.y-20,48,40),e.fillStyle="#fef08a",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("修道院",l.x,l.y+4);for(const d of t.facilities){const u=En.find(m=>m.id===d.id)?.color??"#fbbf24",f=d.type==="escort_cart"&&d.cartX!==void 0?d.cartX:d.x,g=d.type==="escort_cart"&&d.cartZ!==void 0?d.cartZ:d.z,v=this.worldToCanvas(f,g,i);e.beginPath(),e.arc(v.x,v.y,13,0,Math.PI*2),d.state==="completed"?(e.fillStyle="rgba(16, 185, 129, 0.25)",e.strokeStyle="#34d399"):d.state==="active"?(e.fillStyle=`${u}44`,e.strokeStyle="#fde047"):(e.fillStyle=`${u}28`,e.strokeStyle=u),e.lineWidth=2,e.fill(),e.stroke(),e.fillStyle=d.state==="completed"?"#6ee7b7":"#ffffff",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText(d.state==="completed"?"✓":d.state==="active"?"⚡":"E",v.x,v.y+4),e.fillStyle="#e2e8f0",e.font="10px sans-serif",e.fillText(d.name,v.x,v.y+24)}if(t.boss){const d=this.worldToCanvas(0,-14,i);e.save(),e.beginPath(),e.arc(d.x,d.y,12,0,Math.PI*2),e.fillStyle="rgba(239, 68, 68, 0.85)",e.fill(),e.strokeStyle="#fecaca",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffffff",e.font="bold 10px sans-serif",e.textAlign="center",e.fillText("BOSS",d.x,d.y-16),e.restore()}const c=this.worldToCanvas(t.player.x,t.player.z,i);e.save(),e.translate(c.x,c.y),e.rotate(-t.player.facing),e.beginPath(),e.moveTo(0,12),e.lineTo(8,-8),e.lineTo(0,-4),e.lineTo(-8,-8),e.closePath(),e.fillStyle="#fde047",e.fill(),e.strokeStyle="#0f172a",e.lineWidth=2,e.stroke(),e.restore(),e.fillStyle="rgba(226, 232, 240, 0.7)",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("北 · 樱花灯笼巷",i/2,13),e.fillText("南 · 面馆街 / 旧港湾",i/2,n-5)}renderLegend(t){const e=t.boss?`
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
          ${t.facilities.map(i=>{const n=En.find(o=>o.id===i.id),s=i.state==="completed"?'<span style="color:#34d399;font-weight:800;">已完成</span>':i.state==="active"?`<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(i.progress/Math.max(1,i.target)*100)}%</span>`:'<span style="color:#cbd5e1;">待探索 (按 E)</span>';return`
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
    `}}class ig{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"mainMenu");_(this,"hud");_(this,"modals");_(this,"tacticalMap");_(this,"manual");_(this,"cinematicOverlay");_(this,"devStudioView");_(this,"showDamageNumbers",!0);this.callbacks=i,this.showDamageNumbers=e.settings.showDamageNumbers,this.root=document.createElement("div"),this.root.className="ui-root",t.appendChild(this.root);const n=()=>{this.callbacks.onPlayUiSfx?.()};this.mainMenu=new Qm(this.root,e,{onStartRun:(s,o,r)=>this.callbacks.onStartRun(s,o,r),onToggleFlowDirector:s=>this.callbacks.onToggleFlowDirector(s),onUpdateCustomDifficulty:s=>this.callbacks.onUpdateCustomDifficulty(s),onResetCustomDifficulty:()=>this.callbacks.onResetCustomDifficulty(),onUpgradeTalent:s=>this.callbacks.onUpgradeTalent(s),onRefundTalents:()=>this.callbacks.onRefundTalents(),onOpenManual:()=>this.openManual(0),onOpenSettings:()=>this.openSettings(),onEnterDevStudio:()=>this.callbacks.onEnterDevStudio(),onToggleDevMode:()=>this.callbacks.onToggleDevMode(),onUiClick:n}),this.hud=new Km(this.root,{onToggleMap:()=>this.callbacks.onToggleMap(),onTogglePause:()=>this.callbacks.onTogglePause(),onZoomStep:s=>this.callbacks.onZoomStep(s),onZoomReset:()=>this.callbacks.onZoomReset(),onUiClick:n}),this.modals=new tg(this.root,e.settings,{onResume:()=>this.callbacks.onResume(),onRestart:()=>this.callbacks.onRestart(),onReturnToMenu:()=>this.callbacks.onReturnToMenu(),onPickUpgrade:s=>this.callbacks.onPickUpgrade(s),onRerollUpgrades:()=>this.callbacks.onRerollUpgrades(),onPickSupport:s=>this.callbacks.onPickSupport(s),onOpenMap:()=>this.callbacks.onToggleMap(),onOpenManual:()=>this.openManual(0),onUpdateSettings:s=>{this.showDamageNumbers=s.showDamageNumbers,this.callbacks.onUpdateSettings(s)},onUiClick:n}),this.tacticalMap=new eg(this.root,{onClose:()=>this.callbacks.onToggleMap(),onUiClick:n}),this.manual=new Jm(this.root,{onUiClick:n}),this.cinematicOverlay=new jm(this.root),this.devStudioView=new Ym(this.root,{onExitStudio:()=>this.callbacks.onExitDevStudio(),onSelectSlot:s=>this.callbacks.onStudioSelectSlot(s),onSelectZone:s=>this.callbacks.onStudioSelectZone(s),onSelectPose:s=>this.callbacks.onStudioSelectPose(s),onToggleFrozen:()=>this.callbacks.onStudioToggleFrozen(),onApplyKeyframe:s=>this.callbacks.onStudioApplyKeyframe(s),onResetCamera:()=>this.callbacks.onStudioResetCamera(),onCaptureCurrent:()=>this.callbacks.onStudioCaptureCurrent(),onCapturePair:()=>this.callbacks.onStudioCapturePair(),onPreview3D:()=>this.callbacks.onStudioPreview3D(),onPreviewBest:()=>this.callbacks.onStudioPreviewBest(),onBindLocalVideo:(s,o)=>this.callbacks.onStudioBindLocalVideo(s,o),onClearLocalVideo:s=>this.callbacks.onStudioClearLocalVideo(s),onDevSpawnBoss:s=>this.callbacks.onDevSpawnBoss(s),onDevTriggerVictory:()=>this.callbacks.onDevTriggerVictory(),onDevToggleGodMode:()=>this.callbacks.onDevToggleGodMode(),onDevLevelUp:()=>this.callbacks.onDevLevelUp(),onDevCaptureBattle1080p:()=>this.callbacks.onDevCaptureBattle1080p(),onUiClick:n}),this.showScreen("menu")}getCinematicOverlay(){return this.cinematicOverlay}setDevModeEnabled(t){this.mainMenu.setDevModeEnabled(t),this.devStudioView.setDevModeEnabled(t)}setDevGodMode(t){this.devStudioView.setGodMode(t)}updateDevStudioState(t){this.devStudioView.updateStudioState(t)}showScreen(t){const e=t==="menu",i=e||t==="cinematic"||t==="dev_studio";this.mainMenu.setVisible(e),this.hud.setVisible(!i),this.tacticalMap.setVisible(t==="map"),this.devStudioView.setPhase(t),(e||t==="playing"||t==="map"||t==="cinematic"||t==="dev_studio")&&this.modals.hidePhaseModal(),i&&this.hud.clearDamageNumbers()}setSaveData(t){this.showDamageNumbers=t.settings.showDamageNumbers,this.mainMenu.setSaveData(t),this.modals.setSettings(t.settings)}updateHud(t){this.showScreen(t.phase),t.phase!=="menu"&&(this.hud.update(t),this.modals.sync(t),t.phase==="map"&&this.tacticalMap.render(t))}spawnDamageNumber(t,e,i,n){this.showDamageNumbers&&this.hud.spawnDamageNumber(t,e,i,n)}triggerHitFeedback(t){this.hud.triggerHitFeedback(t)}updateWorldPlayerHp(t,e,i,n){this.hud.updateWorldPlayerHp(t,e,i,n)}renderDamageNumbers(t,e,i,n){if(!this.showDamageNumbers){this.hud.clearDamageNumbers();return}this.hud.updateDamageNumbers(t,e,i,n)}clearDamageNumbers(){this.hud.clearDamageNumbers()}openManual(t=0){this.manual.open(t)}openSettings(){this.modals.openSettings()}hasOverlayOpen(){return this.manual.isOpen()||this.modals.isSettingsOpen()}closeTopOverlay(){return this.manual.isOpen()?(this.manual.close(),!0):this.modals.isSettingsOpen()?(this.modals.closeSettings(),!0):!1}dispose(){this.cinematicOverlay.dispose(),this.devStudioView.dispose(),this.mainMenu.dispose(),this.hud.dispose(),this.modals.dispose(),this.tacticalMap.dispose(),this.manual.dispose(),this.root.remove()}}const ng=27,sg=220,ag={skeleton:"#e2e8f0",serpentine:"#38bdf8",stone_charger:"#dc2626",bone_archer:"#cbd5e1",shadow_elite:"#7c3aed",treasure_goblin:"#facc15",boss_samukai:"#f87171",boss_pythor:"#a855f7",boss_garmadon:"#3f3f46"};class og{constructor(t){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"world");_(this,"facilityManager");_(this,"fxSystem");_(this,"combatSystem",new Im);_(this,"supportSystem",new Um);_(this,"enemyManager",new Fm);_(this,"flowDirector",new Bm);_(this,"waveSpawner",new Om);_(this,"soundEngine",new Mm);_(this,"inputManager");_(this,"storageManager",new Wm);_(this,"uiManager");_(this,"cinematicDirector",new bm);_(this,"devStudio");_(this,"devModeEnabled",!1);_(this,"devCheatUsedThisRun",!1);_(this,"devGodMode",!1);_(this,"cinematicReturnPhase","playing");_(this,"cinematicFocusBossId",null);_(this,"cinematicAfterBanner",null);_(this,"studioPrevZoneId","dojo_plaza");_(this,"saveData");_(this,"phase","menu");_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"ninjaId","kai");_(this,"player");_(this,"playerRig",null);_(this,"enemyRigs",new Map);_(this,"supportMesh",null);_(this,"supportMeshId",null);_(this,"projRoot",new Pt);_(this,"projGeoStar",new Oi(.28,0));_(this,"projGeoOrb",new Oo(.22,8,8));_(this,"projMatCache",new Map);_(this,"activeProjMeshes",new Map);_(this,"freeProjStarPool",[]);_(this,"freeProjOrbPool",[]);_(this,"pickups",[]);_(this,"nextPickupId",1);_(this,"elapsedSec",0);_(this,"kills",0);_(this,"combo",0);_(this,"comboTimer",0);_(this,"maxCombo",0);_(this,"studsThisRun",0);_(this,"recentKillsInZone",0);_(this,"recentKillsDecayTimer",0);_(this,"goblinsKilled",0);_(this,"currentPacing",null);_(this,"forgeGuardIds",new Set);_(this,"bannerText","");_(this,"bannerColor","#facc15");_(this,"bannerTimer",0);_(this,"currentUpgradeCards",[]);_(this,"currentSupportCards",[]);_(this,"currentSummary");_(this,"pendingLevelUps",0);_(this,"shakeTimer",0);_(this,"shakeIntensity",0);_(this,"menuOrbitAngle",0);_(this,"camTargetX",0);_(this,"camTargetZ",0);_(this,"currentCamZoom",Na);_(this,"playerHitFlashTimer",0);_(this,"nextDamageFloatId",9e5);_(this,"rafId",null);_(this,"lastTimeMs",0);_(this,"disposed",!1);_(this,"combatCallbacks");_(this,"handleGlobalKeyDown",t=>{if(!this.disposed){if(t.key==="F9"){t.preventDefault(),this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click"),this.phase==="playing"&&this.showBanner(this.devModeEnabled?"🛠️ 开发者模式已解锁（调试局不入真实存档）":"开发者模式已关闭","#38bdf8");return}this.phase==="cinematic"&&(t.key===" "||t.key==="Escape"||t.key==="Enter")&&(t.preventDefault(),t.stopPropagation(),this.cinematicDirector.skip())}});_(this,"loop",t=>{if(this.disposed)return;const e=(t-this.lastTimeMs)/1e3;this.lastTimeMs=t;const i=Math.min(Math.max(e,0),.05);this.tick(i),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)});_(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e)});this.container=t,this.saveData=this.storageManager.load(),this.renderer=new rm({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(Math.max(1,t.clientWidth),Math.max(1,t.clientHeight)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pl,this.renderer.toneMapping=gl,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",t.appendChild(this.renderer.domElement),this.scene=new lm;const e=Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);this.camera=new He(44,e,.5,280),this.projRoot.name="ProjectilePoolRoot",this.scene.add(this.projRoot),this.world=new Xm(this.scene),this.facilityManager=new $m(this.scene),this.fxSystem=new Hm(this.scene),this.player=this.combatSystem.reset("kai",1,0,0,1,0),this.inputManager=new Gm(t),this.currentCamZoom=this.saveData.settings.cameraDistance,this.applySettings(this.saveData.settings),this.uiManager=new ig(t,this.saveData,{onStartRun:(n,s,o)=>this.startRun(n,s,o),onResume:()=>this.resumeGame(),onRestart:()=>this.startRun(this.mode,this.difficulty,this.ninjaId),onReturnToMenu:()=>this.returnToMenu(),onPickUpgrade:n=>this.pickUpgradeCard(n),onRerollUpgrades:()=>this.rerollUpgradeCards(),onPickSupport:n=>this.pickSupportCard(n),onToggleMap:()=>this.toggleMap(),onTogglePause:()=>this.togglePause(),onUpdateSettings:n=>this.updateAndSaveSettings(n),onToggleFlowDirector:n=>{this.updateAndSaveSettings({...this.saveData.settings,flowDirectorEnabled:n})},onUpdateCustomDifficulty:n=>this.handleUpdateCustomDifficulty(n),onResetCustomDifficulty:()=>this.handleResetCustomDifficulty(),onZoomStep:n=>this.adjustCameraZoom(n),onZoomReset:()=>this.resetCameraZoom(),onUpgradeTalent:n=>this.handleUpgradeTalent(n),onRefundTalents:()=>this.handleRefundTalents(),onEnterDevStudio:()=>this.enterDevStudio(),onToggleDevMode:()=>{this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click")},onExitDevStudio:()=>this.exitDevStudio(),onStudioSelectSlot:n=>this.devStudio.selectSlot(n),onStudioSelectZone:n=>this.devStudio.selectZone(n),onStudioSelectPose:n=>this.devStudio.setPose(n),onStudioToggleFrozen:()=>this.devStudio.toggleFrozen(),onStudioApplyKeyframe:n=>this.devStudio.applyKeyframe(n),onStudioResetCamera:()=>this.devStudio.resetCamera(),onStudioCaptureCurrent:()=>this.devStudio.captureCurrentFrame(),onStudioCapturePair:()=>this.devStudio.captureStartAndEndPair(),onStudioPreview3D:()=>this.previewStudioCinematic(!0),onStudioPreviewBest:()=>this.previewStudioCinematic(!1),onStudioBindLocalVideo:(n,s)=>this.bindStudioLocalVideo(n,s),onStudioClearLocalVideo:n=>{this.cinematicDirector.clearLocalVideoOverride(n),this.devStudio.refreshVideoStatus()},onDevSpawnBoss:n=>this.devSpawnBoss(n),onDevTriggerVictory:()=>this.devTriggerVictory(),onDevToggleGodMode:()=>this.devToggleGodMode(),onDevLevelUp:()=>this.devLevelUp(),onDevCaptureBattle1080p:()=>this.devCaptureBattleScreenshot(),onPlayUiSfx:()=>this.soundEngine.playSfx("ui_click")}),this.devStudio=new Rm(this.scene,this.camera,this.renderer,this.container,this.fxSystem,this.cinematicDirector,n=>this.uiManager.updateDevStudioState(n));const i=typeof window<"u"&&(new URLSearchParams(window.location.search).get("dev")==="1"||new URLSearchParams(window.location.search).get("dev")==="true"||window.location.hash==="#dev"||window.location.hash==="#dev=1");this.setDevModeEnabled(i),window.addEventListener("keydown",this.handleGlobalKeyDown,!0),this.combatCallbacks={onDamageNumber:n=>this.handleDamageNumber(n),onHitEnemy:()=>{},onKillEnemy:n=>this.handleKillEnemy(n),onSynergyTriggered:(n,s,o,r)=>this.handleSynergyTriggered(n),onSpawnFx:(n,s)=>this.dispatchSpawnFx(n,s),onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onBanner:(n,s)=>this.showBanner(n,s??"#facc15")},window.addEventListener("resize",this.handleResize),this.handleResize(),this.uiManager.showScreen("menu"),this.lastTimeMs=performance.now(),this.loop(this.lastTimeMs)}startRun(t,e,i){this.clearRunEntities(),this.mode=t,this.difficulty=e,this.ninjaId=i;const n=this.saveData.talents,s=(n.hp??0)*ei.hp.bonusPerLevel,o=1+(n.attack??0)*ei.attack.bonusPerLevel/100,r=(n.magnet??0)*ei.magnet.bonusPerLevel,l=1+(n.speed??0)*ei.speed.bonusPerLevel/100,c=n.revive??0;this.player=this.combatSystem.reset(i,o,s,r,l,c),this.supportSystem.reset(),this.enemyManager.reset(i),this.flowDirector.reset(this.saveData.settings.flowDirectorEnabled),this.waveSpawner.reset(t,e,this.saveData.customDifficulty),this.facilityManager.reset(),this.playerRig=tc(i),this.playerRig.group.position.set(this.player.x,0,this.player.z),this.scene.add(this.playerRig.group),this.camTargetX=this.player.x,this.camTargetZ=this.player.z,this.elapsedSec=0,this.kills=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.studsThisRun=0,this.recentKillsInZone=0,this.recentKillsDecayTimer=0,this.goblinsKilled=0,this.currentPacing=null,this.pendingLevelUps=0,this.currentUpgradeCards=[],this.currentSupportCards=[],this.currentSummary=void 0,this.shakeTimer=0,this.shakeIntensity=0,this.playerHitFlashTimer=0,this.devCheatUsedThisRun=!1,this.devGodMode=!1,this.uiManager.setDevGodMode(!1);const d=t==="boss_10m"?"10分钟 Boss 决战":"无尽波次挑战",h=he[i],u={text:`${h.name} 出击！目标：${d}`,color:h.accentColor};if(this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(0),this.world.update(0,this.player.x,this.player.z);const f=`intro_${i}`,g=Ee[f];this.cinematicAfterBanner=u,this.playCinematic({kind:"intro",slotId:f,ninjaId:i,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:g.title,subtitle:g.subtitle,accentColor:g.accentColor,badge:g.badge},"playing");return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.showBanner(u.text,u.color),this.syncHudSnapshot()}returnToMenu(){this.cinematicDirector.skip(),this.devStudio.exit(),this.clearRunEntities(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}resumeGame(){(this.phase==="paused"||this.phase==="map")&&(this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}togglePause(){if(!this.uiManager.closeTopOverlay()&&!(this.phase==="menu"||this.phase==="victory"||this.phase==="gameover")){if(this.phase==="map"){this.resumeGame();return}this.phase==="playing"?(this.phase="paused",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="paused"&&this.resumeGame()}}toggleMap(){this.phase==="playing"?(this.phase="map",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="map"&&this.resumeGame()}finishRun(t){if(!(this.phase==="victory"||this.phase==="gameover")){if(t&&this.saveData.settings.cinematicsEnabled){const e=`victory_${this.ninjaId}`,i=Ee[e];this.playCinematic({kind:"victory",slotId:e,ninjaId:this.ninjaId,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"victory_summary");return}this.finalizeFinishRun(t)}}finalizeFinishRun(t){if(this.phase==="victory"||this.phase==="gameover")return;const e=Ii(this.difficulty,this.saveData.customDifficulty).studsMult,i=t?Math.round(150*e):0,n=this.studsThisRun+i;this.studsThisRun=n;const s={mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,victory:t,elapsedSec:this.elapsedSec,level:this.player.level,kills:this.kills,maxCombo:this.maxCombo,studsEarned:this.devCheatUsedThisRun?0:n,peakDps:this.flowDirector.getPeakDps(),secondWindCount:this.player.secondWindCount,goblinsKilled:this.goblinsKilled,defeatedBy:t?void 0:this.enemyManager.getLastDamageSource(),flowDirectorEnabled:this.saveData.settings.flowDirectorEnabled,devModeRun:this.devCheatUsedThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState()?.id??null,mods:{...this.player.mods}};this.currentSummary=s,this.devCheatUsedThisRun||(this.saveData=this.storageManager.recordRun(this.saveData,s),this.uiManager.setSaveData(this.saveData)),this.phase=t?"victory":"gameover",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx(t?"victory":"gameover"),this.syncHudSnapshot()}openLevelUpModal(){this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.phase="levelup",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx("levelup"),this.syncHudSnapshot()}pickUpgradeCard(t){if(this.phase!=="levelup")return;const e=this.currentUpgradeCards[t];if(e){if(this.combatSystem.applyUpgradeCard(this.player,e,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.soundEngine.playSfx("upgrade_pick"),this.currentUpgradeCards=[],this.pendingLevelUps>0){this.pendingLevelUps-=1,this.openLevelUpModal();return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot()}}rerollUpgradeCards(){this.phase!=="levelup"||this.player.rerollsLeft<=0||(this.player.rerollsLeft-=1,this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.soundEngine.playSfx("ui_click"),this.syncHudSnapshot())}openSupportPickModal(){this.currentSupportCards=this.supportSystem.rollSupportCards(),this.phase="support_pick",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()}pickSupportCard(t){if(this.phase!=="support_pick")return;const e=this.currentSupportCards[t];e&&(this.supportSystem.applySupportCard(e,this.player,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.currentSupportCards=[],this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}applySettings(t){this.soundEngine.applySettings(t),this.cinematicDirector.setSfxVolume(t.sfxVolume),this.world.setQuality(t.quality),this.inputManager.setTouchMode(t.showTouchControls),this.flowDirector.setEnabled(t.flowDirectorEnabled)}updateAndSaveSettings(t){this.saveData=this.storageManager.updateSettings(this.saveData,t),this.applySettings(this.saveData.settings),this.uiManager.setSaveData(this.saveData),this.phase!=="menu"&&this.syncHudSnapshot()}handleUpdateCustomDifficulty(t){this.saveData=this.storageManager.updateCustomDifficulty(this.saveData,t),this.uiManager.setSaveData(this.saveData)}handleResetCustomDifficulty(){this.saveData=this.storageManager.resetCustomDifficulty(this.saveData),this.uiManager.setSaveData(this.saveData)}adjustCameraZoom(t){const e=Math.max(Co,Math.min(Ao,this.saveData.settings.cameraDistance+t));Math.abs(e-this.saveData.settings.cameraDistance)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Number(e.toFixed(2))})}resetCameraZoom(){Math.abs(this.saveData.settings.cameraDistance-Na)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Na})}handleUpgradeTalent(t){this.saveData=this.storageManager.upgradeTalent(this.saveData,t),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("upgrade_pick")}handleRefundTalents(){this.saveData=this.storageManager.refundAllTalents(this.saveData),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("ui_click")}setDevModeEnabled(t){this.devModeEnabled=t,this.uiManager.setDevModeEnabled(t),!t&&this.phase==="dev_studio"&&this.exitDevStudio()}enterDevStudio(){this.devModeEnabled&&(this.clearRunEntities(),this.phase="dev_studio",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.devStudio.enter("intro_kai"),this.uiManager.showScreen("dev_studio"))}exitDevStudio(){this.cinematicDirector.skip(),this.devStudio.exit(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}previewStudioCinematic(t){if(this.phase!=="dev_studio")return;const e=this.devStudio.buildPreviewRequest();this.playCinematic(e,"dev_studio",t)}bindStudioLocalVideo(t,e){const i=URL.createObjectURL(e);this.cinematicDirector.setLocalVideoOverride(t,i,e.name),this.devStudio.refreshVideoStatus()}triggerBossIntroCinematic(t){const e=t.kind,i=Ee[e];i&&(this.cinematicFocusBossId=t.id,this.playCinematic({kind:"boss_intro",slotId:e,bossKind:e,focusX:t.x,focusZ:t.z,focusFacing:Math.atan2(this.player.x-t.x,this.player.z-t.z),title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"playing"))}playCinematic(t,e,i=!1){this.cinematicReturnPhase=e,this.phase="cinematic",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.showScreen("cinematic"),this.cinematicDirector.start(t,this.uiManager.getCinematicOverlay(),{onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onComplete:()=>{if(this.cinematicFocusBossId=null,this.cinematicReturnPhase==="dev_studio"){this.phase="dev_studio",this.uiManager.showScreen("dev_studio");return}if(this.cinematicReturnPhase==="victory_summary"){this.finalizeFinishRun(!0);return}this.player.invulnTimer=Math.max(this.player.invulnTimer,1),this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.cinematicAfterBanner&&(this.showBanner(this.cinematicAfterBanner.text,this.cinematicAfterBanner.color),this.cinematicAfterBanner=null),this.syncHudSnapshot()}},i)}devSpawnBoss(t){if(!this.devModeEnabled||this.phase!=="playing")return;this.devCheatUsedThisRun=!0;const e=this.player.facing,i=this.player.x+Math.sin(e)*14,n=this.player.z+Math.cos(e)*14,s=this.world.resolveMovement(i,n,1.8),o=Ii(this.difficulty,this.saveData.customDifficulty),r=this.enemyManager.spawnBoss(t,s.x,s.z,o.enemyHpMult,o.enemyDamageMult,this.combatCallbacks);this.syncPlayerRig(0),this.syncEnemyRigs(0),this.saveData.settings.cinematicsEnabled?this.triggerBossIntroCinematic(r):this.showBanner(`🛠️ 调试召唤：${ge[t].name}`,"#c084fc")}devTriggerVictory(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.finishRun(!0))}devToggleGodMode(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.devGodMode=!this.devGodMode,this.uiManager.setDevGodMode(this.devGodMode),this.showBanner(this.devGodMode?"🛠️ 调试无敌已开启（本局不计入真实存档）":"🛠️ 调试无敌已关闭","#38bdf8"))}devLevelUp(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.player.level+=1,this.player.xp=0,this.player.xpToNext=Math.round(this.player.xpToNext*1.15),this.soundEngine.playSfx("levelup"),this.openLevelUpModal())}devCaptureBattleScreenshot(){if(!this.devModeEnabled)return;const t=Hs(this.renderer,this.scene,this.camera,this.container,`battle_${this.ninjaId}_${Math.floor(this.elapsedSec)}s.png`);this.phase==="playing"&&this.showBanner(t?"📸 已导出 1920×1080 纯净战局截图":"❌ 战局截图失败","#34d399")}tick(t){const e=this.inputManager.consumeInput();if(this.phase!=="dev_studio"&&this.phase!=="cinematic"&&(e.resetZoomPressed?this.resetCameraZoom():Math.abs(e.zoomDelta)>.001&&this.adjustCameraZoom(e.zoomDelta)),this.phase==="menu"){this.menuOrbitAngle+=t*.14;const d=34;this.camera.position.set(Math.sin(this.menuOrbitAngle)*d,24,Math.cos(this.menuOrbitAngle)*d),this.camera.lookAt(0,1.5,0),this.world.update(t,0,0);return}if(this.phase==="dev_studio"){this.devStudio.update(t);const d=this.devStudio.getActorFocus(),h=this.devStudio.getState().zoneId;h!==this.studioPrevZoneId&&(this.studioPrevZoneId=h),this.world.update(t,d.x,d.z),this.fxSystem.update(t);return}if(this.phase==="cinematic"){const d=this.cinematicDirector.getCurrentRequest(),h=d?.focusX??this.player.x,u=d?.focusZ??this.player.z,f=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getNinjaRig():this.playerRig,g=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getBossRig():this.cinematicFocusBossId!==null?this.enemyRigs.get(this.cinematicFocusBossId)??null:null;this.cinematicDirector.update(t,this.camera,f,g,this.fxSystem),this.world.update(t,h,u),this.fxSystem.update(t);return}if(e.togglePausePressed){this.togglePause();return}if(e.toggleMapPressed&&(this.phase==="playing"||this.phase==="map")){this.toggleMap();return}if(this.phase==="levelup"){e.rerollPressed?this.rerollUpgradeCards():e.pickCardIndex!==null&&this.pickUpgradeCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase==="support_pick"){e.pickCardIndex!==null&&this.pickSupportCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase!=="playing"){this.updateCamera(t);return}if(this.elapsedSec+=t,e.dashPressed&&this.combatSystem.triggerDash(this.player,e.moveX,e.moveZ,this.ninjaId,this.combatCallbacks),e.spinjitzuPressed&&this.combatSystem.triggerSpinjitzu(this.player,this.ninjaId,this.combatCallbacks),e.interactPressed){const d=this.facilityManager.tryInteract(this.player.x,this.player.z);d&&(this.soundEngine.playSfx("facility_start"),this.showBanner(`启动设施事件：${d.name}`,"#38bdf8"))}this.updatePlayerMovement(t,e.moveX,e.moveZ);const i=(d,h,u,f,g)=>{const v=this.enemyManager.damageEnemy(d,h,u,this.player,this.combatCallbacks,f,g);v.finalDamage>0&&this.flowDirector.recordDamage(v.finalDamage)};this.combatSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,i),this.supportSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,(d,h,u)=>i(d,h,u,!1,!1));const n=this.flowDirector.update(t,this.player.hp/Math.max(1,this.player.maxHp)),s=this.waveSpawner.update(t,this.elapsedSec,this.player.x,this.player.z,this.world,this.enemyManager,this.combatCallbacks,n);if(this.currentPacing=s.pacing,s.spawnBreatherHeal){const d=Math.random()*Math.PI*2,h=this.world.clampToArena(this.player.x+Math.cos(d)*4.5,this.player.z+Math.sin(d)*4.5,2);this.spawnPickup("heal",18,h.x,h.z)}if(this.devGodMode&&(this.player.invulnTimer=Math.max(this.player.invulnTimer,.25)),this.enemyManager.update(t,this.player,this.world,this.combatCallbacks,d=>this.handlePlayerDamaged(d),()=>{}),this.player.hp<=0&&this.player.revivesLeft<=0){this.finishRun(!1);return}if(s.victoryTriggered){this.finishRun(!0);return}if(s.spawnedBoss&&this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(t),this.syncEnemyRigs(0),this.triggerBossIntroCinematic(s.spawnedBoss);return}this.recentKillsDecayTimer>0&&(this.recentKillsDecayTimer-=t,this.recentKillsDecayTimer<=0&&(this.recentKillsInZone=0)),this.facilityManager.update(t,this.player.x,this.player.z,this.recentKillsInZone,d=>this.handleFacilitySpawnGuard(d),d=>this.handleFacilityCompleted(d)),this.updatePickups(t),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.syncSupportMesh(t),this.syncProjectiles(t),this.world.update(t,this.player.x,this.player.z),this.fxSystem.update(t),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-t),this.bannerTimer<=0&&(this.bannerText="")),this.updateCamera(t);const o=Math.max(1,this.container.clientWidth),r=Math.max(1,this.container.clientHeight);this.uiManager.renderDamageNumbers(t,this.camera,o,r),this.uiManager.updateWorldPlayerHp(this.player,this.camera,o,r);const l=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3;if(this.soundEngine.setLowHpWarning(l&&this.phase==="playing"),this.pendingLevelUps>0&&this.phase==="playing"){this.pendingLevelUps-=1,this.openLevelUpModal();return}const c=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z);this.inputManager.setTouchButtonHints(this.player.spinjitzuCharge>=100&&this.player.spinjitzuActiveTimer<=0,c!==null),this.syncHudSnapshot()}updatePlayerMovement(t,e,i){if(!this.player.isDashing){const r=Math.hypot(e,i),l=this.player.frenzyTimer>0?1.25:1,c=he[this.ninjaId].baseSpeed*this.player.speedMultiplier*l;if(r>.01){const d=e/Math.max(1,r),h=i/Math.max(1,r);this.player.vx=d*c,this.player.vz=h*c,this.player.facing=Math.atan2(d,h)}else this.player.vx=0,this.player.vz=0}const n=this.player.x+this.player.vx*t,s=this.player.z+this.player.vz*t,o=this.world.resolveMovement(n,s,.55);this.player.x=o.x,this.player.z=o.z}updateCamera(t){const e=Math.min(1,t*8.5);this.camTargetX+=(this.player.x-this.camTargetX)*e,this.camTargetZ+=(this.player.z-this.camTargetZ)*e;const i=Math.min(1,t*10);this.currentCamZoom+=(this.saveData.settings.cameraDistance-this.currentCamZoom)*i;const n=ng*this.currentCamZoom;let s=0,o=0,r=0;if(this.shakeTimer>0&&this.saveData.settings.screenShake){this.shakeTimer=Math.max(0,this.shakeTimer-t);const l=this.shakeIntensity*(this.shakeTimer/.28);s=(Math.random()-.5)*l,o=(Math.random()-.5)*l*.5,r=(Math.random()-.5)*l}this.camera.position.set(this.camTargetX+s,n*.84+o,this.camTargetZ+n*.58+r),this.camera.lookAt(this.camTargetX,.65,this.camTargetZ)}syncPlayerRig(t){if(!this.playerRig)return;this.playerHitFlashTimer>0&&(this.playerHitFlashTimer=Math.max(0,this.playerHitFlashTimer-t));const e=he[this.ninjaId],i=Math.hypot(this.player.vx,this.player.vz);this.playerRig.group.position.set(this.player.x,0,this.player.z),this.playerRig.setFlash(this.playerHitFlashTimer>0||this.player.invulnTimer>0&&Math.floor(this.player.invulnTimer*18)%2===0),this.playerRig.update(t,i,this.player.facing,this.player.isDashing,this.player.spinjitzuActiveTimer>0,e.accentColor)}syncEnemyRigs(t){const e=new Set;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;e.add(i.id);let n=this.enemyRigs.get(i.id);n||(n=ec(i.kind),i.isElite&&!i.isBoss&&n.group.scale.setScalar(1.24),this.scene.add(n.group),this.enemyRigs.set(i.id,n)),n.group.position.set(i.x,0,i.z);const s=Math.hypot(i.vx,i.vz),o=s>.15?Math.atan2(i.vx,i.vz):Math.atan2(this.player.x-i.x,this.player.z-i.z);n.update(t,s,o,i.flashTimer,i.chillTimer,i.burnTimer)}for(const[i,n]of this.enemyRigs.entries())e.has(i)||(this.scene.remove(n.group),this.enemyRigs.delete(i))}syncSupportMesh(t){const e=this.supportSystem.getState();if(!e){this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);return}(!this.supportMesh||this.supportMeshId!==e.id)&&(this.supportMesh&&this.scene.remove(this.supportMesh),this.supportMesh=Am(e.id),this.supportMeshId=e.id,this.scene.add(this.supportMesh)),this.supportMesh.visible=e.activeTimer>0,this.supportMesh.visible&&(this.supportMesh.position.set(e.x,Math.sin(this.elapsedSec*4)*.14,e.z),e.id==="spinjitzu_turret"||e.id==="wu_lantern"?this.supportMesh.rotation.y+=t*3.2:this.supportMesh.rotation.y=Math.atan2(this.player.x-e.x,this.player.z-e.z))}syncProjectiles(t){const e=new Set,i=(s,o,r,l,c,d,h)=>{e.add(s);let u=this.activeProjMeshes.get(s);u||(u=(o?this.freeProjOrbPool:this.freeProjStarPool).pop()??new z(o?this.projGeoOrb:this.projGeoStar,this.getProjMat(d)),u.material=this.getProjMat(d),u.visible=!0,this.projRoot.add(u),this.activeProjMeshes.set(s,u)),u.position.set(r,l,c),u.scale.setScalar(h),u.rotation.y+=t*14,u.rotation.x+=t*8};for(const s of this.combatSystem.getProjectiles())i(`p:${s.id}`,s.kind==="energy_bolt",s.x,.95,s.z,s.color,s.isGolden?1.35:1);const n=this.enemyManager.getProjectiles();for(let s=0;s<n.length;s++){const o=n[s];i(`e:${s}`,!0,o.x,.95,o.z,o.color,1.15)}for(const[s,o]of this.activeProjMeshes.entries())e.has(s)||(o.visible=!1,o.geometry===this.projGeoOrb?this.freeProjOrbPool.push(o):this.freeProjStarPool.push(o),this.activeProjMeshes.delete(s))}getProjMat(t){let e=this.projMatCache.get(t);return e||(e=new ue({color:t}),this.projMatCache.set(t,e)),e}handlePlayerDamaged(t){if(this.flowDirector.recordPlayerHit(this.player.hp/Math.max(1,this.player.maxHp)),this.uiManager.triggerHitFeedback(t),t.secondWindTriggered){this.combatSystem.addCharge(this.player,45);for(let e=0;e<3;e++){const i=e/3*Math.PI*2+Math.random()*.4,n=this.world.clampToArena(this.player.x+Math.cos(i)*2.5,this.player.z+Math.sin(i)*2.5,1.5);this.spawnPickup("heal",18,n.x,n.z)}}t.hpLost>0?(this.playerHitFlashTimer=.24,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.hpLost,color:"#ef4444",isCrit:!0,label:"-"})):t.shieldLost>0&&this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.shieldLost,color:"#38bdf8",label:"盾 -"})}handleDamageNumber(t){const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight);this.uiManager.spawnDamageNumber(t,this.camera,e,i)}handleSynergyTriggered(t){this.soundEngine.playSfx("synergy"),this.triggerScreenShake(t==="quake_pull"?.25:.16)}handleKillEnemy(t){this.kills+=1,this.flowDirector.recordKill();const e=this.player.frenzyTimer>0?2:1;this.combo+=e,this.comboTimer=Zl,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.recentKillsInZone+=1,this.recentKillsDecayTimer=2.5;const i=t.isBoss?36:t.isElite?12:4;if(this.combatSystem.addCharge(this.player,i),this.fxSystem.spawnBrickBurst(t.x,t.z,ag[t.kind]??"#e2e8f0",t.kind==="treasure_goblin"?22:t.isBoss?26:t.isElite?15:8),t.kind==="treasure_goblin"){this.goblinsKilled+=1,this.pendingLevelUps+=1;for(let r=0;r<8;r++){const l=r/8*Math.PI*2;this.spawnPickup("stud",r%2===0?25:15,t.x+Math.cos(l)*1.6,t.z+Math.sin(l)*1.6,r%3===0?"purple":"gold")}const o=Math.random()<.5?"magnet":"frenzy";this.spawnPickup(o,1,t.x,t.z),this.showBanner("🎉 击破黄金盗宝骷髅！爆出宝箱金币雨与免费升级！","#fde047")}const n=t.isBoss?75:t.isElite?22:7;if(this.spawnPickup("xp",n,t.x,t.z),t.isElite&&!t.isBoss&&Math.random()<.28){const o=Math.random(),r=o<.42?"heal":o<.72?"magnet":"frenzy";this.spawnPickup(r,18,t.x+.6,t.z-.6)}const s=t.isBoss?1:t.isElite?.95:.34;if(Math.random()<s){const o=Ii(this.difficulty,this.saveData.customDifficulty).studsMult,r=t.isBoss?"purple":t.isElite?"blue":Math.random()<.35?"gold":"silver",l=r==="purple"?80:r==="blue"?25:r==="gold"?10:4;this.spawnPickup("stud",Math.round(l*o),t.x+(Math.random()-.5)*.7,t.z+(Math.random()-.5)*.7,r)}if(this.forgeGuardIds.has(t.id)&&(this.forgeGuardIds.delete(t.id),this.facilityManager.onGuardKilled("fac_forge")),t.isBoss&&t.kind!=="boss_garmadon"){const o=ge[t.kind];this.showBanner(`✔ 已击败 ${o.name}！爆出大量 Studs！`,"#facc15")}}spawnPickup(t,e,i,n,s){if(!(t==="magnet"||t==="heal"||t==="frenzy")&&this.pickups.length>=sg){const r=this.pickups.findIndex(c=>c.kind===t&&!c.magnetized);if(r>=0){this.pickups[r].value+=e;return}const l=this.pickups.findIndex(c=>c.kind==="xp"||c.kind==="stud");l>=0&&this.pickups.splice(l,1)}this.pickups.push({id:this.nextPickupId++,kind:t,value:e,x:i,z:n,tier:s,magnetized:!1})}updatePickups(t){const e=this.player.magnetRadius*this.player.magnetRadius,i=this.ninjaId==="lloyd"?1.15:1;for(let n=this.pickups.length-1;n>=0;n--){const s=this.pickups[n],o=this.player.x-s.x,r=this.player.z-s.z,l=o*o+r*r;if(l<=e&&(s.magnetized=!0),s.magnetized){const c=Math.sqrt(l)||.001,d=16.5;s.x+=o/c*d*t,s.z+=r/c*d*t}if(l<=.95*.95)if(this.pickups.splice(n,1),s.kind==="xp")for(this.player.xp+=Math.max(1,Math.round(s.value*i)),this.soundEngine.playSfx("xp_pickup");this.player.xp>=this.player.xpToNext;)this.player.xp-=this.player.xpToNext,this.player.level+=1,this.player.xpToNext=Math.round(this.player.xpToNext*1.24+10),this.pendingLevelUps+=1;else if(s.kind==="stud")this.studsThisRun+=s.value,this.soundEngine.playSfx("stud_pickup");else if(s.kind==="heal"){const c=Math.max(12,Math.round(this.player.maxHp*.18));this.player.hp=Math.min(this.player.maxHp,this.player.hp+c),this.soundEngine.playSfx("heal_pickup"),this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:c,color:"#34d399",label:"治愈 +"})}else if(s.kind==="magnet"){for(let c=0;c<this.pickups.length;c++){const d=this.pickups[c];(d.kind==="xp"||d.kind==="stud")&&(d.magnetized=!0)}this.soundEngine.playSfx("magnet_pickup"),this.showBanner("🧲 旋风吸星！全图经验与 Studs 极速汇聚！","#38bdf8")}else s.kind==="frenzy"&&(this.player.frenzyTimer=8,this.player.frenzyMaxTimer=8,this.soundEngine.playSfx("frenzy_pickup"),this.triggerScreenShake(.24),this.showBanner("⚡ 黄金狂热！8 秒全忍术冷却减半 · 移速与连击飙升！","#fde047"))}this.fxSystem.syncPickups(this.pickups)}handleFacilitySpawnGuard(t){const e=Ii(this.difficulty,this.saveData.customDifficulty),i=1+this.elapsedSec/360,n=e.enemyHpMult*i,s=e.enemyDamageMult;if(t.type==="forge_purge"){const r=this.enemyManager.spawnEnemy("shadow_elite",t.x+3.5,t.z+2.5,n*1.35,s,!0);r.speed*=e.enemySpeedMult,this.forgeGuardIds.add(r.id),this.showBanner("熔炉暗影守卫现身！击败它以净化熔炉！","#ef4444");for(let l=0;l<4;l++){const c=l/4*Math.PI*2,d=this.enemyManager.spawnEnemy("skeleton",t.x+Math.cos(c)*5,t.z+Math.sin(c)*5,n,s);d.speed*=e.enemySpeedMult}return}const o=t.type==="escort_cart"?["serpentine","serpentine","bone_archer","skeleton","serpentine"]:["skeleton","skeleton","stone_charger","bone_archer","serpentine"];for(let r=0;r<o.length;r++){const l=r/o.length*Math.PI*2,c=this.enemyManager.spawnEnemy(o[r],t.x+Math.cos(l)*(t.radius+1.5),t.z+Math.sin(l)*(t.radius+1.5),n,s);c.speed*=e.enemySpeedMult}}handleFacilityCompleted(t){if(this.soundEngine.playSfx("facility_done"),this.triggerScreenShake(.28),this.fxSystem.spawnSkillFx("facility_complete",{x:t.cartX??t.x,z:t.cartZ??t.z,radius:7,color:"#facc15"}),t.type==="altar_hold"){this.player.hp=Math.min(this.player.maxHp,this.player.hp+Math.round(this.player.maxHp*.55)),this.player.maxShield=Math.max(this.player.maxShield,40),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.showBanner("元素神坛净化成功！全员恢复 + 援护增援！","#f472b6"),this.openSupportPickModal();return}if(t.type==="escort_cart"){const i=t.cartX??0,n=t.cartZ??22;for(let s=0;s<10;s++){const o=s/10*Math.PI*2;this.spawnPickup("stud",20,i+Math.cos(o)*2.2,n+Math.sin(o)*2.2,s%3===0?"blue":"gold"),this.spawnPickup("xp",15,i+Math.cos(o+.3)*1.6,n+Math.sin(o+.3)*1.6)}this.showBanner("面条补给车安全抵达！爆出海量 Studs 与经验！","#fb923c");return}if(t.type==="forge_purge"){this.player.damageMultiplier*=1.15;for(let i=0;i<8;i++){const n=i/8*Math.PI*2;this.spawnPickup("stud",25,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"blue")}this.showBanner("凯氏熔炉净化完成！全武器伤害永久 +15%！","#ef4444");return}if(t.type==="bell_guardian"){this.enemyManager.stunAllEnemies(4.5),this.combatSystem.addCharge(this.player,60),this.showBanner("翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！","#10b981"),this.openSupportPickModal();return}const e=784;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;const n=i.x-t.x,s=i.z-t.z;if(n*n+s*s<=e){const o=i.isBoss?480:9999;this.enemyManager.damageEnemy(i,o,"fire",this.player,this.combatCallbacks,!0,!0)}}for(let i=0;i<10;i++){const n=i/10*Math.PI*2;this.spawnPickup("stud",22,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"gold")}this.showBanner("旧港灯塔已点亮！命运赏金号完成火力洗地清场！","#38bdf8")}dispatchSpawnFx(t,e){const i={...e};let n=t;if(i.targetX!==void 0&&i.tx===void 0&&(i.tx=i.targetX),i.targetZ!==void 0&&i.tz===void 0&&(i.tz=i.targetZ),i.dirX!==void 0&&i.dirZ!==void 0&&i.angle===void 0&&(i.angle=Math.atan2(Number(i.dirX),Number(i.dirZ))),t==="thunder_bolt")n="lightning";else if(t==="earth_quake")n="quake";else if(t==="revive_wave")n="shockwave";else if(t==="enemy_projectile")return;this.fxSystem.spawnSkillFx(n,i)}triggerScreenShake(t){this.saveData.settings.screenShake&&(this.shakeIntensity=Math.max(this.shakeIntensity,t*1.8),this.shakeTimer=Math.max(this.shakeTimer,.28))}showBanner(t,e="#facc15"){this.bannerText=t,this.bannerColor=e,this.bannerTimer=3.6}syncHudSnapshot(){const t=this.world.getZoneAt(this.player.x,this.player.z)??bi[0],e=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z),i=[];for(let o=0;o<this.enemyManager.enemies.length;o++){const r=this.enemyManager.enemies[o];r.hp<=0||i.push({x:r.x,z:r.z,isElite:r.isElite,isBoss:r.isBoss,isTreasure:r.kind==="treasure_goblin"})}const n=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3,s={phase:this.phase,mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,player:{...this.player,mods:{...this.player.mods}},zone:t,elapsedSec:this.elapsedSec,kills:this.kills,combo:this.combo,comboTimer:this.comboTimer,studsThisRun:this.studsThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState(),boss:this.enemyManager.getActiveBossHud(),nearbyFacility:e,facilities:this.facilityManager.getStates(),minimapEnemies:i,cameraZoom:this.saveData.settings.cameraDistance,isLowHp:n,pacing:this.currentPacing,frenzyTimer:this.player.frenzyTimer,frenzyMaxTimer:this.player.frenzyMaxTimer,flowDirectorActive:this.saveData.settings.flowDirectorEnabled,bannerText:this.bannerTimer>0?this.bannerText:void 0,bannerColor:this.bannerTimer>0?this.bannerColor:void 0,upgradeCards:this.phase==="levelup"?this.currentUpgradeCards:void 0,supportCards:this.phase==="support_pick"?this.currentSupportCards:void 0,summary:this.phase==="victory"||this.phase==="gameover"?this.currentSummary:void 0};this.uiManager.updateHud(s)}clearRunEntities(){this.playerRig&&(this.scene.remove(this.playerRig.group),this.playerRig=null);for(const t of this.enemyRigs.values())this.scene.remove(t.group);this.enemyRigs.clear(),this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);for(const t of this.activeProjMeshes.values())t.visible=!1,t.geometry===this.projGeoOrb?this.freeProjOrbPool.push(t):this.freeProjStarPool.push(t);this.activeProjMeshes.clear(),this.pickups=[],this.forgeGuardIds.clear(),this.fxSystem.syncPickups([]),this.uiManager.clearDamageNumbers()}dispose(){if(!this.disposed){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleGlobalKeyDown,!0),this.cinematicDirector.dispose(),this.devStudio.dispose(),this.clearRunEntities(),this.projGeoStar.dispose(),this.projGeoOrb.dispose();for(const t of this.projMatCache.values())t.dispose();this.projMatCache.clear(),this.scene.remove(this.projRoot),this.fxSystem.dispose(),this.facilityManager.dispose(),this.world.dispose(),this.soundEngine.dispose(),this.inputManager.dispose(),this.uiManager.dispose(),Cm(),ym(),this.renderer.dispose(),this.renderer.domElement.remove()}}}const ic=document.getElementById("app");if(!ic)throw new Error("未找到 #app 挂载容器");const rg=new og(ic);window.addEventListener("beforeunload",()=>{rg.dispose()});
