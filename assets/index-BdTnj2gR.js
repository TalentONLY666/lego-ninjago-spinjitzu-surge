var dc=Object.defineProperty;var uc=(a,t,e)=>t in a?dc(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var _=(a,t,e)=>uc(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="170",fc=0,tr=1,pc=2,_l=1,xl=2,mi=3,Gi=0,ze=1,ee=2,Fi=0,yn=1,er=2,ir=3,nr=4,mc=5,Ji=100,gc=101,vc=102,_c=103,xc=104,Mc=200,yc=201,Sc=202,bc=203,Va=204,Wa=205,wc=206,Ec=207,Tc=208,Cc=209,Ac=210,Rc=211,Pc=212,Dc=213,Lc=214,$a=0,Xa=1,ja=2,En=3,qa=4,Ya=5,Za=6,Ka=7,Ml=0,kc=1,Ic=2,Bi=0,zc=1,Uc=2,Nc=3,yl=4,Fc=5,Bc=6,Oc=7,Sl=300,Tn=301,Cn=302,Ja=303,Qa=304,ta=306,Kn=1e3,_i=1001,to=1002,$e=1003,Gc=1004,rs=1005,Qe=1006,oa=1007,Ui=1008,wi=1009,bl=1010,wl=1011,Jn=1012,Io=1013,nn=1014,xi=1015,ts=1016,zo=1017,Uo=1018,An=1020,El=35902,Tl=1021,Cl=1022,ti=1023,Al=1024,Rl=1025,Sn=1026,Rn=1027,Pl=1028,No=1029,Dl=1030,Fo=1031,Bo=1033,Fs=33776,Bs=33777,Os=33778,Gs=33779,eo=35840,io=35841,no=35842,so=35843,ao=36196,oo=37492,ro=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,_o=37817,xo=37818,Mo=37819,yo=37820,So=37821,Hs=36492,bo=36494,wo=36495,Ll=36283,Eo=36284,To=36285,Co=36286,Hc=3200,Vc=3201,kl=0,Wc=1,gi="",Oe="srgb",In="srgb-linear",ea="linear",se="srgb",on=7680,sr=519,$c=512,Xc=513,jc=514,Il=515,qc=516,Yc=517,Zc=518,Kc=519,ar=35044,or="300 es",Mi=2e3,$s=2001;class zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,Ao=180/Math.PI;function es(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[a&255]+Ce[a>>8&255]+Ce[a>>16&255]+Ce[a>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Ie(a,t,e){return Math.max(t,Math.min(e,a))}function Jc(a,t){return(a%t+t)%t}function la(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ke(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,i,n,s,o,r,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],M=n[1],x=n[4],y=n[7],C=n[2],T=n[5],A=n[8];return s[0]=o*v+r*M+l*C,s[3]=o*m+r*x+l*T,s[6]=o*p+r*y+l*A,s[1]=c*v+h*M+d*C,s[4]=c*m+h*x+d*T,s[7]=c*p+h*y+d*A,s[2]=u*v+f*M+g*C,s[5]=u*m+f*x+g*T,s[8]=u*p+f*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*s,f=c*s-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(r*i-n*o)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-r*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new Bt;function zl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Xs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Qc(){const a=Xs("canvas");return a.style.display="block",a}const rr={};function qn(a){a in rr||(rr[a]=!0,console.warn(a))}function th(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function eh(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ih(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kt={enabled:!0,workingColorSpace:In,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(a.r=Si(a.r),a.g=Si(a.g),a.b=Si(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(a.r=bn(a.r),a.g=bn(a.g),a.b=bn(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===gi?ea:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Si(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function bn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const lr=[.64,.33,.3,.6,.15,.06],cr=[.2126,.7152,.0722],hr=[.3127,.329],dr=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[In]:{primaries:lr,whitePoint:hr,transfer:ea,toXYZ:dr,fromXYZ:ur,luminanceCoefficients:cr,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:lr,whitePoint:hr,transfer:se,toXYZ:dr,fromXYZ:ur,luminanceCoefficients:cr,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});let rn;class nh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rn===void 0&&(rn=Xs("canvas")),rn.width=t.width,rn.height=t.height;const i=rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sh=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(ha(n[o].image)):s.push(ha(n[o]))}else s=ha(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ha(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?nh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ah=0;class Pe extends zn{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,i=_i,n=_i,s=Qe,o=Ui,r=ti,l=wi,c=Pe.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=es(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Sl;Pe.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,i=0,n=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,C=(p+1)/2,T=(h+u)/4,A=(d+v)/4,P=(g+m)/4;return x>y&&x>C?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=A/i):y>C?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=T/n,s=P/n):C<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(C),i=A/s,n=P/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oh extends zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Pe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ul(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends oh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Nl extends Pe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rh extends Pe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-r;const p=l*u+c*f+h*g+d*v,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),T=Math.atan2(C,p*M);m=Math.sin(m*T)/C,r=Math.sin(r*T)/C}const y=r*M;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+v*y,m===1-r){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=r*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-r*f,t[e+2]=c*g+h*f+r*u-l*d,t[e+3]=h*g-r*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),d=r(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>d){const f=2*Math.sqrt(1+i-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new B,fr=new is;class ns{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,qe):qe.fromBufferAttribute(s,o),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ls.copy(i.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gn),cs.subVectors(this.max,Gn),ln.subVectors(t.a,Gn),cn.subVectors(t.b,Gn),hn.subVectors(t.c,Gn),Ai.subVectors(cn,ln),Ri.subVectors(hn,cn),Wi.subVectors(ln,hn);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return!ua(e,ln,cn,hn,cs)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,ln,cn,hn,cs))?!1:(hs.crossVectors(Ai,Ri),e=[hs.x,hs.y,hs.z],ua(e,ln,cn,hn,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hi=[new B,new B,new B,new B,new B,new B,new B,new B],qe=new B,ls=new ns,ln=new B,cn=new B,hn=new B,Ai=new B,Ri=new B,Wi=new B,Gn=new B,cs=new B,hs=new B,$i=new B;function ua(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){$i.fromArray(a,s);const r=n.x*Math.abs($i.x)+n.y*Math.abs($i.y)+n.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const lh=new ns,Hn=new B,fa=new B;class ia{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hn.subVectors(t,this.center);const e=Hn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hn.copy(t.center).add(fa)),this.expandByPoint(Hn.copy(t.center).sub(fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new B,pa=new B,ds=new B,Pi=new B,ma=new B,us=new B,ga=new B;class Fl{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){pa.copy(t).add(e).multiplyScalar(.5),ds.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(pa);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ds),r=Pi.dot(this.direction),l=-Pi.dot(ds),c=Pi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-r,u=o*r-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+r)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+r)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(pa).addScaledVector(ds,u),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,n,s){ma.subVectors(e,t),us.subVectors(i,t),ga.crossVectors(ma,us);let o=this.direction.dot(ga),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Pi.subVectors(this.origin,t);const l=r*this.direction.dot(us.crossVectors(Pi,us));if(l<0)return null;const c=r*this.direction.dot(ma.cross(Pi));if(c<0||l+c>o)return null;const h=-r*Pi.dot(ga);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m)}set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/dn.setFromMatrixColumn(t,0).length(),s=1/dn.setFromMatrixColumn(t,1).length(),o=1/dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=r*h,v=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-g,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*r,e[4]=-o*d,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*h,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=r*h,v=r*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=r*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ch,t,hh)}lookAt(t,e,i){const n=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Di.crossVectors(i,Ne),Di.lengthSq()===0&&(Math.abs(i.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Di.crossVectors(i,Ne)),Di.normalize(),fs.crossVectors(Ne,Di),n[0]=Di.x,n[4]=fs.x,n[8]=Ne.x,n[1]=Di.y,n[5]=fs.y,n[9]=Ne.y,n[2]=Di.z,n[6]=fs.z,n[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],x=i[7],y=i[11],C=i[15],T=n[0],A=n[4],P=n[8],w=n[12],S=n[1],D=n[5],O=n[9],H=n[13],q=n[2],Y=n[6],z=n[10],V=n[14],F=n[3],et=n[7],rt=n[11],pt=n[15];return s[0]=o*T+r*S+l*q+c*F,s[4]=o*A+r*D+l*Y+c*et,s[8]=o*P+r*O+l*z+c*rt,s[12]=o*w+r*H+l*V+c*pt,s[1]=h*T+d*S+u*q+f*F,s[5]=h*A+d*D+u*Y+f*et,s[9]=h*P+d*O+u*z+f*rt,s[13]=h*w+d*H+u*V+f*pt,s[2]=g*T+v*S+m*q+p*F,s[6]=g*A+v*D+m*Y+p*et,s[10]=g*P+v*O+m*z+p*rt,s[14]=g*w+v*H+m*V+p*pt,s[3]=M*T+x*S+y*q+C*F,s[7]=M*A+x*D+y*Y+C*et,s[11]=M*P+x*O+y*z+C*rt,s[15]=M*w+x*H+y*V+C*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-n*c*d-s*r*u+i*c*u+n*r*f-i*l*f)+v*(+e*l*f-e*c*u+s*o*u-n*o*f+n*c*h-s*l*h)+m*(+e*c*d-e*r*f-s*o*d+i*o*f+s*r*h-i*c*h)+p*(-n*r*h-e*l*d+e*r*u+n*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=d*m*c-v*u*c+v*l*f-r*m*f-d*l*p+r*u*p,x=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,y=h*v*c-g*d*c+g*r*f-o*v*f-h*r*p+o*d*p,C=g*d*l-h*v*l-g*r*u+o*v*u+h*r*m-o*d*m,T=e*M+i*x+n*y+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(v*u*s-d*m*s-v*n*f+i*m*f+d*n*p-i*u*p)*A,t[2]=(r*m*s-v*l*s+v*n*c-i*m*c-r*n*p+i*l*p)*A,t[3]=(d*l*s-r*u*s-d*n*c+i*u*c+r*n*f-i*l*f)*A,t[4]=x*A,t[5]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*A,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*f+e*l*f)*A,t[8]=y*A,t[9]=(g*d*s-h*v*s-g*i*f+e*v*f+h*i*p-e*d*p)*A,t[10]=(o*v*s-g*r*s+g*i*c-e*v*c-o*i*p+e*r*p)*A,t[11]=(h*r*s-o*d*s-h*i*c+e*d*c+o*i*f-e*r*f)*A,t[12]=C*A,t[13]=(h*v*n-g*d*n+g*i*u-e*v*u-h*i*m+e*d*m)*A,t[14]=(g*r*n-o*v*n-g*i*l+e*v*l+o*i*m-e*r*m)*A,t[15]=(o*d*n-h*r*n+h*i*l-e*d*l-o*i*u+e*r*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,d=r+r,u=s*c,f=s*h,g=s*d,v=o*h,m=o*d,p=r*d,M=l*c,x=l*h,y=l*d,C=i.x,T=i.y,A=i.z;return n[0]=(1-(v+p))*C,n[1]=(f+y)*C,n[2]=(g-x)*C,n[3]=0,n[4]=(f-y)*T,n[5]=(1-(u+p))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(g+x)*A,n[9]=(m-M)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=dn.set(n[0],n[1],n[2]).length();const o=dn.set(n[4],n[5],n[6]).length(),r=dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ye.copy(this);const c=1/s,h=1/o,d=1/r;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=h,Ye.elements[5]*=h,Ye.elements[6]*=h,Ye.elements[8]*=d,Ye.elements[9]*=d,Ye.elements[10]*=d,e.setFromRotationMatrix(Ye),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,n,s,o,r=Mi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(r===Mi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===$s)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=Mi){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-s),u=(e+t)*c,f=(i+n)*h;let g,v;if(r===Mi)g=(o+s)*d,v=-2*d;else if(r===$s)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const dn=new B,Ye=new pe,ch=new B(0,0,0),hh=new B(1,1,1),Di=new B,fs=new B,Ne=new B,pr=new pe,mr=new is;class ri{constructor(t=0,e=0,i=0,n=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pr,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mr.setFromEuler(this),this.setFromQuaternion(mr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dh=0;const gr=new B,un=new is,ui=new pe,ps=new B,Vn=new B,uh=new B,fh=new is,vr=new B(1,0,0),_r=new B(0,1,0),xr=new B(0,0,1),Mr={type:"added"},ph={type:"removed"},fn={type:"childadded",child:null},va={type:"childremoved",child:null};class be extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new B,e=new ri,i=new is,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new pe},normalMatrix:{value:new Bt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return un.setFromAxisAngle(t,e),this.quaternion.multiply(un),this}rotateOnWorldAxis(t,e){return un.setFromAxisAngle(t,e),this.quaternion.premultiply(un),this}rotateX(t){return this.rotateOnAxis(vr,t)}rotateY(t){return this.rotateOnAxis(_r,t)}rotateZ(t){return this.rotateOnAxis(xr,t)}translateOnAxis(t,e){return gr.copy(t).applyQuaternion(this.quaternion),this.position.add(gr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vr,t)}translateY(t){return this.translateOnAxis(_r,t)}translateZ(t){return this.translateOnAxis(xr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ps.copy(t):ps.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Vn,ps,this.up):ui.lookAt(ps,Vn,this.up),this.quaternion.setFromRotationMatrix(ui),n&&(ui.extractRotation(n.matrixWorld),un.setFromRotationMatrix(ui),this.quaternion.premultiply(un.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mr),fn.child=t,this.dispatchEvent(fn),fn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ph),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mr),fn.child=t,this.dispatchEvent(fn),fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,t,uh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,fh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}be.DEFAULT_UP=new B(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ze=new B,fi=new B,_a=new B,pi=new B,pn=new B,mn=new B,yr=new B,xa=new B,Ma=new B,ya=new B,Sa=new ge,ba=new ge,wa=new ge;class Ke{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ze.subVectors(t,e),n.cross(Ze);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ze.subVectors(n,e),fi.subVectors(i,e),_a.subVectors(t,e);const o=Ze.dot(Ze),r=Ze.dot(fi),l=Ze.dot(_a),c=fi.dot(fi),h=fi.dot(_a),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,g=(o*h-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(r,pi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Sa.setScalar(0),ba.setScalar(0),wa.setScalar(0),Sa.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,i),wa.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Sa,s.x),o.addScaledVector(ba,s.y),o.addScaledVector(wa,s.z),o}static isFrontFacing(t,e,i,n){return Ze.subVectors(i,e),fi.subVectors(t,e),Ze.cross(fi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Ze.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;pn.subVectors(n,i),mn.subVectors(s,i),xa.subVectors(t,i);const l=pn.dot(xa),c=mn.dot(xa);if(l<=0&&c<=0)return e.copy(i);Ma.subVectors(t,n);const h=pn.dot(Ma),d=mn.dot(Ma);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(pn,o);ya.subVectors(t,s);const f=pn.dot(ya),g=mn.dot(ya);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(mn,r);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return yr.subVectors(s,n),r=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(yr,r);const p=1/(m+v+u);return o=v*p,r=u*p,e.copy(i).addScaledVector(pn,o).addScaledVector(mn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Ea(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Jc(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ea(o,s,t+1/3),this.g=Ea(o,s,t),this.b=Ea(o,s,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const i=Ol[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Kt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Ie(Ae.r*255,0,255))*65536+Math.round(Ie(Ae.g*255,0,255))*256+Math.round(Ie(Ae.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ae.copy(this),e);const i=Ae.r,n=Ae.g,s=Ae.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Oe){Kt.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,i=Ae.g,n=Ae.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ms);const i=la(Li.h,ms.h,e),n=la(Li.s,ms.s,e),s=la(Li.l,ms.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new $t;$t.NAMES=Ol;let mh=0;class Un extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=es(),this.name="",this.blending=yn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Wa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=En,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yn&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==En&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(i.stencilFail=this.stencilFail),this.stencilZFail!==on&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oe extends Un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new B,gs=new jt;class si{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ar,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),i=ke(i,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ar&&(t.usage=this.usage),t}}class Gl extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hl extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gh=0;const He=new pe,Ta=new be,gn=new B,Fe=new ns,Wn=new ns,Se=new B;class De extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zl(t)?Hl:Gl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Bt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,i){return He.makeTranslation(t,e,i),this.applyMatrix4(He),this}scale(t,e,i){return He.makeScale(t,e,i),this.applyMatrix4(He),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gn).negate(),this.translate(gn.x,gn.y,gn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Fe.setFromBufferAttribute(s),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(Fe.min,Wn.min),Fe.expandByPoint(Se),Se.addVectors(Fe.max,Wn.max),Fe.expandByPoint(Se)):(Fe.expandByPoint(Wn.min),Fe.expandByPoint(Wn.max))}Fe.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Se.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Se));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Se.fromBufferAttribute(r,c),l&&(gn.fromBufferAttribute(t,c),Se.add(gn)),n=Math.max(n,i.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let P=0;P<i.count;P++)r[P]=new B,l[P]=new B;const c=new B,h=new B,d=new B,u=new jt,f=new jt,g=new jt,v=new B,m=new B;function p(P,w,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),r[P].add(v),r[w].add(v),r[S].add(v),l[P].add(m),l[w].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,w=M.length;P<w;++P){const S=M[P],D=S.start,O=S.count;for(let H=D,q=D+O;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new B,y=new B,C=new B,T=new B;function A(P){C.fromBufferAttribute(n,P),T.copy(C);const w=r[P];x.copy(w),x.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(T,w);const D=y.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,w=M.length;P<w;++P){const S=M[P],D=S.start,O=S.count;for(let H=D,q=D+O;H<q;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new B,s=new B,o=new B,r=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new si(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sr=new pe,Xi=new Fl,vs=new ia,br=new B,_s=new B,xs=new B,Ms=new B,Ca=new B,ys=new B,wr=new B,Ss=new B;class L extends be{constructor(t=new De,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){ys.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],d=s[l];h!==0&&(Ca.fromBufferAttribute(d,t),o?ys.addScaledVector(Ca,h):ys.addScaledVector(Ca.sub(e),h))}e.add(ys)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(vs.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(vs,br)===null||Xi.origin.distanceToSquared(br)>(t.far-t.near)**2))&&(Sr.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(Sr),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=x;y<C;y+=3){const T=r.getX(y),A=r.getX(y+1),P=r.getX(y+2);n=bs(this,p,t,i,c,h,d,T,A,P),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=r.getX(m),x=r.getX(m+1),y=r.getX(m+2);n=bs(this,o,t,i,c,h,d,M,x,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=x;y<C;y+=3){const T=y,A=y+1,P=y+2;n=bs(this,p,t,i,c,h,d,T,A,P),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,x=m+1,y=m+2;n=bs(this,o,t,i,c,h,d,M,x,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function vh(a,t,e,i,n,s,o,r){let l;if(t.side===ze?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===Gi,r),l===null)return null;Ss.copy(r),Ss.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Ss);return c<e.near||c>e.far?null:{distance:c,point:Ss.clone(),object:a}}function bs(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,_s),a.getVertexPosition(l,xs),a.getVertexPosition(c,Ms);const h=vh(a,t,e,i,_s,xs,Ms,wr);if(h){const d=new B;Ke.getBarycoord(wr,_s,xs,Ms,d),n&&(h.uv=Ke.getInterpolatedAttribute(n,r,l,c,d,new jt)),s&&(h.uv1=Ke.getInterpolatedAttribute(s,r,l,c,d,new jt)),o&&(h.normal=Ke.getInterpolatedAttribute(o,r,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new B,materialIndex:0};Ke.getNormal(_s,xs,Ms,u.normal),h.face=u,h.barycoord=d}return h}class Rt extends De{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function g(v,m,p,M,x,y,C,T,A,P,w){const S=y/A,D=C/P,O=y/2,H=C/2,q=T/2,Y=A+1,z=P+1;let V=0,F=0;const et=new B;for(let rt=0;rt<z;rt++){const pt=rt*D-H;for(let St=0;St<Y;St++){const Xt=St*S-O;et[v]=Xt*M,et[m]=pt*x,et[p]=q,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),d.push(St/A),d.push(1-rt/P),V+=1}}for(let rt=0;rt<P;rt++)for(let pt=0;pt<A;pt++){const St=u+pt+Y*rt,Xt=u+pt+Y*(rt+1),X=u+(pt+1)+Y*(rt+1),Q=u+(pt+1)+Y*rt;l.push(St,Xt,Q),l.push(Xt,X,Q),F+=6}r.addGroup(f,F,w),f+=F,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Re(a){const t={};for(let e=0;e<a.length;e++){const i=Pn(a[e]);for(const n in i)t[n]=i[n]}return t}function _h(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Vl(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const xh={clone:Pn,merge:Re};var Mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mh,this.fragmentShader=yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pn(t.uniforms),this.uniformsGroups=_h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wl extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new B,Er=new jt,Tr=new jt;class Ve extends Wl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Er,Tr),e.subVectors(Tr,Er)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ra*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vn=-90,_n=1;class Sh extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ve(vn,_n,t,e);n.layers=this.layers,this.add(n);const s=new Ve(vn,_n,t,e);s.layers=this.layers,this.add(s);const o=new Ve(vn,_n,t,e);o.layers=this.layers,this.add(o);const r=new Ve(vn,_n,t,e);r.layers=this.layers,this.add(r);const l=new Ve(vn,_n,t,e);l.layers=this.layers,this.add(l);const c=new Ve(vn,_n,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class $l extends Pe{constructor(t,e,i,n,s,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Tn,super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bh extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new $l(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Rt(5,5,5),s=new Hi({name:"CubemapFromEquirect",uniforms:Pn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:Fi});s.uniforms.tEquirect.value=e;const o=new L(n,s),r=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Qe),new Sh(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const Aa=new B,wh=new B,Eh=new Bt;class Zi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Aa.subVectors(i,e).cross(wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Aa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Eh.getNormalMatrix(t),n=this.coplanarPoint(Aa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new ia,ws=new B;class Oo{constructor(t=new Zi,e=new Zi,i=new Zi,n=new Zi,s=new Zi,o=new Zi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi){const i=this.planes,n=t.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],M=n[13],x=n[14],y=n[15];if(i[0].setComponents(l-s,u-c,m-f,y-p).normalize(),i[1].setComponents(l+s,u+c,m+f,y+p).normalize(),i[2].setComponents(l+o,u+h,m+g,y+M).normalize(),i[3].setComponents(l-o,u-h,m-g,y-M).normalize(),i[4].setComponents(l-r,u-d,m-v,y-x).normalize(),e===Mi)i[5].setComponents(l+r,u+d,m+v,y+x).normalize();else if(e===$s)i[5].setComponents(r,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ws.x=n.normal.x>0?t.max.x:t.min.x,ws.y=n.normal.y>0?t.max.y:t.min.y,ws.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xl(){let a=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Th(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}class We extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,d=t/r,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*u-o;for(let x=0;x<c;x++){const y=x*d-s;g.push(y,-M,0),v.push(0,0,1),m.push(x/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<r;M++){const x=M+c*p,y=M+c*(p+1),C=M+1+c*(p+1),T=M+1+c*p;f.push(x,y,T),f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ch=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ah=`#ifdef USE_ALPHAHASH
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
#endif`,Rh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kh=`#ifdef USE_AOMAP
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
#endif`,Ih=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zh=`#ifdef USE_BATCHING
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
#endif`,Uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oh=`#ifdef USE_IRIDESCENCE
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
#endif`,Gh=`#ifdef USE_BUMPMAP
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
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zh=`#define PI 3.141592653589793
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
} // validated`,Kh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jh=`vec3 transformedNormal = objectNormal;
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
#endif`,Qh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_d=`uniform bool receiveShadow;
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
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Ed=`struct PhysicalMaterial {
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
}`,Td=`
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ud=`#if defined( USE_POINTS_UV )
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
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,su=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,au=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ou=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ru=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,du=`float getShadowMask() {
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
}`,uu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fu=`#ifdef USE_SKINNING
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
#endif`,pu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mu=`#ifdef USE_SKINNING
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
#endif`,gu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_u=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mu=`#ifdef USE_TRANSMISSION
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
#endif`,yu=`#ifdef USE_TRANSMISSION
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cu=`uniform sampler2D t2D;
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ru=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Du=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lu=`#include <common>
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
}`,ku=`#if DEPTH_PACKING == 3200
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
}`,Iu=`#define DISTANCE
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
}`,zu=`#define DISTANCE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fu=`uniform float scale;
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
}`,Bu=`uniform vec3 diffuse;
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
}`,Ou=`#include <common>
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
}`,Gu=`uniform vec3 diffuse;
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
}`,Hu=`#define LAMBERT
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
}`,Vu=`#define LAMBERT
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
}`,Wu=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,Xu=`#define NORMAL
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
}`,ju=`#define NORMAL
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
}`,qu=`#define PHONG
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
}`,Yu=`#define PHONG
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
}`,Zu=`#define STANDARD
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
}`,Ku=`#define STANDARD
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
}`,Ju=`#define TOON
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
}`,Qu=`#define TOON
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
}`,tf=`uniform float size;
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
}`,ef=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,sf=`uniform vec3 color;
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
}`,af=`uniform float rotation;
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
}`,of=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Ch,alphahash_pars_fragment:Ah,alphamap_fragment:Rh,alphamap_pars_fragment:Ph,alphatest_fragment:Dh,alphatest_pars_fragment:Lh,aomap_fragment:kh,aomap_pars_fragment:Ih,batching_pars_vertex:zh,batching_vertex:Uh,begin_vertex:Nh,beginnormal_vertex:Fh,bsdfs:Bh,iridescence_fragment:Oh,bumpmap_pars_fragment:Gh,clipping_planes_fragment:Hh,clipping_planes_pars_fragment:Vh,clipping_planes_pars_vertex:Wh,clipping_planes_vertex:$h,color_fragment:Xh,color_pars_fragment:jh,color_pars_vertex:qh,color_vertex:Yh,common:Zh,cube_uv_reflection_fragment:Kh,defaultnormal_vertex:Jh,displacementmap_pars_vertex:Qh,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:id,colorspace_fragment:nd,colorspace_pars_fragment:sd,envmap_fragment:ad,envmap_common_pars_fragment:od,envmap_pars_fragment:rd,envmap_pars_vertex:ld,envmap_physical_pars_fragment:xd,envmap_vertex:cd,fog_vertex:hd,fog_pars_vertex:dd,fog_fragment:ud,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:vd,lights_pars_begin:_d,lights_toon_fragment:Md,lights_toon_pars_fragment:yd,lights_phong_fragment:Sd,lights_phong_pars_fragment:bd,lights_physical_fragment:wd,lights_physical_pars_fragment:Ed,lights_fragment_begin:Td,lights_fragment_maps:Cd,lights_fragment_end:Ad,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Ld,map_fragment:kd,map_pars_fragment:Id,map_particle_fragment:zd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Bd,morphcolor_vertex:Od,morphnormal_vertex:Gd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Vd,normal_fragment_begin:Wd,normal_fragment_maps:$d,normal_pars_fragment:Xd,normal_pars_vertex:jd,normal_vertex:qd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Qd,opaque_fragment:tu,packing:eu,premultiplied_alpha_fragment:iu,project_vertex:nu,dithering_fragment:su,dithering_pars_fragment:au,roughnessmap_fragment:ou,roughnessmap_pars_fragment:ru,shadowmap_pars_fragment:lu,shadowmap_pars_vertex:cu,shadowmap_vertex:hu,shadowmask_pars_fragment:du,skinbase_vertex:uu,skinning_pars_vertex:fu,skinning_vertex:pu,skinnormal_vertex:mu,specularmap_fragment:gu,specularmap_pars_fragment:vu,tonemapping_fragment:_u,tonemapping_pars_fragment:xu,transmission_fragment:Mu,transmission_pars_fragment:yu,uv_pars_fragment:Su,uv_pars_vertex:bu,uv_vertex:wu,worldpos_vertex:Eu,background_vert:Tu,background_frag:Cu,backgroundCube_vert:Au,backgroundCube_frag:Ru,cube_vert:Pu,cube_frag:Du,depth_vert:Lu,depth_frag:ku,distanceRGBA_vert:Iu,distanceRGBA_frag:zu,equirect_vert:Uu,equirect_frag:Nu,linedashed_vert:Fu,linedashed_frag:Bu,meshbasic_vert:Ou,meshbasic_frag:Gu,meshlambert_vert:Hu,meshlambert_frag:Vu,meshmatcap_vert:Wu,meshmatcap_frag:$u,meshnormal_vert:Xu,meshnormal_frag:ju,meshphong_vert:qu,meshphong_frag:Yu,meshphysical_vert:Zu,meshphysical_frag:Ku,meshtoon_vert:Ju,meshtoon_frag:Qu,points_vert:tf,points_frag:ef,shadow_vert:nf,shadow_frag:sf,sprite_vert:af,sprite_frag:of},lt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ii={basic:{uniforms:Re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Re([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Re([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Re([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Re([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Re([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Re([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Re([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Re([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Re([lt.common,lt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Re([lt.lights,lt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};ii.physical={uniforms:Re([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Es={r:0,b:0,g:0},qi=new ri,rf=new pe;function lf(a,t,e,i,n,s,o){const r=new $t(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const y=g(M);y===null?p(r,l):y&&y.isColor&&(p(y,1),x=!0);const C=a.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===ta)?(h===void 0&&(h=new L(new Rt(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Pn(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rf.makeRotationFromEuler(qi)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==se,(d!==y||u!==y.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new L(new We(2,2),new Hi({name:"BackgroundMaterial",uniforms:Pn(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Es,Vl(a)),i.buffers.color.setClear(Es.r,Es.g,Es.b,x,o)}return{getClearColor:function(){return r},setClearColor:function(M,x=1){r.set(M),l=x,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(r,l)},render:v,addToRenderList:m}}function cf(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(S,D,O,H,q){let Y=!1;const z=d(H,O,D);s!==z&&(s=z,c(s.object)),Y=f(S,H,O,q),Y&&g(S,H,O,q),q!==null&&t.update(q,a.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(S,D,O,H),q!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function h(S){return a.deleteVertexArray(S)}function d(S,D,O){const H=O.wireframe===!0;let q=i[S.id];q===void 0&&(q={},i[S.id]=q);let Y=q[D.id];Y===void 0&&(Y={},q[D.id]=Y);let z=Y[H];return z===void 0&&(z=u(l()),Y[H]=z),z}function u(S){const D=[],O=[],H=[];for(let q=0;q<e;q++)D[q]=0,O[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:H,object:S,attributes:{},index:null}}function f(S,D,O,H){const q=s.attributes,Y=D.attributes;let z=0;const V=O.getAttributes();for(const F in V)if(V[F].location>=0){const rt=q[F];let pt=Y[F];if(pt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),rt===void 0||rt.attribute!==pt||pt&&rt.data!==pt.data)return!0;z++}return s.attributesNum!==z||s.index!==H}function g(S,D,O,H){const q={},Y=D.attributes;let z=0;const V=O.getAttributes();for(const F in V)if(V[F].location>=0){let rt=Y[F];rt===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));const pt={};pt.attribute=rt,rt&&rt.data&&(pt.data=rt.data),q[F]=pt,z++}s.attributes=q,s.attributesNum=z,s.index=H}function v(){const S=s.newAttributes;for(let D=0,O=S.length;D<O;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){const O=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;O[S]=1,H[S]===0&&(a.enableVertexAttribArray(S),H[S]=1),q[S]!==D&&(a.vertexAttribDivisor(S,D),q[S]=D)}function M(){const S=s.newAttributes,D=s.enabledAttributes;for(let O=0,H=D.length;O<H;O++)D[O]!==S[O]&&(a.disableVertexAttribArray(O),D[O]=0)}function x(S,D,O,H,q,Y,z){z===!0?a.vertexAttribIPointer(S,D,O,q,Y):a.vertexAttribPointer(S,D,O,H,q,Y)}function y(S,D,O,H){v();const q=H.attributes,Y=O.getAttributes(),z=D.defaultAttributeValues;for(const V in Y){const F=Y[V];if(F.location>=0){let et=q[V];if(et===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),et!==void 0){const rt=et.normalized,pt=et.itemSize,St=t.get(et);if(St===void 0)continue;const Xt=St.buffer,X=St.type,Q=St.bytesPerElement,ot=X===a.INT||X===a.UNSIGNED_INT||et.gpuType===Io;if(et.isInterleavedBufferAttribute){const it=et.data,mt=it.stride,bt=et.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<F.locationSize;It++)p(F.location+It,it.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<F.locationSize;It++)m(F.location+It);a.bindBuffer(a.ARRAY_BUFFER,Xt);for(let It=0;It<F.locationSize;It++)x(F.location+It,pt/F.locationSize,X,rt,mt*Q,(bt+pt/F.locationSize*It)*Q,ot)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)p(F.location+it,et.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<F.locationSize;it++)m(F.location+it);a.bindBuffer(a.ARRAY_BUFFER,Xt);for(let it=0;it<F.locationSize;it++)x(F.location+it,pt/F.locationSize,X,rt,pt*Q,pt/F.locationSize*it*Q,ot)}}else if(z!==void 0){const rt=z[V];if(rt!==void 0)switch(rt.length){case 2:a.vertexAttrib2fv(F.location,rt);break;case 3:a.vertexAttrib3fv(F.location,rt);break;case 4:a.vertexAttrib4fv(F.location,rt);break;default:a.vertexAttrib1fv(F.location,rt)}}}}M()}function C(){P();for(const S in i){const D=i[S];for(const O in D){const H=D[O];for(const q in H)h(H[q].object),delete H[q];delete D[O]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const O in D){const H=D[O];for(const q in H)h(H[q].object),delete H[q];delete D[O]}delete i[S.id]}function A(S){for(const D in i){const O=i[D];if(O[S.id]===void 0)continue;const H=O[S.id];for(const q in H)h(H[q].object),delete H[q];delete O[S.id]}}function P(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function hf(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function df(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==ti&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const P=A===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==wi&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xi&&!P)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),y=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function uf(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new Zi,r=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:i,x=M*4;let y=p.clippingState||null;l.value=y,y=h(g,u,x,f);for(let C=0;C!==x;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(d[x]).applyMatrix4(M,r),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ff(a){let t=new WeakMap;function e(o,r){return r===Ja?o.mapping=Tn:r===Qa&&(o.mapping=Cn),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ja||r===Qa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new bh(l.height);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class jl extends Wl{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mn=4,Cr=[.125,.215,.35,.446,.526,.582],Qi=20,Ra=new jl,Ar=new $t;let Pa=null,Da=0,La=0,ka=!1;const Ki=(1+Math.sqrt(5))/2,xn=1/Ki,Rr=[new B(-Ki,xn,0),new B(Ki,xn,0),new B(-xn,0,Ki),new B(xn,0,Ki),new B(0,Ki,-xn),new B(0,Ki,xn),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Pr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Da,La),this._renderer.xr.enabled=ka,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tn||t.mapping===Cn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:ts,format:ti,colorSpace:In,depthBuffer:!1},n=Dr(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dr(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pf(s)),this._blurMaterial=mf(s,t,e)}return n}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,i,n){const r=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ar),h.toneMapping=Bi,h.autoClear=!1;const f=new oe({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new L(new Rt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ar),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):M===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const x=this._cubeSize;Ts(n,M*x,p>2?x:0,x,x),h.setRenderTarget(n),v&&h.render(g,r),h.render(t,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Tn||t.mapping===Cn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=kr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lr());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ts(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ra)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Rr[(n-s-1)%Rr.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new L(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Qi;m>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const p=[];let M=0;for(let A=0;A<Qi;++A){const P=A/v,w=Math.exp(-P*P/2);p.push(w),A===0?M+=w:A<m&&(M+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const y=this._sizeLods[n],C=3*y*(n>x-Mn?n-x+Mn:0),T=4*(this._cubeSize-y);Ts(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(d,Ra)}}function pf(a){const t=[],e=[],i=[];let n=a;const s=a-Mn+1+Cr.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);e.push(r);let l=1/r;o>a-Mn?l=Cr[o-a+Mn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(w,v*g*T),x.set(u,m*g*T);const S=[T,T,T,T,T,T];y.set(S,p*g*T)}const C=new De;C.setAttribute("position",new si(M,v)),C.setAttribute("uv",new si(x,m)),C.setAttribute("faceIndex",new si(y,p)),t.push(C),n>Mn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Dr(a,t,e){const i=new sn(a,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ts(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function mf(a,t,e){const i=new Float32Array(Qi),n=new B(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Lr(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function kr(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Go(){return`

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
	`}function gf(a){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Ja||l===Qa,h=l===Tn||l===Cn;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Pr(a)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Pr(a)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function vf(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&qn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function _f(a,t,e,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],a.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const C=M[x+0],T=M[x+1],A=M[x+2];u.push(C,T,T,A,A,C)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const C=x+0,T=x+1,A=x+2;u.push(C,T,T,A,A,C)}}else return;const m=new(zl(u)?Hl:Gl)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function xf(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Mf(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yf(a,t,e){const i=new WeakMap,n=new ge;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let S=function(){P.dispose(),i.delete(r),r.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let C=r.attributes.position.count*y,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*T*4*d),P=new Nl(A,C,T,d);P.type=xi,P.needsUpdate=!0;const w=y*4;for(let D=0;D<d;D++){const O=p[D],H=M[D],q=x[D],Y=C*T*4*D;for(let z=0;z<O.count;z++){const V=z*w;g===!0&&(n.fromBufferAttribute(O,z),A[Y+V+0]=n.x,A[Y+V+1]=n.y,A[Y+V+2]=n.z,A[Y+V+3]=0),v===!0&&(n.fromBufferAttribute(H,z),A[Y+V+4]=n.x,A[Y+V+5]=n.y,A[Y+V+6]=n.z,A[Y+V+7]=0),m===!0&&(n.fromBufferAttribute(q,z),A[Y+V+8]=n.x,A[Y+V+9]=n.y,A[Y+V+10]=n.z,A[Y+V+11]=q.itemSize===4?n.w:1)}}u={count:d,texture:P,size:new jt(C,T)},i.set(r,u),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function Sf(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class ql extends Pe{constructor(t,e,i,n,s,o,r,l,c,h=Sn){if(h!==Sn&&h!==Rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sn&&(i=nn),i===void 0&&h===Rn&&(i=An),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Yl=new Pe,Ir=new ql(1,1),Zl=new Nl,Kl=new rh,Jl=new $l,zr=[],Ur=[],Nr=new Float32Array(16),Fr=new Float32Array(9),Br=new Float32Array(4);function Nn(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=zr[n];if(s===void 0&&(s=new Float32Array(n),zr[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function Me(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function ye(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function na(a,t){let e=Ur[t];e===void 0&&(e=new Int32Array(t),Ur[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function bf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function wf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;a.uniform2fv(this.addr,t),ye(e,t)}}function Ef(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;a.uniform3fv(this.addr,t),ye(e,t)}}function Tf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;a.uniform4fv(this.addr,t),ye(e,t)}}function Cf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;Br.set(i),a.uniformMatrix2fv(this.addr,!1,Br),ye(e,i)}}function Af(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;Fr.set(i),a.uniformMatrix3fv(this.addr,!1,Fr),ye(e,i)}}function Rf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,i))return;Nr.set(i),a.uniformMatrix4fv(this.addr,!1,Nr),ye(e,i)}}function Pf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Df(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;a.uniform2iv(this.addr,t),ye(e,t)}}function Lf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;a.uniform3iv(this.addr,t),ye(e,t)}}function kf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;a.uniform4iv(this.addr,t),ye(e,t)}}function If(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function zf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;a.uniform2uiv(this.addr,t),ye(e,t)}}function Uf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;a.uniform3uiv(this.addr,t),ye(e,t)}}function Nf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;a.uniform4uiv(this.addr,t),ye(e,t)}}function Ff(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Ir.compareFunction=Il,s=Ir):s=Yl,e.setTexture2D(t||s,n)}function Bf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Kl,n)}function Of(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Jl,n)}function Gf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zl,n)}function Hf(a){switch(a){case 5126:return bf;case 35664:return wf;case 35665:return Ef;case 35666:return Tf;case 35674:return Cf;case 35675:return Af;case 35676:return Rf;case 5124:case 35670:return Pf;case 35667:case 35671:return Df;case 35668:case 35672:return Lf;case 35669:case 35673:return kf;case 5125:return If;case 36294:return zf;case 36295:return Uf;case 36296:return Nf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ff;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return Gf}}function Vf(a,t){a.uniform1fv(this.addr,t)}function Wf(a,t){const e=Nn(t,this.size,2);a.uniform2fv(this.addr,e)}function $f(a,t){const e=Nn(t,this.size,3);a.uniform3fv(this.addr,e)}function Xf(a,t){const e=Nn(t,this.size,4);a.uniform4fv(this.addr,e)}function jf(a,t){const e=Nn(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function qf(a,t){const e=Nn(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Yf(a,t){const e=Nn(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Zf(a,t){a.uniform1iv(this.addr,t)}function Kf(a,t){a.uniform2iv(this.addr,t)}function Jf(a,t){a.uniform3iv(this.addr,t)}function Qf(a,t){a.uniform4iv(this.addr,t)}function tp(a,t){a.uniform1uiv(this.addr,t)}function ep(a,t){a.uniform2uiv(this.addr,t)}function ip(a,t){a.uniform3uiv(this.addr,t)}function np(a,t){a.uniform4uiv(this.addr,t)}function sp(a,t,e){const i=this.cache,n=t.length,s=na(e,n);Me(i,s)||(a.uniform1iv(this.addr,s),ye(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Yl,s[o])}function ap(a,t,e){const i=this.cache,n=t.length,s=na(e,n);Me(i,s)||(a.uniform1iv(this.addr,s),ye(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Kl,s[o])}function op(a,t,e){const i=this.cache,n=t.length,s=na(e,n);Me(i,s)||(a.uniform1iv(this.addr,s),ye(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Jl,s[o])}function rp(a,t,e){const i=this.cache,n=t.length,s=na(e,n);Me(i,s)||(a.uniform1iv(this.addr,s),ye(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Zl,s[o])}function lp(a){switch(a){case 5126:return Vf;case 35664:return Wf;case 35665:return $f;case 35666:return Xf;case 35674:return jf;case 35675:return qf;case 35676:return Yf;case 5124:case 35670:return Zf;case 35667:case 35671:return Kf;case 35668:case 35672:return Jf;case 35669:case 35673:return Qf;case 5125:return tp;case 36294:return ep;case 36295:return ip;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return rp}}class cp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hf(e.type)}}class hp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lp(e.type)}}class dp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function Or(a,t){a.seq.push(t),a.map[t.id]=t}function up(a,t,e){const i=a.name,n=i.length;for(Ia.lastIndex=0;;){const s=Ia.exec(i),o=Ia.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Or(e,c===void 0?new cp(r,a,t):new hp(r,a,t));break}else{let d=e.map[r];d===void 0&&(d=new dp(r),Or(e,d)),e=d}}}class Vs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);up(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Gr(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const fp=37297;let pp=0;function mp(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Hr=new Bt;function gp(a){Kt._getMatrix(Hr,Kt.workingColorSpace,a);const t=`mat3( ${Hr.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(a)){case ea:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Vr(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+mp(a.getShaderSource(t),o)}else return n}function vp(a,t){const e=gp(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _p(a,t){let e;switch(t){case zc:e="Linear";break;case Uc:e="Reinhard";break;case Nc:e="Cineon";break;case yl:e="ACESFilmic";break;case Bc:e="AgX";break;case Oc:e="Neutral";break;case Fc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cs=new B;function xp(){Kt.getLuminanceCoefficients(Cs);const a=Cs.x.toFixed(4),t=Cs.y.toFixed(4),e=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function yp(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sp(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function Yn(a){return a!==""}function Wr(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $r(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ro(a){return a.replace(bp,Ep)}const wp=new Map;function Ep(a,t){let e=Ht[t];if(e===void 0){const i=wp.get(t);if(i!==void 0)e=Ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ro(e)}const Tp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xr(a){return a.replace(Tp,Cp)}function Cp(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function jr(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function Ap(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Rp(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Tn:case Cn:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pp(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Cn:t="ENVMAP_MODE_REFRACTION";break}return t}function Dp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case kc:t="ENVMAP_BLENDING_MIX";break;case Ic:t="ENVMAP_BLENDING_ADD";break}return t}function Lp(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function kp(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Ap(e),c=Rp(e),h=Pp(e),d=Dp(e),u=Lp(e),f=Mp(e),g=yp(s),v=n.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yn).join(`
`),p.length>0&&(p+=`
`)):(m=[jr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),p=[jr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Bi?_p("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,vp("linearToOutputTexel",e.outputColorSpace),xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yn).join(`
`)),o=Ro(o),o=Wr(o,e),o=$r(o,e),r=Ro(r),r=Wr(r,e),r=$r(r,e),o=Xr(o),r=Xr(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===or?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===or?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,y=M+p+r,C=Gr(n,n.VERTEX_SHADER,x),T=Gr(n,n.FRAGMENT_SHADER,y);n.attachShader(v,C),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(D){if(a.debug.checkShaderErrors){const O=n.getProgramInfoLog(v).trim(),H=n.getShaderInfoLog(C).trim(),q=n.getShaderInfoLog(T).trim();let Y=!0,z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,C,T);else{const V=Vr(n,C,"vertex"),F=Vr(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+V+`
`+F)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||q==="")&&(z=!1);z&&(D.diagnostics={runnable:Y,programLog:O,vertexShader:{log:H,prefix:m},fragmentShader:{log:q,prefix:p}})}n.deleteShader(C),n.deleteShader(T),P=new Vs(n,v),w=Sp(n,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,fp)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let Ip=0;class zp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Up(t),e.set(t,i)),i}}class Up{constructor(t){this.id=Ip++,this.code=t,this.usedTimes=0}}function Np(a,t,e,i,n,s,o){const r=new Bl,l=new zp,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,D,O,H){const q=O.fog,Y=H.geometry,z=w.isMeshStandardMaterial?O.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),F=V&&V.mapping===ta?V.image.height:null,et=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=rt!==void 0?rt.length:0;let St=0;Y.morphAttributes.position!==void 0&&(St=1),Y.morphAttributes.normal!==void 0&&(St=2),Y.morphAttributes.color!==void 0&&(St=3);let Xt,X,Q,ot;if(et){const ie=ii[et];Xt=ie.vertexShader,X=ie.fragmentShader}else Xt=w.vertexShader,X=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),ot=l.getFragmentShaderID(w);const it=a.getRenderTarget(),mt=a.state.buffers.depth.getReversed(),bt=H.isInstancedMesh===!0,It=H.isBatchedMesh===!0,At=!!w.map,Et=!!w.matcap,Ot=!!V,I=!!w.aoMap,we=!!w.lightMap,Vt=!!w.bumpMap,Wt=!!w.normalMap,wt=!!w.displacementMap,ne=!!w.emissiveMap,Dt=!!w.metalnessMap,R=!!w.roughnessMap,b=w.anisotropy>0,G=w.clearcoat>0,K=w.dispersion>0,tt=w.iridescence>0,Z=w.sheen>0,Tt=w.transmission>0,ht=b&&!!w.anisotropyMap,gt=G&&!!w.clearcoatMap,Zt=G&&!!w.clearcoatNormalMap,st=G&&!!w.clearcoatRoughnessMap,vt=tt&&!!w.iridescenceMap,kt=tt&&!!w.iridescenceThicknessMap,zt=Z&&!!w.sheenColorMap,_t=Z&&!!w.sheenRoughnessMap,qt=!!w.specularMap,Gt=!!w.specularColorMap,re=!!w.specularIntensityMap,k=Tt&&!!w.transmissionMap,ct=Tt&&!!w.thicknessMap,j=!!w.gradientMap,J=!!w.alphaMap,ft=w.alphaTest>0,dt=!!w.alphaHash,Nt=!!w.extensions;let me=Bi;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(me=a.toneMapping);const Te={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:Xt,fragmentShader:X,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:ot,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:It,batchingColor:It&&H._colorsTexture!==null,instancing:bt,instancingColor:bt&&H.instanceColor!==null,instancingMorph:bt&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?a.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:In,alphaToCoverage:!!w.alphaToCoverage,map:At,matcap:Et,envMap:Ot,envMapMode:Ot&&V.mapping,envMapCubeUVHeight:F,aoMap:I,lightMap:we,bumpMap:Vt,normalMap:Wt,displacementMap:u&&wt,emissiveMap:ne,normalMapObjectSpace:Wt&&w.normalMapType===Wc,normalMapTangentSpace:Wt&&w.normalMapType===kl,metalnessMap:Dt,roughnessMap:R,anisotropy:b,anisotropyMap:ht,clearcoat:G,clearcoatMap:gt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:st,dispersion:K,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:zt,sheenRoughnessMap:_t,specularMap:qt,specularColorMap:Gt,specularIntensityMap:re,transmission:Tt,transmissionMap:k,thicknessMap:ct,gradientMap:j,opaque:w.transparent===!1&&w.blending===yn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:dt,combine:w.combine,mapUv:At&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:we&&v(w.lightMap.channel),bumpMapUv:Vt&&v(w.bumpMap.channel),normalMapUv:Wt&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:ne&&v(w.emissiveMap.channel),metalnessMapUv:Dt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:qt&&v(w.specularMap.channel),specularColorMapUv:Gt&&v(w.specularColorMap.channel),specularIntensityMapUv:re&&v(w.specularIntensityMap.channel),transmissionMapUv:k&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Wt||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(At||J),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:mt,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:St,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:me,decodeVideoTexture:At&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ee,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)S.push(D),S.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(S,w),x(S,w),S.push(a.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),w.push(r.mask)}function y(w){const S=g[w.type];let D;if(S){const O=ii[S];D=xh.clone(O.uniforms)}else D=w.uniforms;return D}function C(w,S){let D;for(let O=0,H=h.length;O<H;O++){const q=h[O];if(q.cacheKey===S){D=q,++D.usedTimes;break}}return D===void 0&&(D=new kp(a,S,w,s),h.push(D)),D}function T(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function Fp(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Bp(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function qr(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Yr(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,f,g,v,m){let p=a[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},a[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function r(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Bp),i.length>1&&i.sort(u||qr),n.length>1&&n.sort(u||qr)}function h(){for(let d=t,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function Op(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new Yr,a.set(i,[o])):n>=s.length?(o=new Yr,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function Gp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new $t};break;case"SpotLight":e={position:new B,direction:new B,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new B,halfWidth:new B,halfHeight:new B};break}return a[t.id]=e,e}}}function Hp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Vp=0;function Wp(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function $p(a){const t=new Gp,e=Hp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const n=new B,s=new pe,o=new pe;function r(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,x=0,y=0,C=0,T=0,A=0;c.sort(Wp);for(let w=0,S=c.length;w<S;w++){const D=c[w],O=D.color,H=D.intensity,q=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(D.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(D.sh.coefficients[z],H);A++}else if(D.isDirectionalLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=D.shadow.matrix,M++}i.directional[f]=z,f++}else if(D.isSpotLight){const z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(O).multiplyScalar(H),z.distance=q,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,i.spot[v]=z;const V=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,V.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[v]=V.matrix,D.castShadow){const F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=Y,y++}v++}else if(D.isRectAreaLight){const z=t.get(D);z.color.copy(O).multiplyScalar(H),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=z,m++}else if(D.isPointLight){const z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){const V=D.shadow,F=e.get(D);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=z,g++}else if(D.isHemisphereLight){const z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(H),z.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[p]=z,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,i.version=Vp++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(x.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:i}}function Zr(a){const t=new $p(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Xp(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new Zr(a),t.set(n,[r])):s>=o.length?(r=new Zr(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class jp extends Un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qp extends Un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zp=`uniform sampler2D shadow_pass;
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
}`;function Kp(a,t,e){let i=new Oo;const n=new jt,s=new jt,o=new ge,r=new jp({depthPacking:Vc}),l=new qp,c={},h=e.maxTextureSize,d={[Gi]:ze,[ze]:Gi,[ee]:ee},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Yp,fragmentShader:Zp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new L(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=a.getRenderTarget(),S=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),O=a.state;O.setBlending(Fi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=p!==mi&&this.type===mi,q=p===mi&&this.type!==mi;for(let Y=0,z=T.length;Y<z;Y++){const V=T[Y],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);const et=F.getFrameExtents();if(n.multiply(et),s.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/et.x),n.x=s.x*et.x,F.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/et.y),n.y=s.y*et.y,F.mapSize.y=s.y)),F.map===null||H===!0||q===!0){const pt=this.type!==mi?{minFilter:$e,magFilter:$e}:{};F.map!==null&&F.map.dispose(),F.map=new sn(n.x,n.y,pt),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}a.setRenderTarget(F.map),a.clear();const rt=F.getViewportCount();for(let pt=0;pt<rt;pt++){const St=F.getViewport(pt);o.set(s.x*St.x,s.y*St.y,s.x*St.z,s.y*St.w),O.viewport(o),F.updateMatrices(V,pt),i=F.getFrustum(),y(A,P,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===mi&&M(F,P),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(w,S,D)};function M(T,A){const P=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sn(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(A,null,P,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(A,null,P,f,v,null)}function x(T,A,P,w){let S=null;const D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?l:r,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=S.uuid,H=A.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let Y=q[H];Y===void 0&&(Y=S.clone(),q[H]=Y,A.addEventListener("dispose",C)),S=Y}if(S.visible=A.visible,S.wireframe=A.wireframe,w===mi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=a.properties.get(S);O.light=P}return S}function y(T,A,P,w,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===mi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const H=t.update(T),q=T.material;if(Array.isArray(q)){const Y=H.groups;for(let z=0,V=Y.length;z<V;z++){const F=Y[z],et=q[F.materialIndex];if(et&&et.visible){const rt=x(T,et,w,S);T.onBeforeShadow(a,T,A,P,H,rt,F),a.renderBufferDirect(P,null,H,rt,T,F),T.onAfterShadow(a,T,A,P,H,rt,F)}}}else if(q.visible){const Y=x(T,q,w,S);T.onBeforeShadow(a,T,A,P,H,Y,null),a.renderBufferDirect(P,null,H,Y,T,null),T.onAfterShadow(a,T,A,P,H,Y,null)}}const O=T.children;for(let H=0,q=O.length;H<q;H++)y(O[H],A,P,w,S)}function C(T){T.target.removeEventListener("dispose",C);for(const P in c){const w=c[P],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const Jp={[$a]:Xa,[ja]:Za,[qa]:Ka,[En]:Ya,[Xa]:$a,[Za]:ja,[Ka]:qa,[Ya]:En};function Qp(a,t){function e(){let k=!1;const ct=new ge;let j=null;const J=new ge(0,0,0,0);return{setMask:function(ft){j!==ft&&!k&&(a.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){k=ft},setClear:function(ft,dt,Nt,me,Te){Te===!0&&(ft*=me,dt*=me,Nt*=me),ct.set(ft,dt,Nt,me),J.equals(ct)===!1&&(a.clearColor(ft,dt,Nt,me),J.copy(ct))},reset:function(){k=!1,j=null,J.set(-1,0,0,0)}}}function i(){let k=!1,ct=!1,j=null,J=null,ft=null;return{setReversed:function(dt){if(ct!==dt){const Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const me=ft;ft=null,this.setClear(me)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?it(a.DEPTH_TEST):mt(a.DEPTH_TEST)},setMask:function(dt){j!==dt&&!k&&(a.depthMask(dt),j=dt)},setFunc:function(dt){if(ct&&(dt=Jp[dt]),J!==dt){switch(dt){case $a:a.depthFunc(a.NEVER);break;case Xa:a.depthFunc(a.ALWAYS);break;case ja:a.depthFunc(a.LESS);break;case En:a.depthFunc(a.LEQUAL);break;case qa:a.depthFunc(a.EQUAL);break;case Ya:a.depthFunc(a.GEQUAL);break;case Za:a.depthFunc(a.GREATER);break;case Ka:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=dt}},setLocked:function(dt){k=dt},setClear:function(dt){ft!==dt&&(ct&&(dt=1-dt),a.clearDepth(dt),ft=dt)},reset:function(){k=!1,j=null,J=null,ft=null,ct=!1}}}function n(){let k=!1,ct=null,j=null,J=null,ft=null,dt=null,Nt=null,me=null,Te=null;return{setTest:function(ie){k||(ie?it(a.STENCIL_TEST):mt(a.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!k&&(a.stencilMask(ie),ct=ie)},setFunc:function(ie,Xe,li){(j!==ie||J!==Xe||ft!==li)&&(a.stencilFunc(ie,Xe,li),j=ie,J=Xe,ft=li)},setOp:function(ie,Xe,li){(dt!==ie||Nt!==Xe||me!==li)&&(a.stencilOp(ie,Xe,li),dt=ie,Nt=Xe,me=li)},setLocked:function(ie){k=ie},setClear:function(ie){Te!==ie&&(a.clearStencil(ie),Te=ie)},reset:function(){k=!1,ct=null,j=null,J=null,ft=null,dt=null,Nt=null,me=null,Te=null}}}const s=new e,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,C=null,T=null,A=new $t(0,0,0),P=0,w=!1,S=null,D=null,O=null,H=null,q=null;const Y=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const F=a.getParameter(a.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=V>=2);let et=null,rt={};const pt=a.getParameter(a.SCISSOR_BOX),St=a.getParameter(a.VIEWPORT),Xt=new ge().fromArray(pt),X=new ge().fromArray(St);function Q(k,ct,j,J){const ft=new Uint8Array(4),dt=a.createTexture();a.bindTexture(k,dt),a.texParameteri(k,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(k,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Nt=0;Nt<j;Nt++)k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY?a.texImage3D(ct,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ft):a.texImage2D(ct+Nt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ft);return dt}const ot={};ot[a.TEXTURE_2D]=Q(a.TEXTURE_2D,a.TEXTURE_2D,1),ot[a.TEXTURE_CUBE_MAP]=Q(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[a.TEXTURE_2D_ARRAY]=Q(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ot[a.TEXTURE_3D]=Q(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),it(a.DEPTH_TEST),o.setFunc(En),Vt(!1),Wt(tr),it(a.CULL_FACE),I(Fi);function it(k){h[k]!==!0&&(a.enable(k),h[k]=!0)}function mt(k){h[k]!==!1&&(a.disable(k),h[k]=!1)}function bt(k,ct){return d[k]!==ct?(a.bindFramebuffer(k,ct),d[k]=ct,k===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=ct),k===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=ct),!0):!1}function It(k,ct){let j=f,J=!1;if(k){j=u.get(ct),j===void 0&&(j=[],u.set(ct,j));const ft=k.textures;if(j.length!==ft.length||j[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Nt=ft.length;dt<Nt;dt++)j[dt]=a.COLOR_ATTACHMENT0+dt;j.length=ft.length,J=!0}}else j[0]!==a.BACK&&(j[0]=a.BACK,J=!0);J&&a.drawBuffers(j)}function At(k){return g!==k?(a.useProgram(k),g=k,!0):!1}const Et={[Ji]:a.FUNC_ADD,[gc]:a.FUNC_SUBTRACT,[vc]:a.FUNC_REVERSE_SUBTRACT};Et[_c]=a.MIN,Et[xc]=a.MAX;const Ot={[Mc]:a.ZERO,[yc]:a.ONE,[Sc]:a.SRC_COLOR,[Va]:a.SRC_ALPHA,[Ac]:a.SRC_ALPHA_SATURATE,[Tc]:a.DST_COLOR,[wc]:a.DST_ALPHA,[bc]:a.ONE_MINUS_SRC_COLOR,[Wa]:a.ONE_MINUS_SRC_ALPHA,[Cc]:a.ONE_MINUS_DST_COLOR,[Ec]:a.ONE_MINUS_DST_ALPHA,[Rc]:a.CONSTANT_COLOR,[Pc]:a.ONE_MINUS_CONSTANT_COLOR,[Dc]:a.CONSTANT_ALPHA,[Lc]:a.ONE_MINUS_CONSTANT_ALPHA};function I(k,ct,j,J,ft,dt,Nt,me,Te,ie){if(k===Fi){v===!0&&(mt(a.BLEND),v=!1);return}if(v===!1&&(it(a.BLEND),v=!0),k!==mc){if(k!==m||ie!==w){if((p!==Ji||y!==Ji)&&(a.blendEquation(a.FUNC_ADD),p=Ji,y=Ji),ie)switch(k){case yn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case er:a.blendFunc(a.ONE,a.ONE);break;case ir:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case nr:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case yn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case er:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case ir:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case nr:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,x=null,C=null,T=null,A.set(0,0,0),P=0,m=k,w=ie}return}ft=ft||ct,dt=dt||j,Nt=Nt||J,(ct!==p||ft!==y)&&(a.blendEquationSeparate(Et[ct],Et[ft]),p=ct,y=ft),(j!==M||J!==x||dt!==C||Nt!==T)&&(a.blendFuncSeparate(Ot[j],Ot[J],Ot[dt],Ot[Nt]),M=j,x=J,C=dt,T=Nt),(me.equals(A)===!1||Te!==P)&&(a.blendColor(me.r,me.g,me.b,Te),A.copy(me),P=Te),m=k,w=!1}function we(k,ct){k.side===ee?mt(a.CULL_FACE):it(a.CULL_FACE);let j=k.side===ze;ct&&(j=!j),Vt(j),k.blending===yn&&k.transparent===!1?I(Fi):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const J=k.stencilWrite;r.setTest(J),J&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?it(a.SAMPLE_ALPHA_TO_COVERAGE):mt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(k){S!==k&&(k?a.frontFace(a.CW):a.frontFace(a.CCW),S=k)}function Wt(k){k!==fc?(it(a.CULL_FACE),k!==D&&(k===tr?a.cullFace(a.BACK):k===pc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):mt(a.CULL_FACE),D=k}function wt(k){k!==O&&(z&&a.lineWidth(k),O=k)}function ne(k,ct,j){k?(it(a.POLYGON_OFFSET_FILL),(H!==ct||q!==j)&&(a.polygonOffset(ct,j),H=ct,q=j)):mt(a.POLYGON_OFFSET_FILL)}function Dt(k){k?it(a.SCISSOR_TEST):mt(a.SCISSOR_TEST)}function R(k){k===void 0&&(k=a.TEXTURE0+Y-1),et!==k&&(a.activeTexture(k),et=k)}function b(k,ct,j){j===void 0&&(et===null?j=a.TEXTURE0+Y-1:j=et);let J=rt[j];J===void 0&&(J={type:void 0,texture:void 0},rt[j]=J),(J.type!==k||J.texture!==ct)&&(et!==j&&(a.activeTexture(j),et=j),a.bindTexture(k,ct||ot[k]),J.type=k,J.texture=ct)}function G(){const k=rt[et];k!==void 0&&k.type!==void 0&&(a.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{a.compressedTexImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{a.texSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{a.texSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(){try{a.texStorage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{a.texStorage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{a.texImage2D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{a.texImage3D.apply(a,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(k){Xt.equals(k)===!1&&(a.scissor(k.x,k.y,k.z,k.w),Xt.copy(k))}function _t(k){X.equals(k)===!1&&(a.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function qt(k,ct){let j=c.get(ct);j===void 0&&(j=new WeakMap,c.set(ct,j));let J=j.get(k);J===void 0&&(J=a.getUniformBlockIndex(ct,k.name),j.set(k,J))}function Gt(k,ct){const J=c.get(ct).get(k);l.get(ct)!==J&&(a.uniformBlockBinding(ct,J,k.__bindingPointIndex),l.set(ct,J))}function re(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},et=null,rt={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,x=null,y=null,C=null,T=null,A=new $t(0,0,0),P=0,w=!1,S=null,D=null,O=null,H=null,q=null,Xt.set(0,0,a.canvas.width,a.canvas.height),X.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:it,disable:mt,bindFramebuffer:bt,drawBuffers:It,useProgram:At,setBlending:I,setMaterial:we,setFlipSided:Vt,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:ne,setScissorTest:Dt,activeTexture:R,bindTexture:b,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:vt,texImage3D:kt,updateUBOMapping:qt,uniformBlockBinding:Gt,texStorage2D:Zt,texStorage3D:st,texSubImage2D:Z,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:zt,viewport:_t,reset:re}}function Kr(a,t,e,i){const n=tm(i);switch(e){case Tl:return a*t;case Al:return a*t;case Rl:return a*t*2;case Pl:return a*t/n.components*n.byteLength;case No:return a*t/n.components*n.byteLength;case Dl:return a*t*2/n.components*n.byteLength;case Fo:return a*t*2/n.components*n.byteLength;case Cl:return a*t*3/n.components*n.byteLength;case ti:return a*t*4/n.components*n.byteLength;case Bo:return a*t*4/n.components*n.byteLength;case Fs:case Bs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Os:case Gs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case io:case so:return Math.max(a,16)*Math.max(t,8)/4;case eo:case no:return Math.max(a,8)*Math.max(t,8)/2;case ao:case oo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ro:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Hs:case bo:case wo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Ll:case Eo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case To:case Co:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tm(a){switch(a){case wi:case bl:return{byteLength:1,components:1};case Jn:case wl:case ts:return{byteLength:2,components:1};case zo:case Uo:return{byteLength:2,components:4};case nn:case Io:case xi:return{byteLength:4,components:1};case El:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function em(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Xs("canvas")}function v(R,b,G){let K=1;const tt=Dt(R);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(K*tt.width),Tt=Math.floor(K*tt.height);d===void 0&&(d=g(Z,Tt));const ht=b?g(Z,Tt):d;return ht.width=Z,ht.height=Tt,ht.getContext("2d").drawImage(R,0,0,Z,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Tt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){a.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(R,b,G,K,tt=!1){if(R!==null){if(a[R]!==void 0)return a[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=b;if(b===a.RED&&(G===a.FLOAT&&(Z=a.R32F),G===a.HALF_FLOAT&&(Z=a.R16F),G===a.UNSIGNED_BYTE&&(Z=a.R8)),b===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.R8UI),G===a.UNSIGNED_SHORT&&(Z=a.R16UI),G===a.UNSIGNED_INT&&(Z=a.R32UI),G===a.BYTE&&(Z=a.R8I),G===a.SHORT&&(Z=a.R16I),G===a.INT&&(Z=a.R32I)),b===a.RG&&(G===a.FLOAT&&(Z=a.RG32F),G===a.HALF_FLOAT&&(Z=a.RG16F),G===a.UNSIGNED_BYTE&&(Z=a.RG8)),b===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RG8UI),G===a.UNSIGNED_SHORT&&(Z=a.RG16UI),G===a.UNSIGNED_INT&&(Z=a.RG32UI),G===a.BYTE&&(Z=a.RG8I),G===a.SHORT&&(Z=a.RG16I),G===a.INT&&(Z=a.RG32I)),b===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RGB8UI),G===a.UNSIGNED_SHORT&&(Z=a.RGB16UI),G===a.UNSIGNED_INT&&(Z=a.RGB32UI),G===a.BYTE&&(Z=a.RGB8I),G===a.SHORT&&(Z=a.RGB16I),G===a.INT&&(Z=a.RGB32I)),b===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(Z=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(Z=a.RGBA16UI),G===a.UNSIGNED_INT&&(Z=a.RGBA32UI),G===a.BYTE&&(Z=a.RGBA8I),G===a.SHORT&&(Z=a.RGBA16I),G===a.INT&&(Z=a.RGBA32I)),b===a.RGB&&G===a.UNSIGNED_INT_5_9_9_9_REV&&(Z=a.RGB9_E5),b===a.RGBA){const Tt=tt?ea:Kt.getTransfer(K);G===a.FLOAT&&(Z=a.RGBA32F),G===a.HALF_FLOAT&&(Z=a.RGBA16F),G===a.UNSIGNED_BYTE&&(Z=Tt===se?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(Z=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(Z=a.RGB5_A1)}return(Z===a.R16F||Z===a.R32F||Z===a.RG16F||Z===a.RG32F||Z===a.RGBA16F||Z===a.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,b){let G;return R?b===null||b===nn||b===An?G=a.DEPTH24_STENCIL8:b===xi?G=a.DEPTH32F_STENCIL8:b===Jn&&(G=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===nn||b===An?G=a.DEPTH_COMPONENT24:b===xi?G=a.DEPTH_COMPONENT32F:b===Jn&&(G=a.DEPTH_COMPONENT16),G}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==Qe?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){const b=R.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),S(b)}function P(R){const b=i.get(R);if(b.__webglInit===void 0)return;const G=R.source,K=u.get(G);if(K){const tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(R),Object.keys(K).length===0&&u.delete(G)}i.remove(R)}function w(R){const b=i.get(R);a.deleteTexture(b.__webglTexture);const G=R.source,K=u.get(G);delete K[b.__cacheKey],o.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)a.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else a.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)a.deleteFramebuffer(b.__webglFramebuffer[K]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=R.textures;for(let K=0,tt=G.length;K<tt;K++){const Z=i.get(G[K]);Z.__webglTexture&&(a.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(R)}let D=0;function O(){D=0}function H(){const R=D;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),D+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Y(R,b){const G=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,R,b);return}}e.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+b)}function z(R,b){const G=i.get(R);if(R.version>0&&G.__version!==R.version){X(G,R,b);return}e.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+b)}function V(R,b){const G=i.get(R);if(R.version>0&&G.__version!==R.version){X(G,R,b);return}e.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+b)}function F(R,b){const G=i.get(R);if(R.version>0&&G.__version!==R.version){Q(G,R,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+b)}const et={[Kn]:a.REPEAT,[_i]:a.CLAMP_TO_EDGE,[to]:a.MIRRORED_REPEAT},rt={[$e]:a.NEAREST,[Gc]:a.NEAREST_MIPMAP_NEAREST,[rs]:a.NEAREST_MIPMAP_LINEAR,[Qe]:a.LINEAR,[oa]:a.LINEAR_MIPMAP_NEAREST,[Ui]:a.LINEAR_MIPMAP_LINEAR},pt={[$c]:a.NEVER,[Kc]:a.ALWAYS,[Xc]:a.LESS,[Il]:a.LEQUAL,[jc]:a.EQUAL,[Zc]:a.GEQUAL,[qc]:a.GREATER,[Yc]:a.NOTEQUAL};function St(R,b){if(b.type===xi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qe||b.magFilter===oa||b.magFilter===rs||b.magFilter===Ui||b.minFilter===Qe||b.minFilter===oa||b.minFilter===rs||b.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,et[b.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,et[b.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,et[b.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,rt[b.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==rs&&b.minFilter!==Ui||b.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");a.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let tt=u.get(K);tt===void 0&&(tt={},u.set(K,tt));const Z=q(b);if(Z!==R.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[Z].usedTimes++;const Tt=tt[R.__cacheKey];Tt!==void 0&&(tt[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(b)),R.__cacheKey=Z,R.__webglTexture=tt[Z].texture}return G}function X(R,b,G){let K=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=a.TEXTURE_3D);const tt=Xt(R,b),Z=b.source;e.bindTexture(K,R.__webglTexture,a.TEXTURE0+G);const Tt=i.get(Z);if(Z.version!==Tt.__version||tt===!0){e.activeTexture(a.TEXTURE0+G);const ht=Kt.getPrimaries(Kt.workingColorSpace),gt=b.colorSpace===gi?null:Kt.getPrimaries(b.colorSpace),Zt=b.colorSpace===gi||ht===gt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let st=v(b.image,!1,n.maxTextureSize);st=ne(b,st);const vt=s.convert(b.format,b.colorSpace),kt=s.convert(b.type);let zt=x(b.internalFormat,vt,kt,b.colorSpace,b.isVideoTexture);St(K,b);let _t;const qt=b.mipmaps,Gt=b.isVideoTexture!==!0,re=Tt.__version===void 0||tt===!0,k=Z.dataReady,ct=C(b,st);if(b.isDepthTexture)zt=y(b.format===Rn,b.type),re&&(Gt?e.texStorage2D(a.TEXTURE_2D,1,zt,st.width,st.height):e.texImage2D(a.TEXTURE_2D,0,zt,st.width,st.height,0,vt,kt,null));else if(b.isDataTexture)if(qt.length>0){Gt&&re&&e.texStorage2D(a.TEXTURE_2D,ct,zt,qt[0].width,qt[0].height);for(let j=0,J=qt.length;j<J;j++)_t=qt[j],Gt?k&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,_t.width,_t.height,vt,kt,_t.data):e.texImage2D(a.TEXTURE_2D,j,zt,_t.width,_t.height,0,vt,kt,_t.data);b.generateMipmaps=!1}else Gt?(re&&e.texStorage2D(a.TEXTURE_2D,ct,zt,st.width,st.height),k&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,st.width,st.height,vt,kt,st.data)):e.texImage2D(a.TEXTURE_2D,0,zt,st.width,st.height,0,vt,kt,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ct,zt,qt[0].width,qt[0].height,st.depth);for(let j=0,J=qt.length;j<J;j++)if(_t=qt[j],b.format!==ti)if(vt!==null)if(Gt){if(k)if(b.layerUpdates.size>0){const ft=Kr(_t.width,_t.height,b.format,b.type);for(const dt of b.layerUpdates){const Nt=_t.data.subarray(dt*ft/_t.data.BYTES_PER_ELEMENT,(dt+1)*ft/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,dt,_t.width,_t.height,1,vt,Nt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,st.depth,vt,_t.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,j,zt,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?k&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,j,0,0,0,_t.width,_t.height,st.depth,vt,kt,_t.data):e.texImage3D(a.TEXTURE_2D_ARRAY,j,zt,_t.width,_t.height,st.depth,0,vt,kt,_t.data)}else{Gt&&re&&e.texStorage2D(a.TEXTURE_2D,ct,zt,qt[0].width,qt[0].height);for(let j=0,J=qt.length;j<J;j++)_t=qt[j],b.format!==ti?vt!==null?Gt?k&&e.compressedTexSubImage2D(a.TEXTURE_2D,j,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(a.TEXTURE_2D,j,zt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?k&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,_t.width,_t.height,vt,kt,_t.data):e.texImage2D(a.TEXTURE_2D,j,zt,_t.width,_t.height,0,vt,kt,_t.data)}else if(b.isDataArrayTexture)if(Gt){if(re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ct,zt,st.width,st.height,st.depth),k)if(b.layerUpdates.size>0){const j=Kr(st.width,st.height,b.format,b.type);for(const J of b.layerUpdates){const ft=st.data.subarray(J*j/st.data.BYTES_PER_ELEMENT,(J+1)*j/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,vt,kt,ft)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,kt,st.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,zt,st.width,st.height,st.depth,0,vt,kt,st.data);else if(b.isData3DTexture)Gt?(re&&e.texStorage3D(a.TEXTURE_3D,ct,zt,st.width,st.height,st.depth),k&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,kt,st.data)):e.texImage3D(a.TEXTURE_3D,0,zt,st.width,st.height,st.depth,0,vt,kt,st.data);else if(b.isFramebufferTexture){if(re)if(Gt)e.texStorage2D(a.TEXTURE_2D,ct,zt,st.width,st.height);else{let j=st.width,J=st.height;for(let ft=0;ft<ct;ft++)e.texImage2D(a.TEXTURE_2D,ft,zt,j,J,0,vt,kt,null),j>>=1,J>>=1}}else if(qt.length>0){if(Gt&&re){const j=Dt(qt[0]);e.texStorage2D(a.TEXTURE_2D,ct,zt,j.width,j.height)}for(let j=0,J=qt.length;j<J;j++)_t=qt[j],Gt?k&&e.texSubImage2D(a.TEXTURE_2D,j,0,0,vt,kt,_t):e.texImage2D(a.TEXTURE_2D,j,zt,vt,kt,_t);b.generateMipmaps=!1}else if(Gt){if(re){const j=Dt(st);e.texStorage2D(a.TEXTURE_2D,ct,zt,j.width,j.height)}k&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,vt,kt,st)}else e.texImage2D(a.TEXTURE_2D,0,zt,vt,kt,st);m(b)&&p(K),Tt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,G){if(b.image.length!==6)return;const K=Xt(R,b),tt=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+G);const Z=i.get(tt);if(tt.version!==Z.__version||K===!0){e.activeTexture(a.TEXTURE0+G);const Tt=Kt.getPrimaries(Kt.workingColorSpace),ht=b.colorSpace===gi?null:Kt.getPrimaries(b.colorSpace),gt=b.colorSpace===gi||Tt===ht?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!Zt&&!st?vt[J]=v(b.image[J],!0,n.maxCubemapSize):vt[J]=st?b.image[J].image:b.image[J],vt[J]=ne(b,vt[J]);const kt=vt[0],zt=s.convert(b.format,b.colorSpace),_t=s.convert(b.type),qt=x(b.internalFormat,zt,_t,b.colorSpace),Gt=b.isVideoTexture!==!0,re=Z.__version===void 0||K===!0,k=tt.dataReady;let ct=C(b,kt);St(a.TEXTURE_CUBE_MAP,b);let j;if(Zt){Gt&&re&&e.texStorage2D(a.TEXTURE_CUBE_MAP,ct,qt,kt.width,kt.height);for(let J=0;J<6;J++){j=vt[J].mipmaps;for(let ft=0;ft<j.length;ft++){const dt=j[ft];b.format!==ti?zt!==null?Gt?k&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,dt.width,dt.height,zt,dt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,qt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?k&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,dt.width,dt.height,zt,_t,dt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,qt,dt.width,dt.height,0,zt,_t,dt.data)}}}else{if(j=b.mipmaps,Gt&&re){j.length>0&&ct++;const J=Dt(vt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,ct,qt,J.width,J.height)}for(let J=0;J<6;J++)if(st){Gt?k&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,zt,_t,vt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,vt[J].width,vt[J].height,0,zt,_t,vt[J].data);for(let ft=0;ft<j.length;ft++){const Nt=j[ft].image[J].image;Gt?k&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Nt.width,Nt.height,zt,_t,Nt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,qt,Nt.width,Nt.height,0,zt,_t,Nt.data)}}else{Gt?k&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,_t,vt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,zt,_t,vt[J]);for(let ft=0;ft<j.length;ft++){const dt=j[ft];Gt?k&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,zt,_t,dt.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,qt,zt,_t,dt.image[J])}}}m(b)&&p(a.TEXTURE_CUBE_MAP),Z.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ot(R,b,G,K,tt,Z){const Tt=s.convert(G.format,G.colorSpace),ht=s.convert(G.type),gt=x(G.internalFormat,Tt,ht,G.colorSpace),Zt=i.get(b),st=i.get(G);if(st.__renderTarget=b,!Zt.__hasExternalTextures){const vt=Math.max(1,b.width>>Z),kt=Math.max(1,b.height>>Z);tt===a.TEXTURE_3D||tt===a.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,gt,vt,kt,b.depth,0,Tt,ht,null):e.texImage2D(tt,Z,gt,vt,kt,0,Tt,ht,null)}e.bindFramebuffer(a.FRAMEBUFFER,R),Wt(b)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,tt,st.__webglTexture,0,Vt(b)):(tt===a.TEXTURE_2D||tt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,tt,st.__webglTexture,Z),e.bindFramebuffer(a.FRAMEBUFFER,null)}function it(R,b,G){if(a.bindRenderbuffer(a.RENDERBUFFER,R),b.depthBuffer){const K=b.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Z=y(b.stencilBuffer,tt),Tt=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ht=Vt(b);Wt(b)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ht,Z,b.width,b.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ht,Z,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,Z,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Tt,a.RENDERBUFFER,R)}else{const K=b.textures;for(let tt=0;tt<K.length;tt++){const Z=K[tt],Tt=s.convert(Z.format,Z.colorSpace),ht=s.convert(Z.type),gt=x(Z.internalFormat,Tt,ht,Z.colorSpace),Zt=Vt(b);G&&Wt(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Zt,gt,b.width,b.height):Wt(b)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Zt,gt,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,gt,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function mt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const tt=K.__webglTexture,Z=Vt(b);if(b.depthTexture.format===Sn)Wt(b)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,tt,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Rn)Wt(b)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,tt,0,Z):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function bt(R){const b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");mt(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=a.createRenderbuffer(),it(b.__webglDepthbuffer[K],R,!1);else{const tt=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Z),a.framebufferRenderbuffer(a.FRAMEBUFFER,tt,a.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),it(b.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,tt),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,tt)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function It(R,b,G){const K=i.get(R);b!==void 0&&ot(K.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&bt(R)}function At(R){const b=R.texture,G=i.get(R),K=i.get(b);R.addEventListener("dispose",A);const tt=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=b.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let gt=0;gt<b.mipmaps.length;gt++)G.__webglFramebuffer[ht][gt]=a.createFramebuffer()}else G.__webglFramebuffer[ht]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)G.__webglFramebuffer[ht]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(Tt)for(let ht=0,gt=tt.length;ht<gt;ht++){const Zt=i.get(tt[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=a.createTexture(),o.memory.textures++)}if(R.samples>0&&Wt(R)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];G.__webglColorRenderbuffer[ht]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);const Zt=s.convert(gt.format,gt.colorSpace),st=s.convert(gt.type),vt=x(gt.internalFormat,Zt,st,gt.colorSpace,R.isXRRenderTarget===!0),kt=Vt(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,kt,vt,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ht,a.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),it(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Z){e.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),St(a.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)ot(G.__webglFramebuffer[ht][gt],R,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else ot(G.__webglFramebuffer[ht],R,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,gt=tt.length;ht<gt;ht++){const Zt=tt[ht],st=i.get(Zt);e.bindTexture(a.TEXTURE_2D,st.__webglTexture),St(a.TEXTURE_2D,Zt),ot(G.__webglFramebuffer,R,Zt,a.COLOR_ATTACHMENT0+ht,a.TEXTURE_2D,0),m(Zt)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let ht=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),St(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)ot(G.__webglFramebuffer[gt],R,b,a.COLOR_ATTACHMENT0,ht,gt);else ot(G.__webglFramebuffer,R,b,a.COLOR_ATTACHMENT0,ht,0);m(b)&&p(ht),e.unbindTexture()}R.depthBuffer&&bt(R)}function Et(R){const b=R.textures;for(let G=0,K=b.length;G<K;G++){const tt=b[G];if(m(tt)){const Z=M(R),Tt=i.get(tt).__webglTexture;e.bindTexture(Z,Tt),p(Z),e.unbindTexture()}}}const Ot=[],I=[];function we(R){if(R.samples>0){if(Wt(R)===!1){const b=R.textures,G=R.width,K=R.height;let tt=a.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Tt=i.get(R),ht=b.length>1;if(ht)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=a.STENCIL_BUFFER_BIT)),ht){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const Zt=i.get(b[gt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Zt,0)}a.blitFramebuffer(0,0,G,K,0,0,G,K,tt,a.NEAREST),l===!0&&(Ot.length=0,I.length=0,Ot.push(a.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ot.push(Z),I.push(Z),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,I)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,Tt.__webglColorRenderbuffer[gt]);const Zt=i.get(b[gt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Tt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,Zt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(n.maxSamples,R.samples)}function Wt(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ne(R,b){const G=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==In&&G!==gi&&(Kt.getTransfer(G)===se?(K!==ti||tt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=It,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Wt}function im(a,t){function e(i,n=gi){let s;const o=Kt.getTransfer(n);if(i===wi)return a.UNSIGNED_BYTE;if(i===zo)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return a.UNSIGNED_SHORT_5_5_5_1;if(i===El)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===bl)return a.BYTE;if(i===wl)return a.SHORT;if(i===Jn)return a.UNSIGNED_SHORT;if(i===Io)return a.INT;if(i===nn)return a.UNSIGNED_INT;if(i===xi)return a.FLOAT;if(i===ts)return a.HALF_FLOAT;if(i===Tl)return a.ALPHA;if(i===Cl)return a.RGB;if(i===ti)return a.RGBA;if(i===Al)return a.LUMINANCE;if(i===Rl)return a.LUMINANCE_ALPHA;if(i===Sn)return a.DEPTH_COMPONENT;if(i===Rn)return a.DEPTH_STENCIL;if(i===Pl)return a.RED;if(i===No)return a.RED_INTEGER;if(i===Dl)return a.RG;if(i===Fo)return a.RG_INTEGER;if(i===Bo)return a.RGBA_INTEGER;if(i===Fs||i===Bs||i===Os||i===Gs)if(o===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===io||i===no||i===so)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===oo||i===ro)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ao||i===oo)return o===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ro)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===_o||i===xo||i===Mo||i===yo||i===So)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ho)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_o)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yo)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hs||i===bo||i===wo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Hs)return o===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Eo||i===To||i===Co)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Eo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===An?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}class nm extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sm={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const am=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,om=`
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

}`;class rm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Pe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Hi({vertexShader:am,fragmentShader:om,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lm extends zn{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new rm,m=e.getContextAttributes();let p=null,M=null;const x=[],y=[],C=new jt;let T=null;const A=new Ve;A.viewport=new ge;const P=new Ve;P.viewport=new ge;const w=[A,P],S=new nm;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=x[X];return Q===void 0&&(Q=new za,x[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=x[X];return Q===void 0&&(Q=new za,x[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=x[X];return Q===void 0&&(Q=new za,x[X]=Q),Q.getHandSpace()};function H(X){const Q=y.indexOf(X.inputSource);if(Q===-1)return;const ot=x[Q];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||o),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",Y);for(let X=0;X<x.length;X++){const Q=y[X];Q!==null&&(y[X]=null,x[X].disconnect(Q))}D=null,O=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,M=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",q),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),n.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ot=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Rn:Sn,ot=m.stencil?An:nn);const mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(mt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:ti,type:wi,depthTexture:new ql(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),Xt.setContext(n),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(X){for(let Q=0;Q<X.removed.length;Q++){const ot=X.removed[Q],it=y.indexOf(ot);it>=0&&(y[it]=null,x[it].disconnect(ot))}for(let Q=0;Q<X.added.length;Q++){const ot=X.added[Q];let it=y.indexOf(ot);if(it===-1){for(let bt=0;bt<x.length;bt++)if(bt>=y.length){y.push(ot),it=bt;break}else if(y[bt]===null){y[bt]=ot,it=bt;break}if(it===-1)break}const mt=x[it];mt&&mt.connect(ot)}}const z=new B,V=new B;function F(X,Q,ot){z.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(ot.matrixWorld);const it=z.distanceTo(V),mt=Q.projectionMatrix.elements,bt=ot.projectionMatrix.elements,It=mt[14]/(mt[10]-1),At=mt[14]/(mt[10]+1),Et=(mt[9]+1)/mt[5],Ot=(mt[9]-1)/mt[5],I=(mt[8]-1)/mt[0],we=(bt[8]+1)/bt[0],Vt=It*I,Wt=It*we,wt=it/(-I+we),ne=wt*-I;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ne),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Dt=It+wt,R=At+wt,b=Vt-ne,G=Wt+(it-ne),K=Et*At/R*Dt,tt=Ot*At/R*Dt;X.projectionMatrix.makePerspective(b,G,K,tt,Dt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let Q=X.near,ot=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),S.near=P.near=A.near=Q,S.far=P.far=A.far=ot,(D!==S.near||O!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,O=S.far),A.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,S.layers.mask=A.layers.mask|P.layers.mask;const it=X.parent,mt=S.cameras;et(S,it);for(let bt=0;bt<mt.length;bt++)et(mt[bt],it);mt.length===2?F(S,A,P):S.projectionMatrix.copy(A.projectionMatrix),rt(X,S,it)};function rt(X,Q,ot){ot===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ao*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let pt=null;function St(X,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;ot.length!==S.cameras.length&&(S.cameras.length=0,it=!0);for(let bt=0;bt<ot.length;bt++){const It=ot[bt];let At=null;if(f!==null)At=f.getViewport(It);else{const Ot=d.getViewSubImage(u,It);At=Ot.viewport,bt===0&&(t.setRenderTargetTextures(M,Ot.colorTexture,u.ignoreDepthValues?void 0:Ot.depthStencilTexture),t.setRenderTarget(M))}let Et=w[bt];Et===void 0&&(Et=new Ve,Et.layers.enable(bt),Et.viewport=new ge,w[bt]=Et),Et.matrix.fromArray(It.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(It.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(At.x,At.y,At.width,At.height),bt===0&&(S.matrix.copy(Et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),it===!0&&S.cameras.push(Et)}const mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")){const bt=d.getDepthInformation(ot[0]);bt&&bt.isValid&&bt.texture&&v.init(t,bt,n.renderState)}}for(let ot=0;ot<x.length;ot++){const it=y[ot],mt=x[ot];it!==null&&mt!==void 0&&mt.update(it,Q,c||o)}pt&&pt(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Xt=new Xl;Xt.setAnimationLoop(St),this.setAnimationLoop=function(X){pt=X},this.dispose=function(){}}}const Yi=new ri,cm=new pe;function hm(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vl(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,y=M.envMapRotation;x&&(m.envMap.value=x,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Yi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function dm(a,t,e,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;i.uniformBlockBinding(M,y)}function c(M,x){let y=n[M.id];y===void 0&&(g(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",m));const C=x.program;i.updateUBOMapping(M,C);const T=t.render.frame;s[M.id]!==T&&(u(M),s[M.id]=T)}function h(M){const x=d();M.__bindingPointIndex=x;const y=a.createBuffer(),C=M.__size,T=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,y),a.bufferData(a.UNIFORM_BUFFER,C,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<r;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=n[M.id],y=M.uniforms,C=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let T=0,A=y.length;T<A;T++){const P=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=P.length;w<S;w++){const D=P[w];if(f(D,T,w,C)===!0){const O=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let Y=0;Y<H.length;Y++){const z=H[Y],V=v(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,a.bufferSubData(a.UNIFORM_BUFFER,O+q,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,q),q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,O,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(M,x,y,C){const T=M.value,A=x+"_"+y;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){const x=M.uniforms;let y=0;const C=16;for(let A=0,P=x.length;A<P;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,D=w.length;S<D;S++){const O=w[S],H=Array.isArray(O.value)?O.value:[O.value];for(let q=0,Y=H.length;q<Y;q++){const z=H[q],V=v(z),F=y%C,et=F%V.boundary,rt=F+et;y+=et,rt!==0&&C-rt<V.storage&&(y+=C-rt),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=V.storage}}}const T=y%C;return T>0&&(y+=C-T),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),a.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const M in n)a.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class um{constructor(t={}){const{canvas:e=Qc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Bi,this.toneMappingExposure=1;const y=this;let C=!1,T=0,A=0,P=null,w=-1,S=null;const D=new ge,O=new ge;let H=null;const q=new $t(0);let Y=0,z=e.width,V=e.height,F=1,et=null,rt=null;const pt=new ge(0,0,z,V),St=new ge(0,0,z,V);let Xt=!1;const X=new Oo;let Q=!1,ot=!1;const it=new pe,mt=new pe,bt=new B,It=new ge,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Ot(){return P===null?F:1}let I=i;function we(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){const U="webgl2";if(I=we(U,E),I===null)throw we(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Wt,wt,ne,Dt,R,b,G,K,tt,Z,Tt,ht,gt,Zt,st,vt,kt,zt,_t,qt,Gt,re,k;function ct(){Vt=new vf(I),Vt.init(),Gt=new im(I,Vt),Wt=new df(I,Vt,t,Gt),wt=new Qp(I,Vt),Wt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),ne=new Mf(I),Dt=new Fp,R=new em(I,Vt,wt,Dt,Wt,Gt,ne),b=new ff(y),G=new gf(y),K=new Th(I),re=new cf(I,K),tt=new _f(I,K,ne,re),Z=new Sf(I,tt,K,ne),zt=new yf(I,Wt,R),st=new uf(Dt),Tt=new Np(y,b,G,Vt,Wt,re,st),ht=new hm(y,Dt),gt=new Op,Zt=new Xp(Vt),kt=new lf(y,b,G,wt,Z,f,l),vt=new Kp(y,Z,Wt),k=new dm(I,ne,Wt,wt),_t=new hf(I,Vt,ne),qt=new xf(I,Vt,ne),ne.programs=Tt.programs,y.capabilities=Wt,y.extensions=Vt,y.properties=Dt,y.renderLists=gt,y.shadowMap=vt,y.state=wt,y.info=ne}ct();const j=new lm(y,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(z,V,!1))},this.getSize=function(E){return E.set(z,V)},this.setSize=function(E,U,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,V=U,e.width=Math.floor(E*F),e.height=Math.floor(U*F),W===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(z*F,V*F).floor()},this.setDrawingBufferSize=function(E,U,W){z=E,V=U,F=W,e.width=Math.floor(E*W),e.height=Math.floor(U*W),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,U,W,$){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,U,W,$),wt.viewport(D.copy(pt).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(St)},this.setScissor=function(E,U,W,$){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,U,W,$),wt.scissor(O.copy(St).multiplyScalar(F).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){wt.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,U=!0,W=!0){let $=0;if(E){let N=!1;if(P!==null){const at=P.texture.format;N=at===Bo||at===Fo||at===No}if(N){const at=P.texture.type,ut=at===wi||at===nn||at===Jn||at===An||at===zo||at===Uo,xt=kt.getClearColor(),Mt=kt.getClearAlpha(),Ut=xt.r,Ft=xt.g,yt=xt.b;ut?(g[0]=Ut,g[1]=Ft,g[2]=yt,g[3]=Mt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ut,v[1]=Ft,v[2]=yt,v[3]=Mt,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}U&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),Zt.dispose(),Dt.dispose(),b.dispose(),G.dispose(),Z.dispose(),re.dispose(),k.dispose(),Tt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Xo),j.removeEventListener("sessionend",jo),Vi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=ne.autoReset,U=vt.enabled,W=vt.autoUpdate,$=vt.needsUpdate,N=vt.type;ct(),ne.autoReset=E,vt.enabled=U,vt.autoUpdate=W,vt.needsUpdate=$,vt.type=N}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nt(E){const U=E.target;U.removeEventListener("dispose",Nt),me(U)}function me(E){Te(E),Dt.remove(E)}function Te(E){const U=Dt.get(E).programs;U!==void 0&&(U.forEach(function(W){Tt.releaseProgram(W)}),E.isShaderMaterial&&Tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,$,N,at){U===null&&(U=At);const ut=N.isMesh&&N.matrixWorld.determinant()<0,xt=lc(E,U,W,$,N);wt.setMaterial($,ut);let Mt=W.index,Ut=1;if($.wireframe===!0){if(Mt=tt.getWireframeAttribute(W),Mt===void 0)return;Ut=2}const Ft=W.drawRange,yt=W.attributes.position;let Jt=Ft.start*Ut,le=(Ft.start+Ft.count)*Ut;at!==null&&(Jt=Math.max(Jt,at.start*Ut),le=Math.min(le,(at.start+at.count)*Ut)),Mt!==null?(Jt=Math.max(Jt,0),le=Math.min(le,Mt.count)):yt!=null&&(Jt=Math.max(Jt,0),le=Math.min(le,yt.count));const de=le-Jt;if(de<0||de===1/0)return;re.setup(N,$,xt,W,Mt);let Le,Qt=_t;if(Mt!==null&&(Le=K.get(Mt),Qt=qt,Qt.setIndex(Le)),N.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*Ot()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(N.isLine){let Ct=$.linewidth;Ct===void 0&&(Ct=1),wt.setLineWidth(Ct*Ot()),N.isLineSegments?Qt.setMode(I.LINES):N.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else N.isPoints?Qt.setMode(I.POINTS):N.isSprite&&Qt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ct=N._multiDrawStarts,ci=N._multiDrawCounts,te=N._multiDrawCount,je=Mt?K.get(Mt).bytesPerElement:1,an=Dt.get($).currentProgram.getUniforms();for(let Ue=0;Ue<te;Ue++)an.setValue(I,"_gl_DrawID",Ue),Qt.render(Ct[Ue]/je,ci[Ue])}else if(N.isInstancedMesh)Qt.renderInstances(Jt,de,N.count);else if(W.isInstancedBufferGeometry){const Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ci=Math.min(W.instanceCount,Ct);Qt.renderInstances(Jt,de,ci)}else Qt.render(Jt,de)};function ie(E,U,W){E.transparent===!0&&E.side===ee&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,os(E,U,W),E.side=Gi,E.needsUpdate=!0,os(E,U,W),E.side=ee):os(E,U,W)}this.compile=function(E,U,W=null){W===null&&(W=E),p=Zt.get(W),p.init(U),x.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==W&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const $=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const at=N.material;if(at)if(Array.isArray(at))for(let ut=0;ut<at.length;ut++){const xt=at[ut];ie(xt,W,N),$.add(xt)}else ie(at,W,N),$.add(at)}),x.pop(),p=null,$},this.compileAsync=function(E,U,W=null){const $=this.compile(E,U,W);return new Promise(N=>{function at(){if($.forEach(function(ut){Dt.get(ut).currentProgram.isReady()&&$.delete(ut)}),$.size===0){N(E);return}setTimeout(at,10)}Vt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Xe=null;function li(E){Xe&&Xe(E)}function Xo(){Vi.stop()}function jo(){Vi.start()}const Vi=new Xl;Vi.setAnimationLoop(li),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Xe=E,j.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},j.addEventListener("sessionstart",Xo),j.addEventListener("sessionend",jo),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(U),U=j.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,P),p=Zt.get(E,x.length),p.init(U),x.push(p),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(mt),ot=this.localClippingEnabled,Q=st.init(this.clippingPlanes,ot),m=gt.get(E,M.length),m.init(),M.push(m),j.enabled===!0&&j.isPresenting===!0){const at=y.xr.getDepthSensingMesh();at!==null&&aa(at,U,-1/0,y.sortObjects)}aa(E,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(et,rt),Et=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Et&&kt.addToRenderList(m,E),this.info.render.frame++,Q===!0&&st.beginShadows();const W=p.state.shadowsArray;vt.render(W,E,U),Q===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const at=U.cameras;if(N.length>0)for(let ut=0,xt=at.length;ut<xt;ut++){const Mt=at[ut];Yo($,N,E,Mt)}Et&&kt.render(E);for(let ut=0,xt=at.length;ut<xt;ut++){const Mt=at[ut];qo(m,E,Mt,Mt.viewport)}}else N.length>0&&Yo($,N,E,U),Et&&kt.render(E),qo(m,E,U);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,U),re.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],Q===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function aa(E,U,W,$){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){$&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(mt);const ut=Z.update(E),xt=E.material;xt.visible&&m.push(E,ut,xt,W,It.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const ut=Z.update(E),xt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),It.copy(ut.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(mt)),Array.isArray(xt)){const Mt=ut.groups;for(let Ut=0,Ft=Mt.length;Ut<Ft;Ut++){const yt=Mt[Ut],Jt=xt[yt.materialIndex];Jt&&Jt.visible&&m.push(E,ut,Jt,W,It.z,yt)}}else xt.visible&&m.push(E,ut,xt,W,It.z,null)}}const at=E.children;for(let ut=0,xt=at.length;ut<xt;ut++)aa(at[ut],U,W,$)}function qo(E,U,W,$){const N=E.opaque,at=E.transmissive,ut=E.transparent;p.setupLightsView(W),Q===!0&&st.setGlobalState(y.clippingPlanes,W),$&&wt.viewport(D.copy($)),N.length>0&&as(N,U,W),at.length>0&&as(at,U,W),ut.length>0&&as(ut,U,W),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Yo(E,U,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new sn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?ts:wi,minFilter:Ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const at=p.state.transmissionRenderTarget[$.id],ut=$.viewport||D;at.setSize(ut.z,ut.w);const xt=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(q),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),Et&&kt.render(W);const Mt=y.toneMapping;y.toneMapping=Bi;const Ut=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Q===!0&&st.setGlobalState(y.clippingPlanes,$),as(E,W,$),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let yt=0,Jt=U.length;yt<Jt;yt++){const le=U[yt],de=le.object,Le=le.geometry,Qt=le.material,Ct=le.group;if(Qt.side===ee&&de.layers.test($.layers)){const ci=Qt.side;Qt.side=ze,Qt.needsUpdate=!0,Zo(de,W,$,Le,Qt,Ct),Qt.side=ci,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}y.setRenderTarget(xt),y.setClearColor(q,Y),Ut!==void 0&&($.viewport=Ut),y.toneMapping=Mt}function as(E,U,W){const $=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=E.length;N<at;N++){const ut=E[N],xt=ut.object,Mt=ut.geometry,Ut=$===null?ut.material:$,Ft=ut.group;xt.layers.test(W.layers)&&Zo(xt,U,W,Mt,Ut,Ft)}}function Zo(E,U,W,$,N,at){E.onBeforeRender(y,U,W,$,N,at),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(y,U,W,$,E,at),N.transparent===!0&&N.side===ee&&N.forceSinglePass===!1?(N.side=ze,N.needsUpdate=!0,y.renderBufferDirect(W,U,$,N,E,at),N.side=Gi,N.needsUpdate=!0,y.renderBufferDirect(W,U,$,N,E,at),N.side=ee):y.renderBufferDirect(W,U,$,N,E,at),E.onAfterRender(y,U,W,$,N,at)}function os(E,U,W){U.isScene!==!0&&(U=At);const $=Dt.get(E),N=p.state.lights,at=p.state.shadowsArray,ut=N.state.version,xt=Tt.getParameters(E,N.state,at,U,W),Mt=Tt.getProgramCacheKey(xt);let Ut=$.programs;$.environment=E.isMeshStandardMaterial?U.environment:null,$.fog=U.fog,$.envMap=(E.isMeshStandardMaterial?G:b).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",Nt),Ut=new Map,$.programs=Ut);let Ft=Ut.get(Mt);if(Ft!==void 0){if($.currentProgram===Ft&&$.lightsStateVersion===ut)return Jo(E,xt),Ft}else xt.uniforms=Tt.getUniforms(E),E.onBeforeCompile(xt,y),Ft=Tt.acquireProgram(xt,Mt),Ut.set(Mt,Ft),$.uniforms=xt.uniforms;const yt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(yt.clippingPlanes=st.uniform),Jo(E,xt),$.needsLights=hc(E),$.lightsStateVersion=ut,$.needsLights&&(yt.ambientLightColor.value=N.state.ambient,yt.lightProbe.value=N.state.probe,yt.directionalLights.value=N.state.directional,yt.directionalLightShadows.value=N.state.directionalShadow,yt.spotLights.value=N.state.spot,yt.spotLightShadows.value=N.state.spotShadow,yt.rectAreaLights.value=N.state.rectArea,yt.ltc_1.value=N.state.rectAreaLTC1,yt.ltc_2.value=N.state.rectAreaLTC2,yt.pointLights.value=N.state.point,yt.pointLightShadows.value=N.state.pointShadow,yt.hemisphereLights.value=N.state.hemi,yt.directionalShadowMap.value=N.state.directionalShadowMap,yt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,yt.spotShadowMap.value=N.state.spotShadowMap,yt.spotLightMatrix.value=N.state.spotLightMatrix,yt.spotLightMap.value=N.state.spotLightMap,yt.pointShadowMap.value=N.state.pointShadowMap,yt.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=Ft,$.uniformsList=null,Ft}function Ko(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Jo(E,U){const W=Dt.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function lc(E,U,W,$,N){U.isScene!==!0&&(U=At),R.resetTextureUnits();const at=U.fog,ut=$.isMeshStandardMaterial?U.environment:null,xt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:In,Mt=($.isMeshStandardMaterial?G:b).get($.envMap||ut),Ut=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ft=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),yt=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,le=!!W.morphAttributes.color;let de=Bi;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=y.toneMapping);const Le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=Le!==void 0?Le.length:0,Ct=Dt.get($),ci=p.state.lights;if(Q===!0&&(ot===!0||E!==S)){const Ge=E===S&&$.id===w;st.setState($,E,Ge)}let te=!1;$.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==ci.state.version||Ct.outputColorSpace!==xt||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==Mt||$.fog===!0&&Ct.fog!==at||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Ut||Ct.vertexTangents!==Ft||Ct.morphTargets!==yt||Ct.morphNormals!==Jt||Ct.morphColors!==le||Ct.toneMapping!==de||Ct.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Ct.__version=$.version);let je=Ct.currentProgram;te===!0&&(je=os($,U,N));let an=!1,Ue=!1,Fn=!1;const ue=je.getUniforms(),ei=Ct.uniforms;if(wt.useProgram(je.program)&&(an=!0,Ue=!0,Fn=!0),$.id!==w&&(w=$.id,Ue=!0),an||S!==E){wt.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),eh(it),ih(it),ue.setValue(I,"projectionMatrix",it)):ue.setValue(I,"projectionMatrix",E.projectionMatrix),ue.setValue(I,"viewMatrix",E.matrixWorldInverse);const Ti=ue.map.cameraPosition;Ti!==void 0&&Ti.setValue(I,bt.setFromMatrixPosition(E.matrixWorld)),Wt.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ue.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ue=!0,Fn=!0)}if(N.isSkinnedMesh){ue.setOptional(I,N,"bindMatrix"),ue.setOptional(I,N,"bindMatrixInverse");const Ge=N.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ue.setValue(I,"boneTexture",Ge.boneTexture,R))}N.isBatchedMesh&&(ue.setOptional(I,N,"batchingTexture"),ue.setValue(I,"batchingTexture",N._matricesTexture,R),ue.setOptional(I,N,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",N._indirectTexture,R),ue.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",N._colorsTexture,R));const Bn=W.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&zt.update(N,W,je),(Ue||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,ue.setValue(I,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ei.envMap.value=Mt,ei.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&U.environment!==null&&(ei.envMapIntensity.value=U.environmentIntensity),Ue&&(ue.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&cc(ei,Fn),at&&$.fog===!0&&ht.refreshFogUniforms(ei,at),ht.refreshMaterialUniforms(ei,$,F,V,p.state.transmissionRenderTarget[E.id]),Vs.upload(I,Ko(Ct),ei,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vs.upload(I,Ko(Ct),ei,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ue.setValue(I,"center",N.center),ue.setValue(I,"modelViewMatrix",N.modelViewMatrix),ue.setValue(I,"normalMatrix",N.normalMatrix),ue.setValue(I,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ge=$.uniformsGroups;for(let Ti=0,Ci=Ge.length;Ti<Ci;Ti++){const Qo=Ge[Ti];k.update(Qo,je),k.bind(Qo,je)}}return je}function cc(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function hc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,W){Dt.get(E.texture).__webglTexture=U,Dt.get(E.depthTexture).__webglTexture=W;const $=Dt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const W=Dt.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,W=0){P=E,T=U,A=W;let $=!0,N=null,at=!1,ut=!1;if(E){const Mt=Dt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Mt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Mt.__hasExternalTextures)R.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const yt=E.depthTexture;if(Mt.__boundDepthTexture!==yt){if(yt!==null&&Dt.has(yt)&&(E.width!==yt.image.width||E.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ut=!0);const Ft=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][W]:N=Ft[U],at=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[W]:N=Ft,D.copy(E.viewport),O.copy(E.scissor),H=E.scissorTest}else D.copy(pt).multiplyScalar(F).floor(),O.copy(St).multiplyScalar(F).floor(),H=Xt;if(wt.bindFramebuffer(I.FRAMEBUFFER,N)&&$&&wt.drawBuffers(E,N),wt.viewport(D),wt.scissor(O),wt.setScissorTest(H),at){const Mt=Dt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,W)}else if(ut){const Mt=Dt.get(E.texture),Ut=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.__webglTexture,W||0,Ut)}w=-1},this.readRenderTargetPixels=function(E,U,W,$,N,at,ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){wt.bindFramebuffer(I.FRAMEBUFFER,xt);try{const Mt=E.texture,Ut=Mt.format,Ft=Mt.type;if(!Wt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-$&&W>=0&&W<=E.height-N&&I.readPixels(U,W,$,N,Gt.convert(Ut),Gt.convert(Ft),at)}finally{const Mt=P!==null?Dt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,$,N,at,ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){const Mt=E.texture,Ut=Mt.format,Ft=Mt.type;if(!Wt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-$&&W>=0&&W<=E.height-N){wt.bindFramebuffer(I.FRAMEBUFFER,xt);const yt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,yt),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(U,W,$,N,Gt.convert(Ut),Gt.convert(Ft),0);const Jt=P!==null?Dt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Jt);const le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await th(I,le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,yt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(yt),I.deleteSync(le),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,W=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-W),N=Math.floor(E.image.width*$),at=Math.floor(E.image.height*$),ut=U!==null?U.x:0,xt=U!==null?U.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,ut,xt,N,at),wt.unbindTexture()},this.copyTextureToTexture=function(E,U,W=null,$=null,N=0){E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,W=null);let at,ut,xt,Mt,Ut,Ft,yt,Jt,le;const de=E.isCompressedTexture?E.mipmaps[N]:E.image;W!==null?(at=W.max.x-W.min.x,ut=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Mt=W.min.x,Ut=W.min.y,Ft=W.isBox3?W.min.z:0):(at=de.width,ut=de.height,xt=de.depth||1,Mt=0,Ut=0,Ft=0),$!==null?(yt=$.x,Jt=$.y,le=$.z):(yt=0,Jt=0,le=0);const Le=Gt.convert(U.format),Qt=Gt.convert(U.type);let Ct;U.isData3DTexture?(R.setTexture3D(U,0),Ct=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ct=I.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ct=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const ci=I.getParameter(I.UNPACK_ROW_LENGTH),te=I.getParameter(I.UNPACK_IMAGE_HEIGHT),je=I.getParameter(I.UNPACK_SKIP_PIXELS),an=I.getParameter(I.UNPACK_SKIP_ROWS),Ue=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,de.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Mt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft);const Fn=E.isDataArrayTexture||E.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const ei=Dt.get(E),Bn=Dt.get(U),Ge=Dt.get(ei.__renderTarget),Ti=Dt.get(Bn.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Ge.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Ci=0;Ci<xt;Ci++)Fn&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(E).__webglTexture,N,Ft+Ci),E.isDepthTexture?(ue&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,N,le+Ci),I.blitFramebuffer(Mt,Ut,at,ut,yt,Jt,at,ut,I.DEPTH_BUFFER_BIT,I.NEAREST)):ue?I.copyTexSubImage3D(Ct,N,yt,Jt,le+Ci,Mt,Ut,at,ut):I.copyTexSubImage2D(Ct,N,yt,Jt,le+Ci,Mt,Ut,at,ut);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ue?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ct,N,yt,Jt,le,at,ut,xt,Le,Qt,de.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,N,yt,Jt,le,at,ut,xt,Le,de.data):I.texSubImage3D(Ct,N,yt,Jt,le,at,ut,xt,Le,Qt,de):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,yt,Jt,at,ut,Le,Qt,de.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,yt,Jt,de.width,de.height,Le,de.data):I.texSubImage2D(I.TEXTURE_2D,N,yt,Jt,at,ut,Le,Qt,de);I.pixelStorei(I.UNPACK_ROW_LENGTH,ci),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,te),I.pixelStorei(I.UNPACK_SKIP_PIXELS,je),I.pixelStorei(I.UNPACK_SKIP_ROWS,an),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue),N===0&&U.generateMipmaps&&I.generateMipmap(Ct),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,W=null,$=null,N=0){return E.isTexture!==!0&&(qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,W,$,N)},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,wt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Zn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Zn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fm extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ql extends Un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const js=new B,qs=new B,Jr=new pe,$n=new Fl,As=new ia,Ua=new B,Qr=new B;class Na extends be{constructor(t=new De,e=new Ql){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)js.fromBufferAttribute(e,n-1),qs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=js.distanceTo(qs);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(n),As.radius+=s,t.ray.intersectsSphere(As)===!1)return;Jr.copy(n).invert(),$n.copy(t.ray).applyMatrix4(Jr);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),x=Rs(this,t,$n,l,p,M);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Rs(this,t,$n,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Rs(this,t,$n,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Rs(this,t,$n,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Rs(a,t,e,i,n,s){const o=a.geometry.attributes.position;if(js.fromBufferAttribute(o,n),qs.fromBufferAttribute(o,s),e.distanceSqToSegment(js,qs,Ua,Qr)>i)return;Ua.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(Ua);if(!(l<t.near||l>t.far))return{distance:l,point:Qr.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}class pm extends Pe{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa extends De{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new B,h=new jt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends De{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function M(){const y=new B,C=new B;let T=0;const A=(e-t)/i;for(let P=0;P<=s;P++){const w=[],S=P/s,D=S*(e-t)+t;for(let O=0;O<=n;O++){const H=O/n,q=H*l+r,Y=Math.sin(q),z=Math.cos(q);C.x=D*Y,C.y=-S*i+m,C.z=D*z,d.push(C.x,C.y,C.z),y.set(Y,A,z).normalize(),u.push(y.x,y.y,y.z),f.push(H,1-S),w.push(g++)}v.push(w)}for(let P=0;P<n;P++)for(let w=0;w<s;w++){const S=v[w][P],D=v[w+1][P],O=v[w+1][P+1],H=v[w][P+1];(t>0||w!==0)&&(h.push(S,D,H),T+=3),(e>0||w!==s-1)&&(h.push(D,O,H),T+=3)}c.addGroup(p,T,0),p+=T}function x(y){const C=g,T=new jt,A=new B;let P=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let O=1;O<=n;O++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const D=g;for(let O=0;O<=n;O++){const q=O/n*l+r,Y=Math.cos(q),z=Math.sin(q);A.x=w*z,A.y=m*S,A.z=w*Y,d.push(A.x,A.y,A.z),u.push(0,S,0),T.x=Y*.5+.5,T.y=z*.5*S+.5,f.push(T.x,T.y),g++}for(let O=0;O<n;O++){const H=C+O,q=D+O;y===!0?h.push(q,q+1,H):h.push(q+1,q,H),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xe extends Lt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new xe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ho extends De{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const x=new B,y=new B,C=new B;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],y),f(e[T+2],C),l(x,y,C,M)}function l(M,x,y,C){const T=C+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const w=M.clone().lerp(y,P/T),S=x.clone().lerp(y,P/T),D=T-P;for(let O=0;O<=D;O++)O===0&&P===T?A[P][O]=w:A[P][O]=w.clone().lerp(S,O/D)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const S=Math.floor(w/2);w%2===0?(u(A[P][S+1]),u(A[P+1][S]),u(A[P][S])):(u(A[P][S+1]),u(A[P+1][S+1]),u(A[P+1][S]))}}function c(M){const x=new B;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(M),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const M=new B;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const y=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(y,1-C)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const x=o[M+0],y=o[M+2],C=o[M+4],T=Math.max(x,y,C),A=Math.min(x,y,C);T>.9&&A<.1&&(x<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const M=new B,x=new B,y=new B,C=new B,T=new jt,A=new jt,P=new jt;for(let w=0,S=0;w<s.length;w+=9,S+=6){M.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),C.copy(M).add(x).add(y).divideScalar(3);const D=m(C);v(T,S+0,M,D),v(A,S+2,x,D),v(P,S+4,y,D)}}function v(M,x,y,C){C<0&&M.x===1&&(o[x]=M.x-1),y.x===0&&y.z===0&&(o[x]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.vertices,t.indices,t.radius,t.details)}}class Ei extends Ho{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ei(t.radius,t.detail)}}class Dn extends De{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new B,g=new jt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,x=M,y=M+i+1,C=M+i+2,T=M+1;r.push(x,y,T),r.push(y,C,T)}}this.setIndex(r),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Vo extends De{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new B,u=new B,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const T=C/e;d.x=-t*Math.cos(n+T*s)*Math.sin(o+x*r),d.y=t*Math.cos(o+x*r),d.z=t*Math.sin(n+T*s)*Math.sin(o+x*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+y,1-x),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const x=h[p][M+1],y=h[p][M],C=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(x,y,T),(p!==i-1||l<Math.PI)&&f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Je extends De{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new B,d=new B,u=new B;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,M=(n+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yt extends Un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tc extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mm extends tc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fa=new pe,tl=new B,el=new B;class gm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(tl),el.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(el),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vm extends gm{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class il extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new vm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);const Oi=160,Ln=Oi/2,Po=.55,Do=2,Ba=1,Ys=4,Ps=5,_m=600,ec=4,xm="lego_ninjago_spinjitzu_surge_save_v1",fe={kai:{id:"kai",name:"凯 (Kai)",title:"烈焰火之忍者",element:"fire",initialSkill:"flame_slash",color:"#e63946",accentColor:"#ffb703",visorColor:"#1d1e22",weaponType:"katana",baseHp:120,baseSpeed:7.4,baseDamage:1.05,passiveName:"赤焰斗志",passiveDesc:"暴击率 +8%，火焰与连携爆伤提高 15%。",spinjitzuName:"烈焰旋风斩",spinjitzuDesc:"化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。"},jay:{id:"jay",name:"杰 (Jay)",title:"疾电雷之忍者",element:"lightning",initialSkill:"thunder_shuriken",color:"#2563eb",accentColor:"#fde047",visorColor:"#0f172a",weaponType:"nunchaku",baseHp:105,baseSpeed:8.1,baseDamage:1,passiveName:"疾电身法",passiveDesc:"基础移速 +10%，瞬步冷却缩短 15%。",spinjitzuName:"雷霆暴走旋风",spinjitzuDesc:"释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。"},zane:{id:"zane",name:"赞 (Zane)",title:"极寒冰之忍者",element:"ice",initialSkill:"frost_shuriken",color:"#f1f5f9",accentColor:"#38bdf8",visorColor:"#0ea5e9",weaponType:"shuriken",baseHp:110,baseSpeed:7.3,baseDamage:1,passiveName:"钛合金核心",passiveDesc:"自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。",spinjitzuName:"极寒冰晶旋风",spinjitzuDesc:"掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。"},cole:{id:"cole",name:"寇 (Cole)",title:"磐石土之忍者",element:"earth",initialSkill:"earth_hammer",color:"#27272a",accentColor:"#f59e0b",visorColor:"#f97316",weaponType:"scythe",baseHp:150,baseSpeed:6.9,baseDamage:1.12,passiveName:"大地体魄",passiveDesc:"初始生命 +30，重击击退效果与近战范围 +15%。",spinjitzuName:"碎岩震荡旋风",spinjitzuDesc:"厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。"},lloyd:{id:"lloyd",name:"劳埃德 (Lloyd)",title:"传奇绿色能量忍者",element:"energy",initialSkill:"green_orb",color:"#16a34a",accentColor:"#facc15",visorColor:"#14532d",weaponType:"dao",baseHp:125,baseSpeed:7.6,baseDamage:1.1,passiveName:"终极之子",passiveDesc:"全伤害 +10%，经验宝石吸取收益 +15%。",spinjitzuName:"黄金神龙旋风",spinjitzuDesc:"绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。"}},Mm=[fe.kai,fe.jay,fe.zane,fe.cole,fe.lloyd],ae={flame_slash:{id:"flame_slash",name:"烈焰斩",element:"fire",color:"#ff5722",iconLabel:"炎",description:"向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。",lv5Name:"阳炎双极斩 [黄金终阶]",lv5Description:"360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。",baseCooldown:1.15,baseDamage:26,range:4.4,projectileCount:1,tag:"近战扇形 · 灼烧"},thunder_shuriken:{id:"thunder_shuriken",name:"雷电手里剑",element:"lightning",color:"#3b82f6",iconLabel:"雷",description:"朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。",lv5Name:"天雷连锁阵 [黄金终阶]",lv5Description:"齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。",baseCooldown:.95,baseDamage:20,range:13.5,projectileCount:2,tag:"远程弹射 · 感电"},frost_shuriken:{id:"frost_shuriken",name:"寒冰飞镖",element:"ice",color:"#38bdf8",iconLabel:"冰",description:"发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。",lv5Name:"绝对零度星环 [黄金终阶]",lv5Description:"发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。",baseCooldown:1.05,baseDamage:19,range:12.5,projectileCount:3,tag:"散射控制 · 冰霜"},earth_hammer:{id:"earth_hammer",name:"大地重锤",element:"earth",color:"#d97706",iconLabel:"岩",description:"朝周围重砸引发范围地震波，击退敌群并造成高额钝击。",lv5Name:"崩山地震波 [黄金终阶]",lv5Description:"连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。",baseCooldown:1.75,baseDamage:36,range:4.8,projectileCount:1,tag:"范围重击 · 击退"},green_orb:{id:"green_orb",name:"绿能灵球",element:"energy",color:"#22c55e",iconLabel:"能",description:"生成环绕自身的绿能光球，自动穿透撞击附近敌群。",lv5Name:"神龙圣域卫星 [黄金终阶]",lv5Description:"5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。",baseCooldown:1.4,baseDamage:22,range:5.5,projectileCount:2,tag:"环绕护体 · 穿透"},cyclone_chain:{id:"cyclone_chain",name:"旋风锁链",element:"wind",color:"#10b981",iconLabel:"风",description:"挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。",lv5Name:"疾风龙卷涡流 [黄金终阶]",lv5Description:"形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。",baseCooldown:1.35,baseDamage:21,range:5.4,projectileCount:1,tag:"旋风聚怪 · 切割"},water_shield:{id:"water_shield",name:"水流护盾",element:"water",color:"#06b6d4",iconLabel:"水",description:"定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。",lv5Name:"沧海潮汐壁垒 [黄金终阶]",lv5Description:"护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。",baseCooldown:3,baseDamage:24,range:5,projectileCount:1,tag:"护盾回复 · 击退"},gold_kunai:{id:"gold_kunai",name:"黄金苦无",element:"gold",color:"#fbbf24",iconLabel:"金",description:"自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。",lv5Name:"大师神兵雨 [黄金终阶]",lv5Description:"高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。",baseCooldown:.72,baseDamage:20,range:14.5,projectileCount:2,tag:"自动锁敌 · 高暴"}},ic=Object.values(ae),kn={overload_blast:{id:"overload_blast",name:"过载爆炎",elements:["fire","lightning"],skillsHint:["flame_slash","thunder_shuriken"],color:"#ff6b35",description:"火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！",cooldown:.65,baseDamage:56,radius:4.5},superconduct_storm:{id:"superconduct_storm",name:"超导霜雷",elements:["ice","lightning"],skillsHint:["frost_shuriken","thunder_shuriken"],color:"#60a5fa",description:"冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。",cooldown:.75,baseDamage:50,radius:5},quake_pull:{id:"quake_pull",name:"聚怪震地",elements:["earth","wind"],skillsHint:["earth_hammer","cyclone_chain"],color:"#eab308",description:"疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。",cooldown:.9,baseDamage:62,radius:5.4},melt_steam:{id:"melt_steam",name:"融化蒸汽波",elements:["fire","ice"],skillsHint:["flame_slash","frost_shuriken"],color:"#fb7185",description:"极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。",cooldown:.7,baseDamage:60,radius:4.6},golden_barrage:{id:"golden_barrage",name:"黄金齐射",elements:["gold","energy"],skillsHint:["gold_kunai","green_orb"],color:"#fde047",description:"黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。",cooldown:.85,baseDamage:54,radius:6},tide_counter:{id:"tide_counter",name:"蓄浪反击",elements:["water","lightning"],skillsHint:["water_shield","thunder_shuriken"],color:"#22d3ee",description:"水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。",cooldown:.8,baseDamage:58,radius:5.5}},tn=Object.values(kn),Wo={twin_echo:{id:"twin_echo",name:"双生回响卷轴",color:"#a855f7",description:"所有武器技能冷却缩减 12%，每层额外提高触发频率。",maxStacks:3},magnet_amp:{id:"magnet_amp",name:"聚宝磁力核心",color:"#38bdf8",description:"拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。",maxStacks:3},wind_step:{id:"wind_step",name:"神行疾风步",color:"#34d399",description:"移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。",maxStacks:3},crit_art:{id:"crit_art",name:"黄金秘传剑意",color:"#facc15",description:"暴击率 +10%，暴击伤害额外 +20%。",maxStacks:3},elem_overload:{id:"elem_overload",name:"元素共鸣核心",color:"#f97316",description:"全元素伤害 +12%，且元素连携爆发伤害提升 25%。",maxStacks:3},shield_regen:{id:"shield_regen",name:"磐石护盾法阵",color:"#06b6d4",description:"护盾上限 +25，每秒自动恢复 2.5 点护盾。",maxStacks:3},spin_extend:{id:"spin_extend",name:"旋风永动秘诀",color:"#ec4899",description:"旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。",maxStacks:3},reroll_blessing:{id:"reroll_blessing",name:"吴大师的赐福",color:"#eab308",description:"立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。",maxStacks:3}},ym=Object.values(Wo),yi={gold_titan:{id:"gold_titan",name:"黄金机械泰坦",subtitle:"第5格重装机甲援护",color:"#f59e0b",description:"定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。",cooldown:11,duration:5.5},element_dragon:{id:"element_dragon",name:"四元素神龙",subtitle:"第5格空中巡航龙息",color:"#22c55e",description:"神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。",cooldown:9.5,duration:5},bounty_barrage:{id:"bounty_barrage",name:"命运赏金号炮击",subtitle:"第5格浮空战舰轰炸",color:"#ef4444",description:"呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。",cooldown:10,duration:3.5},spinjitzu_turret:{id:"spinjitzu_turret",name:"乐高旋转炮台",subtitle:"第5格自动火力矩阵",color:"#3b82f6",description:"在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。",cooldown:8.5,duration:6},wu_lantern:{id:"wu_lantern",name:"吴大师圣光灯笼",subtitle:"第5格守护与净化结界",color:"#fde047",description:"持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。",cooldown:10,duration:5}},nc=Object.values(yi),bi=[{id:"dojo_plaza",name:"旋风道场广场",subtitle:"安全起点 · 吴大师修道院",themeColor:"#f59e0b",groundColor:"#3f3b36",minX:-24,maxX:24,minZ:-24,maxZ:24,dangerLevel:1,description:"红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。"},{id:"sakura_alley",name:"樱花灯笼巷",subtitle:"北部街区 · 元素神坛所在",themeColor:"#f472b6",groundColor:"#312b38",minX:-80,maxX:80,minZ:-80,maxZ:-24,dangerLevel:2,description:"飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。"},{id:"forge_quarter",name:"凯氏铁匠坊",subtitle:"西部街区 · 炽热熔炉所在",themeColor:"#ef4444",groundColor:"#382926",minX:-80,maxX:-24,minZ:-24,maxZ:24,dangerLevel:3,description:"火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。"},{id:"bell_courtyard",name:"翡翠钟楼台",subtitle:"东部街区 · 古钟守卫所在",themeColor:"#10b981",groundColor:"#253530",minX:24,maxX:80,minZ:-24,maxZ:24,dangerLevel:3,description:"青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。"},{id:"noodle_market",name:"陈大师面馆街",subtitle:"西南街区 · 补给镖车起点",themeColor:"#fb923c",groundColor:"#3a3026",minX:-80,maxX:0,minZ:24,maxZ:80,dangerLevel:2,description:"热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。"},{id:"ninjago_harbor",name:"幻影旧港湾",subtitle:"东南街区 · 港湾灯塔所在",themeColor:"#38bdf8",groundColor:"#22313f",minX:0,maxX:80,minZ:24,maxZ:80,dangerLevel:4,description:"海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。"}],wn=[{id:"fac_altar",type:"altar_hold",name:"元素神坛净化",zoneId:"sakura_alley",zoneName:"樱花灯笼巷",x:0,z:-54,radius:7.5,target:12,duration:12,rewardDesc:"完成立刻全员回血 + 召唤援护补给卡",color:"#f472b6"},{id:"fac_cart",type:"escort_cart",name:"面条补给车护送",zoneId:"noodle_market",zoneName:"陈大师面馆街",x:-48,z:54,radius:7,target:100,duration:20,rewardDesc:"护送抵达道场南门，爆出大量 Studs 与经验块",color:"#fb923c"},{id:"fac_forge",type:"forge_purge",name:"铁匠熔炉净化",zoneId:"forge_quarter",zoneName:"凯氏铁匠坊",x:-54,z:2,radius:8,target:1,duration:30,rewardDesc:"击破熔炉守卫精英，永久强化武器伤害并掉落金币雨",color:"#ef4444"},{id:"fac_bell",type:"bell_guardian",name:"翡翠古钟充能",zoneId:"bell_courtyard",zoneName:"翡翠钟楼台",x:54,z:2,radius:7.5,target:10,duration:10,rewardDesc:"古钟鸣响震晕全场敌人，并解锁/升级第5格援护",color:"#10b981"},{id:"fac_beacon",type:"harbor_beacon",name:"旧港灯塔点火",zoneId:"ninjago_harbor",zoneName:"幻影旧港湾",x:48,z:54,radius:7.5,target:10,duration:10,rewardDesc:"点亮灯塔触发全屏赏金炮击清场并获得大量 Studs",color:"#38bdf8"}],ce={boss_samukai:{kind:"boss_samukai",name:"萨穆凯 (Samukai)",title:"血雷四臂战将",spawnTimeSec:180,baseHp:6200,speed:5.4,damage:32,radius:1.65,color:"#e2e8f0",accentColor:"#ef4444",skillsDesc:"血雷跃空砸地 · 血雷图腾减伤阵 · 全屏血雷天罚(需闪避) · 猩红雷暴狂暴"},boss_pythor:{kind:"boss_pythor",name:"派梭 (Pythor)",title:"阿纳康德莱毒王",spawnTimeSec:360,baseHp:13500,speed:5.9,damage:38,radius:1.7,color:"#7c3aed",accentColor:"#a3e635",skillsDesc:"光学隐身突袭 · 蛇族毒牙祭坛 · 白化毒王蜕变 · 大吞噬者毒蚀震波(需闪避)"},boss_garmadon:{kind:"boss_garmadon",name:"加满都魔王 (Lord Garmadon)",title:"四武器暗影霸主",spawnTimeSec:600,baseHp:26e3,speed:5.6,damage:46,radius:2,color:"#18181b",accentColor:"#a855f7",skillsDesc:"四大黄金武器共鸣 · 四元素暗影柱 · 鬼族真身觉醒 · 暗影毁灭新星(需闪避)"}},ai={enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1},Sm={standard:{name:"标准忍者",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1},hard:{name:"大师炼狱",enemyHpMult:1.45,enemyDamageMult:1.35,enemySpeedMult:1.12,spawnRateMult:1.25,studsMult:1.5},custom:{name:"自定义",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1}};function Ni(a,t){if(a!=="custom")return Sm[a];const e=t??ai,i=Math.max(.5,Math.min(3,e.enemyHpMult)),n=Math.max(.5,Math.min(3,e.enemyDamageMult)),s=Math.max(.7,Math.min(1.8,e.enemySpeedMult)),o=Math.max(.5,Math.min(2.5,e.spawnRateMult)),r=i*.32+n*.3+s*.16+o*.22,l=Math.max(.5,Math.min(2.5,Number(r.toFixed(2))));return{name:"自定义",enemyHpMult:i,enemyDamageMult:n,enemySpeedMult:s,spawnRateMult:o,studsMult:l}}const ni={hp:{id:"hp",name:"铁骨体魄",description:"每级永久增加所有忍者初始最大生命值。",maxLevel:8,baseCost:60,costStep:50,bonusPerLevel:15,unit:"HP"},attack:{id:"attack",name:"黄金武器锻造",description:"每级永久提升全技能与连携伤害倍率。",maxLevel:8,baseCost:80,costStep:65,bonusPerLevel:6,unit:"%"},magnet:{id:"magnet",name:"旋风引力场",description:"每级永久扩大经验方块与 Studs 拾取半径。",maxLevel:6,baseCost:50,costStep:45,bonusPerLevel:.75,unit:"m"},speed:{id:"speed",name:"忍者疾行术",description:"每级永久提高基础移动速度。",maxLevel:6,baseCost:70,costStep:55,bonusPerLevel:4,unit:"%"},revive:{id:"revive",name:"吴大师的不屈契约",description:"每级提供 1 次局内免费原地复活并震退周围敌人。",maxLevel:2,baseCost:300,costStep:450,bonusPerLevel:1,unit:"次"}},bm=Object.values(ni),_e={skeleton:"骷髅战士",serpentine:"蛇怪游击兵",stone_charger:"石甲冲锋怪",bone_archer:"白骨弓箭手",shadow_elite:"暗影精英",treasure_goblin:"黄金盗宝骷髅",blood_totem:"血雷图腾",fang_altar:"蛇族毒牙祭坛",shadow_pillar:"暗影共鸣柱",boss_samukai:"萨穆凯 (Samukai)",boss_pythor:"派梭 (Pythor)",boss_garmadon:"加满都魔王 (Lord Garmadon)"},sc={sfxVolume:.7,bgmVolume:.45,showDamageNumbers:!0,screenShake:!0,cameraDistance:1,quality:"high",showTouchControls:"auto",flowDirectorEnabled:!0,cinematicsEnabled:!0},Oa=["intro_kai","intro_jay","intro_zane","intro_cole","intro_lloyd","boss_samukai","boss_pythor","boss_garmadon","victory_kai","victory_jay","victory_zane","victory_cole","victory_lloyd"],oi={dojo_plaza:{x:0,z:14},sakura_alley:{x:0,z:-43},forge_quarter:{x:-45,z:2},bell_courtyard:{x:45,z:2},noodle_market:{x:-38,z:50},ninjago_harbor:{x:42,z:46}};function Xn(a,t,e=0){const i=fe[a],n=oi[t]??oi.dojo_plaza;return{slotId:`intro_${a}`,kind:"intro",label:`${i.name.split(" ")[0]} · 出场`,badge:"英雄登场 · SPINJITZU",title:i.name,subtitle:`${i.title} · ${i.spinjitzuName}`,accentColor:i.accentColor,ninjaId:a,defaultZoneId:t,defaultPos:{...n},fallbackFile:"intro_default",startPreset:{yaw:.52+e,pitch:.14,distance:9.2,heightOffset:1.05,lateralOffset:-.6,actorFacing:.18,pose:"spinjitzu"},endPreset:{yaw:-.22+e,pitch:.18,distance:4.9,heightOffset:1.15,lateralOffset:.35,actorFacing:0,pose:"dash"}}}function jn(a,t){const e=fe[a],i=oi[t]??oi.dojo_plaza;return{slotId:`victory_${a}`,kind:"victory",label:`${e.name.split(" ")[0]} · 胜利`,badge:"决战凯旋 · VICTORY",title:`${e.name} 守护幻影忍者城！`,subtitle:`${e.title} · 旋风电涌终极胜利`,accentColor:"#fbbf24",ninjaId:a,defaultZoneId:t,defaultPos:{...i},fallbackFile:"victory_default",startPreset:{yaw:-.65,pitch:.16,distance:5.4,heightOffset:1.1,lateralOffset:.4,actorFacing:.1,pose:"victory"},endPreset:{yaw:.15,pitch:.24,distance:7.4,heightOffset:1.45,lateralOffset:0,actorFacing:0,pose:"victory"}}}const Ee={intro_kai:Xn("kai","forge_quarter",0),intro_jay:Xn("jay","noodle_market",.12),intro_zane:Xn("zane","ninjago_harbor",-.15),intro_cole:Xn("cole","bell_courtyard",.1),intro_lloyd:Xn("lloyd","dojo_plaza",0),boss_samukai:{slotId:"boss_samukai",kind:"boss_intro",label:"萨穆凯 · Boss登场",badge:"警告 · 阶段霸主降临",title:ce.boss_samukai.name,subtitle:`${ce.boss_samukai.title} · ${ce.boss_samukai.skillsDesc}`,accentColor:"#ef4444",bossKind:"boss_samukai",defaultZoneId:"forge_quarter",defaultPos:{...oi.forge_quarter},startPreset:{yaw:.65,pitch:.08,distance:8.6,heightOffset:1.25,lateralOffset:.4,actorFacing:.2,pose:"boss_roar"},endPreset:{yaw:-.18,pitch:.05,distance:5.4,heightOffset:1.6,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_pythor:{slotId:"boss_pythor",kind:"boss_intro",label:"派梭 · Boss登场",badge:"警告 · 蛇怪统帅突袭",title:ce.boss_pythor.name,subtitle:`${ce.boss_pythor.title} · ${ce.boss_pythor.skillsDesc}`,accentColor:"#a855f7",bossKind:"boss_pythor",defaultZoneId:"sakura_alley",defaultPos:{...oi.sakura_alley},startPreset:{yaw:-.7,pitch:.1,distance:8.8,heightOffset:1.35,lateralOffset:-.5,actorFacing:-.25,pose:"boss_roar"},endPreset:{yaw:.12,pitch:.06,distance:5.5,heightOffset:1.65,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},boss_garmadon:{slotId:"boss_garmadon",kind:"boss_intro",label:"加满都 · 终极Boss",badge:"终极决战 · 暗影四臂降临",title:ce.boss_garmadon.name,subtitle:`${ce.boss_garmadon.title} · ${ce.boss_garmadon.skillsDesc}`,accentColor:"#c084fc",bossKind:"boss_garmadon",defaultZoneId:"dojo_plaza",defaultPos:{...oi.dojo_plaza},startPreset:{yaw:.45,pitch:.04,distance:9.8,heightOffset:1.45,lateralOffset:0,actorFacing:.1,pose:"boss_roar"},endPreset:{yaw:.02,pitch:.03,distance:5.9,heightOffset:1.85,lateralOffset:0,actorFacing:0,pose:"boss_roar"}},victory_kai:jn("kai","dojo_plaza"),victory_jay:jn("jay","dojo_plaza"),victory_zane:jn("zane","ninjago_harbor"),victory_cole:jn("cole","bell_courtyard"),victory_lloyd:jn("lloyd","sakura_alley")},Ds={studs:0,talents:{hp:0,attack:0,magnet:0,speed:0,revive:0},customDifficulty:{...ai},records:{boss_10m:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},endless:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0}}};function Lo(a,t){const e=ni[a];return e.baseCost+t*e.costStep}const nt={C3:130.81,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},nl=[nt.E5,0,nt.G5,nt.E5,nt.D5,nt.C5,nt.D5,0,nt.A4,nt.C5,nt.D5,nt.E5,nt.G5,0,nt.E5,nt.D5,nt.C5,nt.D5,nt.E5,nt.G5,nt.A5,0,nt.G5,nt.E5,nt.D5,nt.E5,nt.C5,nt.A4,nt.G4,0,nt.A4,nt.C5],wm=[nt.C3,0,0,0,nt.G3,0,0,0,nt.A3,0,0,0,nt.G3,0,nt.A3,0,nt.C3,0,0,0,nt.A3,0,0,0,nt.G3,0,0,0,nt.C3,0,nt.G3,0];class Em{constructor(){_(this,"ctx",null);_(this,"compressor",null);_(this,"sfxGain",null);_(this,"bgmGain",null);_(this,"noiseBuffer",null);_(this,"sfxVolume",.7);_(this,"bgmVolume",.45);_(this,"paused",!1);_(this,"bgmRunning",!1);_(this,"bgmTimerId",null);_(this,"bgmStep",0);_(this,"nextNoteTime",0);_(this,"lowHpWarningActive",!1);_(this,"lowHpTimerId",null);_(this,"lastSfxTime",{});_(this,"disposed",!1);_(this,"handleFirstInteraction",()=>{this.ensureContext()});typeof window<"u"&&(window.addEventListener("pointerdown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("keydown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("touchstart",this.handleFirstInteraction,{passive:!0}))}applySettings(t){this.sfxVolume=Math.max(0,Math.min(1,t.sfxVolume)),this.bgmVolume=Math.max(0,Math.min(1,t.bgmVolume)),this.syncGains()}setPaused(t){this.paused=t,this.syncGains(),t?this.stopHeartbeatTimer():this.lowHpWarningActive&&this.startHeartbeatTimer()}setLowHpWarning(t){this.lowHpWarningActive!==t&&(this.lowHpWarningActive=t,t&&!this.paused&&!this.disposed?this.startHeartbeatTimer():this.stopHeartbeatTimer())}startBgm(){if(this.disposed||this.bgmRunning)return;this.bgmRunning=!0;const t=this.ensureContext();t&&(this.nextNoteTime=t.currentTime+.05),this.bgmTimerId=window.setInterval(()=>this.scheduleBgmLookahead(),50)}stopBgm(){this.bgmRunning=!1,this.bgmTimerId!==null&&(window.clearInterval(this.bgmTimerId),this.bgmTimerId=null)}playSfx(t){if(this.disposed||this.sfxVolume<=.005)return;const e=this.ensureContext();if(!e||!this.sfxGain)return;e.state==="suspended"&&e.resume();const i=performance.now(),n=this.getThrottleMs(t);if(n>0){const o=this.lastSfxTime[t]??0;if(i-o<n)return;this.lastSfxTime[t]=i}const s=e.currentTime;switch(t){case"brick_break":this.playBrickBreak(e,s);break;case"stud_pickup":this.playStudPickup(e,s);break;case"xp_pickup":this.playXpPickup(e,s);break;case"hit":this.playHit(e,s,!1);break;case"crit":this.playHit(e,s,!0);break;case"synergy":this.playSynergy(e,s);break;case"dash":this.playDash(e,s);break;case"spinjitzu":this.playSpinjitzu(e,s);break;case"levelup":this.playLevelUp(e,s);break;case"upgrade_pick":this.playUpgradePick(e,s);break;case"boss_spawn":this.playBossSpawn(e,s);break;case"facility_start":this.playFacilityStart(e,s);break;case"facility_done":this.playFacilityDone(e,s);break;case"hurt":this.playHurt(e,s);break;case"shield_hit":this.playShieldHit(e,s);break;case"revive":this.playRevive(e,s);break;case"second_wind":this.playSecondWind(e,s);break;case"magnet_pickup":this.playMagnetPickup(e,s);break;case"heal_pickup":this.playHealPickup(e,s);break;case"frenzy_pickup":this.playFrenzyPickup(e,s);break;case"tide_warn":this.playTideWarn(e,s);break;case"goblin_spawn":this.playGoblinSpawn(e,s);break;case"dodge_warn":this.playDodgeWarn(e,s);break;case"blood_thunder":this.playBloodThunder(e,s);break;case"perfect_dodge":this.playPerfectDodge(e,s);break;case"totem_break":this.playTotemBreak(e,s);break;case"boss_transform":this.playBossTransform(e,s);break;case"samukai_leap":this.playSamukaiLeap(e,s);break;case"samukai_charge":this.playSamukaiCharge(e,s);break;case"samukai_slash":this.playSamukaiSlash(e,s);break;case"pythor_stealth":this.playPythorStealth(e,s);break;case"pythor_ambush":this.playPythorAmbush(e,s);break;case"pythor_venom":this.playPythorVenom(e,s);break;case"pythor_devourer":this.playPythorDevourer(e,s);break;case"garmadon_fire":this.playGarmadonFire(e,s);break;case"garmadon_lightning":this.playGarmadonLightning(e,s);break;case"garmadon_ice":this.playGarmadonIce(e,s);break;case"garmadon_earth":this.playGarmadonEarth(e,s);break;case"garmadon_whirl":this.playGarmadonWhirl(e,s);break;case"garmadon_nova":this.playGarmadonNova(e,s);break;case"victory":this.playVictory(e,s);break;case"gameover":this.playGameOver(e,s);break;case"ui_click":default:this.playUiClick(e,s);break}}dispose(){this.disposed=!0,this.lowHpWarningActive=!1,this.stopHeartbeatTimer(),this.stopBgm(),typeof window<"u"&&(window.removeEventListener("pointerdown",this.handleFirstInteraction),window.removeEventListener("keydown",this.handleFirstInteraction),window.removeEventListener("touchstart",this.handleFirstInteraction)),this.ctx&&(this.ctx.close(),this.ctx=null),this.compressor=null,this.sfxGain=null,this.bgmGain=null,this.noiseBuffer=null}ensureContext(){if(this.disposed)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.12,this.compressor.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.compressor),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.getEffectiveBgmVolume(),this.bgmGain.connect(this.compressor),this.noiseBuffer=this.createNoiseBuffer(this.ctx)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getEffectiveBgmVolume(){const t=this.paused?.28:1;return this.bgmVolume*.42*t}syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,t,.03),this.bgmGain&&this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(),t,.08)}createNoiseBuffer(t){const e=t.sampleRate,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;return i}getThrottleMs(t){switch(t){case"hit":return 42;case"crit":return 48;case"brick_break":return 45;case"xp_pickup":return 38;case"stud_pickup":return 45;default:return 0}}scheduleBgmLookahead(){if(!this.bgmRunning||this.disposed)return;const t=this.ctx;if(!t||t.state!=="running"||!this.bgmGain||this.bgmVolume<=.005)return;const e=.145,i=.18;for(this.nextNoteTime<t.currentTime&&(this.nextNoteTime=t.currentTime+.03);this.nextNoteTime<t.currentTime+i;)this.scheduleBgmStep(t,this.bgmStep,this.nextNoteTime),this.nextNoteTime+=e,this.bgmStep=(this.bgmStep+1)%nl.length}scheduleBgmStep(t,e,i){if(!this.bgmGain)return;const n=nl[e];n>0&&this.playPluckNote(t,this.bgmGain,n,i,.24,.26);const s=wm[e];if(s>0){const r=t.createOscillator(),l=t.createGain();r.type="triangle",r.frequency.setValueAtTime(s,i),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(.22,i+.03),l.gain.exponentialRampToValueAtTime(.001,i+.55),r.connect(l),l.connect(this.bgmGain),r.start(i),r.stop(i+.58)}const o=e%8;o===0?this.playTaikoHit(t,this.bgmGain,i,.28,105,42):o===4?this.playTaikoHit(t,this.bgmGain,i,.18,92,46):(o===2||o===6)&&this.playWoodblock(t,this.bgmGain,i,o===2?780:940,.11)}playPluckNote(t,e,i,n,s,o){const r=t.createOscillator(),l=t.createOscillator(),c=t.createBiquadFilter(),h=t.createGain();r.type="triangle",r.frequency.setValueAtTime(i,n),l.type="sine",l.frequency.setValueAtTime(i*2,n),c.type="lowpass",c.frequency.setValueAtTime(i*4.5,n),c.frequency.exponentialRampToValueAtTime(i*1.4,n+s),h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(o,n+.01),h.gain.exponentialRampToValueAtTime(.001,n+s);const d=t.createGain();d.gain.value=.25,r.connect(c),l.connect(d),d.connect(c),c.connect(h),h.connect(e),r.start(n),l.start(n),r.stop(n+s+.02),l.stop(n+s+.02)}playTaikoHit(t,e,i,n,s,o){const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(s,i),r.frequency.exponentialRampToValueAtTime(o,i+.14),l.gain.setValueAtTime(.001,i),l.gain.linearRampToValueAtTime(n,i+.008),l.gain.exponentialRampToValueAtTime(.001,i+.22),r.connect(l),l.connect(e),r.start(i),r.stop(i+.24)}playWoodblock(t,e,i,n,s){const o=t.createOscillator(),r=t.createGain();o.type="sine",o.frequency.setValueAtTime(n,i),o.frequency.exponentialRampToValueAtTime(n*.85,i+.045),r.gain.setValueAtTime(.001,i),r.gain.linearRampToValueAtTime(s,i+.003),r.gain.exponentialRampToValueAtTime(.001,i+.06),o.connect(r),r.connect(e),o.start(i),o.stop(i+.07)}playBrickBreak(t,e){if(!this.sfxGain)return;const i=[1180,1520,860];for(let n=0;n<i.length;n++){const s=n*.028,o=.92+Math.random()*.16,r=t.createOscillator(),l=t.createGain();r.type="square",r.frequency.setValueAtTime(i[n]*o,e+s),r.frequency.exponentialRampToValueAtTime(i[n]*.55*o,e+s+.045),l.gain.setValueAtTime(.11,e+s),l.gain.exponentialRampToValueAtTime(.001,e+s+.055),r.connect(l),l.connect(this.sfxGain),r.start(e+s),r.stop(e+s+.06)}this.playNoiseBurst(t,e,.07,2200,.12)}playStudPickup(t,e){if(!this.sfxGain)return;const i=.98+Math.random()*.05;this.playTone(t,this.sfxGain,"sine",1318.5*i,1318.5*i,e,.065,.16),this.playTone(t,this.sfxGain,"triangle",1760*i,1975.5*i,e+.04,.11,.14)}playXpPickup(t,e){if(!this.sfxGain)return;const i=.95+Math.random()*.12;this.playTone(t,this.sfxGain,"sine",784*i,1174*i,e,.07,.11)}playHit(t,e,i){if(!this.sfxGain)return;const n=.93+Math.random()*.14;i?(this.playTone(t,this.sfxGain,"sawtooth",620*n,1180*n,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",260*n,95,e,.08,.18)):this.playTone(t,this.sfxGain,"triangle",240*n,85,e,.065,.14)}playSynergy(t,e){if(!this.sfxGain)return;[nt.C5,nt.E5,nt.G5,nt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.03,.24,.15)}),this.playNoiseBurst(t,e,.18,1200,.16)}playDash(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.16,1800,380,.22),this.playTone(t,this.sfxGain,"sine",420,180,e,.12,.12))}playSpinjitzu(t,e){if(!this.sfxGain)return;this.playNoiseSweep(t,e,.42,420,2200,.24),[nt.C5,nt.D5,nt.G5,nt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.06,e+s*.05,.2,.11)})}playLevelUp(t,e){if(!this.sfxGain)return;[nt.C5,nt.D5,nt.E5,nt.G5,nt.A5,nt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.055,.22,.16)})}playUpgradePick(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"triangle",nt.E5,nt.E5,e,.08,.18),this.playTone(t,this.sfxGain,"triangle",nt.A5,nt.C6,e+.055,.15,.18))}playBossSpawn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.45,130,38),this.playTaikoHit(t,this.sfxGain,e+.22,.48,120,36),this.playTone(t,this.sfxGain,"sawtooth",146.83,138.59,e+.1,.65,.18),this.playTone(t,this.sfxGain,"sawtooth",220,207.65,e+.1,.65,.14))}playFacilityStart(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",nt.D5,nt.G5,e,.2,.18),this.playTone(t,this.sfxGain,"triangle",nt.A5,nt.A5,e+.08,.22,.15))}playFacilityDone(t,e){if(!this.sfxGain)return;[523.25,783.99,1046.5,1567.98].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n,e,.7-s*.1,.14/(s+1))})}playHurt(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",180,52,e,.18,.28),this.playTone(t,this.sfxGain,"triangle",95,42,e,.2,.26),this.playNoiseBurst(t,e,.11,520,.2))}playShieldHit(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",640,920,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",420,310,e+.02,.1,.12))}startHeartbeatTimer(){if(this.lowHpTimerId!==null||this.disposed)return;const t=()=>{if(this.disposed||this.paused||!this.lowHpWarningActive||this.sfxVolume<=.005)return;const e=this.ctx;if(!e||!this.sfxGain||e.state!=="running")return;const i=e.currentTime;this.playTone(e,this.sfxGain,"sine",62,42,i,.13,.13),this.playTone(e,this.sfxGain,"sine",56,38,i+.18,.15,.095)};t(),this.lowHpTimerId=window.setInterval(t,920)}stopHeartbeatTimer(){this.lowHpTimerId!==null&&(window.clearInterval(this.lowHpTimerId),this.lowHpTimerId=null)}playRevive(t,e){if(!this.sfxGain)return;[nt.C4,nt.G4,nt.C5,nt.E5,nt.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.02,e+s*.07,.4,.16)})}playSecondWind(t,e){if(!this.sfxGain)return;this.playTaikoHit(t,this.sfxGain,e,.5,110,34),[nt.C4,nt.E4,nt.G4,nt.C5,nt.G5].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*1.03,e+s*.05,.45,.18)})}playMagnetPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",280,1120,e,.28,.2),this.playTone(t,this.sfxGain,"triangle",420,1480,e+.05,.25,.16))}playHealPickup(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",nt.G4,nt.C5,e,.2,.18),this.playTone(t,this.sfxGain,"sine",nt.E5,nt.G5,e+.08,.28,.16))}playFrenzyPickup(t,e){if(!this.sfxGain)return;[nt.E5,nt.G5,nt.A5,nt.C6].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",n,n*1.05,e+s*.045,.14,.12)})}playTideWarn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.42,105,36),this.playTaikoHit(t,this.sfxGain,e+.24,.44,98,34))}playGoblinSpawn(t,e){if(!this.sfxGain)return;[1180,1480,1760].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",n,n*1.08,e+s*.065,.11,.15)})}playDodgeWarn(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"square",880,1320,e,.11,.14),this.playTone(t,this.sfxGain,"square",980,1520,e+.16,.12,.16),this.playTone(t,this.sfxGain,"triangle",1320,1760,e+.32,.16,.18))}playBloodThunder(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.55,130,32),this.playTone(t,this.sfxGain,"sawtooth",260,48,e,.36,.24),this.playNoiseSweep(t,e,.42,3200,380,.28))}playPerfectDodge(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",920,1480,e,.14,.2),this.playTone(t,this.sfxGain,"triangle",1480,1980,e+.06,.2,.22))}playTotemBreak(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.2,2200,.26),this.playTone(t,this.sfxGain,"triangle",523.25,783.99,e+.04,.22,.22),this.playTone(t,this.sfxGain,"sine",1046.5,1318.5,e+.14,.26,.18))}playBossTransform(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",95,420,e,.65,.18),this.playNoiseSweep(t,e+.15,.5,420,2600,.2),this.playTaikoHit(t,this.sfxGain,e+.68,.55,140,34),this.playTone(t,this.sfxGain,"triangle",440,220,e+.7,.45,.22))}playSamukaiLeap(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.32,320,1900,.22),this.playTone(t,this.sfxGain,"sawtooth",180,620,e,.28,.16))}playSamukaiCharge(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.28,1200,420,.24),this.playTone(t,this.sfxGain,"square",340,150,e,.24,.14))}playSamukaiSlash(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.16,2800,.25),this.playTone(t,this.sfxGain,"sawtooth",520,160,e,.18,.17))}playPythorStealth(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.35,3600,900,.22),this.playTone(t,this.sfxGain,"sine",960,420,e,.32,.12))}playPythorAmbush(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",880,260,e,.22,.2),this.playNoiseBurst(t,e+.03,.18,1800,.24))}playPythorVenom(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.24,900,2600,.2),this.playTone(t,this.sfxGain,"triangle",460,740,e+.04,.14,.14))}playPythorDevourer(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.6,110,28),this.playTone(t,this.sfxGain,"sawtooth",240,58,e,.48,.24),this.playNoiseSweep(t,e,.45,2200,240,.26))}playGarmadonFire(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.38,320,1450,.28),this.playTone(t,this.sfxGain,"sawtooth",220,110,e,.26,.18))}playGarmadonLightning(t,e){this.sfxGain&&(this.playNoiseBurst(t,e,.18,3400,.28),this.playTone(t,this.sfxGain,"square",1320,420,e,.16,.18),this.playTone(t,this.sfxGain,"square",980,260,e+.08,.16,.15))}playGarmadonIce(t,e){this.sfxGain&&[1380,1720,2080].forEach((i,n)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",i,i*.9,e+n*.035,.16,.14)})}playGarmadonEarth(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.55,118,30),this.playNoiseBurst(t,e+.05,.28,360,.3))}playGarmadonWhirl(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.5,280,1200,.24),this.playTone(t,this.sfxGain,"sawtooth",160,280,e,.42,.16))}playGarmadonNova(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.72,145,26),this.playTone(t,this.sfxGain,"sawtooth",320,42,e,.55,.26),this.playNoiseSweep(t,e+.04,.52,2800,180,.28))}playVictory(t,e){if(!this.sfxGain)return;const i=[nt.C5,nt.E5,nt.G5,nt.A5,nt.G5,nt.C6];i.forEach((n,s)=>{if(!this.sfxGain)return;const o=s===i.length-1?.55:.16;this.playTone(t,this.sfxGain,"triangle",n,n,e+s*.11,o,.2)})}playGameOver(t,e){if(!this.sfxGain)return;[nt.E4,nt.D4,nt.C4,nt.A3].forEach((n,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",n,n*.97,e+s*.16,.35,.18)})}playUiClick(t,e){this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",760,1140,e,.04,.12)}playTone(t,e,i,n,s,o,r,l){const c=t.createOscillator(),h=t.createGain();c.type=i,c.frequency.setValueAtTime(n,o),s!==n&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),o+r),h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(l,o+.006),h.gain.exponentialRampToValueAtTime(.001,o+r),c.connect(h),h.connect(e),c.start(o),c.stop(o+r+.02)}playNoiseBurst(t,e,i,n,s){if(!this.noiseBuffer||!this.sfxGain)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(n,e),r.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(.001,e+i),o.connect(r),r.connect(l),l.connect(this.sfxGain),o.start(e),o.stop(e+i+.01)}playNoiseSweep(t,e,i,n,s,o){if(!this.noiseBuffer||!this.sfxGain)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(80,s),e+i),l.Q.value=2;const c=t.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(o,e+.02),c.gain.exponentialRampToValueAtTime(.001,e+i),r.connect(l),l.connect(c),c.connect(this.sfxGain),r.start(e),r.stop(e+i+.02)}}const sl=["boss_samukai.mp4"];function al(a){const t=Math.max(0,Math.min(1,a));return 1-Math.pow(1-t,3)}function Ga(a){const t=Math.max(0,Math.min(1,a));return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}class Tm{constructor(){_(this,"localOverrides",new Map);_(this,"active",!1);_(this,"mode","3d");_(this,"request",null);_(this,"elapsed",0);_(this,"duration",2.8);_(this,"cueTriggered",new Set);_(this,"hooks",null);_(this,"overlay",null);_(this,"sfxVolume",.7)}isActive(){return this.active}getCurrentRequest(){return this.request}setSfxVolume(t){this.sfxVolume=Math.max(0,Math.min(1,t))}setLocalVideoOverride(t,e,i){const n=this.localOverrides.get(t);n&&n.url!==e&&URL.revokeObjectURL(n.url),this.localOverrides.set(t,{url:e,fileName:i})}clearLocalVideoOverride(t){const e=this.localOverrides.get(t);e&&(URL.revokeObjectURL(e.url),this.localOverrides.delete(t))}resolveVideoSource(t){const e=this.localOverrides.get(t);if(e)return{kind:"local_override",src:e.url,fileName:e.fileName};const i=this.findBundledFile(t);if(i)return{kind:"slot_file",src:`./videos/${i}`,fileName:i};const n=Ee[t];if(n?.fallbackFile){const s=this.findBundledFile(n.fallbackFile);if(s)return{kind:"fallback_file",src:`./videos/${s}`,fileName:s}}return{kind:"3d_realtime",src:null,fileName:null}}findBundledFile(t){const e=`${t}.mp4`;if(sl.includes(e))return e;const i=`${t}.webm`;return sl.includes(i)?i:null}start(t,e,i,n=!1){this.cleanupInternal(),this.active=!0,this.request=t,this.elapsed=0,this.cueTriggered.clear(),this.overlay=e,this.hooks=i;const s=n?{src:null}:this.resolveVideoSource(t.slotId);if(s.src){this.mode="video",e.showVideo(t,s.src,this.sfxVolume,()=>this.finish(!1),()=>{!this.active||!this.request||!this.overlay||this.enterRealtime3D(this.request,this.overlay)},()=>this.skip());return}this.enterRealtime3D(t,e)}enterRealtime3D(t,e){this.mode="3d",this.elapsed=0,this.cueTriggered.clear(),this.duration=t.kind==="intro"?2.8:t.kind==="boss_intro"?3:3.2,e.showLetterbox3D(t,()=>this.skip()),t.kind==="boss_intro"?(this.hooks?.onPlaySfx?.("boss_spawn"),this.hooks?.onScreenShake?.(.75)):t.kind==="victory"?this.hooks?.onPlaySfx?.("victory"):this.hooks?.onPlaySfx?.("spinjitzu")}skip(){this.active&&this.finish(!0)}finish(t){if(!this.active)return;const e=this.hooks;this.cleanupInternal(),e?.onComplete(t)}cleanupInternal(){this.active=!1,this.overlay?.hide(),this.overlay=null,this.hooks=null,this.request=null,this.elapsed=0,this.cueTriggered.clear()}update(t,e,i,n,s){if(!this.active||!this.request||this.mode==="video")return;this.elapsed+=t;const o=Math.min(1,this.elapsed/Math.max(.1,this.duration));this.overlay?.updateProgress(o);const{kind:r,focusX:l,focusZ:c,focusFacing:h,accentColor:d}=this.request;r==="intro"?this.updateIntro3D(o,t,e,i,s,l,c,h,d):r==="boss_intro"?this.updateBossIntro3D(o,t,e,n,s,l,c,h,d):this.updateVictory3D(o,t,e,i,s,l,c,h,d),this.elapsed>=this.duration&&this.finish(!1)}updateIntro3D(t,e,i,n,s,o,r,l,c){if(this.cueTriggered.has("intro_burst")||(this.cueTriggered.add("intro_burst"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.4,duration:1.1,color:c}),s.spawnBrickBurst(o,r,c,14)),t>=.48&&!this.cueTriggered.has("intro_pose")&&(this.cueTriggered.add("intro_pose"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:4.5,duration:.45,color:c}),this.hooks?.onPlaySfx?.("upgrade_pick")),n){const h=t<.46;n.update(e,h?6.5:0,l,!h&&t<.62,h,c),n.group.position.set(o,h?Math.sin(t*Math.PI*3)*.25:0,r)}if(t<.72){const h=al(t/.72),d=l+.65-h*.85,u=10.5-h*5.2,f=1.9+Math.sin(h*Math.PI)*.65;i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.05,r)}else{const h=Ga((t-.72)/.28),d=l-.2,u=new B(o+Math.sin(d)*5.3,1.9,r+Math.cos(d)*5.3),f=new B(o,22.68,r+15.66);i.position.lerpVectors(u,f,h),i.lookAt(o,1.05-h*.4,r)}}updateBossIntro3D(t,e,i,n,s,o,r,l,c){this.cueTriggered.has("boss_ring")||(this.cueTriggered.add("boss_ring"),s.spawnSkillFx("warn_circle",{x:o,z:r,radius:5.2,duration:1.5,color:c}),s.spawnBrickBurst(o,r,c,18)),t>=.42&&!this.cueTriggered.has("boss_roar_wave")&&(this.cueTriggered.add("boss_roar_wave"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:6.5,duration:.6,color:c}),this.hooks?.onScreenShake?.(.95)),n&&(n.update(e,4,l,t>.4&&t<.5?.08:0,0,0),n.group.position.set(o,0,r));const h=al(Math.min(1,t/.8)),d=l+.72-h*1.1,u=10-h*4.4,f=1.65+(t>.8?Ga((t-.8)/.2)*8.5:0);i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.7,r)}updateVictory3D(t,e,i,n,s,o,r,l,c){if(!this.cueTriggered.has("vic_1")&&t>=.05&&(this.cueTriggered.add("vic_1"),s.spawnSkillFx("shockwave",{x:o,z:r,radius:5.5,duration:.75,color:"#fbbf24"}),s.spawnBrickBurst(o,r,"#fbbf24",18)),!this.cueTriggered.has("vic_2")&&t>=.45&&(this.cueTriggered.add("vic_2"),s.spawnBrickBurst(o+2.5,r-1.5,c,16),s.spawnBrickBurst(o-2.5,r-1.5,"#38bdf8",16)),!this.cueTriggered.has("vic_3")&&t>=.72&&(this.cueTriggered.add("vic_3"),s.spawnSkillFx("spinjitzu",{x:o,z:r,radius:3.8,duration:.9,color:"#fbbf24"})),n){n.update(e,0,l,!1,t>.65,"#fbbf24");const g=Math.abs(Math.sin(t*Math.PI*4))*.45;n.group.position.set(o,g,r)}const h=Ga(t),d=l-.6+h*Math.PI*1.45,u=5.2+Math.sin(t*Math.PI)*2.2,f=1.6+h*2.4;i.position.set(o+Math.sin(d)*u,f,r+Math.cos(d)*u),i.lookAt(o,1.15,r)}dispose(){this.cleanupInternal();for(const t of this.localOverrides.values())URL.revokeObjectURL(t.url);this.localOverrides.clear()}}const Zs=new Map;function ss(a,t,e,i,n){const s=Zs.get(a);if(s)return s;const o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d");r&&i(r,t,e);const l=new pm(o);return l.colorSpace=n?.srgb===!1?gi:Oe,n?.repeatX||n?.repeatY?(l.wrapS=Kn,l.wrapT=Kn,l.repeat.set(n.repeatX??1,n.repeatY??1)):(l.wrapS=_i,l.wrapT=_i),n?.nearest?l.magFilter=$e:(l.magFilter=Qe,l.minFilter=Ui),l.needsUpdate=!0,Zs.set(a,l),l}function Cm(){for(const a of Zs.values())a.dispose();Zs.clear()}function Qn(a,t,e,i,n,s){a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+i-s,e),a.quadraticCurveTo(t+i,e,t+i,e+s),a.lineTo(t+i,e+n-s),a.quadraticCurveTo(t+i,e+n,t+i-s,e+n),a.lineTo(t+s,e+n),a.quadraticCurveTo(t,e+n,t,e+n-s),a.lineTo(t,e+s),a.quadraticCurveTo(t,e,t+s,e),a.closePath()}function Am(a){const t=fe[a];return ss(`ninja_face_${a}`,256,128,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,0,i,16),e.fillRect(0,n-14,i,14),e.fillStyle=t.accentColor,e.fillRect(0,22,i,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,34,i,3);const s=104,o=44,r=(i-s)/2,l=44;e.fillStyle="#18181b",Qn(e,r-3,l-3,s+6,o+6,14),e.fill(),e.fillStyle="#ffd43b",Qn(e,r,l,s,o,12),e.fill(),e.fillStyle=t.color,e.beginPath(),e.moveTo(r-4,l+o-12),e.lineTo(r+s*.5,l+o+5),e.lineTo(r+s+4,l+o-12),e.lineTo(r+s+4,l+o+10),e.lineTo(r-4,l+o+10),e.closePath(),e.fill();const c=i/2-22,h=i/2+22,d=l+22;a==="zane"?(e.fillStyle="#0ea5e9",e.beginPath(),e.arc(c,d,8.5,0,Math.PI*2),e.arc(h,d,8.5,0,Math.PI*2),e.fill(),e.fillStyle="#e0f2fe",e.beginPath(),e.arc(c-2,d-2,3.2,0,Math.PI*2),e.arc(h-2,d-2,3.2,0,Math.PI*2),e.fill()):(e.fillStyle="#111827",e.beginPath(),e.arc(c,d,7.5,0,Math.PI*2),e.arc(h,d,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(c-2.3,d-2.5,2.7,0,Math.PI*2),e.arc(h-2.3,d-2.5,2.7,0,Math.PI*2),e.fill()),e.strokeStyle=a==="kai"?"#451a03":a==="lloyd"?"#a16207":"#111827",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),e.moveTo(c-11,d-12),e.lineTo(c+8,d-8),e.moveTo(h+11,d-12),e.lineTo(h-8,d-8),e.stroke(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i/2,29,5,0,Math.PI*2),e.fill()})}function Rm(a){const t=fe[a];return ss(`ninja_torso_${a}`,256,256,(e,i,n)=>{e.fillStyle=t.color,e.fillRect(0,0,i,n),e.fillStyle=t.visorColor,e.beginPath(),e.moveTo(i*.25,0),e.lineTo(i*.52,n*.58),e.lineTo(i*.75,0),e.lineTo(i*.62,0),e.lineTo(i*.5,n*.36),e.lineTo(i*.38,0),e.closePath(),e.fill(),e.strokeStyle=t.accentColor,e.lineWidth=6,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(i*.54,n*.58),e.moveTo(i*.7,0),e.lineTo(i*.46,n*.58),e.stroke(),e.fillStyle="#18181b",e.fillRect(0,n*.72,i,n*.16),e.fillStyle=t.accentColor,Qn(e,i*.4,n*.7,i*.2,n*.2,8),e.fill(),e.fillStyle=t.accentColor,e.beginPath(),e.arc(i*.68,n*.38,20,0,Math.PI*2),e.fill(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(i*.68,n*.38,12,0,Math.PI*2),e.fill()})}function ol(a){return ss(`enemy_face_${a}`,256,128,(t,e,i)=>{const n=e/2,s=i/2;if(a==="skeleton"||a==="bone_archer"||a==="treasure_goblin"){const r=a==="treasure_goblin";t.fillStyle=r?"#fef08a":a==="bone_archer"?"#cbd5e1":"#f1f5f9",t.fillRect(0,0,e,i),t.fillStyle="#0f172a",t.beginPath(),t.arc(n-24,s-8,13,0,Math.PI*2),t.arc(n+24,s-8,13,0,Math.PI*2),t.fill(),t.fillStyle=r?"#f59e0b":a==="bone_archer"?"#38bdf8":"#ef4444",t.beginPath(),t.arc(n-24,s-8,r?6:4.5,0,Math.PI*2),t.arc(n+24,s-8,r?6:4.5,0,Math.PI*2),t.fill(),t.fillStyle="#0f172a",t.beginPath(),t.moveTo(n,s+2),t.lineTo(n-6,s+14),t.lineTo(n+6,s+14),t.closePath(),t.fill(),t.fillRect(n-30,s+24,60,14),t.fillStyle="#f8fafc";for(let l=-24;l<=20;l+=12)t.fillRect(n+l,s+25,8,12);return}if(a==="serpentine"||a==="boss_pythor"){const r=a==="boss_pythor";t.fillStyle=r?"#7c3aed":"#4d7c0f",t.fillRect(0,0,e,i),t.fillStyle=r?"#5b21b6":"#365314";for(let l=0;l<e;l+=28)t.beginPath(),t.arc(l,18,9,0,Math.PI*2),t.fill();t.fillStyle=r?"#f43f5e":"#facc15",t.beginPath(),t.ellipse(n-24,s-6,13,9,-.25,0,Math.PI*2),t.ellipse(n+24,s-6,13,9,.25,0,Math.PI*2),t.fill(),t.fillStyle="#09090b",t.fillRect(n-26,s-14,4,16),t.fillRect(n+22,s-14,4,16),t.fillStyle="#18181b",Qn(t,n-32,s+16,64,18,6),t.fill(),t.fillStyle="#fef08a",t.beginPath(),t.moveTo(n-24,s+16),t.lineTo(n-18,s+30),t.lineTo(n-12,s+16),t.moveTo(n+12,s+16),t.lineTo(n+18,s+30),t.lineTo(n+24,s+16),t.fill();return}if(a==="stone_charger"){t.fillStyle="#27272a",t.fillRect(0,0,e,i),t.strokeStyle="#f97316",t.lineWidth=4,t.beginPath(),t.moveTo(n-48,12),t.lineTo(n-18,42),t.moveTo(n+48,16),t.lineTo(n+20,44),t.stroke(),t.fillStyle="#fb923c",t.fillRect(n-34,s-10,22,11),t.fillRect(n+12,s-10,22,11),t.fillStyle="#fef08a",t.fillRect(n-28,s-7,10,5),t.fillRect(n+18,s-7,10,5),t.fillStyle="#f97316",t.fillRect(n-26,s+20,52,8);return}if(a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"){t.fillStyle=a==="fang_altar"?"#3b0764":"#18181b",t.fillRect(0,0,e,i),t.fillStyle=a==="fang_altar"?"#a3e635":a==="shadow_pillar"?"#a855f7":"#ef4444",t.fillRect(n-28,s-22,56,12),t.fillStyle="#f8fafc",t.fillRect(n-12,s-18,24,5);return}if(a==="boss_samukai"){t.fillStyle="#f8fafc",t.fillRect(0,0,e,i),t.fillStyle="#991b1b",t.fillRect(0,0,e,30),t.fillStyle="#dc2626",t.fillRect(n-46,s+12,92,34),t.fillStyle="#09090b",t.beginPath(),t.arc(n-24,s-7,15,0,Math.PI*2),t.arc(n+24,s-7,15,0,Math.PI*2),t.fill(),t.fillStyle="#ff3b3b",t.beginPath(),t.arc(n-24,s-7,8,0,Math.PI*2),t.arc(n+24,s-7,8,0,Math.PI*2),t.fill(),t.fillStyle="#fecaca",t.beginPath(),t.arc(n-24,s-7,3.5,0,Math.PI*2),t.arc(n+24,s-7,3.5,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.fillRect(n-24,s+17,9,15),t.fillRect(n-5,s+17,10,15),t.fillRect(n+15,s+17,9,15);return}const o=a==="boss_garmadon";t.fillStyle="#141418",t.fillRect(0,0,e,i),t.fillStyle=o?"#a855f7":"#7c3aed",t.globalAlpha=.25,t.fillRect(0,0,e,i),t.globalAlpha=1,t.fillStyle=o?"#ef4444":"#c084fc",t.beginPath(),t.moveTo(n-38,s-16),t.lineTo(n-10,s-4),t.lineTo(n-34,s+4),t.closePath(),t.fill(),t.beginPath(),t.moveTo(n+38,s-16),t.lineTo(n+10,s-4),t.lineTo(n+34,s+4),t.closePath(),t.fill(),t.fillStyle="#f8fafc",Qn(t,n-28,s+18,56,15,5),t.fill(),t.fillStyle="#18181b";for(let r=n-18;r<=n+18;r+=12)t.fillRect(r,s+18,2.5,15)})}function Ls(a,t,e,i=12,n=12){return ss(`ground_stud_${a}_${i}_${n}`,256,256,(s,o,r)=>{s.fillStyle=t,s.fillRect(0,0,o,r);const l=4,c=o/l;s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=3;for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=h*c,f=d*c;(h+d)%2===0&&(s.fillStyle=e,s.globalAlpha=.08,s.fillRect(u+2,f+2,c-4,c-4),s.globalAlpha=1),s.strokeRect(u,f,c,c);const g=u+c*.5,v=f+c*.5,m=c*.27;s.fillStyle="rgba(0,0,0,0.28)",s.beginPath(),s.arc(g+2,v+3,m,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(g,v,m,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2.5,s.beginPath(),s.arc(g-1,v-1,m*.85,Math.PI*.9,Math.PI*1.9),s.stroke()}},{repeatX:i,repeatY:n})}function Ii(a,t=4,e=4){return ss(`pattern_${a}_${t}_${e}`,256,256,(i,n,s)=>{if(a==="roof_red"||a==="roof_jade"){const l=a==="roof_red"?"#b91c1c":"#047857",c=a==="roof_red"?"#7f1d1d":"#064e3b",h=a==="roof_red"?"#ef4444":"#10b981";i.fillStyle=l,i.fillRect(0,0,n,s);const d=8,u=s/d;for(let f=0;f<d;f++){i.fillStyle=c,i.fillRect(0,f*u+u-5,n,5);for(let g=0;g<n;g+=32)i.fillStyle=h,i.globalAlpha=.25,i.beginPath(),i.arc(g+16,f*u+12,10,0,Math.PI),i.fill(),i.globalAlpha=1}return}if(a==="wood_plank"){i.fillStyle="#92400e",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=32){i.fillStyle=l%64===0?"#78350f":"#a16207",i.fillRect(0,l+2,n,28);for(let c=32;c<n;c+=64)i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.arc(c,l+16,6,0,Math.PI*2),i.fill()}return}if(a==="water_stud"){i.fillStyle="#0284c7",i.fillRect(0,0,n,s);for(let l=0;l<s;l+=64)for(let c=0;c<n;c+=64)i.fillStyle="rgba(186, 230, 253, 0.22)",i.beginPath(),i.arc(c+32,l+32,18,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(224, 242, 254, 0.35)",i.lineWidth=3,i.beginPath(),i.arc(c+32,l+32,24,0,Math.PI*1.2),i.stroke();return}i.fillStyle="#991b1b",i.fillRect(0,0,n,s);const o=32,r=64;i.strokeStyle="rgba(0,0,0,0.32)",i.lineWidth=3;for(let l=0;l<s/o;l++){const c=l%2*(r/2);for(let h=-1;h<n/r+1;h++)i.strokeRect(h*r+c,l*o,r,o)}},{repeatX:t,repeatY:e})}let en=null;function $o(){return en||(en={headCyl:new Lt(.27,.27,.44,16),stud:new Lt(.13,.13,.09,12),torso:new Rt(.56,.56,.34),hip:new Rt(.54,.14,.3),leg:new Rt(.22,.42,.28),arm:new Rt(.16,.44,.18),claw:new Je(.085,.032,8,12,Math.PI*1.45),shoulder:new Rt(.24,.2,.34),swordBlade:new Rt(.07,.72,.04),swordHilt:new Lt(.035,.035,.18,8),cape:new Rt(.56,.68,.06),tailSeg:new Lt(.2,.26,.34,12)},en)}const Ks=new Map;let vi=null;function rl(){return vi||(vi={flash:new Yt({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.9,roughness:.2}),chill:new Yt({color:"#bae6fd",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.25}),burn:new Yt({color:"#fed7aa",emissive:"#f97316",emissiveIntensity:.5,roughness:.35})},vi)}function ks(a,t,e=.45,i=.15,n,s,o=0){const r=Ks.get(a);if(r)return r;const l=new Yt({color:t,roughness:e,metalness:i,map:n??null,emissive:s?new $t(s):new $t("#000000"),emissiveIntensity:o});return Ks.set(a,l),l}function Pm(){en&&(Object.values(en).forEach(a=>a.dispose()),en=null);for(const a of Ks.values())a.dispose();Ks.clear(),vi&&(vi.flash.dispose(),vi.chill.dispose(),vi.burn.dispose(),vi=null)}function Js(a){const t=$o().claw,e=new L(t,a);return e.rotation.x=Math.PI*.5,e.rotation.z=-Math.PI*.22,e.position.set(0,-.25,.04),e}function Qs(a){a.traverse(t=>{t instanceof L&&(t.castShadow=!0,t.receiveShadow=!0)})}function ac(a){const t=fe[a],e=$o(),i=new Pt,n=new Pt;i.add(n);const s=new Yt({color:t.color,roughness:.35,metalness:.12}),o=new Yt({color:t.accentColor,roughness:.28,metalness:.35}),r=new Yt({color:t.visorColor,roughness:.45,metalness:.15}),l=new Yt({color:"#ffd43b",roughness:.35,metalness:.05}),c=new Yt({map:Am(a),roughness:.32,metalness:.05}),h=new Yt({map:Rm(a),roughness:.38,metalness:.1}),d=new Yt({color:"#fbbf24",roughness:.2,metalness:.78,emissive:"#f59e0b",emissiveIntensity:.15}),u=[s,o,r,l,c,h],f=new L(e.hip,r);f.position.y=.46,n.add(f);const g=new Pt;g.position.set(-.14,.42,0);const v=new L(e.leg,s);v.position.y=-.21,g.add(v),n.add(g);const m=new Pt;m.position.set(.14,.42,0);const p=new L(e.leg,s);p.position.y=-.21,m.add(p),n.add(m);const M=[s,s,s,s,h,s],x=new L(e.torso,M);x.position.y=.81,n.add(x);const y=new L(e.shoulder,o);y.position.set(-.32,1.04,0),y.scale.set(.7,.65,.85),n.add(y);const C=new L(e.shoulder,o);C.position.set(.32,1.04,0),C.scale.set(.7,.65,.85),n.add(C);const T=new Pt;T.position.set(-.36,1,0);const A=new L(e.arm,s);A.position.y=-.18,T.add(A),T.add(Js(l)),n.add(T);const P=new Pt;P.position.set(.36,1,0);const w=new L(e.arm,s);w.position.y=-.18,P.add(w),P.add(Js(l)),n.add(P);const S=new Pt;S.position.y=1.32,n.add(S);const D=[c,s,s],O=new L(e.headCyl,D);O.rotation.y=Math.PI,S.add(O);const H=new L(new Lt(.285,.295,.14,16),s);H.position.y=.19,S.add(H);const q=new L(e.stud,o);q.position.y=.29,S.add(q);const Y=new Rt(.08,.04,.42),z=new L(Y,o);z.position.set(-.09,.09,-.34),z.rotation.y=.24,S.add(z);const V=new L(Y,o);V.position.set(.09,.06,-.34),V.rotation.y=-.24,S.add(V);const F=new Pt;if(F.position.set(0,.85,-.22),n.add(F),t.weaponType==="katana"||t.weaponType==="dao"){const At=t.weaponType==="katana"?2:1;for(let Et=0;Et<At;Et++){const Ot=new Pt,I=new L(e.swordBlade,d);I.position.y=.22;const we=new L(e.swordHilt,r);we.position.y=-.22,Ot.add(I,we),Ot.rotation.z=At===2?Et===0?.55:-.55:.48,Ot.position.x=At===2?Et===0?-.05:.05:0,F.add(Ot)}}else if(t.weaponType==="nunchaku"){const At=new Lt(.04,.04,.36,8),Et=new L(At,d);Et.position.set(-.1,0,0),Et.rotation.z=.35;const Ot=new L(At,d);Ot.position.set(.1,0,0),Ot.rotation.z=-.35,F.add(Et,Ot)}else if(t.weaponType==="shuriken"){const At=new L(new Ei(.24,0),d);At.scale.set(1,1,.24),F.add(At)}else{const At=new L(new Lt(.035,.035,1.05,8),r);At.rotation.z=-.45;const Et=new L(new Rt(.42,.14,.05),d);Et.position.set(-.18,.42,0),Et.rotation.z=-.2,F.add(At,Et)}Qs(n);const et=new Pt;et.visible=!1,i.add(et);const rt=new $t(t.color),pt=new $t(t.accentColor),St=new oe({color:rt,transparent:!0,opacity:.42,side:ee,depthWrite:!1}),Xt=new oe({color:pt,transparent:!0,opacity:.62,side:ee,depthWrite:!1}),X=new oe({color:pt,transparent:!0,opacity:.8,side:ee,depthWrite:!1}),Q=new L(new xe(1.55,2.3,18,1,!0),St);Q.rotation.x=Math.PI,Q.position.y=1.15,et.add(Q);const ot=new L(new xe(1.02,2,14,1,!0),Xt);ot.rotation.x=Math.PI,ot.position.y=1.05,et.add(ot);const it=[];for(let At=0;At<3;At++){const Et=.68+At*.42,Ot=new L(new Je(Et,.055,8,24),X);Ot.rotation.x=Math.PI*.5+(At%2===0?.14:-.14),Ot.position.y=.45+At*.52,et.add(Ot),it.push(Ot)}let mt=0,bt=0,It=t.color;return{group:i,update(At,Et,Ot,I,we,Vt){if(i.rotation.y=Ot,we){et.visible=!0,Vt&&Vt!==It&&(It=Vt,St.color.set(Vt)),bt+=At*24,n.rotation.y=bt,n.position.y=.12+Math.sin(bt*.6)*.05,n.rotation.x=0,Q.rotation.y=bt*.8,ot.rotation.y=-bt*1.15,it.forEach((Wt,wt)=>{Wt.rotation.z=bt*(wt%2===0?1.2:-1.4);const ne=1+Math.sin(bt*.35+wt)*.08;Wt.scale.set(ne,ne,1)}),T.rotation.z=-1.1,P.rotation.z=1.1,T.rotation.x=0,P.rotation.x=0,g.rotation.x=.25,m.rotation.x=-.25;return}if(et.visible=!1,n.rotation.y=0,T.rotation.z=0,P.rotation.z=0,Et>.25||I){const Wt=I?18:Math.min(15,7+Et*.9);mt+=At*Wt;const wt=Math.sin(mt)*(I?.85:.62);g.rotation.x=wt,m.rotation.x=-wt,T.rotation.x=-wt*.85,P.rotation.x=wt*.85,n.position.y=Math.abs(Math.cos(mt))*.06,n.rotation.x=I?.32:.09,z.rotation.x=-.22+Math.sin(mt*1.5)*.16,V.rotation.x=-.22-Math.sin(mt*1.5)*.16}else mt+=At*2.5,g.rotation.x*=.82,m.rotation.x*=.82,T.rotation.x*=.82,P.rotation.x*=.82,n.rotation.x*=.82,n.position.y=Math.sin(mt)*.025,z.rotation.x=-.08+Math.sin(mt)*.05,V.rotation.x=-.08-Math.sin(mt)*.05},setFlash(At){for(const Et of u)Et.emissive.set(At?"#ffffff":"#000000"),Et.emissiveIntensity=At?.85:0}}}function oc(a){const t=$o(),e=new Pt,i=new Pt;e.add(i);const n=a==="boss_samukai"||a==="boss_pythor"||a==="boss_garmadon",o={skeleton:{main:"#e2e8f0",accent:"#94a3b8",dark:"#334155",scale:.96},bone_archer:{main:"#cbd5e1",accent:"#38bdf8",dark:"#1e293b",scale:.96},serpentine:{main:"#65a30d",accent:"#facc15",dark:"#365314",scale:1},stone_charger:{main:"#3f3f46",accent:"#f97316",dark:"#18181b",scale:1.32},shadow_elite:{main:"#2e1065",accent:"#c084fc",dark:"#09090b",scale:1.24},treasure_goblin:{main:"#fef08a",accent:"#f59e0b",dark:"#78350f",scale:1.05},blood_totem:{main:"#1e1b2e",accent:"#ef4444",dark:"#09090b",scale:1.15},fang_altar:{main:"#3b0764",accent:"#a3e635",dark:"#18181b",scale:1.15},shadow_pillar:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:1.2},boss_samukai:{main:"#f8fafc",accent:"#ef4444",dark:"#7f1d1d",scale:2},boss_pythor:{main:"#7c3aed",accent:"#a3e635",dark:"#3b0764",scale:2.05},boss_garmadon:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:2.3}}[a];i.scale.setScalar(o.scale);const r=a==="boss_pythor"||a==="shadow_pillar",l=r?new Yt({color:o.main,roughness:.45,metalness:.15}):ks(`${a}_main`,o.main,.45,.15),c=r?new Yt({color:o.accent,roughness:.3,metalness:.35,emissive:o.accent,emissiveIntensity:.42}):ks(`${a}_accent`,o.accent,.3,.35,void 0,n||a==="stone_charger"||a==="shadow_elite"||a==="treasure_goblin"||a==="blood_totem"||a==="fang_altar"?o.accent:void 0,a==="boss_samukai"?.52:n||a==="blood_totem"||a==="fang_altar"?.36:a==="treasure_goblin"?.35:.15),h=r?new Yt({color:o.dark,roughness:.55,metalness:.2}):ks(`${a}_dark`,o.dark,.55,.2),d=r?new Yt({color:"#ffffff",roughness:.35,metalness:.05,map:ol(a)}):ks(`${a}_face`,"#ffffff",.35,.05,ol(a)),u=[],f=(z,V)=>{z.userData.origMat=V,u.push(z)};if(a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"){const z=new L(new Lt(.64,.75,.28,8),h);z.position.y=.14,f(z,h);const V=new L(a==="shadow_pillar"?new Rt(.68,1.55,.68):new Lt(.32,.44,1.45,8),l);V.position.y=.96,f(V,l);const F=new L(new Lt(.46,.46,.18,8),c);F.position.y=1.68,f(F,c);const et=new L(new Ei(.44,0),c);if(et.position.y=2.3,f(et,c),a==="fang_altar"){const X=new xe(.11,.62,6),Q=new L(X,c);Q.position.set(-.34,1.75,0),Q.rotation.z=.28;const ot=new L(X,c);ot.position.set(.34,1.75,0),ot.rotation.z=-.28,f(Q,c),f(ot,c),i.add(Q,ot)}const rt=new L(new Je(.76,.06,6,20),c);rt.rotation.x=Math.PI*.5,rt.position.y=.08,f(rt,c),i.add(z,V,F,et,rt),Qs(i);let pt=Math.random()*Math.PI*2,St="normal",Xt="";return{group:e,update(X,Q,ot,it,mt,bt,It){pt+=X*4.2,et.position.y=2.3+Math.sin(pt)*.16,et.rotation.y+=X*3.4,rt.rotation.z+=X*2.2,a==="shadow_pillar"&&It?.elementColor&&It.elementColor!==Xt&&(Xt=It.elementColor,c.color.set(It.elementColor),c.emissive.set(It.elementColor));const At=it>0?"flash":mt>0?"chill":bt>0?"burn":"normal";if(At!==St){St=At;const Et=rl();for(const Ot of u)Ot.material=At==="normal"?Ot.userData.origMat:Et[At]}}}}let g=null,v=null;const m=[];if(a==="serpentine"||a==="boss_pythor"){const z=new L(t.tailSeg,l);z.position.set(0,.34,0),f(z,l),i.add(z);for(let V=0;V<3;V++){const F=new L(t.tailSeg,V%2===0?c:l);F.scale.set(.82-V*.16,.72,.82-V*.16),F.position.set(0,.18,-.28-V*.24),F.rotation.x=Math.PI*.38,f(F,F.material),i.add(F),m.push(F)}}else{const z=new L(t.hip,h);z.position.y=.46,f(z,h),i.add(z),g=new Pt,g.position.set(-.14,.42,0);const V=new L(t.leg,h);V.position.y=-.21,f(V,h),g.add(V),i.add(g),v=new Pt,v.position.set(.14,.42,0);const F=new L(t.leg,h);F.position.y=-.21,f(F,h),v.add(F),i.add(v)}const p=a==="serpentine"||a==="boss_pythor"?.76:.81,M=new L(t.torso,l);M.position.y=p,a==="stone_charger"&&M.scale.set(1.22,1.05,1.15),f(M,l),i.add(M);const x=new Pt;x.position.y=p+.51,i.add(x);const y=[d,l,l],C=new L(t.headCyl,y);C.rotation.y=Math.PI,f(C,y),x.add(C);const T=new L(t.stud,l);if(T.position.y=.25,f(T,l),x.add(T),a==="bone_archer"){const z=new L(new Lt(.3,.32,.22,12),h);z.position.y=.16,f(z,h),x.add(z)}else if(a==="serpentine"||a==="boss_pythor"){const z=new L(new xe(.18,.42,6),c);z.position.set(0,.34,-.05),z.rotation.x=-.4,f(z,c),x.add(z)}else if(a==="stone_charger"){const z=new L(new xe(.08,.28,6),c);z.position.set(-.22,.24,.06),z.rotation.z=.5;const V=new L(new xe(.08,.28,6),c);V.position.set(.22,.24,.06),V.rotation.z=-.5,f(z,c),f(V,c),x.add(z,V)}else if(a==="shadow_elite"){const z=new L(t.cape,h);z.position.set(0,p-.12,-.22),z.rotation.x=.16,f(z,h),i.add(z)}let A=null,P=null,w=null;if(a==="boss_pythor"&&(P=new L(new Je(.68,.045,6,22),c),P.rotation.x=Math.PI*.5,P.position.y=.08,P.visible=!1,f(P,c),i.add(P)),a==="boss_samukai"){const z=new L(new Lt(.35,.36,.26,12),h);z.position.y=.21;const V=new L(new Rt(.64,.12,.58),h);V.position.y=.32;const F=new L(new Rt(.22,.15,.14),c);F.position.set(0,.31,.26),f(z,h),f(V,h),f(F,c),x.add(z,V,F),A=new L(new Je(.65,.045,6,22),c),A.rotation.x=Math.PI*.5,A.position.y=.08,f(A,c),i.add(A)}else if(a==="boss_garmadon"){const z=new L(new Lt(.33,.36,.24,12),h);z.position.y=.18;const V=new L(new Rt(.46,.16,.38),c);V.position.y=.36;const F=new L(new xe(.07,.35,6),c);F.position.set(-.26,.36,.08),F.rotation.z=.45;const et=new L(new xe(.07,.35,6),c);et.position.set(.26,.36,.08),et.rotation.z=-.45,f(z,h),f(V,c),f(F,c),f(et,c),x.add(z,V,F,et);const rt=new L(t.cape,c);rt.position.set(0,p-.14,-.24),rt.rotation.x=.2,f(rt,c),i.add(rt),w=new L(new Je(.75,.05,6,24),c),w.rotation.x=Math.PI*.5,w.position.y=.09,f(w,c),i.add(w)}else if(a==="treasure_goblin"){const z=new L(new Rt(.58,.42,.4),c);z.position.set(0,p+.04,-.34);const V=new L(new Rt(.6,.1,.42),h);V.position.set(0,p+.08,-.34);const F=new L(t.stud,c);F.position.set(0,p+.28,-.34),f(z,c),f(V,h),f(F,c),i.add(z,V,F)}const S=[],D=(z,V)=>{const F=new Pt;F.position.set(-.37,z,0);const et=new L(t.arm,l);et.position.y=-.18;const rt=Js(h);f(et,l),f(rt,h),F.add(et,rt);const pt=new Pt;pt.position.set(.37,z,0);const St=new L(t.arm,l);St.position.y=-.18;const Xt=Js(h);if(f(St,l),f(Xt,h),pt.add(St,Xt),a==="bone_archer"){const X=new L(new Je(.26,.035,6,12,Math.PI),c);X.rotation.z=-Math.PI*.5,X.position.set(0,-.26,.22),f(X,c),pt.add(X)}else if(a!=="treasure_goblin"){const X=new L(t.swordBlade,c);if(X.position.set(0,-.26,.34),X.rotation.x=Math.PI*.45,f(X,c),pt.add(X),a==="shadow_elite"||a==="boss_samukai"||a==="boss_garmadon"){const Q=new L(t.swordBlade,c);Q.position.set(0,-.26,.34),Q.rotation.x=Math.PI*.45,f(Q,c),F.add(Q)}}i.add(F,pt),S.push(F,pt)};D(p+.19),(a==="boss_samukai"||a==="boss_garmadon")&&D(p-.07),Qs(i);let O=Math.random()*Math.PI*2,H="normal",q=!1,Y=1;return{group:e,update(z,V,F,et,rt,pt,St){e.rotation.y=F;const Xt=St?.isTransforming?14:V>.1?6+V*1.1:2.5;O+=z*Xt;const X=V>.1?Math.sin(O)*.55:Math.sin(O)*.08;if(g&&v&&(g.rotation.x=X,v.rotation.x=-X),m.forEach((ot,it)=>{ot.position.x=Math.sin(O-it*.7)*(.09+it*.05)}),S.forEach((ot,it)=>{const mt=it%2===0?-1:1;St?.isTransforming||a==="boss_samukai"&&e.position.y>.35?(ot.rotation.x=-1.25,ot.rotation.z=mt*.72):(ot.rotation.z=0,ot.rotation.x=-.35+X*.65*mt)}),A){A.rotation.z+=z*4;const ot=e.position.y>.35?1.25+Math.sin(O*1.5)*.15:1;A.scale.setScalar(ot)}if(a==="boss_pythor"){const ot=St?.stealthAlpha??1,it=ot<.99;for(const bt of[l,c,h,d])bt.transparent!==it&&(bt.transparent=it,bt.needsUpdate=!0),bt.opacity=ot;St?.transformStage===3&&!q&&(q=!0,l.color.set("#f8fafc"),h.color.set("#cbd5e1"),c.color.set("#e879f9"),c.emissive.set("#d946ef"),P&&(P.visible=!0)),P&&P.visible&&(P.rotation.z+=z*3.8);const mt=St?.transformStage===3?1.12:1;Y+=(mt-Y)*Math.min(1,z*6),i.scale.setScalar(o.scale*Y)}if(a==="boss_garmadon"){const ot=St?.transformStage===3?1.28:1;Y+=(ot-Y)*Math.min(1,z*6),i.scale.setScalar(o.scale*Y),w&&(w.rotation.z+=z*(St?.transformStage===3?6.5:3.2),w.scale.setScalar(St?.transformStage===3?1.22:1))}i.position.y=St?.isTransforming?.35+Math.abs(Math.sin(O*.8))*.25:V>.1?Math.abs(Math.cos(O))*.05:0;const Q=et>0?"flash":rt>0?"chill":pt>0?"burn":"normal";if(Q!==H){H=Q;const ot=rl();for(const it of u)it.material=Q==="normal"?it.userData.origMat:ot[Q]}}}}function Dm(a){const t=new Pt,e=new Yt({color:"#fbbf24",roughness:.22,metalness:.78,emissive:"#d97706",emissiveIntensity:.25}),i=new Yt({color:"#1e293b",roughness:.45,metalness:.35});if(a==="gold_titan"){const n=new L(new Rt(1.4,1.5,.9),e);n.position.y=2;const s=new L(new Lt(.28,.28,.15,16),new oe({color:"#38bdf8"}));s.rotation.x=Math.PI*.5,s.position.set(0,2.1,.45);const o=new L(new Rt(.68,.58,.62),e);o.position.y=3.05;const r=new L(new Rt(.48,1.2,.56),i);r.position.set(-.42,.6,0);const l=new L(new Rt(.48,1.2,.56),i);l.position.set(.42,.6,0);const c=new L(new Rt(.45,1.35,.48),e);c.position.set(-1.05,1.9,.2);const h=new L(new Rt(.45,1.35,.48),e);h.position.set(1.05,1.9,.2),t.add(n,s,o,r,l,c,h)}else if(a==="element_dragon"){const n=new Yt({color:"#22c55e",emissive:"#15803d",emissiveIntensity:.3,roughness:.3}),s=new L(new Rt(.85,.65,1.15),n);s.position.set(0,2.5,1.2);const o=new L(new xe(.1,.6,6),e);o.position.set(-.28,2.95,.9),o.rotation.x=-.5;const r=o.clone();r.position.x=.28;const l=new L(new Rt(.95,.72,1.9),n);l.position.set(0,2.4,-.2);const c=new Rt(2.1,.08,1),h=new L(c,e);h.position.set(-1.45,2.65,-.1),h.rotation.z=.24;const d=new L(c,e);d.position.set(1.45,2.65,-.1),d.rotation.z=-.24,t.add(s,o,r,l,h,d)}else if(a==="bounty_barrage"){const n=new Yt({color:"#dc2626",emissive:"#991b1b",emissiveIntensity:.35,transparent:!0,opacity:.88}),s=new L(new Rt(1.4,.7,3),n);s.position.y=4.2;const o=new L(new xe(.65,1.1,4),e);o.rotation.x=Math.PI*.5,o.rotation.y=Math.PI*.25,o.position.set(0,4.3,1.95);const r=new oe({color:"#fef3c7",transparent:!0,opacity:.85,side:ee}),l=new L(new We(1.5,1.4),r);l.position.set(0,5.2,0),t.add(s,o,l)}else if(a==="spinjitzu_turret"){const n=new Yt({color:"#2563eb",emissive:"#1d4ed8",emissiveIntensity:.25,roughness:.3}),s=new L(new Lt(.65,.8,.45,8),i);s.position.y=.22;const o=new L(new Lt(.48,.52,.62,12),n);o.position.y=.75;const r=new Lt(.08,.08,.95,8),l=new L(r,e);l.rotation.x=Math.PI*.5,l.position.set(-.22,.82,.55);const c=l.clone();c.position.x=.22,t.add(s,o,l,c)}else{const n=new oe({color:"#fef08a"}),s=new L(new Lt(.45,.38,.85,8),n);s.position.y=1.95;const o=new L(new xe(.62,.35,8),e);o.position.y=2.52;const r=new L(new Lt(.32,.2,.22,8),i);r.position.y=1.42;const l=new L(new Je(1.15,.05,8,28),new oe({color:"#fde047",transparent:!0,opacity:.75}));l.rotation.x=Math.PI*.5,l.position.y=.2,t.add(s,o,r,l)}return Qs(t),t}function Ws(a,t,e,i,n){const s=a.getPixelRatio(),o=e.aspect,r=Math.max(1,i.clientWidth),l=Math.max(1,i.clientHeight);try{a.setPixelRatio(1),a.setSize(1920,1080,!1),e.aspect=16/9,e.updateProjectionMatrix(),a.render(t,e);const c=a.domElement.toDataURL("image/png"),h=document.createElement("a");return h.href=c,h.download=n.endsWith(".png")?n:`${n}.png`,document.body.appendChild(h),h.click(),h.remove(),!0}catch{return!1}finally{a.setPixelRatio(s),a.setSize(r,l,!1),e.aspect=o,e.updateProjectionMatrix(),a.render(t,e)}}class Lm{constructor(t,e,i,n,s,o,r){_(this,"scene");_(this,"camera");_(this,"renderer");_(this,"container");_(this,"fxSystem");_(this,"cinematicDirector");_(this,"onStateChange");_(this,"active",!1);_(this,"state");_(this,"ninjaRig",null);_(this,"bossRig",null);_(this,"actorPos",{x:0,z:14});_(this,"actorFacing",0);_(this,"actorScaleHeight",1.1);_(this,"draggingMode","none");_(this,"lastPointerX",0);_(this,"lastPointerY",0);_(this,"animClock",0);_(this,"onPointerDown",t=>{!this.active||this.cinematicDirector.isActive()||t.target===this.renderer.domElement&&(this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.draggingMode=t.button===2||t.shiftKey?"pan":"orbit")});_(this,"onPointerMove",t=>{if(!this.active||this.draggingMode==="none")return;const e=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.state.keyframe="custom",this.draggingMode==="orbit"?(this.state.yaw-=e*.008,this.state.pitch=Math.max(-.15,Math.min(1.15,this.state.pitch+i*.006))):(this.state.lateralOffset=Math.max(-4,Math.min(4,this.state.lateralOffset-e*.012)),this.state.heightOffset=Math.max(.2,Math.min(4.2,this.state.heightOffset+i*.012))),this.emitState()});_(this,"onPointerUp",()=>{this.draggingMode="none"});_(this,"onWheel",t=>{!this.active||this.cinematicDirector.isActive()||(t.preventDefault(),this.state.keyframe="custom",this.state.distance=Math.max(2.6,Math.min(18,this.state.distance+t.deltaY*.006)),this.emitState())});_(this,"onContextMenu",t=>{this.active&&t.preventDefault()});this.scene=t,this.camera=e,this.renderer=i,this.container=n,this.fxSystem=s,this.cinematicDirector=o,this.onStateChange=r;const l=Ee.intro_kai;this.state={slotId:"intro_kai",zoneId:l.defaultZoneId,pose:l.startPreset.pose,frozen:!1,keyframe:"start",yaw:l.startPreset.yaw,pitch:l.startPreset.pitch,distance:l.startPreset.distance,heightOffset:l.startPreset.heightOffset,lateralOffset:l.startPreset.lateralOffset,videoSourceKind:"3d_realtime",videoFileName:null,expectedFileName:"intro_kai.mp4",statusMessage:"左键拖拽旋转视角 · 滚轮缩放 · 右键调整构图高度"};const c=this.renderer.domElement;c.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),c.addEventListener("wheel",this.onWheel,{passive:!1}),c.addEventListener("contextmenu",this.onContextMenu)}isActive(){return this.active}getState(){return{...this.state}}getActorFocus(){return{...this.actorPos}}getNinjaRig(){return this.ninjaRig}getBossRig(){return this.bossRig}enter(t="intro_kai"){this.active=!0,this.selectSlot(t)}exit(){this.active=!1,this.draggingMode="none",this.clearActors()}selectSlot(t){const e=Ee[t];this.state.slotId=t,this.state.zoneId=e.defaultZoneId,this.state.keyframe="start",this.state.frozen=!1,this.applyCameraPreset(e.startPreset),this.spawnActorForSlot(t),this.placeActorAtZone(e.defaultZoneId),this.refreshVideoStatus(),this.state.statusMessage=`已切换到【${e.label}】，推荐视频文件名：public/videos/${t}.mp4`,this.emitState()}selectZone(t){if(!oi[t])return;this.state.zoneId=t,this.placeActorAtZone(t);const e=bi.find(i=>i.id===t)?.name??t;this.state.statusMessage=`已转移拍摄场景到【${e}】`,this.emitState()}setPose(t){this.state.pose=t;const e=Ee[this.state.slotId];t==="spinjitzu"?this.fxSystem.spawnSkillFx("spinjitzu",{x:this.actorPos.x,z:this.actorPos.z,radius:3.2,duration:.9,color:e.accentColor}):(t==="victory"||t==="boss_roar")&&this.fxSystem.spawnSkillFx("shockwave",{x:this.actorPos.x,z:this.actorPos.z,radius:4.2,duration:.6,color:e.accentColor}),this.emitState()}toggleFrozen(){this.state.frozen=!this.state.frozen,this.state.statusMessage=this.state.frozen?"画面已定格，可自由绕行选角度后点击拍图":"动作已恢复播放",this.emitState()}applyKeyframe(t){const e=Ee[this.state.slotId],i=t==="start"?e.startPreset:e.endPreset;this.state.keyframe=t,this.applyCameraPreset(i),this.state.statusMessage=t==="start"?"已定位到推荐【首帧机位】":"已定位到推荐【尾帧机位】",this.emitState()}resetCamera(){const t=this.state.keyframe==="end"?"end":"start";this.applyKeyframe(t)}captureCurrentFrame(){const t=this.state.keyframe==="start"?"start":this.state.keyframe==="end"?"end":"custom",e=`${this.state.slotId}_${t}.png`,i=Ws(this.renderer,this.scene,this.camera,this.container,e);this.state.statusMessage=i?`✅ 已导出 1920×1080 纯净截图：${e}`:"❌ 截图导出失败，请重试",this.emitState()}captureStartAndEndPair(){const t=Ee[this.state.slotId],e={keyframe:this.state.keyframe,yaw:this.state.yaw,pitch:this.state.pitch,distance:this.state.distance,heightOffset:this.state.heightOffset,lateralOffset:this.state.lateralOffset,pose:this.state.pose,actorFacing:this.actorFacing};this.applyCameraPreset(t.startPreset),this.updateCameraNow(),this.stepActorPose(.016);const i=Ws(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_start.png`);this.applyCameraPreset(t.endPreset),this.updateCameraNow(),this.stepActorPose(.016);const n=Ws(this.renderer,this.scene,this.camera,this.container,`${this.state.slotId}_end.png`);this.state.keyframe=e.keyframe,this.state.yaw=e.yaw,this.state.pitch=e.pitch,this.state.distance=e.distance,this.state.heightOffset=e.heightOffset,this.state.lateralOffset=e.lateralOffset,this.state.pose=e.pose,this.actorFacing=e.actorFacing,this.updateCameraNow(),this.state.statusMessage=i&&n?`✅ 已连拍首尾两帧：${this.state.slotId}_start.png & _end.png`:"⚠️ 部分截图导出未成功，请检查浏览器下载权限",this.emitState()}buildPreviewRequest(){const t=Ee[this.state.slotId];return{kind:t.kind,slotId:t.slotId,ninjaId:t.ninjaId,bossKind:t.bossKind,focusX:this.actorPos.x,focusZ:this.actorPos.z,focusFacing:this.actorFacing,title:t.title,subtitle:t.subtitle,accentColor:t.accentColor,badge:t.badge}}refreshVideoStatus(){const t=this.cinematicDirector.resolveVideoSource(this.state.slotId);this.state.videoSourceKind=t.kind,this.state.videoFileName=t.fileName,this.state.expectedFileName=`${this.state.slotId}.mp4`,this.emitState()}update(t){this.active&&(this.state.frozen||(this.animClock+=t,this.stepActorPose(t)),this.updateCameraNow())}stepActorPose(t){const e=this.state.frozen?0:t,i=this.state.pose,n=Ee[this.state.slotId];if(this.ninjaRig){const s=i==="run"||i==="spinjitzu"?6.5:i==="dash"?9:0,o=i==="dash",r=i==="spinjitzu",l=n.ninjaId?fe[n.ninjaId].accentColor:"#fbbf24";this.ninjaRig.update(e,s,this.actorFacing,o,r,l);const c=i==="victory"?Math.abs(Math.sin(this.animClock*4.5))*.42:i==="dash"?.14:0;this.ninjaRig.group.position.set(this.actorPos.x,c,this.actorPos.z)}if(this.bossRig){const s=i==="boss_roar"||i==="run"?4.4:0;this.bossRig.update(e,s,this.actorFacing,0,0,0);const o=i==="boss_roar"?Math.abs(Math.sin(this.animClock*3.8))*.18:0;this.bossRig.group.position.set(this.actorPos.x,o,this.actorPos.z)}}updateCameraNow(){const{yaw:t,pitch:e,distance:i,heightOffset:n,lateralOffset:s}=this.state,o=Math.cos(e),r=this.actorPos.x+Math.sin(t)*o*i+Math.cos(t)*s,l=Math.max(.45,n+Math.sin(e)*i),c=this.actorPos.z+Math.cos(t)*o*i-Math.sin(t)*s;this.camera.position.set(r,l,c),this.camera.lookAt(this.actorPos.x+Math.cos(t)*s*.35,this.actorScaleHeight,this.actorPos.z-Math.sin(t)*s*.35)}applyCameraPreset(t){this.state.yaw=t.yaw,this.state.pitch=t.pitch,this.state.distance=t.distance,this.state.heightOffset=t.heightOffset,this.state.lateralOffset=t.lateralOffset,this.state.pose=t.pose,this.actorFacing=t.actorFacing}spawnActorForSlot(t){this.clearActors();const e=Ee[t];e.ninjaId?(this.ninjaRig=ac(e.ninjaId),this.scene.add(this.ninjaRig.group),this.actorScaleHeight=1.05):e.bossKind&&(this.bossRig=oc(e.bossKind),this.scene.add(this.bossRig.group),this.actorScaleHeight=1.65)}placeActorAtZone(t){const e=oi[t]??oi.dojo_plaza;this.actorPos={x:e.x,z:e.z},this.ninjaRig&&this.ninjaRig.group.position.set(e.x,0,e.z),this.bossRig&&this.bossRig.group.position.set(e.x,0,e.z)}clearActors(){this.ninjaRig&&(this.scene.remove(this.ninjaRig.group),this.ninjaRig=null),this.bossRig&&(this.scene.remove(this.bossRig.group),this.bossRig=null)}emitState(){this.onStateChange(this.getState())}dispose(){this.clearActors();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),t.removeEventListener("wheel",this.onWheel),t.removeEventListener("contextmenu",this.onContextMenu)}}const km=4.2;class Im{constructor(){_(this,"statsMap",new Map);_(this,"cooldowns",new Map);_(this,"enemyAuras",new Map);_(this,"elapsedSec",0);_(this,"isResolvingReaction",!1);_(this,"ninjaId","kai");this.reset()}reset(t="kai"){this.ninjaId=t,this.elapsedSec=0,this.isResolvingReaction=!1,this.statsMap.clear(),this.cooldowns.clear(),this.enemyAuras.clear();for(const e of tn)this.statsMap.set(e.id,{id:e.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}),this.cooldowns.set(e.id,0)}setNinjaId(t){this.ninjaId=t}update(t,e){this.elapsedSec+=t;for(const[i,n]of this.cooldowns.entries())n>0&&this.cooldowns.set(i,Math.max(0,n-t));for(const[i,n]of this.enemyAuras.entries()){if(e&&!e.has(i)){this.enemyAuras.delete(i);continue}for(const[s,o]of n.entries())o<=this.elapsedSec&&n.delete(s);n.size===0&&this.enemyAuras.delete(i)}}syncActiveSynergies(t){const e=new Set,i=new Set;for(const n of t)e.add(n.id),i.add(ae[n.id].element);for(const n of tn){const s=this.statsMap.get(n.id);if(!s)continue;const o=i.has(n.elements[0])&&i.has(n.elements[1]),r=e.has(n.skillsHint[0])&&e.has(n.skillsHint[1]);s.active=o||r}return this.getStats()}previewNewSynergies(t,e){if(t.some(l=>l.id===e))return[];const i=new Set(t.map(l=>ae[l.id].element)),n=new Set(t.map(l=>l.id)),s=new Set(i);s.add(ae[e].element);const o=new Set(n);o.add(e);const r=[];for(const l of tn){if(i.has(l.elements[0])&&i.has(l.elements[1])||n.has(l.skillsHint[0])&&n.has(l.skillsHint[1]))continue;(s.has(l.elements[0])&&s.has(l.elements[1])||o.has(l.skillsHint[0])&&o.has(l.skillsHint[1]))&&r.push(l.id)}return r}getStats(){return tn.map(t=>{const e=this.statsMap.get(t.id);return e?{...e}:{id:t.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}})}isSynergyActive(t){return this.statsMap.get(t)?.active??!1}tryTriggerElementReaction(t,e,i,n,s,o){if(this.isResolvingReaction)return;const r=this.getOrCreateAuraMap(t.id);t.burnTimer>0&&!r.has("fire")&&r.set("fire",this.elapsedSec+Math.min(t.burnTimer,2.5)),t.shockTimer>0&&!r.has("lightning")&&r.set("lightning",this.elapsedSec+Math.min(t.shockTimer,2.5)),t.chillTimer>0&&!r.has("ice")&&r.set("ice",this.elapsedSec+Math.min(t.chillTimer,2.5));for(const l of tn){const c=this.statsMap.get(l.id);if(!c||!c.active||(this.cooldowns.get(l.id)??0)>0)continue;const[d,u]=l.elements;let f=null;if(e===d?f=u:e===u&&(f=d),!(!f||(r.get(f)??0)<=this.elapsedSec)){r.delete(f),this.executeSynergy(l.id,t,t.x,t.z,i,n,s,o);break}}r.set(e,this.elapsedSec+km)}triggerDirectSynergy(t,e,i,n,s,o,r){if(this.isResolvingReaction)return!1;const l=this.statsMap.get(t);return!l||!l.active||(this.cooldowns.get(t)??0)>0?!1:(this.executeSynergy(t,null,e,i,n,s,o,r),!0)}getOrCreateAuraMap(t){let e=this.enemyAuras.get(t);return e||(e=new Map,this.enemyAuras.set(t,e)),e}executeSynergy(t,e,i,n,s,o,r,l){const c=kn[t],h=this.statsMap.get(t);if(h){this.isResolvingReaction=!0,this.cooldowns.set(t,c.cooldown);try{const u=1+.25*(s.mods.elem_overload??0),f=this.ninjaId==="kai"?1.15:1,g=c.baseDamage*s.damageMultiplier*u*f,v=c.radius*c.radius;let m=0;const p=(x,y,C)=>{if(x.hp<=0)return;const T=x.hp;r(x,y,C,!0);const A=Math.max(0,Math.min(T,y));m+=A};switch(t){case"overload_blast":{for(const x of o){if(x.hp<=0)continue;const y=x.x-i,C=x.z-n,T=y*y+C*C;if(T<=v&&(p(x,g,"fire"),!x.isBoss&&T>.001)){const A=Math.sqrt(T),P=1.6;x.x+=y/A*P,x.z+=C/A*P}}l.onScreenShake(.28);break}case"superconduct_storm":{for(const x of o){if(x.hp<=0)continue;const y=x.x-i,C=x.z-n;y*y+C*C<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,4),x.chillTimer=Math.max(x.chillTimer,3.2))}l.onScreenShake(.2);break}case"quake_pull":{for(const x of o){if(x.hp<=0)continue;const y=i-x.x,C=n-x.z,T=y*y+C*C;if(T<=v){if(!x.isBoss&&T>.25){const A=Math.sqrt(T),P=Math.min(A*.55,2.6);x.x+=y/A*P,x.z+=C/A*P}p(x,g,"earth")}}l.onScreenShake(.32);break}case"melt_steam":{e&&e.hp>0&&p(e,g*1.8,"fire");for(const x of o){if(x.hp<=0||x===e)continue;const y=x.x-i,C=x.z-n;y*y+C*C<=v&&p(x,g*.9,"fire")}l.onScreenShake(.22);break}case"golden_barrage":{const x=[];for(const C of o){if(C.hp<=0)continue;const T=C.x-i,A=C.z-n,P=T*T+A*A;P<=v&&x.push({enemy:C,d2:P})}x.sort((C,T)=>C.d2-T.d2);const y=Math.min(5,x.length);for(let C=0;C<y;C++){const T=x[C].enemy;p(T,g*1.15,"gold"),l.onSpawnFx("gold_kunai",{x:s.x,z:s.z,targetX:T.x,targetZ:T.z,color:c.color,isGolden:1})}l.onScreenShake(.18);break}case"tide_counter":{for(const x of o){if(x.hp<=0)continue;const y=x.x-i,C=x.z-n,T=y*y+C*C;if(T<=v&&(p(x,g,"lightning"),x.shockTimer=Math.max(x.shockTimer,3),!x.isBoss&&T>.001)){const A=Math.sqrt(T),P=2.1;x.x+=y/A*P,x.z+=C/A*P}}l.onScreenShake(.25);break}}const M=Math.max(Math.round(m),Math.round(g));h.triggerCount+=1,h.totalDamage+=M,h.lastTriggeredAt=this.elapsedSec,l.onSynergyTriggered(t,M,i,n),l.onSpawnFx("synergy_burst",{x:i,z:n,radius:c.radius,color:c.color,synergyId:t}),l.onPlaySfx("synergy")}finally{this.isResolvingReaction=!1}}}}const zm=.16,ll=2.2,Um=.22;class Nm{constructor(){_(this,"skills",[]);_(this,"projectiles",[]);_(this,"delayedWaves",[]);_(this,"orbHitCooldowns",new Map);_(this,"synergySystem",new Im);_(this,"ninjaId","kai");_(this,"nextProjId",1);_(this,"spinjitzuTickTimer",0);_(this,"dashTimer",0);_(this,"dashDirX",0);_(this,"dashDirZ",1);_(this,"orbitAngle",0);_(this,"fxPulseTimer",0);_(this,"shieldRegenCarry",0)}reset(t,e,i,n,s,o){this.ninjaId=t;const r=fe[t];this.skills=[{id:r.initialSkill,level:1,maxLevel:Ps,cooldownTimer:.2,maxCooldown:ae[r.initialSkill].baseCooldown,isGolden:!1}],this.projectiles=[],this.delayedWaves=[],this.orbHitCooldowns.clear(),this.synergySystem.reset(t),this.synergySystem.syncActiveSynergies(this.skills),this.nextProjId=1,this.spinjitzuTickTimer=0,this.dashTimer=0,this.orbitAngle=0,this.fxPulseTimer=0,this.shieldRegenCarry=0;const l=r.baseHp+i,c=t==="zane"?35:0,h=t==="jay"?ll*.85:ll,d={twin_echo:0,magnet_amp:0,wind_step:0,crit_art:0,elem_overload:0,shield_regen:0,spin_extend:0,reroll_blessing:0};return{x:0,z:0,vx:0,vz:0,facing:0,hp:l,maxHp:l,shield:c,maxShield:c,level:1,xp:0,xpToNext:24,revivesLeft:o,dashCooldown:0,dashMaxCooldown:h,isDashing:!1,spinjitzuCharge:50,spinjitzuActiveTimer:0,spinjitzuMaxTimer:4,invulnTimer:0,speedMultiplier:s,damageMultiplier:r.baseDamage*e,critChance:.05+(t==="kai"?.08:0),magnetRadius:3.6+n,rerollsLeft:1,frenzyTimer:0,frenzyMaxTimer:8,secondWindCount:0,secondWindCooldown:0,mods:d}}getSkills(){return this.skills.map(t=>({...t}))}getSynergies(){return this.synergySystem.getStats()}getSynergySystem(){return this.synergySystem}getProjectiles(){return this.projectiles}addCharge(t,e){const n=1+.2*(t.mods.spin_extend??0);t.spinjitzuCharge=Math.min(100,t.spinjitzuCharge+e*n)}triggerDash(t,e,i,n,s){if(t.dashCooldown>0||t.isDashing)return!1;let o=e,r=i;const l=Math.hypot(o,r);l<.01?(o=Math.sin(t.facing),r=Math.cos(t.facing)):(o/=l,r/=l),this.dashDirX=o,this.dashDirZ=r,this.dashTimer=Um,t.isDashing=!0,t.dashCooldown=t.dashMaxCooldown,t.invulnTimer=Math.max(t.invulnTimer,.36);const c=fe[n].baseSpeed*t.speedMultiplier*2.85;return t.vx=o*c,t.vz=r*c,t.facing=Math.atan2(o,r),s.onPlaySfx("dash"),s.onSpawnFx("dash",{x:t.x,z:t.z,dirX:o,dirZ:r,color:fe[n].accentColor}),!0}triggerSpinjitzu(t,e,i){if(t.spinjitzuCharge<100||t.spinjitzuActiveTimer>0)return!1;const n=fe[e];return t.spinjitzuCharge=0,t.spinjitzuActiveTimer=t.spinjitzuMaxTimer,t.invulnTimer=Math.max(t.invulnTimer,.6),this.spinjitzuTickTimer=.01,i.onPlaySfx("spinjitzu"),i.onScreenShake(.24),i.onBanner(`${n.spinjitzuName}！`,n.accentColor),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.8,color:n.color,accentColor:n.accentColor}),!0}update(t,e,i,n,s){const o=new Set;for(const v of i)v.hp>0&&o.add(v.id);if(this.synergySystem.update(t,o),e.invulnTimer>0&&(e.invulnTimer=Math.max(0,e.invulnTimer-t)),e.frenzyTimer>0&&(e.frenzyTimer=Math.max(0,e.frenzyTimer-t)),e.secondWindCooldown>0&&(e.secondWindCooldown=Math.max(0,e.secondWindCooldown-t)),e.dashCooldown>0&&(e.dashCooldown=Math.max(0,e.dashCooldown-t)),this.dashTimer>0)if(this.dashTimer-=t,this.dashTimer<=0)this.dashTimer=0,e.isDashing=!1;else{const v=fe[this.ninjaId].baseSpeed*e.speedMultiplier*2.85;e.vx=this.dashDirX*v,e.vz=this.dashDirZ*v}const r=e.mods.shield_regen??0;if(r>0&&e.shield<e.maxShield&&(this.shieldRegenCarry+=2.5*r*t,this.shieldRegenCarry>=1)){const v=Math.floor(this.shieldRegenCarry);this.shieldRegenCarry-=v,e.shield=Math.min(e.maxShield,e.shield+v)}const l=this.ninjaId==="lloyd"?3.2:1.6;e.spinjitzuActiveTimer<=0&&this.addCharge(e,l*t),e.spinjitzuActiveTimer>0&&(e.spinjitzuActiveTimer=Math.max(0,e.spinjitzuActiveTimer-t),this.spinjitzuTickTimer-=t,this.spinjitzuTickTimer<=0&&(this.spinjitzuTickTimer=zm,this.performSpinjitzuPulse(e,i,n,s)));for(let v=this.delayedWaves.length-1;v>=0;v--){const m=this.delayedWaves[v];m.delay-=t,m.delay<=0&&(this.delayedWaves.splice(v,1),this.executeEarthShockwave(m.x,m.z,m.radius,m.damage,m.isGolden,!0,e,i,n,s))}const c=e.spinjitzuActiveTimer>0?2:1,h=e.frenzyTimer>0?2:1,d=c*h,u=e.mods.twin_echo??0,f=Math.max(.45,1-.12*u);for(const v of this.skills){const m=ae[v.id],p=1-(v.level-1)*.05;v.maxCooldown=Math.max(.28,m.baseCooldown*p*f),v.cooldownTimer-=t*d,v.cooldownTimer<=0&&(v.cooldownTimer=v.maxCooldown,this.castSkill(v,e,i,n,s))}const g=this.skills.find(v=>v.id==="green_orb");g&&this.updateGreenOrbs(t,g,e,i,n,s),this.updateProjectiles(t,e,i,n,s)}rollUpgradeCards(t){const e=[];for(const s of this.skills){if(s.level>=s.maxLevel)continue;const o=ae[s.id],r=s.level+1,l=r===Ps;e.push({kind:"upgrade_skill",skillId:s.id,title:l?o.lv5Name:`${o.name} Lv.${r}`,subtitle:l?"黄金终阶觉醒":`武器强化 · ${o.tag}`,description:l?o.lv5Description:`伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${s.level} → Lv.${r}）。`,currentLevel:s.level,nextLevel:r,isGoldenNext:l,badgeColor:l?"#facc15":o.color})}if(this.skills.length<Ys)for(const s of ic){if(this.skills.some(r=>r.id===s.id))continue;const o=this.synergySystem.previewNewSynergies(this.skills,s.id);e.push({kind:"new_skill",skillId:s.id,title:s.name,subtitle:`新忍术接入 · ${s.tag}`,description:s.description,currentLevel:0,nextLevel:1,unlocksSynergies:o.length>0?o:void 0,badgeColor:s.color})}for(const s of ym){const o=t.mods[s.id]??0;o>=s.maxStacks||e.push({kind:"mod",modId:s.id,title:s.name,subtitle:`秘卷改装 (${o}/${s.maxStacks})`,description:s.description,currentLevel:o,nextLevel:o+1,badgeColor:s.color})}this.shuffleInPlace(e),e.sort((s,o)=>{const r=(s.isGoldenNext?3:0)+(s.unlocksSynergies&&s.unlocksSynergies.length>0?2:0)+(s.kind==="new_skill"?1:0);return((o.isGoldenNext?3:0)+(o.unlocksSynergies&&o.unlocksSynergies.length>0?2:0)+(o.kind==="new_skill"?1:0)-r)*.4+(Math.random()-.5)});const i=[],n=new Set;for(const s of e){const o=s.skillId?`skill:${s.skillId}`:`mod:${s.modId??s.title}`;if(!n.has(o)&&(n.add(o),i.push(s),i.length>=3))break}for(;i.length<3;){const s=i.length;s===0?i.push({kind:"mod",modId:"reroll_blessing",title:"大师能量共鸣",subtitle:"终极强化祝福",description:"回复 35% 最大生命，并额外获得 +2 次重随次数。",badgeColor:"#eab308"}):s===1?i.push({kind:"mod",modId:"elem_overload",title:"元素极限增幅",subtitle:"终极强化祝福",description:"全元素伤害提升 +12%，元素连携爆伤 +25%。",badgeColor:"#f97316"}):i.push({kind:"mod",modId:"crit_art",title:"黄金忍道奥义",subtitle:"终极强化祝福",description:"暴击率提升 +10%，暴击伤害额外提升 +20%。",badgeColor:"#facc15"})}return i}applyUpgradeCard(t,e,i){const n=new Set(this.synergySystem.getStats().filter(o=>o.active).map(o=>o.id));if(e.kind==="new_skill"&&e.skillId){if(this.skills.length<Ys&&!this.skills.some(o=>o.id===e.skillId)){const o=ae[e.skillId];this.skills.push({id:e.skillId,level:1,maxLevel:Ps,cooldownTimer:.15,maxCooldown:o.baseCooldown,isGolden:!1})}}else if(e.kind==="upgrade_skill"&&e.skillId){const o=this.skills.find(r=>r.id===e.skillId);if(o&&o.level<o.maxLevel&&(o.level+=1,o.isGolden=o.level>=Ps,o.isGolden)){const r=ae[o.id];i.onBanner(`★ ${r.lv5Name} 已觉醒！`,"#facc15"),i.onScreenShake(.22)}}else if(e.kind==="mod"&&e.modId){const o=Wo[e.modId],r=t.mods[e.modId]??0;switch(t.mods[e.modId]=Math.min(o.maxStacks+3,r+1),e.modId){case"magnet_amp":t.magnetRadius*=1.4;break;case"wind_step":t.speedMultiplier*=1.1,t.dashMaxCooldown*=.8;break;case"crit_art":t.critChance=Math.min(.95,t.critChance+.1);break;case"shield_regen":t.maxShield+=25,t.shield=Math.min(t.maxShield,t.shield+25);break;case"spin_extend":t.spinjitzuMaxTimer+=1.2;break;case"reroll_blessing":t.rerollsLeft+=2,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.35));break}}const s=this.synergySystem.syncActiveSynergies(this.skills);for(const o of s)if(o.active&&!n.has(o.id)){const r=kn[o.id];i.onBanner(`元素连携点亮：${r.name}！`,r.color)}i.onPlaySfx("upgrade_pick")}performSpinjitzuPulse(t,e,i,n){const s=fe[this.ninjaId],o=s.element,r=3.6*(this.ninjaId==="cole"?1.15:1),l=(24+t.level*2.5)*this.getElementalMult(t,o);let c=!1,h=null;for(const d of e){if(d.hp<=0)continue;const u=d.x-t.x,f=d.z-t.z,g=u*u+f*f,v=r+d.radius;if(g<=v*v&&(c=!0,h||(h=d),this.applySkillDamage(d,l,o,t,e,i,n),!d.isBoss&&g>.001)){const m=Math.sqrt(g),p=this.ninjaId==="cole"?1.35:.75;d.x+=u/m*p,d.z+=f/m*p}}c&&h&&(this.ninjaId==="jay"?i.onSpawnFx("thunder_bolt",{x:t.x,z:t.z,targetX:h.x,targetZ:h.z,color:s.accentColor}):this.ninjaId==="zane"&&(h.chillTimer=Math.max(h.chillTimer,2.5))),i.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:r,color:s.color,accentColor:s.accentColor})}castSkill(t,e,i,n,s){const o=ae[t.id],r=o.element,l=1+(t.level-1)*.24+(t.isGolden?.45:0),c=o.baseDamage*l*this.getElementalMult(e,r);switch(t.id){case"flame_slash":{this.castFlameSlash(t,e,i,c,n,s);break}case"thunder_shuriken":{this.castThunderShuriken(t,e,i,c,n);break}case"frost_shuriken":{this.castFrostShuriken(t,e,i,c,n);break}case"earth_hammer":{this.castEarthHammer(t,e,i,c,n,s);break}case"green_orb":{this.castGreenOrbPulse(t,e,i,c,n);break}case"cyclone_chain":{this.castCycloneChain(t,e,i,c,n,s);break}case"water_shield":{this.castWaterShield(t,e,i,c,n,s);break}case"gold_kunai":{this.castGoldKunai(t,e,i,c,n);break}}}castFlameSlash(t,e,i,n,s,o){const r=ae.flame_slash,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.1)*(t.isGolden?1.25:1)*l,h=this.findNearestEnemy(e.x,e.z,i,c+3),d=h?Math.atan2(h.x-e.x,h.z-e.z):e.facing,u=Math.sin(d),f=Math.cos(d),g=t.isGolden,v=Math.cos(135*Math.PI/180/2);for(const m of i){if(m.hp<=0)continue;const p=m.x-e.x,M=m.z-e.z,x=Math.hypot(p,M);x>c+m.radius||!g&&x>.05&&p/x*u+M/x*f<v||(this.applySkillDamage(m,n,"fire",e,i,s,o),m.burnTimer=Math.max(m.burnTimer,t.isGolden?4:3),m.burnDps=Math.max(m.burnDps,n*(t.isGolden?.45:.25)))}s.onSpawnFx("flame_slash",{x:e.x,z:e.z,angle:d,dirX:u,dirZ:f,radius:c,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castThunderShuriken(t,e,i,n,s){const o=ae.thunder_shuriken,r=this.findNearestEnemies(e.x,e.z,i,o.range,5),l=t.isGolden?5:2+Math.floor(t.level/2),c=t.isGolden?4:1+Math.floor(t.level/2);for(let h=0;h<l;h++){const d=r[h%Math.max(1,r.length)];let u=e.facing+(h-(l-1)/2)*.18;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),r.length===1&&l>1&&(u+=(h-(l-1)/2)*.16));const f=22;this.projectiles.push({id:this.nextProjId++,kind:"thunder",element:"lightning",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.65,life:.75,pierceLeft:t.isGolden?2:0,chainLeft:c,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#fde047":o.color})}s.onSpawnFx("thunder_shuriken",{x:e.x,z:e.z,count:l,color:t.isGolden?"#fde047":o.color,isGolden:t.isGolden?1:0})}castFrostShuriken(t,e,i,n,s){const o=ae.frost_shuriken,r=this.findNearestEnemy(e.x,e.z,i,o.range),l=r?Math.atan2(r.x-e.x,r.z-e.z):e.facing,c=t.isGolden?7:3+Math.floor((t.level-1)/1),h=t.isGolden?.2:.18;for(let d=0;d<c;d++){const u=l+(d-(c-1)/2)*h,f=18.5;this.projectiles.push({id:this.nextProjId++,kind:"frost",element:"ice",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.6,life:.78,pierceLeft:t.isGolden?2:1,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#7dd3fc":o.color})}s.onSpawnFx("frost_shuriken",{x:e.x,z:e.z,angle:l,count:c,color:t.isGolden?"#7dd3fc":o.color,isGolden:t.isGolden?1:0})}castEarthHammer(t,e,i,n,s,o){const r=ae.earth_hammer,l=this.ninjaId==="cole"?1.15:1,c=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.45:1)*l;this.executeEarthShockwave(e.x,e.z,c,n,t.isGolden,!1,e,i,s,o),t.isGolden&&this.delayedWaves.push({delay:.28,x:e.x,z:e.z,radius:c*1.12,damage:n*.85,isGolden:!0})}executeEarthShockwave(t,e,i,n,s,o,r,l,c,h){const d=this.ninjaId==="cole"?2.6:1.9;for(const u of l){if(u.hp<=0)continue;const f=u.x-t,g=u.z-e,v=f*f+g*g,m=i+u.radius;if(v<=m*m&&(this.applySkillDamage(u,n,"earth",r,l,c,h),!u.isBoss)){if(v>.001){const p=Math.sqrt(v);u.x+=f/p*d,u.z+=g/p*d}(s||o)&&(u.stateTimer=Math.max(u.stateTimer,.9))}}c.onScreenShake(s?.25:.16),c.onSpawnFx("earth_quake",{x:t,z:e,radius:i,color:s?"#facc15":ae.earth_hammer.color,isGolden:s?1:0})}castGreenOrbPulse(t,e,i,n,s){const o=t.isGolden?5:2+Math.floor(t.level/2),r=t.isGolden?3.5:2.9,l=t.isGolden?o:Math.min(2,o),c=this.findNearestEnemies(e.x,e.z,i,13.5,l);for(let h=0;h<l;h++){const d=c[h%Math.max(1,c.length)];if(!d)break;const u=this.orbitAngle+h*Math.PI*2/o,f=e.x+Math.cos(u)*r,g=e.z+Math.sin(u)*r,v=Math.atan2(d.x-f,d.z-g),m=16.5;this.projectiles.push({id:this.nextProjId++,kind:"energy_bolt",element:"energy",x:f,z:g,vx:Math.sin(v)*m,vz:Math.cos(v)*m,speed:m,damage:n*.75,radius:.55,life:1,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,targetEnemyId:d.id,color:t.isGolden?"#facc15":ae.green_orb.color})}}updateGreenOrbs(t,e,i,n,s,o){const r=e.isGolden?5:2+Math.floor(e.level/2),l=e.isGolden?3.5:2.9,c=e.isGolden?4.6:3.4;this.orbitAngle=(this.orbitAngle+c*t)%(Math.PI*2);for(const[f,g]of this.orbHitCooldowns.entries()){const v=g-t;v<=0?this.orbHitCooldowns.delete(f):this.orbHitCooldowns.set(f,v)}const h=1+(e.level-1)*.24+(e.isGolden?.45:0),d=ae.green_orb.baseDamage*.72*h*this.getElementalMult(i,"energy");this.fxPulseTimer-=t;const u=this.fxPulseTimer<=0;u&&(this.fxPulseTimer=.08);for(let f=0;f<r;f++){const g=this.orbitAngle+f*Math.PI*2/r,v=i.x+Math.cos(g)*l,m=i.z+Math.sin(g)*l;u&&s.onSpawnFx("green_orb",{x:v,z:m,radius:e.isGolden?.55:.42,color:e.isGolden?"#facc15":ae.green_orb.color,isGolden:e.isGolden?1:0});const p=e.isGolden?1.1:.9;for(const M of n){if(M.hp<=0||(this.orbHitCooldowns.get(M.id)??0)>0)continue;const x=M.x-v,y=M.z-m,C=p+M.radius;x*x+y*y<=C*C&&(this.orbHitCooldowns.set(M.id,.35),this.applySkillDamage(M,d,"energy",i,n,s,o))}}}castCycloneChain(t,e,i,n,s,o){const r=ae.cyclone_chain,l=r.range*(1+(t.level-1)*.09)*(t.isGolden?1.38:1),c=t.isGolden?2.4:1.25;for(const h of i){if(h.hp<=0)continue;const d=e.x-h.x,u=e.z-h.z,f=Math.hypot(d,u);if(!(f>l+h.radius)){if(!h.isBoss&&f>1.6){const g=Math.min(c,f-1.3);h.x+=d/f*g,h.z+=u/f*g}this.applySkillDamage(h,n,"wind",e,i,s,o),t.isGolden&&h.hp>0&&this.applySkillDamage(h,n*.55,"wind",e,i,s,o)}}s.onSpawnFx("cyclone_chain",{x:e.x,z:e.z,radius:l,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castWaterShield(t,e,i,n,s,o){const r=ae.water_shield,l=e.mods.shield_regen??0,c=(t.isGolden?120:40+t.level*14)+l*25;e.maxShield=Math.max(e.maxShield,c);const h=t.isGolden?60:16+t.level*6;e.shield=Math.min(e.maxShield,e.shield+h);const d=r.range*(1+(t.level-1)*.08)*(t.isGolden?1.4:1),u=t.isGolden?3.2:2.1;for(const f of i){if(f.hp<=0)continue;const g=f.x-e.x,v=f.z-e.z,m=g*g+v*v,p=d+f.radius;if(m<=p*p&&(this.applySkillDamage(f,n,"water",e,i,s,o),!f.isBoss&&m>.001)){const M=Math.sqrt(m);f.x+=g/M*u,f.z+=v/M*u}}this.synergySystem.isSynergyActive("tide_counter")&&this.synergySystem.triggerDirectSynergy("tide_counter",e.x,e.z,e,i,(f,g,v,m)=>o(f,g,v,!1,m),s),s.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:d,color:t.isGolden?"#facc15":r.color,isGolden:t.isGolden?1:0})}castGoldKunai(t,e,i,n,s){const o=ae.gold_kunai,r=t.isGolden?5:2+Math.floor(t.level/2),l=this.findHighThreatEnemies(e.x,e.z,i,o.range,r),c=t.isGolden?.25:.15;for(let h=0;h<r;h++){const d=l[h%Math.max(1,l.length)];let u=e.facing+(h-(r-1)/2)*.14;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),l.length===1&&r>1&&(u+=(h-(r-1)/2)*.1));const f=25;this.projectiles.push({id:this.nextProjId++,kind:"gold",element:"gold",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:n,radius:.55,life:.72,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:c,critMult:2,hitEnemyIds:new Set,color:o.color})}s.onSpawnFx("gold_kunai",{x:e.x,z:e.z,count:r,color:o.color,isGolden:t.isGolden?1:0})}updateProjectiles(t,e,i,n,s){for(let o=this.projectiles.length-1;o>=0;o--){const r=this.projectiles[o];if(r.life-=t,r.life<=0){this.projectiles.splice(o,1);continue}if(r.kind==="energy_bolt"&&r.targetEnemyId!==void 0){const d=i.find(u=>u.id===r.targetEnemyId&&u.hp>0);if(d){const u=d.x-r.x,f=d.z-r.z,g=Math.hypot(u,f);g>.1&&(r.vx=u/g*r.speed,r.vz=f/g*r.speed)}}const l=r.x,c=r.z;r.x+=r.vx*t,r.z+=r.vz*t;let h=!1;for(const d of i){if(d.hp<=0||r.hitEnemyIds.has(d.id))continue;const u=d.x-r.x,f=d.z-r.z,g=r.radius+d.radius;if(u*u+f*f<=g*g){if(r.hitEnemyIds.add(d.id),this.applySkillDamage(d,r.damage,r.element,e,i,n,s,r.extraCrit,r.critMult),r.kind==="frost"&&r.isGolden?(this.splashDamage(d.x,d.z,2.6,r.damage*.5,"ice",d,e,i,n,s),n.onSpawnFx("frost_ring",{x:d.x,z:d.z,radius:2.6,color:r.color})):r.kind==="thunder"&&r.isGolden&&(this.splashDamage(d.x,d.z,2.4,r.damage*.55,"lightning",d,e,i,n,s),n.onSpawnFx("thunder_bolt",{x:l,z:c,targetX:d.x,targetZ:d.z,color:r.color})),r.chainLeft>0){const v=this.findNearestEnemyExcluding(d.x,d.z,i,9,r.hitEnemyIds);if(v){r.chainLeft-=1;const m=Math.atan2(v.x-d.x,v.z-d.z);r.vx=Math.sin(m)*r.speed,r.vz=Math.cos(m)*r.speed,r.x=d.x,r.z=d.z,r.life=Math.max(r.life,.45),n.onSpawnFx("thunder_bolt",{x:d.x,z:d.z,targetX:v.x,targetZ:v.z,color:r.color});continue}}if(r.pierceLeft>0)r.pierceLeft-=1;else{h=!0;break}}}h&&this.projectiles.splice(o,1)}}splashDamage(t,e,i,n,s,o,r,l,c,h){const d=i*i;for(const u of l){if(u.hp<=0||u===o)continue;const f=u.x-t,g=u.z-e;f*f+g*g<=d&&this.applySkillDamage(u,n,s,r,l,c,h)}}applySkillDamage(t,e,i,n,s,o,r,l=0,c=1.65){const h=Math.min(.95,n.critChance+l),d=Math.random()<h,u=n.mods.crit_art??0,f=this.ninjaId==="kai"&&i==="fire"?.15:0,g=d?c+.2*u+f:1,v=e*g;r(t,v,i,d,!1),this.synergySystem.tryTriggerElementReaction(t,i,n,s,(m,p,M,x)=>r(m,p,M,!1,x),o)}getElementalMult(t,e){const n=1+.12*(t.mods.elem_overload??0),s=this.ninjaId==="kai"&&e==="fire"?1.15:1;return t.damageMultiplier*n*s}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,h=l*l+c*c;h<=o&&(o=h,s=r)}return s}findNearestEnemyExcluding(t,e,i,n,s){let o=null,r=n*n;for(const l of i){if(l.hp<=0||s.has(l.id))continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=r&&(r=d,o=l)}return o}findNearestEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=o&&r.push({e:l,d2:d})}return r.sort((l,c)=>l.d2-c.d2),r.slice(0,s).map(l=>l.e)}findHighThreatEnemies(t,e,i,n,s){const o=n*n,r=[];for(const l of i){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;if(d<=o){const u=(l.isBoss?1e5:l.isElite?1e4:0)+l.hp-Math.sqrt(d)*8;r.push({e:l,score:u})}}return r.sort((l,c)=>c.score-l.score),r.slice(0,s).map(l=>l.e)}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}const cl=["fire","lightning","ice","energy"];class Fm{constructor(){_(this,"state",null);_(this,"tickTimer",0);_(this,"orbitAngle",0);_(this,"stepIndex",0);_(this,"healCarry",0);_(this,"chargeCarry",0)}reset(){this.state=null,this.tickTimer=0,this.orbitAngle=0,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0}getState(){return this.state?{...this.state}:null}rollSupportCards(){const t=[...nc];if(this.shuffleInPlace(t),!this.state)return t.slice(0,3).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color}));const e=t.filter(o=>o.id!==this.state?.id),n=(e.length>=2?e:t).slice(0,2).map(o=>({kind:"support",supportId:o.id,title:o.name,subtitle:o.subtitle,description:o.description,color:o.color})),s=yi[this.state.id];return n.push({kind:"supply",title:"维持当前援护 · 战地补给",subtitle:`保留「${s.name}」`,description:"维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！",color:"#22c55e"}),n}applySupportCard(t,e,i){if(t.kind==="supply"){e.hp=e.maxHp,e.maxShield=Math.max(e.maxShield,e.shield+60),e.shield=Math.min(e.maxShield,e.shield+60),i.onBanner("战地补给送达：生命全满 + 60 护盾！","#22c55e"),i.onPlaySfx("upgrade_pick"),i.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:4.5,color:"#22c55e"});return}if(!t.supportId)return;const n=yi[t.supportId];this.state={id:n.id,cooldownTimer:.35,activeTimer:0,x:e.x+2.2,z:e.z+2.2},this.tickTimer=0,this.stepIndex=0,i.onBanner(`第5格援护就绪：${n.name}！`,n.color),i.onPlaySfx("upgrade_pick")}update(t,e,i,n,s){if(!this.state)return;const o=yi[this.state.id];if(this.state.activeTimer>0){this.state.activeTimer=Math.max(0,this.state.activeTimer-t),this.updateActiveSupport(t,e,i,n,s),this.state.activeTimer<=0&&(this.state.cooldownTimer=o.cooldown);return}this.state.cooldownTimer-=t,this.state.cooldownTimer<=0&&(this.state.activeTimer=o.duration,this.state.cooldownTimer=0,this.tickTimer=.05,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0,this.state.id==="spinjitzu_turret"?(this.state.x=e.x+Math.sin(e.facing)*2,this.state.z=e.z+Math.cos(e.facing)*2):(this.state.x=e.x+2,this.state.z=e.z+2),n.onSpawnFx(`support_${this.state.id}`,{x:this.state.x,z:this.state.z,color:o.color,duration:o.duration}))}updateActiveSupport(t,e,i,n,s){if(!this.state)return;const o=yi[this.state.id],r=e.damageMultiplier*(1+(e.level-1)*.08);switch(this.state.id){case"gold_titan":{const l=this.findNearestEnemy(this.state.x,this.state.z,i,22),c=l?l.x:e.x+2.5,h=l?l.z:e.z+2.5,d=c-this.state.x,u=h-this.state.z,f=Math.hypot(d,u);if(f>1.2&&(this.state.x+=d/f*Math.min(f,6.2*t),this.state.z+=u/f*Math.min(f,6.2*t)),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.05;const g=5.8,v=72*r;for(const m of i){if(m.hp<=0)continue;const p=m.x-this.state.x,M=m.z-this.state.z,x=Math.hypot(p,M);x<=g+m.radius?(s(m,v,"earth"),!m.isBoss&&x>.05&&(m.x+=p/x*1.9,m.z+=M/x*1.9)):!m.isBoss&&x<=11&&x>1&&(m.x-=p/x*1.2,m.z-=M/x*1.2)}n.onScreenShake(.24),n.onSpawnFx("earth_quake",{x:this.state.x,z:this.state.z,radius:g,color:o.color,isGolden:1})}break}case"element_dragon":{this.orbitAngle=(this.orbitAngle+2.35*t)%(Math.PI*2);const l=6;if(this.state.x=e.x+Math.cos(this.orbitAngle)*l,this.state.z=e.z+Math.sin(this.orbitAngle)*l,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.36;const c=cl[this.stepIndex%cl.length];this.stepIndex+=1;const h=this.findNearestEnemy(this.state.x,this.state.z,i,10.5)??this.findNearestEnemy(e.x,e.z,i,12),d=h?h.x:this.state.x,u=h?h.z:this.state.z,f=3.8,g=40*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,c),c==="fire"?(v.burnTimer=Math.max(v.burnTimer,3),v.burnDps=Math.max(v.burnDps,g*.25)):c==="lightning"?v.shockTimer=Math.max(v.shockTimer,3):c==="ice"&&(v.chillTimer=Math.max(v.chillTimer,3)))}n.onSpawnFx("support_dragon",{x:this.state.x,z:this.state.z,targetX:d,targetZ:u,radius:f,element:c,color:o.color})}break}case"bounty_barrage":{if(this.state.x=e.x,this.state.z=e.z,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.65;const l=2;for(let c=0;c<l;c++){const h=this.pickRandomEnemyInRange(e.x,e.z,i,14.5),d=h?h.x+(Math.random()-.5)*2:e.x+(Math.random()-.5)*12,u=h?h.z+(Math.random()-.5)*2:e.z+(Math.random()-.5)*12,f=4.6,g=68*r;for(const v of i){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,"fire"),v.burnTimer=Math.max(v.burnTimer,3.5),v.burnDps=Math.max(v.burnDps,g*.25))}n.onSpawnFx("synergy_burst",{x:d,z:u,radius:f,color:o.color})}n.onScreenShake(.2)}break}case"spinjitzu_turret":{if(this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.16,this.stepIndex+=1;const l=this.findNearestEnemy(this.state.x,this.state.z,i,16.5);if(l){const c=28*r;s(l,c,"lightning"),n.onSpawnFx("thunder_bolt",{x:this.state.x,z:this.state.z,targetX:l.x,targetZ:l.z,color:o.color})}}break}case"wu_lantern":{if(this.state.x=e.x-1.4,this.state.z=e.z-1.2,this.healCarry+=e.maxHp*.06*t,this.healCarry>=1){const l=Math.floor(this.healCarry);this.healCarry-=l,e.hp=Math.min(e.maxHp,e.hp+l)}if(this.chargeCarry+=8.5*t,this.chargeCarry>=.5&&(e.spinjitzuCharge=Math.min(100,e.spinjitzuCharge+this.chargeCarry),this.chargeCarry=0),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.1;const l=6.2,c=45*r;for(const h of i){if(h.hp<=0)continue;const d=h.x-e.x,u=h.z-e.z,f=Math.hypot(d,u);f<=l+h.radius&&(s(h,c,"gold"),!h.isBoss&&f>.05&&(h.x+=d/f*2.5,h.z+=u/f*2.5))}n.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:l,color:o.color,isGolden:1})}break}}}findNearestEnemy(t,e,i,n){let s=null,o=n*n;for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e,h=l*l+c*c;h<=o&&(o=h,s=r)}return s}pickRandomEnemyInRange(t,e,i,n){const s=n*n,o=[];for(const r of i){if(r.hp<=0)continue;const l=r.x-t,c=r.z-e;l*l+c*c<=s&&o.push(r)}return o.length===0?null:o[Math.floor(Math.random()*o.length)]}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),n=t[e];t[e]=t[i],t[i]=n}}}function Is(a){return a==="blood_totem"||a==="fang_altar"||a==="shadow_pillar"}const Bm={skeleton:{hp:48,speed:3.75,damage:13,radius:.55},serpentine:{hp:40,speed:4.8,damage:12,radius:.52},stone_charger:{hp:110,speed:3.1,damage:23,radius:.72},bone_archer:{hp:43,speed:3.4,damage:16,radius:.54},shadow_elite:{hp:245,speed:4.3,damage:29,radius:.85},treasure_goblin:{hp:155,speed:5.5,damage:0,radius:.62},blood_totem:{hp:550,speed:0,damage:0,radius:.72},fang_altar:{hp:1150,speed:0,damage:0,radius:.78},shadow_pillar:{hp:1650,speed:0,damage:0,radius:.8}},zs={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},Us=3.5;class Om{constructor(){_(this,"enemies",[]);_(this,"projectiles",[]);_(this,"stunTimers",new Map);_(this,"burnTickTimers",new Map);_(this,"bossStates",new Map);_(this,"spatialGrid",new Map);_(this,"pendingStrikes",[]);_(this,"activeDodgePrompt",null);_(this,"nextEnemyId",1);_(this,"elapsedSec",0);_(this,"ninjaId","kai");_(this,"lastDamageSourceName","暗影敌潮")}reset(t="kai"){this.enemies=[],this.projectiles=[],this.pendingStrikes=[],this.activeDodgePrompt=null,this.stunTimers.clear(),this.burnTickTimers.clear(),this.bossStates.clear(),this.spatialGrid.clear(),this.nextEnemyId=1,this.elapsedSec=0,this.ninjaId=t,this.lastDamageSourceName="暗影敌潮"}getActiveDodgePrompt(){return this.activeDodgePrompt}getLastDamageSource(){return this.lastDamageSourceName}setNinjaId(t){this.ninjaId=t}getProjectiles(){return this.projectiles}spawnEnemy(t,e,i,n,s,o=!1){if(t==="boss_samukai"||t==="boss_pythor"||t==="boss_garmadon"){const f=ce[t],g={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:Math.round(f.baseHp*n),maxHp:Math.round(f.baseHp*n),radius:f.radius,speed:f.speed,damage:Math.round(f.damage*s),isElite:!0,isBoss:!0,bossName:f.name,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,attackCooldown:1.75,visualY:0,damageReduction:0,vulnTimer:0,invulnerable:!1,stealthAlpha:1,transformStage:1};return this.enemies.push(g),this.bossStates.set(g.id,{skillStep:0,stage:1,phase:"chase",phaseTimer:0,phaseMaxTimer:1,targetX:e,targetZ:i,aoeRadius:4.5,whirlTick:0,phaseText:t==="boss_samukai"?"跃空砸地与赤刃冲锋":t==="boss_pythor"?"光学隐身潜行与剧毒齐射":"四大黄金武器共鸣轮转",leapSlamsLeft:1,ambushCountLeft:1,weaponIndex:0,p2Triggered:!1,p3Triggered:!1,hadTotemsAlive:!1,totemAttackTimer:2.2,totemLinkFxTimer:.3,p3StrikeTimer:3,chargeTrailTimer:.18}),g}const r=Bm[t],l=o||t==="shadow_elite",c=o&&t!=="shadow_elite"?2.4:1,h=o&&t!=="shadow_elite"?1.35:1,d=Math.max(10,Math.round(r.hp*n*c)),u={id:this.nextEnemyId++,kind:t,x:e,z:i,vx:0,vz:0,hp:d,maxHp:d,radius:r.radius*(o&&t!=="shadow_elite"?1.25:1),speed:r.speed,damage:Math.max(4,Math.round(r.damage*s*h)),isElite:l,isBoss:!1,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:t==="treasure_goblin"?22:0,chargePhase:t==="stone_charger"?"idle":void 0,attackCooldown:t==="stone_charger"?1.5+Math.random()*1.2:t==="bone_archer"?1.2+Math.random()*1:.4};return this.enemies.push(u),u}spawnBoss(t,e,i,n,s,o){const r=ce[t],l=this.spawnEnemy(t,e,i,n,s,!0);return o.onPlaySfx("boss_spawn"),o.onScreenShake(.45),o.onBanner(`⚠ ${r.title} · ${r.name} 降临战场！`,r.accentColor),o.onSpawnFx("synergy_burst",{x:e,z:i,radius:5.5,color:r.accentColor}),l}damageEnemy(t,e,i,n,s,o=!1,r=!1){if(t.hp<=0)return{killed:!1,finalDamage:0};if(t.invulnerable)return s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x,worldY:t.isBoss?2.8+(t.visualY??0):1.4,worldZ:t.z,amount:0,color:"#38bdf8",label:"无敌变身中"}),{killed:!1,finalDamage:0};const l=t.shockTimer>0?1.15:1,c=this.ninjaId==="zane"&&t.chillTimer>0?1.12:1,h=1-Math.max(0,Math.min(.9,t.damageReduction??0)),d=(t.vulnTimer??0)>0?1.4:1,u=Math.max(1,Math.round(e*l*c*h*d));t.hp-=u,t.flashTimer=.12,i==="fire"?(t.burnTimer=Math.max(t.burnTimer,3),t.burnDps=Math.max(t.burnDps,u*.24)):i==="lightning"?t.shockTimer=Math.max(t.shockTimer,3.5):i==="ice"&&(t.chillTimer=Math.max(t.chillTimer,3));const f=d>1;return s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x+(Math.random()-.5)*.4,worldY:t.isBoss?2.6+(t.visualY??0):1.35,worldZ:t.z,amount:u,color:f?"#f97316":r?"#fde047":o?"#fb923c":zs[i],isCrit:o||f,isSynergy:r,label:f?"破防":r?"连携":o?"暴击":void 0}),s.onHitEnemy(t,u,i,o),t.hp<=0?(t.hp=0,s.onKillEnemy(t),s.onPlaySfx("brick_break"),{killed:!0,finalDamage:u}):{killed:!1,finalDamage:u}}stunAllEnemies(t){for(const e of this.enemies){if(e.hp<=0)continue;const i=e.isBoss?t*.45:t,n=this.stunTimers.get(e.id)??0;this.stunTimers.set(e.id,Math.max(n,i))}}getActiveBossHud(){let t=null;for(const s of this.enemies)s.isBoss&&s.hp>0&&(!t||s.maxHp>=t.maxHp)&&(t=s);if(!t||t.kind!=="boss_samukai"&&t.kind!=="boss_pythor"&&t.kind!=="boss_garmadon")return null;const e=ce[t.kind],i=this.bossStates.get(t.id);let n=i?.phaseText??e.skillsDesc;if(i){if(t.kind==="boss_samukai"){const s=i.stage===3?"[P3 · 猩红雷暴狂暴]":i.stage===2?"[P2 · 血雷图腾阵]":"[P1 · 血雷降临]";if((t.vulnTimer??0)>0)n=`${s} 💥 破防眩晕！全伤害 ×1.4 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="blood_totem"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 图腾庇护 75% 减伤 · 剩 ${o}/3 根图腾`}else n=`${s} ${i.phaseText}`}else if(t.kind==="boss_pythor"){const s=i.stage===3?"[P3 · 白化毒王蜕变]":i.stage===2?"[P2 · 蛇族毒牙祭坛]":"[P1 · 阿纳康德莱潜行]";if((t.vulnTimer??0)>0)n=`${s} 💥 祭坛全破眩晕！全伤害 ×1.4 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="fang_altar"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 毒牙庇护 65% 减伤+回血 · 剩 ${o}/3 座祭坛`}else n=`${s} ${i.phaseText}`}else if(t.kind==="boss_garmadon"){const s=i.stage===3?"[P3 · 鬼族真身 Oni]":i.stage===2?"[P2 · 四元素暗影结界]":"[P1 · 四黄金武器]";if((t.vulnTimer??0)>0)n=`${s} 💥 共鸣柱全破！全伤害 ×1.45 (${(t.vulnTimer??0).toFixed(1)}s)`;else if((t.damageReduction??0)>0){const o=this.enemies.filter(r=>r.kind==="shadow_pillar"&&r.ownerBossId===t.id&&r.hp>0).length;n=`${s} 🛡 元素庇护 75% 减伤 · 剩 ${o}/4 根暗影柱`}else n=`${s} ${i.phaseText}`}}return{id:t.id,kind:t.kind,name:e.name,title:e.title,hp:Math.ceil(t.hp),maxHp:t.maxHp,phaseText:n}}completeBossTransform(t,e,i,n){const s=this.enemies.find(r=>r.id===t&&r.hp>0),o=this.bossStates.get(t);!s||!o||(s.invulnerable=!1,s.transformStage=e,s.visualY=0,s.stealthAlpha=1,o.stage=e,o.phase="chase",s.attackCooldown=.9,s.kind==="boss_pythor"?e===2?this.spawnBossStructures(s,o,"fang_altar",3,10,.65,"#a3e635","venom_pillar","🛡 派梭开启【蛇族毒牙祭坛】65%减伤并持续回血！快击碎 3 座祭坛！",i,n):(s.speed=Math.max(s.speed,6.7),o.phaseText="白化毒王二连隐身突袭 + 大吞噬者震波！",n.onSpawnFx("venom_pillar",{x:s.x,z:s.z,radius:6.5,color:"#e879f9"}),n.onBanner("👑 派梭褪鳞蜕变为【白化阿纳康德莱毒王】！二连隐身突袭来袭！","#e879f9")):s.kind==="boss_garmadon"&&(e===2?this.spawnBossStructures(s,o,"shadow_pillar",4,10.5,.75,"#a855f7","shadow_pillar","⚔ 加满都唤醒【四元素暗影柱】获得 75% 减伤！快击碎 4 根共鸣柱！",i,n,["fire","lightning","ice","earth"]):(s.speed=Math.max(s.speed,6.5),o.phaseText="鬼族暗影真身 · 四武器齐发！",n.onSpawnFx("shadow_pillar",{x:s.x,z:s.z,radius:7.5,color:"#a855f7"}),n.onBanner("👹 加满都觉醒【鬼族暗影真身 Oni Garmadon】！全武器狂暴解放！","#c084fc"))))}update(t,e,i,n,s,o,r,l){this.elapsedSec+=t,this.activeDodgePrompt=null;const c=[];for(const d of this.enemies){if(d.hp<=0){if(d.isBoss)for(const f of this.enemies)Is(f.kind)&&f.ownerBossId===d.id&&(f.hp=0);this.cleanupEnemyMaps(d.id);continue}d.flashTimer>0&&(d.flashTimer=Math.max(0,d.flashTimer-t)),d.shockTimer>0&&(d.shockTimer=Math.max(0,d.shockTimer-t)),d.chillTimer>0&&(d.chillTimer=Math.max(0,d.chillTimer-t)),(d.vulnTimer??0)>0&&(d.vulnTimer=Math.max(0,(d.vulnTimer??0)-t)),d.attackCooldown>0&&(d.attackCooldown=Math.max(0,d.attackCooldown-t));const u=this.stunTimers.get(d.id)??0;if(u>0){const f=u-t;f<=0?this.stunTimers.delete(d.id):this.stunTimers.set(d.id,f)}if(d.burnTimer>0){d.burnTimer=Math.max(0,d.burnTimer-t);const f=(this.burnTickTimers.get(d.id)??0)+t;if(f>=.5){this.burnTickTimers.set(d.id,f-.5);const g=Math.max(1,Math.round(d.burnDps*.5));if(this.damageEnemy(d,g,"fire",e,n,!1,!1).killed||d.hp<=0){this.cleanupEnemyMaps(d.id);continue}}else this.burnTickTimers.set(d.id,f)}c.push(d)}this.enemies=c,this.rebuildSpatialGrid();let h=!1;for(const d of this.enemies){if(d.hp<=0)continue;const u=(this.stunTimers.get(d.id)??0)>0,f=d.chillTimer>0?.55:1;if(u?(d.vx=0,d.vz=0,d.isBoss&&(d.visualY??0)>0&&(d.visualY=Math.max(0,(d.visualY??0)-t*18))):d.isBoss?this.updateBossBehavior(d,t,f,e,i,n,s,o,r,l):Is(d.kind)||this.updateMinionBehavior(d,t,f,e,n),d.chargePhase!=="charging"&&!Is(d.kind)){const m=this.computeSeparationForce(d);d.x+=m.fx*t,d.z+=m.fz*t}const g=i.resolveMovement(d.x,d.z,d.radius),v=i.clampToArena(g.x,g.z,d.radius+.5);if(d.x=v.x,d.z=v.z,d.kind!=="treasure_goblin"&&!Is(d.kind)&&(d.stealthAlpha??1)>.5&&(d.visualY??0)<=.8&&!h&&e.invulnTimer<=0&&e.hp>0){const m=e.x-d.x,p=e.z-d.z,M=d.radius+.52;m*m+p*p<=M*M&&(h=!0,this.applyDamageToPlayer(d.damage,e,n,s,o,_e[d.kind]))}}this.updatePendingBloodStrikes(t,e,n,s,o),this.updateEnemyProjectiles(t,e,i,n,s,o)}updateMinionBehavior(t,e,i,n,s){if(t.kind!=="stone_charger"&&t.kind!=="treasure_goblin"&&t.stateTimer>0){t.stateTimer=Math.max(0,t.stateTimer-e),t.vx=0,t.vz=0;return}const o=n.x-t.x,r=n.z-t.z,l=Math.hypot(o,r)||.001,c=o/l,h=r/l;switch(t.kind){case"treasure_goblin":{if(t.stateTimer-=e,t.stateTimer<=0){t.hp=0,s.onBanner("💨 黄金盗宝骷髅带着宝箱逃走了…","#94a3b8");return}const d=t.speed*i,u=-c,f=-h,g=Math.max(Math.abs(t.x),Math.abs(t.z));let v=u,m=f;if(g>64){const p=t.id%2===0?1:-1;v=u*.35-f*.9*p,m=f*.35+u*.9*p;const M=Math.hypot(v,m)||1;v/=M,m/=M}t.vx=v*d,t.vz=m*d,t.x+=t.vx*e,t.z+=t.vz*e;break}case"skeleton":case"shadow_elite":{const d=t.speed*i;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e;break}case"serpentine":{const d=Math.sin(this.elapsedSec*5.2+t.id*1.3)*.45,u=-h,f=c,g=t.speed*i;t.vx=(c+u*d)*g,t.vz=(h+f*d)*g,t.x+=t.vx*e,t.z+=t.vz*e;break}case"stone_charger":{if(t.chargePhase==="windup")t.vx=0,t.vz=0,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="charging",t.stateTimer=.55);else if(t.chargePhase==="charging"){const d=13.8*i,u=t.chargeDirX??c,f=t.chargeDirZ??h;t.vx=u*d,t.vz=f*d,t.x+=t.vx*e,t.z+=t.vz*e,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="idle",t.attackCooldown=3.6)}else if(l<=9.5&&t.attackCooldown<=0)t.chargePhase="windup",t.stateTimer=.8,t.chargeDirX=c,t.chargeDirZ=h,t.vx=0,t.vz=0,s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:c,dirZ:h,length:10.5,width:1.3,duration:.8,color:"#ef4444"});else{const d=t.speed*i;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e}break}case"bone_archer":{const d=t.speed*i;if(l>11.5)t.vx=c*d,t.vz=h*d;else if(l<7.2)t.vx=-c*d*.75,t.vz=-h*d*.75;else{const u=(t.id%2===0?1:-1)*.55;t.vx=-h*d*u,t.vz=c*d*u}if(t.x+=t.vx*e,t.z+=t.vz*e,l<=14.5&&t.attackCooldown<=0){t.attackCooldown=2.45;const u=11.5;this.projectiles.push({x:t.x,z:t.z,vx:c*u,vz:h*u,radius:.35,damage:t.damage,life:1.75,color:"#e2e8f0",sourceName:_e.bone_archer}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:c,dirZ:h,speed:u,life:1.75,color:"#e2e8f0"})}break}}}updateBossBehavior(t,e,i,n,s,o,r,l,c,h){const d=this.bossStates.get(t.id);if(d){if(t.kind==="boss_samukai"){this.updateSamukaiBehavior(t,d,e,i,n,s,o,r,l,c);return}if(t.kind==="boss_pythor"){this.updatePythorBehavior(t,d,e,i,n,o,r,l,c,h);return}t.kind==="boss_garmadon"&&this.updateGarmadonBehavior(t,d,e,i,n,o,r,l,c,h)}}updateSamukaiBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&(e.p2Triggered=!0,e.stage=2,this.spawnSamukaiBloodTotems(t,e,o,r)),!e.p3Triggered&&d<=.35&&(e.p3Triggered=!0,e.stage=3,t.speed=Math.max(t.speed,6.3),r.onScreenShake(.65),r.onPlaySfx("blood_thunder"),r.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:6.2,color:"#ef4444"}),r.onBanner("🔥 萨穆凯狂暴觉醒【猩红雷暴形态】！二连跃空砸地 + 高频血雷天罚来袭！","#ef4444")),e.hadTotemsAlive){const C=this.enemies.filter(T=>T.kind==="blood_totem"&&T.ownerBossId===t.id&&T.hp>0);if(C.length>0){if(t.damageReduction=.75,e.totemLinkFxTimer-=i,e.totemLinkFxTimer<=0){e.totemLinkFxTimer=.45;for(const T of C)r.onSpawnFx("lightning",{x:T.x,z:T.z,tx:t.x,tz:t.z,color:"#ef4444"})}e.totemAttackTimer-=i,e.totemAttackTimer<=0&&(e.totemAttackTimer=2.6,this.scheduleBloodStrike(s.x+(Math.random()-.5)*1.6,s.z+(Math.random()-.5)*1.6,2.9,.9,Math.round(t.damage*.9),_e.blood_totem,r))}else{e.hadTotemsAlive=!1,t.damageReduction=0,t.vulnTimer=6,t.visualY=0,e.phase="chase",this.activeDodgePrompt=null,this.stunTimers.set(t.id,3),r.onPlaySfx("totem_break"),r.onScreenShake(.7),r.onSpawnFx("shockwave",{x:t.x,z:t.z,radius:7.5,duration:.6,color:"#fde047"}),r.onBanner("💥 血雷图腾全破！萨穆凯破防眩晕 3 秒，承受全伤害 ×1.4！","#fde047");return}}if(e.stage===3&&e.phase!=="windup_screen_pulse"&&(e.p3StrikeTimer-=i,e.p3StrikeTimer<=0)){e.p3StrikeTimer=3.2;const C=s.x+s.vx*.35,T=s.z+s.vz*.35;this.scheduleBloodStrike(C,T,2.8,.85,Math.round(t.damage*.95),_e.boss_samukai,r)}const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.65:1;if(e.phase==="leap_up"){t.vx=0,t.vz=0,e.phaseTimer-=i;const C=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.sin(Math.min(1,C)*Math.PI*.5)*7.5,C<.42&&(e.targetX+=(s.x-e.targetX)*Math.min(1,i*4.5),e.targetZ+=(s.z-e.targetZ)*Math.min(1,i*4.5)),e.phaseTimer<=0&&(e.phase="leap_slam",e.phaseMaxTimer=.2,e.phaseTimer=.2,e.phaseText="陨石赤刃砸地冲击！");return}if(e.phase==="leap_slam"){e.phaseTimer-=i;const C=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));if(t.x+=(e.targetX-t.x)*Math.min(1,i*16),t.z+=(e.targetZ-t.z)*Math.min(1,i*16),t.visualY=Math.max(0,(1-C)*7.5),t.vx=0,t.vz=0,e.phaseTimer<=0){t.x=e.targetX,t.z=e.targetZ,t.visualY=0;const T=e.aoeRadius,A=s.x-t.x,P=s.z-t.z;A*A+P*P<=(T+.55)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.45),s,r,l,c,_e.boss_samukai),r.onPlaySfx("blood_thunder"),r.onScreenShake(.62),r.onSpawnFx("blood_pillar",{x:t.x,z:t.z,radius:T,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage===3?8:4,11.2,Math.round(t.damage*.8),"#ef4444"),e.leapSlamsLeft-=1,e.leapSlamsLeft>0?(e.phase="leap_up",e.phaseMaxTimer=.68,e.phaseTimer=.68,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5,e.phaseText="猩红二连天降锁定！",r.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.85,color:"#ef4444"})):(e.phase="chase",t.attackCooldown=1.85*p)}return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,e.phaseTimer-=i;const C=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(6,C*7.5),this.activeDodgePrompt={title:"⚡ 血雷天罚即将引爆！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#ef4444"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,r.onPlaySfx("blood_thunder"),r.onScreenShake(.85),r.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:30,color:"#ef4444"}),s.isDashing||s.invulnTimer>0?h?.():this.applyDamageToPlayer(Math.round(t.damage*1.45),s,r,l,c,`${_e.boss_samukai} · 血雷天罚`),e.phase="chase",t.attackCooldown=2*p);return}if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const C=e.aoeRadius,T=s.x-e.targetX,A=s.z-e.targetZ;T*T+A*A<=(C+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.2),s,r,l,c,_e.boss_samukai),r.onPlaySfx("samukai_slash"),r.onScreenShake(.35),r.onSpawnFx("blood_pillar",{x:e.targetX,z:e.targetZ,radius:C,color:"#ef4444"}),this.spawnRadialProjectiles(t.x,t.z,e.stage>=2?6:4,10.5,Math.round(t.damage*.78),"#ef4444"),e.phase="chase",t.attackCooldown=1.8*p}return}if(e.phase==="windup_charge"){t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="charging",e.phaseTimer=.62,e.chargeTrailTimer=.14,r.onPlaySfx("samukai_charge"));return}if(e.phase==="charging"){const C=17.5*n;t.vx=(t.chargeDirX??v)*C,t.vz=(t.chargeDirZ??m)*C,t.x+=t.vx*i,t.z+=t.vz*i,e.chargeTrailTimer-=i,e.chargeTrailTimer<=0&&(e.chargeTrailTimer=.19,this.scheduleBloodStrike(t.x,t.z,2.6,.85,Math.round(t.damage*.9),_e.boss_samukai,r)),e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="chase",t.attackCooldown=1.75*p);return}t.visualY=0;const M=t.speed*n;if(t.vx=v*M,t.vz=m*M,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?4:3,y=e.skillStep%x;e.skillStep+=1,y===0?(e.phase="leap_up",e.phaseMaxTimer=.72,e.phaseTimer=.72,e.leapSlamsLeft=e.stage===3?2:1,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=5.2,e.phaseText=e.stage===3?"猩红二连血雷天降！":"血雷陨石天降蓄力！",r.onPlaySfx("samukai_leap"),r.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.9,color:"#ef4444"})):y===1?(e.phase="windup_charge",e.phaseTimer=.75,t.chargeDirX=v,t.chargeDirZ=m,e.phaseText="赤刃雷影冲锋瞄准！",r.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:v,dirZ:m,length:14.5,width:2.3,duration:.75,color:"#ef4444"})):y===2?(e.phase="windup_aoe",e.phaseTimer=.75,e.targetX=t.x,e.targetZ=t.z,e.aoeRadius=4.8,e.phaseText="四臂赤刃横扫蓄力！",r.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:e.aoeRadius,duration:.75,color:"#ef4444"})):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="⚡ 血雷天罚蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),r.onPlaySfx("dodge_warn"),r.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.5,duration:1.35,color:"#ef4444"}),r.onBanner("⚡ 萨穆凯释放全屏【血雷天罚】！抓准时机按 [Space] 瞬步闪避！","#fca5a5"))}spawnSamukaiBloodTotems(t,e,i,n){e.hadTotemsAlive=!0,e.totemAttackTimer=2,t.damageReduction=.75;const s=Math.max(.85,t.maxHp/6200);for(let o=0;o<3;o++){const r=o*Math.PI*2/3+.35,l=t.x+Math.cos(r)*9.5,c=t.z+Math.sin(r)*9.5,h=i.resolveMovement(l,c,1),d=i.clampToArena(h.x,h.z,2.5),u=this.spawnEnemy("blood_totem",d.x,d.z,s,1,!1);u.ownerBossId=t.id,n.onSpawnFx("blood_pillar",{x:u.x,z:u.z,radius:2.2,color:"#ef4444"})}n.onPlaySfx("boss_spawn"),n.onScreenShake(.5),n.onBanner("🛡 萨穆凯开启【血雷图腾阵】获得 75% 减伤！快走近自动集火击碎 3 根图腾！","#ef4444")}spawnBossStructures(t,e,i,n,s,o,r,l,c,h,d,u){e.hadTotemsAlive=!0,e.totemAttackTimer=2,t.damageReduction=o;const f=ce[t.kind].baseHp,g=Math.max(.85,t.maxHp/f);for(let v=0;v<n;v++){const m=v*Math.PI*2/n+.35,p=t.x+Math.cos(m)*s,M=t.z+Math.sin(m)*s,x=h.resolveMovement(p,M,1),y=h.clampToArena(x.x,x.z,2.5),C=this.spawnEnemy(i,y.x,y.z,g,1,!1);C.ownerBossId=t.id,u&&u[v]&&(C.elementTag=u[v]),d.onSpawnFx(l,{x:C.x,z:C.z,radius:2.2,color:C.elementTag?zs[C.elementTag]:r})}d.onPlaySfx("boss_spawn"),d.onScreenShake(.5),d.onBanner(c,r)}monitorBossStructures(t,e,i,n,s,o,r,l,c,h,d){if(!e.hadTotemsAlive)return!1;const u=this.enemies.filter(f=>f.kind===n&&f.ownerBossId===t.id&&f.hp>0);if(u.length>0){if(t.damageReduction=s,l>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*l*i)),e.totemLinkFxTimer-=i,e.totemLinkFxTimer<=0){e.totemLinkFxTimer=.48;for(const f of u)d.onSpawnFx("lightning",{x:f.x,z:f.z,tx:t.x,tz:t.z,color:f.elementTag?zs[f.elementTag]:o})}if(e.totemAttackTimer-=i,e.totemAttackTimer<=0){e.totemAttackTimer=2.65;const f=u[Math.floor(Math.random()*u.length)],g=f.elementTag?zs[f.elementTag]:o;this.scheduleBloodStrike(h.x+(Math.random()-.5)*1.6,h.z+(Math.random()-.5)*1.6,2.8,.9,Math.round(t.damage*.82),_e[n],d,n==="fang_altar"?"venom_pillar":"shadow_pillar",g)}return!1}return e.hadTotemsAlive=!1,t.damageReduction=0,t.vulnTimer=r,t.visualY=0,t.stealthAlpha=1,e.phase="chase",this.activeDodgePrompt=null,this.stunTimers.set(t.id,n==="shadow_pillar"?3.5:3),d.onPlaySfx("totem_break"),d.onScreenShake(.72),d.onSpawnFx("shockwave",{x:t.x,z:t.z,radius:8,duration:.65,color:"#fde047"}),d.onBanner(c,"#fde047"),!0}updatePythorBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&h){e.p2Triggered=!0,t.invulnerable=!0,t.stealthAlpha=1,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_pythor",stage:2,x:t.x,z:t.z,bossName:ce.boss_pythor.name,formTitle:"🐍 觉醒 · 蛇族毒牙圣坛开启！",subtitle:"召唤 3 座毒牙祭坛庇护并持续回血，全破后重创破防！",accentColor:"#a3e635"});return}if(!e.p3Triggered&&e.p2Triggered&&d<=.35&&h){e.p3Triggered=!0,t.invulnerable=!0,t.stealthAlpha=1,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_pythor",stage:3,x:t.x,z:t.z,bossName:ce.boss_pythor.name,formTitle:"👑 褪鳞蜕变 · 白化阿纳康德莱毒王！",subtitle:"移速暴涨 · 二连光学隐身扑咬 · 高频大吞噬者震波",accentColor:"#e879f9"});return}if(this.monitorBossStructures(t,e,i,"fang_altar",.65,"#a3e635",6,.006,"💥 毒牙祭坛全破！派梭破防眩晕 3 秒，承受全伤害 ×1.4！",s,o))return;const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.7:1;if(e.phase==="stealth_stalk"){t.stealthAlpha=.16;const C=t.speed*1.75*n,T=e.targetX-t.x,A=e.targetZ-t.z,P=Math.hypot(T,A)||.001;t.vx=T/P*C,t.vz=A/P*C,t.x+=t.vx*i,t.z+=t.vz*i,e.phaseTimer-=i,(e.phaseTimer<=0||P<1.3)&&(e.phase="ambush_strike",e.phaseTimer=.45,e.targetX=s.x,e.targetZ=s.z,e.aoeRadius=4.4,t.stealthAlpha=1,e.phaseText="破隐剧毒扑咬！",o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:e.aoeRadius,duration:.45,color:e.stage===3?"#e879f9":"#a3e635"}));return}if(e.phase==="ambush_strike"){if(t.vx=0,t.vz=0,t.stealthAlpha=1,e.phaseTimer-=i,e.phaseTimer<=0){const C=s.x-t.x,T=s.z-t.z;if(C*C+T*T<=(e.aoeRadius+.4)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),s,o,r,l,_e.boss_pythor),o.onPlaySfx("pythor_ambush"),o.onScreenShake(.38),o.onSpawnFx("venom_pillar",{x:t.x,z:t.z,radius:e.aoeRadius,color:e.stage===3?"#e879f9":"#a3e635"}),this.spawnRadialProjectiles(t.x,t.z,e.stage===3?10:6,10.8,Math.round(t.damage*.78),e.stage===3?"#e879f9":"#a3e635"),e.ambushCountLeft-=1,e.ambushCountLeft>0){const A=Math.random()*Math.PI*2;e.phase="stealth_stalk",e.phaseTimer=.75,e.targetX=s.x+Math.cos(A)*4.5,e.targetZ=s.z+Math.sin(A)*4.5,e.phaseText="白化毒王 · 二连隐身潜行！",o.onPlaySfx("pythor_stealth")}else e.phase="chase",t.attackCooldown=1.75*p}return}if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const C=s.x-e.targetX,T=s.z-e.targetZ;C*C+T*T<=(e.aoeRadius+.45)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.15),s,o,r,l,_e.boss_pythor),o.onPlaySfx("pythor_venom"),o.onScreenShake(.32),o.onSpawnFx("venom_pillar",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,color:"#a3e635"}),e.phase="chase",t.attackCooldown=1.8*p}return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,t.stealthAlpha=1,e.phaseTimer-=i;const C=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(4.2,C*5.2),this.activeDodgePrompt={title:"🐍 大吞噬者毒蚀震波即将爆发！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#a3e635"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,o.onPlaySfx("pythor_devourer"),o.onScreenShake(.8),o.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:30,color:e.stage===3?"#e879f9":"#a3e635"}),s.isDashing||s.invulnTimer>0?c?.():this.applyDamageToPlayer(Math.round(t.damage*1.42),s,o,r,l,`${_e.boss_pythor} · 大吞噬者震波`),e.phase="chase",t.attackCooldown=2*p);return}t.stealthAlpha=1,t.visualY=0;const M=t.speed*n;if(t.vx=v*M,t.vz=m*M,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?4:3,y=e.skillStep%x;if(e.skillStep+=1,y===0){const C=Math.atan2(m,v)+Math.PI+(Math.random()-.5)*1.4;e.phase="stealth_stalk",e.phaseTimer=.9,e.ambushCountLeft=e.stage===3?2:1,e.targetX=s.x+Math.cos(C)*4.5,e.targetZ=s.z+Math.sin(C)*4.5,e.phaseText="光学隐身潜行绕后！",o.onPlaySfx("pythor_stealth")}else if(y===1){e.phaseText="阿纳康德莱毒液齐射！",o.onPlaySfx("pythor_venom");const C=Math.atan2(v,m),T=e.stage===3?"#e879f9":"#a3e635";for(let A=-3;A<=3;A++){const P=C+A*.2,w=11.2;this.projectiles.push({x:t.x,z:t.z,vx:Math.sin(P)*w,vz:Math.cos(P)*w,radius:.45,damage:Math.round(t.damage*.85),life:2.1,color:T,sourceName:_e.boss_pythor}),o.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:Math.sin(P),dirZ:Math.cos(P),speed:w,life:2.1,color:T})}t.attackCooldown=1.75*p}else y===2?(e.phase="windup_aoe",e.phaseTimer=.8,e.targetX=s.x+s.vx*.35,e.targetZ=s.z+s.vz*.35,e.aoeRadius=4.6,e.phaseText="剧毒腐液池锁定！",o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.8,color:"#a3e635"})):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="🐍 大吞噬者震波蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),o.onPlaySfx("dodge_warn"),o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.2,duration:1.35,color:"#a3e635"}),o.onBanner("🐍 派梭引动全屏【大吞噬者毒蚀震波】！快按 [Space] 瞬步闪避！","#bef264"))}updateGarmadonBehavior(t,e,i,n,s,o,r,l,c,h){const d=t.hp/Math.max(1,t.maxHp);if(!e.p2Triggered&&d<=.7&&h){e.p2Triggered=!0,t.invulnerable=!0,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_garmadon",stage:2,x:t.x,z:t.z,bossName:ce.boss_garmadon.name,formTitle:"⚔ 觉醒 · 四元素暗影共鸣结界！",subtitle:"召唤火/雷/冰/土四柱庇护 75% 减伤，击碎四柱触发极高易伤！",accentColor:"#a855f7"});return}if(!e.p3Triggered&&e.p2Triggered&&d<=.35&&h){e.p3Triggered=!0,t.invulnerable=!0,t.visualY=0,t.vx=0,t.vz=0,this.activeDodgePrompt=null,h({bossId:t.id,bossKind:"boss_garmadon",stage:3,x:t.x,z:t.z,bossName:ce.boss_garmadon.name,formTitle:"👹 终极觉醒 · 鬼族暗影真身 (Oni)！",subtitle:"体型巨化 · 四黄金武器齐发 · 高频暗影毁灭新星来袭！",accentColor:"#c084fc"});return}if(this.monitorBossStructures(t,e,i,"shadow_pillar",.75,"#a855f7",7,0,"💥 四元素暗影柱全破！加满都破防眩晕 3.5 秒，承受全伤害 ×1.45！",s,o))return;e.stage===3&&e.phase!=="windup_screen_pulse"&&(e.p3StrikeTimer-=i,e.p3StrikeTimer<=0&&(e.p3StrikeTimer=3,this.scheduleBloodStrike(s.x+s.vx*.3,s.z+s.vz*.3,3,.85,Math.round(t.damage*.92),_e.boss_garmadon,o,"shadow_pillar","#a855f7")));const u=s.x-t.x,f=s.z-t.z,g=Math.hypot(u,f)||.001,v=u/g,m=f/g,p=e.stage===3?.65:1;if(e.phase==="windup_aoe"){if(t.vx=0,t.vz=0,e.phaseTimer-=i,e.phaseTimer<=0){const C=s.x-e.targetX,T=s.z-e.targetZ;C*C+T*T<=(e.aoeRadius+.55)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),s,o,r,l,_e.boss_garmadon);const A=e.weaponIndex%4;if(A===0?(o.onPlaySfx("garmadon_fire"),o.onSpawnFx("shadow_pillar",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,color:"#ff6b35"})):A===1?(o.onPlaySfx("garmadon_lightning"),o.onSpawnFx("lightning",{x:t.x,z:t.z,tx:e.targetX,tz:e.targetZ,color:"#60a5fa"})):A===2?(o.onPlaySfx("garmadon_ice"),this.spawnRadialProjectiles(t.x,t.z,8,11,Math.round(t.damage*.8),"#38bdf8")):(o.onPlaySfx("garmadon_earth"),o.onSpawnFx("quake",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius+1.2,color:"#f59e0b"})),e.stage===3){const P=["#ff6b35","#60a5fa","#38bdf8","#f59e0b"];for(let w=0;w<12;w++){const S=w*Math.PI*2/12,D=P[w%4];this.projectiles.push({x:t.x,z:t.z,vx:Math.sin(S)*11.4,vz:Math.cos(S)*11.4,radius:.44,damage:Math.round(t.damage*.82),life:2.3,color:D,sourceName:_e.boss_garmadon})}}o.onScreenShake(.45),e.phase="chase",t.attackCooldown=1.7*p}return}if(e.phase==="whirlwind"){const C=t.speed*(e.stage===3?1.65:1.48)*n;if(t.vx=v*C,t.vz=m*C,t.x+=t.vx*i,t.z+=t.vz*i,e.whirlTick-=i,e.whirlTick<=0){e.whirlTick=.42;const T=e.stage===3?4.3:3.6;o.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:T,color:"#18181b",accentColor:"#a855f7"}),g<=T+.2&&this.applyDamageToPlayer(Math.round(t.damage*.78),s,o,r,l,_e.boss_garmadon)}e.phaseTimer-=i,e.phaseTimer<=0&&(e.phase="chase",t.attackCooldown=1.9*p);return}if(e.phase==="windup_screen_pulse"){t.vx=0,t.vz=0,e.phaseTimer-=i;const C=1-Math.max(0,e.phaseTimer/Math.max(.01,e.phaseMaxTimer));t.visualY=Math.min(6.5,C*7.8),this.activeDodgePrompt={title:"🌑 暗影毁灭新星即将引爆！请立刻闪避！",keyHint:"按 [Space / Shift] 瞬步躲避",timeLeftSec:Math.max(0,e.phaseTimer),maxSec:e.phaseMaxTimer,color:"#a855f7"},e.phaseTimer<=0&&(t.visualY=0,this.activeDodgePrompt=null,o.onPlaySfx("garmadon_nova"),o.onScreenShake(.95),o.onSpawnFx("screen_pulse",{x:t.x,z:t.z,radius:32,color:"#a855f7"}),s.isDashing||s.invulnTimer>0?c?.():this.applyDamageToPlayer(Math.round(t.damage*1.45),s,o,r,l,`${_e.boss_garmadon} · 暗影毁灭新星`),e.phase="chase",t.attackCooldown=1.85*p);return}t.visualY=0;const M=t.speed*n;if(t.vx=v*M,t.vz=m*M,t.x+=t.vx*i,t.z+=t.vz*i,t.attackCooldown>0)return;const x=e.stage>=2?3:2,y=e.skillStep%x;if(e.skillStep+=1,y===0){const C=e.weaponIndex%4;e.weaponIndex+=1;const T=["🔥 黄金烈焰剑爆破！","⚡ 黄金雷电双节棍重击！","❄ 黄金寒冰手里剑星环！","🪨 黄金裂震巨镰地震！"],A=["#ff6b35","#60a5fa","#38bdf8","#f59e0b"];e.phase="windup_aoe",e.phaseTimer=.85,e.targetX=C===1?s.x:t.x,e.targetZ=C===1?s.z:t.z,e.aoeRadius=e.stage===3?6.6:5.8,e.phaseText=e.stage===3?"四黄金武器暗影齐发蓄力！":T[C],o.onSpawnFx("warn_circle",{x:e.targetX,z:e.targetZ,radius:e.aoeRadius,duration:.85,color:A[C]})}else y===1?(e.phase="whirlwind",e.phaseTimer=2.3,e.whirlTick=.1,e.phaseText="暗影毁灭旋风！",o.onPlaySfx("garmadon_whirl"),o.onBanner("🌀 加满都发动「暗影毁灭旋风」注意拉扯走位！","#a855f7")):(e.phase="windup_screen_pulse",e.phaseMaxTimer=1.35,e.phaseTimer=1.35,e.phaseText="🌑 暗影毁灭新星蓄力！快按 Space 闪避！",s.dashCooldown>.75&&(s.dashCooldown=.75),o.onPlaySfx("dodge_warn"),o.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:6.8,duration:1.35,color:"#a855f7"}),o.onBanner("🌑 加满都蓄力全屏【暗影毁灭新星】！抓准时机按 [Space] 瞬步闪避！","#e879f9"))}scheduleBloodStrike(t,e,i,n,s,o,r,l="blood_pillar",c="#ef4444"){this.pendingStrikes.push({x:t,z:e,radius:i,timer:n,damage:s,sourceName:o,fxKind:l,color:c}),r.onSpawnFx("warn_circle",{x:t,z:e,radius:i,duration:n,color:c})}updatePendingBloodStrikes(t,e,i,n,s){for(let o=this.pendingStrikes.length-1;o>=0;o--){const r=this.pendingStrikes[o];if(r.timer-=t,r.timer<=0){this.pendingStrikes.splice(o,1),i.onPlaySfx(r.fxKind==="venom_pillar"?"pythor_venom":"blood_thunder"),i.onScreenShake(.24),i.onSpawnFx(r.fxKind??"blood_pillar",{x:r.x,z:r.z,radius:r.radius,color:r.color??"#ef4444"});const l=e.x-r.x,c=e.z-r.z;l*l+c*c<=(r.radius+.35)**2&&this.applyDamageToPlayer(r.damage,e,i,n,s,r.sourceName)}}}summonMinionsAround(t,e,i,n,s,o){if(!(this.enemies.length>=145))for(let r=0;r<n&&!(this.enemies.length>=148);r++){const l=r*Math.PI*2/n+Math.random()*.4,c=3.2+Math.random()*1.5;this.spawnEnemy(i,t+Math.cos(l)*c,e+Math.sin(l)*c,Math.max(.9,s),Math.max(.9,o))}}spawnRadialProjectiles(t,e,i,n,s,o){for(let r=0;r<i;r++){const l=r*Math.PI*2/i;this.projectiles.push({x:t,z:e,vx:Math.sin(l)*n,vz:Math.cos(l)*n,radius:.42,damage:s,life:2.2,color:o,sourceName:_e.boss_garmadon})}}updateEnemyProjectiles(t,e,i,n,s,o){for(let r=this.projectiles.length-1;r>=0;r--){const l=this.projectiles[r];if(l.life-=t,l.life<=0){this.projectiles.splice(r,1);continue}l.x+=l.vx*t,l.z+=l.vz*t;const c=i.worldSize*.5;if(Math.abs(l.x)>c||Math.abs(l.z)>c){this.projectiles.splice(r,1);continue}if(e.invulnTimer<=0&&e.hp>0){const h=e.x-l.x,d=e.z-l.z,u=l.radius+.5;h*h+d*d<=u*u&&(this.projectiles.splice(r,1),this.applyDamageToPlayer(l.damage,e,n,s,o,l.sourceName??"敌方弹幕"))}}}applyDamageToPlayer(t,e,i,n,s,o="暗影敌潮"){if(e.invulnTimer>0||e.hp<=0)return;this.lastDamageSourceName=o;const r=Math.max(1,Math.round(t));let l=r,c=0;e.shield>0&&(c=Math.min(e.shield,l),e.shield-=c,l-=c);let h=0;if(l>0){const f=e.hp;e.hp=Math.max(0,e.hp-l),h=Math.max(0,Math.round(f-e.hp))}let d=!1;const u=e.hp/Math.max(1,e.maxHp);if(h>0&&e.secondWindCooldown<=0&&(e.hp<=0||u<=.15)){const f=e.secondWindCount===0?1:e.secondWindCount===1?.3:.03;if(Math.random()<f){d=!0,e.secondWindCount+=1,e.secondWindCooldown=45,e.hp<=0&&(e.hp=Math.max(1,Math.round(e.maxHp*.12))),e.invulnTimer=1.8;const g=81;for(const v of this.enemies){if(v.hp<=0||v.isBoss)continue;const m=v.x-e.x,p=v.z-e.z,M=m*m+p*p;if(M<=g&&M>.001){const x=Math.sqrt(M);v.x+=m/x*5.5,v.z+=p/x*5.5,this.stunTimers.set(v.id,1.2)}}i.onPlaySfx("second_wind"),i.onScreenShake(.5),i.onBanner(`⚡ 绝境逢生（第${e.secondWindCount}次）！黄金锁血 · 治愈茶碗已爆出！`,"#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:9,color:"#facc15"})}}if(d||(e.invulnTimer=.42,i.onPlaySfx(h>0?"hurt":"shield_hit"),i.onScreenShake(h>0?.34:.16)),n({totalDamage:r,hpLost:h,shieldLost:Math.round(c),sourceName:o,secondWindTriggered:d}),e.hp<=0&&e.revivesLeft>0){e.revivesLeft-=1,e.hp=Math.round(e.maxHp*.75),e.maxShield=Math.max(e.maxShield,40),e.shield=Math.round(e.maxShield*.6),e.invulnTimer=2.5;const f=100;for(const g of this.enemies){if(g.hp<=0||g.isBoss)continue;const v=g.x-e.x,m=g.z-e.z,p=v*v+m*m;if(p<=f&&p>.001){const M=Math.sqrt(p);g.x+=v/M*6.5,g.z+=m/M*6.5,this.stunTimers.set(g.id,1.5)}}i.onPlaySfx("revive"),i.onScreenShake(.45),i.onBanner("吴大师不屈契约生效！原地复苏震退敌群！","#facc15"),i.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:10,color:"#facc15"}),s()}}rebuildSpatialGrid(){this.spatialGrid.clear();for(const t of this.enemies){if(t.hp<=0)continue;const e=this.cellKey(Math.floor(t.x/Us),Math.floor(t.z/Us));let i=this.spatialGrid.get(e);i||(i=[],this.spatialGrid.set(e,i)),i.push(t)}}computeSeparationForce(t){const e=Math.floor(t.x/Us),i=Math.floor(t.z/Us);let n=0,s=0,o=0;for(let r=e-1;r<=e+1;r++)for(let l=i-1;l<=i+1;l++){const c=this.spatialGrid.get(this.cellKey(r,l));if(c)for(const h of c){if(h===t)continue;const d=t.x-h.x,u=t.z-h.z,f=t.radius+h.radius+.12,g=d*d+u*u;if(g<f*f)if(g>4e-4){const v=Math.sqrt(g),m=(f-v)/f*5.2;n+=d/v*m,s+=u/v*m}else n+=(t.id%2===0?1:-1)*2.5,s+=(t.id%3===0?1:-1)*2.5;if(o+=1,o>=16)return{fx:n,fz:s}}}return{fx:n,fz:s}}cellKey(t,e){return t+512<<10|e+512}cleanupEnemyMaps(t){this.stunTimers.delete(t),this.burnTickTimers.delete(t),this.bossStates.delete(t)}}class Gm{constructor(){_(this,"enabled",!0);_(this,"bucketSizeSec",.5);_(this,"bucketCount",10);_(this,"buckets",new Array(10).fill(0));_(this,"bucketIdx",0);_(this,"bucketTimer",0);_(this,"hitTimestamps",[]);_(this,"elapsedSec",0);_(this,"graceTimer",0);_(this,"fatigueBreatherTimer",0);_(this,"fatigueCooldown",0);_(this,"currentSpawnFactor",1);_(this,"currentSpeedFactor",1);_(this,"currentDps",0);_(this,"peakDps",0);_(this,"recentKills",0);_(this,"killWindowTimer",0)}reset(t){this.enabled=t,this.buckets.fill(0),this.bucketIdx=0,this.bucketTimer=0,this.hitTimestamps=[],this.elapsedSec=0,this.graceTimer=10,this.fatigueBreatherTimer=0,this.fatigueCooldown=0,this.currentSpawnFactor=1,this.currentSpeedFactor=1,this.currentDps=0,this.peakDps=0,this.recentKills=0,this.killWindowTimer=0}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}recordDamage(t){t<=0||(this.buckets[this.bucketIdx]+=t)}recordKill(){this.recentKills+=1}recordPlayerHit(t){this.hitTimestamps.push(this.elapsedSec);const e=this.elapsedSec-10;for(;this.hitTimestamps.length>0&&this.hitTimestamps[0]<e;)this.hitTimestamps.shift();this.enabled&&this.fatigueCooldown<=0&&(this.hitTimestamps.length>=3||t<=.35)&&(this.fatigueBreatherTimer=8,this.fatigueCooldown=24)}notifyPowerSpike(t=12){this.graceTimer=Math.max(this.graceTimer,t)}update(t,e){for(this.elapsedSec+=t,this.bucketTimer+=t;this.bucketTimer>=this.bucketSizeSec;)this.bucketTimer-=this.bucketSizeSec,this.bucketIdx=(this.bucketIdx+1)%this.bucketCount,this.buckets[this.bucketIdx]=0;let i=0;for(let l=0;l<this.bucketCount;l++)i+=this.buckets[l];if(this.currentDps=i/(this.bucketSizeSec*this.bucketCount),this.currentDps>this.peakDps&&(this.peakDps=this.currentDps),this.killWindowTimer+=t,this.killWindowTimer>=5&&(this.killWindowTimer-=5,this.recentKills=Math.floor(this.recentKills*.35)),this.graceTimer>0&&(this.graceTimer=Math.max(0,this.graceTimer-t)),this.fatigueBreatherTimer>0&&(this.fatigueBreatherTimer=Math.max(0,this.fatigueBreatherTimer-t)),this.fatigueCooldown>0&&(this.fatigueCooldown=Math.max(0,this.fatigueCooldown-t)),!this.enabled)return this.currentSpawnFactor=1,this.currentSpeedFactor=1,{spawnRateFactor:1,enemySpeedFactor:1,isFatigueBreather:!1,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)};let n=1,s=1;const o=this.fatigueBreatherTimer>0;if(o)n=.8,s=.86;else{const l=48+this.elapsedSec*1.15,c=this.currentDps/Math.max(30,l);c>1.25||this.recentKills>=14?(n=Math.min(1.35,1+(c-1.15)*.28),s=1.04):c<.72&&e<.75&&(n=Math.max(.8,1-(.78-c)*.32),s=.94),this.graceTimer>0&&(n=Math.min(n,1),s=Math.min(s,1))}const r=Math.min(1,t*1.8);return this.currentSpawnFactor+=(n-this.currentSpawnFactor)*r,this.currentSpeedFactor+=(s-this.currentSpeedFactor)*r,{spawnRateFactor:Number(this.currentSpawnFactor.toFixed(3)),enemySpeedFactor:Number(this.currentSpeedFactor.toFixed(3)),isFatigueBreather:o,currentDps:Math.round(this.currentDps),peakDps:Math.round(this.peakDps)}}getPeakDps(){return Math.round(this.peakDps)}}const hl=["boss_samukai","boss_pythor","boss_garmadon"],zi=[{id:"skeleton_ring",label:"骷髅围攻环",color:"#ef4444",banner:"💀 暗影潮汐 · 骷髅围攻环正在合围！"},{id:"serpentine_rush",label:"蛇怪疾风潮",color:"#84cc16",banner:"🐍 暗影潮汐 · 蛇怪疾风潮突袭来袭！"},{id:"stone_phalanx",label:"石甲冲锋阵",color:"#f97316",banner:"🛡 暗影潮汐 · 石甲冲锋阵集结推进！"}];class Hm{constructor(){_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"customDifficulty",{...ai});_(this,"spawnTimer",0);_(this,"samukaiSpawned",!1);_(this,"pythorSpawned",!1);_(this,"garmadonSpawned",!1);_(this,"garmadonId",null);_(this,"victoryEmitted",!1);_(this,"nextEndlessBossAtSec",120);_(this,"endlessBossCount",0);_(this,"lastEndlessTier",0);_(this,"pacingPhase","normal");_(this,"pacingTimer",42);_(this,"tideThemeIndex",0);_(this,"activeTideTheme","skeleton_ring");_(this,"tideBurstDone",!1);_(this,"nextGoblinAtSec",58)}reset(t,e,i){this.mode=t,this.difficulty=e,this.customDifficulty=i?{...i}:{...ai},this.spawnTimer=.6,this.samukaiSpawned=!1,this.pythorSpawned=!1,this.garmadonSpawned=!1,this.garmadonId=null,this.victoryEmitted=!1,this.nextEndlessBossAtSec=120,this.endlessBossCount=0,this.lastEndlessTier=0,this.pacingPhase="normal",this.pacingTimer=42,this.tideThemeIndex=0,this.activeTideTheme="skeleton_ring",this.tideBurstDone=!1,this.nextGoblinAtSec=55+Math.random()*14}getDifficultyMods(){return Ni(this.difficulty,this.customDifficulty)}update(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=l?.spawnRateFactor??1,d=l?.enemySpeedFactor??1,u=this.advancePacing(t,e,i,n,s,o,r,c,d);if(e>=this.nextGoblinAtSec){this.nextGoblinAtSec=e+75+Math.random()*20;const v=this.pickSpawnPoint(i,n,s,14,19),m=c.enemyHpMult*(1+Math.min(2.2,e/300)),p=o.spawnEnemy("treasure_goblin",v.x,v.z,m,1,!1);p.speed*=Math.min(1.18,c.enemySpeedMult),r.onPlaySfx("goblin_spawn"),r.onBanner("💰 黄金盗宝骷髅现身！快追击抢夺宝箱与免费升级（留意小地图金标）！","#fde047")}if(this.mode==="boss_10m"){if(this.garmadonSpawned&&!this.victoryEmitted&&!o.enemies.some(p=>(this.garmadonId!==null?p.id===this.garmadonId:p.kind==="boss_garmadon")&&p.hp>0))return this.victoryEmitted=!0,{victoryTriggered:!0,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud};let v;if(!this.samukaiSpawned&&e>=ce.boss_samukai.spawnTimeSec){this.samukaiSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_samukai",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.pythorSpawned&&e>=ce.boss_pythor.spawnTimeSec){this.pythorSpawned=!0;const m=this.pickSpawnPoint(i,n,s,17,21),p=o.spawnBoss("boss_pythor",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,v=p}if(!this.garmadonSpawned&&e>=ce.boss_garmadon.spawnTimeSec){this.garmadonSpawned=!0;const m=this.pickSpawnPoint(i,n,s,18,22),p=o.spawnBoss("boss_garmadon",m.x,m.z,c.enemyHpMult*1.15,c.enemyDamageMult*1.2,r);p.speed*=c.enemySpeedMult,this.garmadonId=p.id,v=p}return this.updateBossModeWaves(t,e,i,n,s,o,h,d),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:v}}const f=Math.floor(e/30);f>this.lastEndlessTier&&(this.lastEndlessTier=f,f%2===0&&r.onBanner(`无尽第 ${f+1} 浪：敌潮强度再次提升！`,"#f97316"));let g;if(e>=this.nextEndlessBossAtSec){const v=hl[this.endlessBossCount%hl.length];this.endlessBossCount+=1,this.nextEndlessBossAtSec+=120;const m=1+(this.endlessBossCount-1)*.45,p=this.pickSpawnPoint(i,n,s,18,22),M=o.spawnBoss(v,p.x,p.z,c.enemyHpMult*1.15*m,c.enemyDamageMult*1.2*(1+(this.endlessBossCount-1)*.18),r);M.speed*=c.enemySpeedMult,g=M}return this.updateEndlessWaves(t,f,i,n,s,o,h,d),{victoryTriggered:!1,spawnBreatherHeal:u.spawnBreatherHeal,pacing:u.hud,spawnedBoss:g}}advancePacing(t,e,i,n,s,o,r,l,c){let h=!1;if(this.pacingTimer-=t,this.pacingTimer<=0)if(this.pacingPhase==="normal"){const u=zi[this.tideThemeIndex%zi.length];this.tideThemeIndex+=1,this.activeTideTheme=u.id,this.pacingPhase="tide_warning",this.pacingTimer=3,this.tideBurstDone=!1,r.onPlaySfx("tide_warn"),r.onBanner(`⚠ 3秒后触发【${u.label}】！准备迎战！`,u.color)}else if(this.pacingPhase==="tide_warning"){const u=zi.find(f=>f.id===this.activeTideTheme)??zi[0];this.pacingPhase="tide_active",this.pacingTimer=18,r.onBanner(u.banner,u.color),this.tideBurstDone||(this.tideBurstDone=!0,this.spawnTideFormation(this.activeTideTheme,e,i,n,s,o,l,c))}else this.pacingPhase==="tide_active"?(this.pacingPhase="breather",this.pacingTimer=10,h=!0,r.onBanner("🍵 旋风喘息期！敌潮放缓，吴大师治愈茶碗已送达！","#34d399")):(this.pacingPhase="normal",this.pacingTimer=29);let d=null;if(this.pacingPhase==="tide_warning"){const u=zi.find(f=>f.id===this.activeTideTheme)??zi[0];d={kind:"tide_warning",label:`⚠ 潮汐预警 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else if(this.pacingPhase==="tide_active"){const u=zi.find(f=>f.id===this.activeTideTheme)??zi[0];d={kind:"tide_active",label:`🌊 暗影潮汐 · ${u.label}`,timeLeftSec:Math.max(0,this.pacingTimer),color:u.color}}else this.pacingPhase==="breather"&&(d={kind:"breather",label:"🍵 旋风喘息期 · 恢复整备",timeLeftSec:Math.max(0,this.pacingTimer),color:"#34d399"});return{spawnBreatherHeal:h,hud:d}}spawnTideFormation(t,e,i,n,s,o,r,l){const c=Math.min(1.5,e/600),h=r.enemyHpMult*(1+c*1.9),d=r.enemyDamageMult*(1+c*.75),u=r.enemySpeedMult*l;if(t==="skeleton_ring"){for(let g=0;g<12;g++){const v=g/12*Math.PI*2,m=i+Math.cos(v)*15,p=n+Math.sin(v)*15,M=s.clampToArena(m,p,1.5),x=s.resolveMovement(M.x,M.z,.8),y=o.spawnEnemy(g%4===0?"bone_archer":"skeleton",x.x,x.z,h,d,g===0);y.speed*=u}return}if(t==="serpentine_rush"){const f=Math.random()*Math.PI*2;for(let g=0;g<12;g++){const v=f+(g-5.5)*.14,m=15+g%3*1.8,p=s.clampToArena(i+Math.cos(v)*m,n+Math.sin(v)*m,1.5),M=s.resolveMovement(p.x,p.z,.8),x=o.spawnEnemy("serpentine",M.x,M.z,h,d,g===6);x.speed*=u*1.08}return}for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=s.clampToArena(i+Math.cos(g)*16.5,n+Math.sin(g)*16.5,1.5),m=s.resolveMovement(v.x,v.z,.9),p=f%2===0?"stone_charger":"bone_archer",M=o.spawnEnemy(p,m.x,m.z,h,d,f===0);M.speed*=u}}getPacingSpawnMult(){return this.pacingPhase==="tide_active"?1.68:this.pacingPhase==="breather"?.45:1}pickEnemyByPacingOrDefault(t){if(this.pacingPhase!=="tide_active")return t;const e=Math.random();return this.activeTideTheme==="skeleton_ring"?e<.72?"skeleton":"bone_archer":this.activeTideTheme==="serpentine_rush"?e<.82?"serpentine":"shadow_elite":e<.55?"stone_charger":e<.85?"bone_archer":"skeleton"}updateBossModeWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=this.getPacingSpawnMult(),d=Math.min(1,e/600),u=Math.round((30+d*88)*Math.min(1.4,Math.max(.7,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.15:1));if(this.spawnTimer-=t,this.spawnTimer>0)return;const f=Math.max(.3,1.08-d*.75);if(this.spawnTimer=f/Math.max(.35,c.spawnRateMult*h*r),o.enemies.length>=u)return;const g=e<75?2:e<240?3:e<450?4:5,v=c.enemyHpMult*(1+d*2.2),m=c.enemyDamageMult*(1+d*.85);for(let p=0;p<g&&!(o.enemies.length>=u);p++){const M=this.pickEnemyByPacingOrDefault(this.pickBossModeEnemyKind(e)),x=M!=="shadow_elite"&&e>90&&Math.random()<.05+d*.07,y=this.pickSpawnPoint(i,n,s,17,23),C=o.spawnEnemy(M,y.x,y.z,v,m,x);C.speed*=c.enemySpeedMult*l}}updateEndlessWaves(t,e,i,n,s,o,r,l){const c=this.getDifficultyMods(),h=this.getPacingSpawnMult(),d=Math.min(155,Math.round((34+e*6)*Math.min(1.35,Math.max(.75,c.spawnRateMult))*(this.pacingPhase==="tide_active"?1.12:1)));if(this.spawnTimer-=t,this.spawnTimer>0)return;const u=Math.max(.22,1*Math.pow(.92,e));if(this.spawnTimer=u/Math.max(.35,c.spawnRateMult*h*r),o.enemies.length>=d)return;const f=Math.min(6,2+Math.floor(e/3)),g=c.enemyHpMult*(1+e*.25+Math.pow(e,1.32)*.038),v=c.enemyDamageMult*(1+e*.1),m=Math.min(1.55,1+e*.025)*c.enemySpeedMult*l;for(let p=0;p<f&&!(o.enemies.length>=d);p++){const M=this.pickEnemyByPacingOrDefault(this.pickEndlessEnemyKind(e)),x=M!=="shadow_elite"&&e>=2&&Math.random()<Math.min(.2,.04+e*.012),y=this.pickSpawnPoint(i,n,s,17,24),C=o.spawnEnemy(M,y.x,y.z,g,v,x);C.speed*=m}}pickBossModeEnemyKind(t){const e=Math.random();return t<40?e<.7?"skeleton":"serpentine":t<105?e<.44?"skeleton":e<.78?"serpentine":"stone_charger":t<220?e<.32?"skeleton":e<.6?"serpentine":e<.8?"stone_charger":"bone_archer":e<.26?"skeleton":e<.5?"serpentine":e<.7?"stone_charger":e<.88?"bone_archer":"shadow_elite"}pickEndlessEnemyKind(t){const e=Math.random();return t<2?e<.6?"skeleton":"serpentine":t<4?e<.4?"skeleton":e<.7?"serpentine":e<.88?"stone_charger":"bone_archer":e<.25?"skeleton":e<.48?"serpentine":e<.68?"stone_charger":e<.86?"bone_archer":"shadow_elite"}pickSpawnPoint(t,e,i,n,s){for(let r=0;r<5;r++){const l=Math.random()*Math.PI*2,c=n+Math.random()*(s-n),h=t+Math.cos(l)*c,d=e+Math.sin(l)*c,u=i.clampToArena(h,d,2),f=i.resolveMovement(u.x,u.z,1);if((f.x-t)*(f.x-t)+(f.z-e)*(f.z-e)>=121)return f}const o=i.clampToArena(t+(t>0?-n:n),e+(e>0?-n:n),2);return i.resolveMovement(o.x,o.z,1)}}class Vm{constructor(t=document.body){_(this,"container");_(this,"pressedKeys",new Set);_(this,"dashPressed",!1);_(this,"spinjitzuPressed",!1);_(this,"interactPressed",!1);_(this,"toggleMapPressed",!1);_(this,"togglePausePressed",!1);_(this,"pickCardIndex",null);_(this,"rerollPressed",!1);_(this,"zoomDelta",0);_(this,"resetZoomPressed",!1);_(this,"lastPinchDist",null);_(this,"touchMode","auto");_(this,"activeTouchDetected",!1);_(this,"inGame",!1);_(this,"joyPointerId",null);_(this,"joyMoveX",0);_(this,"joyMoveZ",0);_(this,"joyOriginX",0);_(this,"joyOriginY",0);_(this,"touchLayer");_(this,"joyBase");_(this,"joyStick");_(this,"btnDash");_(this,"btnSpin");_(this,"btnInteract");_(this,"btnMap");_(this,"btnPause");_(this,"disposed",!1);_(this,"onKeyDown",t=>{const e=t.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const i=t.target;if(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")){e==="Escape"&&i.blur();return}if(this.pressedKeys.add(e),this.activeTouchDetected&&this.touchMode==="auto"&&(this.activeTouchDetected=!1,this.updateTouchVisibility()),!t.repeat)switch(e){case"Space":case"ShiftLeft":case"ShiftRight":this.dashPressed=!0;break;case"KeyQ":this.spinjitzuPressed=!0;break;case"KeyE":this.interactPressed=!0;break;case"Tab":this.toggleMapPressed=!0;break;case"Escape":case"KeyP":this.togglePausePressed=!0;break;case"Digit1":case"Numpad1":this.pickCardIndex=0;break;case"Digit2":case"Numpad2":this.pickCardIndex=1;break;case"Digit3":case"Numpad3":this.pickCardIndex=2;break;case"KeyR":this.rerollPressed=!0;break;case"Equal":case"NumpadAdd":this.zoomDelta-=.14;break;case"Minus":case"NumpadSubtract":this.zoomDelta+=.14;break;case"Digit0":case"Numpad0":this.resetZoomPressed=!0;break}});_(this,"onKeyUp",t=>{this.pressedKeys.delete(t.code)});_(this,"onWindowBlur",()=>{this.pressedKeys.clear(),this.resetJoystick()});_(this,"onWheel",t=>{const e=t.target;if(e&&e.closest(".modal-scrollable"))return;const i=Math.sign(t.deltaY);i!==0&&(this.zoomDelta+=i*.08)});_(this,"onTouchPinchStart",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1];this.lastPinchDist=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY)});_(this,"onTouchPinchMove",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],i=t.touches[1],n=Math.hypot(i.clientX-e.clientX,i.clientY-e.clientY);if(this.lastPinchDist!==null&&n>10){const s=n-this.lastPinchDist;Math.abs(s)>1.5&&(this.zoomDelta-=s*.0055)}this.lastPinchDist=n});_(this,"onTouchPinchEnd",t=>{t.touches.length<2&&(this.lastPinchDist=null)});_(this,"onGlobalPointerDown",t=>{this.touchMode==="auto"&&(t.pointerType==="touch"?this.activeTouchDetected||(this.activeTouchDetected=!0,this.updateTouchVisibility()):t.pointerType==="mouse"&&this.activeTouchDetected&&(this.activeTouchDetected=!1,this.updateTouchVisibility()))});this.container=t,this.touchLayer=document.createElement("div"),this.touchLayer.className="touch-controls-layer hidden",this.joyBase=document.createElement("div"),this.joyBase.className="touch-joystick-base",this.joyStick=document.createElement("div"),this.joyStick.className="touch-joystick-knob",this.joyBase.appendChild(this.joyStick);const e=document.createElement("div");e.className="touch-action-cluster",this.btnInteract=this.createTouchButton("touch-btn touch-btn-interact","E","互动"),this.btnDash=this.createTouchButton("touch-btn touch-btn-dash","⚡","瞬步"),this.btnSpin=this.createTouchButton("touch-btn touch-btn-spin","旋","旋风"),e.appendChild(this.btnInteract),e.appendChild(this.btnDash),e.appendChild(this.btnSpin);const i=document.createElement("div");i.className="touch-util-cluster",this.btnMap=this.createTouchButton("touch-util-btn","图",""),this.btnPause=this.createTouchButton("touch-util-btn","停",""),i.appendChild(this.btnMap),i.appendChild(this.btnPause),this.touchLayer.appendChild(this.joyBase),this.touchLayer.appendChild(e),this.touchLayer.appendChild(i),this.container.appendChild(this.touchLayer),this.bindDesktopEvents(),this.bindTouchEvents(),this.updateTouchVisibility()}setTouchMode(t){this.touchMode=t,this.updateTouchVisibility()}setInGame(t){this.inGame=t,t||this.resetJoystick(),this.updateTouchVisibility()}setTouchButtonHints(t,e){this.btnSpin.classList.toggle("is-ready",t),this.btnInteract.classList.toggle("is-ready",e)}consumeInput(){let t=0,e=0;(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&(t-=1),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&(t+=1),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&(e-=1),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&(e+=1),(Math.abs(this.joyMoveX)>.01||Math.abs(this.joyMoveZ)>.01)&&(t+=this.joyMoveX,e+=this.joyMoveZ);const i=Math.hypot(t,e);i>1&&(t/=i,e/=i);const n={moveX:t,moveZ:e,dashPressed:this.dashPressed,spinjitzuPressed:this.spinjitzuPressed,interactPressed:this.interactPressed,toggleMapPressed:this.toggleMapPressed,togglePausePressed:this.togglePausePressed,pickCardIndex:this.pickCardIndex,rerollPressed:this.rerollPressed,zoomDelta:this.zoomDelta,resetZoomPressed:this.resetZoomPressed};return this.dashPressed=!1,this.spinjitzuPressed=!1,this.interactPressed=!1,this.toggleMapPressed=!1,this.togglePausePressed=!1,this.pickCardIndex=null,this.rerollPressed=!1,this.zoomDelta=0,this.resetZoomPressed=!1,n}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointerdown",this.onGlobalPointerDown),window.removeEventListener("touchstart",this.onTouchPinchStart),window.removeEventListener("touchmove",this.onTouchPinchMove),window.removeEventListener("touchend",this.onTouchPinchEnd),window.removeEventListener("touchcancel",this.onTouchPinchEnd),this.container.classList.remove("has-touch-controls"),this.touchLayer.remove())}bindDesktopEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("pointerdown",this.onGlobalPointerDown,{passive:!0}),window.addEventListener("touchstart",this.onTouchPinchStart,{passive:!0}),window.addEventListener("touchmove",this.onTouchPinchMove,{passive:!0}),window.addEventListener("touchend",this.onTouchPinchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onTouchPinchEnd,{passive:!0})}createTouchButton(t,e,i){const n=document.createElement("button");n.type="button",n.className=t;const s=document.createElement("span");if(s.className="touch-btn-icon",s.textContent=e,n.appendChild(s),i){const o=document.createElement("span");o.className="touch-btn-label",o.textContent=i,n.appendChild(o)}return n}bindTouchEvents(){this.joyBase.addEventListener("pointerdown",n=>{if(this.joyPointerId!==null)return;n.preventDefault(),this.joyPointerId=n.pointerId,this.joyBase.setPointerCapture(n.pointerId);const s=this.joyBase.getBoundingClientRect();this.joyOriginX=s.left+s.width/2,this.joyOriginY=s.top+s.height/2,this.joyBase.classList.add("is-active"),this.updateJoystickFromPoint(n.clientX,n.clientY,46)}),this.joyBase.addEventListener("pointermove",n=>{n.pointerId===this.joyPointerId&&(n.preventDefault(),this.updateJoystickFromPoint(n.clientX,n.clientY,46))});const e=n=>{n.pointerId===this.joyPointerId&&this.resetJoystick()};this.joyBase.addEventListener("pointerup",e),this.joyBase.addEventListener("pointercancel",e);const i=(n,s)=>{n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),n.classList.add("is-pressed"),s()});const o=()=>{n.classList.remove("is-pressed")};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o)};i(this.btnDash,()=>{this.dashPressed=!0}),i(this.btnSpin,()=>{this.spinjitzuPressed=!0}),i(this.btnInteract,()=>{this.interactPressed=!0}),i(this.btnMap,()=>{this.toggleMapPressed=!0}),i(this.btnPause,()=>{this.togglePausePressed=!0})}updateJoystickFromPoint(t,e,i){const n=t-this.joyOriginX,s=e-this.joyOriginY,o=Math.hypot(n,s),r=Math.min(o,i),l=Math.atan2(s,n),c=Math.cos(l)*r,h=Math.sin(l)*r;this.joyStick.style.transform=`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px)`;const d=r/i;if(d<.12)this.joyMoveX=0,this.joyMoveZ=0;else{const u=(d-.12)/.88;this.joyMoveX=Math.cos(l)*u,this.joyMoveZ=Math.sin(l)*u}}resetJoystick(){this.joyPointerId=null,this.joyMoveX=0,this.joyMoveZ=0,this.joyBase.classList.remove("is-active"),this.joyStick.style.transform="translate(0px, 0px)"}isTouchEnabled(){if(this.touchMode==="on")return!0;if(this.touchMode==="off"||typeof window>"u")return!1;if(this.activeTouchDetected)return!0;const t=window.matchMedia?window.matchMedia("(pointer: coarse)").matches:!1,e=window.matchMedia?window.matchMedia("(any-pointer: fine)").matches:!1;return t&&!e}updateTouchVisibility(){const t=this.inGame&&this.isTouchEnabled();this.touchLayer.classList.toggle("hidden",!t),this.container.classList.toggle("has-touch-controls",t)}}const dl=280,Ns={silver:"#cbd5e1",gold:"#facc15",blue:"#38bdf8",purple:"#c084fc"};class Wm{constructor(t){_(this,"scene");_(this,"root",new Pt);_(this,"brickGeo",new Rt(.26,.18,.36));_(this,"ringGeo",new Dn(.76,1,32));_(this,"discGeo",new sa(1,28));_(this,"slashGeo",new Dn(.55,1,20,1,-.85,1.7));_(this,"pillarGeo",new Lt(.55,.95,7.5,16,1,!0));_(this,"planeGeo",new We(1,1));_(this,"spikeGeo",new xe(.24,.95,5));_(this,"xpGeo",new Ei(.26,0));_(this,"studBaseGeo",new Lt(.26,.26,.1,14));_(this,"studTopGeo",new Lt(.15,.15,.08,12));_(this,"bowlGeo",new Lt(.36,.2,.26,12));_(this,"frenzyGeo",new Ei(.38,0));_(this,"magnetArcGeo",new Je(.28,.09,8,16,Math.PI));_(this,"colorMatCache",new Map);_(this,"xpMat",new Yt({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.18,metalness:.2}));_(this,"healMat",new Yt({color:"#10b981",emissive:"#34d399",emissiveIntensity:.55,roughness:.25,metalness:.2}));_(this,"frenzyMat",new Yt({color:"#fbbf24",emissive:"#f97316",emissiveIntensity:.78,roughness:.15,metalness:.65}));_(this,"magnetRedMat",new Yt({color:"#ef4444",emissive:"#dc2626",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"magnetBlueMat",new Yt({color:"#3b82f6",emissive:"#2563eb",emissiveIntensity:.45,roughness:.25,metalness:.4}));_(this,"studMats");_(this,"brickPool",[]);_(this,"brickCursor",0);_(this,"activeFxList",[]);_(this,"activePickups",new Map);_(this,"freeXpPool",[]);_(this,"freeStudPool",[]);_(this,"freeRelicPools",{magnet:[],heal:[],frenzy:[]});_(this,"elapsedTime",0);this.scene=t,this.root.name="LegoFxRoot",this.scene.add(this.root),this.studMats={silver:this.makeStudMat(Ns.silver),gold:this.makeStudMat(Ns.gold),blue:this.makeStudMat(Ns.blue),purple:this.makeStudMat(Ns.purple)};const e=this.getBrickMat("#e2e8f0");for(let i=0;i<dl;i++){const n=new L(this.brickGeo,e);n.visible=!1,this.root.add(n),this.brickPool.push({active:!1,mesh:n,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,life:.8,baseScale:1})}}makeStudMat(t){return new Yt({color:t,emissive:t,emissiveIntensity:.28,roughness:.22,metalness:.72})}getBrickMat(t){const e=this.colorMatCache.get(t);if(e)return e;const i=new Yt({color:t,roughness:.38,metalness:.18});return this.colorMatCache.set(t,i),i}spawnBrickBurst(t,e,i,n=10){const s=this.getBrickMat(i),o=Math.min(28,Math.max(1,n));for(let r=0;r<o;r++){const l=this.brickPool[this.brickCursor];this.brickCursor=(this.brickCursor+1)%dl;const c=Math.random()*Math.PI*2,h=2.6+Math.random()*5.8;l.active=!0,l.mesh.material=s,l.mesh.visible=!0,l.mesh.position.set(t+(Math.random()-.5)*.45,.55+Math.random()*.6,e+(Math.random()-.5)*.45),l.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),l.baseScale=.65+Math.random()*.65,l.mesh.scale.setScalar(l.baseScale),l.vx=Math.cos(c)*h,l.vy=3.8+Math.random()*4.5,l.vz=Math.sin(c)*h,l.rx=(Math.random()-.5)*14,l.ry=(Math.random()-.5)*14,l.rz=(Math.random()-.5)*14,l.age=0,l.life=.65+Math.random()*.4}}spawnSkillFx(t,e){const i=Number(e.x??0),n=Number(e.z??0),s=e.tx!==void 0?Number(e.tx):e.toX!==void 0?Number(e.toX):i,o=e.tz!==void 0?Number(e.tz):e.toZ!==void 0?Number(e.toZ):n,r=Math.max(.5,Number(e.radius??e.range??3.6)),l=Number(e.angle??e.facing??0),c=Math.max(.12,Number(e.duration??.38)),h=String(e.color??this.defaultColorForFx(t));if(t==="charge_line"){const g=Math.max(2,Number(e.length??11)),v=Math.max(.6,Number(e.width??1.5)),m=e.tx!==void 0||e.toX!==void 0?Math.atan2(s-i,o-n):l,p=new Pt;p.position.set(i,.06,n),p.rotation.y=m;const M=new oe({color:"#ef4444",transparent:!0,opacity:.36,side:ee,depthWrite:!1}),x=new oe({color:"#fca5a5",transparent:!0,opacity:.85,side:ee,depthWrite:!1}),y=new L(this.planeGeo,M);y.rotation.x=-Math.PI*.5,y.scale.set(v,g,1),y.position.set(0,0,g*.5);const C=new L(this.planeGeo,x);C.rotation.x=-Math.PI*.5,C.scale.set(.1,g,1),C.position.set(-v*.5,.01,g*.5);const T=C.clone();T.position.x=v*.5,p.add(y,C,T),this.root.add(p),this.activeFxList.push({kind:"charge_line",group:p,age:0,duration:Math.max(.35,c),startScale:1,endScale:1,spinSpeed:0,mats:[M,x]});return}if(t==="warn_circle"||t==="danger_circle"){const g=new Pt;g.position.set(i,.06,n);const v=new oe({color:"#ef4444",transparent:!0,opacity:.82,side:ee,depthWrite:!1}),m=new oe({color:"#dc2626",transparent:!0,opacity:.28,side:ee,depthWrite:!1}),p=new L(this.ringGeo,v);p.rotation.x=-Math.PI*.5,p.scale.setScalar(r);const M=new L(this.discGeo,m);M.rotation.x=-Math.PI*.5,M.scale.setScalar(.05),g.add(p,M),this.root.add(g),this.activeFxList.push({kind:"warn_circle",group:g,age:0,duration:Math.max(.45,c),startScale:r,endScale:r,spinSpeed:0,mats:[v,m],innerFill:M});return}if(t==="thunder_shuriken"||t==="lightning"||t==="chain_lightning"){const g=new Pt,v=s-i,m=o-n,p=Math.hypot(v,m)||4,M=6,x=[];for(let w=0;w<=M;w++){const S=w/M,D=w===0||w===M?0:(Math.random()-.5)*.85,O=i+v*S+-m/p*D,H=n+m*S+v/p*D;x.push(new B(O,.85+w%2*.25,H))}const y=new De().setFromPoints(x),C=new Ql({color:h,transparent:!0,opacity:1}),T=new Na(y,C);g.add(T);const A=new oe({color:"#fde047",transparent:!0,opacity:.75,side:ee,depthWrite:!1}),P=new L(this.ringGeo,A);P.rotation.x=-Math.PI*.5,P.position.set(s,.08,o),P.scale.setScalar(1.2),g.add(P),this.root.add(g),this.activeFxList.push({kind:"lightning",group:g,age:0,duration:.24,startScale:1,endScale:1,spinSpeed:0,mats:[C,A]});return}if(t==="flame_slash"||t==="slash"){const g=new Pt;g.position.set(i,.78,n),g.rotation.y=l;const v=new oe({color:h,transparent:!0,opacity:.85,side:ee,depthWrite:!1}),m=new L(this.slashGeo,v);m.rotation.x=-Math.PI*.5,m.rotation.z=-Math.PI*.5,g.add(m),this.root.add(g),this.activeFxList.push({kind:"flame_slash",group:g,age:0,duration:.28,startScale:r*.45,endScale:r,spinSpeed:3.5,mats:[v]});return}if(t==="earth_hammer"||t==="quake"||t==="shockwave"){const g=new Pt;g.position.set(i,.08,n);const v=new oe({color:h,transparent:!0,opacity:.85,side:ee,depthWrite:!1}),m=new L(this.ringGeo,v);m.rotation.x=-Math.PI*.5,g.add(m);const p=new Yt({color:"#92400e",emissive:h,emissiveIntensity:.3,roughness:.7,transparent:!0,opacity:.9});for(let M=0;M<6;M++){const x=M/6*Math.PI*2,y=new L(this.spikeGeo,p);y.position.set(Math.cos(x)*.72,.35,Math.sin(x)*.72),y.rotation.z=-Math.cos(x)*.25,y.rotation.x=Math.sin(x)*.25,g.add(y)}this.root.add(g),this.activeFxList.push({kind:"quake",group:g,age:0,duration:.45,startScale:.4,endScale:r,spinSpeed:0,mats:[v,p]});return}if(t==="screen_pulse"){const g=new Pt;g.position.set(i,.14,n);const v=new oe({color:h,transparent:!0,opacity:.95,side:ee,depthWrite:!1}),m=new oe({color:"#fca5a5",transparent:!0,opacity:.42,side:ee,depthWrite:!1}),p=new L(this.ringGeo,v);p.rotation.x=-Math.PI*.5;const M=new L(this.discGeo,m);M.rotation.x=-Math.PI*.5,g.add(p,M),this.root.add(g),this.activeFxList.push({kind:"screen_pulse",group:g,age:0,duration:.52,startScale:1.2,endScale:Math.max(26,r),spinSpeed:0,mats:[v,m]});return}if(t==="blood_pillar"||t==="venom_pillar"||t==="shadow_pillar"){const g=new Pt;g.position.set(i,.08,n);const v=new oe({color:h,transparent:!0,opacity:.82,side:ee,depthWrite:!1}),m=new L(this.pillarGeo,v);m.position.y=4.8,m.scale.set(r*.36,1.35,r*.36);const p=new oe({color:"#fef08a",transparent:!0,opacity:.92,side:ee,depthWrite:!1}),M=new L(this.ringGeo,p);M.rotation.x=-Math.PI*.5,g.add(m,M),this.root.add(g),this.spawnBrickBurst(i,n,t==="venom_pillar"?"#581c87":t==="shadow_pillar"?"#18181b":"#7f1d1d",14),this.spawnBrickBurst(i,n,h,10),this.activeFxList.push({kind:"blood_pillar",group:g,age:0,duration:.52,startScale:.45,endScale:r,spinSpeed:6.5,mats:[v,p]});return}if(t.includes("synergy")||t.includes("blast")||t.includes("storm")||t.includes("barrage")||t.includes("steam")||t.includes("pillar")||t==="facility_complete"||t==="levelup"){const g=new Pt;g.position.set(i,.08,n);const v=new oe({color:h,transparent:!0,opacity:.62,side:ee,depthWrite:!1}),m=new L(this.pillarGeo,v);m.position.y=3.7,m.scale.set(r*.28,1,r*.28);const p=new oe({color:h,transparent:!0,opacity:.9,side:ee,depthWrite:!1}),M=new L(this.ringGeo,p);M.rotation.x=-Math.PI*.5,g.add(m,M),this.root.add(g),this.spawnBrickBurst(i,n,h,12),this.activeFxList.push({kind:"synergy_pillar",group:g,age:0,duration:.55,startScale:.35,endScale:r,spinSpeed:4.5,mats:[v,p]});return}const d=new Pt;d.position.set(i,.28,n);const u=new oe({color:h,transparent:!0,opacity:.82,side:ee,depthWrite:!1}),f=new L(this.ringGeo,u);if(f.rotation.x=-Math.PI*.5,d.add(f),t==="gold_kunai"||t==="frost_shuriken"||t==="green_orb"){const g=new L(this.xpGeo,u);g.position.set(0,.4,0),g.scale.setScalar(1.35),d.add(g)}this.root.add(d),this.activeFxList.push({kind:t,group:d,age:0,duration:c,startScale:.35,endScale:r,spinSpeed:t==="cyclone_chain"?10:3,mats:[u]})}defaultColorForFx(t){return t.includes("flame")||t.includes("fire")?"#ff5722":t.includes("thunder")||t.includes("lightning")?"#3b82f6":t.includes("frost")||t.includes("ice")?"#38bdf8":t.includes("earth")||t.includes("quake")?"#d97706":t.includes("green")||t.includes("energy")?"#22c55e":t.includes("cyclone")||t.includes("wind")?"#10b981":t.includes("water")||t.includes("tide")?"#06b6d4":t.includes("warn")||t.includes("charge")?"#ef4444":"#fbbf24"}syncPickups(t){const e=new Set;for(let i=0;i<t.length;i++){const n=t[i];e.add(n.id);let s=this.activePickups.get(n.id);if(!s){if(n.kind==="xp"){const l=this.freeXpPool.pop()??new L(this.xpGeo,this.xpMat);l.visible=!0,this.root.add(l),s={group:l,kind:"xp"}}else if(n.kind==="stud"){const l=this.freeStudPool.pop()??this.createStudMesh(),c=n.tier??"gold",h=this.studMats[c];l.children.forEach(d=>{d instanceof L&&(d.material=h)}),l.visible=!0,this.root.add(l),s={group:l,kind:"stud"}}else{const l=this.freeRelicPools[n.kind].pop()??this.createRelicMesh(n.kind);l.visible=!0,this.root.add(l),s={group:l,kind:n.kind}}this.activePickups.set(n.id,s)}const o=n.kind==="magnet"||n.kind==="heal"||n.kind==="frenzy",r=Math.sin(this.elapsedTime*(o?5.2:4.5)+n.id*.7)*(o?.16:.1);s.group.position.set(n.x,(o?.65:n.magnetized?.58:.34)+r,n.z),s.group.rotation.y=this.elapsedTime*(o?3.2:n.magnetized?6.5:2.6)+n.id}for(const[i,n]of this.activePickups)e.has(i)||(n.group.visible=!1,n.kind==="xp"?this.freeXpPool.push(n.group):n.kind==="stud"?this.freeStudPool.push(n.group):this.freeRelicPools[n.kind].push(n.group),this.activePickups.delete(i))}createRelicMesh(t){const e=new Pt;if(t==="heal"){const i=new L(this.bowlGeo,this.healMat),n=new L(this.studBaseGeo,this.studMats.gold);n.scale.set(1.45,.5,1.45),n.position.y=.14;const s=new L(this.studTopGeo,this.frenzyMat);s.position.y=.2,e.add(i,n,s)}else if(t==="magnet"){const i=new L(this.magnetArcGeo,this.magnetRedMat);i.position.y=.08;const n=new L(this.studTopGeo,this.magnetBlueMat);n.position.set(-.28,-.02,0);const s=new L(this.studTopGeo,this.magnetBlueMat);s.position.set(.28,-.02,0),e.add(i,n,s)}else{const i=new L(this.frenzyGeo,this.frenzyMat);i.scale.set(.85,1.45,.85);const n=new L(this.studBaseGeo,this.studMats.gold);n.position.y=-.34,e.add(i,n)}return e}createStudMesh(){const t=new Pt,e=new L(this.studBaseGeo,this.studMats.gold),i=new L(this.studTopGeo,this.studMats.gold);return i.position.y=.08,t.add(e,i),t}update(t){this.elapsedTime+=t;const e=22;for(let i=0;i<this.brickPool.length;i++){const n=this.brickPool[i];if(!n.active)continue;if(n.age+=t,n.age>=n.life){n.active=!1,n.mesh.visible=!1;continue}n.vy-=e*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t,n.mesh.position.y<.1&&(n.mesh.position.y=.1,n.vy=Math.abs(n.vy)*.42,n.vx*=.72,n.vz*=.72);const s=n.age/n.life;if(s>.65){const o=Math.max(.01,(1-s)/.35);n.mesh.scale.setScalar(n.baseScale*o)}}for(let i=this.activeFxList.length-1;i>=0;i--){const n=this.activeFxList[i];n.age+=t;const s=Math.min(1,n.age/n.duration);if(n.kind==="warn_circle"&&n.innerFill){const o=Math.max(.05,n.startScale*s);n.innerFill.scale.setScalar(o)}else if(n.kind==="charge_line"){const o=.45+Math.sin(n.age*24)*.25;n.mats.forEach(r=>{"opacity"in r&&(r.opacity=o)})}else{const o=n.startScale+(n.endScale-n.startScale)*s;if(n.kind==="synergy_pillar"){const l=n.group.children[1];l&&l.scale.setScalar(o)}else n.kind!=="lightning"&&n.group.scale.setScalar(o);n.group.rotation.y+=n.spinSpeed*t;const r=Math.max(0,1-s);n.mats.forEach(l=>{"opacity"in l&&(l.opacity=r*.85)})}n.age>=n.duration&&(this.root.remove(n.group),n.group.traverse(o=>{o instanceof Na&&o.geometry.dispose()}),n.mats.forEach(o=>o.dispose()),this.activeFxList.splice(i,1))}}dispose(){for(const t of this.activeFxList)t.group.traverse(e=>{e instanceof Na&&e.geometry.dispose()}),t.mats.forEach(e=>e.dispose());this.activeFxList.length=0,this.brickGeo.dispose(),this.ringGeo.dispose(),this.discGeo.dispose(),this.slashGeo.dispose(),this.pillarGeo.dispose(),this.planeGeo.dispose(),this.spikeGeo.dispose(),this.xpGeo.dispose(),this.studBaseGeo.dispose(),this.studTopGeo.dispose(),this.bowlGeo.dispose(),this.frenzyGeo.dispose(),this.magnetArcGeo.dispose(),this.xpMat.dispose(),this.healMat.dispose(),this.frenzyMat.dispose(),this.magnetRedMat.dispose(),this.magnetBlueMat.dispose(),Object.values(this.studMats).forEach(t=>t.dispose());for(const t of this.colorMatCache.values())t.dispose();this.colorMatCache.clear(),this.activePickups.clear(),this.freeXpPool.length=0,this.freeStudPool.length=0,this.freeRelicPools.magnet.length=0,this.freeRelicPools.heal.length=0,this.freeRelicPools.frenzy.length=0,this.scene.remove(this.root)}}function Be(a,t,e){return Math.max(t,Math.min(e,a))}function $m(){return{studs:Ds.studs,talents:{...Ds.talents},settings:{...sc},customDifficulty:{...ai},records:{boss_10m:{...Ds.records.boss_10m},endless:{...Ds.records.endless}}}}class Xm{constructor(t=xm){_(this,"storageKey");this.storageKey=t}load(){const t=$m();if(typeof window>"u"||!window.localStorage)return t;try{const e=window.localStorage.getItem(this.storageKey);if(!e)return t;const i=JSON.parse(e);if(!i||typeof i!="object")return t;const n=i;if(typeof n.studs=="number"&&Number.isFinite(n.studs)&&n.studs>=0&&(t.studs=Math.floor(n.studs)),n.talents&&typeof n.talents=="object"){const s=n.talents;Object.keys(t.talents).forEach(o=>{const r=s[o];typeof r=="number"&&Number.isFinite(r)&&(t.talents[o]=Be(Math.floor(r),0,ni[o].maxLevel))})}if(n.settings&&typeof n.settings=="object"){const s=n.settings;t.settings=this.sanitizeSettings(s)}if(n.customDifficulty&&typeof n.customDifficulty=="object"){const s=n.customDifficulty;t.customDifficulty=this.sanitizeCustomDifficulty(s)}if(n.records&&typeof n.records=="object"){const s=n.records;["boss_10m","endless"].forEach(o=>{const r=s[o];r&&typeof r=="object"&&(t.records[o]=this.sanitizeRecord(r))})}return t}catch{return t}}save(t){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(this.storageKey,JSON.stringify(t))}catch{}}upgradeTalent(t,e){const i=ni[e],n=t.talents[e]??0;if(n>=i.maxLevel)return t;const s=Lo(e,n);if(t.studs<s)return t;const o={...t,studs:t.studs-s,talents:{...t.talents,[e]:n+1}};return this.save(o),o}refundAllTalents(t){let e=0;const i={hp:0,attack:0,magnet:0,speed:0,revive:0};if(Object.keys(ni).forEach(s=>{const o=Be(t.talents[s]??0,0,ni[s].maxLevel);for(let r=0;r<o;r++)e+=Lo(s,r)}),e===0)return t;const n={...t,studs:t.studs+e,talents:i};return this.save(n),n}recordRun(t,e){const i=t.records[e.mode]??{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},n={bestTimeSec:Math.max(i.bestTimeSec,Math.floor(e.elapsedSec)),bestKills:Math.max(i.bestKills,e.kills),bestCombo:Math.max(i.bestCombo,e.maxCombo),clearedCount:i.clearedCount+(e.victory?1:0)},s={...t,studs:t.studs+Math.max(0,Math.floor(e.studsEarned)),records:{...t.records,[e.mode]:n}};return this.save(s),s}updateSettings(t,e){const i={...t.settings,...e,sfxVolume:Be(e.sfxVolume??t.settings.sfxVolume,0,1),bgmVolume:Be(e.bgmVolume??t.settings.bgmVolume,0,1),cameraDistance:Be(e.cameraDistance??t.settings.cameraDistance,Po,Do),flowDirectorEnabled:e.flowDirectorEnabled??t.settings.flowDirectorEnabled??!0,cinematicsEnabled:e.cinematicsEnabled??t.settings.cinematicsEnabled??!0},n={...t,settings:i};return this.save(n),n}updateCustomDifficulty(t,e){const i=t.customDifficulty??ai,n={enemyHpMult:Number(Be(e.enemyHpMult??i.enemyHpMult,.5,3).toFixed(2)),enemyDamageMult:Number(Be(e.enemyDamageMult??i.enemyDamageMult,.5,3).toFixed(2)),enemySpeedMult:Number(Be(e.enemySpeedMult??i.enemySpeedMult,.7,1.8).toFixed(2)),spawnRateMult:Number(Be(e.spawnRateMult??i.spawnRateMult,.5,2.5).toFixed(2))},s={...t,customDifficulty:n};return this.save(s),s}resetCustomDifficulty(t){const e={...t,customDifficulty:{...ai}};return this.save(e),e}sanitizeSettings(t){const e=sc,i=typeof t.sfxVolume=="number"&&Number.isFinite(t.sfxVolume)?Be(t.sfxVolume,0,1):e.sfxVolume,n=typeof t.bgmVolume=="number"&&Number.isFinite(t.bgmVolume)?Be(t.bgmVolume,0,1):e.bgmVolume,s=typeof t.cameraDistance=="number"&&Number.isFinite(t.cameraDistance)?Be(t.cameraDistance,Po,Do):e.cameraDistance;return{sfxVolume:i,bgmVolume:n,showDamageNumbers:typeof t.showDamageNumbers=="boolean"?t.showDamageNumbers:e.showDamageNumbers,screenShake:typeof t.screenShake=="boolean"?t.screenShake:e.screenShake,cameraDistance:s,quality:t.quality==="low"||t.quality==="high"?t.quality:e.quality,showTouchControls:t.showTouchControls==="auto"||t.showTouchControls==="on"||t.showTouchControls==="off"?t.showTouchControls:e.showTouchControls,flowDirectorEnabled:typeof t.flowDirectorEnabled=="boolean"?t.flowDirectorEnabled:e.flowDirectorEnabled,cinematicsEnabled:typeof t.cinematicsEnabled=="boolean"?t.cinematicsEnabled:e.cinematicsEnabled}}sanitizeCustomDifficulty(t){const e=ai,i=(n,s,o,r)=>typeof n=="number"&&Number.isFinite(n)?Number(Be(n,s,o).toFixed(2)):r;return{enemyHpMult:i(t.enemyHpMult,.5,3,e.enemyHpMult),enemyDamageMult:i(t.enemyDamageMult,.5,3,e.enemyDamageMult),enemySpeedMult:i(t.enemySpeedMult,.7,1.8,e.enemySpeedMult),spawnRateMult:i(t.spawnRateMult,.5,2.5,e.spawnRateMult)}}sanitizeRecord(t){const e=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?Math.floor(i):0;return{bestTimeSec:e(t.bestTimeSec),bestKills:e(t.bestKills),bestCombo:e(t.bestCombo),clearedCount:e(t.clearedCount)}}}const ul=0,fl=22;class jm{constructor(t){_(this,"scene");_(this,"root",new Pt);_(this,"states",[]);_(this,"visuals",new Map);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"elapsed",0);this.scene=t,this.root.name="FacilityManagerRoot",this.scene.add(this.root),this.initVisuals(),this.reset()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}initVisuals(){const t=this.trackGeo(new Lt(.45,.75,11,14,1,!0));for(const e of wn){const i=new Pt;i.position.set(e.x,0,e.z),this.root.add(i);const n=this.trackMat(new oe({color:e.color,transparent:!0,opacity:.48,side:ee,depthWrite:!1})),s=new L(this.trackGeo(new Dn(e.radius-.35,e.radius,40)),n);s.rotation.x=-Math.PI*.5,s.position.y=.165;const o=this.trackMat(new oe({color:"#facc15",transparent:!0,opacity:.28,side:ee,depthWrite:!1})),r=new L(this.trackGeo(new sa(e.radius-.35,36)),o);r.rotation.x=-Math.PI*.5,r.position.y=.158,r.scale.setScalar(.01);const l=this.trackMat(new oe({color:e.color,transparent:!0,opacity:.22,side:ee,depthWrite:!1})),c=new L(t,l);c.position.y=5.5;const h=new Pt,d=this.buildFacilityProp(e,h);i.add(s,r,c,h),this.visuals.set(e.id,{root:i,propGroup:h,ringMesh:s,progressRing:r,beamMesh:c,animatedPart:d,ringMat:n,progressMat:o,beamMat:l})}}buildFacilityProp(t,e){const i=this.trackMat(new Yt({color:t.color,emissive:t.color,emissiveIntensity:.45,roughness:.25,metalness:.35})),n=this.trackMat(new Yt({color:"#a8a29e",roughness:.68})),s=this.trackMat(new Yt({color:"#fbbf24",roughness:.25,metalness:.78})),o=this.trackMat(new Yt({color:"#1e293b",roughness:.45,metalness:.4}));if(t.type==="altar_hold"){const d=new L(this.trackGeo(new Lt(1.7,2.1,.7,8)),n);d.position.y=.35,d.castShadow=!0;const u=new L(this.trackGeo(new Ei(.95,0)),i);return u.position.y=2.4,u.castShadow=!0,e.add(d,u),u}if(t.type==="escort_cart"){const d=new Pt,u=new L(this.trackGeo(new Rt(2,1.35,3)),i);u.position.y=1.05,u.castShadow=!0;const f=new L(this.trackGeo(new Rt(2.3,.22,3.3)),s);f.position.y=2.45,f.castShadow=!0;const g=this.trackGeo(new Lt(.1,.1,1,8));for(const[p,M]of[[-.95,-1.35],[.95,-1.35],[-.95,1.35],[.95,1.35]]){const x=new L(g,o);x.position.set(p,1.95,M),d.add(x)}const v=new L(this.trackGeo(new Lt(.68,.42,.55,12)),this.trackMat(new Yt({color:"#ffffff",roughness:.3})));v.position.y=2.85;const m=this.trackGeo(new Lt(.42,.42,.24,12));for(const[p,M]of[[-1.08,-1],[1.08,-1],[-1.08,1],[1.08,1]]){const x=new L(m,o);x.rotation.z=Math.PI*.5,x.position.set(p,.42,M),d.add(x)}return d.add(u,f,v),e.add(d),v}if(t.type==="forge_purge"){const d=new L(this.trackGeo(new Rt(2.4,2.2,2.4)),o);d.position.y=1.1,d.castShadow=!0;const u=new L(this.trackGeo(new Ei(.85,0)),i);return u.position.y=2.7,e.add(d,u),u}if(t.type==="bell_guardian"){const d=new Pt,u=this.trackGeo(new Lt(.18,.22,3.2,8)),f=new L(u,o);f.position.set(-1.1,1.6,0);const g=new L(u,o);g.position.set(1.1,1.6,0);const v=new L(this.trackGeo(new Rt(2.8,.35,.45)),n);v.position.y=3.25;const m=new L(this.trackGeo(new Lt(.55,.85,1.2,12)),s);return m.position.y=2.35,m.castShadow=!0,d.add(f,g,v,m),e.add(d),m}const r=new L(this.trackGeo(new Lt(.85,1.35,4.4,10)),n);r.position.y=2.2,r.castShadow=!0;const l=new L(this.trackGeo(new Lt(1.06,1.18,1.2,10)),i);l.position.y=2.4;const c=new L(this.trackGeo(new Lt(.65,.65,.85,10)),s);c.position.y=4.8;const h=new L(this.trackGeo(new xe(.9,.7,10)),o);return h.position.y=5.55,e.add(r,l,c,h),c}reset(){this.states.length=0;for(const t of wn){const e={id:t.id,type:t.type,name:t.name,zoneName:t.zoneName,x:t.x,z:t.z,radius:t.radius,state:"idle",progress:0,target:t.target,timer:0,spawnedGuard:!1};t.type==="escort_cart"&&(e.cartX=t.x,e.cartZ=t.z),this.states.push(e);const i=this.visuals.get(t.id);i&&(i.root.position.set(t.x,0,t.z),i.progressRing.scale.setScalar(.01),i.ringMat.color.set(t.color),i.ringMat.opacity=.48,i.beamMat.opacity=.22,i.beamMesh.visible=!0)}}getStates(){return this.states}getFacCenter(t){return t.type==="escort_cart"&&t.cartX!==void 0&&t.cartZ!==void 0?{x:t.cartX,z:t.cartZ}:{x:t.x,z:t.z}}getNearbyInteractable(t,e){let i=null,n=1/0;for(const s of this.states){if(s.state!=="idle")continue;const o=this.getFacCenter(s),r=t-o.x,l=e-o.z,c=r*r+l*l;c<=s.radius*s.radius&&c<n&&(n=c,i=s)}return i}tryInteract(t,e){const i=this.getNearbyInteractable(t,e);return i?(i.state="active",i.timer=0,i):null}onGuardKilled(t){const e=this.states.find(i=>i.id===t);!e||e.state!=="active"||(e.progress=Math.min(e.target,e.progress+1))}update(t,e,i,n,s,o){this.elapsed+=t;for(const r of this.states){const l=wn.find(h=>h.id===r.id),c=this.visuals.get(r.id);if(r.state==="active"){r.timer+=t,r.spawnedGuard||(r.spawnedGuard=!0,s(r));const h=this.getFacCenter(r),d=(e-h.x)**2+(i-h.z)**2<=r.radius*r.radius;if(r.type==="altar_hold")d&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.12)));else if(r.type==="escort_cart"){const u=100/Math.max(1,l.duration);d&&(r.progress=Math.min(r.target,r.progress+t*(u+n*.6)));const f=Math.min(1,r.progress/r.target),g=l.x+(ul-l.x)*f,v=l.z+(fl-l.z)*f,m=r.cartX??l.x,p=r.cartZ??l.z;r.cartX=g,r.cartZ=v,c&&(c.root.position.set(g,0,v),Math.hypot(g-m,v-p)>.001&&(c.propGroup.rotation.y=Math.atan2(ul-l.x,fl-l.z)))}else r.type==="forge_purge"||(r.type==="bell_guardian"||r.type==="harbor_beacon")&&d&&(r.progress=Math.min(r.target,r.progress+t*(1+n*.18)));r.progress>=r.target&&(r.progress=r.target,r.state="completed",o(r))}if(c){const h=Math.max(.01,Math.min(1,r.progress/Math.max(1,r.target)));r.state==="idle"?(c.ringMat.opacity=.35+Math.sin(this.elapsed*3)*.14,c.beamMat.opacity=.18+Math.sin(this.elapsed*2.4)*.08,c.progressRing.scale.setScalar(.01)):r.state==="active"?(c.ringMat.opacity=.72+Math.sin(this.elapsed*7)*.2,c.beamMat.opacity=.36,c.progressRing.scale.setScalar(h),c.progressMat.opacity=.35):(c.ringMat.color.set("#facc15"),c.ringMat.opacity=.24,c.progressRing.scale.setScalar(1),c.progressMat.opacity=.12,c.beamMesh.visible=!1),c.animatedPart&&(r.type==="altar_hold"||r.type==="forge_purge"?(c.animatedPart.rotation.y+=t*(r.state==="active"?3.8:1.4),c.animatedPart.position.y=2.4+Math.sin(this.elapsed*3.2)*.22):r.type==="bell_guardian"?c.animatedPart.rotation.z=r.state==="active"?Math.sin(this.elapsed*8)*.22:Math.sin(this.elapsed*1.5)*.05:r.type==="harbor_beacon"&&(c.animatedPart.rotation.y+=t*(r.state==="active"?6:1.5)))}}}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.visuals.clear(),this.scene.remove(this.root)}}class qm{constructor(t){_(this,"worldSize",Oi);_(this,"scene");_(this,"root",new Pt);_(this,"sunLight");_(this,"hemiLight");_(this,"fillLight");_(this,"circleColliders",[]);_(this,"boxColliders",[]);_(this,"geosToDispose",[]);_(this,"matsToDispose",[]);_(this,"dojoRoofGroup",new Pt);_(this,"dojoRoofMats",[]);_(this,"dojoRoofOpacity",1);_(this,"sakuraCanopies",[]);_(this,"lanterns",[]);_(this,"sakuraPetals",[]);_(this,"waterMesh",null);_(this,"waterTex",null);_(this,"elapsed",0);this.scene=t,this.root.name="LegoWorldRoot",this.scene.add(this.root),this.scene.background=new $t("#dbeafe"),this.scene.fog=new Zn("#fef3c7",.002),this.hemiLight=new mm("#fffbeb","#475569",.9),this.root.add(this.hemiLight),this.sunLight=new il("#fff1d0",2.05),this.sunLight.position.set(34,48,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=175;const e=54;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.root.add(this.sunLight),this.root.add(this.sunLight.target),this.fillLight=new il("#93c5fd",.45),this.fillLight.position.set(-28,22,-24),this.root.add(this.fillLight),this.buildGroundAndZones(),this.buildArenaFence(),this.buildCenterDojo(),this.buildSakuraAlley(),this.buildForgeQuarter(),this.buildBellCourtyard(),this.buildNoodleMarket(),this.buildNinjagoHarbor()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}makeStdMat(t){return this.trackMat(new Yt(t))}addBoxProp(t,e,i,n,s,o,r,l,c=!1){const h=new L(this.trackGeo(new Rt(e,i,n)),l);return h.position.set(s,o,r),h.castShadow=!0,h.receiveShadow=!0,t.add(h),c&&this.boxColliders.push({minX:s-e*.5,maxX:s+e*.5,minZ:r-n*.5,maxZ:r+n*.5}),h}buildGroundAndZones(){const t=this.trackGeo(new We(Oi,Oi)),e=this.makeStdMat({map:Ls("base_stone","#475569","#94a3b8",32,32),roughness:.78}),i=new L(t,e);i.rotation.x=-Math.PI*.5,i.receiveShadow=!0,this.root.add(i);const n=(h,d,u,f,g,v,m,p,M,x=.016,y=-1)=>{const C=this.makeStdMat({map:Ls(h,v,m,p,M),roughness:.72,polygonOffset:!0,polygonOffsetFactor:y,polygonOffsetUnits:y}),T=new L(this.trackGeo(new We(d,u)),C);T.rotation.x=-Math.PI*.5,T.position.set(f,x,g),T.receiveShadow=!0,this.root.add(T)};n("sakura",160,56,0,-52,"#4c3549","#f472b6",24,9),n("forge",56,48,-52,0,"#4a2f2b","#fb7185",9,8),n("bell",56,48,52,0,"#28453b","#34d399",9,8),n("noodle",80,56,-40,52,"#4d3b2c","#fb923c",13,9),n("harbor",80,56,40,52,"#2d4152","#38bdf8",13,9),n("dojo",48,48,0,0,"#57534e","#f59e0b",10,10,.03,-2);const s=this.makeStdMat({map:Ls("road","#78716c","#e7e5e4",2,24),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o=new L(this.trackGeo(new We(8.5,152)),s);o.rotation.x=-Math.PI*.5,o.position.set(0,.045,0),o.receiveShadow=!0;const r=this.makeStdMat({map:Ls("road_ew","#78716c","#e7e5e4",11,2),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new L(this.trackGeo(new We(71.75,8.5)),r);l.rotation.x=-Math.PI*.5,l.position.set(-40.125,.045,0),l.receiveShadow=!0;const c=new L(this.trackGeo(new We(71.75,8.5)),r);c.rotation.x=-Math.PI*.5,c.position.set(40.125,.045,0),c.receiveShadow=!0,this.root.add(o,l,c)}buildArenaFence(){const t=this.makeStdMat({color:"#334155",roughness:.4,metalness:.6}),e=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.75}),i=this.trackGeo(new Rt(16,.26,.28)),n=this.trackGeo(new Lt(.32,.36,2.2,8)),s=this.trackGeo(new Lt(.22,.22,.14,8)),o=Ln-.8,r=16,l=(c,h)=>{for(let d=-o;d<=o;d+=r){const u=c?d:h,f=c?h:d,g=new L(n,t);g.position.set(u,1.1,f),g.castShadow=!0;const v=new L(s,e);if(v.position.set(u,2.26,f),this.root.add(g,v),d<o)for(const m of[.7,1.45]){const p=new L(i,t);p.position.set(c?u+r*.5:h,m,c?h:f+r*.5),c||(p.rotation.y=Math.PI*.5),p.castShadow=!0,this.root.add(p)}}};l(!0,-o),l(!0,o),l(!1,-o),l(!1,o)}buildCenterDojo(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Ii("wood_plank",6,6),roughness:.6}),i=new L(this.trackGeo(new Rt(22,.08,22)),e);i.position.set(0,.095,0),i.receiveShadow=!0,t.add(i);const n=this.makeStdMat({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.22,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new L(this.trackGeo(new Dn(2.6,3.2,24)),n);s.rotation.x=-Math.PI*.5,s.position.set(0,.142,0),t.add(s);const o=this.makeStdMat({color:"#dc2626",roughness:.35}),r=this.makeStdMat({map:Ii("brick_wall",2,2),roughness:.55}),l=this.trackGeo(new Lt(.55,.62,5.2,12)),c=this.makeStdMat({color:"#d6d3d1",roughness:.6}),h=[[-10.2,-10.2],[10.2,-10.2],[-10.2,10.2],[10.2,10.2]];for(const[M,x]of h){const y=new L(l,o);y.position.set(M,2.6,x),y.castShadow=!0,y.receiveShadow=!0;const C=new L(this.trackGeo(new Rt(1.5,.45,1.5)),c);C.position.set(M,.22,x),t.add(y,C),this.circleColliders.push({x:M,z:x,r:.85});const T=Math.sign(M),A=Math.sign(x);this.addBoxProp(t,4.2,3.8,.9,M-T*2.1,1.9,x,r,!0),this.addBoxProp(t,.9,3.8,4.2,M,1.9,x-A*2.1,r,!0)}const d=this.makeStdMat({color:"#a8a29e",roughness:.65}),u=this.makeStdMat({color:"#fef08a",emissive:"#facc15",emissiveIntensity:.7});for(const[M,x]of[[-17,-17],[17,-17],[-17,17],[17,17]]){const y=new L(this.trackGeo(new Rt(.9,2.4,.9)),d);y.position.set(M,1.2,x),y.castShadow=!0;const C=new L(this.trackGeo(new Rt(1.1,.75,1.1)),u);C.position.set(M,2.75,x),t.add(y,C),this.circleColliders.push({x:M,z:x,r:.75})}const f=this.makeStdMat({map:Ii("roof_red",6,4),roughness:.45,transparent:!0,opacity:1}),g=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.7,transparent:!0,opacity:1});this.dojoRoofMats.push(f,g);const v=new L(this.trackGeo(new xe(17.5,3.2,4)),f);v.rotation.y=Math.PI*.25,v.position.y=6.7,v.castShadow=!0;const m=new L(this.trackGeo(new xe(10.8,3,4)),f);m.rotation.y=Math.PI*.25,m.position.y=9.2,m.castShadow=!0;const p=new L(this.trackGeo(new Lt(.45,.85,1.6,8)),g);p.position.y=11.1,this.dojoRoofGroup.add(v,m,p),t.add(this.dojoRoofGroup)}buildSakuraAlley(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#5c3a21",roughness:.75}),i=this.makeStdMat({color:"#f9a8d4",roughness:.55}),n=this.makeStdMat({color:"#f472b6",roughness:.55}),s=this.makeStdMat({color:"#b91c1c",roughness:.4}),o=this.makeStdMat({color:"#fef08a",emissive:"#f97316",emissiveIntensity:.75}),r=[[-18,-38],[18,-38],[-32,-52],[32,-52],[-52,-38],[52,-38],[-56,-64],[56,-64],[-22,-68],[22,-68]],l=this.trackGeo(new Lt(.42,.58,3.2,8)),c=this.trackGeo(new Rt(3.8,1.6,3.8)),h=this.trackGeo(new Rt(2.6,1.4,2.6)),d=this.trackGeo(new Rt(.28,.06,.28));r.forEach(([v,m],p)=>{const M=new Pt;M.position.set(v,0,m);const x=new L(l,e);x.position.y=1.6,x.castShadow=!0;const y=new Pt;y.position.y=3.6;const C=new L(c,i),T=new L(h,n);T.position.y=1.15,C.castShadow=!0,T.castShadow=!0,y.add(C,T),this.sakuraCanopies.push(y),M.add(x,y),t.add(M),this.circleColliders.push({x:v,z:m,r:.8});const A=new L(d,n);A.position.set(v,2.5,m),t.add(A),this.sakuraPetals.push({mesh:A,baseX:v,baseZ:m,phase:p*1.1})});const u=[[-9,-34],[9,-34],[-12,-54],[12,-54],[-38,-32],[38,-32]],f=this.trackGeo(new Lt(.18,.24,3.6,8)),g=this.trackGeo(new Lt(.45,.45,.72,8));for(const[v,m]of u){const p=new L(f,s);p.position.set(v,1.8,m),p.castShadow=!0;const M=new L(g,o);M.position.set(v,3.85,m),t.add(p,M),this.lanterns.push(M),this.circleColliders.push({x:v,z:m,r:.45})}}buildForgeQuarter(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#57534e",roughness:.72}),i=this.makeStdMat({color:"#1e293b",roughness:.35,metalness:.7}),n=this.makeStdMat({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.9}),s=this.makeStdMat({map:Ii("roof_red",4,3),roughness:.45});this.addBoxProp(t,8.5,4.4,7,-67,2.2,-12,e,!0);const o=new L(this.trackGeo(new xe(6.8,2.6,4)),s);o.rotation.y=Math.PI*.25,o.position.set(-67,5.7,-12),o.castShadow=!0,t.add(o),this.addBoxProp(t,2,7.2,2,-70,3.6,-14,i,!1);const r=new L(this.trackGeo(new Lt(.7,.7,.3,10)),n);r.position.set(-70,7.25,-14),t.add(r);for(const[l,c]of[[-40,-14],[-42,18],[-68,16]]){this.addBoxProp(t,2.4,1.1,1.4,l,.55,c,i,!0);const h=new L(this.trackGeo(new Rt(1,.25,.8)),n);h.position.set(l,1.15,c),t.add(h)}}buildBellCourtyard(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Ii("roof_jade",4,4),roughness:.42}),i=this.makeStdMat({color:"#d6d3d1",roughness:.68}),n=this.makeStdMat({color:"#059669",roughness:.38}),s=this.makeStdMat({color:"#facc15",roughness:.22,metalness:.85,emissive:"#ca8a04",emissiveIntensity:.25}),o=66,r=-12;this.addBoxProp(t,9.5,.5,9.5,o,.25,r,i,!1);const l=this.trackGeo(new Lt(.45,.5,5.4,10));for(const[f,g]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){const v=new L(l,n);v.position.set(o+f,2.9,r+g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:o+f,z:r+g,r:.75})}const c=new L(this.trackGeo(new xe(7.8,3.4,4)),e);c.rotation.y=Math.PI*.25,c.position.set(o,7.2,r),c.castShadow=!0;const h=new L(this.trackGeo(new Lt(.95,1.45,2.1,14)),s);h.position.set(o,4.1,r),h.castShadow=!0,t.add(c,h);const d=this.makeStdMat({color:"#16a34a",roughness:.45}),u=this.trackGeo(new Lt(.24,.28,4.8,8));for(const[f,g]of[[38,-14],[40,-16],[42,18],[68,18],[70,16]]){const v=new L(u,d);v.position.set(f,2.4,g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:f,z:g,r:.48})}}buildNoodleMarket(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Ii("wood_plank",2,2),roughness:.65}),i=this.makeStdMat({color:"#fb923c",roughness:.45}),n=this.makeStdMat({color:"#ef4444",roughness:.45}),s=this.makeStdMat({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.7}),o=[{x:-64,z:40,rotY:0,orange:!0},{x:-64,z:64,rotY:0,orange:!1},{x:-24,z:66,rotY:Math.PI*.5,orange:!0},{x:-16,z:42,rotY:-Math.PI*.5,orange:!1}];for(const r of o){const l=new Pt;l.position.set(r.x,0,r.z),l.rotation.y=r.rotY;const c=new L(this.trackGeo(new Rt(5.2,1.3,2.8)),e);c.position.y=.65,c.castShadow=!0,c.receiveShadow=!0;const h=new L(this.trackGeo(new Rt(5.6,.35,3.4)),r.orange?i:n);h.position.y=3.2,h.castShadow=!0;const d=new L(this.trackGeo(new Rt(2.6,.7,.25)),s);d.position.set(0,3.85,1.2);const u=this.trackGeo(new Lt(.14,.14,3.2,8));for(const f of[-2.3,2.3]){const g=new L(u,e);g.position.set(f,1.6,1.2),l.add(g)}l.add(c,h,d),t.add(l),r.rotY===0?this.boxColliders.push({minX:r.x-2.7,maxX:r.x+2.7,minZ:r.z-1.5,maxZ:r.z+1.5}):this.boxColliders.push({minX:r.x-1.5,maxX:r.x+1.5,minZ:r.z-2.7,maxZ:r.z+2.7})}}buildNinjagoHarbor(){const t=new Pt;this.root.add(t),this.waterTex=Ii("water_stud",8,8);const e=this.makeStdMat({map:this.waterTex,color:"#38bdf8",roughness:.2,metalness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.waterMesh=new L(this.trackGeo(new We(46,44)),e),this.waterMesh.rotation.x=-Math.PI*.5,this.waterMesh.position.set(55,.06,56),this.waterMesh.receiveShadow=!0,t.add(this.waterMesh);const i=this.makeStdMat({map:Ii("wood_plank",5,5),roughness:.62}),n=new L(this.trackGeo(new Rt(22,.08,22)),i);n.position.set(48,.105,54),n.receiveShadow=!0,t.add(n);const s=new L(this.trackGeo(new Rt(17,.08,10)),i);s.position.set(28.5,.105,54),s.receiveShadow=!0,t.add(s);const o=new L(this.trackGeo(new Rt(12,.08,19)),i);o.position.set(48,.105,33.5),o.receiveShadow=!0,t.add(o);const r=this.makeStdMat({color:"#1d4ed8",roughness:.5}),l=this.makeStdMat({color:"#eab308",roughness:.5});this.addBoxProp(t,3.6,2.4,2.4,20,1.2,40,r,!0),this.addBoxProp(t,2.2,1.8,2.2,22,.9,68,l,!0),this.addBoxProp(t,3.2,2.2,2.2,66,1.1,36,r,!0);const c=this.makeStdMat({color:"#78350f",roughness:.75}),h=this.trackGeo(new Lt(.32,.36,1.8,8));for(const[d,u]of[[37.5,43.5],[58.5,43.5],[37.5,64.5],[58.5,64.5]]){const f=new L(h,c);f.position.set(d,.9,u),f.castShadow=!0,t.add(f),this.circleColliders.push({x:d,z:u,r:.45})}}resolveMovement(t,e,i){let n=t,s=e;for(let o=0;o<this.boxColliders.length;o++){const r=this.boxColliders[o],l=Math.max(r.minX,Math.min(n,r.maxX)),c=Math.max(r.minZ,Math.min(s,r.maxZ)),h=n-l,d=s-c,u=h*h+d*d;if(u<i*i)if(u>1e-6){const f=Math.sqrt(u),g=i-f;n+=h/f*g,s+=d/f*g}else{const f=Math.abs(n-r.minX),g=Math.abs(r.maxX-n),v=Math.abs(s-r.minZ),m=Math.abs(r.maxZ-s),p=Math.min(f,g,v,m);p===f?n=r.minX-i:p===g?n=r.maxX+i:p===v?s=r.minZ-i:s=r.maxZ+i}}for(let o=0;o<this.circleColliders.length;o++){const r=this.circleColliders[o],l=n-r.x,c=s-r.z,h=i+r.r,d=l*l+c*c;if(d<h*h){const u=Math.sqrt(d)||.001,f=h-u;n+=l/u*f,s+=c/u*f}}return this.clampToArena(n,s,i+1)}getZoneAt(t,e){for(let i=0;i<bi.length;i++){const n=bi[i];if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ)return n}return bi[0]}isInsideDojo(t,e){return Math.abs(t)<=11.4&&Math.abs(e)<=11.4}clampToArena(t,e,i=1.2){const n=Ln-i;return{x:Math.max(-n,Math.min(n,t)),z:Math.max(-n,Math.min(n,e))}}setQuality(t){const e=t==="high",i=e?2048:1024;this.sunLight.shadow.mapSize.width!==i&&(this.sunLight.shadow.mapSize.set(i,i),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null),this.scene.fog=e?new Zn("#fef3c7",.002):new Zn("#fef3c7",.001)}update(t,e,i){this.elapsed+=t,this.sunLight.position.set(e+34,48,i+28),this.sunLight.target.position.set(e,0,i),this.sunLight.target.updateMatrixWorld();const n=this.isInsideDojo(e,i),s=n?.14:1;this.dojoRoofOpacity+=(s-this.dojoRoofOpacity)*Math.min(1,t*8);for(const o of this.dojoRoofMats)o.opacity=this.dojoRoofOpacity;this.dojoRoofGroup.visible=this.dojoRoofOpacity>.08,this.dojoRoofGroup.children.forEach(o=>{o.castShadow=!n});for(let o=0;o<this.sakuraCanopies.length;o++)this.sakuraCanopies[o].rotation.z=Math.sin(this.elapsed*1.4+o)*.035;for(const o of this.sakuraPetals){const r=(this.elapsed*.35+o.phase)%1;o.mesh.position.set(o.baseX+Math.sin(this.elapsed*2+o.phase)*1.4,3.5-r*3.3,o.baseZ+Math.cos(this.elapsed*1.6+o.phase)*1.4),o.mesh.rotation.y+=t*1.8}for(let o=0;o<this.lanterns.length;o++)this.lanterns[o].position.y=3.85+Math.sin(this.elapsed*2.5+o)*.06;this.waterTex&&(this.waterTex.offset.x=this.elapsed*.04%1,this.waterTex.offset.y=Math.sin(this.elapsed*.6)*.04)}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.sunLight.shadow.map?.dispose(),this.scene.remove(this.root)}}class Ym{constructor(t){_(this,"root");_(this,"videoEl");_(this,"badgeEl");_(this,"titleEl");_(this,"subtitleEl");_(this,"accentBarEl");_(this,"progressFillEl");_(this,"modeTagEl");_(this,"skipBtn");_(this,"active",!1);_(this,"onEndedCb",null);_(this,"onErrorCb",null);_(this,"onSkipCb",null);_(this,"disposed",!1);this.root=document.createElement("div"),this.root.className="cinematic-overlay hidden",this.root.innerHTML=`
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
    `,t.appendChild(this.root),this.videoEl=this.root.querySelector(".cinematic-video"),this.badgeEl=this.root.querySelector("[data-cin-badge]"),this.titleEl=this.root.querySelector("[data-cin-title]"),this.subtitleEl=this.root.querySelector("[data-cin-subtitle]"),this.accentBarEl=this.root.querySelector("[data-cin-accent]"),this.progressFillEl=this.root.querySelector("[data-cin-progress]"),this.modeTagEl=this.root.querySelector("[data-cin-mode]"),this.skipBtn=this.root.querySelector("[data-cin-skip]"),this.skipBtn.addEventListener("click",e=>{e.stopPropagation(),this.onSkipCb?.()}),this.root.addEventListener("click",()=>{this.active&&this.onSkipCb?.()}),this.videoEl.addEventListener("ended",()=>{this.active&&this.onEndedCb?.()}),this.videoEl.addEventListener("error",()=>{this.active&&this.onErrorCb?.()}),this.videoEl.addEventListener("timeupdate",()=>{!this.active||!this.videoEl.duration||!Number.isFinite(this.videoEl.duration)||this.updateProgress(this.videoEl.currentTime/this.videoEl.duration)})}showVideo(t,e,i,n,s,o){this.applyCaption(t,"🎬 高清过场视频"),this.active=!0,this.onEndedCb=n,this.onErrorCb=s,this.onSkipCb=o,this.root.classList.remove("hidden","is-3d"),this.root.classList.add("is-video"),this.videoEl.classList.remove("hidden"),this.progressFillEl.style.width="0%",this.videoEl.src=e,this.videoEl.currentTime=0,this.videoEl.volume=Math.max(0,Math.min(1,i)),this.videoEl.muted=i<=.01;const r=this.videoEl.play();r&&typeof r.catch=="function"&&r.catch(()=>{if(!this.active||this.disposed)return;this.videoEl.muted=!0;const l=this.videoEl.play();l&&typeof l.catch=="function"&&l.catch(()=>{this.active&&!this.disposed&&this.onErrorCb?.()})})}showLetterbox3D(t,e){this.stopVideoPlayback(),this.applyCaption(t,"🎥 3D 实时运镜演出"),this.active=!0,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=e,this.root.classList.remove("hidden","is-video"),this.root.classList.add("is-3d"),this.videoEl.classList.add("hidden"),this.progressFillEl.style.width="0%"}updateProgress(t){const e=Math.max(0,Math.min(100,t*100));this.progressFillEl.style.width=`${e.toFixed(1)}%`}hide(){this.active=!1,this.onEndedCb=null,this.onErrorCb=null,this.onSkipCb=null,this.stopVideoPlayback(),this.root.classList.add("hidden"),this.root.classList.remove("is-video","is-3d")}applyCaption(t,e){this.modeTagEl.textContent=e,this.badgeEl.textContent=t.badge,this.badgeEl.style.color=t.accentColor,this.titleEl.textContent=t.title,this.subtitleEl.textContent=t.subtitle,this.accentBarEl.style.background=t.accentColor,this.progressFillEl.style.background=t.accentColor}stopVideoPlayback(){try{this.videoEl.pause(),this.videoEl.getAttribute("src")&&(this.videoEl.removeAttribute("src"),this.videoEl.load())}catch{}}dispose(){this.disposed=!0,this.hide(),this.root.remove()}}const Zm=[{id:"idle",label:"站立待机"},{id:"run",label:"疾跑冲锋"},{id:"dash",label:"瞬步挥刃"},{id:"spinjitzu",label:"旋风发光"},{id:"victory",label:"跳跃欢呼"},{id:"boss_roar",label:"Boss 威慑"}];class Km{constructor(t,e){_(this,"studioRoot");_(this,"battleBarRoot");_(this,"callbacks");_(this,"devModeEnabled",!1);_(this,"currentPhase","menu");_(this,"panelHidden",!1);_(this,"battleBarExpanded",!1);_(this,"godMode",!1);_(this,"studioState",null);this.callbacks=e,this.studioRoot=document.createElement("div"),this.studioRoot.className="dev-studio-overlay hidden",t.appendChild(this.studioRoot),this.battleBarRoot=document.createElement("div"),this.battleBarRoot.className="dev-battle-bar hidden",t.appendChild(this.battleBarRoot)}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.updateVisibility())}setGodMode(t){this.godMode!==t&&(this.godMode=t,this.devModeEnabled&&this.currentPhase==="playing"&&this.renderBattleBar())}setPhase(t){this.currentPhase!==t&&(this.currentPhase=t,this.updateVisibility())}updateStudioState(t){this.studioState=t,this.currentPhase==="dev_studio"&&this.renderStudioPanel()}updateVisibility(){const t=this.devModeEnabled&&this.currentPhase==="dev_studio";this.studioRoot.classList.toggle("hidden",!t),t&&this.studioState&&this.renderStudioPanel();const e=this.devModeEnabled&&this.currentPhase==="playing";this.battleBarRoot.classList.toggle("hidden",!e),e&&this.renderBattleBar()}renderStudioPanel(){const t=this.studioState;if(!t)return;if(this.panelHidden){this.studioRoot.innerHTML=`
        <div class="dev-studio-collapsed-bar">
          <button type="button" class="btn-lego btn-lego-primary" data-ds="show-panel">👁 显示摄影棚控制台</button>
          <button type="button" class="btn-lego btn-lego-jade" data-ds="cap-cur">📸 拍当前帧 1080p</button>
        </div>
      `,this.studioRoot.querySelector('[data-ds="show-panel"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.panelHidden=!1,this.renderStudioPanel()}),this.studioRoot.querySelector('[data-ds="cap-cur"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onCaptureCurrent()});return}const e=Ee[t.slotId],i=Oa.filter(l=>Ee[l].kind==="intro"),n=Oa.filter(l=>Ee[l].kind==="boss_intro"),s=Oa.filter(l=>Ee[l].kind==="victory"),o=t.videoSourceKind==="local_override"?`🟡 本地试播：${t.videoFileName}`:t.videoSourceKind==="slot_file"?`🟢 已加载内置视频：${t.videoFileName}`:t.videoSourceKind==="fallback_file"?`🔵 使用通用视频回退：${t.videoFileName}`:"🎥 使用 3D 实时运镜兜底",r=l=>l.map(c=>{const h=Ee[c];return`<button type="button" class="dev-chip ${c===t.slotId?"is-selected":""}" data-ds-slot="${c}" style="--chip-accent:${h.accentColor};">${h.label}</button>`}).join("");this.studioRoot.innerHTML=`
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
              ${Zm.map(l=>`<button type="button" class="dev-chip ${l.id===t.pose?"is-selected":""}" data-ds-pose="${l.id}">${l.label}</button>`).join("")}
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
    `,this.battleBarRoot.querySelector('[data-db="toggle"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.battleBarExpanded=!this.battleBarExpanded,this.renderBattleBar()}),this.battleBarRoot.querySelector('[data-db="boss_samukai"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_samukai")}),this.battleBarRoot.querySelector('[data-db="boss_pythor"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_pythor")}),this.battleBarRoot.querySelector('[data-db="boss_garmadon"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevSpawnBoss("boss_garmadon")}),this.battleBarRoot.querySelector('[data-db="victory"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevTriggerVictory()}),this.battleBarRoot.querySelector('[data-db="god"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevToggleGodMode()}),this.battleBarRoot.querySelector('[data-db="levelup"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevLevelUp()}),this.battleBarRoot.querySelector('[data-db="dmg-boss"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevDamageBoss()}),this.battleBarRoot.querySelector('[data-db="shot"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onDevCaptureBattle1080p()})}dispose(){this.studioRoot.remove(),this.battleBarRoot.remove()}}const Jm=48;function Ha(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class Qm{constructor(t,e){_(this,"hudRoot");_(this,"dmgLayer");_(this,"callbacks");_(this,"avatarEl");_(this,"ninjaNameEl");_(this,"lvEl");_(this,"xpFillEl");_(this,"reviveEl");_(this,"spinBadgeEl");_(this,"spinFillEl");_(this,"centerHpWrapEl");_(this,"shieldTrackEl");_(this,"shieldFillEl");_(this,"hpFillEl");_(this,"hpTextEl");_(this,"lowHpTagEl");_(this,"damageFlashEl");_(this,"lowHpVignetteEl");_(this,"hitFlashTimeoutId",null);_(this,"worldHpEl");_(this,"worldShieldTrackEl");_(this,"worldShieldFillEl");_(this,"worldHpFillEl");_(this,"zoneEl");_(this,"timerEl");_(this,"killsEl");_(this,"studsEl");_(this,"minimapCanvas");_(this,"minimapCtx",null);_(this,"zoomResetBtn");_(this,"pacingBadgeEl");_(this,"frenzyBadgeEl");_(this,"bannerEl");_(this,"bossBoxEl");_(this,"bossNameEl");_(this,"bossPhaseEl");_(this,"bossFillEl");_(this,"bossHpTextEl");_(this,"dodgePromptEl");_(this,"dodgeTitleEl");_(this,"dodgeHintEl");_(this,"dodgeFillEl");_(this,"dodgeVignetteEl");_(this,"transformBannerEl");_(this,"transformBadgeEl");_(this,"transformTitleEl");_(this,"transformSubEl");_(this,"transformFillEl");_(this,"synergyStripEl");_(this,"lastSynergyKey","");_(this,"skillSlots",[]);_(this,"supportSlotEl");_(this,"supportIconEl");_(this,"supportCdEl");_(this,"supportLvEl");_(this,"supportTooltipEl");_(this,"lastSupportKey","");_(this,"dashHintEl");_(this,"interactHintEl");_(this,"comboBoxEl");_(this,"comboNumEl");_(this,"comboDecayFillEl");_(this,"facGuideBoxEl");_(this,"facArrowEl");_(this,"facNameEl");_(this,"facMetaEl");_(this,"dmgPool",[]);_(this,"projVec",new B);this.callbacks=e,this.dmgLayer=document.createElement("div"),this.dmgLayer.className="damage-numbers-layer hidden",t.appendChild(this.dmgLayer),this.hudRoot=document.createElement("div"),this.hudRoot.className="hud-layer hidden",t.appendChild(this.hudRoot),this.buildDom(),this.initDamagePool()}setVisible(t){this.hudRoot.classList.toggle("hidden",!t),this.dmgLayer.classList.toggle("hidden",!t),t||(this.lowHpVignetteEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden"),this.dodgePromptEl.classList.add("hidden"),this.transformBannerEl.classList.add("hidden"),this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.worldHpEl.classList.add("hidden"))}triggerHitFeedback(t){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,t.hpLost>0?this.damageFlashEl.classList.add("is-hp-hit"):t.shieldLost>0&&this.damageFlashEl.classList.add("is-shield-hit"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},340)}triggerPerfectDodgeFeedback(){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.damageFlashEl.offsetWidth,this.damageFlashEl.classList.add("is-perfect-dodge"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit","is-perfect-dodge"),this.hitFlashTimeoutId=null},380)}updateWorldPlayerHp(t,e,i,n){if(t.hp<=0){this.worldHpEl.classList.add("hidden");return}if(this.projVec.set(t.x,2.75,t.z),this.projVec.project(e),this.projVec.z>1){this.worldHpEl.classList.add("hidden");return}const s=(this.projVec.x*.5+.5)*i,o=(-this.projVec.y*.5+.5)*n,r=t.maxHp>0?Math.max(0,Math.min(100,t.hp/t.maxHp*100)):0,l=t.maxShield>0&&t.shield>0,c=l?Math.min(100,t.shield/t.maxShield*100):0;this.worldHpEl.classList.remove("hidden"),this.worldHpEl.classList.toggle("is-low-hp",r<=30),this.worldHpEl.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -100%)`,this.worldHpFillEl.style.width=`${r.toFixed(1)}%`,this.worldShieldTrackEl.classList.toggle("hidden",!l),l&&(this.worldShieldFillEl.style.width=`${c.toFixed(1)}%`)}update(t){const{player:e}=t,i=fe[t.ninjaId];this.avatarEl.style.background=i.color,this.avatarEl.style.borderColor=i.accentColor,this.avatarEl.textContent=i.name.slice(0,1),this.ninjaNameEl.textContent=i.name,this.lvEl.textContent=`LV.${e.level}`,this.reviveEl.textContent=e.revivesLeft>0?`契约×${e.revivesLeft}`:"";const n=e.xpToNext>0?Math.min(100,e.xp/e.xpToNext*100):0;this.xpFillEl.style.width=`${n.toFixed(1)}%`;const s=e.maxShield>0||e.shield>0;if(this.shieldTrackEl.classList.toggle("hidden",!s),s){const l=e.maxShield>0?Math.min(100,e.shield/e.maxShield*100):0;this.shieldFillEl.style.width=`${l.toFixed(1)}%`}const o=e.maxHp>0?Math.max(0,Math.min(100,e.hp/e.maxHp*100)):0;this.hpFillEl.style.width=`${o.toFixed(1)}%`,this.hpTextEl.textContent=e.shield>0?`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)} (+${Math.ceil(e.shield)} 护盾)`:`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`;const r=t.isLowHp&&t.phase==="playing";if(this.centerHpWrapEl.classList.toggle("is-low-hp",t.isLowHp),this.lowHpTagEl.classList.toggle("hidden",!t.isLowHp),this.lowHpVignetteEl.classList.toggle("hidden",!r),e.spinjitzuActiveTimer>0){this.spinBadgeEl.textContent=`Q 旋风 ${e.spinjitzuActiveTimer.toFixed(1)}s`,this.spinBadgeEl.classList.add("is-ready");const l=e.spinjitzuMaxTimer>0?e.spinjitzuActiveTimer/e.spinjitzuMaxTimer*100:0;this.spinFillEl.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`}else e.spinjitzuCharge>=100?(this.spinBadgeEl.textContent="Q 旋风就绪",this.spinBadgeEl.classList.add("is-ready"),this.spinFillEl.style.width="100%"):(this.spinBadgeEl.textContent=`Q 充能 ${Math.floor(e.spinjitzuCharge)}%`,this.spinBadgeEl.classList.remove("is-ready"),this.spinFillEl.style.width=`${Math.max(0,Math.min(100,e.spinjitzuCharge)).toFixed(1)}%`);if(this.zoneEl.textContent=t.zone.name,this.zoneEl.style.borderColor=t.zone.themeColor,this.timerEl.textContent=t.mode==="boss_10m"?`${Ha(t.elapsedSec)} / ${Ha(_m)}`:`${Ha(t.elapsedSec)} · 无尽`,this.killsEl.textContent=`💀 ${t.kills}`,this.studsEl.textContent=`${t.studsThisRun}`,this.zoomResetBtn.textContent=`${t.cameraZoom.toFixed(2).replace(/\.?0+$/,"")}x`,this.renderMinimap(t),t.pacing?(this.pacingBadgeEl.classList.remove("hidden"),this.pacingBadgeEl.textContent=`${t.pacing.label} · ${Math.ceil(t.pacing.timeLeftSec)}s`,this.pacingBadgeEl.style.borderColor=t.pacing.color,this.pacingBadgeEl.style.color=t.pacing.color):this.pacingBadgeEl.classList.add("hidden"),t.frenzyTimer>0?(this.frenzyBadgeEl.classList.remove("hidden"),this.frenzyBadgeEl.textContent=`⚡ 黄金狂热 · 冷却减半 ${t.frenzyTimer.toFixed(1)}s`):this.frenzyBadgeEl.classList.add("hidden"),t.bannerText?(this.bannerEl.classList.remove("hidden"),this.bannerEl.textContent=t.bannerText,this.bannerEl.style.borderColor=t.bannerColor||"#fbbf24"):this.bannerEl.classList.add("hidden"),t.boss){this.bossBoxEl.classList.remove("hidden"),this.bossNameEl.textContent=`${t.boss.name} · ${t.boss.title}`,this.bossPhaseEl.textContent=t.boss.phaseText||"Boss 激战中";const l=t.boss.maxHp>0?Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)):0;this.bossFillEl.style.width=`${l.toFixed(2)}%`,this.bossHpTextEl.textContent=`${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()} (${Math.ceil(l)}%)`}else this.bossBoxEl.classList.add("hidden");if(t.dodgePrompt){const l=t.dodgePrompt;this.dodgePromptEl.classList.remove("hidden"),this.dodgeVignetteEl.classList.remove("hidden"),this.dodgeTitleEl.textContent=l.title,this.dodgeHintEl.textContent=`${l.keyHint} (${l.timeLeftSec.toFixed(2)}s)`;const c=l.maxSec>0?Math.max(0,Math.min(100,l.timeLeftSec/l.maxSec*100)):0;this.dodgeFillEl.style.width=`${c.toFixed(1)}%`}else this.dodgePromptEl.classList.add("hidden"),this.dodgeVignetteEl.classList.add("hidden");if(t.bossTransform){const l=t.bossTransform;this.transformBannerEl.classList.remove("hidden"),this.transformBannerEl.style.borderColor=l.accentColor,this.transformBadgeEl.textContent=`⚡ ${l.bossName} · 形态变换时停（双方无敌）`,this.transformBadgeEl.style.color=l.accentColor,this.transformTitleEl.textContent=l.formTitle,this.transformSubEl.textContent=l.subtitle,this.transformFillEl.style.background=l.accentColor,this.transformFillEl.style.width=`${Math.max(0,Math.min(100,l.progress01*100)).toFixed(1)}%`}else this.transformBannerEl.classList.add("hidden");if(this.updateSynergyStrip(t),this.updateSkillSlots(t.skills),this.updateSupportSlot(t.support),e.dashCooldown>.05?(this.dashHintEl.textContent=`[Space] 瞬步 ${e.dashCooldown.toFixed(1)}s`,this.dashHintEl.classList.remove("is-highlight")):(this.dashHintEl.textContent="[Space] 瞬步就绪",this.dashHintEl.classList.remove("is-highlight")),t.nearbyFacility?(this.interactHintEl.classList.remove("hidden"),this.interactHintEl.classList.add("is-highlight"),this.interactHintEl.textContent=`[E] 激活 ${t.nearbyFacility.name}`):this.interactHintEl.classList.add("hidden"),t.combo>=2){this.comboBoxEl.classList.remove("hidden"),this.comboNumEl.textContent=`${t.combo}`;const l=Math.max(0,Math.min(100,t.comboTimer/ec*100));this.comboDecayFillEl.style.width=`${l.toFixed(1)}%`}else this.comboBoxEl.classList.add("hidden");this.updateFacilityGuide(t.player.x,t.player.z,t.facilities)}spawnDamageNumber(t,e,i,n){let s=this.dmgPool.find(r=>!r.active);if(s||(s=this.dmgPool.reduce((r,l)=>l.age>r.age?l:r,this.dmgPool[0])),!s)return;s.active=!0,s.worldX=t.worldX,s.worldY=t.worldY,s.worldZ=t.worldZ,s.age=0,s.duration=t.isSynergy?1.05:t.isCrit?.85:.68,s.driftX=(Math.random()-.5)*24,s.isCrit=!!t.isCrit,s.isSynergy=!!t.isSynergy;const o=Math.max(1,Math.round(t.amount)).toString();s.el.textContent=t.label?`${t.label} ${o}`:t.isCrit?`${o}!`:o,s.el.style.color=t.color,s.el.classList.toggle("is-crit",s.isCrit),s.el.classList.toggle("is-synergy",s.isSynergy),s.el.classList.remove("hidden"),this.positionDamageSlot(s,e,i,n)}updateDamageNumbers(t,e,i,n){for(let s=0;s<this.dmgPool.length;s++){const o=this.dmgPool[s];if(o.active){if(o.age+=t,o.age>=o.duration){o.active=!1,o.el.classList.add("hidden");continue}this.positionDamageSlot(o,e,i,n)}}}clearDamageNumbers(){for(let t=0;t<this.dmgPool.length;t++){const e=this.dmgPool[t];e.active=!1,e.el.classList.add("hidden")}}dispose(){this.hitFlashTimeoutId!==null&&(window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=null),this.hudRoot.remove(),this.dmgLayer.remove()}buildDom(){this.hudRoot.innerHTML=`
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
    `;const t=n=>{const s=this.hudRoot.querySelector(n);if(!s)throw new Error(`HUD 元素缺失: ${n}`);return s};this.damageFlashEl=t('[data-hud="damage-flash"]'),this.lowHpVignetteEl=t('[data-hud="low-hp-vignette"]'),this.dodgeVignetteEl=t('[data-hud="dodge-vignette"]'),this.avatarEl=t('[data-hud="avatar"]'),this.ninjaNameEl=t('[data-hud="ninja-name"]'),this.lvEl=t('[data-hud="lv"]'),this.xpFillEl=t('[data-hud="xp-fill"]'),this.reviveEl=t('[data-hud="revive"]'),this.spinBadgeEl=t('[data-hud="spin-badge"]'),this.spinFillEl=t('[data-hud="spin-fill"]'),this.centerHpWrapEl=t('[data-hud="center-hp-wrap"]'),this.lowHpTagEl=t('[data-hud="low-hp-tag"]'),this.shieldTrackEl=t('[data-hud="shield-track"]'),this.shieldFillEl=t('[data-hud="shield-fill"]'),this.hpFillEl=t('[data-hud="hp-fill"]'),this.hpTextEl=t('[data-hud="hp-text"]'),this.zoneEl=t('[data-hud="zone"]'),this.timerEl=t('[data-hud="timer"]'),this.killsEl=t('[data-hud="kills"]'),this.studsEl=t('[data-hud="studs"]'),this.minimapCanvas=t('[data-hud="minimap-canvas"]'),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.zoomResetBtn=t('[data-hud-btn="zoom-reset"]'),this.worldHpEl=document.createElement("div"),this.worldHpEl.className="hud-world-player-hp hidden",this.worldShieldTrackEl=document.createElement("div"),this.worldShieldTrackEl.className="world-hp-shield-track hidden",this.worldShieldFillEl=document.createElement("div"),this.worldShieldFillEl.className="world-hp-shield-fill",this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);const e=document.createElement("div");e.className="world-hp-track",this.worldHpFillEl=document.createElement("div"),this.worldHpFillEl.className="world-hp-fill",e.appendChild(this.worldHpFillEl),this.worldHpEl.appendChild(this.worldShieldTrackEl),this.worldHpEl.appendChild(e),this.dmgLayer.appendChild(this.worldHpEl),this.pacingBadgeEl=t('[data-hud="pacing-pill"]'),this.frenzyBadgeEl=t('[data-hud="frenzy-pill"]'),this.bannerEl=t('[data-hud="banner"]'),this.bossBoxEl=t('[data-hud="boss-box"]'),this.bossNameEl=t('[data-hud="boss-name"]'),this.bossPhaseEl=t('[data-hud="boss-phase"]'),this.bossFillEl=t('[data-hud="boss-fill"]'),this.bossHpTextEl=t('[data-hud="boss-hp-text"]'),this.dodgePromptEl=t('[data-hud="dodge-prompt"]'),this.dodgeTitleEl=t('[data-hud="dodge-title"]'),this.dodgeHintEl=t('[data-hud="dodge-hint"]'),this.dodgeFillEl=t('[data-hud="dodge-fill"]'),this.transformBannerEl=t('[data-hud="boss-transform"]'),this.transformBadgeEl=t('[data-hud="transform-badge"]'),this.transformTitleEl=t('[data-hud="transform-title"]'),this.transformSubEl=t('[data-hud="transform-sub"]'),this.transformFillEl=t('[data-hud="transform-fill"]'),this.synergyStripEl=t('[data-hud="synergies"]');const i=t('[data-hud="skills-row"]');this.dashHintEl=t('[data-hud="dash-hint"]'),this.interactHintEl=t('[data-hud="interact-hint"]'),this.comboBoxEl=t('[data-hud="combo-box"]'),this.comboNumEl=t('[data-hud="combo-num"]'),this.comboDecayFillEl=t('[data-hud="combo-decay"]'),this.facGuideBoxEl=t('[data-hud="fac-guide"]'),this.facArrowEl=t('[data-hud="fac-arrow"]'),this.facNameEl=t('[data-hud="fac-name"]'),this.facMetaEl=t('[data-hud="fac-meta"]');for(let n=0;n<Ys;n++){const s=document.createElement("div");s.className="skill-slot";const o=document.createElement("div");o.className="skill-slot-cd hidden";const r=document.createElement("span");r.className="skill-slot-icon",r.textContent="空";const l=document.createElement("span");l.className="skill-slot-lv",l.textContent="槽位";const c=document.createElement("div");c.className="skill-tooltip",c.textContent="空技能槽：升级三选一时可学习新元素忍术。",s.appendChild(o),s.appendChild(r),s.appendChild(l),s.appendChild(c),i.appendChild(s),this.skillSlots.push({root:s,cdMask:o,iconEl:r,lvEl:l,tooltipEl:c,lastKey:""})}this.supportSlotEl=document.createElement("div"),this.supportSlotEl.className="support-slot-circle",this.supportCdEl=document.createElement("div"),this.supportCdEl.className="skill-slot-cd hidden",this.supportCdEl.style.borderRadius="50%",this.supportIconEl=document.createElement("span"),this.supportIconEl.className="skill-slot-icon",this.supportIconEl.style.fontSize="14px",this.supportIconEl.textContent="援",this.supportLvEl=document.createElement("span"),this.supportLvEl.className="skill-slot-lv",this.supportLvEl.textContent="第5格",this.supportTooltipEl=document.createElement("div"),this.supportTooltipEl.className="skill-tooltip",this.supportTooltipEl.textContent="第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！",this.supportSlotEl.appendChild(this.supportCdEl),this.supportSlotEl.appendChild(this.supportIconEl),this.supportSlotEl.appendChild(this.supportLvEl),this.supportSlotEl.appendChild(this.supportTooltipEl),i.appendChild(this.supportSlotEl),t('[data-hud-btn="map"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="minimap-open"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="pause"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onTogglePause()}),t('[data-hud-btn="zoom-in"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(-.15)}),t('[data-hud-btn="zoom-out"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(.15)}),this.zoomResetBtn.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomReset()})}renderMinimap(t){const e=this.minimapCtx;if(!e)return;const i=this.minimapCanvas.width,n=(h,d)=>[(h+Ln)/Oi*i,(d+Ln)/Oi*i];e.clearRect(0,0,i,i),e.fillStyle="#0f172a",e.fillRect(0,0,i,i);for(let h=bi.length-1;h>=0;h--){const d=bi[h],[u,f]=n(d.minX,d.minZ),[g,v]=n(d.maxX,d.maxZ);e.fillStyle=`${d.themeColor}28`,e.fillRect(u,f,g-u,v-f),e.strokeStyle=`${d.themeColor}55`,e.lineWidth=1,e.strokeRect(u,f,g-u,v-f)}const[s,o]=n(0,0);e.strokeStyle="rgba(226, 232, 240, 0.25)",e.lineWidth=4,e.beginPath(),e.moveTo(s,4),e.lineTo(s,i-4),e.moveTo(4,o),e.lineTo(i-4,o),e.stroke();for(const h of t.facilities){const d=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,u=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,[f,g]=n(d,u);e.beginPath(),e.arc(f,g,h.state==="active"?4.2:3.2,0,Math.PI*2),e.fillStyle=h.state==="completed"?"#64748b":h.state==="active"?"#fde047":"#38bdf8",e.fill(),h.state!=="completed"&&(e.strokeStyle="#0f172a",e.lineWidth=1,e.stroke())}for(let h=0;h<t.minimapEnemies.length;h++){const d=t.minimapEnemies[h],[u,f]=n(d.x,d.z);d.isTreasure?(e.save(),e.translate(u,f),e.rotate(Math.PI*.25),e.fillStyle="#fef08a",e.fillRect(-3.6,-3.6,7.2,7.2),e.strokeStyle="#f59e0b",e.lineWidth=1.6,e.strokeRect(-3.6,-3.6,7.2,7.2),e.restore()):d.isBoss?(e.beginPath(),e.arc(u,f,5.2,0,Math.PI*2),e.fillStyle="#e11d48",e.fill(),e.strokeStyle="#fde047",e.lineWidth=1.5,e.stroke()):d.isElite?(e.beginPath(),e.arc(u,f,3,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()):(e.fillStyle="#f87171",e.fillRect(u-1.3,f-1.3,2.6,2.6))}const[r,l]=n(t.player.x,t.player.z);e.save(),e.translate(r,l);const c=Math.atan2(Math.sin(t.player.facing),Math.cos(t.player.facing));e.rotate(-c+Math.PI*.5),e.beginPath(),e.moveTo(6.5,0),e.lineTo(-4.2,-4.2),e.lineTo(-2.2,0),e.lineTo(-4.2,4.2),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#22c55e",e.lineWidth=1.6,e.stroke(),e.restore()}initDamagePool(){for(let t=0;t<Jm;t++){const e=document.createElement("div");e.className="dmg-float hidden",this.dmgLayer.appendChild(e),this.dmgPool.push({el:e,active:!1,worldX:0,worldY:0,worldZ:0,age:0,duration:.7,driftX:0,isCrit:!1,isSynergy:!1})}}positionDamageSlot(t,e,i,n){const s=Math.min(1,t.age/t.duration);if(this.projVec.set(t.worldX,t.worldY+s*1.15,t.worldZ),this.projVec.project(e),this.projVec.z>1){t.el.style.opacity="0";return}const o=(this.projVec.x*.5+.5)*i+t.driftX*s,r=(-this.projVec.y*.5+.5)*n-s*26,l=t.isCrit||t.isSynergy?1.15-s*.2:1-s*.1,c=s<.7?1:Math.max(0,1-(s-.7)/.3);t.el.style.opacity=c.toFixed(2),t.el.style.transform=`translate3d(${o.toFixed(1)}px, ${r.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(2)})`}updateSynergyStrip(t){const e=t.synergies.filter(n=>n.active).map(n=>n.id),i=e.join(",");if(i!==this.lastSynergyKey){if(this.lastSynergyKey=i,e.length===0){this.synergyStripEl.innerHTML="";return}this.synergyStripEl.innerHTML=e.map(n=>{const s=kn[n];return`<span class="hud-synergy-badge" style="--syn-color:${s.color};">⚡ ${s.name}</span>`}).join("")}}updateSkillSlots(t){for(let e=0;e<Ys;e++){const i=this.skillSlots[e],n=t[e];if(!n){i.lastKey!=="empty"&&(i.lastKey="empty",i.root.className="skill-slot",i.root.style.removeProperty("--slot-color"),i.iconEl.textContent="空",i.iconEl.style.color="#64748b",i.lvEl.textContent=`槽${e+1}`,i.cdMask.classList.add("hidden"),i.tooltipEl.textContent="空忍术槽：升级三选一时可习得全新元素忍术。");continue}const s=ae[n.id],o=`${n.id}:${n.level}:${n.isGolden?1:0}`;if(i.lastKey!==o&&(i.lastKey=o,i.root.className=`skill-slot is-filled ${n.isGolden?"is-golden":""}`,i.root.style.setProperty("--slot-color",s.color),i.iconEl.textContent=s.iconLabel,i.iconEl.style.color=n.isGolden?"#fef08a":s.color,i.lvEl.textContent=n.isGolden?"黄金★":`Lv.${n.level}`,i.tooltipEl.innerHTML=`
          <div style="font-weight:900;color:${n.isGolden?"#fde047":s.color};margin-bottom:3px;">
            ${n.isGolden?s.lv5Name:s.name} (Lv.${n.level}/5)
          </div>
          <div>${n.isGolden?s.lv5Description:s.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${n.maxCooldown.toFixed(2)}s · ${s.tag}</div>
        `),n.cooldownTimer>.04&&n.maxCooldown>0){const r=Math.min(1,n.cooldownTimer/n.maxCooldown);i.cdMask.classList.remove("hidden"),i.cdMask.style.transform=`scaleY(${r.toFixed(3)})`}else i.cdMask.classList.add("hidden")}}updateSupportSlot(t){if(!t){this.lastSupportKey!=="none"&&(this.lastSupportKey="none",this.supportSlotEl.className="support-slot-circle",this.supportSlotEl.style.removeProperty("--sup-color"),this.supportIconEl.textContent="援",this.supportIconEl.style.color="#64748b",this.supportLvEl.textContent="第5格",this.supportCdEl.classList.add("hidden"),this.supportTooltipEl.textContent="第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！");return}const e=yi[t.id],i=t.id;if(this.lastSupportKey!==i&&(this.lastSupportKey=i,this.supportSlotEl.className="support-slot-circle is-active",this.supportSlotEl.style.setProperty("--sup-color",e.color),this.supportIconEl.textContent=e.name.slice(0,1),this.supportIconEl.style.color=e.color,this.supportTooltipEl.innerHTML=`
        <div style="font-weight:900;color:${e.color};margin-bottom:3px;">${e.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${e.subtitle}</div>
        <div>${e.description}</div>
      `),t.activeTimer>0)this.supportLvEl.textContent=`${t.activeTimer.toFixed(1)}s`,this.supportCdEl.classList.add("hidden");else if(t.cooldownTimer>.05){this.supportLvEl.textContent=`${Math.ceil(t.cooldownTimer)}s`;const n=Math.min(1,t.cooldownTimer/e.cooldown);this.supportCdEl.classList.remove("hidden"),this.supportCdEl.style.transform=`scaleY(${n.toFixed(3)})`}else this.supportLvEl.textContent="就绪",this.supportCdEl.classList.add("hidden")}updateFacilityGuide(t,e,i){const n=i.filter(f=>f.state!=="completed");if(n.length===0){this.facGuideBoxEl.classList.add("hidden");return}let s=n.find(f=>f.state==="active")??n[0],o=1/0;if(s.state!=="active")for(const f of n){const g=Math.hypot(f.x-t,f.z-e);g<o&&(o=g,s=f)}const r=s.type==="escort_cart"&&s.cartX!==void 0?s.cartX:s.x,l=s.type==="escort_cart"&&s.cartZ!==void 0?s.cartZ:s.z,c=r-t,h=l-e,d=Math.hypot(c,h),u=Math.atan2(h,c)*180/Math.PI;if(this.facGuideBoxEl.classList.remove("hidden"),this.facArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`,this.facArrowEl.style.borderColor=s.state==="active"?"#34d399":"#fbbf24",this.facNameEl.textContent=s.name,s.state==="active"){const f=s.target>0?Math.min(100,Math.round(s.progress/s.target*100)):0;this.facMetaEl.textContent=`进行中 ${f}% · 距 ${Math.round(d)}m`}else this.facMetaEl.textContent=`${s.zoneName} · 距 ${Math.round(d)}m`}}const pl=["① 键鼠与触屏操作","② 8大忍术与6条连携","③ E键设施与第5格援护","④ 双模式与Boss攻略"];class tg{constructor(t,e){_(this,"backdrop");_(this,"tabsEl");_(this,"contentEl");_(this,"callbacks");_(this,"activeTab",0);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.style.zIndex="55",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector("[data-manual-tabs]"),n=this.backdrop.querySelector("[data-manual-content]");if(!i||!n)throw new Error("教学手册容器缺失");this.tabsEl=i,this.contentEl=n,this.backdrop.querySelector("[data-manual-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.close()}),this.renderTabs(),this.renderContent()}open(t=0){this.activeTab=Math.max(0,Math.min(pl.length-1,t)),this.renderTabs(),this.renderContent(),this.backdrop.classList.remove("hidden")}close(){this.backdrop.classList.add("hidden"),this.callbacks.onClose?.()}isOpen(){return!this.backdrop.classList.contains("hidden")}dispose(){this.backdrop.remove()}renderTabs(){this.tabsEl.innerHTML=pl.map((t,e)=>`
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
    `}buildSkillsSynergiesHtml(){const t=ic.map(i=>`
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
    `}buildFacilitiesSupportHtml(){const t=wn.map(i=>`
        <div class="manual-card" style="border-left:3px solid ${i.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${i.color};">${i.name}</span>
            <span style="font-size:11px;color:#fde68a;">${i.zoneName}</span>
          </div>
          <div style="margin-top:4px;">${i.rewardDesc}</div>
        </div>
      `).join(""),e=nc.map(i=>`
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
      <div class="manual-grid">${Object.values(ce).map(e=>{const i=Math.floor(e.spawnTimeSec/60),n=String(e.spawnTimeSec%60).padStart(2,"0");return`
          <div class="manual-card" style="border-left:3px solid ${e.accentColor};">
            <div style="display:flex;justify-content:space-between;font-weight:900;">
              <span style="color:${e.accentColor};">${e.name} · ${e.title}</span>
              <span style="color:#fde047;">${i}:${n} 降临</span>
            </div>
            <div style="margin-top:5px;">技能威胁：${e.skillsDesc}</div>
            <div style="margin-top:4px;color:#94a3b8;">基础生命 ${e.baseHp.toLocaleString()} · 移动速度 ${e.speed}</div>
          </div>
        `}).join("")}</div>
    `}}function ml(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class eg{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"saveData");_(this,"selectedMode","boss_10m");_(this,"selectedDifficulty","standard");_(this,"selectedNinja","kai");_(this,"devModeEnabled",!1);_(this,"brandTapCount",0);_(this,"lastBrandTapMs",0);this.saveData=e,this.callbacks=i,this.root=document.createElement("div"),this.root.className="main-menu-overlay",t.appendChild(this.root),this.render()}setVisible(t){this.root.classList.toggle("hidden",!t)}setSaveData(t){this.saveData=t,this.render()}setDevModeEnabled(t){this.devModeEnabled!==t&&(this.devModeEnabled=t,this.render())}dispose(){this.root.remove()}render(){const t=fe[this.selectedNinja],e=ae[t.initialSkill],i=this.saveData.records.boss_10m,n=this.saveData.records.endless,s=Object.values(this.saveData.talents).some(o=>o>0);this.root.innerHTML=`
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
                    最佳 ${ml(i.bestTimeSec)} · 通关 ${i.clearedCount} 次 · 最高击破 ${i.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode==="endless"?"is-selected":""}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${ml(n.bestTimeSec)} · 最高击破 ${n.bestKills} · 连击 ${n.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${["standard","hard","custom"].map(o=>{const r=Ni(o,this.saveData.customDifficulty);return`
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
                ${Mm.map(o=>`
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
                ${bm.map(o=>{const r=this.saveData.talents[o.id]??0,l=r>=o.maxLevel,c=l?0:Lo(o.id,r),h=!l&&this.saveData.studs>=c,d=+(r*o.bonusPerLevel).toFixed(2),u=Array.from({length:o.maxLevel},(f,g)=>`<span class="talent-pip ${g<r?"is-filled":""}"></span>`).join("");return`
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
    `,this.bindEvents()}bindEvents(){this.root.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;e!==this.selectedMode&&(this.callbacks.onUiClick(),this.selectedMode=e,this.render())})}),this.root.querySelectorAll("[data-diff]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.diff;e!==this.selectedDifficulty&&(this.callbacks.onUiClick(),this.selectedDifficulty=e,this.render())})}),this.root.querySelectorAll("[data-ninja]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.ninja;e!==this.selectedNinja&&(this.callbacks.onUiClick(),this.selectedNinja=e,this.render())})}),this.root.querySelectorAll("[data-upgrade-talent]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.upgradeTalent;this.callbacks.onUiClick(),this.callbacks.onUpgradeTalent(e)})}),this.root.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRefundTalents()}),this.root.querySelector('[data-action="manual"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenManual()}),this.root.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenSettings()}),this.root.querySelector('[data-action="dev-studio"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onEnterDevStudio()}),this.root.querySelector(".menu-brand")?.addEventListener("click",()=>{const t=Date.now();t-this.lastBrandTapMs>1800&&(this.brandTapCount=0),this.lastBrandTapMs=t,this.brandTapCount+=1,this.brandTapCount>=5&&(this.brandTapCount=0,this.callbacks.onToggleDevMode())}),this.root.querySelector('[data-action="start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onStartRun(this.selectedMode,this.selectedDifficulty,this.selectedNinja)}),this.root.querySelectorAll("[data-custom-diff]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.customDiff,i=Number(t.value),n=this.root.querySelector(`[data-custom-val="${e}"]`);n&&(n.textContent=`${i.toFixed(2).replace(/\.?0+$/,"")}x`);const s={...this.saveData.customDifficulty??ai,[e]:i};this.saveData={...this.saveData,customDifficulty:s};const o=Ni("custom",s),r=this.root.querySelector("[data-custom-studs]");r&&(r.textContent=`Studs 收益 ×${o.studsMult}`);const l=this.root.querySelector('[data-diff="custom"] span:last-child');l&&(l.textContent=`敌血×${o.enemyHpMult} · Studs×${o.studsMult}`)}),t.addEventListener("change",()=>{const e=t.dataset.customDiff;this.callbacks.onUpdateCustomDifficulty({[e]:Number(t.value)})})}),this.root.querySelector("[data-custom-reset]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCustomDifficulty()}),this.root.querySelector('[data-action="toggle-flow"]')?.addEventListener("click",()=>{this.callbacks.onUiClick();const t=!this.saveData.settings.flowDirectorEnabled;this.callbacks.onToggleFlowDirector(t)})}renderCustomDifficultyHtml(){const t=this.saveData.customDifficulty??ai,e=Ni("custom",t),i=[{key:"enemyHpMult",label:"怪物血量",min:.5,max:3,step:.1,val:t.enemyHpMult},{key:"enemyDamageMult",label:"怪物伤害",min:.5,max:3,step:.1,val:t.enemyDamageMult},{key:"enemySpeedMult",label:"怪物移速",min:.7,max:1.8,step:.05,val:t.enemySpeedMult},{key:"spawnRateMult",label:"刷怪速率",min:.5,max:2.5,step:.1,val:t.spawnRateMult}];return`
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
    `}}function gl(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class ig{constructor(t,e,i){_(this,"modalBackdrop");_(this,"settingsBackdrop");_(this,"callbacks");_(this,"settings");_(this,"lastRenderSig","");_(this,"currentPhase","menu");this.settings={...e},this.callbacks=i,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop hidden",t.appendChild(this.modalBackdrop),this.settingsBackdrop=document.createElement("div"),this.settingsBackdrop.className="modal-backdrop hidden",this.settingsBackdrop.style.zIndex="50",t.appendChild(this.settingsBackdrop)}setSettings(t){this.settings={...t}}openSettings(){this.renderSettingsModal(),this.settingsBackdrop.classList.remove("hidden")}closeSettings(){this.settingsBackdrop.classList.add("hidden")}isSettingsOpen(){return!this.settingsBackdrop.classList.contains("hidden")}sync(t){if(this.currentPhase=t.phase,!["levelup","support_pick","paused","victory","gameover"].includes(t.phase)){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig="";return}if(this.modalBackdrop.classList.remove("hidden"),t.phase==="levelup"){const i=this.buildLevelupSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderLevelUp(t));return}if(t.phase==="support_pick"){const i=this.buildSupportSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSupportPick(t));return}if(t.phase==="paused"){const i=this.buildPausedSignature(t);i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderPaused(t));return}if(t.phase==="victory"||t.phase==="gameover"){const i=`${t.phase}:${Math.floor(t.elapsedSec)}:${t.kills}`;i!==this.lastRenderSig&&(this.lastRenderSig=i,this.renderSummary(t))}}hidePhaseModal(){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig=""}dispose(){this.modalBackdrop.remove(),this.settingsBackdrop.remove()}buildLevelupSignature(t){const i=(t.upgradeCards??[]).map(n=>`${n.kind}:${n.skillId??n.modId??n.title}:${n.nextLevel??0}`).join("|");return`levelup:${t.player.level}:${t.player.rerollsLeft}:${i}`}renderLevelUp(t){const e=t.upgradeCards??[],i=t.player.rerollsLeft;this.modalBackdrop.innerHTML=`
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
    `,this.modalBackdrop.querySelectorAll("[data-pick-support]").forEach(i=>{i.addEventListener("click",()=>{const n=Number(i.dataset.pickSupport);this.callbacks.onUiClick(),this.callbacks.onPickSupport(n)})})}buildPausedSignature(t){const e=t.synergies.map(n=>`${n.id}:${n.active?1:0}:${n.triggerCount}:${Math.round(n.totalDamage)}`).join(","),i=t.skills.map(n=>`${n.id}:${n.level}`).join(",");return`paused:${t.player.level}:${t.kills}:${i}:${e}`}renderPaused(t){const e=fe[t.ninjaId],{player:i}=t,n=t.skills.map(h=>{const d=ae[h.id];return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${h.isGolden?"#fde047":d.color};font-size:12px;">
            <span style="font-weight:800;">${h.isGolden?`★ ${d.lv5Name}`:d.name}</span>
            <span style="color:${h.isGolden?"#fde047":"#cbd5e1"};font-weight:800;">Lv.${h.level}/5</span>
          </div>
        `}).join(""),s=t.support?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${yi[t.support.id].color};font-size:12px;">
          <b>第 5 格援护：</b>${yi[t.support.id].name}
        </div>`:'<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>',o=Object.entries(i.mods).filter(([,h])=>h>0),r=o.length>0?o.map(([h,d])=>{const u=Wo[h];return`<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${u.color};font-size:11px;font-weight:700;">${u.name} ×${d}</span>`}).join(""):'<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>',l=tn.map(h=>{const d=t.synergies.find(v=>v.id===h.id),u=d?.active??!1,f=d?.triggerCount??0,g=Math.round(d?.totalDamage??0);return`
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
            ${e.name} · LV.${i.level} · 存活 ${gl(t.elapsedSec)}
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
    `;const c=(h,d)=>{this.modalBackdrop.querySelector(`[data-pause-action="${h}"]`)?.addEventListener("click",()=>{this.callbacks.onUiClick(),d()})};c("resume",()=>this.callbacks.onResume()),c("map",()=>this.callbacks.onOpenMap()),c("manual",()=>this.callbacks.onOpenManual()),c("settings",()=>this.openSettings()),c("restart",()=>this.callbacks.onRestart()),c("menu",()=>this.callbacks.onReturnToMenu())}renderSummary(t){const e=t.phase==="victory",i=t.summary,n=fe[i?.ninjaId??t.ninjaId],s=i?.synergies??t.synergies,o=i?.skills??t.skills,r=i?.elapsedSec??t.elapsedSec,l=i?.kills??t.kills,c=i?.maxCombo??t.combo,h=i?.studsEarned??t.studsThisRun,d=s.filter(u=>u.active||u.triggerCount>0).map(u=>{const f=kn[u.id];return`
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
              <div style="font-size:20px;font-weight:900;color:#fde047;">${gl(r)}</div>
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
              ${o.map(u=>{const f=ae[u.id];return`<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${u.isGolden?"#fde047":f.color};font-size:12px;font-weight:800;">${f.name} Lv.${u.level}${u.isGolden?" ★黄金":""}</span>`}).join("")}
              ${i?.support?`<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${yi[i.support].name}</span>`:""}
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
    `,this.settingsBackdrop.querySelector("[data-set-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.closeSettings()});const n=()=>{this.callbacks.onUpdateSettings({...this.settings})};this.settingsBackdrop.querySelectorAll("[data-set]").forEach(s=>{s.addEventListener("input",()=>{const o=s.dataset.set,r=Number(s.value);this.settings[o]=r;const l=this.settingsBackdrop.querySelector(`[data-val="${o}"]`);l&&(o==="cameraDistance"?l.textContent=`${Math.round(r*100)}% (${Math.round(r*27)}m)`:l.textContent=`${Math.round(r*100)}%`),n()})}),this.settingsBackdrop.querySelectorAll("[data-quality]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.quality=s.dataset.quality,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-touch]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.showTouchControls=s.dataset.touch,n(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const o=s.dataset.toggle;this.settings[o]=!this.settings[o],n(),this.renderSettingsModal()})})}getCurrentPhase(){return this.currentPhase}}class ng{constructor(t,e){_(this,"backdrop");_(this,"canvas");_(this,"ctx");_(this,"legendEl");_(this,"callbacks");_(this,"visible",!1);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const i=this.backdrop.querySelector(".tactical-canvas");if(!i)throw new Error("战术地图 Canvas 初始化失败");const n=i.getContext("2d");if(!n)throw new Error("战术地图 2D 上下文获取失败");const s=this.backdrop.querySelector("[data-map-legend]");if(!s)throw new Error("战术地图图例容器缺失");this.canvas=i,this.ctx=n,this.legendEl=s,this.backdrop.querySelector("[data-map-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClose()})}setVisible(t){this.visible=t,this.backdrop.classList.toggle("hidden",!t)}render(t){this.visible&&(this.drawCanvas(t),this.renderLegend(t))}dispose(){this.backdrop.remove()}worldToCanvas(t,e,i){const s=i-36;return{x:18+(t+Ln)/Oi*s,y:18+(e+Ln)/Oi*s}}drawCanvas(t){const e=this.ctx,i=this.canvas.width,n=this.canvas.height,s=18,o=i-s*2;e.clearRect(0,0,i,n),e.fillStyle="#0f172a",e.fillRect(0,0,i,n);const r=[...bi].sort((h,d)=>h.id==="dojo_plaza"?1:d.id==="dojo_plaza"?-1:0);for(const h of r){const d=this.worldToCanvas(h.minX,h.minZ,i),u=this.worldToCanvas(h.maxX,h.maxZ,i),f=u.x-d.x,g=u.y-d.y;e.fillStyle=h.groundColor,e.fillRect(d.x,d.y,f,g),e.strokeStyle=`${h.themeColor}88`,e.lineWidth=h.id==="dojo_plaza"?2.5:1.5,e.strokeRect(d.x,d.y,f,g),e.fillStyle=h.themeColor,e.font='bold 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(h.name,d.x+f/2,d.y+(h.id==="dojo_plaza"?20:18))}e.strokeStyle="rgba(255, 255, 255, 0.05)",e.lineWidth=1;for(let h=-60;h<=60;h+=20){const d=this.worldToCanvas(h,h,i);e.beginPath(),e.moveTo(d.x,s),e.lineTo(d.x,s+o),e.stroke(),e.beginPath(),e.moveTo(s,d.y),e.lineTo(s+o,d.y),e.stroke()}const l=this.worldToCanvas(0,0,i);e.fillStyle="rgba(220, 38, 38, 0.38)",e.strokeStyle="#fbbf24",e.lineWidth=2,e.fillRect(l.x-24,l.y-20,48,40),e.strokeRect(l.x-24,l.y-20,48,40),e.fillStyle="#fef08a",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("修道院",l.x,l.y+4);for(const h of t.facilities){const u=wn.find(m=>m.id===h.id)?.color??"#fbbf24",f=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,g=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,v=this.worldToCanvas(f,g,i);e.beginPath(),e.arc(v.x,v.y,13,0,Math.PI*2),h.state==="completed"?(e.fillStyle="rgba(16, 185, 129, 0.25)",e.strokeStyle="#34d399"):h.state==="active"?(e.fillStyle=`${u}44`,e.strokeStyle="#fde047"):(e.fillStyle=`${u}28`,e.strokeStyle=u),e.lineWidth=2,e.fill(),e.stroke(),e.fillStyle=h.state==="completed"?"#6ee7b7":"#ffffff",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText(h.state==="completed"?"✓":h.state==="active"?"⚡":"E",v.x,v.y+4),e.fillStyle="#e2e8f0",e.font="10px sans-serif",e.fillText(h.name,v.x,v.y+24)}if(t.boss){const h=this.worldToCanvas(0,-14,i);e.save(),e.beginPath(),e.arc(h.x,h.y,12,0,Math.PI*2),e.fillStyle="rgba(239, 68, 68, 0.85)",e.fill(),e.strokeStyle="#fecaca",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffffff",e.font="bold 10px sans-serif",e.textAlign="center",e.fillText("BOSS",h.x,h.y-16),e.restore()}const c=this.worldToCanvas(t.player.x,t.player.z,i);e.save(),e.translate(c.x,c.y),e.rotate(-t.player.facing),e.beginPath(),e.moveTo(0,12),e.lineTo(8,-8),e.lineTo(0,-4),e.lineTo(-8,-8),e.closePath(),e.fillStyle="#fde047",e.fill(),e.strokeStyle="#0f172a",e.lineWidth=2,e.stroke(),e.restore(),e.fillStyle="rgba(226, 232, 240, 0.7)",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("北 · 樱花灯笼巷",i/2,13),e.fillText("南 · 面馆街 / 旧港湾",i/2,n-5)}renderLegend(t){const e=t.boss?`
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
            03:00 ${ce.boss_samukai.name}<br/>
            06:00 ${ce.boss_pythor.name}<br/>
            10:00 ${ce.boss_garmadon.name}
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
          ${t.facilities.map(i=>{const n=wn.find(o=>o.id===i.id),s=i.state==="completed"?'<span style="color:#34d399;font-weight:800;">已完成</span>':i.state==="active"?`<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(i.progress/Math.max(1,i.target)*100)}%</span>`:'<span style="color:#cbd5e1;">待探索 (按 E)</span>';return`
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
    `}}class sg{constructor(t,e,i){_(this,"root");_(this,"callbacks");_(this,"mainMenu");_(this,"hud");_(this,"modals");_(this,"tacticalMap");_(this,"manual");_(this,"cinematicOverlay");_(this,"devStudioView");_(this,"showDamageNumbers",!0);this.callbacks=i,this.showDamageNumbers=e.settings.showDamageNumbers,this.root=document.createElement("div"),this.root.className="ui-root",t.appendChild(this.root);const n=()=>{this.callbacks.onPlayUiSfx?.()};this.mainMenu=new eg(this.root,e,{onStartRun:(s,o,r)=>this.callbacks.onStartRun(s,o,r),onToggleFlowDirector:s=>this.callbacks.onToggleFlowDirector(s),onUpdateCustomDifficulty:s=>this.callbacks.onUpdateCustomDifficulty(s),onResetCustomDifficulty:()=>this.callbacks.onResetCustomDifficulty(),onUpgradeTalent:s=>this.callbacks.onUpgradeTalent(s),onRefundTalents:()=>this.callbacks.onRefundTalents(),onOpenManual:()=>this.openManual(0),onOpenSettings:()=>this.openSettings(),onEnterDevStudio:()=>this.callbacks.onEnterDevStudio(),onToggleDevMode:()=>this.callbacks.onToggleDevMode(),onUiClick:n}),this.hud=new Qm(this.root,{onToggleMap:()=>this.callbacks.onToggleMap(),onTogglePause:()=>this.callbacks.onTogglePause(),onZoomStep:s=>this.callbacks.onZoomStep(s),onZoomReset:()=>this.callbacks.onZoomReset(),onUiClick:n}),this.modals=new ig(this.root,e.settings,{onResume:()=>this.callbacks.onResume(),onRestart:()=>this.callbacks.onRestart(),onReturnToMenu:()=>this.callbacks.onReturnToMenu(),onPickUpgrade:s=>this.callbacks.onPickUpgrade(s),onRerollUpgrades:()=>this.callbacks.onRerollUpgrades(),onPickSupport:s=>this.callbacks.onPickSupport(s),onOpenMap:()=>this.callbacks.onToggleMap(),onOpenManual:()=>this.openManual(0),onUpdateSettings:s=>{this.showDamageNumbers=s.showDamageNumbers,this.callbacks.onUpdateSettings(s)},onUiClick:n}),this.tacticalMap=new ng(this.root,{onClose:()=>this.callbacks.onToggleMap(),onUiClick:n}),this.manual=new tg(this.root,{onUiClick:n}),this.cinematicOverlay=new Ym(this.root),this.devStudioView=new Km(this.root,{onExitStudio:()=>this.callbacks.onExitDevStudio(),onSelectSlot:s=>this.callbacks.onStudioSelectSlot(s),onSelectZone:s=>this.callbacks.onStudioSelectZone(s),onSelectPose:s=>this.callbacks.onStudioSelectPose(s),onToggleFrozen:()=>this.callbacks.onStudioToggleFrozen(),onApplyKeyframe:s=>this.callbacks.onStudioApplyKeyframe(s),onResetCamera:()=>this.callbacks.onStudioResetCamera(),onCaptureCurrent:()=>this.callbacks.onStudioCaptureCurrent(),onCapturePair:()=>this.callbacks.onStudioCapturePair(),onPreview3D:()=>this.callbacks.onStudioPreview3D(),onPreviewBest:()=>this.callbacks.onStudioPreviewBest(),onBindLocalVideo:(s,o)=>this.callbacks.onStudioBindLocalVideo(s,o),onClearLocalVideo:s=>this.callbacks.onStudioClearLocalVideo(s),onDevSpawnBoss:s=>this.callbacks.onDevSpawnBoss(s),onDevTriggerVictory:()=>this.callbacks.onDevTriggerVictory(),onDevToggleGodMode:()=>this.callbacks.onDevToggleGodMode(),onDevLevelUp:()=>this.callbacks.onDevLevelUp(),onDevDamageBoss:()=>this.callbacks.onDevDamageBoss(),onDevCaptureBattle1080p:()=>this.callbacks.onDevCaptureBattle1080p(),onUiClick:n}),this.showScreen("menu")}getCinematicOverlay(){return this.cinematicOverlay}setDevModeEnabled(t){this.mainMenu.setDevModeEnabled(t),this.devStudioView.setDevModeEnabled(t)}setDevGodMode(t){this.devStudioView.setGodMode(t)}updateDevStudioState(t){this.devStudioView.updateStudioState(t)}showScreen(t){const e=t==="menu",i=e||t==="cinematic"||t==="dev_studio";this.mainMenu.setVisible(e),this.hud.setVisible(!i),this.tacticalMap.setVisible(t==="map"),this.devStudioView.setPhase(t),(e||t==="playing"||t==="map"||t==="cinematic"||t==="dev_studio")&&this.modals.hidePhaseModal(),i&&this.hud.clearDamageNumbers()}setSaveData(t){this.showDamageNumbers=t.settings.showDamageNumbers,this.mainMenu.setSaveData(t),this.modals.setSettings(t.settings)}updateHud(t){this.showScreen(t.phase),t.phase!=="menu"&&(this.hud.update(t),this.modals.sync(t),t.phase==="map"&&this.tacticalMap.render(t))}spawnDamageNumber(t,e,i,n){this.showDamageNumbers&&this.hud.spawnDamageNumber(t,e,i,n)}triggerHitFeedback(t){this.hud.triggerHitFeedback(t)}triggerPerfectDodgeFeedback(){this.hud.triggerPerfectDodgeFeedback()}updateWorldPlayerHp(t,e,i,n){this.hud.updateWorldPlayerHp(t,e,i,n)}renderDamageNumbers(t,e,i,n){if(!this.showDamageNumbers){this.hud.clearDamageNumbers();return}this.hud.updateDamageNumbers(t,e,i,n)}clearDamageNumbers(){this.hud.clearDamageNumbers()}openManual(t=0){this.manual.open(t)}openSettings(){this.modals.openSettings()}hasOverlayOpen(){return this.manual.isOpen()||this.modals.isSettingsOpen()}closeTopOverlay(){return this.manual.isOpen()?(this.manual.close(),!0):this.modals.isSettingsOpen()?(this.modals.closeSettings(),!0):!1}dispose(){this.cinematicOverlay.dispose(),this.devStudioView.dispose(),this.mainMenu.dispose(),this.hud.dispose(),this.modals.dispose(),this.tacticalMap.dispose(),this.manual.dispose(),this.root.remove()}}const vl=27,ag=220,og={skeleton:"#e2e8f0",serpentine:"#38bdf8",stone_charger:"#dc2626",bone_archer:"#cbd5e1",shadow_elite:"#7c3aed",treasure_goblin:"#facc15",blood_totem:"#ef4444",fang_altar:"#a3e635",shadow_pillar:"#a855f7",boss_samukai:"#f87171",boss_pythor:"#a855f7",boss_garmadon:"#3f3f46"};class rg{constructor(t){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"world");_(this,"facilityManager");_(this,"fxSystem");_(this,"combatSystem",new Nm);_(this,"supportSystem",new Fm);_(this,"enemyManager",new Om);_(this,"flowDirector",new Gm);_(this,"waveSpawner",new Hm);_(this,"soundEngine",new Em);_(this,"inputManager");_(this,"storageManager",new Xm);_(this,"uiManager");_(this,"cinematicDirector",new Tm);_(this,"devStudio");_(this,"devModeEnabled",!1);_(this,"devCheatUsedThisRun",!1);_(this,"devGodMode",!1);_(this,"cinematicReturnPhase","playing");_(this,"cinematicFocusBossId",null);_(this,"cinematicAfterBanner",null);_(this,"studioPrevZoneId","dojo_plaza");_(this,"saveData");_(this,"phase","menu");_(this,"mode","boss_10m");_(this,"difficulty","standard");_(this,"ninjaId","kai");_(this,"player");_(this,"playerRig",null);_(this,"enemyRigs",new Map);_(this,"supportMesh",null);_(this,"supportMeshId",null);_(this,"projRoot",new Pt);_(this,"projGeoStar",new Ei(.28,0));_(this,"projGeoOrb",new Vo(.22,8,8));_(this,"projMatCache",new Map);_(this,"activeProjMeshes",new Map);_(this,"freeProjStarPool",[]);_(this,"freeProjOrbPool",[]);_(this,"pickups",[]);_(this,"nextPickupId",1);_(this,"elapsedSec",0);_(this,"kills",0);_(this,"combo",0);_(this,"comboTimer",0);_(this,"maxCombo",0);_(this,"studsThisRun",0);_(this,"recentKillsInZone",0);_(this,"recentKillsDecayTimer",0);_(this,"goblinsKilled",0);_(this,"currentPacing",null);_(this,"forgeGuardIds",new Set);_(this,"bannerText","");_(this,"bannerColor","#facc15");_(this,"bannerTimer",0);_(this,"currentUpgradeCards",[]);_(this,"currentSupportCards",[]);_(this,"currentSummary");_(this,"pendingLevelUps",0);_(this,"shakeTimer",0);_(this,"shakeIntensity",0);_(this,"menuOrbitAngle",0);_(this,"camTargetX",0);_(this,"camTargetZ",0);_(this,"currentCamZoom",Ba);_(this,"playerHitFlashTimer",0);_(this,"perfectDodgeBoostTimer",0);_(this,"nextDamageFloatId",9e5);_(this,"bossTransformFreeze",null);_(this,"rafId",null);_(this,"lastTimeMs",0);_(this,"disposed",!1);_(this,"combatCallbacks");_(this,"handleGlobalKeyDown",t=>{if(!this.disposed){if(t.key==="F9"){t.preventDefault(),this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click"),this.phase==="playing"&&this.showBanner(this.devModeEnabled?"🛠️ 开发者模式已解锁（调试局不入真实存档）":"开发者模式已关闭","#38bdf8");return}this.phase==="cinematic"&&(t.key===" "||t.key==="Escape"||t.key==="Enter")&&(t.preventDefault(),t.stopPropagation(),this.cinematicDirector.skip())}});_(this,"loop",t=>{if(this.disposed)return;const e=(t-this.lastTimeMs)/1e3;this.lastTimeMs=t;const i=Math.min(Math.max(e,0),.05);this.tick(i),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)});_(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e)});this.container=t,this.saveData=this.storageManager.load(),this.renderer=new um({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(Math.max(1,t.clientWidth),Math.max(1,t.clientHeight)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xl,this.renderer.toneMapping=yl,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",t.appendChild(this.renderer.domElement),this.scene=new fm;const e=Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);this.camera=new Ve(44,e,.5,280),this.projRoot.name="ProjectilePoolRoot",this.scene.add(this.projRoot),this.world=new qm(this.scene),this.facilityManager=new jm(this.scene),this.fxSystem=new Wm(this.scene),this.player=this.combatSystem.reset("kai",1,0,0,1,0),this.inputManager=new Vm(t),this.currentCamZoom=this.saveData.settings.cameraDistance,this.applySettings(this.saveData.settings),this.uiManager=new sg(t,this.saveData,{onStartRun:(n,s,o)=>this.startRun(n,s,o),onResume:()=>this.resumeGame(),onRestart:()=>this.startRun(this.mode,this.difficulty,this.ninjaId),onReturnToMenu:()=>this.returnToMenu(),onPickUpgrade:n=>this.pickUpgradeCard(n),onRerollUpgrades:()=>this.rerollUpgradeCards(),onPickSupport:n=>this.pickSupportCard(n),onToggleMap:()=>this.toggleMap(),onTogglePause:()=>this.togglePause(),onUpdateSettings:n=>this.updateAndSaveSettings(n),onToggleFlowDirector:n=>{this.updateAndSaveSettings({...this.saveData.settings,flowDirectorEnabled:n})},onUpdateCustomDifficulty:n=>this.handleUpdateCustomDifficulty(n),onResetCustomDifficulty:()=>this.handleResetCustomDifficulty(),onZoomStep:n=>this.adjustCameraZoom(n),onZoomReset:()=>this.resetCameraZoom(),onUpgradeTalent:n=>this.handleUpgradeTalent(n),onRefundTalents:()=>this.handleRefundTalents(),onEnterDevStudio:()=>this.enterDevStudio(),onToggleDevMode:()=>{this.setDevModeEnabled(!this.devModeEnabled),this.soundEngine.playSfx("ui_click")},onExitDevStudio:()=>this.exitDevStudio(),onStudioSelectSlot:n=>this.devStudio.selectSlot(n),onStudioSelectZone:n=>this.devStudio.selectZone(n),onStudioSelectPose:n=>this.devStudio.setPose(n),onStudioToggleFrozen:()=>this.devStudio.toggleFrozen(),onStudioApplyKeyframe:n=>this.devStudio.applyKeyframe(n),onStudioResetCamera:()=>this.devStudio.resetCamera(),onStudioCaptureCurrent:()=>this.devStudio.captureCurrentFrame(),onStudioCapturePair:()=>this.devStudio.captureStartAndEndPair(),onStudioPreview3D:()=>this.previewStudioCinematic(!0),onStudioPreviewBest:()=>this.previewStudioCinematic(!1),onStudioBindLocalVideo:(n,s)=>this.bindStudioLocalVideo(n,s),onStudioClearLocalVideo:n=>{this.cinematicDirector.clearLocalVideoOverride(n),this.devStudio.refreshVideoStatus()},onDevSpawnBoss:n=>this.devSpawnBoss(n),onDevTriggerVictory:()=>this.devTriggerVictory(),onDevToggleGodMode:()=>this.devToggleGodMode(),onDevLevelUp:()=>this.devLevelUp(),onDevDamageBoss:()=>this.devDamageBoss(),onDevCaptureBattle1080p:()=>this.devCaptureBattleScreenshot(),onPlayUiSfx:()=>this.soundEngine.playSfx("ui_click")}),this.devStudio=new Lm(this.scene,this.camera,this.renderer,this.container,this.fxSystem,this.cinematicDirector,n=>this.uiManager.updateDevStudioState(n));const i=typeof window<"u"&&(new URLSearchParams(window.location.search).get("dev")==="1"||new URLSearchParams(window.location.search).get("dev")==="true"||window.location.hash==="#dev"||window.location.hash==="#dev=1");this.setDevModeEnabled(i),window.addEventListener("keydown",this.handleGlobalKeyDown,!0),this.combatCallbacks={onDamageNumber:n=>this.handleDamageNumber(n),onHitEnemy:()=>{},onKillEnemy:n=>this.handleKillEnemy(n),onSynergyTriggered:(n,s,o,r)=>this.handleSynergyTriggered(n),onSpawnFx:(n,s)=>this.dispatchSpawnFx(n,s),onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onBanner:(n,s)=>this.showBanner(n,s??"#facc15")},window.addEventListener("resize",this.handleResize),this.handleResize(),this.uiManager.showScreen("menu"),this.lastTimeMs=performance.now(),this.loop(this.lastTimeMs)}startRun(t,e,i){this.clearRunEntities(),this.mode=t,this.difficulty=e,this.ninjaId=i;const n=this.saveData.talents,s=(n.hp??0)*ni.hp.bonusPerLevel,o=1+(n.attack??0)*ni.attack.bonusPerLevel/100,r=(n.magnet??0)*ni.magnet.bonusPerLevel,l=1+(n.speed??0)*ni.speed.bonusPerLevel/100,c=n.revive??0;this.player=this.combatSystem.reset(i,o,s,r,l,c),this.supportSystem.reset(),this.enemyManager.reset(i),this.flowDirector.reset(this.saveData.settings.flowDirectorEnabled),this.waveSpawner.reset(t,e,this.saveData.customDifficulty),this.facilityManager.reset(),this.playerRig=ac(i),this.playerRig.group.position.set(this.player.x,0,this.player.z),this.scene.add(this.playerRig.group),this.camTargetX=this.player.x,this.camTargetZ=this.player.z,this.elapsedSec=0,this.kills=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.studsThisRun=0,this.recentKillsInZone=0,this.recentKillsDecayTimer=0,this.goblinsKilled=0,this.currentPacing=null,this.pendingLevelUps=0,this.currentUpgradeCards=[],this.currentSupportCards=[],this.currentSummary=void 0,this.shakeTimer=0,this.shakeIntensity=0,this.playerHitFlashTimer=0,this.perfectDodgeBoostTimer=0,this.bossTransformFreeze=null,this.devCheatUsedThisRun=!1,this.devGodMode=!1,this.uiManager.setDevGodMode(!1);const h=t==="boss_10m"?"10分钟 Boss 决战":"无尽波次挑战",d=fe[i],u={text:`${d.name} 出击！目标：${h}`,color:d.accentColor};if(this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(0),this.world.update(0,this.player.x,this.player.z);const f=`intro_${i}`,g=Ee[f];this.cinematicAfterBanner=u,this.playCinematic({kind:"intro",slotId:f,ninjaId:i,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:g.title,subtitle:g.subtitle,accentColor:g.accentColor,badge:g.badge},"playing");return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.showBanner(u.text,u.color),this.syncHudSnapshot()}returnToMenu(){this.cinematicDirector.skip(),this.devStudio.exit(),this.clearRunEntities(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}resumeGame(){(this.phase==="paused"||this.phase==="map")&&(this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}togglePause(){if(!this.uiManager.closeTopOverlay()&&!(this.phase==="menu"||this.phase==="victory"||this.phase==="gameover")){if(this.phase==="map"){this.resumeGame();return}this.phase==="playing"?(this.phase="paused",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="paused"&&this.resumeGame()}}toggleMap(){this.phase==="playing"?(this.phase="map",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="map"&&this.resumeGame()}finishRun(t){if(!(this.phase==="victory"||this.phase==="gameover")){if(t&&this.saveData.settings.cinematicsEnabled){const e=`victory_${this.ninjaId}`,i=Ee[e];this.playCinematic({kind:"victory",slotId:e,ninjaId:this.ninjaId,focusX:this.player.x,focusZ:this.player.z,focusFacing:this.player.facing,title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"victory_summary");return}this.finalizeFinishRun(t)}}finalizeFinishRun(t){if(this.phase==="victory"||this.phase==="gameover")return;const e=Ni(this.difficulty,this.saveData.customDifficulty).studsMult,i=t?Math.round(150*e):0,n=this.studsThisRun+i;this.studsThisRun=n;const s={mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,victory:t,elapsedSec:this.elapsedSec,level:this.player.level,kills:this.kills,maxCombo:this.maxCombo,studsEarned:this.devCheatUsedThisRun?0:n,peakDps:this.flowDirector.getPeakDps(),secondWindCount:this.player.secondWindCount,goblinsKilled:this.goblinsKilled,defeatedBy:t?void 0:this.enemyManager.getLastDamageSource(),flowDirectorEnabled:this.saveData.settings.flowDirectorEnabled,devModeRun:this.devCheatUsedThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState()?.id??null,mods:{...this.player.mods}};this.currentSummary=s,this.devCheatUsedThisRun||(this.saveData=this.storageManager.recordRun(this.saveData,s),this.uiManager.setSaveData(this.saveData)),this.phase=t?"victory":"gameover",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx(t?"victory":"gameover"),this.syncHudSnapshot()}openLevelUpModal(){this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.phase="levelup",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx("levelup"),this.syncHudSnapshot()}pickUpgradeCard(t){if(this.phase!=="levelup")return;const e=this.currentUpgradeCards[t];if(e){if(this.combatSystem.applyUpgradeCard(this.player,e,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.soundEngine.playSfx("upgrade_pick"),this.currentUpgradeCards=[],this.pendingLevelUps>0){this.pendingLevelUps-=1,this.openLevelUpModal();return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot()}}rerollUpgradeCards(){this.phase!=="levelup"||this.player.rerollsLeft<=0||(this.player.rerollsLeft-=1,this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.soundEngine.playSfx("ui_click"),this.syncHudSnapshot())}openSupportPickModal(){this.currentSupportCards=this.supportSystem.rollSupportCards(),this.phase="support_pick",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()}pickSupportCard(t){if(this.phase!=="support_pick")return;const e=this.currentSupportCards[t];e&&(this.supportSystem.applySupportCard(e,this.player,this.combatCallbacks),this.flowDirector.notifyPowerSpike(12),this.currentSupportCards=[],this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}applySettings(t){this.soundEngine.applySettings(t),this.cinematicDirector.setSfxVolume(t.sfxVolume),this.world.setQuality(t.quality),this.inputManager.setTouchMode(t.showTouchControls),this.flowDirector.setEnabled(t.flowDirectorEnabled)}updateAndSaveSettings(t){this.saveData=this.storageManager.updateSettings(this.saveData,t),this.applySettings(this.saveData.settings),this.uiManager.setSaveData(this.saveData),this.phase!=="menu"&&this.syncHudSnapshot()}handleUpdateCustomDifficulty(t){this.saveData=this.storageManager.updateCustomDifficulty(this.saveData,t),this.uiManager.setSaveData(this.saveData)}handleResetCustomDifficulty(){this.saveData=this.storageManager.resetCustomDifficulty(this.saveData),this.uiManager.setSaveData(this.saveData)}adjustCameraZoom(t){const e=Math.max(Po,Math.min(Do,this.saveData.settings.cameraDistance+t));Math.abs(e-this.saveData.settings.cameraDistance)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Number(e.toFixed(2))})}resetCameraZoom(){Math.abs(this.saveData.settings.cameraDistance-Ba)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Ba})}handleUpgradeTalent(t){this.saveData=this.storageManager.upgradeTalent(this.saveData,t),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("upgrade_pick")}handleRefundTalents(){this.saveData=this.storageManager.refundAllTalents(this.saveData),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("ui_click")}setDevModeEnabled(t){this.devModeEnabled=t,this.uiManager.setDevModeEnabled(t),!t&&this.phase==="dev_studio"&&this.exitDevStudio()}enterDevStudio(){this.devModeEnabled&&(this.clearRunEntities(),this.phase="dev_studio",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.devStudio.enter("intro_kai"),this.uiManager.showScreen("dev_studio"))}exitDevStudio(){this.cinematicDirector.skip(),this.devStudio.exit(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}previewStudioCinematic(t){if(this.phase!=="dev_studio")return;const e=this.devStudio.buildPreviewRequest();this.playCinematic(e,"dev_studio",t)}bindStudioLocalVideo(t,e){const i=URL.createObjectURL(e);this.cinematicDirector.setLocalVideoOverride(t,i,e.name),this.devStudio.refreshVideoStatus()}triggerBossIntroCinematic(t){const e=t.kind,i=Ee[e];i&&(this.cinematicFocusBossId=t.id,this.playCinematic({kind:"boss_intro",slotId:e,bossKind:e,focusX:t.x,focusZ:t.z,focusFacing:Math.atan2(this.player.x-t.x,this.player.z-t.z),title:i.title,subtitle:i.subtitle,accentColor:i.accentColor,badge:i.badge},"playing"))}playCinematic(t,e,i=!1){this.cinematicReturnPhase=e,this.phase="cinematic",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.showScreen("cinematic"),this.cinematicDirector.start(t,this.uiManager.getCinematicOverlay(),{onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onComplete:()=>{if(this.cinematicFocusBossId=null,this.cinematicReturnPhase==="dev_studio"){this.phase="dev_studio",this.uiManager.showScreen("dev_studio");return}if(this.cinematicReturnPhase==="victory_summary"){this.finalizeFinishRun(!0);return}this.player.invulnTimer=Math.max(this.player.invulnTimer,1),this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.soundEngine.startBgm(),this.cinematicAfterBanner&&(this.showBanner(this.cinematicAfterBanner.text,this.cinematicAfterBanner.color),this.cinematicAfterBanner=null),this.syncHudSnapshot()}},i)}devSpawnBoss(t){if(!this.devModeEnabled||this.phase!=="playing")return;this.devCheatUsedThisRun=!0;const e=this.player.facing,i=this.player.x+Math.sin(e)*14,n=this.player.z+Math.cos(e)*14,s=this.world.resolveMovement(i,n,1.8),o=Ni(this.difficulty,this.saveData.customDifficulty),r=this.enemyManager.spawnBoss(t,s.x,s.z,o.enemyHpMult,o.enemyDamageMult,this.combatCallbacks);this.syncPlayerRig(0),this.syncEnemyRigs(0),this.saveData.settings.cinematicsEnabled?this.triggerBossIntroCinematic(r):this.showBanner(`🛠️ 调试召唤：${ce[t].name}`,"#c084fc")}devTriggerVictory(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.finishRun(!0))}devToggleGodMode(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.devGodMode=!this.devGodMode,this.uiManager.setDevGodMode(this.devGodMode),this.showBanner(this.devGodMode?"🛠️ 调试无敌已开启（本局不计入真实存档）":"🛠️ 调试无敌已关闭","#38bdf8"))}devLevelUp(){!this.devModeEnabled||this.phase!=="playing"||(this.devCheatUsedThisRun=!0,this.player.level+=1,this.player.xp=0,this.player.xpToNext=Math.round(this.player.xpToNext*1.15),this.soundEngine.playSfx("levelup"),this.openLevelUpModal())}devDamageBoss(){if(!this.devModeEnabled||this.phase!=="playing")return;const t=this.enemyManager.enemies.find(i=>i.isBoss&&i.hp>0);if(!t){this.showBanner("🛠️ 当前场上没有存活 Boss，请先召唤 Boss","#fca5a5");return}if(t.invulnerable){this.showBanner("⚡ Boss 正在无敌形态蜕变中，请待变身结束","#38bdf8");return}this.devCheatUsedThisRun=!0;const e=Math.max(1,Math.round(t.maxHp*.35));t.hp=Math.max(1,t.hp-e),t.flashTimer=.16,this.soundEngine.playSfx("hit"),this.showBanner(`🛠️ 已削减 ${t.bossName??"Boss"} 35% 生命值`,"#fde047")}devCaptureBattleScreenshot(){if(!this.devModeEnabled)return;const t=Ws(this.renderer,this.scene,this.camera,this.container,`battle_${this.ninjaId}_${Math.floor(this.elapsedSec)}s.png`);this.phase==="playing"&&this.showBanner(t?"📸 已导出 1920×1080 纯净战局截图":"❌ 战局截图失败","#34d399")}tick(t){const e=this.inputManager.consumeInput();if(this.phase!=="dev_studio"&&this.phase!=="cinematic"&&(e.resetZoomPressed?this.resetCameraZoom():Math.abs(e.zoomDelta)>.001&&this.adjustCameraZoom(e.zoomDelta)),this.phase==="menu"){this.menuOrbitAngle+=t*.14;const h=34;this.camera.position.set(Math.sin(this.menuOrbitAngle)*h,24,Math.cos(this.menuOrbitAngle)*h),this.camera.lookAt(0,1.5,0),this.world.update(t,0,0);return}if(this.phase==="dev_studio"){this.devStudio.update(t);const h=this.devStudio.getActorFocus(),d=this.devStudio.getState().zoneId;d!==this.studioPrevZoneId&&(this.studioPrevZoneId=d),this.world.update(t,h.x,h.z),this.fxSystem.update(t);return}if(this.phase==="cinematic"){const h=this.cinematicDirector.getCurrentRequest(),d=h?.focusX??this.player.x,u=h?.focusZ??this.player.z,f=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getNinjaRig():this.playerRig,g=this.cinematicReturnPhase==="dev_studio"?this.devStudio.getBossRig():this.cinematicFocusBossId!==null?this.enemyRigs.get(this.cinematicFocusBossId)??null:null;this.cinematicDirector.update(t,this.camera,f,g,this.fxSystem),this.world.update(t,d,u),this.fxSystem.update(t);return}if(e.togglePausePressed){this.togglePause();return}if(e.toggleMapPressed&&(this.phase==="playing"||this.phase==="map")){this.toggleMap();return}if(this.phase==="levelup"){e.rerollPressed?this.rerollUpgradeCards():e.pickCardIndex!==null&&this.pickUpgradeCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase==="support_pick"){e.pickCardIndex!==null&&this.pickSupportCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase!=="playing"){this.updateCamera(t);return}if(this.bossTransformFreeze){this.stepBossTransformFreeze(t);return}if(this.elapsedSec+=t,e.dashPressed&&this.combatSystem.triggerDash(this.player,e.moveX,e.moveZ,this.ninjaId,this.combatCallbacks),e.spinjitzuPressed&&this.combatSystem.triggerSpinjitzu(this.player,this.ninjaId,this.combatCallbacks),e.interactPressed){const h=this.facilityManager.tryInteract(this.player.x,this.player.z);h&&(this.soundEngine.playSfx("facility_start"),this.showBanner(`启动设施事件：${h.name}`,"#38bdf8"))}this.updatePlayerMovement(t,e.moveX,e.moveZ);const i=(h,d,u,f,g)=>{const v=this.enemyManager.damageEnemy(h,d,u,this.player,this.combatCallbacks,f,g);v.finalDamage>0&&this.flowDirector.recordDamage(v.finalDamage)};this.combatSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,i),this.supportSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,(h,d,u)=>i(h,d,u,!1,!1));const n=this.flowDirector.update(t,this.player.hp/Math.max(1,this.player.maxHp)),s=this.waveSpawner.update(t,this.elapsedSec,this.player.x,this.player.z,this.world,this.enemyManager,this.combatCallbacks,n);if(this.currentPacing=s.pacing,s.spawnBreatherHeal){const h=Math.random()*Math.PI*2,d=this.world.clampToArena(this.player.x+Math.cos(h)*4.5,this.player.z+Math.sin(h)*4.5,2);this.spawnPickup("heal",18,d.x,d.z)}if(this.devGodMode&&(this.player.invulnTimer=Math.max(this.player.invulnTimer,.25)),this.enemyManager.update(t,this.player,this.world,this.combatCallbacks,h=>this.handlePlayerDamaged(h),()=>{},()=>this.handlePerfectDodge(),h=>this.startBossTransformFreeze(h)),this.player.hp<=0&&this.player.revivesLeft<=0){this.finishRun(!1);return}if(s.victoryTriggered){this.finishRun(!0);return}if(s.spawnedBoss&&this.saveData.settings.cinematicsEnabled){this.syncPlayerRig(t),this.syncEnemyRigs(0),this.triggerBossIntroCinematic(s.spawnedBoss);return}this.recentKillsDecayTimer>0&&(this.recentKillsDecayTimer-=t,this.recentKillsDecayTimer<=0&&(this.recentKillsInZone=0)),this.facilityManager.update(t,this.player.x,this.player.z,this.recentKillsInZone,h=>this.handleFacilitySpawnGuard(h),h=>this.handleFacilityCompleted(h)),this.updatePickups(t),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.syncSupportMesh(t),this.syncProjectiles(t),this.world.update(t,this.player.x,this.player.z),this.fxSystem.update(t),this.perfectDodgeBoostTimer>0&&(this.perfectDodgeBoostTimer=Math.max(0,this.perfectDodgeBoostTimer-t)),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-t),this.bannerTimer<=0&&(this.bannerText="")),this.updateCamera(t);const o=Math.max(1,this.container.clientWidth),r=Math.max(1,this.container.clientHeight);this.uiManager.renderDamageNumbers(t,this.camera,o,r),this.uiManager.updateWorldPlayerHp(this.player,this.camera,o,r);const l=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3;if(this.soundEngine.setLowHpWarning(l&&this.phase==="playing"),this.pendingLevelUps>0&&this.phase==="playing"){this.pendingLevelUps-=1,this.openLevelUpModal();return}const c=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z);this.inputManager.setTouchButtonHints(this.player.spinjitzuCharge>=100&&this.player.spinjitzuActiveTimer<=0,c!==null),this.syncHudSnapshot()}updatePlayerMovement(t,e,i){if(!this.player.isDashing){const r=Math.hypot(e,i),l=this.player.frenzyTimer>0?1.25:1,c=this.perfectDodgeBoostTimer>0?1.2:1,h=fe[this.ninjaId].baseSpeed*this.player.speedMultiplier*l*c;if(r>.01){const d=e/Math.max(1,r),u=i/Math.max(1,r);this.player.vx=d*h,this.player.vz=u*h,this.player.facing=Math.atan2(d,u)}else this.player.vx=0,this.player.vz=0}const n=this.player.x+this.player.vx*t,s=this.player.z+this.player.vz*t,o=this.world.resolveMovement(n,s,.55);this.player.x=o.x,this.player.z=o.z}updateCamera(t){const e=Math.min(1,t*8.5);this.camTargetX+=(this.player.x-this.camTargetX)*e,this.camTargetZ+=(this.player.z-this.camTargetZ)*e;const i=Math.min(1,t*10);this.currentCamZoom+=(this.saveData.settings.cameraDistance-this.currentCamZoom)*i;const n=vl*this.currentCamZoom;let s=0,o=0,r=0;if(this.shakeTimer>0&&this.saveData.settings.screenShake){this.shakeTimer=Math.max(0,this.shakeTimer-t);const l=this.shakeIntensity*(this.shakeTimer/.28);s=(Math.random()-.5)*l,o=(Math.random()-.5)*l*.5,r=(Math.random()-.5)*l}this.camera.position.set(this.camTargetX+s,n*.84+o,this.camTargetZ+n*.58+r),this.camera.lookAt(this.camTargetX,.65,this.camTargetZ)}syncPlayerRig(t){if(!this.playerRig)return;this.playerHitFlashTimer>0&&(this.playerHitFlashTimer=Math.max(0,this.playerHitFlashTimer-t));const e=fe[this.ninjaId],i=Math.hypot(this.player.vx,this.player.vz);this.playerRig.group.position.set(this.player.x,0,this.player.z),this.playerRig.setFlash(this.playerHitFlashTimer>0||this.player.invulnTimer>0&&Math.floor(this.player.invulnTimer*18)%2===0),this.playerRig.update(t,i,this.player.facing,this.player.isDashing,this.player.spinjitzuActiveTimer>0,e.accentColor)}syncEnemyRigs(t){const e=new Set,i={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"};for(const n of this.enemyManager.enemies){if(n.hp<=0)continue;e.add(n.id);let s=this.enemyRigs.get(n.id);s||(s=oc(n.kind),n.isElite&&!n.isBoss&&s.group.scale.setScalar(1.24),this.scene.add(s.group),this.enemyRigs.set(n.id,s)),s.group.position.set(n.x,n.visualY??0,n.z);const o=Math.hypot(n.vx,n.vz),r=o>.15?Math.atan2(n.vx,n.vz):Math.atan2(this.player.x-n.x,this.player.z-n.z),l=this.bossTransformFreeze?.evt.bossId===n.id;s.update(t,o,r,n.flashTimer,n.chillTimer,n.burnTimer,{stealthAlpha:n.stealthAlpha,transformStage:n.transformStage,isTransforming:l,elementColor:n.elementTag?i[n.elementTag]:void 0})}for(const[n,s]of this.enemyRigs.entries())e.has(n)||(this.scene.remove(s.group),this.enemyRigs.delete(n))}syncSupportMesh(t){const e=this.supportSystem.getState();if(!e){this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);return}(!this.supportMesh||this.supportMeshId!==e.id)&&(this.supportMesh&&this.scene.remove(this.supportMesh),this.supportMesh=Dm(e.id),this.supportMeshId=e.id,this.scene.add(this.supportMesh)),this.supportMesh.visible=e.activeTimer>0,this.supportMesh.visible&&(this.supportMesh.position.set(e.x,Math.sin(this.elapsedSec*4)*.14,e.z),e.id==="spinjitzu_turret"||e.id==="wu_lantern"?this.supportMesh.rotation.y+=t*3.2:this.supportMesh.rotation.y=Math.atan2(this.player.x-e.x,this.player.z-e.z))}syncProjectiles(t){const e=new Set,i=(s,o,r,l,c,h,d)=>{e.add(s);let u=this.activeProjMeshes.get(s);u||(u=(o?this.freeProjOrbPool:this.freeProjStarPool).pop()??new L(o?this.projGeoOrb:this.projGeoStar,this.getProjMat(h)),u.material=this.getProjMat(h),u.visible=!0,this.projRoot.add(u),this.activeProjMeshes.set(s,u)),u.position.set(r,l,c),u.scale.setScalar(d),u.rotation.y+=t*14,u.rotation.x+=t*8};for(const s of this.combatSystem.getProjectiles())i(`p:${s.id}`,s.kind==="energy_bolt",s.x,.95,s.z,s.color,s.isGolden?1.35:1);const n=this.enemyManager.getProjectiles();for(let s=0;s<n.length;s++){const o=n[s];i(`e:${s}`,!0,o.x,.95,o.z,o.color,1.15)}for(const[s,o]of this.activeProjMeshes.entries())e.has(s)||(o.visible=!1,o.geometry===this.projGeoOrb?this.freeProjOrbPool.push(o):this.freeProjStarPool.push(o),this.activeProjMeshes.delete(s))}getProjMat(t){let e=this.projMatCache.get(t);return e||(e=new oe({color:t}),this.projMatCache.set(t,e)),e}handlePlayerDamaged(t){if(this.flowDirector.recordPlayerHit(this.player.hp/Math.max(1,this.player.maxHp)),this.uiManager.triggerHitFeedback(t),t.secondWindTriggered){this.combatSystem.addCharge(this.player,45);for(let e=0;e<3;e++){const i=e/3*Math.PI*2+Math.random()*.4,n=this.world.clampToArena(this.player.x+Math.cos(i)*2.5,this.player.z+Math.sin(i)*2.5,1.5);this.spawnPickup("heal",18,n.x,n.z)}}t.hpLost>0?(this.playerHitFlashTimer=.24,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.hpLost,color:"#ef4444",isCrit:!0,label:"-"})):t.shieldLost>0&&this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.shieldLost,color:"#38bdf8",label:"盾 -"})}handleDamageNumber(t){const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight);this.uiManager.spawnDamageNumber(t,this.camera,e,i)}startBossTransformFreeze(t){this.bossTransformFreeze={evt:t,timer:1.25,duration:1.25},this.player.invulnTimer=Math.max(this.player.invulnTimer,1.85),this.soundEngine.playSfx("boss_transform"),this.triggerScreenShake(.6),this.fxSystem.spawnSkillFx("shadow_pillar",{x:t.x,z:t.z,radius:5.5,color:t.accentColor}),this.syncHudSnapshot()}stepBossTransformFreeze(t){const e=this.bossTransformFreeze;if(!e)return;e.timer-=t;const i=Math.max(0,Math.min(1,1-e.timer/e.duration));this.player.invulnTimer=Math.max(this.player.invulnTimer,1);const n=this.enemyManager.enemies.find(u=>u.id===e.evt.bossId);n&&(n.invulnerable=!0,e.evt.stage===3&&i>=.42&&(n.transformStage=3));const s=n?.x??e.evt.x,o=n?.z??e.evt.z,r=i<.25?i/.25:i>.78?(1-i)/.22:1,l=this.player.x+(s-this.player.x)*r,c=this.player.z+(o-this.player.z)*r,h=vl*this.currentCamZoom,d=h+(13.5-h)*r;if(this.camTargetX+=(l-this.camTargetX)*Math.min(1,t*12),this.camTargetZ+=(c-this.camTargetZ)*Math.min(1,t*12),this.camera.position.set(this.camTargetX,d*(.84-.3*r),this.camTargetZ+d*(.58+.12*r)),this.camera.lookAt(this.camTargetX,.65+1.1*r,this.camTargetZ),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.world.update(t,s,o),this.fxSystem.update(t),e.timer<=0){for(const v of this.enemyManager.enemies){if(v.isBoss||v.hp<=0)continue;const m=v.x-s,p=v.z-o,M=Math.hypot(m,p)||.01;if(M<8.5){const x=this.world.clampToArena(s+m/M*9,o+p/M*9,1);v.x=x.x,v.z=x.z}}const u=this.player.x-s,f=this.player.z-o,g=Math.hypot(u,f)||.01;if(g<5.5){const v=this.world.resolveMovement(s+u/g*5.8,o+f/g*5.8,.6),m=this.world.clampToArena(v.x,v.z,1);this.player.x=m.x,this.player.z=m.z}this.player.invulnTimer=Math.max(this.player.invulnTimer,.9),this.fxSystem.spawnSkillFx("shockwave",{x:s,z:o,radius:8,duration:.45,color:e.evt.accentColor}),this.bossTransformFreeze=null,this.enemyManager.completeBossTransform(e.evt.bossId,e.evt.stage,this.world,this.combatCallbacks)}this.syncHudSnapshot()}handleSynergyTriggered(t){this.soundEngine.playSfx("synergy"),this.triggerScreenShake(t==="quake_pull"?.25:.16)}handlePerfectDodge(){this.soundEngine.playSfx("perfect_dodge"),this.uiManager.triggerPerfectDodgeFeedback(),this.combatSystem.addCharge(this.player,25),this.perfectDodgeBoostTimer=2.5,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:25,color:"#38bdf8",isCrit:!0,label:"✨ 极限闪避 +"}),this.showBanner("✨ 极限闪避成功！免伤并奖励 +25% 旋风充能与 2.5s 疾行！","#38bdf8")}handleKillEnemy(t){this.kills+=1,this.flowDirector.recordKill();const e=this.player.frenzyTimer>0?2:1;this.combo+=e,this.comboTimer=ec,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.recentKillsInZone+=1,this.recentKillsDecayTimer=2.5;const i=t.kind==="blood_totem"||t.kind==="fang_altar"||t.kind==="shadow_pillar",n=t.isBoss?36:i?15:t.isElite?12:4;if(this.combatSystem.addCharge(this.player,n),i&&(this.soundEngine.playSfx("totem_break"),this.spawnPickup("heal",18,t.x,t.z)),this.fxSystem.spawnBrickBurst(t.x,t.z,og[t.kind]??"#e2e8f0",t.kind==="treasure_goblin"?22:t.isBoss?26:t.isElite?15:8),t.kind==="treasure_goblin"){this.goblinsKilled+=1,this.pendingLevelUps+=1;for(let l=0;l<8;l++){const c=l/8*Math.PI*2;this.spawnPickup("stud",l%2===0?25:15,t.x+Math.cos(c)*1.6,t.z+Math.sin(c)*1.6,l%3===0?"purple":"gold")}const r=Math.random()<.5?"magnet":"frenzy";this.spawnPickup(r,1,t.x,t.z),this.showBanner("🎉 击破黄金盗宝骷髅！爆出宝箱金币雨与免费升级！","#fde047")}const s=t.isBoss?75:t.isElite?22:7;if(this.spawnPickup("xp",s,t.x,t.z),t.isElite&&!t.isBoss&&Math.random()<.28){const r=Math.random(),l=r<.42?"heal":r<.72?"magnet":"frenzy";this.spawnPickup(l,18,t.x+.6,t.z-.6)}const o=t.isBoss?1:t.isElite?.95:.34;if(Math.random()<o){const r=Ni(this.difficulty,this.saveData.customDifficulty).studsMult,l=t.isBoss?"purple":t.isElite?"blue":Math.random()<.35?"gold":"silver",c=l==="purple"?80:l==="blue"?25:l==="gold"?10:4;this.spawnPickup("stud",Math.round(c*r),t.x+(Math.random()-.5)*.7,t.z+(Math.random()-.5)*.7,l)}if(this.forgeGuardIds.has(t.id)&&(this.forgeGuardIds.delete(t.id),this.facilityManager.onGuardKilled("fac_forge")),t.isBoss&&t.kind!=="boss_garmadon"){const r=ce[t.kind];this.showBanner(`✔ 已击败 ${r.name}！爆出大量 Studs！`,"#facc15")}}spawnPickup(t,e,i,n,s){if(!(t==="magnet"||t==="heal"||t==="frenzy")&&this.pickups.length>=ag){const r=this.pickups.findIndex(c=>c.kind===t&&!c.magnetized);if(r>=0){this.pickups[r].value+=e;return}const l=this.pickups.findIndex(c=>c.kind==="xp"||c.kind==="stud");l>=0&&this.pickups.splice(l,1)}this.pickups.push({id:this.nextPickupId++,kind:t,value:e,x:i,z:n,tier:s,magnetized:!1})}updatePickups(t){const e=this.player.magnetRadius*this.player.magnetRadius,i=this.ninjaId==="lloyd"?1.15:1;for(let n=this.pickups.length-1;n>=0;n--){const s=this.pickups[n],o=this.player.x-s.x,r=this.player.z-s.z,l=o*o+r*r;if(l<=e&&(s.magnetized=!0),s.magnetized){const c=Math.sqrt(l)||.001,h=16.5;s.x+=o/c*h*t,s.z+=r/c*h*t}if(l<=.95*.95)if(this.pickups.splice(n,1),s.kind==="xp")for(this.player.xp+=Math.max(1,Math.round(s.value*i)),this.soundEngine.playSfx("xp_pickup");this.player.xp>=this.player.xpToNext;)this.player.xp-=this.player.xpToNext,this.player.level+=1,this.player.xpToNext=Math.round(this.player.xpToNext*1.24+10),this.pendingLevelUps+=1;else if(s.kind==="stud")this.studsThisRun+=s.value,this.soundEngine.playSfx("stud_pickup");else if(s.kind==="heal"){const c=Math.max(12,Math.round(this.player.maxHp*.18));this.player.hp=Math.min(this.player.maxHp,this.player.hp+c),this.soundEngine.playSfx("heal_pickup"),this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.4,worldZ:this.player.z,amount:c,color:"#34d399",label:"治愈 +"})}else if(s.kind==="magnet"){for(let c=0;c<this.pickups.length;c++){const h=this.pickups[c];(h.kind==="xp"||h.kind==="stud")&&(h.magnetized=!0)}this.soundEngine.playSfx("magnet_pickup"),this.showBanner("🧲 旋风吸星！全图经验与 Studs 极速汇聚！","#38bdf8")}else s.kind==="frenzy"&&(this.player.frenzyTimer=8,this.player.frenzyMaxTimer=8,this.soundEngine.playSfx("frenzy_pickup"),this.triggerScreenShake(.24),this.showBanner("⚡ 黄金狂热！8 秒全忍术冷却减半 · 移速与连击飙升！","#fde047"))}this.fxSystem.syncPickups(this.pickups)}handleFacilitySpawnGuard(t){const e=Ni(this.difficulty,this.saveData.customDifficulty),i=1+this.elapsedSec/360,n=e.enemyHpMult*i,s=e.enemyDamageMult;if(t.type==="forge_purge"){const r=this.enemyManager.spawnEnemy("shadow_elite",t.x+3.5,t.z+2.5,n*1.35,s,!0);r.speed*=e.enemySpeedMult,this.forgeGuardIds.add(r.id),this.showBanner("熔炉暗影守卫现身！击败它以净化熔炉！","#ef4444");for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=this.enemyManager.spawnEnemy("skeleton",t.x+Math.cos(c)*5,t.z+Math.sin(c)*5,n,s);h.speed*=e.enemySpeedMult}return}const o=t.type==="escort_cart"?["serpentine","serpentine","bone_archer","skeleton","serpentine"]:["skeleton","skeleton","stone_charger","bone_archer","serpentine"];for(let r=0;r<o.length;r++){const l=r/o.length*Math.PI*2,c=this.enemyManager.spawnEnemy(o[r],t.x+Math.cos(l)*(t.radius+1.5),t.z+Math.sin(l)*(t.radius+1.5),n,s);c.speed*=e.enemySpeedMult}}handleFacilityCompleted(t){if(this.soundEngine.playSfx("facility_done"),this.triggerScreenShake(.28),this.fxSystem.spawnSkillFx("facility_complete",{x:t.cartX??t.x,z:t.cartZ??t.z,radius:7,color:"#facc15"}),t.type==="altar_hold"){this.player.hp=Math.min(this.player.maxHp,this.player.hp+Math.round(this.player.maxHp*.55)),this.player.maxShield=Math.max(this.player.maxShield,40),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.showBanner("元素神坛净化成功！全员恢复 + 援护增援！","#f472b6"),this.openSupportPickModal();return}if(t.type==="escort_cart"){const i=t.cartX??0,n=t.cartZ??22;for(let s=0;s<10;s++){const o=s/10*Math.PI*2;this.spawnPickup("stud",20,i+Math.cos(o)*2.2,n+Math.sin(o)*2.2,s%3===0?"blue":"gold"),this.spawnPickup("xp",15,i+Math.cos(o+.3)*1.6,n+Math.sin(o+.3)*1.6)}this.showBanner("面条补给车安全抵达！爆出海量 Studs 与经验！","#fb923c");return}if(t.type==="forge_purge"){this.player.damageMultiplier*=1.15;for(let i=0;i<8;i++){const n=i/8*Math.PI*2;this.spawnPickup("stud",25,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"blue")}this.showBanner("凯氏熔炉净化完成！全武器伤害永久 +15%！","#ef4444");return}if(t.type==="bell_guardian"){this.enemyManager.stunAllEnemies(4.5),this.combatSystem.addCharge(this.player,60),this.showBanner("翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！","#10b981"),this.openSupportPickModal();return}const e=784;for(const i of this.enemyManager.enemies){if(i.hp<=0)continue;const n=i.x-t.x,s=i.z-t.z;if(n*n+s*s<=e){const o=i.isBoss?480:9999;this.enemyManager.damageEnemy(i,o,"fire",this.player,this.combatCallbacks,!0,!0)}}for(let i=0;i<10;i++){const n=i/10*Math.PI*2;this.spawnPickup("stud",22,t.x+Math.cos(n)*2.5,t.z+Math.sin(n)*2.5,"gold")}this.showBanner("旧港灯塔已点亮！命运赏金号完成火力洗地清场！","#38bdf8")}dispatchSpawnFx(t,e){const i={...e};let n=t;if(i.targetX!==void 0&&i.tx===void 0&&(i.tx=i.targetX),i.targetZ!==void 0&&i.tz===void 0&&(i.tz=i.targetZ),i.dirX!==void 0&&i.dirZ!==void 0&&i.angle===void 0&&(i.angle=Math.atan2(Number(i.dirX),Number(i.dirZ))),t==="thunder_bolt")n="lightning";else if(t==="earth_quake")n="quake";else if(t==="revive_wave")n="shockwave";else if(t==="enemy_projectile")return;this.fxSystem.spawnSkillFx(n,i)}triggerScreenShake(t){this.saveData.settings.screenShake&&(this.shakeIntensity=Math.max(this.shakeIntensity,t*1.8),this.shakeTimer=Math.max(this.shakeTimer,.28))}showBanner(t,e="#facc15"){this.bannerText=t,this.bannerColor=e,this.bannerTimer=3.6}syncHudSnapshot(){const t=this.world.getZoneAt(this.player.x,this.player.z)??bi[0],e=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z),i=[];for(let r=0;r<this.enemyManager.enemies.length;r++){const l=this.enemyManager.enemies[r];l.hp<=0||i.push({x:l.x,z:l.z,isElite:l.isElite,isBoss:l.isBoss,isTreasure:l.kind==="treasure_goblin"})}const n=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3,s=this.bossTransformFreeze?{bossName:this.bossTransformFreeze.evt.bossName,formTitle:this.bossTransformFreeze.evt.formTitle,subtitle:this.bossTransformFreeze.evt.subtitle,accentColor:this.bossTransformFreeze.evt.accentColor,progress01:1-Math.max(0,this.bossTransformFreeze.timer/this.bossTransformFreeze.duration)}:null,o={phase:this.phase,mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,player:{...this.player,mods:{...this.player.mods}},zone:t,elapsedSec:this.elapsedSec,kills:this.kills,combo:this.combo,comboTimer:this.comboTimer,studsThisRun:this.studsThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState(),boss:this.enemyManager.getActiveBossHud(),dodgePrompt:this.enemyManager.getActiveDodgePrompt(),bossTransform:s,nearbyFacility:e,facilities:this.facilityManager.getStates(),minimapEnemies:i,cameraZoom:this.saveData.settings.cameraDistance,isLowHp:n,pacing:this.currentPacing,frenzyTimer:this.player.frenzyTimer,frenzyMaxTimer:this.player.frenzyMaxTimer,flowDirectorActive:this.saveData.settings.flowDirectorEnabled,bannerText:this.bannerTimer>0?this.bannerText:void 0,bannerColor:this.bannerTimer>0?this.bannerColor:void 0,upgradeCards:this.phase==="levelup"?this.currentUpgradeCards:void 0,supportCards:this.phase==="support_pick"?this.currentSupportCards:void 0,summary:this.phase==="victory"||this.phase==="gameover"?this.currentSummary:void 0};this.uiManager.updateHud(o)}clearRunEntities(){this.playerRig&&(this.scene.remove(this.playerRig.group),this.playerRig=null);for(const t of this.enemyRigs.values())this.scene.remove(t.group);this.enemyRigs.clear(),this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);for(const t of this.activeProjMeshes.values())t.visible=!1,t.geometry===this.projGeoOrb?this.freeProjOrbPool.push(t):this.freeProjStarPool.push(t);this.activeProjMeshes.clear(),this.pickups=[],this.forgeGuardIds.clear(),this.fxSystem.syncPickups([]),this.uiManager.clearDamageNumbers()}dispose(){if(!this.disposed){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),window.removeEventListener("keydown",this.handleGlobalKeyDown,!0),this.cinematicDirector.dispose(),this.devStudio.dispose(),this.clearRunEntities(),this.projGeoStar.dispose(),this.projGeoOrb.dispose();for(const t of this.projMatCache.values())t.dispose();this.projMatCache.clear(),this.scene.remove(this.projRoot),this.fxSystem.dispose(),this.facilityManager.dispose(),this.world.dispose(),this.soundEngine.dispose(),this.inputManager.dispose(),this.uiManager.dispose(),Pm(),Cm(),this.renderer.dispose(),this.renderer.domElement.remove()}}}const rc=document.getElementById("app");if(!rc)throw new Error("未找到 #app 挂载容器");const lg=new rg(rc);window.addEventListener("beforeunload",()=>{lg.dispose()});
