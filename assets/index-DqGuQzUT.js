var jl=Object.defineProperty;var ql=(a,t,e)=>t in a?jl(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var w=(a,t,e)=>ql(a,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yo="170",Yl=0,Vo=1,Zl=2,nl=1,il=2,un=3,Un=0,Le=1,oe=2,Dn=0,gi=1,Wo=2,Xo=3,$o=4,Kl=5,Xn=100,Jl=101,Ql=102,tc=103,ec=104,nc=200,ic=201,sc=202,ac=203,Da=204,La=205,oc=206,rc=207,lc=208,cc=209,hc=210,dc=211,uc=212,fc=213,pc=214,Ia=0,Ua=1,Na=2,Mi=3,ka=4,Fa=5,za=6,Oa=7,sl=0,mc=1,gc=2,Ln=0,vc=1,_c=2,xc=3,al=4,Mc=5,yc=6,Sc=7,ol=300,yi=301,Si=302,Ba=303,Ga=304,Ws=306,Xi=1e3,mn=1001,Ha=1002,He=1003,bc=1004,es=1005,Ye=1006,Zs=1007,Pn=1008,Mn=1009,rl=1010,ll=1011,$i=1012,So=1013,Kn=1014,gn=1015,qi=1016,bo=1017,Eo=1018,bi=1020,cl=35902,hl=1021,dl=1022,Ze=1023,ul=1024,fl=1025,vi=1026,Ei=1027,pl=1028,wo=1029,ml=1030,To=1031,Ao=1033,Ps=33776,Ds=33777,Ls=33778,Is=33779,Va=35840,Wa=35841,Xa=35842,$a=35843,ja=36196,qa=37492,Ya=37496,Za=37808,Ka=37809,Ja=37810,Qa=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ao=37817,oo=37818,ro=37819,lo=37820,co=37821,Us=36492,ho=36494,uo=36495,gl=36283,fo=36284,po=36285,mo=36286,Ec=3200,wc=3201,vl=0,Tc=1,fn="",Fe="srgb",Ri="srgb-linear",Xs="linear",ne="srgb",ei=7680,jo=519,Ac=512,Cc=513,Rc=514,_l=515,Pc=516,Dc=517,Lc=518,Ic=519,qo=35044,Yo="300 es",vn=2e3,ks=2001;class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ks=Math.PI/180,go=180/Math.PI;function Yi(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[a&255]+Ee[a>>8&255]+Ee[a>>16&255]+Ee[a>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function De(a,t,e){return Math.max(t,Math.min(e,a))}function Uc(a,t){return(a%t+t)%t}function Js(a,t,e){return(1-e)*a+e*t}function ki(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Pe(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class $t{constructor(t=0,e=0){$t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,s,r,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],_=i[4],M=i[7],P=i[2],T=i[5],C=i[8];return s[0]=r*v+o*y+l*P,s[3]=r*m+o*_+l*T,s[6]=r*p+o*M+l*C,s[1]=c*v+h*y+d*P,s[4]=c*m+h*_+d*T,s[7]=c*p+h*M+d*C,s[2]=u*v+f*y+g*P,s[5]=u*m+f*_+g*T,s[8]=u*p+f*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*s,f=c*s-r*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qs.makeScale(t,e)),this}rotate(t){return this.premultiply(Qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qs=new Ft;function xl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Fs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Nc(){const a=Fs("canvas");return a.style.display="block",a}const Zo={};function Hi(a){a in Zo||(Zo[a]=!0,console.warn(a))}function kc(a,t,e){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Fc(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zc(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(a.r=xn(a.r),a.g=xn(a.g),a.b=xn(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(a.r=_i(a.r),a.g=_i(a.g),a.b=_i(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===fn?Xs:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function xn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function _i(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],Jo=[.2126,.7152,.0722],Qo=[.3127,.329],tr=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Ri]:{primaries:Ko,whitePoint:Qo,transfer:Xs,toXYZ:tr,fromXYZ:er,luminanceCoefficients:Jo,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:Ko,whitePoint:Qo,transfer:ne,toXYZ:tr,fromXYZ:er,luminanceCoefficients:Jo,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});let ni;class Oc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=Fs("canvas")),ni.width=t.width,ni.height=t.height;const n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xn(e[n]/255)*255):e[n]=xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bc=0;class Ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(ta(i[r].image)):s.push(ta(i[r]))}else s=ta(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ta(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Oc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gc=0;class Ae extends Pi{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=mn,i=mn,s=Ye,r=Pn,o=Ze,l=Mn,c=Ae.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Yi(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=ol;Ae.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(f+1)/2,P=(p+1)/2,T=(h+u)/4,C=(d+v)/4,D=(g+m)/4;return _>M&&_>P?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=C/n):M>P?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=D/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=C/s,i=D/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hc extends Pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ml(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yl extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vc extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),T=Math.atan2(P,p*y);m=Math.sin(m*T)/P,o=Math.sin(o*T)/P}const M=o*y;if(l=l*m+u*M,c=c*m+f*M,h=h*m+g*M,d=d*m+v*M,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),d=2*(s*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new F,nr=new Zi;class Ki{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Xe):Xe.fromBufferAttribute(s,r),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fi),is.subVectors(this.max,Fi),ii.subVectors(t.a,Fi),si.subVectors(t.b,Fi),ai.subVectors(t.c,Fi),bn.subVectors(si,ii),En.subVectors(ai,si),Fn.subVectors(ii,ai);let e=[0,-bn.z,bn.y,0,-En.z,En.y,0,-Fn.z,Fn.y,bn.z,0,-bn.x,En.z,0,-En.x,Fn.z,0,-Fn.x,-bn.y,bn.x,0,-En.y,En.x,0,-Fn.y,Fn.x,0];return!na(e,ii,si,ai,is)||(e=[1,0,0,0,1,0,0,0,1],!na(e,ii,si,ai,is))?!1:(ss.crossVectors(bn,En),e=[ss.x,ss.y,ss.z],na(e,ii,si,ai,is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const rn=[new F,new F,new F,new F,new F,new F,new F,new F],Xe=new F,ns=new Ki,ii=new F,si=new F,ai=new F,bn=new F,En=new F,Fn=new F,Fi=new F,is=new F,ss=new F,zn=new F;function na(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){zn.fromArray(a,s);const o=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Wc=new Ki,zi=new F,ia=new F;class $s{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wc.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);const e=zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add(ia)),this.expandByPoint(zi.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new F,sa=new F,as=new F,wn=new F,aa=new F,os=new F,oa=new F;class Sl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sa.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(sa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(as),o=wn.dot(this.direction),l=-wn.dot(as),c=wn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-o,u=r*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(sa).addScaledVector(as,u),f}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,s){aa.subVectors(e,t),os.subVectors(n,t),oa.crossVectors(aa,os);let r=this.direction.dot(oa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;wn.subVectors(this.origin,t);const l=o*this.direction.dot(os.crossVectors(wn,os));if(l<0)return null;const c=o*this.direction.dot(aa.cross(wn));if(c<0||l+c>r)return null;const h=-o*wn.dot(oa);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,s,r,o,l,c,h,d,u,f,g,v,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,d,u,f,g,v,m)}set(t,e,n,i,s,r,o,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/oi.setFromMatrixColumn(t,0).length(),s=1/oi.setFromMatrixColumn(t,1).length(),r=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,f=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xc,t,$c)}lookAt(t,e,n){const i=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),Tn.crossVectors(n,Ue),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),Tn.crossVectors(n,Ue)),Tn.normalize(),rs.crossVectors(Ue,Tn),i[0]=Tn.x,i[4]=rs.x,i[8]=Ue.x,i[1]=Tn.y,i[5]=rs.y,i[9]=Ue.y,i[2]=Tn.z,i[6]=rs.z,i[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],M=n[11],P=n[15],T=i[0],C=i[4],D=i[8],E=i[12],x=i[1],R=i[5],k=i[9],O=i[13],$=i[2],j=i[6],W=i[10],Z=i[14],G=i[3],tt=i[7],at=i[11],vt=i[15];return s[0]=r*T+o*x+l*$+c*G,s[4]=r*C+o*R+l*j+c*tt,s[8]=r*D+o*k+l*W+c*at,s[12]=r*E+o*O+l*Z+c*vt,s[1]=h*T+d*x+u*$+f*G,s[5]=h*C+d*R+u*j+f*tt,s[9]=h*D+d*k+u*W+f*at,s[13]=h*E+d*O+u*Z+f*vt,s[2]=g*T+v*x+m*$+p*G,s[6]=g*C+v*R+m*j+p*tt,s[10]=g*D+v*k+m*W+p*at,s[14]=g*E+v*O+m*Z+p*vt,s[3]=y*T+_*x+M*$+P*G,s[7]=y*C+_*R+M*j+P*tt,s[11]=y*D+_*k+M*W+P*at,s[15]=y*E+_*O+M*Z+P*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+v*(+e*l*f-e*c*u+s*r*u-i*r*f+i*c*h-s*l*h)+m*(+e*c*d-e*o*f-s*r*d+n*r*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*d+e*o*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=d*m*c-v*u*c+v*l*f-o*m*f-d*l*p+o*u*p,_=g*u*c-h*m*c-g*l*f+r*m*f+h*l*p-r*u*p,M=h*v*c-g*d*c+g*o*f-r*v*f-h*o*p+r*d*p,P=g*d*l-h*v*l-g*o*u+r*v*u+h*o*m-r*d*m,T=e*y+n*_+i*M+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(v*u*s-d*m*s-v*i*f+n*m*f+d*i*p-n*u*p)*C,t[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*p+n*l*p)*C,t[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*C,t[4]=_*C,t[5]=(h*m*s-g*u*s+g*i*f-e*m*f-h*i*p+e*u*p)*C,t[6]=(g*l*s-r*m*s-g*i*c+e*m*c+r*i*p-e*l*p)*C,t[7]=(r*u*s-h*l*s+h*i*c-e*u*c-r*i*f+e*l*f)*C,t[8]=M*C,t[9]=(g*d*s-h*v*s-g*n*f+e*v*f+h*n*p-e*d*p)*C,t[10]=(r*v*s-g*o*s+g*n*c-e*v*c-r*n*p+e*o*p)*C,t[11]=(h*o*s-r*d*s-h*n*c+e*d*c+r*n*f-e*o*f)*C,t[12]=P*C,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*C,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*m-e*o*m)*C,t[15]=(r*d*i-h*o*i+h*n*l-e*d*l-r*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,d=o+o,u=s*c,f=s*h,g=s*d,v=r*h,m=r*d,p=o*d,y=l*c,_=l*h,M=l*d,P=n.x,T=n.y,C=n.z;return i[0]=(1-(v+p))*P,i[1]=(f+M)*P,i[2]=(g-_)*P,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(u+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+_)*C,i[9]=(m-y)*C,i[10]=(1-(u+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=oi.set(i[0],i[1],i[2]).length();const r=oi.set(i[4],i[5],i[6]).length(),o=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],$e.copy(this);const c=1/s,h=1/r,d=1/o;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=d,$e.elements[9]*=d,$e.elements[10]*=d,e.setFromRotationMatrix($e),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=vn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(o===vn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===ks)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=vn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-s),u=(e+t)*c,f=(n+i)*h;let g,v;if(o===vn)g=(r+s)*d,v=-2*d;else if(o===ks)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const oi=new F,$e=new ue,Xc=new F(0,0,0),$c=new F(1,1,1),Tn=new F,rs=new F,Ue=new F,ir=new ue,sr=new Zi;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-De(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ir.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ir,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sr.setFromEuler(this),this.setFromQuaternion(sr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jc=0;const ar=new F,ri=new Zi,cn=new ue,ls=new F,Oi=new F,qc=new F,Yc=new Zi,or=new F(1,0,0),rr=new F(0,1,0),lr=new F(0,0,1),cr={type:"added"},Zc={type:"removed"},li={type:"childadded",child:null},ra={type:"childremoved",child:null};class ye extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new F,e=new sn,n=new Zi,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ft}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.multiply(ri),this}rotateOnWorldAxis(t,e){return ri.setFromAxisAngle(t,e),this.quaternion.premultiply(ri),this}rotateX(t){return this.rotateOnAxis(or,t)}rotateY(t){return this.rotateOnAxis(rr,t)}rotateZ(t){return this.rotateOnAxis(lr,t)}translateOnAxis(t,e){return ar.copy(t).applyQuaternion(this.quaternion),this.position.add(ar.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(or,t)}translateY(t){return this.translateOnAxis(rr,t)}translateZ(t){return this.translateOnAxis(lr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ls.copy(t):ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Oi,ls,this.up):cn.lookAt(ls,Oi,this.up),this.quaternion.setFromRotationMatrix(cn),i&&(cn.extractRotation(i.matrixWorld),ri.setFromRotationMatrix(cn),this.quaternion.premultiply(ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cr),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zc),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cr),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,qc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,Yc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new F(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new F,hn=new F,la=new F,dn=new F,ci=new F,hi=new F,hr=new F,ca=new F,ha=new F,da=new F,ua=new pe,fa=new pe,pa=new pe;class qe{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){je.subVectors(i,e),hn.subVectors(n,e),la.subVectors(t,e);const r=je.dot(je),o=je.dot(hn),l=je.dot(la),c=hn.dot(hn),h=hn.dot(la),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(r*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dn.x),l.addScaledVector(r,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return ua.setScalar(0),fa.setScalar(0),pa.setScalar(0),ua.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ua,s.x),r.addScaledVector(fa,s.y),r.addScaledVector(pa,s.z),r}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),hn.subVectors(t,e),je.cross(hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),je.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,o;ci.subVectors(i,n),hi.subVectors(s,n),ca.subVectors(t,n);const l=ci.dot(ca),c=hi.dot(ca);if(l<=0&&c<=0)return e.copy(n);ha.subVectors(t,i);const h=ci.dot(ha),d=hi.dot(ha);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ci,r);da.subVectors(t,s);const f=ci.dot(da),g=hi.dot(da);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(hi,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return hr.subVectors(s,i),o=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(hr,o);const p=1/(m+v+u);return r=v*p,o=u*p,e.copy(n).addScaledVector(ci,r).addScaledVector(hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},cs={h:0,s:0,l:0};function ma(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Uc(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ma(r,s,t+1/3),this.g=ma(r,s,t),this.b=ma(r,s,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=El[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Yt.fromWorkingColorSpace(we.copy(this),t),Math.round(De(we.r*255,0,255))*65536+Math.round(De(we.g*255,0,255))*256+Math.round(De(we.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,s=we.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Fe){Yt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(cs);const n=Js(An.h,cs.h,e),i=Js(An.s,cs.s,e),s=Js(An.l,cs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Wt;Wt.NAMES=El;let Kc=0;class Di extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Yi(),this.name="",this.blending=gi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class de extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new F,hs=new $t;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix3(t),this.setXY(e,hs.x,hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qo&&(t.usage=this.usage),t}}class wl extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tl extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Jc=0;const Oe=new ue,ga=new ye,di=new F,Ne=new Ki,Bi=new Ki,xe=new F;class Ce extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xl(t)?Tl:wl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oe.makeRotationFromQuaternion(t),this.applyMatrix4(Oe),this}rotateX(t){return Oe.makeRotationX(t),this.applyMatrix4(Oe),this}rotateY(t){return Oe.makeRotationY(t),this.applyMatrix4(Oe),this}rotateZ(t){return Oe.makeRotationZ(t),this.applyMatrix4(Oe),this}translate(t,e,n){return Oe.makeTranslation(t,e,n),this.applyMatrix4(Oe),this}scale(t,e,n){return Oe.makeScale(t,e,n),this.applyMatrix4(Oe),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Bi.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Ne.min,Bi.min),Ne.expandByPoint(xe),xe.addVectors(Ne.max,Bi.max),Ne.expandByPoint(xe)):(Ne.expandByPoint(Bi.min),Ne.expandByPoint(Bi.max))}Ne.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)xe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xe));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xe.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(t,c),xe.add(di)),i=Math.max(i,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const c=new F,h=new F,d=new F,u=new $t,f=new $t,g=new $t,v=new F,m=new F;function p(D,E,x){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,x),u.fromBufferAttribute(s,D),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,x),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(v),o[E].add(v),o[x].add(v),l[D].add(m),l[E].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,E=y.length;D<E;++D){const x=y[D],R=x.start,k=x.count;for(let O=R,$=R+k;O<$;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new F,M=new F,P=new F,T=new F;function C(D){P.fromBufferAttribute(i,D),T.copy(P);const E=o[D];_.copy(E),_.sub(P.multiplyScalar(P.dot(E))).normalize(),M.crossVectors(T,E);const R=M.dot(l[D])<0?-1:1;r.setXYZW(D,_.x,_.y,_.z,R)}for(let D=0,E=y.length;D<E;++D){const x=y[D],R=x.start,k=x.count;for(let O=R,$=R+k;O<$;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new F,s=new F,r=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new en(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dr=new ue,On=new Sl,ds=new $s,ur=new F,us=new F,fs=new F,ps=new F,va=new F,ms=new F,fr=new F,gs=new F;class z extends ye{constructor(t=new Ce,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){ms.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(va.fromBufferAttribute(d,t),r?ms.addScaledVector(va,h):ms.addScaledVector(va.sub(e),h))}e.add(ms)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(s),On.copy(t.ray).recast(t.near),!(ds.containsPoint(On.origin)===!1&&(On.intersectSphere(ds,ur)===null||On.origin.distanceToSquared(ur)>(t.far-t.near)**2))&&(dr.copy(s).invert(),On.copy(t.ray).applyMatrix4(dr),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,P=_;M<P;M+=3){const T=o.getX(M),C=o.getX(M+1),D=o.getX(M+2);i=vs(this,p,t,n,c,h,d,T,C,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);i=vs(this,r,t,n,c,h,d,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,P=_;M<P;M+=3){const T=M,C=M+1,D=M+2;i=vs(this,p,t,n,c,h,d,T,C,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,M=m+2;i=vs(this,r,t,n,c,h,d,y,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Qc(a,t,e,n,i,s,r,o){let l;if(t.side===Le?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===Un,o),l===null)return null;gs.copy(o),gs.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(gs);return c<e.near||c>e.far?null:{distance:c,point:gs.clone(),object:a}}function vs(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,us),a.getVertexPosition(l,fs),a.getVertexPosition(c,ps);const h=Qc(a,t,e,n,us,fs,ps,fr);if(h){const d=new F;qe.getBarycoord(fr,us,fs,ps,d),i&&(h.uv=qe.getInterpolatedAttribute(i,o,l,c,d,new $t)),s&&(h.uv1=qe.getInterpolatedAttribute(s,o,l,c,d,new $t)),r&&(h.normal=qe.getInterpolatedAttribute(r,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};qe.getNormal(us,fs,ps,u.normal),h.face=u,h.barycoord=d}return h}class Dt extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function g(v,m,p,y,_,M,P,T,C,D,E){const x=M/C,R=P/D,k=M/2,O=P/2,$=T/2,j=C+1,W=D+1;let Z=0,G=0;const tt=new F;for(let at=0;at<W;at++){const vt=at*R-O;for(let zt=0;zt<j;zt++){const Qt=zt*x-k;tt[v]=Qt*y,tt[m]=vt*_,tt[p]=$,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(zt/C),d.push(1-at/D),Z+=1}}for(let at=0;at<D;at++)for(let vt=0;vt<C;vt++){const zt=u+vt+j*at,Qt=u+vt+j*(at+1),q=u+(vt+1)+j*(at+1),et=u+(vt+1)+j*at;l.push(zt,Qt,et),l.push(Qt,q,et),G+=6}o.addGroup(f,G,E),f+=G,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wi(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(a){const t={};for(let e=0;e<a.length;e++){const n=wi(a[e]);for(const i in n)t[i]=n[i]}return t}function th(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Al(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const eh={clone:wi,merge:Te};var nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=th(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cl extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new F,pr=new $t,mr=new $t;class Be extends Cl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,pr,mr),e.subVectors(mr,pr)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ui=-90,fi=1;class sh extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Be(ui,fi,t,e);i.layers=this.layers,this.add(i);const s=new Be(ui,fi,t,e);s.layers=this.layers,this.add(s);const r=new Be(ui,fi,t,e);r.layers=this.layers,this.add(r);const o=new Be(ui,fi,t,e);o.layers=this.layers,this.add(o);const l=new Be(ui,fi,t,e);l.layers=this.layers,this.add(l);const c=new Be(ui,fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rl extends Ae{constructor(t,e,n,i,s,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:yi,super(t,e,n,i,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ah extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dt(5,5,5),s=new Nn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Dn});s.uniforms.tEquirect.value=e;const r=new z(i,s),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Ye),new sh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}const _a=new F,oh=new F,rh=new Ft;class Vn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_a.subVectors(n,e).cross(oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_a),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rh.getNormalMatrix(t),i=this.coplanarPoint(_a).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new $s,_s=new F;class Co{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn){const n=this.planes,i=t.elements,s=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],_=i[14],M=i[15];if(n[0].setComponents(l-s,u-c,m-f,M-p).normalize(),n[1].setComponents(l+s,u+c,m+f,M+p).normalize(),n[2].setComponents(l+r,u+h,m+g,M+y).normalize(),n[3].setComponents(l-r,u-h,m-g,M-y).normalize(),n[4].setComponents(l-o,u-d,m-v,M-_).normalize(),e===vn)n[5].setComponents(l+o,u+d,m+v,M+_).normalize();else if(e===ks)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_s.x=i.normal.x>0?t.max.x:t.min.x,_s.y=i.normal.y>0?t.max.y:t.min.y,_s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pl(){let a=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function lh(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}class Ge extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*u-r;for(let _=0;_<c;_++){const M=_*d-s;g.push(M,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const _=y+c*p,M=y+c*(p+1),P=y+1+c*(p+1),T=y+1+c*p;f.push(_,M,T),f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}var ch=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ph=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mh=`#ifdef USE_AOMAP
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
#endif`,gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vh=`#ifdef USE_BATCHING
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
#endif`,_h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sh=`#ifdef USE_IRIDESCENCE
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
#endif`,bh=`#ifdef USE_BUMPMAP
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lh=`#define PI 3.141592653589793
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
} // validated`,Ih=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uh=`vec3 transformedNormal = objectNormal;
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
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,Kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,td=`uniform bool receiveShadow;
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
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,od=`PhysicalMaterial material;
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
#endif`,rd=`struct PhysicalMaterial {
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
}`,ld=`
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
#endif`,cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_d=`#if defined( USE_POINTS_UV )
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
#endif`,xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`#ifdef USE_MORPHTARGETS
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
#endif`,wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ad=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dd=`#ifdef USE_NORMALMAP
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
#endif`,Ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ud=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jd=`float getShadowMask() {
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
}`,qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,Jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nu=`#ifdef USE_TRANSMISSION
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
#endif`,iu=`#ifdef USE_TRANSMISSION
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
#endif`,su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ru=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cu=`uniform sampler2D t2D;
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
}`,hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,du=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`#include <common>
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
}`,mu=`#if DEPTH_PACKING == 3200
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
}`,gu=`#define DISTANCE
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
}`,vu=`#define DISTANCE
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
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mu=`uniform float scale;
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
}`,yu=`uniform vec3 diffuse;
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
}`,Su=`#include <common>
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
}`,bu=`uniform vec3 diffuse;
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
}`,Eu=`#define LAMBERT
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
}`,wu=`#define LAMBERT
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
}`,Tu=`#define MATCAP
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
}`,Au=`#define MATCAP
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
}`,Cu=`#define NORMAL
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
}`,Ru=`#define NORMAL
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
}`,Pu=`#define PHONG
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
}`,Du=`#define PHONG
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
}`,Lu=`#define STANDARD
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
}`,Iu=`#define STANDARD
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
}`,Uu=`#define TOON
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
}`,Nu=`#define TOON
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
}`,ku=`uniform float size;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,zu=`#include <common>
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
}`,Ou=`uniform vec3 color;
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
}`,Bu=`uniform float rotation;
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
}`,Gu=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:ch,alphahash_pars_fragment:hh,alphamap_fragment:dh,alphamap_pars_fragment:uh,alphatest_fragment:fh,alphatest_pars_fragment:ph,aomap_fragment:mh,aomap_pars_fragment:gh,batching_pars_vertex:vh,batching_vertex:_h,begin_vertex:xh,beginnormal_vertex:Mh,bsdfs:yh,iridescence_fragment:Sh,bumpmap_pars_fragment:bh,clipping_planes_fragment:Eh,clipping_planes_pars_fragment:wh,clipping_planes_pars_vertex:Th,clipping_planes_vertex:Ah,color_fragment:Ch,color_pars_fragment:Rh,color_pars_vertex:Ph,color_vertex:Dh,common:Lh,cube_uv_reflection_fragment:Ih,defaultnormal_vertex:Uh,displacementmap_pars_vertex:Nh,displacementmap_vertex:kh,emissivemap_fragment:Fh,emissivemap_pars_fragment:zh,colorspace_fragment:Oh,colorspace_pars_fragment:Bh,envmap_fragment:Gh,envmap_common_pars_fragment:Hh,envmap_pars_fragment:Vh,envmap_pars_vertex:Wh,envmap_physical_pars_fragment:ed,envmap_vertex:Xh,fog_vertex:$h,fog_pars_vertex:jh,fog_fragment:qh,fog_pars_fragment:Yh,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:Kh,lights_lambert_fragment:Jh,lights_lambert_pars_fragment:Qh,lights_pars_begin:td,lights_toon_fragment:nd,lights_toon_pars_fragment:id,lights_phong_fragment:sd,lights_phong_pars_fragment:ad,lights_physical_fragment:od,lights_physical_pars_fragment:rd,lights_fragment_begin:ld,lights_fragment_maps:cd,lights_fragment_end:hd,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:ud,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:pd,map_fragment:md,map_pars_fragment:gd,map_particle_fragment:vd,map_particle_pars_fragment:_d,metalnessmap_fragment:xd,metalnessmap_pars_fragment:Md,morphinstance_vertex:yd,morphcolor_vertex:Sd,morphnormal_vertex:bd,morphtarget_pars_vertex:Ed,morphtarget_vertex:wd,normal_fragment_begin:Td,normal_fragment_maps:Ad,normal_pars_fragment:Cd,normal_pars_vertex:Rd,normal_vertex:Pd,normalmap_pars_fragment:Dd,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Id,clearcoat_pars_fragment:Ud,iridescence_pars_fragment:Nd,opaque_fragment:kd,packing:Fd,premultiplied_alpha_fragment:zd,project_vertex:Od,dithering_fragment:Bd,dithering_pars_fragment:Gd,roughnessmap_fragment:Hd,roughnessmap_pars_fragment:Vd,shadowmap_pars_fragment:Wd,shadowmap_pars_vertex:Xd,shadowmap_vertex:$d,shadowmask_pars_fragment:jd,skinbase_vertex:qd,skinning_pars_vertex:Yd,skinning_vertex:Zd,skinnormal_vertex:Kd,specularmap_fragment:Jd,specularmap_pars_fragment:Qd,tonemapping_fragment:tu,tonemapping_pars_fragment:eu,transmission_fragment:nu,transmission_pars_fragment:iu,uv_pars_fragment:su,uv_pars_vertex:au,uv_vertex:ou,worldpos_vertex:ru,background_vert:lu,background_frag:cu,backgroundCube_vert:hu,backgroundCube_frag:du,cube_vert:uu,cube_frag:fu,depth_vert:pu,depth_frag:mu,distanceRGBA_vert:gu,distanceRGBA_frag:vu,equirect_vert:_u,equirect_frag:xu,linedashed_vert:Mu,linedashed_frag:yu,meshbasic_vert:Su,meshbasic_frag:bu,meshlambert_vert:Eu,meshlambert_frag:wu,meshmatcap_vert:Tu,meshmatcap_frag:Au,meshnormal_vert:Cu,meshnormal_frag:Ru,meshphong_vert:Pu,meshphong_frag:Du,meshphysical_vert:Lu,meshphysical_frag:Iu,meshtoon_vert:Uu,meshtoon_frag:Nu,points_vert:ku,points_frag:Fu,shadow_vert:zu,shadow_frag:Ou,sprite_vert:Bu,sprite_frag:Gu},st={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Qe={basic:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Te([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Te([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Te([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Te([st.points,st.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Te([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Te([st.common,st.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Te([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Te([st.sprite,st.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Te([st.common,st.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Te([st.lights,st.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Qe.physical={uniforms:Te([Qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const xs={r:0,b:0,g:0},Gn=new sn,Hu=new ue;function Vu(a,t,e,n,i,s,r){const o=new Wt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const M=g(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),_=!0);const P=a.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(y,_){const M=g(_);M&&(M.isCubeTexture||M.mapping===Ws)?(h===void 0&&(h=new z(new Dt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:wi(Qe.backgroundCube.uniforms),vertexShader:Qe.backgroundCube.vertexShader,fragmentShader:Qe.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gn.copy(_.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hu.makeRotationFromEuler(Gn)),h.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ne,(d!==M||u!==M.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=a.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new z(new Ge(2,2),new Nn({name:"BackgroundMaterial",uniforms:wi(Qe.background.uniforms),vertexShader:Qe.background.vertexShader,fragmentShader:Qe.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ne,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(xs,Al(a)),n.buffers.color.setClear(xs.r,xs.g,xs.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m}}function Wu(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,r=!1;function o(x,R,k,O,$){let j=!1;const W=d(O,k,R);s!==W&&(s=W,c(s.object)),j=f(x,O,k,$),j&&g(x,O,k,$),$!==null&&t.update($,a.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,M(x,R,k,O),$!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return a.createVertexArray()}function c(x){return a.bindVertexArray(x)}function h(x){return a.deleteVertexArray(x)}function d(x,R,k){const O=k.wireframe===!0;let $=n[x.id];$===void 0&&($={},n[x.id]=$);let j=$[R.id];j===void 0&&(j={},$[R.id]=j);let W=j[O];return W===void 0&&(W=u(l()),j[O]=W),W}function u(x){const R=[],k=[],O=[];for(let $=0;$<e;$++)R[$]=0,k[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:O,object:x,attributes:{},index:null}}function f(x,R,k,O){const $=s.attributes,j=R.attributes;let W=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){const at=$[G];let vt=j[G];if(vt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(x,R,k,O){const $={},j=R.attributes;let W=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){let at=j[G];at===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(at=x.instanceColor));const vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),$[G]=vt,W++}s.attributes=$,s.attributesNum=W,s.index=O}function v(){const x=s.newAttributes;for(let R=0,k=x.length;R<k;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const k=s.newAttributes,O=s.enabledAttributes,$=s.attributeDivisors;k[x]=1,O[x]===0&&(a.enableVertexAttribArray(x),O[x]=1),$[x]!==R&&(a.vertexAttribDivisor(x,R),$[x]=R)}function y(){const x=s.newAttributes,R=s.enabledAttributes;for(let k=0,O=R.length;k<O;k++)R[k]!==x[k]&&(a.disableVertexAttribArray(k),R[k]=0)}function _(x,R,k,O,$,j,W){W===!0?a.vertexAttribIPointer(x,R,k,$,j):a.vertexAttribPointer(x,R,k,O,$,j)}function M(x,R,k,O){v();const $=O.attributes,j=k.getAttributes(),W=R.defaultAttributeValues;for(const Z in j){const G=j[Z];if(G.location>=0){let tt=$[Z];if(tt===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),tt!==void 0){const at=tt.normalized,vt=tt.itemSize,zt=t.get(tt);if(zt===void 0)continue;const Qt=zt.buffer,q=zt.type,et=zt.bytesPerElement,gt=q===a.INT||q===a.UNSIGNED_INT||tt.gpuType===So;if(tt.isInterleavedBufferAttribute){const ot=tt.data,yt=ot.stride,Tt=tt.offset;if(ot.isInstancedInterleavedBuffer){for(let Ot=0;Ot<G.locationSize;Ot++)p(G.location+Ot,ot.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)m(G.location+Ot);a.bindBuffer(a.ARRAY_BUFFER,Qt);for(let Ot=0;Ot<G.locationSize;Ot++)_(G.location+Ot,vt/G.locationSize,q,at,yt*et,(Tt+vt/G.locationSize*Ot)*et,gt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,tt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);a.bindBuffer(a.ARRAY_BUFFER,Qt);for(let ot=0;ot<G.locationSize;ot++)_(G.location+ot,vt/G.locationSize,q,at,vt*et,vt/G.locationSize*ot*et,gt)}}else if(W!==void 0){const at=W[Z];if(at!==void 0)switch(at.length){case 2:a.vertexAttrib2fv(G.location,at);break;case 3:a.vertexAttrib3fv(G.location,at);break;case 4:a.vertexAttrib4fv(G.location,at);break;default:a.vertexAttrib1fv(G.location,at)}}}}y()}function P(){D();for(const x in n){const R=n[x];for(const k in R){const O=R[k];for(const $ in O)h(O[$].object),delete O[$];delete R[k]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const k in R){const O=R[k];for(const $ in O)h(O[$].object),delete O[$];delete R[k]}delete n[x.id]}function C(x){for(const R in n){const k=n[R];if(k[x.id]===void 0)continue;const O=k[x.id];for(const $ in O)h(O[$].object),delete O[$];delete k[x.id]}}function D(){E(),r=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Xu(a,t,e){let n;function i(c){n=c}function s(c,h){a.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(a.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $u(a,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=a.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Ze&&n.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Mn&&n.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gn&&!D)}function l(C){if(C==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),_=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function ju(a){const t=this;let e=null,n=0,i=!1,s=!1;const r=new Vn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=a.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,_=y*4;let M=p.clippingState||null;l.value=M,M=h(g,u,_,f);for(let P=0;P!==_;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=f;_!==v;++_,M+=4)r.copy(d[_]).applyMatrix4(y,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function qu(a){let t=new WeakMap;function e(r,o){return o===Ba?r.mapping=yi:o===Ga&&(r.mapping=Si),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ba||o===Ga)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new ah(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Dl extends Cl{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const mi=4,gr=[.125,.215,.35,.446,.526,.582],$n=20,xa=new Dl,vr=new Wt;let Ma=null,ya=0,Sa=0,ba=!1;const Wn=(1+Math.sqrt(5))/2,pi=1/Wn,_r=[new F(-Wn,pi,0),new F(Wn,pi,0),new F(-pi,0,Wn),new F(pi,0,Wn),new F(0,Wn,-pi),new F(0,Wn,pi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class xr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ma=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,ya,Sa),this._renderer.xr.enabled=ba,t.scissorTest=!1,Ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yi||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:qi,format:Ze,colorSpace:Ri,depthBuffer:!1},i=Mr(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mr(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yu(s)),this._blurMaterial=Zu(s,t,e)}return i}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,i){const o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(vr),h.toneMapping=Ln,h.autoClear=!1;const f=new de({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new z(new Dt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(vr),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;Ms(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===yi||t.mapping===Si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yr());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new z(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ms(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_r[(i-s-1)%_r.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new z(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*$n-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):$n;m>$n&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const p=[];let y=0;for(let C=0;C<$n;++C){const D=C/v,E=Math.exp(-D*D/2);p.push(E),C===0?y+=E:C<m&&(y+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const M=this._sizeLods[i],P=3*M*(i>_-mi?i-_+mi:0),T=4*(this._cubeSize-M);Ms(e,P,T,3*M,2*M),l.setRenderTarget(e),l.render(d,xa)}}function Yu(a){const t=[],e=[],n=[];let i=a;const s=a-mi+1+gr.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>a-mi?l=gr[r-a+mi-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),_=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,D=T>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(E,v*g*T),_.set(u,m*g*T);const x=[T,T,T,T,T,T];M.set(x,p*g*T)}const P=new Ce;P.setAttribute("position",new en(y,v)),P.setAttribute("uv",new en(_,m)),P.setAttribute("faceIndex",new en(M,p)),t.push(P),i>mi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mr(a,t,e){const n=new Jn(a,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ms(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function Zu(a,t,e){const n=new Float32Array($n),i=new F(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function yr(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Sr(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function Ku(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ba||l===Ga,h=l===yi||l===Si;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new xr(a)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new xr(a)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ju(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qu(a,t,e,n){const i={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],a.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,M=y.length;_<M;_+=3){const P=y[_+0],T=y[_+1],C=y[_+2];u.push(P,T,T,C,C,P)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){const P=_+0,T=_+1,C=_+2;u.push(P,T,T,C,C,P)}}else return;const m=new(xl(u)?Tl:wl)(u,1);m.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function tf(a,t,e){let n;function i(u){n=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,f){a.drawElements(n,f,s,u*r),e.update(f,n,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,u*r,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ef(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nf(a,t,e){const n=new WeakMap,i=new pe;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let P=o.attributes.position.count*M,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*T*4*d),D=new yl(C,P,T,d);D.type=gn,D.needsUpdate=!0;const E=M*4;for(let R=0;R<d;R++){const k=p[R],O=y[R],$=_[R],j=P*T*4*R;for(let W=0;W<k.count;W++){const Z=W*E;g===!0&&(i.fromBufferAttribute(k,W),C[j+Z+0]=i.x,C[j+Z+1]=i.y,C[j+Z+2]=i.z,C[j+Z+3]=0),v===!0&&(i.fromBufferAttribute(O,W),C[j+Z+4]=i.x,C[j+Z+5]=i.y,C[j+Z+6]=i.z,C[j+Z+7]=0),m===!0&&(i.fromBufferAttribute($,W),C[j+Z+8]=i.x,C[j+Z+9]=i.y,C[j+Z+10]=i.z,C[j+Z+11]=$.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new $t(P,T)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function sf(a,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Ll extends Ae{constructor(t,e,n,i,s,r,o,l,c,h=vi){if(h!==vi&&h!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vi&&(n=Kn),n===void 0&&h===Ei&&(n=bi),super(null,i,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Il=new Ae,br=new Ll(1,1),Ul=new yl,Nl=new Vc,kl=new Rl,Er=[],wr=[],Tr=new Float32Array(16),Ar=new Float32Array(9),Cr=new Float32Array(4);function Li(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let s=Er[i];if(s===void 0&&(s=new Float32Array(i),Er[i]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function ve(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function _e(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function js(a,t){let e=wr[t];e===void 0&&(e=new Int32Array(t),wr[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function af(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function of(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;a.uniform2fv(this.addr,t),_e(e,t)}}function rf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;a.uniform3fv(this.addr,t),_e(e,t)}}function lf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;a.uniform4fv(this.addr,t),_e(e,t)}}function cf(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,n))return;Cr.set(n),a.uniformMatrix2fv(this.addr,!1,Cr),_e(e,n)}}function hf(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,n))return;Ar.set(n),a.uniformMatrix3fv(this.addr,!1,Ar),_e(e,n)}}function df(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,n))return;Tr.set(n),a.uniformMatrix4fv(this.addr,!1,Tr),_e(e,n)}}function uf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function ff(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;a.uniform2iv(this.addr,t),_e(e,t)}}function pf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;a.uniform3iv(this.addr,t),_e(e,t)}}function mf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;a.uniform4iv(this.addr,t),_e(e,t)}}function gf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function vf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;a.uniform2uiv(this.addr,t),_e(e,t)}}function _f(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;a.uniform3uiv(this.addr,t),_e(e,t)}}function xf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;a.uniform4uiv(this.addr,t),_e(e,t)}}function Mf(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(br.compareFunction=_l,s=br):s=Il,e.setTexture2D(t||s,i)}function yf(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nl,i)}function Sf(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||kl,i)}function bf(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ul,i)}function Ef(a){switch(a){case 5126:return af;case 35664:return of;case 35665:return rf;case 35666:return lf;case 35674:return cf;case 35675:return hf;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return ff;case 35668:case 35672:return pf;case 35669:case 35673:return mf;case 5125:return gf;case 36294:return vf;case 36295:return _f;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return bf}}function wf(a,t){a.uniform1fv(this.addr,t)}function Tf(a,t){const e=Li(t,this.size,2);a.uniform2fv(this.addr,e)}function Af(a,t){const e=Li(t,this.size,3);a.uniform3fv(this.addr,e)}function Cf(a,t){const e=Li(t,this.size,4);a.uniform4fv(this.addr,e)}function Rf(a,t){const e=Li(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Pf(a,t){const e=Li(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Df(a,t){const e=Li(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Lf(a,t){a.uniform1iv(this.addr,t)}function If(a,t){a.uniform2iv(this.addr,t)}function Uf(a,t){a.uniform3iv(this.addr,t)}function Nf(a,t){a.uniform4iv(this.addr,t)}function kf(a,t){a.uniform1uiv(this.addr,t)}function Ff(a,t){a.uniform2uiv(this.addr,t)}function zf(a,t){a.uniform3uiv(this.addr,t)}function Of(a,t){a.uniform4uiv(this.addr,t)}function Bf(a,t,e){const n=this.cache,i=t.length,s=js(e,i);ve(n,s)||(a.uniform1iv(this.addr,s),_e(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Il,s[r])}function Gf(a,t,e){const n=this.cache,i=t.length,s=js(e,i);ve(n,s)||(a.uniform1iv(this.addr,s),_e(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Nl,s[r])}function Hf(a,t,e){const n=this.cache,i=t.length,s=js(e,i);ve(n,s)||(a.uniform1iv(this.addr,s),_e(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||kl,s[r])}function Vf(a,t,e){const n=this.cache,i=t.length,s=js(e,i);ve(n,s)||(a.uniform1iv(this.addr,s),_e(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Ul,s[r])}function Wf(a){switch(a){case 5126:return wf;case 35664:return Tf;case 35665:return Af;case 35666:return Cf;case 35674:return Rf;case 35675:return Pf;case 35676:return Df;case 5124:case 35670:return Lf;case 35667:case 35671:return If;case 35668:case 35672:return Uf;case 35669:case 35673:return Nf;case 5125:return kf;case 36294:return Ff;case 36295:return zf;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Bf;case 35679:case 36299:case 36307:return Gf;case 35680:case 36300:case 36308:case 36293:return Hf;case 36289:case 36303:case 36311:case 36292:return Vf}}class Xf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ef(e.type)}}class $f{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wf(e.type)}}class jf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function Rr(a,t){a.seq.push(t),a.map[t.id]=t}function qf(a,t,e){const n=a.name,i=n.length;for(Ea.lastIndex=0;;){const s=Ea.exec(n),r=Ea.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Rr(e,c===void 0?new Xf(o,a,t):new $f(o,a,t));break}else{let d=e.map[o];d===void 0&&(d=new jf(o),Rr(e,d)),e=d}}}class Ns{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);qf(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Pr(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Yf=37297;let Zf=0;function Kf(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Dr=new Ft;function Jf(a){Yt._getMatrix(Dr,Yt.workingColorSpace,a);const t=`mat3( ${Dr.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(a)){case Xs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Lr(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),i=a.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Kf(a.getShaderSource(t),r)}else return i}function Qf(a,t){const e=Jf(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tp(a,t){let e;switch(t){case vc:e="Linear";break;case _c:e="Reinhard";break;case xc:e="Cineon";break;case al:e="ACESFilmic";break;case yc:e="AgX";break;case Sc:e="Neutral";break;case Mc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ys=new F;function ep(){Yt.getLuminanceCoefficients(ys);const a=ys.x.toFixed(4),t=ys.y.toFixed(4),e=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function np(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function ip(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sp(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(t,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Vi(a){return a!==""}function Ir(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ur(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(a){return a.replace(ap,rp)}const op=new Map;function rp(a,t){let e=Gt[t];if(e===void 0){const n=op.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vo(e)}const lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nr(a){return a.replace(lp,cp)}function cp(a,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function kr(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function hp(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===il?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function dp(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case yi:case Si:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function up(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Si:t="ENVMAP_MODE_REFRACTION";break}return t}function fp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case mc:t="ENVMAP_BLENDING_MIX";break;case gc:t="ENVMAP_BLENDING_ADD";break}return t}function pp(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mp(a,t,e,n){const i=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=hp(e),c=dp(e),h=up(e),d=fp(e),u=pp(e),f=np(e),g=ip(s),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vi).join(`
`),p.length>0&&(p+=`
`)):(m=[kr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),p=[kr(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?tp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Qf("linearToOutputTexel",e.outputColorSpace),ep(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vi).join(`
`)),r=vo(r),r=Ir(r,e),r=Ur(r,e),o=vo(o),o=Ir(o,e),o=Ur(o,e),r=Nr(r),o=Nr(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+r,M=y+p+o,P=Pr(i,i.VERTEX_SHADER,_),T=Pr(i,i.FRAGMENT_SHADER,M);i.attachShader(v,P),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(R){if(a.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),O=i.getShaderInfoLog(P).trim(),$=i.getShaderInfoLog(T).trim();let j=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(j=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,v,P,T);else{const Z=Lr(i,P,"vertex"),G=Lr(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Z+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||$==="")&&(W=!1);W&&(R.diagnostics={runnable:j,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:$,prefix:p}})}i.deleteShader(P),i.deleteShader(T),D=new Ns(i,v),E=sp(i,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(v,Yf)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let gp=0;class vp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _p(t),e.set(t,n)),n}}class _p{constructor(t){this.id=gp++,this.code=t,this.usedTimes=0}}function xp(a,t,e,n,i,s,r){const o=new bl,l=new vp,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,x,R,k,O){const $=k.fog,j=O.geometry,W=E.isMeshStandardMaterial?k.environment:null,Z=(E.isMeshStandardMaterial?e:t).get(E.envMap||W),G=Z&&Z.mapping===Ws?Z.image.height:null,tt=g[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const at=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=at!==void 0?at.length:0;let zt=0;j.morphAttributes.position!==void 0&&(zt=1),j.morphAttributes.normal!==void 0&&(zt=2),j.morphAttributes.color!==void 0&&(zt=3);let Qt,q,et,gt;if(tt){const te=Qe[tt];Qt=te.vertexShader,q=te.fragmentShader}else Qt=E.vertexShader,q=E.fragmentShader,l.update(E),et=l.getVertexShaderID(E),gt=l.getFragmentShaderID(E);const ot=a.getRenderTarget(),yt=a.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,Ot=O.isBatchedMesh===!0,Ct=!!E.map,wt=!!E.matcap,Xt=!!Z,I=!!E.aoMap,Se=!!E.lightMap,Ht=!!E.bumpMap,Vt=!!E.normalMap,St=!!E.displacementMap,ee=!!E.emissiveMap,At=!!E.metalnessMap,A=!!E.roughnessMap,S=E.anisotropy>0,B=E.clearcoat>0,K=E.dispersion>0,Q=E.iridescence>0,Y=E.sheen>0,bt=E.transmission>0,ct=S&&!!E.anisotropyMap,ft=B&&!!E.clearcoatMap,qt=B&&!!E.clearcoatNormalMap,nt=B&&!!E.clearcoatRoughnessMap,pt=Q&&!!E.iridescenceMap,Rt=Q&&!!E.iridescenceThicknessMap,Lt=Y&&!!E.sheenColorMap,mt=Y&&!!E.sheenRoughnessMap,jt=!!E.specularMap,Bt=!!E.specularColorMap,se=!!E.specularIntensityMap,L=bt&&!!E.transmissionMap,lt=bt&&!!E.thicknessMap,X=!!E.gradientMap,J=!!E.alphaMap,ut=E.alphaTest>0,ht=!!E.alphaHash,Nt=!!E.extensions;let fe=Ln;E.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(fe=a.toneMapping);const be={shaderID:tt,shaderType:E.type,shaderName:E.name,vertexShader:Qt,fragmentShader:q,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?a.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ri,alphaToCoverage:!!E.alphaToCoverage,map:Ct,matcap:wt,envMap:Xt,envMapMode:Xt&&Z.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Se,bumpMap:Ht,normalMap:Vt,displacementMap:u&&St,emissiveMap:ee,normalMapObjectSpace:Vt&&E.normalMapType===Tc,normalMapTangentSpace:Vt&&E.normalMapType===vl,metalnessMap:At,roughnessMap:A,anisotropy:S,anisotropyMap:ct,clearcoat:B,clearcoatMap:ft,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:K,iridescence:Q,iridescenceMap:pt,iridescenceThicknessMap:Rt,sheen:Y,sheenColorMap:Lt,sheenRoughnessMap:mt,specularMap:jt,specularColorMap:Bt,specularIntensityMap:se,transmission:bt,transmissionMap:L,thicknessMap:lt,gradientMap:X,opaque:E.transparent===!1&&E.blending===gi&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:ht,combine:E.combine,mapUv:Ct&&v(E.map.channel),aoMapUv:I&&v(E.aoMap.channel),lightMapUv:Se&&v(E.lightMap.channel),bumpMapUv:Ht&&v(E.bumpMap.channel),normalMapUv:Vt&&v(E.normalMap.channel),displacementMapUv:St&&v(E.displacementMap.channel),emissiveMapUv:ee&&v(E.emissiveMap.channel),metalnessMapUv:At&&v(E.metalnessMap.channel),roughnessMapUv:A&&v(E.roughnessMap.channel),anisotropyMapUv:ct&&v(E.anisotropyMap.channel),clearcoatMapUv:ft&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(E.sheenRoughnessMap.channel),specularMapUv:jt&&v(E.specularMap.channel),specularColorMapUv:Bt&&v(E.specularColorMap.channel),specularIntensityMapUv:se&&v(E.specularIntensityMap.channel),transmissionMapUv:L&&v(E.transmissionMap.channel),thicknessMapUv:lt&&v(E.thicknessMap.channel),alphaMapUv:J&&v(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Vt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(Ct||J),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:zt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ct&&E.map.isVideoTexture===!0&&Yt.getTransfer(E.map.colorSpace)===ne,decodeVideoTextureEmissive:ee&&E.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(E.emissiveMap.colorSpace)===ne,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===oe,flipSided:E.side===Le,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)x.push(R),x.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(y(x,E),_(x,E),x.push(a.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function y(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function _(E,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const x=g[E.type];let R;if(x){const k=Qe[x];R=eh.clone(k.uniforms)}else R=E.uniforms;return R}function P(E,x){let R;for(let k=0,O=h.length;k<O;k++){const $=h[k];if($.cacheKey===x){R=$,++R.usedTimes;break}}return R===void 0&&(R=new mp(a,x,E,s),h.push(R)),R}function T(E){if(--E.usedTimes===0){const x=h.indexOf(E);h[x]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function Mp(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function yp(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Fr(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function zr(){const a=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,g,v,m){let p=a[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},a[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||yp),n.length>1&&n.sort(u||Fr),i.length>1&&i.sort(u||Fr)}function h(){for(let d=t,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Sp(){let a=new WeakMap;function t(n,i){const s=a.get(n);let r;return s===void 0?(r=new zr,a.set(n,[r])):i>=s.length?(r=new zr,s.push(r)):r=s[i],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function bp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Wt};break;case"SpotLight":e={position:new F,direction:new F,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new F,halfWidth:new F,halfHeight:new F};break}return a[t.id]=e,e}}}function Ep(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let wp=0;function Tp(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Ap(a){const t=new bp,e=Ep(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const i=new F,s=new ue,r=new ue;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,_=0,M=0,P=0,T=0,C=0;c.sort(Tp);for(let E=0,x=c.length;E<x;E++){const R=c[E],k=R.color,O=R.intensity,$=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*O,d+=k.g*O,u+=k.b*O;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],O);C++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=W,f++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=$,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const Z=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=Z.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=j,M++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const Z=R.shadow,G=e.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==M||D.numSpotMaps!==P||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=M,D.numSpotMaps=P,D.numLightProbes=C,n.version=wp++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Or(a){const t=new Ap(a),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function Cp(a){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let o;return r===void 0?(o=new Or(a),t.set(i,[o])):s>=r.length?(o=new Or(a),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Rp extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ec,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pp extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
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
}`;function Ip(a,t,e){let n=new Co;const i=new $t,s=new $t,r=new pe,o=new Rp({depthPacking:wc}),l=new Pp,c={},h=e.maxTextureSize,d={[Un]:Le,[Le]:Un,[oe]:oe},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Dp,fragmentShader:Lp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new z(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let p=this.type;this.render=function(T,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=a.getRenderTarget(),x=a.getActiveCubeFace(),R=a.getActiveMipmapLevel(),k=a.state;k.setBlending(Dn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=p!==un&&this.type===un,$=p===un&&this.type!==un;for(let j=0,W=T.length;j<W;j++){const Z=T[j],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const tt=G.getFrameExtents();if(i.multiply(tt),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,G.mapSize.y=s.y)),G.map===null||O===!0||$===!0){const vt=this.type!==un?{minFilter:He,magFilter:He}:{};G.map!==null&&G.map.dispose(),G.map=new Jn(i.x,i.y,vt),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}a.setRenderTarget(G.map),a.clear();const at=G.getViewportCount();for(let vt=0;vt<at;vt++){const zt=G.getViewport(vt);r.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),k.viewport(r),G.updateMatrices(Z,vt),n=G.getFrustum(),M(C,D,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===un&&y(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(E,x,R)};function y(T,C){const D=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Jn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(C,null,D,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(C,null,D,f,v,null)}function _(T,C,D,E){let x=null;const R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)x=R;else if(x=D.isPointLight===!0?l:o,a.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=x.uuid,O=C.uuid;let $=c[k];$===void 0&&($={},c[k]=$);let j=$[O];j===void 0&&(j=x.clone(),$[O]=j,C.addEventListener("dispose",P)),x=j}if(x.visible=C.visible,x.wireframe=C.wireframe,E===un?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:d[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=a.properties.get(x);k.light=D}return x}function M(T,C,D,E,x){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const O=t.update(T),$=T.material;if(Array.isArray($)){const j=O.groups;for(let W=0,Z=j.length;W<Z;W++){const G=j[W],tt=$[G.materialIndex];if(tt&&tt.visible){const at=_(T,tt,E,x);T.onBeforeShadow(a,T,C,D,O,at,G),a.renderBufferDirect(D,null,O,at,T,G),T.onAfterShadow(a,T,C,D,O,at,G)}}}else if($.visible){const j=_(T,$,E,x);T.onBeforeShadow(a,T,C,D,O,j,null),a.renderBufferDirect(D,null,O,j,T,null),T.onAfterShadow(a,T,C,D,O,j,null)}}const k=T.children;for(let O=0,$=k.length;O<$;O++)M(k[O],C,D,E,x)}function P(T){T.target.removeEventListener("dispose",P);for(const D in c){const E=c[D],x=T.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const Up={[Ia]:Ua,[Na]:za,[ka]:Oa,[Mi]:Fa,[Ua]:Ia,[za]:Na,[Oa]:ka,[Fa]:Mi};function Np(a,t){function e(){let L=!1;const lt=new pe;let X=null;const J=new pe(0,0,0,0);return{setMask:function(ut){X!==ut&&!L&&(a.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ht,Nt,fe,be){be===!0&&(ut*=fe,ht*=fe,Nt*=fe),lt.set(ut,ht,Nt,fe),J.equals(lt)===!1&&(a.clearColor(ut,ht,Nt,fe),J.copy(lt))},reset:function(){L=!1,X=null,J.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,X=null,J=null,ut=null;return{setReversed:function(ht){if(lt!==ht){const Nt=t.get("EXT_clip_control");lt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const fe=ut;ut=null,this.setClear(fe)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?ot(a.DEPTH_TEST):yt(a.DEPTH_TEST)},setMask:function(ht){X!==ht&&!L&&(a.depthMask(ht),X=ht)},setFunc:function(ht){if(lt&&(ht=Up[ht]),J!==ht){switch(ht){case Ia:a.depthFunc(a.NEVER);break;case Ua:a.depthFunc(a.ALWAYS);break;case Na:a.depthFunc(a.LESS);break;case Mi:a.depthFunc(a.LEQUAL);break;case ka:a.depthFunc(a.EQUAL);break;case Fa:a.depthFunc(a.GEQUAL);break;case za:a.depthFunc(a.GREATER);break;case Oa:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=ht}},setLocked:function(ht){L=ht},setClear:function(ht){ut!==ht&&(lt&&(ht=1-ht),a.clearDepth(ht),ut=ht)},reset:function(){L=!1,X=null,J=null,ut=null,lt=!1}}}function i(){let L=!1,lt=null,X=null,J=null,ut=null,ht=null,Nt=null,fe=null,be=null;return{setTest:function(te){L||(te?ot(a.STENCIL_TEST):yt(a.STENCIL_TEST))},setMask:function(te){lt!==te&&!L&&(a.stencilMask(te),lt=te)},setFunc:function(te,Ve,an){(X!==te||J!==Ve||ut!==an)&&(a.stencilFunc(te,Ve,an),X=te,J=Ve,ut=an)},setOp:function(te,Ve,an){(ht!==te||Nt!==Ve||fe!==an)&&(a.stencilOp(te,Ve,an),ht=te,Nt=Ve,fe=an)},setLocked:function(te){L=te},setClear:function(te){be!==te&&(a.clearStencil(te),be=te)},reset:function(){L=!1,lt=null,X=null,J=null,ut=null,ht=null,Nt=null,fe=null,be=null}}}const s=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,M=null,P=null,T=null,C=new Wt(0,0,0),D=0,E=!1,x=null,R=null,k=null,O=null,$=null;const j=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=a.getParameter(a.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let tt=null,at={};const vt=a.getParameter(a.SCISSOR_BOX),zt=a.getParameter(a.VIEWPORT),Qt=new pe().fromArray(vt),q=new pe().fromArray(zt);function et(L,lt,X,J){const ut=new Uint8Array(4),ht=a.createTexture();a.bindTexture(L,ht),a.texParameteri(L,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(L,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Nt=0;Nt<X;Nt++)L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY?a.texImage3D(lt,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D(lt+Nt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return ht}const gt={};gt[a.TEXTURE_2D]=et(a.TEXTURE_2D,a.TEXTURE_2D,1),gt[a.TEXTURE_CUBE_MAP]=et(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[a.TEXTURE_2D_ARRAY]=et(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),gt[a.TEXTURE_3D]=et(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(a.DEPTH_TEST),r.setFunc(Mi),Ht(!1),Vt(Vo),ot(a.CULL_FACE),I(Dn);function ot(L){h[L]!==!0&&(a.enable(L),h[L]=!0)}function yt(L){h[L]!==!1&&(a.disable(L),h[L]=!1)}function Tt(L,lt){return d[L]!==lt?(a.bindFramebuffer(L,lt),d[L]=lt,L===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=lt),L===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ot(L,lt){let X=f,J=!1;if(L){X=u.get(lt),X===void 0&&(X=[],u.set(lt,X));const ut=L.textures;if(X.length!==ut.length||X[0]!==a.COLOR_ATTACHMENT0){for(let ht=0,Nt=ut.length;ht<Nt;ht++)X[ht]=a.COLOR_ATTACHMENT0+ht;X.length=ut.length,J=!0}}else X[0]!==a.BACK&&(X[0]=a.BACK,J=!0);J&&a.drawBuffers(X)}function Ct(L){return g!==L?(a.useProgram(L),g=L,!0):!1}const wt={[Xn]:a.FUNC_ADD,[Jl]:a.FUNC_SUBTRACT,[Ql]:a.FUNC_REVERSE_SUBTRACT};wt[tc]=a.MIN,wt[ec]=a.MAX;const Xt={[nc]:a.ZERO,[ic]:a.ONE,[sc]:a.SRC_COLOR,[Da]:a.SRC_ALPHA,[hc]:a.SRC_ALPHA_SATURATE,[lc]:a.DST_COLOR,[oc]:a.DST_ALPHA,[ac]:a.ONE_MINUS_SRC_COLOR,[La]:a.ONE_MINUS_SRC_ALPHA,[cc]:a.ONE_MINUS_DST_COLOR,[rc]:a.ONE_MINUS_DST_ALPHA,[dc]:a.CONSTANT_COLOR,[uc]:a.ONE_MINUS_CONSTANT_COLOR,[fc]:a.CONSTANT_ALPHA,[pc]:a.ONE_MINUS_CONSTANT_ALPHA};function I(L,lt,X,J,ut,ht,Nt,fe,be,te){if(L===Dn){v===!0&&(yt(a.BLEND),v=!1);return}if(v===!1&&(ot(a.BLEND),v=!0),L!==Kl){if(L!==m||te!==E){if((p!==Xn||M!==Xn)&&(a.blendEquation(a.FUNC_ADD),p=Xn,M=Xn),te)switch(L){case gi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Wo:a.blendFunc(a.ONE,a.ONE);break;case Xo:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case $o:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case gi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Wo:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Xo:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case $o:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,_=null,P=null,T=null,C.set(0,0,0),D=0,m=L,E=te}return}ut=ut||lt,ht=ht||X,Nt=Nt||J,(lt!==p||ut!==M)&&(a.blendEquationSeparate(wt[lt],wt[ut]),p=lt,M=ut),(X!==y||J!==_||ht!==P||Nt!==T)&&(a.blendFuncSeparate(Xt[X],Xt[J],Xt[ht],Xt[Nt]),y=X,_=J,P=ht,T=Nt),(fe.equals(C)===!1||be!==D)&&(a.blendColor(fe.r,fe.g,fe.b,be),C.copy(fe),D=be),m=L,E=!1}function Se(L,lt){L.side===oe?yt(a.CULL_FACE):ot(a.CULL_FACE);let X=L.side===Le;lt&&(X=!X),Ht(X),L.blending===gi&&L.transparent===!1?I(Dn):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(a.SAMPLE_ALPHA_TO_COVERAGE):yt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){x!==L&&(L?a.frontFace(a.CW):a.frontFace(a.CCW),x=L)}function Vt(L){L!==Yl?(ot(a.CULL_FACE),L!==R&&(L===Vo?a.cullFace(a.BACK):L===Zl?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):yt(a.CULL_FACE),R=L}function St(L){L!==k&&(W&&a.lineWidth(L),k=L)}function ee(L,lt,X){L?(ot(a.POLYGON_OFFSET_FILL),(O!==lt||$!==X)&&(a.polygonOffset(lt,X),O=lt,$=X)):yt(a.POLYGON_OFFSET_FILL)}function At(L){L?ot(a.SCISSOR_TEST):yt(a.SCISSOR_TEST)}function A(L){L===void 0&&(L=a.TEXTURE0+j-1),tt!==L&&(a.activeTexture(L),tt=L)}function S(L,lt,X){X===void 0&&(tt===null?X=a.TEXTURE0+j-1:X=tt);let J=at[X];J===void 0&&(J={type:void 0,texture:void 0},at[X]=J),(J.type!==L||J.texture!==lt)&&(tt!==X&&(a.activeTexture(X),tt=X),a.bindTexture(L,lt||gt[L]),J.type=L,J.texture=lt)}function B(){const L=at[tt];L!==void 0&&L.type!==void 0&&(a.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{a.compressedTexImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{a.compressedTexImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{a.texSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{a.texSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{a.texStorage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{a.texStorage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{a.texImage2D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{a.texImage3D.apply(a,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){Qt.equals(L)===!1&&(a.scissor(L.x,L.y,L.z,L.w),Qt.copy(L))}function mt(L){q.equals(L)===!1&&(a.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function jt(L,lt){let X=c.get(lt);X===void 0&&(X=new WeakMap,c.set(lt,X));let J=X.get(L);J===void 0&&(J=a.getUniformBlockIndex(lt,L.name),X.set(L,J))}function Bt(L,lt){const J=c.get(lt).get(L);l.get(lt)!==J&&(a.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function se(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},tt=null,at={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,M=null,P=null,T=null,C=new Wt(0,0,0),D=0,E=!1,x=null,R=null,k=null,O=null,$=null,Qt.set(0,0,a.canvas.width,a.canvas.height),q.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ot,disable:yt,bindFramebuffer:Tt,drawBuffers:Ot,useProgram:Ct,setBlending:I,setMaterial:Se,setFlipSided:Ht,setCullFace:Vt,setLineWidth:St,setPolygonOffset:ee,setScissorTest:At,activeTexture:A,bindTexture:S,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:pt,texImage3D:Rt,updateUBOMapping:jt,uniformBlockBinding:Bt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Y,texSubImage3D:bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Lt,viewport:mt,reset:se}}function Br(a,t,e,n){const i=kp(n);switch(e){case hl:return a*t;case ul:return a*t;case fl:return a*t*2;case pl:return a*t/i.components*i.byteLength;case wo:return a*t/i.components*i.byteLength;case ml:return a*t*2/i.components*i.byteLength;case To:return a*t*2/i.components*i.byteLength;case dl:return a*t*3/i.components*i.byteLength;case Ze:return a*t*4/i.components*i.byteLength;case Ao:return a*t*4/i.components*i.byteLength;case Ps:case Ds:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Is:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Wa:case $a:return Math.max(a,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(a,8)*Math.max(t,8)/2;case ja:case qa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case co:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Us:case ho:case uo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case gl:case fo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(a){switch(a){case Mn:case rl:return{byteLength:1,components:1};case $i:case ll:case qi:return{byteLength:2,components:1};case bo:case Eo:return{byteLength:2,components:4};case Kn:case So:case gn:return{byteLength:4,components:1};case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function Fp(a,t,e,n,i,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Fs("canvas")}function v(A,S,B){let K=1;const Q=At(A);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(K*Q.width),bt=Math.floor(K*Q.height);d===void 0&&(d=g(Y,bt));const ct=S?g(Y,bt):d;return ct.width=Y,ct.height=bt,ct.getContext("2d").drawImage(A,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+bt+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){a.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?a.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function _(A,S,B,K,Q=!1){if(A!==null){if(a[A]!==void 0)return a[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=S;if(S===a.RED&&(B===a.FLOAT&&(Y=a.R32F),B===a.HALF_FLOAT&&(Y=a.R16F),B===a.UNSIGNED_BYTE&&(Y=a.R8)),S===a.RED_INTEGER&&(B===a.UNSIGNED_BYTE&&(Y=a.R8UI),B===a.UNSIGNED_SHORT&&(Y=a.R16UI),B===a.UNSIGNED_INT&&(Y=a.R32UI),B===a.BYTE&&(Y=a.R8I),B===a.SHORT&&(Y=a.R16I),B===a.INT&&(Y=a.R32I)),S===a.RG&&(B===a.FLOAT&&(Y=a.RG32F),B===a.HALF_FLOAT&&(Y=a.RG16F),B===a.UNSIGNED_BYTE&&(Y=a.RG8)),S===a.RG_INTEGER&&(B===a.UNSIGNED_BYTE&&(Y=a.RG8UI),B===a.UNSIGNED_SHORT&&(Y=a.RG16UI),B===a.UNSIGNED_INT&&(Y=a.RG32UI),B===a.BYTE&&(Y=a.RG8I),B===a.SHORT&&(Y=a.RG16I),B===a.INT&&(Y=a.RG32I)),S===a.RGB_INTEGER&&(B===a.UNSIGNED_BYTE&&(Y=a.RGB8UI),B===a.UNSIGNED_SHORT&&(Y=a.RGB16UI),B===a.UNSIGNED_INT&&(Y=a.RGB32UI),B===a.BYTE&&(Y=a.RGB8I),B===a.SHORT&&(Y=a.RGB16I),B===a.INT&&(Y=a.RGB32I)),S===a.RGBA_INTEGER&&(B===a.UNSIGNED_BYTE&&(Y=a.RGBA8UI),B===a.UNSIGNED_SHORT&&(Y=a.RGBA16UI),B===a.UNSIGNED_INT&&(Y=a.RGBA32UI),B===a.BYTE&&(Y=a.RGBA8I),B===a.SHORT&&(Y=a.RGBA16I),B===a.INT&&(Y=a.RGBA32I)),S===a.RGB&&B===a.UNSIGNED_INT_5_9_9_9_REV&&(Y=a.RGB9_E5),S===a.RGBA){const bt=Q?Xs:Yt.getTransfer(K);B===a.FLOAT&&(Y=a.RGBA32F),B===a.HALF_FLOAT&&(Y=a.RGBA16F),B===a.UNSIGNED_BYTE&&(Y=bt===ne?a.SRGB8_ALPHA8:a.RGBA8),B===a.UNSIGNED_SHORT_4_4_4_4&&(Y=a.RGBA4),B===a.UNSIGNED_SHORT_5_5_5_1&&(Y=a.RGB5_A1)}return(Y===a.R16F||Y===a.R32F||Y===a.RG16F||Y===a.RG32F||Y===a.RGBA16F||Y===a.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(A,S){let B;return A?S===null||S===Kn||S===bi?B=a.DEPTH24_STENCIL8:S===gn?B=a.DEPTH32F_STENCIL8:S===$i&&(B=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Kn||S===bi?B=a.DEPTH_COMPONENT24:S===gn?B=a.DEPTH_COMPONENT32F:S===$i&&(B=a.DEPTH_COMPONENT16),B}function P(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==He&&A.minFilter!==Ye?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){const S=A.target;S.removeEventListener("dispose",T),D(S),S.isVideoTexture&&h.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),x(S)}function D(A){const S=n.get(A);if(S.__webglInit===void 0)return;const B=A.source,K=u.get(B);if(K){const Q=K[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(A),Object.keys(K).length===0&&u.delete(B)}n.remove(A)}function E(A){const S=n.get(A);a.deleteTexture(S.__webglTexture);const B=A.source,K=u.get(B);delete K[S.__cacheKey],r.memory.textures--}function x(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let Q=0;Q<S.__webglFramebuffer[K].length;Q++)a.deleteFramebuffer(S.__webglFramebuffer[K][Q]);else a.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)a.deleteFramebuffer(S.__webglFramebuffer[K]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=A.textures;for(let K=0,Q=B.length;K<Q;K++){const Y=n.get(B[K]);Y.__webglTexture&&(a.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(B[K])}n.remove(A)}let R=0;function k(){R=0}function O(){const A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function $(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){const B=n.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,S);return}}e.bindTexture(a.TEXTURE_2D,B.__webglTexture,a.TEXTURE0+S)}function W(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(a.TEXTURE_2D_ARRAY,B.__webglTexture,a.TEXTURE0+S)}function Z(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,S);return}e.bindTexture(a.TEXTURE_3D,B.__webglTexture,a.TEXTURE0+S)}function G(A,S){const B=n.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,S);return}e.bindTexture(a.TEXTURE_CUBE_MAP,B.__webglTexture,a.TEXTURE0+S)}const tt={[Xi]:a.REPEAT,[mn]:a.CLAMP_TO_EDGE,[Ha]:a.MIRRORED_REPEAT},at={[He]:a.NEAREST,[bc]:a.NEAREST_MIPMAP_NEAREST,[es]:a.NEAREST_MIPMAP_LINEAR,[Ye]:a.LINEAR,[Zs]:a.LINEAR_MIPMAP_NEAREST,[Pn]:a.LINEAR_MIPMAP_LINEAR},vt={[Ac]:a.NEVER,[Ic]:a.ALWAYS,[Cc]:a.LESS,[_l]:a.LEQUAL,[Rc]:a.EQUAL,[Lc]:a.GEQUAL,[Pc]:a.GREATER,[Dc]:a.NOTEQUAL};function zt(A,S){if(S.type===gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ye||S.magFilter===Zs||S.magFilter===es||S.magFilter===Pn||S.minFilter===Ye||S.minFilter===Zs||S.minFilter===es||S.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(A,a.TEXTURE_WRAP_S,tt[S.wrapS]),a.texParameteri(A,a.TEXTURE_WRAP_T,tt[S.wrapT]),(A===a.TEXTURE_3D||A===a.TEXTURE_2D_ARRAY)&&a.texParameteri(A,a.TEXTURE_WRAP_R,tt[S.wrapR]),a.texParameteri(A,a.TEXTURE_MAG_FILTER,at[S.magFilter]),a.texParameteri(A,a.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(a.texParameteri(A,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(A,a.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===He||S.minFilter!==es&&S.minFilter!==Pn||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");a.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));const K=S.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Y=$(S);if(Y!==A.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,B=!0),Q[Y].usedTimes++;const bt=Q[A.__cacheKey];bt!==void 0&&(Q[A.__cacheKey].usedTimes--,bt.usedTimes===0&&E(S)),A.__cacheKey=Y,A.__webglTexture=Q[Y].texture}return B}function q(A,S,B){let K=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=a.TEXTURE_3D);const Q=Qt(A,S),Y=S.source;e.bindTexture(K,A.__webglTexture,a.TEXTURE0+B);const bt=n.get(Y);if(Y.version!==bt.__version||Q===!0){e.activeTexture(a.TEXTURE0+B);const ct=Yt.getPrimaries(Yt.workingColorSpace),ft=S.colorSpace===fn?null:Yt.getPrimaries(S.colorSpace),qt=S.colorSpace===fn||ct===ft?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(S.image,!1,i.maxTextureSize);nt=ee(S,nt);const pt=s.convert(S.format,S.colorSpace),Rt=s.convert(S.type);let Lt=_(S.internalFormat,pt,Rt,S.colorSpace,S.isVideoTexture);zt(K,S);let mt;const jt=S.mipmaps,Bt=S.isVideoTexture!==!0,se=bt.__version===void 0||Q===!0,L=Y.dataReady,lt=P(S,nt);if(S.isDepthTexture)Lt=M(S.format===Ei,S.type),se&&(Bt?e.texStorage2D(a.TEXTURE_2D,1,Lt,nt.width,nt.height):e.texImage2D(a.TEXTURE_2D,0,Lt,nt.width,nt.height,0,pt,Rt,null));else if(S.isDataTexture)if(jt.length>0){Bt&&se&&e.texStorage2D(a.TEXTURE_2D,lt,Lt,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)mt=jt[X],Bt?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,Rt,mt.data):e.texImage2D(a.TEXTURE_2D,X,Lt,mt.width,mt.height,0,pt,Rt,mt.data);S.generateMipmaps=!1}else Bt?(se&&e.texStorage2D(a.TEXTURE_2D,lt,Lt,nt.width,nt.height),L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,nt.width,nt.height,pt,Rt,nt.data)):e.texImage2D(a.TEXTURE_2D,0,Lt,nt.width,nt.height,0,pt,Rt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&se&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,Lt,jt[0].width,jt[0].height,nt.depth);for(let X=0,J=jt.length;X<J;X++)if(mt=jt[X],S.format!==Ze)if(pt!==null)if(Bt){if(L)if(S.layerUpdates.size>0){const ut=Br(mt.width,mt.height,S.format,S.type);for(const ht of S.layerUpdates){const Nt=mt.data.subarray(ht*ut/mt.data.BYTES_PER_ELEMENT,(ht+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,ht,mt.width,mt.height,1,pt,Nt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,nt.depth,pt,mt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,X,Lt,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,X,0,0,0,mt.width,mt.height,nt.depth,pt,Rt,mt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,X,Lt,mt.width,mt.height,nt.depth,0,pt,Rt,mt.data)}else{Bt&&se&&e.texStorage2D(a.TEXTURE_2D,lt,Lt,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)mt=jt[X],S.format!==Ze?pt!==null?Bt?L&&e.compressedTexSubImage2D(a.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(a.TEXTURE_2D,X,Lt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,mt.width,mt.height,pt,Rt,mt.data):e.texImage2D(a.TEXTURE_2D,X,Lt,mt.width,mt.height,0,pt,Rt,mt.data)}else if(S.isDataArrayTexture)if(Bt){if(se&&e.texStorage3D(a.TEXTURE_2D_ARRAY,lt,Lt,nt.width,nt.height,nt.depth),L)if(S.layerUpdates.size>0){const X=Br(nt.width,nt.height,S.format,S.type);for(const J of S.layerUpdates){const ut=nt.data.subarray(J*X/nt.data.BYTES_PER_ELEMENT,(J+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,pt,Rt,ut)}S.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Rt,nt.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Lt,nt.width,nt.height,nt.depth,0,pt,Rt,nt.data);else if(S.isData3DTexture)Bt?(se&&e.texStorage3D(a.TEXTURE_3D,lt,Lt,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Rt,nt.data)):e.texImage3D(a.TEXTURE_3D,0,Lt,nt.width,nt.height,nt.depth,0,pt,Rt,nt.data);else if(S.isFramebufferTexture){if(se)if(Bt)e.texStorage2D(a.TEXTURE_2D,lt,Lt,nt.width,nt.height);else{let X=nt.width,J=nt.height;for(let ut=0;ut<lt;ut++)e.texImage2D(a.TEXTURE_2D,ut,Lt,X,J,0,pt,Rt,null),X>>=1,J>>=1}}else if(jt.length>0){if(Bt&&se){const X=At(jt[0]);e.texStorage2D(a.TEXTURE_2D,lt,Lt,X.width,X.height)}for(let X=0,J=jt.length;X<J;X++)mt=jt[X],Bt?L&&e.texSubImage2D(a.TEXTURE_2D,X,0,0,pt,Rt,mt):e.texImage2D(a.TEXTURE_2D,X,Lt,pt,Rt,mt);S.generateMipmaps=!1}else if(Bt){if(se){const X=At(nt);e.texStorage2D(a.TEXTURE_2D,lt,Lt,X.width,X.height)}L&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,Rt,nt)}else e.texImage2D(a.TEXTURE_2D,0,Lt,pt,Rt,nt);m(S)&&p(K),bt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function et(A,S,B){if(S.image.length!==6)return;const K=Qt(A,S),Q=S.source;e.bindTexture(a.TEXTURE_CUBE_MAP,A.__webglTexture,a.TEXTURE0+B);const Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(a.TEXTURE0+B);const bt=Yt.getPrimaries(Yt.workingColorSpace),ct=S.colorSpace===fn?null:Yt.getPrimaries(S.colorSpace),ft=S.colorSpace===fn||bt===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!qt&&!nt?pt[J]=v(S.image[J],!0,i.maxCubemapSize):pt[J]=nt?S.image[J].image:S.image[J],pt[J]=ee(S,pt[J]);const Rt=pt[0],Lt=s.convert(S.format,S.colorSpace),mt=s.convert(S.type),jt=_(S.internalFormat,Lt,mt,S.colorSpace),Bt=S.isVideoTexture!==!0,se=Y.__version===void 0||K===!0,L=Q.dataReady;let lt=P(S,Rt);zt(a.TEXTURE_CUBE_MAP,S);let X;if(qt){Bt&&se&&e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,Rt.width,Rt.height);for(let J=0;J<6;J++){X=pt[J].mipmaps;for(let ut=0;ut<X.length;ut++){const ht=X[ut];S.format!==Ze?Lt!==null?Bt?L&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Lt,ht.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,ht.width,ht.height,Lt,mt,ht.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,jt,ht.width,ht.height,0,Lt,mt,ht.data)}}}else{if(X=S.mipmaps,Bt&&se){X.length>0&&lt++;const J=At(pt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,lt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){Bt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,Lt,mt,pt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,pt[J].width,pt[J].height,0,Lt,mt,pt[J].data);for(let ut=0;ut<X.length;ut++){const Nt=X[ut].image[J].image;Bt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Nt.width,Nt.height,Lt,mt,Nt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,Nt.width,Nt.height,0,Lt,mt,Nt.data)}}else{Bt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,mt,pt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Lt,mt,pt[J]);for(let ut=0;ut<X.length;ut++){const ht=X[ut];Bt?L&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Lt,mt,ht.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,jt,Lt,mt,ht.image[J])}}}m(S)&&p(a.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function gt(A,S,B,K,Q,Y){const bt=s.convert(B.format,B.colorSpace),ct=s.convert(B.type),ft=_(B.internalFormat,bt,ct,B.colorSpace),qt=n.get(S),nt=n.get(B);if(nt.__renderTarget=S,!qt.__hasExternalTextures){const pt=Math.max(1,S.width>>Y),Rt=Math.max(1,S.height>>Y);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,ft,pt,Rt,S.depth,0,bt,ct,null):e.texImage2D(Q,Y,ft,pt,Rt,0,bt,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,A),Vt(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,K,Q,nt.__webglTexture,0,Ht(S)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,K,Q,nt.__webglTexture,Y),e.bindFramebuffer(a.FRAMEBUFFER,null)}function ot(A,S,B){if(a.bindRenderbuffer(a.RENDERBUFFER,A),S.depthBuffer){const K=S.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=M(S.stencilBuffer,Q),bt=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Ht(S);Vt(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,Y,S.width,S.height):B?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,Y,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,Y,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,bt,a.RENDERBUFFER,A)}else{const K=S.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],bt=s.convert(Y.format,Y.colorSpace),ct=s.convert(Y.type),ft=_(Y.internalFormat,bt,ct,Y.colorSpace),qt=Ht(S);B&&Vt(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,qt,ft,S.width,S.height):Vt(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,qt,ft,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,ft,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function yt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const Q=K.__webglTexture,Y=Ht(S);if(S.depthTexture.format===vi)Vt(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Ei)Vt(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,Y):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Tt(A){const S=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=K}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");yt(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=a.createRenderbuffer(),ot(S.__webglDepthbuffer[K],A,!1);else{const Q=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[K];a.bindRenderbuffer(a.RENDERBUFFER,Y),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),ot(S.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,Q)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Ot(A,S,B){const K=n.get(A);S!==void 0&&gt(K.__webglFramebuffer,A,A.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),B!==void 0&&Tt(A)}function Ct(A){const S=A.texture,B=n.get(A),K=n.get(S);A.addEventListener("dispose",C);const Q=A.textures,Y=A.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(K.__webglTexture===void 0&&(K.__webglTexture=a.createTexture()),K.__version=S.version,r.memory.textures++),Y){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let ft=0;ft<S.mipmaps.length;ft++)B.__webglFramebuffer[ct][ft]=a.createFramebuffer()}else B.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)B.__webglFramebuffer[ct]=a.createFramebuffer()}else B.__webglFramebuffer=a.createFramebuffer();if(bt)for(let ct=0,ft=Q.length;ct<ft;ct++){const qt=n.get(Q[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=a.createTexture(),r.memory.textures++)}if(A.samples>0&&Vt(A)===!1){B.__webglMultisampledFramebuffer=a.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const ft=Q[ct];B.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);const qt=s.convert(ft.format,ft.colorSpace),nt=s.convert(ft.type),pt=_(ft.internalFormat,qt,nt,ft.colorSpace,A.isXRRenderTarget===!0),Rt=Ht(A);a.renderbufferStorageMultisample(a.RENDERBUFFER,Rt,pt,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=a.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Y){e.bindTexture(a.TEXTURE_CUBE_MAP,K.__webglTexture),zt(a.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)gt(B.__webglFramebuffer[ct][ft],A,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else gt(B.__webglFramebuffer[ct],A,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ct=0,ft=Q.length;ct<ft;ct++){const qt=Q[ct],nt=n.get(qt);e.bindTexture(a.TEXTURE_2D,nt.__webglTexture),zt(a.TEXTURE_2D,qt),gt(B.__webglFramebuffer,A,qt,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,0),m(qt)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),zt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)gt(B.__webglFramebuffer[ft],A,S,a.COLOR_ATTACHMENT0,ct,ft);else gt(B.__webglFramebuffer,A,S,a.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}A.depthBuffer&&Tt(A)}function wt(A){const S=A.textures;for(let B=0,K=S.length;B<K;B++){const Q=S[B];if(m(Q)){const Y=y(A),bt=n.get(Q).__webglTexture;e.bindTexture(Y,bt),p(Y),e.unbindTexture()}}}const Xt=[],I=[];function Se(A){if(A.samples>0){if(Vt(A)===!1){const S=A.textures,B=A.width,K=A.height;let Q=a.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,bt=n.get(A),ct=S.length>1;if(ct)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(a.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,bt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);const qt=n.get(S[ft]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,qt,0)}a.blitFramebuffer(0,0,B,K,0,0,B,K,Q,a.NEAREST),l===!0&&(Xt.length=0,I.length=0,Xt.push(a.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Xt.push(Y),I.push(Y),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,I)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(a.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.RENDERBUFFER,bt.__webglColorRenderbuffer[ft]);const qt=n.get(S[ft]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,bt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ft,a.TEXTURE_2D,qt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function Ht(A){return Math.min(i.maxSamples,A.samples)}function Vt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(A){const S=r.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ee(A,S){const B=A.colorSpace,K=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ri&&B!==fn&&(Yt.getTransfer(B)===ne?(K!==Ze||Q!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function zp(a,t){function e(n,i=fn){let s;const r=Yt.getTransfer(i);if(n===Mn)return a.UNSIGNED_BYTE;if(n===bo)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return a.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return a.BYTE;if(n===ll)return a.SHORT;if(n===$i)return a.UNSIGNED_SHORT;if(n===So)return a.INT;if(n===Kn)return a.UNSIGNED_INT;if(n===gn)return a.FLOAT;if(n===qi)return a.HALF_FLOAT;if(n===hl)return a.ALPHA;if(n===dl)return a.RGB;if(n===Ze)return a.RGBA;if(n===ul)return a.LUMINANCE;if(n===fl)return a.LUMINANCE_ALPHA;if(n===vi)return a.DEPTH_COMPONENT;if(n===Ei)return a.DEPTH_STENCIL;if(n===pl)return a.RED;if(n===wo)return a.RED_INTEGER;if(n===ml)return a.RG;if(n===To)return a.RG_INTEGER;if(n===Ao)return a.RGBA_INTEGER;if(n===Ps||n===Ds||n===Ls||n===Is)if(r===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===$a)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===qa||n===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ja||n===qa)return r===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ya)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Ka||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ao||n===oo||n===ro||n===lo||n===co)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Za)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Us||n===ho||n===uo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Us)return r===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===fo||n===po||n===mo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Us)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}class Op extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bp={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hp=`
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

}`;class Vp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ae,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Nn({vertexShader:Gp,fragmentShader:Hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wp extends Pi{constructor(t,e){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new Vp,m=e.getContextAttributes();let p=null,y=null;const _=[],M=[],P=new $t;let T=null;const C=new Be;C.viewport=new pe;const D=new Be;D.viewport=new pe;const E=[C,D],x=new Op;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=_[q];return et===void 0&&(et=new wa,_[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=_[q];return et===void 0&&(et=new wa,_[q]=et),et.getGripSpace()},this.getHand=function(q){let et=_[q];return et===void 0&&(et=new wa,_[q]=et),et.getHandSpace()};function O(q){const et=M.indexOf(q.inputSource);if(et===-1)return;const gt=_[et];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||r),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function $(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",j);for(let q=0;q<_.length;q++){const et=M[q];et!==null&&(M[q]=null,_[q].disconnect(et))}R=null,k=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,y=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",$),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Ze,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,gt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ei:vi,gt=m.stencil?bi:Kn);const yt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(yt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Jn(u.textureWidth,u.textureHeight,{format:Ze,type:Mn,depthTexture:new Ll(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(q){for(let et=0;et<q.removed.length;et++){const gt=q.removed[et],ot=M.indexOf(gt);ot>=0&&(M[ot]=null,_[ot].disconnect(gt))}for(let et=0;et<q.added.length;et++){const gt=q.added[et];let ot=M.indexOf(gt);if(ot===-1){for(let Tt=0;Tt<_.length;Tt++)if(Tt>=M.length){M.push(gt),ot=Tt;break}else if(M[Tt]===null){M[Tt]=gt,ot=Tt;break}if(ot===-1)break}const yt=_[ot];yt&&yt.connect(gt)}}const W=new F,Z=new F;function G(q,et,gt){W.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);const ot=W.distanceTo(Z),yt=et.projectionMatrix.elements,Tt=gt.projectionMatrix.elements,Ot=yt[14]/(yt[10]-1),Ct=yt[14]/(yt[10]+1),wt=(yt[9]+1)/yt[5],Xt=(yt[9]-1)/yt[5],I=(yt[8]-1)/yt[0],Se=(Tt[8]+1)/Tt[0],Ht=Ot*I,Vt=Ot*Se,St=ot/(-I+Se),ee=St*-I;if(et.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ee),q.translateZ(St),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),yt[10]===-1)q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const At=Ot+St,A=Ct+St,S=Ht-ee,B=Vt+(ot-ee),K=wt*Ct/A*At,Q=Xt*Ct/A*At;q.projectionMatrix.makePerspective(S,B,K,Q,At,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function tt(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let et=q.near,gt=q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),x.near=D.near=C.near=et,x.far=D.far=C.far=gt,(R!==x.near||k!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,k=x.far),C.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,x.layers.mask=C.layers.mask|D.layers.mask;const ot=q.parent,yt=x.cameras;tt(x,ot);for(let Tt=0;Tt<yt.length;Tt++)tt(yt[Tt],ot);yt.length===2?G(x,C,D):x.projectionMatrix.copy(C.projectionMatrix),at(q,x,ot)};function at(q,et,gt){gt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=go*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let vt=null;function zt(q,et){if(h=et.getViewerPose(c||r),g=et,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;gt.length!==x.cameras.length&&(x.cameras.length=0,ot=!0);for(let Tt=0;Tt<gt.length;Tt++){const Ot=gt[Tt];let Ct=null;if(f!==null)Ct=f.getViewport(Ot);else{const Xt=d.getViewSubImage(u,Ot);Ct=Xt.viewport,Tt===0&&(t.setRenderTargetTextures(y,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(y))}let wt=E[Tt];wt===void 0&&(wt=new Be,wt.layers.enable(Tt),wt.viewport=new pe,E[Tt]=wt),wt.matrix.fromArray(Ot.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Ot.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Tt===0&&(x.matrix.copy(wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ot===!0&&x.cameras.push(wt)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Tt=d.getDepthInformation(gt[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,i.renderState)}}for(let gt=0;gt<_.length;gt++){const ot=M[gt],yt=_[gt];ot!==null&&yt!==void 0&&yt.update(ot,et,c||r)}vt&&vt(q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Qt=new Pl;Qt.setAnimationLoop(zt),this.setAnimationLoop=function(q){vt=q},this.dispose=function(){}}}const Hn=new sn,Xp=new ue;function $p(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Al(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,Hn.copy(M),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(Hn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jp(a,t,e,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const M=_.program;n.uniformBlockBinding(y,M)}function c(y,_){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));const P=_.program;n.updateUBOMapping(y,P);const T=t.render.frame;s[y.id]!==T&&(u(y),s[y.id]=T)}function h(y){const _=d();y.__bindingPointIndex=_;const M=a.createBuffer(),P=y.__size,T=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,P,T),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,_,M),M}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=i[y.id],M=y.uniforms,P=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,_);for(let T=0,C=M.length;T<C;T++){const D=Array.isArray(M[T])?M[T]:[M[T]];for(let E=0,x=D.length;E<x;E++){const R=D[E];if(f(R,T,E,P)===!0){const k=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let $=0;for(let j=0;j<O.length;j++){const W=O[j],Z=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,a.bufferSubData(a.UNIFORM_BUFFER,k+$,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,$),$+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,k,R.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(y,_,M,P){const T=y.value,C=_+"_"+M;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const D=P[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return P[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(y){const _=y.uniforms;let M=0;const P=16;for(let C=0,D=_.length;C<D;C++){const E=Array.isArray(_[C])?_[C]:[_[C]];for(let x=0,R=E.length;x<R;x++){const k=E[x],O=Array.isArray(k.value)?k.value:[k.value];for(let $=0,j=O.length;$<j;$++){const W=O[$],Z=v(W),G=M%P,tt=G%Z.boundary,at=G+tt;M+=tt,at!==0&&P-at<Z.storage&&(M+=P-at),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=Z.storage}}}const T=M%P;return T>0&&(M+=P-T),y.__size=M,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const M=r.indexOf(_.__bindingPointIndex);r.splice(M,1),a.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(const y in i)a.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class qp{constructor(t={}){const{canvas:e=Nc(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Ln,this.toneMappingExposure=1;const M=this;let P=!1,T=0,C=0,D=null,E=-1,x=null;const R=new pe,k=new pe;let O=null;const $=new Wt(0);let j=0,W=e.width,Z=e.height,G=1,tt=null,at=null;const vt=new pe(0,0,W,Z),zt=new pe(0,0,W,Z);let Qt=!1;const q=new Co;let et=!1,gt=!1;const ot=new ue,yt=new ue,Tt=new F,Ot=new pe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Xt(){return D===null?G:1}let I=n;function Se(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const U="webgl2";if(I=Se(U,b),I===null)throw Se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ht,Vt,St,ee,At,A,S,B,K,Q,Y,bt,ct,ft,qt,nt,pt,Rt,Lt,mt,jt,Bt,se,L;function lt(){Ht=new Ju(I),Ht.init(),Bt=new zp(I,Ht),Vt=new $u(I,Ht,t,Bt),St=new Np(I,Ht),Vt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),ee=new ef(I),At=new Mp,A=new Fp(I,Ht,St,At,Vt,Bt,ee),S=new qu(M),B=new Ku(M),K=new lh(I),se=new Wu(I,K),Q=new Qu(I,K,ee,se),Y=new sf(I,Q,K,ee),Lt=new nf(I,Vt,A),nt=new ju(At),bt=new xp(M,S,B,Ht,Vt,se,nt),ct=new $p(M,At),ft=new Sp,qt=new Cp(Ht),Rt=new Vu(M,S,B,St,Y,f,l),pt=new Ip(M,Y,Vt),L=new jp(I,ee,Vt,St),mt=new Xu(I,Ht,ee),jt=new tf(I,Ht,ee),ee.programs=bt.programs,M.capabilities=Vt,M.extensions=Ht,M.properties=At,M.renderLists=ft,M.shadowMap=pt,M.state=St,M.info=ee}lt();const X=new Wp(M,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(W,Z,!1))},this.getSize=function(b){return b.set(W,Z)},this.setSize=function(b,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,Z=U,e.width=Math.floor(b*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(b,U,H){W=b,Z=U,G=H,e.width=Math.floor(b*H),e.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,U,H,V){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,U,H,V),St.viewport(R.copy(vt).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(zt)},this.setScissor=function(b,U,H,V){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,U,H,V),St.scissor(k.copy(zt).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(b){St.setScissorTest(Qt=b)},this.setOpaqueSort=function(b){tt=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(b=!0,U=!0,H=!0){let V=0;if(b){let N=!1;if(D!==null){const it=D.texture.format;N=it===Ao||it===To||it===wo}if(N){const it=D.texture.type,dt=it===Mn||it===Kn||it===$i||it===bi||it===bo||it===Eo,_t=Rt.getClearColor(),xt=Rt.getClearAlpha(),Ut=_t.r,kt=_t.g,Mt=_t.b;dt?(g[0]=Ut,g[1]=kt,g[2]=Mt,g[3]=xt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ut,v[1]=kt,v[2]=Mt,v[3]=xt,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),ft.dispose(),qt.dispose(),At.dispose(),S.dispose(),B.dispose(),Y.dispose(),se.dispose(),L.dispose(),bt.dispose(),X.dispose(),X.removeEventListener("sessionstart",No),X.removeEventListener("sessionend",ko),kn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=ee.autoReset,U=pt.enabled,H=pt.autoUpdate,V=pt.needsUpdate,N=pt.type;lt(),ee.autoReset=b,pt.enabled=U,pt.autoUpdate=H,pt.needsUpdate=V,pt.type=N}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){const U=b.target;U.removeEventListener("dispose",Nt),fe(U)}function fe(b){be(b),At.remove(b)}function be(b){const U=At.get(b).programs;U!==void 0&&(U.forEach(function(H){bt.releaseProgram(H)}),b.isShaderMaterial&&bt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,V,N,it){U===null&&(U=Ct);const dt=N.isMesh&&N.matrixWorld.determinant()<0,_t=Wl(b,U,H,V,N);St.setMaterial(V,dt);let xt=H.index,Ut=1;if(V.wireframe===!0){if(xt=Q.getWireframeAttribute(H),xt===void 0)return;Ut=2}const kt=H.drawRange,Mt=H.attributes.position;let Zt=kt.start*Ut,ae=(kt.start+kt.count)*Ut;it!==null&&(Zt=Math.max(Zt,it.start*Ut),ae=Math.min(ae,(it.start+it.count)*Ut)),xt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,xt.count)):Mt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,Mt.count));const ce=ae-Zt;if(ce<0||ce===1/0)return;se.setup(N,V,_t,H,xt);let Re,Kt=mt;if(xt!==null&&(Re=K.get(xt),Kt=jt,Kt.setIndex(Re)),N.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*Xt()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(N.isLine){let Et=V.linewidth;Et===void 0&&(Et=1),St.setLineWidth(Et*Xt()),N.isLineSegments?Kt.setMode(I.LINES):N.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else N.isPoints?Kt.setMode(I.POINTS):N.isSprite&&Kt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,on=N._multiDrawCounts,Jt=N._multiDrawCount,We=xt?K.get(xt).bytesPerElement:1,ti=At.get(V).currentProgram.getUniforms();for(let Ie=0;Ie<Jt;Ie++)ti.setValue(I,"_gl_DrawID",Ie),Kt.render(Et[Ie]/We,on[Ie])}else if(N.isInstancedMesh)Kt.renderInstances(Zt,ce,N.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,on=Math.min(H.instanceCount,Et);Kt.renderInstances(Zt,ce,on)}else Kt.render(Zt,ce)};function te(b,U,H){b.transparent===!0&&b.side===oe&&b.forceSinglePass===!1?(b.side=Le,b.needsUpdate=!0,ts(b,U,H),b.side=Un,b.needsUpdate=!0,ts(b,U,H),b.side=oe):ts(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),p=qt.get(H),p.init(U),_.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==H&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const _t=it[dt];te(_t,H,N),V.add(_t)}else te(it,H,N),V.add(it)}),_.pop(),p=null,V},this.compileAsync=function(b,U,H=null){const V=this.compile(b,U,H);return new Promise(N=>{function it(){if(V.forEach(function(dt){At.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){N(b);return}setTimeout(it,10)}Ht.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Ve=null;function an(b){Ve&&Ve(b)}function No(){kn.stop()}function ko(){kn.start()}const kn=new Pl;kn.setAnimationLoop(an),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(b){Ve=b,X.setAnimationLoop(b),b===null?kn.stop():kn.start()},X.addEventListener("sessionstart",No),X.addEventListener("sessionend",ko),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,U,D),p=qt.get(b,_.length),p.init(U),_.push(p),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(yt),gt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,gt),m=ft.get(b,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&Ys(it,U,-1/0,M.sortObjects)}Ys(b,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(tt,at),wt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,wt&&Rt.addToRenderList(m,b),this.info.render.frame++,et===!0&&nt.beginShadows();const H=p.state.shadowsArray;pt.render(H,b,U),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const it=U.cameras;if(N.length>0)for(let dt=0,_t=it.length;dt<_t;dt++){const xt=it[dt];zo(V,N,b,xt)}wt&&Rt.render(b);for(let dt=0,_t=it.length;dt<_t;dt++){const xt=it[dt];Fo(m,b,xt,xt.viewport)}}else N.length>0&&zo(V,N,b,U),wt&&Rt.render(b),Fo(m,b,U);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(M,b,U),se.resetDefaultState(),E=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&nt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ys(b,U,H,V){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){V&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(yt);const dt=Y.update(b),_t=b.material;_t.visible&&m.push(b,dt,_t,H,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const dt=Y.update(b),_t=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ot.copy(dt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(yt)),Array.isArray(_t)){const xt=dt.groups;for(let Ut=0,kt=xt.length;Ut<kt;Ut++){const Mt=xt[Ut],Zt=_t[Mt.materialIndex];Zt&&Zt.visible&&m.push(b,dt,Zt,H,Ot.z,Mt)}}else _t.visible&&m.push(b,dt,_t,H,Ot.z,null)}}const it=b.children;for(let dt=0,_t=it.length;dt<_t;dt++)Ys(it[dt],U,H,V)}function Fo(b,U,H,V){const N=b.opaque,it=b.transmissive,dt=b.transparent;p.setupLightsView(H),et===!0&&nt.setGlobalState(M.clippingPlanes,H),V&&St.viewport(R.copy(V)),N.length>0&&Qi(N,U,H),it.length>0&&Qi(it,U,H),dt.length>0&&Qi(dt,U,H),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function zo(b,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Jn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?qi:Mn,minFilter:Pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const it=p.state.transmissionRenderTarget[V.id],dt=V.viewport||R;it.setSize(dt.z,dt.w);const _t=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor($),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),wt&&Rt.render(H);const xt=M.toneMapping;M.toneMapping=Ln;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&nt.setGlobalState(M.clippingPlanes,V),Qi(b,H,V),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,Zt=U.length;Mt<Zt;Mt++){const ae=U[Mt],ce=ae.object,Re=ae.geometry,Kt=ae.material,Et=ae.group;if(Kt.side===oe&&ce.layers.test(V.layers)){const on=Kt.side;Kt.side=Le,Kt.needsUpdate=!0,Oo(ce,H,V,Re,Kt,Et),Kt.side=on,Kt.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}M.setRenderTarget(_t),M.setClearColor($,j),Ut!==void 0&&(V.viewport=Ut),M.toneMapping=xt}function Qi(b,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,it=b.length;N<it;N++){const dt=b[N],_t=dt.object,xt=dt.geometry,Ut=V===null?dt.material:V,kt=dt.group;_t.layers.test(H.layers)&&Oo(_t,U,H,xt,Ut,kt)}}function Oo(b,U,H,V,N,it){b.onBeforeRender(M,U,H,V,N,it),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(M,U,H,V,b,it),N.transparent===!0&&N.side===oe&&N.forceSinglePass===!1?(N.side=Le,N.needsUpdate=!0,M.renderBufferDirect(H,U,V,N,b,it),N.side=Un,N.needsUpdate=!0,M.renderBufferDirect(H,U,V,N,b,it),N.side=oe):M.renderBufferDirect(H,U,V,N,b,it),b.onAfterRender(M,U,H,V,N,it)}function ts(b,U,H){U.isScene!==!0&&(U=Ct);const V=At.get(b),N=p.state.lights,it=p.state.shadowsArray,dt=N.state.version,_t=bt.getParameters(b,N.state,it,U,H),xt=bt.getProgramCacheKey(_t);let Ut=V.programs;V.environment=b.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(b.isMeshStandardMaterial?B:S).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Nt),Ut=new Map,V.programs=Ut);let kt=Ut.get(xt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===dt)return Go(b,_t),kt}else _t.uniforms=bt.getUniforms(b),b.onBeforeCompile(_t,M),kt=bt.acquireProgram(_t,xt),Ut.set(xt,kt),V.uniforms=_t.uniforms;const Mt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Mt.clippingPlanes=nt.uniform),Go(b,_t),V.needsLights=$l(b),V.lightsStateVersion=dt,V.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function Bo(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Ns.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Go(b,U){const H=At.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Wl(b,U,H,V,N){U.isScene!==!0&&(U=Ct),A.resetTextureUnits();const it=U.fog,dt=V.isMeshStandardMaterial?U.environment:null,_t=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ri,xt=(V.isMeshStandardMaterial?B:S).get(V.envMap||dt),Ut=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color;let ce=Ln;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ce=M.toneMapping);const Re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=Re!==void 0?Re.length:0,Et=At.get(V),on=p.state.lights;if(et===!0&&(gt===!0||b!==x)){const ze=b===x&&V.id===E;nt.setState(V,b,ze)}let Jt=!1;V.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==on.state.version||Et.outputColorSpace!==_t||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==xt||V.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Ut||Et.vertexTangents!==kt||Et.morphTargets!==Mt||Et.morphNormals!==Zt||Et.morphColors!==ae||Et.toneMapping!==ce||Et.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,Et.__version=V.version);let We=Et.currentProgram;Jt===!0&&(We=ts(V,U,N));let ti=!1,Ie=!1,Ui=!1;const he=We.getUniforms(),Je=Et.uniforms;if(St.useProgram(We.program)&&(ti=!0,Ie=!0,Ui=!0),V.id!==E&&(E=V.id,Ie=!0),ti||x!==b){St.buffers.depth.getReversed()?(ot.copy(b.projectionMatrix),Fc(ot),zc(ot),he.setValue(I,"projectionMatrix",ot)):he.setValue(I,"projectionMatrix",b.projectionMatrix),he.setValue(I,"viewMatrix",b.matrixWorldInverse);const yn=he.map.cameraPosition;yn!==void 0&&yn.setValue(I,Tt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&he.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Ie=!0,Ui=!0)}if(N.isSkinnedMesh){he.setOptional(I,N,"bindMatrix"),he.setOptional(I,N,"bindMatrixInverse");const ze=N.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),he.setValue(I,"boneTexture",ze.boneTexture,A))}N.isBatchedMesh&&(he.setOptional(I,N,"batchingTexture"),he.setValue(I,"batchingTexture",N._matricesTexture,A),he.setOptional(I,N,"batchingIdTexture"),he.setValue(I,"batchingIdTexture",N._indirectTexture,A),he.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(I,"batchingColorTexture",N._colorsTexture,A));const Ni=H.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Lt.update(N,H,We),(Ie||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,he.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Je.envMap.value=xt,Je.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Je.envMapIntensity.value=U.environmentIntensity),Ie&&(he.setValue(I,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&Xl(Je,Ui),it&&V.fog===!0&&ct.refreshFogUniforms(Je,it),ct.refreshMaterialUniforms(Je,V,G,Z,p.state.transmissionRenderTarget[b.id]),Ns.upload(I,Bo(Et),Je,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ns.upload(I,Bo(Et),Je,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&he.setValue(I,"center",N.center),he.setValue(I,"modelViewMatrix",N.modelViewMatrix),he.setValue(I,"normalMatrix",N.normalMatrix),he.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const ze=V.uniformsGroups;for(let yn=0,Sn=ze.length;yn<Sn;yn++){const Ho=ze[yn];L.update(Ho,We),L.bind(Ho,We)}}return We}function Xl(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function $l(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,U,H){At.get(b.texture).__webglTexture=U,At.get(b.depthTexture).__webglTexture=H;const V=At.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const H=At.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,H=0){D=b,T=U,C=H;let V=!0,N=null,it=!1,dt=!1;if(b){const xt=At.get(b);if(xt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(xt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(xt.__hasExternalTextures)A.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Mt=b.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&At.has(Mt)&&(b.width!==Mt.image.width||b.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);const kt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][H]:N=kt[U],it=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?N=At.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[H]:N=kt,R.copy(b.viewport),k.copy(b.scissor),O=b.scissorTest}else R.copy(vt).multiplyScalar(G).floor(),k.copy(zt).multiplyScalar(G).floor(),O=Qt;if(St.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&St.drawBuffers(b,N),St.viewport(R),St.scissor(k),St.setScissorTest(O),it){const xt=At.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,H)}else if(dt){const xt=At.get(b.texture),Ut=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.__webglTexture,H||0,Ut)}E=-1},this.readRenderTargetPixels=function(b,U,H,V,N,it,dt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){St.bindFramebuffer(I.FRAMEBUFFER,_t);try{const xt=b.texture,Ut=xt.format,kt=xt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-V&&H>=0&&H<=b.height-N&&I.readPixels(U,H,V,N,Bt.convert(Ut),Bt.convert(kt),it)}finally{const xt=D!==null?At.get(D).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,V,N,it,dt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){const xt=b.texture,Ut=xt.format,kt=xt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-V&&H>=0&&H<=b.height-N){St.bindFramebuffer(I.FRAMEBUFFER,_t);const Mt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Mt),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),I.readPixels(U,H,V,N,Bt.convert(Ut),Bt.convert(kt),0);const Zt=D!==null?At.get(D).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Zt);const ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kc(I,ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Mt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(Mt),I.deleteSync(ae),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,H=0){b.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-H),N=Math.floor(b.image.width*V),it=Math.floor(b.image.height*V),dt=U!==null?U.x:0,_t=U!==null?U.y:0;A.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,dt,_t,N,it),St.unbindTexture()},this.copyTextureToTexture=function(b,U,H=null,V=null,N=0){b.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let it,dt,_t,xt,Ut,kt,Mt,Zt,ae;const ce=b.isCompressedTexture?b.mipmaps[N]:b.image;H!==null?(it=H.max.x-H.min.x,dt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,xt=H.min.x,Ut=H.min.y,kt=H.isBox3?H.min.z:0):(it=ce.width,dt=ce.height,_t=ce.depth||1,xt=0,Ut=0,kt=0),V!==null?(Mt=V.x,Zt=V.y,ae=V.z):(Mt=0,Zt=0,ae=0);const Re=Bt.convert(U.format),Kt=Bt.convert(U.type);let Et;U.isData3DTexture?(A.setTexture3D(U,0),Et=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Et=I.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const on=I.getParameter(I.UNPACK_ROW_LENGTH),Jt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),We=I.getParameter(I.UNPACK_SKIP_PIXELS),ti=I.getParameter(I.UNPACK_SKIP_ROWS),Ie=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);const Ui=b.isDataArrayTexture||b.isData3DTexture,he=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Je=At.get(b),Ni=At.get(U),ze=At.get(Je.__renderTarget),yn=At.get(Ni.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,ze.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Sn=0;Sn<_t;Sn++)Ui&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(b).__webglTexture,N,kt+Sn),b.isDepthTexture?(he&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(U).__webglTexture,N,ae+Sn),I.blitFramebuffer(xt,Ut,it,dt,Mt,Zt,it,dt,I.DEPTH_BUFFER_BIT,I.NEAREST)):he?I.copyTexSubImage3D(Et,N,Mt,Zt,ae+Sn,xt,Ut,it,dt):I.copyTexSubImage2D(Et,N,Mt,Zt,ae+Sn,xt,Ut,it,dt);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Et,N,Mt,Zt,ae,it,dt,_t,Re,Kt,ce.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Et,N,Mt,Zt,ae,it,dt,_t,Re,ce.data):I.texSubImage3D(Et,N,Mt,Zt,ae,it,dt,_t,Re,Kt,ce):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,Mt,Zt,it,dt,Re,Kt,ce.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,Mt,Zt,ce.width,ce.height,Re,ce.data):I.texSubImage2D(I.TEXTURE_2D,N,Mt,Zt,it,dt,Re,Kt,ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,on),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,ti),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie),N===0&&U.generateMipmaps&&I.generateMipmap(Et),St.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,V=null,N=0){return b.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,H,V,N)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,St.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Wi{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Wi(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yp extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fl extends Di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zs=new F,Os=new F,Gr=new ue,Gi=new Sl,Ss=new $s,Ta=new F,Hr=new F;class Aa extends ye{constructor(t=new Ce,e=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)zs.fromBufferAttribute(e,i-1),Os.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zs.distanceTo(Os);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;Gr.copy(i).invert(),Gi.copy(t.ray).applyMatrix4(Gr);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),y=h.getX(v+1),_=bs(this,t,Gi,l,p,y);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=bs(this,t,Gi,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=bs(this,t,Gi,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=bs(this,t,Gi,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bs(a,t,e,n,i,s){const r=a.geometry.attributes.position;if(zs.fromBufferAttribute(r,i),Os.fromBufferAttribute(r,s),e.distanceSqToSegment(zs,Os,Ta,Hr)>n)return;Ta.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(Ta);if(!(l<t.near||l>t.far))return{distance:l,point:Hr.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}class Zp extends Ae{constructor(t,e,n,i,s,r,o,l,c){super(t,e,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qs extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new F,h=new $t;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class It extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function y(){const M=new F,P=new F;let T=0;const C=(e-t)/n;for(let D=0;D<=s;D++){const E=[],x=D/s,R=x*(e-t)+t;for(let k=0;k<=i;k++){const O=k/i,$=O*l+o,j=Math.sin($),W=Math.cos($);P.x=R*j,P.y=-x*n+m,P.z=R*W,d.push(P.x,P.y,P.z),M.set(j,C,W).normalize(),u.push(M.x,M.y,M.z),f.push(O,1-x),E.push(g++)}v.push(E)}for(let D=0;D<i;D++)for(let E=0;E<s;E++){const x=v[E][D],R=v[E+1][D],k=v[E+1][D+1],O=v[E][D+1];(t>0||E!==0)&&(h.push(x,R,O),T+=3),(e>0||E!==s-1)&&(h.push(R,k,O),T+=3)}c.addGroup(p,T,0),p+=T}function _(M){const P=g,T=new $t,C=new F;let D=0;const E=M===!0?t:e,x=M===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let k=0;k<=i;k++){const $=k/i*l+o,j=Math.cos($),W=Math.sin($);C.x=E*W,C.y=m*x,C.z=E*j,d.push(C.x,C.y,C.z),u.push(0,x,0),T.x=j*.5+.5,T.y=W*.5*x+.5,f.push(T.x,T.y),g++}for(let k=0;k<i;k++){const O=P+k,$=R+k;M===!0?h.push($,$+1,O):h.push($+1,$,O),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Me extends It{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Me(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];o(i),c(n),h(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new F,M=new F,P=new F;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],M),f(e[T+2],P),l(_,M,P,y)}function l(y,_,M,P){const T=P+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const E=y.clone().lerp(M,D/T),x=_.clone().lerp(M,D/T),R=T-D;for(let k=0;k<=R;k++)k===0&&D===T?C[D][k]=E:C[D][k]=E.clone().lerp(x,k/R)}for(let D=0;D<T;D++)for(let E=0;E<2*(T-D)-1;E++){const x=Math.floor(E/2);E%2===0?(u(C[D][x+1]),u(C[D+1][x]),u(C[D][x])):(u(C[D][x+1]),u(C[D+1][x+1]),u(C[D+1][x]))}}function c(y){const _=new F;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(y),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function h(){const y=new F;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const M=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;r.push(M,1-P)}g(),d()}function d(){for(let y=0;y<r.length;y+=6){const _=r[y+0],M=r[y+2],P=r[y+4],T=Math.max(_,M,P),C=Math.min(_,M,P);T>.9&&C<.1&&(_<.2&&(r[y+0]+=1),M<.2&&(r[y+2]+=1),P<.2&&(r[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,_){const M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){const y=new F,_=new F,M=new F,P=new F,T=new $t,C=new $t,D=new $t;for(let E=0,x=0;E<s.length;E+=9,x+=6){y.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),T.set(r[x+0],r[x+1]),C.set(r[x+2],r[x+3]),D.set(r[x+4],r[x+5]),P.copy(y).add(_).add(M).divideScalar(3);const R=m(P);v(T,x+0,y,R),v(C,x+2,_,R),v(D,x+4,M,R)}}function v(y,_,M,P){P<0&&y.x===1&&(r[_]=y.x-1),M.x===0&&M.z===0&&(r[_]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.vertices,t.indices,t.radius,t.details)}}class Qn extends Po{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qn(t.radius,t.detail)}}class Ti extends Ce{constructor(t=.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new F,g=new $t;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,_=y,M=y+n+1,P=y+n+2,T=y+1;o.push(_,M,T),o.push(M,P,T)}}this.setIndex(o),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Do extends Ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let M=0;p===0&&r===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const T=P/e;d.x=-t*Math.cos(i+T*s)*Math.sin(r+_*o),d.y=t*Math.cos(r+_*o),d.z=t*Math.sin(i+T*s)*Math.sin(r+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+M,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=h[p][y+1],M=h[p][y],P=h[p+1][y],T=h[p+1][y+1];(p!==0||r>0)&&f.push(_,M,T),(p!==n-1||l<Math.PI)&&f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ii extends Ce{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class re extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zl extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kp extends zl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ca=new ue,Vr=new F,Wr=new F;class Jp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vr.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vr),Wr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wr),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Qp extends Jp{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xr extends zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);const In=160,Ai=In/2,_o=.55,xo=2,Ra=1,Bs=4,Es=5,tm=600,Ol=4,em="lego_ninjago_spinjitzu_surge_save_v1",me={kai:{id:"kai",name:"凯 (Kai)",title:"烈焰火之忍者",element:"fire",initialSkill:"flame_slash",color:"#e63946",accentColor:"#ffb703",visorColor:"#1d1e22",weaponType:"katana",baseHp:120,baseSpeed:7.4,baseDamage:1.05,passiveName:"赤焰斗志",passiveDesc:"暴击率 +8%，火焰与连携爆伤提高 15%。",spinjitzuName:"烈焰旋风斩",spinjitzuDesc:"化作赤红火柱高速旋转，高频率切割并点燃周围全部敌人。"},jay:{id:"jay",name:"杰 (Jay)",title:"疾电雷之忍者",element:"lightning",initialSkill:"thunder_shuriken",color:"#2563eb",accentColor:"#fde047",visorColor:"#0f172a",weaponType:"nunchaku",baseHp:105,baseSpeed:8.1,baseDamage:1,passiveName:"疾电身法",passiveDesc:"基础移速 +10%，瞬步冷却缩短 15%。",spinjitzuName:"雷霆暴走旋风",spinjitzuDesc:"释放高移速蓝电旋风，碰撞敌人触发连锁落雷与感电麻痹。"},zane:{id:"zane",name:"赞 (Zane)",title:"极寒冰之忍者",element:"ice",initialSkill:"frost_shuriken",color:"#f1f5f9",accentColor:"#38bdf8",visorColor:"#0ea5e9",weaponType:"shuriken",baseHp:110,baseSpeed:7.3,baseDamage:1,passiveName:"钛合金核心",passiveDesc:"自带 35 点冰晶护盾，受冰冻敌人承受伤害提升 12%。",spinjitzuName:"极寒冰晶旋风",spinjitzuDesc:"掀起凛冬暴雪旋涡，大幅减速敌群并引发寒冰碎裂溅射。"},cole:{id:"cole",name:"寇 (Cole)",title:"磐石土之忍者",element:"earth",initialSkill:"earth_hammer",color:"#27272a",accentColor:"#f59e0b",visorColor:"#f97316",weaponType:"scythe",baseHp:150,baseSpeed:6.9,baseDamage:1.12,passiveName:"大地体魄",passiveDesc:"初始生命 +30，重击击退效果与近战范围 +15%。",spinjitzuName:"碎岩震荡旋风",spinjitzuDesc:"厚重黑金土石旋涡，强力震飞敌群并间歇爆发范围地震波。"},lloyd:{id:"lloyd",name:"劳埃德 (Lloyd)",title:"传奇绿色能量忍者",element:"energy",initialSkill:"green_orb",color:"#16a34a",accentColor:"#facc15",visorColor:"#14532d",weaponType:"dao",baseHp:125,baseSpeed:7.6,baseDamage:1.1,passiveName:"终极之子",passiveDesc:"全伤害 +10%，经验宝石吸取收益 +15%。",spinjitzuName:"黄金神龙旋风",spinjitzuDesc:"绿金能量龙卷环绕全身，高频轰击周围敌人并加速充能。"}},nm=[me.kai,me.jay,me.zane,me.cole,me.lloyd],ie={flame_slash:{id:"flame_slash",name:"烈焰斩",element:"fire",color:"#ff5722",iconLabel:"炎",description:"向前方扇形挥出炙热火刃，命中敌人附带持续灼烧。",lv5Name:"阳炎双极斩 [黄金终阶]",lv5Description:"360° 双重黄金烈焰剑气横扫全周，灼烧伤害翻倍并触发火焰冲击波。",baseCooldown:1.15,baseDamage:26,range:4.4,projectileCount:1,tag:"近战扇形 · 灼烧"},thunder_shuriken:{id:"thunder_shuriken",name:"雷电手里剑",element:"lightning",color:"#3b82f6",iconLabel:"雷",description:"朝最近敌人投掷高速雷电飞镖，附带感电并在敌群间弹射。",lv5Name:"天雷连锁阵 [黄金终阶]",lv5Description:"齐射多枚穿透黄金雷镖，每次命中额外劈落连锁天雷。",baseCooldown:.95,baseDamage:20,range:13.5,projectileCount:2,tag:"远程弹射 · 感电"},frost_shuriken:{id:"frost_shuriken",name:"寒冰飞镖",element:"ice",color:"#38bdf8",iconLabel:"冰",description:"发射散射寒冰星镖，命中降低敌人移速并触发寒霜标记。",lv5Name:"绝对零度星环 [黄金终阶]",lv5Description:"发射扇形黄金冰晶齐射，附带强力冰冻迟缓与碎冰范围溅射。",baseCooldown:1.05,baseDamage:19,range:12.5,projectileCount:3,tag:"散射控制 · 冰霜"},earth_hammer:{id:"earth_hammer",name:"大地重锤",element:"earth",color:"#d97706",iconLabel:"岩",description:"朝周围重砸引发范围地震波，击退敌群并造成高额钝击。",lv5Name:"崩山地震波 [黄金终阶]",lv5Description:"连续两段黄金震地冲击，范围扩大 45% 并震晕周围杂兵。",baseCooldown:1.75,baseDamage:36,range:4.8,projectileCount:1,tag:"范围重击 · 击退"},green_orb:{id:"green_orb",name:"绿能灵球",element:"energy",color:"#22c55e",iconLabel:"能",description:"生成环绕自身的绿能光球，自动穿透撞击附近敌群。",lv5Name:"神龙圣域卫星 [黄金终阶]",lv5Description:"5 颗高速旋转黄金能量灵球护体，接触即爆裂并发射追踪光矢。",baseCooldown:1.4,baseDamage:22,range:5.5,projectileCount:2,tag:"环绕护体 · 穿透"},cyclone_chain:{id:"cyclone_chain",name:"旋风锁链",element:"wind",color:"#10b981",iconLabel:"风",description:"挥舞高速疾风链刃清扫周围敌人，轻微牵引外围敌群。",lv5Name:"疾风龙卷涡流 [黄金终阶]",lv5Description:"形成超大范围黄金飓风刃环，将敌人向中心拉扯并高频切割。",baseCooldown:1.35,baseDamage:21,range:5.4,projectileCount:1,tag:"旋风聚怪 · 切割"},water_shield:{id:"water_shield",name:"水流护盾",element:"water",color:"#06b6d4",iconLabel:"水",description:"定期凝聚护盾值，护盾激活或刷新时爆发潮汐水波击退敌人。",lv5Name:"沧海潮汐壁垒 [黄金终阶]",lv5Description:"护盾上限与恢复翻倍，每次脉冲激起巨型黄金海浪震飞敌群。",baseCooldown:3,baseDamage:24,range:5,projectileCount:1,tag:"护盾回复 · 击退"},gold_kunai:{id:"gold_kunai",name:"黄金苦无",element:"gold",color:"#fbbf24",iconLabel:"金",description:"自动锁定高威胁目标射出高速苦无，拥有额外暴击倍率。",lv5Name:"大师神兵雨 [黄金终阶]",lv5Description:"高频连发 5 枚黄金苦无，暴击率 +25% 并穿透首位敌人。",baseCooldown:.72,baseDamage:20,range:14.5,projectileCount:2,tag:"自动锁敌 · 高暴"}},Bl=Object.values(ie),Ci={overload_blast:{id:"overload_blast",name:"过载爆炎",elements:["fire","lightning"],skillsHint:["flame_slash","thunder_shuriken"],color:"#ff6b35",description:"火元素与雷元素在敌人身上交汇时，立刻引爆高能范围爆炎！",cooldown:.65,baseDamage:56,radius:4.5},superconduct_storm:{id:"superconduct_storm",name:"超导霜雷",elements:["ice","lightning"],skillsHint:["frost_shuriken","thunder_shuriken"],color:"#60a5fa",description:"冰霜与雷电共振释放超导雷暴，重创范围敌群并附加深度麻痹。",cooldown:.75,baseDamage:50,radius:5},quake_pull:{id:"quake_pull",name:"聚怪震地",elements:["earth","wind"],skillsHint:["earth_hammer","cyclone_chain"],color:"#eab308",description:"疾风将周围敌人拖拽聚拢，随即引发沉重碎岩震爆。",cooldown:.9,baseDamage:62,radius:5.4},melt_steam:{id:"melt_steam",name:"融化蒸汽波",elements:["fire","ice"],skillsHint:["flame_slash","frost_shuriken"],color:"#fb7185",description:"极寒与烈焰交锋瞬间触发 1.8 倍融化爆击并扩散灼热蒸汽环。",cooldown:.7,baseDamage:60,radius:4.6},golden_barrage:{id:"golden_barrage",name:"黄金齐射",elements:["gold","energy"],skillsHint:["gold_kunai","green_orb"],color:"#fde047",description:"黄金苦无与绿能灵球共鸣，爆发一轮自动追踪的神龙黄金弹幕。",cooldown:.85,baseDamage:54,radius:6},tide_counter:{id:"tide_counter",name:"蓄浪反击",elements:["water","lightning"],skillsHint:["water_shield","thunder_shuriken"],color:"#22d3ee",description:"水流护盾吸收电涌能量，受击或刷新时释放感电海啸震荡波。",cooldown:.8,baseDamage:58,radius:5.5}},jn=Object.values(Ci),Lo={twin_echo:{id:"twin_echo",name:"双生回响卷轴",color:"#a855f7",description:"所有武器技能冷却缩减 12%，每层额外提高触发频率。",maxStacks:3},magnet_amp:{id:"magnet_amp",name:"聚宝磁力核心",color:"#38bdf8",description:"拾取经验块与 Studs 颗粒的磁吸半径扩大 40%。",maxStacks:3},wind_step:{id:"wind_step",name:"神行疾风步",color:"#34d399",description:"移动速度 +10%，瞬步（Shift/Space）冷却缩减 20%。",maxStacks:3},crit_art:{id:"crit_art",name:"黄金秘传剑意",color:"#facc15",description:"暴击率 +10%，暴击伤害额外 +20%。",maxStacks:3},elem_overload:{id:"elem_overload",name:"元素共鸣核心",color:"#f97316",description:"全元素伤害 +12%，且元素连携爆发伤害提升 25%。",maxStacks:3},shield_regen:{id:"shield_regen",name:"磐石护盾法阵",color:"#06b6d4",description:"护盾上限 +25，每秒自动恢复 2.5 点护盾。",maxStacks:3},spin_extend:{id:"spin_extend",name:"旋风永动秘诀",color:"#ec4899",description:"旋风术持续时间 +1.2 秒，且击杀充能效率 +20%。",maxStacks:3},reroll_blessing:{id:"reroll_blessing",name:"吴大师的赐福",color:"#eab308",description:"立刻获得 +2 次升级重随次数，并回复 35% 最大生命值。",maxStacks:3}},im=Object.values(Lo),_n={gold_titan:{id:"gold_titan",name:"黄金机械泰坦",subtitle:"第5格重装机甲援护",color:"#f59e0b",description:"定期空降黄金机甲踏地震荡，造成巨额范围伤害并吸引杂兵仇恨。",cooldown:11,duration:5.5},element_dragon:{id:"element_dragon",name:"四元素神龙",subtitle:"第5格空中巡航龙息",color:"#22c55e",description:"神龙绕场盘旋喷吐元素吐息，对沿途大群敌人施加多重元素状态。",cooldown:9.5,duration:5},bounty_barrage:{id:"bounty_barrage",name:"命运赏金号炮击",subtitle:"第5格浮空战舰轰炸",color:"#ef4444",description:"呼叫空艇覆盖轰炸玩家周围密集区域，留下高伤火焰弹坑。",cooldown:10,duration:3.5},spinjitzu_turret:{id:"spinjitzu_turret",name:"乐高旋转炮台",subtitle:"第5格自动火力矩阵",color:"#3b82f6",description:"在身侧部署积木旋转炮台，360° 高射速发射元素连射光弹。",cooldown:8.5,duration:6},wu_lantern:{id:"wu_lantern",name:"吴大师圣光灯笼",subtitle:"第5格守护与净化结界",color:"#fde047",description:"持续治疗与充能旋风术，并释放金色圣光脉冲震退周围敌群。",cooldown:10,duration:5}},Gl=Object.values(_n),Yn=[{id:"dojo_plaza",name:"旋风道场广场",subtitle:"安全起点 · 吴大师修道院",themeColor:"#f59e0b",groundColor:"#3f3b36",minX:-24,maxX:24,minZ:-24,maxZ:24,dangerLevel:1,description:"红墙金瓦的忍者修行中心，可在此稳住阵脚并向四周街区推进。"},{id:"sakura_alley",name:"樱花灯笼巷",subtitle:"北部街区 · 元素神坛所在",themeColor:"#f472b6",groundColor:"#312b38",minX:-80,maxX:80,minZ:-80,maxZ:-24,dangerLevel:2,description:"飘落樱瓣与赤红灯笼交织的古街，正北广场矗立着元素神坛。"},{id:"forge_quarter",name:"凯氏铁匠坊",subtitle:"西部街区 · 炽热熔炉所在",themeColor:"#ef4444",groundColor:"#382926",minX:-80,maxX:-24,minZ:-24,maxZ:24,dangerLevel:3,description:"火花四溅的锻造工坊区，被腐化的铁匠熔炉等待忍者净化。"},{id:"bell_courtyard",name:"翡翠钟楼台",subtitle:"东部街区 · 古钟守卫所在",themeColor:"#10b981",groundColor:"#253530",minX:24,maxX:80,minZ:-24,maxZ:24,dangerLevel:3,description:"青瓦碧树环绕的古刹高台，敲响翡翠古钟可召唤全队强力祝福。"},{id:"noodle_market",name:"陈大师面馆街",subtitle:"西南街区 · 补给镖车起点",themeColor:"#fb923c",groundColor:"#3a3026",minX:-80,maxX:0,minZ:24,maxZ:80,dangerLevel:2,description:"热气腾腾的霓虹夜市，需要护送陈大师补给车安全返回道场南门。"},{id:"ninjago_harbor",name:"幻影旧港湾",subtitle:"东南街区 · 港湾灯塔所在",themeColor:"#38bdf8",groundColor:"#22313f",minX:0,maxX:80,minZ:24,maxZ:80,dangerLevel:4,description:"海风呼啸的木栈道旧港，点亮灯塔能指引命运赏金号展开火力支援。"}],xi=[{id:"fac_altar",type:"altar_hold",name:"元素神坛净化",zoneId:"sakura_alley",zoneName:"樱花灯笼巷",x:0,z:-54,radius:7.5,target:12,duration:12,rewardDesc:"完成立刻全员回血 + 召唤援护补给卡",color:"#f472b6"},{id:"fac_cart",type:"escort_cart",name:"面条补给车护送",zoneId:"noodle_market",zoneName:"陈大师面馆街",x:-48,z:54,radius:7,target:100,duration:20,rewardDesc:"护送抵达道场南门，爆出大量 Studs 与经验块",color:"#fb923c"},{id:"fac_forge",type:"forge_purge",name:"铁匠熔炉净化",zoneId:"forge_quarter",zoneName:"凯氏铁匠坊",x:-54,z:2,radius:8,target:1,duration:30,rewardDesc:"击破熔炉守卫精英，永久强化武器伤害并掉落金币雨",color:"#ef4444"},{id:"fac_bell",type:"bell_guardian",name:"翡翠古钟充能",zoneId:"bell_courtyard",zoneName:"翡翠钟楼台",x:54,z:2,radius:7.5,target:10,duration:10,rewardDesc:"古钟鸣响震晕全场敌人，并解锁/升级第5格援护",color:"#10b981"},{id:"fac_beacon",type:"harbor_beacon",name:"旧港灯塔点火",zoneId:"ninjago_harbor",zoneName:"幻影旧港湾",x:48,z:54,radius:7.5,target:10,duration:10,rewardDesc:"点亮灯塔触发全屏赏金炮击清场并获得大量 Studs",color:"#38bdf8"}],Ke={boss_samukai:{kind:"boss_samukai",name:"萨穆凯 (Samukai)",title:"四臂骷髅将军",spawnTimeSec:180,baseHp:2600,speed:4.3,damage:24,radius:1.55,color:"#e2e8f0",accentColor:"#dc2626",skillsDesc:"四臂骨刃横扫、狂暴冲锋、召唤骷髅突击队"},boss_pythor:{kind:"boss_pythor",name:"派梭 (Pythor)",title:"蛇怪大将军",spawnTimeSec:360,baseHp:5600,speed:4.9,damage:32,radius:1.65,color:"#7c3aed",accentColor:"#a3e635",skillsDesc:"毒液扇形弹幕、隐身突袭与蛇怪大军围剿"},boss_garmadon:{kind:"boss_garmadon",name:"加满都魔王 (Lord Garmadon)",title:"暗影四臂霸主",spawnTimeSec:600,baseHp:11500,speed:5.1,damage:42,radius:1.95,color:"#18181b",accentColor:"#a855f7",skillsDesc:"暗影冲击波、四武器毁灭旋风与暗影精英召唤"}},nn={enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1},sm={standard:{name:"标准忍者",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1},hard:{name:"大师炼狱",enemyHpMult:1.45,enemyDamageMult:1.35,enemySpeedMult:1.12,spawnRateMult:1.25,studsMult:1.5},custom:{name:"自定义",enemyHpMult:1,enemyDamageMult:1,enemySpeedMult:1,spawnRateMult:1,studsMult:1}};function Zn(a,t){if(a!=="custom")return sm[a];const e=t??nn,n=Math.max(.5,Math.min(3,e.enemyHpMult)),i=Math.max(.5,Math.min(3,e.enemyDamageMult)),s=Math.max(.7,Math.min(1.8,e.enemySpeedMult)),r=Math.max(.5,Math.min(2.5,e.spawnRateMult)),o=n*.32+i*.3+s*.16+r*.22,l=Math.max(.5,Math.min(2.5,Number(o.toFixed(2))));return{name:"自定义",enemyHpMult:n,enemyDamageMult:i,enemySpeedMult:s,spawnRateMult:r,studsMult:l}}const tn={hp:{id:"hp",name:"铁骨体魄",description:"每级永久增加所有忍者初始最大生命值。",maxLevel:8,baseCost:60,costStep:50,bonusPerLevel:15,unit:"HP"},attack:{id:"attack",name:"黄金武器锻造",description:"每级永久提升全技能与连携伤害倍率。",maxLevel:8,baseCost:80,costStep:65,bonusPerLevel:6,unit:"%"},magnet:{id:"magnet",name:"旋风引力场",description:"每级永久扩大经验方块与 Studs 拾取半径。",maxLevel:6,baseCost:50,costStep:45,bonusPerLevel:.75,unit:"m"},speed:{id:"speed",name:"忍者疾行术",description:"每级永久提高基础移动速度。",maxLevel:6,baseCost:70,costStep:55,bonusPerLevel:4,unit:"%"},revive:{id:"revive",name:"吴大师的不屈契约",description:"每级提供 1 次局内免费原地复活并震退周围敌人。",maxLevel:2,baseCost:300,costStep:450,bonusPerLevel:1,unit:"次"}},am=Object.values(tn),Hl={sfxVolume:.7,bgmVolume:.45,showDamageNumbers:!0,screenShake:!0,cameraDistance:1,quality:"high",showTouchControls:"auto"},ws={studs:0,talents:{hp:0,attack:0,magnet:0,speed:0,revive:0},customDifficulty:{...nn},records:{boss_10m:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},endless:{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0}}};function Mo(a,t){const e=tn[a];return e.baseCost+t*e.costStep}const rt={C3:130.81,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},$r=[rt.E5,0,rt.G5,rt.E5,rt.D5,rt.C5,rt.D5,0,rt.A4,rt.C5,rt.D5,rt.E5,rt.G5,0,rt.E5,rt.D5,rt.C5,rt.D5,rt.E5,rt.G5,rt.A5,0,rt.G5,rt.E5,rt.D5,rt.E5,rt.C5,rt.A4,rt.G4,0,rt.A4,rt.C5],om=[rt.C3,0,0,0,rt.G3,0,0,0,rt.A3,0,0,0,rt.G3,0,rt.A3,0,rt.C3,0,0,0,rt.A3,0,0,0,rt.G3,0,0,0,rt.C3,0,rt.G3,0];class rm{constructor(){w(this,"ctx",null);w(this,"compressor",null);w(this,"sfxGain",null);w(this,"bgmGain",null);w(this,"noiseBuffer",null);w(this,"sfxVolume",.7);w(this,"bgmVolume",.45);w(this,"paused",!1);w(this,"bgmRunning",!1);w(this,"bgmTimerId",null);w(this,"bgmStep",0);w(this,"nextNoteTime",0);w(this,"lowHpWarningActive",!1);w(this,"lowHpTimerId",null);w(this,"lastSfxTime",{});w(this,"disposed",!1);w(this,"handleFirstInteraction",()=>{this.ensureContext()});typeof window<"u"&&(window.addEventListener("pointerdown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("keydown",this.handleFirstInteraction,{passive:!0}),window.addEventListener("touchstart",this.handleFirstInteraction,{passive:!0}))}applySettings(t){this.sfxVolume=Math.max(0,Math.min(1,t.sfxVolume)),this.bgmVolume=Math.max(0,Math.min(1,t.bgmVolume)),this.syncGains()}setPaused(t){this.paused=t,this.syncGains(),t?this.stopHeartbeatTimer():this.lowHpWarningActive&&this.startHeartbeatTimer()}setLowHpWarning(t){this.lowHpWarningActive!==t&&(this.lowHpWarningActive=t,t&&!this.paused&&!this.disposed?this.startHeartbeatTimer():this.stopHeartbeatTimer())}startBgm(){if(this.disposed||this.bgmRunning)return;this.bgmRunning=!0;const t=this.ensureContext();t&&(this.nextNoteTime=t.currentTime+.05),this.bgmTimerId=window.setInterval(()=>this.scheduleBgmLookahead(),50)}stopBgm(){this.bgmRunning=!1,this.bgmTimerId!==null&&(window.clearInterval(this.bgmTimerId),this.bgmTimerId=null)}playSfx(t){if(this.disposed||this.sfxVolume<=.005)return;const e=this.ensureContext();if(!e||!this.sfxGain)return;e.state==="suspended"&&e.resume();const n=performance.now(),i=this.getThrottleMs(t);if(i>0){const r=this.lastSfxTime[t]??0;if(n-r<i)return;this.lastSfxTime[t]=n}const s=e.currentTime;switch(t){case"brick_break":this.playBrickBreak(e,s);break;case"stud_pickup":this.playStudPickup(e,s);break;case"xp_pickup":this.playXpPickup(e,s);break;case"hit":this.playHit(e,s,!1);break;case"crit":this.playHit(e,s,!0);break;case"synergy":this.playSynergy(e,s);break;case"dash":this.playDash(e,s);break;case"spinjitzu":this.playSpinjitzu(e,s);break;case"levelup":this.playLevelUp(e,s);break;case"upgrade_pick":this.playUpgradePick(e,s);break;case"boss_spawn":this.playBossSpawn(e,s);break;case"facility_start":this.playFacilityStart(e,s);break;case"facility_done":this.playFacilityDone(e,s);break;case"hurt":this.playHurt(e,s);break;case"shield_hit":this.playShieldHit(e,s);break;case"revive":this.playRevive(e,s);break;case"victory":this.playVictory(e,s);break;case"gameover":this.playGameOver(e,s);break;case"ui_click":default:this.playUiClick(e,s);break}}dispose(){this.disposed=!0,this.lowHpWarningActive=!1,this.stopHeartbeatTimer(),this.stopBgm(),typeof window<"u"&&(window.removeEventListener("pointerdown",this.handleFirstInteraction),window.removeEventListener("keydown",this.handleFirstInteraction),window.removeEventListener("touchstart",this.handleFirstInteraction)),this.ctx&&(this.ctx.close(),this.ctx=null),this.compressor=null,this.sfxGain=null,this.bgmGain=null,this.noiseBuffer=null}ensureContext(){if(this.disposed)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.12,this.compressor.connect(this.ctx.destination),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.sfxGain.connect(this.compressor),this.bgmGain=this.ctx.createGain(),this.bgmGain.gain.value=this.getEffectiveBgmVolume(),this.bgmGain.connect(this.compressor),this.noiseBuffer=this.createNoiseBuffer(this.ctx)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}getEffectiveBgmVolume(){const t=this.paused?.28:1;return this.bgmVolume*.42*t}syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,t,.03),this.bgmGain&&this.bgmGain.gain.setTargetAtTime(this.getEffectiveBgmVolume(),t,.08)}createNoiseBuffer(t){const e=t.sampleRate,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;return n}getThrottleMs(t){switch(t){case"hit":return 42;case"crit":return 48;case"brick_break":return 45;case"xp_pickup":return 38;case"stud_pickup":return 45;default:return 0}}scheduleBgmLookahead(){if(!this.bgmRunning||this.disposed)return;const t=this.ctx;if(!t||t.state!=="running"||!this.bgmGain||this.bgmVolume<=.005)return;const e=.145,n=.18;for(this.nextNoteTime<t.currentTime&&(this.nextNoteTime=t.currentTime+.03);this.nextNoteTime<t.currentTime+n;)this.scheduleBgmStep(t,this.bgmStep,this.nextNoteTime),this.nextNoteTime+=e,this.bgmStep=(this.bgmStep+1)%$r.length}scheduleBgmStep(t,e,n){if(!this.bgmGain)return;const i=$r[e];i>0&&this.playPluckNote(t,this.bgmGain,i,n,.24,.26);const s=om[e];if(s>0){const o=t.createOscillator(),l=t.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n),l.gain.setValueAtTime(.001,n),l.gain.linearRampToValueAtTime(.22,n+.03),l.gain.exponentialRampToValueAtTime(.001,n+.55),o.connect(l),l.connect(this.bgmGain),o.start(n),o.stop(n+.58)}const r=e%8;r===0?this.playTaikoHit(t,this.bgmGain,n,.28,105,42):r===4?this.playTaikoHit(t,this.bgmGain,n,.18,92,46):(r===2||r===6)&&this.playWoodblock(t,this.bgmGain,n,r===2?780:940,.11)}playPluckNote(t,e,n,i,s,r){const o=t.createOscillator(),l=t.createOscillator(),c=t.createBiquadFilter(),h=t.createGain();o.type="triangle",o.frequency.setValueAtTime(n,i),l.type="sine",l.frequency.setValueAtTime(n*2,i),c.type="lowpass",c.frequency.setValueAtTime(n*4.5,i),c.frequency.exponentialRampToValueAtTime(n*1.4,i+s),h.gain.setValueAtTime(.001,i),h.gain.linearRampToValueAtTime(r,i+.01),h.gain.exponentialRampToValueAtTime(.001,i+s);const d=t.createGain();d.gain.value=.25,o.connect(c),l.connect(d),d.connect(c),c.connect(h),h.connect(e),o.start(i),l.start(i),o.stop(i+s+.02),l.stop(i+s+.02)}playTaikoHit(t,e,n,i,s,r){const o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(s,n),o.frequency.exponentialRampToValueAtTime(r,n+.14),l.gain.setValueAtTime(.001,n),l.gain.linearRampToValueAtTime(i,n+.008),l.gain.exponentialRampToValueAtTime(.001,n+.22),o.connect(l),l.connect(e),o.start(n),o.stop(n+.24)}playWoodblock(t,e,n,i,s){const r=t.createOscillator(),o=t.createGain();r.type="sine",r.frequency.setValueAtTime(i,n),r.frequency.exponentialRampToValueAtTime(i*.85,n+.045),o.gain.setValueAtTime(.001,n),o.gain.linearRampToValueAtTime(s,n+.003),o.gain.exponentialRampToValueAtTime(.001,n+.06),r.connect(o),o.connect(e),r.start(n),r.stop(n+.07)}playBrickBreak(t,e){if(!this.sfxGain)return;const n=[1180,1520,860];for(let i=0;i<n.length;i++){const s=i*.028,r=.92+Math.random()*.16,o=t.createOscillator(),l=t.createGain();o.type="square",o.frequency.setValueAtTime(n[i]*r,e+s),o.frequency.exponentialRampToValueAtTime(n[i]*.55*r,e+s+.045),l.gain.setValueAtTime(.11,e+s),l.gain.exponentialRampToValueAtTime(.001,e+s+.055),o.connect(l),l.connect(this.sfxGain),o.start(e+s),o.stop(e+s+.06)}this.playNoiseBurst(t,e,.07,2200,.12)}playStudPickup(t,e){if(!this.sfxGain)return;const n=.98+Math.random()*.05;this.playTone(t,this.sfxGain,"sine",1318.5*n,1318.5*n,e,.065,.16),this.playTone(t,this.sfxGain,"triangle",1760*n,1975.5*n,e+.04,.11,.14)}playXpPickup(t,e){if(!this.sfxGain)return;const n=.95+Math.random()*.12;this.playTone(t,this.sfxGain,"sine",784*n,1174*n,e,.07,.11)}playHit(t,e,n){if(!this.sfxGain)return;const i=.93+Math.random()*.14;n?(this.playTone(t,this.sfxGain,"sawtooth",620*i,1180*i,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",260*i,95,e,.08,.18)):this.playTone(t,this.sfxGain,"triangle",240*i,85,e,.065,.14)}playSynergy(t,e){if(!this.sfxGain)return;[rt.C5,rt.E5,rt.G5,rt.C6].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",i,i*1.03,e+s*.03,.24,.15)}),this.playNoiseBurst(t,e,.18,1200,.16)}playDash(t,e){this.sfxGain&&(this.playNoiseSweep(t,e,.16,1800,380,.22),this.playTone(t,this.sfxGain,"sine",420,180,e,.12,.12))}playSpinjitzu(t,e){if(!this.sfxGain)return;this.playNoiseSweep(t,e,.42,420,2200,.24),[rt.C5,rt.D5,rt.G5,rt.C6].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sawtooth",i,i*1.06,e+s*.05,.2,.11)})}playLevelUp(t,e){if(!this.sfxGain)return;[rt.C5,rt.D5,rt.E5,rt.G5,rt.A5,rt.C6].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",i,i,e+s*.055,.22,.16)})}playUpgradePick(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"triangle",rt.E5,rt.E5,e,.08,.18),this.playTone(t,this.sfxGain,"triangle",rt.A5,rt.C6,e+.055,.15,.18))}playBossSpawn(t,e){this.sfxGain&&(this.playTaikoHit(t,this.sfxGain,e,.45,130,38),this.playTaikoHit(t,this.sfxGain,e+.22,.48,120,36),this.playTone(t,this.sfxGain,"sawtooth",146.83,138.59,e+.1,.65,.18),this.playTone(t,this.sfxGain,"sawtooth",220,207.65,e+.1,.65,.14))}playFacilityStart(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",rt.D5,rt.G5,e,.2,.18),this.playTone(t,this.sfxGain,"triangle",rt.A5,rt.A5,e+.08,.22,.15))}playFacilityDone(t,e){if(!this.sfxGain)return;[523.25,783.99,1046.5,1567.98].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",i,i,e,.7-s*.1,.14/(s+1))})}playHurt(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sawtooth",180,52,e,.18,.28),this.playTone(t,this.sfxGain,"triangle",95,42,e,.2,.26),this.playNoiseBurst(t,e,.11,520,.2))}playShieldHit(t,e){this.sfxGain&&(this.playTone(t,this.sfxGain,"sine",640,920,e,.09,.16),this.playTone(t,this.sfxGain,"triangle",420,310,e+.02,.1,.12))}startHeartbeatTimer(){if(this.lowHpTimerId!==null||this.disposed)return;const t=()=>{if(this.disposed||this.paused||!this.lowHpWarningActive||this.sfxVolume<=.005)return;const e=this.ctx;if(!e||!this.sfxGain||e.state!=="running")return;const n=e.currentTime;this.playTone(e,this.sfxGain,"sine",62,42,n,.13,.13),this.playTone(e,this.sfxGain,"sine",56,38,n+.18,.15,.095)};t(),this.lowHpTimerId=window.setInterval(t,920)}stopHeartbeatTimer(){this.lowHpTimerId!==null&&(window.clearInterval(this.lowHpTimerId),this.lowHpTimerId=null)}playRevive(t,e){if(!this.sfxGain)return;[rt.C4,rt.G4,rt.C5,rt.E5,rt.G5].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"sine",i,i*1.02,e+s*.07,.4,.16)})}playVictory(t,e){if(!this.sfxGain)return;const n=[rt.C5,rt.E5,rt.G5,rt.A5,rt.G5,rt.C6];n.forEach((i,s)=>{if(!this.sfxGain)return;const r=s===n.length-1?.55:.16;this.playTone(t,this.sfxGain,"triangle",i,i,e+s*.11,r,.2)})}playGameOver(t,e){if(!this.sfxGain)return;[rt.E4,rt.D4,rt.C4,rt.A3].forEach((i,s)=>{this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",i,i*.97,e+s*.16,.35,.18)})}playUiClick(t,e){this.sfxGain&&this.playTone(t,this.sfxGain,"triangle",760,1140,e,.04,.12)}playTone(t,e,n,i,s,r,o,l){const c=t.createOscillator(),h=t.createGain();c.type=n,c.frequency.setValueAtTime(i,r),s!==i&&c.frequency.exponentialRampToValueAtTime(Math.max(20,s),r+o),h.gain.setValueAtTime(.001,r),h.gain.linearRampToValueAtTime(l,r+.006),h.gain.exponentialRampToValueAtTime(.001,r+o),c.connect(h),h.connect(e),c.start(r),c.stop(r+o+.02)}playNoiseBurst(t,e,n,i,s){if(!this.noiseBuffer||!this.sfxGain)return;const r=t.createBufferSource();r.buffer=this.noiseBuffer;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(i,e),o.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(s,e),l.gain.exponentialRampToValueAtTime(.001,e+n),r.connect(o),o.connect(l),l.connect(this.sfxGain),r.start(e),r.stop(e+n+.01)}playNoiseSweep(t,e,n,i,s,r){if(!this.noiseBuffer||!this.sfxGain)return;const o=t.createBufferSource();o.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(Math.max(80,s),e+n),l.Q.value=2;const c=t.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(r,e+.02),c.gain.exponentialRampToValueAtTime(.001,e+n),o.connect(l),l.connect(c),c.connect(this.sfxGain),o.start(e),o.stop(e+n+.02)}}const lm=4.2;class cm{constructor(){w(this,"statsMap",new Map);w(this,"cooldowns",new Map);w(this,"enemyAuras",new Map);w(this,"elapsedSec",0);w(this,"isResolvingReaction",!1);w(this,"ninjaId","kai");this.reset()}reset(t="kai"){this.ninjaId=t,this.elapsedSec=0,this.isResolvingReaction=!1,this.statsMap.clear(),this.cooldowns.clear(),this.enemyAuras.clear();for(const e of jn)this.statsMap.set(e.id,{id:e.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}),this.cooldowns.set(e.id,0)}setNinjaId(t){this.ninjaId=t}update(t,e){this.elapsedSec+=t;for(const[n,i]of this.cooldowns.entries())i>0&&this.cooldowns.set(n,Math.max(0,i-t));for(const[n,i]of this.enemyAuras.entries()){if(e&&!e.has(n)){this.enemyAuras.delete(n);continue}for(const[s,r]of i.entries())r<=this.elapsedSec&&i.delete(s);i.size===0&&this.enemyAuras.delete(n)}}syncActiveSynergies(t){const e=new Set,n=new Set;for(const i of t)e.add(i.id),n.add(ie[i.id].element);for(const i of jn){const s=this.statsMap.get(i.id);if(!s)continue;const r=n.has(i.elements[0])&&n.has(i.elements[1]),o=e.has(i.skillsHint[0])&&e.has(i.skillsHint[1]);s.active=r||o}return this.getStats()}previewNewSynergies(t,e){if(t.some(l=>l.id===e))return[];const n=new Set(t.map(l=>ie[l.id].element)),i=new Set(t.map(l=>l.id)),s=new Set(n);s.add(ie[e].element);const r=new Set(i);r.add(e);const o=[];for(const l of jn){if(n.has(l.elements[0])&&n.has(l.elements[1])||i.has(l.skillsHint[0])&&i.has(l.skillsHint[1]))continue;(s.has(l.elements[0])&&s.has(l.elements[1])||r.has(l.skillsHint[0])&&r.has(l.skillsHint[1]))&&o.push(l.id)}return o}getStats(){return jn.map(t=>{const e=this.statsMap.get(t.id);return e?{...e}:{id:t.id,active:!1,triggerCount:0,totalDamage:0,lastTriggeredAt:-1}})}isSynergyActive(t){return this.statsMap.get(t)?.active??!1}tryTriggerElementReaction(t,e,n,i,s,r){if(this.isResolvingReaction)return;const o=this.getOrCreateAuraMap(t.id);t.burnTimer>0&&!o.has("fire")&&o.set("fire",this.elapsedSec+Math.min(t.burnTimer,2.5)),t.shockTimer>0&&!o.has("lightning")&&o.set("lightning",this.elapsedSec+Math.min(t.shockTimer,2.5)),t.chillTimer>0&&!o.has("ice")&&o.set("ice",this.elapsedSec+Math.min(t.chillTimer,2.5));for(const l of jn){const c=this.statsMap.get(l.id);if(!c||!c.active||(this.cooldowns.get(l.id)??0)>0)continue;const[d,u]=l.elements;let f=null;if(e===d?f=u:e===u&&(f=d),!(!f||(o.get(f)??0)<=this.elapsedSec)){o.delete(f),this.executeSynergy(l.id,t,t.x,t.z,n,i,s,r);break}}o.set(e,this.elapsedSec+lm)}triggerDirectSynergy(t,e,n,i,s,r,o){if(this.isResolvingReaction)return!1;const l=this.statsMap.get(t);return!l||!l.active||(this.cooldowns.get(t)??0)>0?!1:(this.executeSynergy(t,null,e,n,i,s,r,o),!0)}getOrCreateAuraMap(t){let e=this.enemyAuras.get(t);return e||(e=new Map,this.enemyAuras.set(t,e)),e}executeSynergy(t,e,n,i,s,r,o,l){const c=Ci[t],h=this.statsMap.get(t);if(h){this.isResolvingReaction=!0,this.cooldowns.set(t,c.cooldown);try{const u=1+.25*(s.mods.elem_overload??0),f=this.ninjaId==="kai"?1.15:1,g=c.baseDamage*s.damageMultiplier*u*f,v=c.radius*c.radius;let m=0;const p=(_,M,P)=>{if(_.hp<=0)return;const T=_.hp;o(_,M,P,!0);const C=Math.max(0,Math.min(T,M));m+=C};switch(t){case"overload_blast":{for(const _ of r){if(_.hp<=0)continue;const M=_.x-n,P=_.z-i,T=M*M+P*P;if(T<=v&&(p(_,g,"fire"),!_.isBoss&&T>.001)){const C=Math.sqrt(T),D=1.6;_.x+=M/C*D,_.z+=P/C*D}}l.onScreenShake(.28);break}case"superconduct_storm":{for(const _ of r){if(_.hp<=0)continue;const M=_.x-n,P=_.z-i;M*M+P*P<=v&&(p(_,g,"lightning"),_.shockTimer=Math.max(_.shockTimer,4),_.chillTimer=Math.max(_.chillTimer,3.2))}l.onScreenShake(.2);break}case"quake_pull":{for(const _ of r){if(_.hp<=0)continue;const M=n-_.x,P=i-_.z,T=M*M+P*P;if(T<=v){if(!_.isBoss&&T>.25){const C=Math.sqrt(T),D=Math.min(C*.55,2.6);_.x+=M/C*D,_.z+=P/C*D}p(_,g,"earth")}}l.onScreenShake(.32);break}case"melt_steam":{e&&e.hp>0&&p(e,g*1.8,"fire");for(const _ of r){if(_.hp<=0||_===e)continue;const M=_.x-n,P=_.z-i;M*M+P*P<=v&&p(_,g*.9,"fire")}l.onScreenShake(.22);break}case"golden_barrage":{const _=[];for(const P of r){if(P.hp<=0)continue;const T=P.x-n,C=P.z-i,D=T*T+C*C;D<=v&&_.push({enemy:P,d2:D})}_.sort((P,T)=>P.d2-T.d2);const M=Math.min(5,_.length);for(let P=0;P<M;P++){const T=_[P].enemy;p(T,g*1.15,"gold"),l.onSpawnFx("gold_kunai",{x:s.x,z:s.z,targetX:T.x,targetZ:T.z,color:c.color,isGolden:1})}l.onScreenShake(.18);break}case"tide_counter":{for(const _ of r){if(_.hp<=0)continue;const M=_.x-n,P=_.z-i,T=M*M+P*P;if(T<=v&&(p(_,g,"lightning"),_.shockTimer=Math.max(_.shockTimer,3),!_.isBoss&&T>.001)){const C=Math.sqrt(T),D=2.1;_.x+=M/C*D,_.z+=P/C*D}}l.onScreenShake(.25);break}}const y=Math.max(Math.round(m),Math.round(g));h.triggerCount+=1,h.totalDamage+=y,h.lastTriggeredAt=this.elapsedSec,l.onSynergyTriggered(t,y,n,i),l.onSpawnFx("synergy_burst",{x:n,z:i,radius:c.radius,color:c.color,synergyId:t}),l.onPlaySfx("synergy")}finally{this.isResolvingReaction=!1}}}}const hm=.16,jr=2.2,dm=.22;class um{constructor(){w(this,"skills",[]);w(this,"projectiles",[]);w(this,"delayedWaves",[]);w(this,"orbHitCooldowns",new Map);w(this,"synergySystem",new cm);w(this,"ninjaId","kai");w(this,"nextProjId",1);w(this,"spinjitzuTickTimer",0);w(this,"dashTimer",0);w(this,"dashDirX",0);w(this,"dashDirZ",1);w(this,"orbitAngle",0);w(this,"fxPulseTimer",0);w(this,"shieldRegenCarry",0)}reset(t,e,n,i,s,r){this.ninjaId=t;const o=me[t];this.skills=[{id:o.initialSkill,level:1,maxLevel:Es,cooldownTimer:.2,maxCooldown:ie[o.initialSkill].baseCooldown,isGolden:!1}],this.projectiles=[],this.delayedWaves=[],this.orbHitCooldowns.clear(),this.synergySystem.reset(t),this.synergySystem.syncActiveSynergies(this.skills),this.nextProjId=1,this.spinjitzuTickTimer=0,this.dashTimer=0,this.orbitAngle=0,this.fxPulseTimer=0,this.shieldRegenCarry=0;const l=o.baseHp+n,c=t==="zane"?35:0,h=t==="jay"?jr*.85:jr,d={twin_echo:0,magnet_amp:0,wind_step:0,crit_art:0,elem_overload:0,shield_regen:0,spin_extend:0,reroll_blessing:0};return{x:0,z:0,vx:0,vz:0,facing:0,hp:l,maxHp:l,shield:c,maxShield:c,level:1,xp:0,xpToNext:24,revivesLeft:r,dashCooldown:0,dashMaxCooldown:h,isDashing:!1,spinjitzuCharge:50,spinjitzuActiveTimer:0,spinjitzuMaxTimer:4,invulnTimer:0,speedMultiplier:s,damageMultiplier:o.baseDamage*e,critChance:.05+(t==="kai"?.08:0),magnetRadius:3.6+i,rerollsLeft:1,mods:d}}getSkills(){return this.skills.map(t=>({...t}))}getSynergies(){return this.synergySystem.getStats()}getSynergySystem(){return this.synergySystem}getProjectiles(){return this.projectiles}addCharge(t,e){const i=1+.2*(t.mods.spin_extend??0);t.spinjitzuCharge=Math.min(100,t.spinjitzuCharge+e*i)}triggerDash(t,e,n,i,s){if(t.dashCooldown>0||t.isDashing)return!1;let r=e,o=n;const l=Math.hypot(r,o);l<.01?(r=Math.sin(t.facing),o=Math.cos(t.facing)):(r/=l,o/=l),this.dashDirX=r,this.dashDirZ=o,this.dashTimer=dm,t.isDashing=!0,t.dashCooldown=t.dashMaxCooldown,t.invulnTimer=Math.max(t.invulnTimer,.36);const c=me[i].baseSpeed*t.speedMultiplier*2.85;return t.vx=r*c,t.vz=o*c,t.facing=Math.atan2(r,o),s.onPlaySfx("dash"),s.onSpawnFx("dash",{x:t.x,z:t.z,dirX:r,dirZ:o,color:me[i].accentColor}),!0}triggerSpinjitzu(t,e,n){if(t.spinjitzuCharge<100||t.spinjitzuActiveTimer>0)return!1;const i=me[e];return t.spinjitzuCharge=0,t.spinjitzuActiveTimer=t.spinjitzuMaxTimer,t.invulnTimer=Math.max(t.invulnTimer,.6),this.spinjitzuTickTimer=.01,n.onPlaySfx("spinjitzu"),n.onScreenShake(.24),n.onBanner(`${i.spinjitzuName}！`,i.accentColor),n.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.8,color:i.color,accentColor:i.accentColor}),!0}update(t,e,n,i,s){const r=new Set;for(const f of n)f.hp>0&&r.add(f.id);if(this.synergySystem.update(t,r),e.invulnTimer>0&&(e.invulnTimer=Math.max(0,e.invulnTimer-t)),e.dashCooldown>0&&(e.dashCooldown=Math.max(0,e.dashCooldown-t)),this.dashTimer>0)if(this.dashTimer-=t,this.dashTimer<=0)this.dashTimer=0,e.isDashing=!1;else{const f=me[this.ninjaId].baseSpeed*e.speedMultiplier*2.85;e.vx=this.dashDirX*f,e.vz=this.dashDirZ*f}const o=e.mods.shield_regen??0;if(o>0&&e.shield<e.maxShield&&(this.shieldRegenCarry+=2.5*o*t,this.shieldRegenCarry>=1)){const f=Math.floor(this.shieldRegenCarry);this.shieldRegenCarry-=f,e.shield=Math.min(e.maxShield,e.shield+f)}const l=this.ninjaId==="lloyd"?3.2:1.6;e.spinjitzuActiveTimer<=0&&this.addCharge(e,l*t),e.spinjitzuActiveTimer>0&&(e.spinjitzuActiveTimer=Math.max(0,e.spinjitzuActiveTimer-t),this.spinjitzuTickTimer-=t,this.spinjitzuTickTimer<=0&&(this.spinjitzuTickTimer=hm,this.performSpinjitzuPulse(e,n,i,s)));for(let f=this.delayedWaves.length-1;f>=0;f--){const g=this.delayedWaves[f];g.delay-=t,g.delay<=0&&(this.delayedWaves.splice(f,1),this.executeEarthShockwave(g.x,g.z,g.radius,g.damage,g.isGolden,!0,e,n,i,s))}const c=e.spinjitzuActiveTimer>0?2:1,h=e.mods.twin_echo??0,d=Math.max(.45,1-.12*h);for(const f of this.skills){const g=ie[f.id],v=1-(f.level-1)*.05;f.maxCooldown=Math.max(.28,g.baseCooldown*v*d),f.cooldownTimer-=t*c,f.cooldownTimer<=0&&(f.cooldownTimer=f.maxCooldown,this.castSkill(f,e,n,i,s))}const u=this.skills.find(f=>f.id==="green_orb");u&&this.updateGreenOrbs(t,u,e,n,i,s),this.updateProjectiles(t,e,n,i,s)}rollUpgradeCards(t){const e=[];for(const s of this.skills){if(s.level>=s.maxLevel)continue;const r=ie[s.id],o=s.level+1,l=o===Es;e.push({kind:"upgrade_skill",skillId:s.id,title:l?r.lv5Name:`${r.name} Lv.${o}`,subtitle:l?"黄金终阶觉醒":`武器强化 · ${r.tag}`,description:l?r.lv5Description:`伤害提升 24%，冷却略微缩短并强化技能规模（Lv.${s.level} → Lv.${o}）。`,currentLevel:s.level,nextLevel:o,isGoldenNext:l,badgeColor:l?"#facc15":r.color})}if(this.skills.length<Bs)for(const s of Bl){if(this.skills.some(o=>o.id===s.id))continue;const r=this.synergySystem.previewNewSynergies(this.skills,s.id);e.push({kind:"new_skill",skillId:s.id,title:s.name,subtitle:`新忍术接入 · ${s.tag}`,description:s.description,currentLevel:0,nextLevel:1,unlocksSynergies:r.length>0?r:void 0,badgeColor:s.color})}for(const s of im){const r=t.mods[s.id]??0;r>=s.maxStacks||e.push({kind:"mod",modId:s.id,title:s.name,subtitle:`秘卷改装 (${r}/${s.maxStacks})`,description:s.description,currentLevel:r,nextLevel:r+1,badgeColor:s.color})}this.shuffleInPlace(e),e.sort((s,r)=>{const o=(s.isGoldenNext?3:0)+(s.unlocksSynergies&&s.unlocksSynergies.length>0?2:0)+(s.kind==="new_skill"?1:0);return((r.isGoldenNext?3:0)+(r.unlocksSynergies&&r.unlocksSynergies.length>0?2:0)+(r.kind==="new_skill"?1:0)-o)*.4+(Math.random()-.5)});const n=[],i=new Set;for(const s of e){const r=s.skillId?`skill:${s.skillId}`:`mod:${s.modId??s.title}`;if(!i.has(r)&&(i.add(r),n.push(s),n.length>=3))break}for(;n.length<3;){const s=n.length;s===0?n.push({kind:"mod",modId:"reroll_blessing",title:"大师能量共鸣",subtitle:"终极强化祝福",description:"回复 35% 最大生命，并额外获得 +2 次重随次数。",badgeColor:"#eab308"}):s===1?n.push({kind:"mod",modId:"elem_overload",title:"元素极限增幅",subtitle:"终极强化祝福",description:"全元素伤害提升 +12%，元素连携爆伤 +25%。",badgeColor:"#f97316"}):n.push({kind:"mod",modId:"crit_art",title:"黄金忍道奥义",subtitle:"终极强化祝福",description:"暴击率提升 +10%，暴击伤害额外提升 +20%。",badgeColor:"#facc15"})}return n}applyUpgradeCard(t,e,n){const i=new Set(this.synergySystem.getStats().filter(r=>r.active).map(r=>r.id));if(e.kind==="new_skill"&&e.skillId){if(this.skills.length<Bs&&!this.skills.some(r=>r.id===e.skillId)){const r=ie[e.skillId];this.skills.push({id:e.skillId,level:1,maxLevel:Es,cooldownTimer:.15,maxCooldown:r.baseCooldown,isGolden:!1})}}else if(e.kind==="upgrade_skill"&&e.skillId){const r=this.skills.find(o=>o.id===e.skillId);if(r&&r.level<r.maxLevel&&(r.level+=1,r.isGolden=r.level>=Es,r.isGolden)){const o=ie[r.id];n.onBanner(`★ ${o.lv5Name} 已觉醒！`,"#facc15"),n.onScreenShake(.22)}}else if(e.kind==="mod"&&e.modId){const r=Lo[e.modId],o=t.mods[e.modId]??0;switch(t.mods[e.modId]=Math.min(r.maxStacks+3,o+1),e.modId){case"magnet_amp":t.magnetRadius*=1.4;break;case"wind_step":t.speedMultiplier*=1.1,t.dashMaxCooldown*=.8;break;case"crit_art":t.critChance=Math.min(.95,t.critChance+.1);break;case"shield_regen":t.maxShield+=25,t.shield=Math.min(t.maxShield,t.shield+25);break;case"spin_extend":t.spinjitzuMaxTimer+=1.2;break;case"reroll_blessing":t.rerollsLeft+=2,t.hp=Math.min(t.maxHp,t.hp+Math.round(t.maxHp*.35));break}}const s=this.synergySystem.syncActiveSynergies(this.skills);for(const r of s)if(r.active&&!i.has(r.id)){const o=Ci[r.id];n.onBanner(`元素连携点亮：${o.name}！`,o.color)}n.onPlaySfx("upgrade_pick")}performSpinjitzuPulse(t,e,n,i){const s=me[this.ninjaId],r=s.element,o=3.6*(this.ninjaId==="cole"?1.15:1),l=(24+t.level*2.5)*this.getElementalMult(t,r);let c=!1,h=null;for(const d of e){if(d.hp<=0)continue;const u=d.x-t.x,f=d.z-t.z,g=u*u+f*f,v=o+d.radius;if(g<=v*v&&(c=!0,h||(h=d),this.applySkillDamage(d,l,r,t,e,n,i),!d.isBoss&&g>.001)){const m=Math.sqrt(g),p=this.ninjaId==="cole"?1.35:.75;d.x+=u/m*p,d.z+=f/m*p}}c&&h&&(this.ninjaId==="jay"?n.onSpawnFx("thunder_bolt",{x:t.x,z:t.z,targetX:h.x,targetZ:h.z,color:s.accentColor}):this.ninjaId==="zane"&&(h.chillTimer=Math.max(h.chillTimer,2.5))),n.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:o,color:s.color,accentColor:s.accentColor})}castSkill(t,e,n,i,s){const r=ie[t.id],o=r.element,l=1+(t.level-1)*.24+(t.isGolden?.45:0),c=r.baseDamage*l*this.getElementalMult(e,o);switch(t.id){case"flame_slash":{this.castFlameSlash(t,e,n,c,i,s);break}case"thunder_shuriken":{this.castThunderShuriken(t,e,n,c,i);break}case"frost_shuriken":{this.castFrostShuriken(t,e,n,c,i);break}case"earth_hammer":{this.castEarthHammer(t,e,n,c,i,s);break}case"green_orb":{this.castGreenOrbPulse(t,e,n,c,i);break}case"cyclone_chain":{this.castCycloneChain(t,e,n,c,i,s);break}case"water_shield":{this.castWaterShield(t,e,n,c,i,s);break}case"gold_kunai":{this.castGoldKunai(t,e,n,c,i);break}}}castFlameSlash(t,e,n,i,s,r){const o=ie.flame_slash,l=this.ninjaId==="cole"?1.15:1,c=o.range*(1+(t.level-1)*.1)*(t.isGolden?1.25:1)*l,h=this.findNearestEnemy(e.x,e.z,n,c+3),d=h?Math.atan2(h.x-e.x,h.z-e.z):e.facing,u=Math.sin(d),f=Math.cos(d),g=t.isGolden,v=Math.cos(135*Math.PI/180/2);for(const m of n){if(m.hp<=0)continue;const p=m.x-e.x,y=m.z-e.z,_=Math.hypot(p,y);_>c+m.radius||!g&&_>.05&&p/_*u+y/_*f<v||(this.applySkillDamage(m,i,"fire",e,n,s,r),m.burnTimer=Math.max(m.burnTimer,t.isGolden?4:3),m.burnDps=Math.max(m.burnDps,i*(t.isGolden?.45:.25)))}s.onSpawnFx("flame_slash",{x:e.x,z:e.z,angle:d,dirX:u,dirZ:f,radius:c,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castThunderShuriken(t,e,n,i,s){const r=ie.thunder_shuriken,o=this.findNearestEnemies(e.x,e.z,n,r.range,5),l=t.isGolden?5:2+Math.floor(t.level/2),c=t.isGolden?4:1+Math.floor(t.level/2);for(let h=0;h<l;h++){const d=o[h%Math.max(1,o.length)];let u=e.facing+(h-(l-1)/2)*.18;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),o.length===1&&l>1&&(u+=(h-(l-1)/2)*.16));const f=22;this.projectiles.push({id:this.nextProjId++,kind:"thunder",element:"lightning",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:i,radius:.65,life:.75,pierceLeft:t.isGolden?2:0,chainLeft:c,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#fde047":r.color})}s.onSpawnFx("thunder_shuriken",{x:e.x,z:e.z,count:l,color:t.isGolden?"#fde047":r.color,isGolden:t.isGolden?1:0})}castFrostShuriken(t,e,n,i,s){const r=ie.frost_shuriken,o=this.findNearestEnemy(e.x,e.z,n,r.range),l=o?Math.atan2(o.x-e.x,o.z-e.z):e.facing,c=t.isGolden?7:3+Math.floor((t.level-1)/1),h=t.isGolden?.2:.18;for(let d=0;d<c;d++){const u=l+(d-(c-1)/2)*h,f=18.5;this.projectiles.push({id:this.nextProjId++,kind:"frost",element:"ice",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:i,radius:.6,life:.78,pierceLeft:t.isGolden?2:1,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,color:t.isGolden?"#7dd3fc":r.color})}s.onSpawnFx("frost_shuriken",{x:e.x,z:e.z,angle:l,count:c,color:t.isGolden?"#7dd3fc":r.color,isGolden:t.isGolden?1:0})}castEarthHammer(t,e,n,i,s,r){const o=ie.earth_hammer,l=this.ninjaId==="cole"?1.15:1,c=o.range*(1+(t.level-1)*.08)*(t.isGolden?1.45:1)*l;this.executeEarthShockwave(e.x,e.z,c,i,t.isGolden,!1,e,n,s,r),t.isGolden&&this.delayedWaves.push({delay:.28,x:e.x,z:e.z,radius:c*1.12,damage:i*.85,isGolden:!0})}executeEarthShockwave(t,e,n,i,s,r,o,l,c,h){const d=this.ninjaId==="cole"?2.6:1.9;for(const u of l){if(u.hp<=0)continue;const f=u.x-t,g=u.z-e,v=f*f+g*g,m=n+u.radius;if(v<=m*m&&(this.applySkillDamage(u,i,"earth",o,l,c,h),!u.isBoss)){if(v>.001){const p=Math.sqrt(v);u.x+=f/p*d,u.z+=g/p*d}(s||r)&&(u.stateTimer=Math.max(u.stateTimer,.9))}}c.onScreenShake(s?.25:.16),c.onSpawnFx("earth_quake",{x:t,z:e,radius:n,color:s?"#facc15":ie.earth_hammer.color,isGolden:s?1:0})}castGreenOrbPulse(t,e,n,i,s){const r=t.isGolden?5:2+Math.floor(t.level/2),o=t.isGolden?3.5:2.9,l=t.isGolden?r:Math.min(2,r),c=this.findNearestEnemies(e.x,e.z,n,13.5,l);for(let h=0;h<l;h++){const d=c[h%Math.max(1,c.length)];if(!d)break;const u=this.orbitAngle+h*Math.PI*2/r,f=e.x+Math.cos(u)*o,g=e.z+Math.sin(u)*o,v=Math.atan2(d.x-f,d.z-g),m=16.5;this.projectiles.push({id:this.nextProjId++,kind:"energy_bolt",element:"energy",x:f,z:g,vx:Math.sin(v)*m,vz:Math.cos(v)*m,speed:m,damage:i*.75,radius:.55,life:1,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:0,critMult:1.65,hitEnemyIds:new Set,targetEnemyId:d.id,color:t.isGolden?"#facc15":ie.green_orb.color})}}updateGreenOrbs(t,e,n,i,s,r){const o=e.isGolden?5:2+Math.floor(e.level/2),l=e.isGolden?3.5:2.9,c=e.isGolden?4.6:3.4;this.orbitAngle=(this.orbitAngle+c*t)%(Math.PI*2);for(const[f,g]of this.orbHitCooldowns.entries()){const v=g-t;v<=0?this.orbHitCooldowns.delete(f):this.orbHitCooldowns.set(f,v)}const h=1+(e.level-1)*.24+(e.isGolden?.45:0),d=ie.green_orb.baseDamage*.72*h*this.getElementalMult(n,"energy");this.fxPulseTimer-=t;const u=this.fxPulseTimer<=0;u&&(this.fxPulseTimer=.08);for(let f=0;f<o;f++){const g=this.orbitAngle+f*Math.PI*2/o,v=n.x+Math.cos(g)*l,m=n.z+Math.sin(g)*l;u&&s.onSpawnFx("green_orb",{x:v,z:m,radius:e.isGolden?.55:.42,color:e.isGolden?"#facc15":ie.green_orb.color,isGolden:e.isGolden?1:0});const p=e.isGolden?1.1:.9;for(const y of i){if(y.hp<=0||(this.orbHitCooldowns.get(y.id)??0)>0)continue;const _=y.x-v,M=y.z-m,P=p+y.radius;_*_+M*M<=P*P&&(this.orbHitCooldowns.set(y.id,.35),this.applySkillDamage(y,d,"energy",n,i,s,r))}}}castCycloneChain(t,e,n,i,s,r){const o=ie.cyclone_chain,l=o.range*(1+(t.level-1)*.09)*(t.isGolden?1.38:1),c=t.isGolden?2.4:1.25;for(const h of n){if(h.hp<=0)continue;const d=e.x-h.x,u=e.z-h.z,f=Math.hypot(d,u);if(!(f>l+h.radius)){if(!h.isBoss&&f>1.6){const g=Math.min(c,f-1.3);h.x+=d/f*g,h.z+=u/f*g}this.applySkillDamage(h,i,"wind",e,n,s,r),t.isGolden&&h.hp>0&&this.applySkillDamage(h,i*.55,"wind",e,n,s,r)}}s.onSpawnFx("cyclone_chain",{x:e.x,z:e.z,radius:l,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castWaterShield(t,e,n,i,s,r){const o=ie.water_shield,l=e.mods.shield_regen??0,c=(t.isGolden?120:40+t.level*14)+l*25;e.maxShield=Math.max(e.maxShield,c);const h=t.isGolden?60:16+t.level*6;e.shield=Math.min(e.maxShield,e.shield+h);const d=o.range*(1+(t.level-1)*.08)*(t.isGolden?1.4:1),u=t.isGolden?3.2:2.1;for(const f of n){if(f.hp<=0)continue;const g=f.x-e.x,v=f.z-e.z,m=g*g+v*v,p=d+f.radius;if(m<=p*p&&(this.applySkillDamage(f,i,"water",e,n,s,r),!f.isBoss&&m>.001)){const y=Math.sqrt(m);f.x+=g/y*u,f.z+=v/y*u}}this.synergySystem.isSynergyActive("tide_counter")&&this.synergySystem.triggerDirectSynergy("tide_counter",e.x,e.z,e,n,(f,g,v,m)=>r(f,g,v,!1,m),s),s.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:d,color:t.isGolden?"#facc15":o.color,isGolden:t.isGolden?1:0})}castGoldKunai(t,e,n,i,s){const r=ie.gold_kunai,o=t.isGolden?5:2+Math.floor(t.level/2),l=this.findHighThreatEnemies(e.x,e.z,n,r.range,o),c=t.isGolden?.25:.15;for(let h=0;h<o;h++){const d=l[h%Math.max(1,l.length)];let u=e.facing+(h-(o-1)/2)*.14;d&&(u=Math.atan2(d.x-e.x,d.z-e.z),l.length===1&&o>1&&(u+=(h-(o-1)/2)*.1));const f=25;this.projectiles.push({id:this.nextProjId++,kind:"gold",element:"gold",x:e.x,z:e.z,vx:Math.sin(u)*f,vz:Math.cos(u)*f,speed:f,damage:i,radius:.55,life:.72,pierceLeft:t.isGolden?1:0,chainLeft:0,isGolden:t.isGolden,extraCrit:c,critMult:2,hitEnemyIds:new Set,color:r.color})}s.onSpawnFx("gold_kunai",{x:e.x,z:e.z,count:o,color:r.color,isGolden:t.isGolden?1:0})}updateProjectiles(t,e,n,i,s){for(let r=this.projectiles.length-1;r>=0;r--){const o=this.projectiles[r];if(o.life-=t,o.life<=0){this.projectiles.splice(r,1);continue}if(o.kind==="energy_bolt"&&o.targetEnemyId!==void 0){const d=n.find(u=>u.id===o.targetEnemyId&&u.hp>0);if(d){const u=d.x-o.x,f=d.z-o.z,g=Math.hypot(u,f);g>.1&&(o.vx=u/g*o.speed,o.vz=f/g*o.speed)}}const l=o.x,c=o.z;o.x+=o.vx*t,o.z+=o.vz*t;let h=!1;for(const d of n){if(d.hp<=0||o.hitEnemyIds.has(d.id))continue;const u=d.x-o.x,f=d.z-o.z,g=o.radius+d.radius;if(u*u+f*f<=g*g){if(o.hitEnemyIds.add(d.id),this.applySkillDamage(d,o.damage,o.element,e,n,i,s,o.extraCrit,o.critMult),o.kind==="frost"&&o.isGolden?(this.splashDamage(d.x,d.z,2.6,o.damage*.5,"ice",d,e,n,i,s),i.onSpawnFx("frost_ring",{x:d.x,z:d.z,radius:2.6,color:o.color})):o.kind==="thunder"&&o.isGolden&&(this.splashDamage(d.x,d.z,2.4,o.damage*.55,"lightning",d,e,n,i,s),i.onSpawnFx("thunder_bolt",{x:l,z:c,targetX:d.x,targetZ:d.z,color:o.color})),o.chainLeft>0){const v=this.findNearestEnemyExcluding(d.x,d.z,n,9,o.hitEnemyIds);if(v){o.chainLeft-=1;const m=Math.atan2(v.x-d.x,v.z-d.z);o.vx=Math.sin(m)*o.speed,o.vz=Math.cos(m)*o.speed,o.x=d.x,o.z=d.z,o.life=Math.max(o.life,.45),i.onSpawnFx("thunder_bolt",{x:d.x,z:d.z,targetX:v.x,targetZ:v.z,color:o.color});continue}}if(o.pierceLeft>0)o.pierceLeft-=1;else{h=!0;break}}}h&&this.projectiles.splice(r,1)}}splashDamage(t,e,n,i,s,r,o,l,c,h){const d=n*n;for(const u of l){if(u.hp<=0||u===r)continue;const f=u.x-t,g=u.z-e;f*f+g*g<=d&&this.applySkillDamage(u,i,s,o,l,c,h)}}applySkillDamage(t,e,n,i,s,r,o,l=0,c=1.65){const h=Math.min(.95,i.critChance+l),d=Math.random()<h,u=i.mods.crit_art??0,f=this.ninjaId==="kai"&&n==="fire"?.15:0,g=d?c+.2*u+f:1,v=e*g;o(t,v,n,d,!1),this.synergySystem.tryTriggerElementReaction(t,n,i,s,(m,p,y,_)=>o(m,p,y,!1,_),r)}getElementalMult(t,e){const i=1+.12*(t.mods.elem_overload??0),s=this.ninjaId==="kai"&&e==="fire"?1.15:1;return t.damageMultiplier*i*s}findNearestEnemy(t,e,n,i){let s=null,r=i*i;for(const o of n){if(o.hp<=0)continue;const l=o.x-t,c=o.z-e,h=l*l+c*c;h<=r&&(r=h,s=o)}return s}findNearestEnemyExcluding(t,e,n,i,s){let r=null,o=i*i;for(const l of n){if(l.hp<=0||s.has(l.id))continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=o&&(o=d,r=l)}return r}findNearestEnemies(t,e,n,i,s){const r=i*i,o=[];for(const l of n){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;d<=r&&o.push({e:l,d2:d})}return o.sort((l,c)=>l.d2-c.d2),o.slice(0,s).map(l=>l.e)}findHighThreatEnemies(t,e,n,i,s){const r=i*i,o=[];for(const l of n){if(l.hp<=0)continue;const c=l.x-t,h=l.z-e,d=c*c+h*h;if(d<=r){const u=(l.isBoss?1e5:l.isElite?1e4:0)+l.hp-Math.sqrt(d)*8;o.push({e:l,score:u})}}return o.sort((l,c)=>c.score-l.score),o.slice(0,s).map(l=>l.e)}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1)),i=t[e];t[e]=t[n],t[n]=i}}}const qr=["fire","lightning","ice","energy"];class fm{constructor(){w(this,"state",null);w(this,"tickTimer",0);w(this,"orbitAngle",0);w(this,"stepIndex",0);w(this,"healCarry",0);w(this,"chargeCarry",0)}reset(){this.state=null,this.tickTimer=0,this.orbitAngle=0,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0}getState(){return this.state?{...this.state}:null}rollSupportCards(){const t=[...Gl];if(this.shuffleInPlace(t),!this.state)return t.slice(0,3).map(r=>({kind:"support",supportId:r.id,title:r.name,subtitle:r.subtitle,description:r.description,color:r.color}));const e=t.filter(r=>r.id!==this.state?.id),i=(e.length>=2?e:t).slice(0,2).map(r=>({kind:"support",supportId:r.id,title:r.name,subtitle:r.subtitle,description:r.description,color:r.color})),s=_n[this.state.id];return i.push({kind:"supply",title:"维持当前援护 · 战地补给",subtitle:`保留「${s.name}」`,description:"维持当前第5格援护，立刻全额恢复生命值并额外获得 +60 点护盾！",color:"#22c55e"}),i}applySupportCard(t,e,n){if(t.kind==="supply"){e.hp=e.maxHp,e.maxShield=Math.max(e.maxShield,e.shield+60),e.shield=Math.min(e.maxShield,e.shield+60),n.onBanner("战地补给送达：生命全满 + 60 护盾！","#22c55e"),n.onPlaySfx("upgrade_pick"),n.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:4.5,color:"#22c55e"});return}if(!t.supportId)return;const i=_n[t.supportId];this.state={id:i.id,cooldownTimer:.35,activeTimer:0,x:e.x+2.2,z:e.z+2.2},this.tickTimer=0,this.stepIndex=0,n.onBanner(`第5格援护就绪：${i.name}！`,i.color),n.onPlaySfx("upgrade_pick")}update(t,e,n,i,s){if(!this.state)return;const r=_n[this.state.id];if(this.state.activeTimer>0){this.state.activeTimer=Math.max(0,this.state.activeTimer-t),this.updateActiveSupport(t,e,n,i,s),this.state.activeTimer<=0&&(this.state.cooldownTimer=r.cooldown);return}this.state.cooldownTimer-=t,this.state.cooldownTimer<=0&&(this.state.activeTimer=r.duration,this.state.cooldownTimer=0,this.tickTimer=.05,this.stepIndex=0,this.healCarry=0,this.chargeCarry=0,this.state.id==="spinjitzu_turret"?(this.state.x=e.x+Math.sin(e.facing)*2,this.state.z=e.z+Math.cos(e.facing)*2):(this.state.x=e.x+2,this.state.z=e.z+2),i.onSpawnFx(`support_${this.state.id}`,{x:this.state.x,z:this.state.z,color:r.color,duration:r.duration}))}updateActiveSupport(t,e,n,i,s){if(!this.state)return;const r=_n[this.state.id],o=e.damageMultiplier*(1+(e.level-1)*.08);switch(this.state.id){case"gold_titan":{const l=this.findNearestEnemy(this.state.x,this.state.z,n,22),c=l?l.x:e.x+2.5,h=l?l.z:e.z+2.5,d=c-this.state.x,u=h-this.state.z,f=Math.hypot(d,u);if(f>1.2&&(this.state.x+=d/f*Math.min(f,6.2*t),this.state.z+=u/f*Math.min(f,6.2*t)),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.05;const g=5.8,v=72*o;for(const m of n){if(m.hp<=0)continue;const p=m.x-this.state.x,y=m.z-this.state.z,_=Math.hypot(p,y);_<=g+m.radius?(s(m,v,"earth"),!m.isBoss&&_>.05&&(m.x+=p/_*1.9,m.z+=y/_*1.9)):!m.isBoss&&_<=11&&_>1&&(m.x-=p/_*1.2,m.z-=y/_*1.2)}i.onScreenShake(.24),i.onSpawnFx("earth_quake",{x:this.state.x,z:this.state.z,radius:g,color:r.color,isGolden:1})}break}case"element_dragon":{this.orbitAngle=(this.orbitAngle+2.35*t)%(Math.PI*2);const l=6;if(this.state.x=e.x+Math.cos(this.orbitAngle)*l,this.state.z=e.z+Math.sin(this.orbitAngle)*l,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.36;const c=qr[this.stepIndex%qr.length];this.stepIndex+=1;const h=this.findNearestEnemy(this.state.x,this.state.z,n,10.5)??this.findNearestEnemy(e.x,e.z,n,12),d=h?h.x:this.state.x,u=h?h.z:this.state.z,f=3.8,g=40*o;for(const v of n){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,c),c==="fire"?(v.burnTimer=Math.max(v.burnTimer,3),v.burnDps=Math.max(v.burnDps,g*.25)):c==="lightning"?v.shockTimer=Math.max(v.shockTimer,3):c==="ice"&&(v.chillTimer=Math.max(v.chillTimer,3)))}i.onSpawnFx("support_dragon",{x:this.state.x,z:this.state.z,targetX:d,targetZ:u,radius:f,element:c,color:r.color})}break}case"bounty_barrage":{if(this.state.x=e.x,this.state.z=e.z,this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.65;const l=2;for(let c=0;c<l;c++){const h=this.pickRandomEnemyInRange(e.x,e.z,n,14.5),d=h?h.x+(Math.random()-.5)*2:e.x+(Math.random()-.5)*12,u=h?h.z+(Math.random()-.5)*2:e.z+(Math.random()-.5)*12,f=4.6,g=68*o;for(const v of n){if(v.hp<=0)continue;const m=v.x-d,p=v.z-u;m*m+p*p<=(f+v.radius)**2&&(s(v,g,"fire"),v.burnTimer=Math.max(v.burnTimer,3.5),v.burnDps=Math.max(v.burnDps,g*.25))}i.onSpawnFx("synergy_burst",{x:d,z:u,radius:f,color:r.color})}i.onScreenShake(.2)}break}case"spinjitzu_turret":{if(this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=.16,this.stepIndex+=1;const l=this.findNearestEnemy(this.state.x,this.state.z,n,16.5);if(l){const c=28*o;s(l,c,"lightning"),i.onSpawnFx("thunder_bolt",{x:this.state.x,z:this.state.z,targetX:l.x,targetZ:l.z,color:r.color})}}break}case"wu_lantern":{if(this.state.x=e.x-1.4,this.state.z=e.z-1.2,this.healCarry+=e.maxHp*.06*t,this.healCarry>=1){const l=Math.floor(this.healCarry);this.healCarry-=l,e.hp=Math.min(e.maxHp,e.hp+l)}if(this.chargeCarry+=8.5*t,this.chargeCarry>=.5&&(e.spinjitzuCharge=Math.min(100,e.spinjitzuCharge+this.chargeCarry),this.chargeCarry=0),this.tickTimer-=t,this.tickTimer<=0){this.tickTimer=1.1;const l=6.2,c=45*o;for(const h of n){if(h.hp<=0)continue;const d=h.x-e.x,u=h.z-e.z,f=Math.hypot(d,u);f<=l+h.radius&&(s(h,c,"gold"),!h.isBoss&&f>.05&&(h.x+=d/f*2.5,h.z+=u/f*2.5))}i.onSpawnFx("water_wave",{x:e.x,z:e.z,radius:l,color:r.color,isGolden:1})}break}}}findNearestEnemy(t,e,n,i){let s=null,r=i*i;for(const o of n){if(o.hp<=0)continue;const l=o.x-t,c=o.z-e,h=l*l+c*c;h<=r&&(r=h,s=o)}return s}pickRandomEnemyInRange(t,e,n,i){const s=i*i,r=[];for(const o of n){if(o.hp<=0)continue;const l=o.x-t,c=o.z-e;l*l+c*c<=s&&r.push(o)}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}shuffleInPlace(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1)),i=t[e];t[e]=t[n],t[n]=i}}}const pm={skeleton:{hp:48,speed:3.75,damage:13,radius:.55},serpentine:{hp:40,speed:4.8,damage:12,radius:.52},stone_charger:{hp:110,speed:3.1,damage:23,radius:.72},bone_archer:{hp:43,speed:3.4,damage:16,radius:.54},shadow_elite:{hp:245,speed:4.3,damage:29,radius:.85}},mm={fire:"#ff6b35",lightning:"#60a5fa",ice:"#38bdf8",earth:"#f59e0b",energy:"#4ade80",wind:"#34d399",water:"#22d3ee",gold:"#facc15"},Ts=3.5;class gm{constructor(){w(this,"enemies",[]);w(this,"projectiles",[]);w(this,"stunTimers",new Map);w(this,"burnTickTimers",new Map);w(this,"bossStates",new Map);w(this,"spatialGrid",new Map);w(this,"nextEnemyId",1);w(this,"elapsedSec",0);w(this,"ninjaId","kai")}reset(t="kai"){this.enemies=[],this.projectiles=[],this.stunTimers.clear(),this.burnTickTimers.clear(),this.bossStates.clear(),this.spatialGrid.clear(),this.nextEnemyId=1,this.elapsedSec=0,this.ninjaId=t}setNinjaId(t){this.ninjaId=t}getProjectiles(){return this.projectiles}spawnEnemy(t,e,n,i,s,r=!1){if(t==="boss_samukai"||t==="boss_pythor"||t==="boss_garmadon"){const f=Ke[t],g={id:this.nextEnemyId++,kind:t,x:e,z:n,vx:0,vz:0,hp:Math.round(f.baseHp*i),maxHp:Math.round(f.baseHp*i),radius:f.radius,speed:f.speed,damage:Math.round(f.damage*s),isElite:!0,isBoss:!0,bossName:f.name,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,attackCooldown:2.2};return this.enemies.push(g),this.bossStates.set(g.id,{skillStep:0,phase:"chase",phaseTimer:0,targetX:e,targetZ:n,aoeRadius:4.5,whirlTick:0,phaseText:f.skillsDesc}),g}const o=pm[t],l=r||t==="shadow_elite",c=r&&t!=="shadow_elite"?2.4:1,h=r&&t!=="shadow_elite"?1.35:1,d=Math.max(10,Math.round(o.hp*i*c)),u={id:this.nextEnemyId++,kind:t,x:e,z:n,vx:0,vz:0,hp:d,maxHp:d,radius:o.radius*(r&&t!=="shadow_elite"?1.25:1),speed:o.speed,damage:Math.max(4,Math.round(o.damage*s*h)),isElite:l,isBoss:!1,flashTimer:0,burnTimer:0,burnDps:0,shockTimer:0,chillTimer:0,stateTimer:0,chargePhase:t==="stone_charger"?"idle":void 0,attackCooldown:t==="stone_charger"?1.5+Math.random()*1.2:t==="bone_archer"?1.2+Math.random()*1:.4};return this.enemies.push(u),u}spawnBoss(t,e,n,i,s,r){const o=Ke[t],l=this.spawnEnemy(t,e,n,i,s,!0);return r.onPlaySfx("boss_spawn"),r.onScreenShake(.45),r.onBanner(`⚠ ${o.title} · ${o.name} 降临战场！`,o.accentColor),r.onSpawnFx("synergy_burst",{x:e,z:n,radius:5.5,color:o.accentColor}),l}damageEnemy(t,e,n,i,s,r=!1,o=!1){if(t.hp<=0)return{killed:!1,finalDamage:0};const l=t.shockTimer>0?1.15:1,c=this.ninjaId==="zane"&&t.chillTimer>0?1.12:1,h=Math.max(1,Math.round(e*l*c));return t.hp-=h,t.flashTimer=.12,n==="fire"?(t.burnTimer=Math.max(t.burnTimer,3),t.burnDps=Math.max(t.burnDps,h*.24)):n==="lightning"?t.shockTimer=Math.max(t.shockTimer,3.5):n==="ice"&&(t.chillTimer=Math.max(t.chillTimer,3)),s.onDamageNumber({id:Math.floor(Math.random()*1e9),worldX:t.x+(Math.random()-.5)*.4,worldY:t.isBoss?2.6:1.35,worldZ:t.z,amount:h,color:o?"#fde047":r?"#fb923c":mm[n],isCrit:r,isSynergy:o,label:o?"连携":r?"暴击":void 0}),s.onHitEnemy(t,h,n,r),t.hp<=0?(t.hp=0,s.onKillEnemy(t),s.onPlaySfx("brick_break"),{killed:!0,finalDamage:h}):{killed:!1,finalDamage:h}}stunAllEnemies(t){for(const e of this.enemies){if(e.hp<=0)continue;const n=e.isBoss?t*.45:t,i=this.stunTimers.get(e.id)??0;this.stunTimers.set(e.id,Math.max(i,n))}}getActiveBossHud(){let t=null;for(const i of this.enemies)i.isBoss&&i.hp>0&&(!t||i.maxHp>=t.maxHp)&&(t=i);if(!t||t.kind!=="boss_samukai"&&t.kind!=="boss_pythor"&&t.kind!=="boss_garmadon")return null;const e=Ke[t.kind],n=this.bossStates.get(t.id);return{id:t.id,kind:t.kind,name:e.name,title:e.title,hp:Math.ceil(t.hp),maxHp:t.maxHp,phaseText:n?.phaseText??e.skillsDesc}}update(t,e,n,i,s,r){this.elapsedSec+=t;const o=[];for(const c of this.enemies){if(c.hp<=0){this.cleanupEnemyMaps(c.id);continue}c.flashTimer>0&&(c.flashTimer=Math.max(0,c.flashTimer-t)),c.shockTimer>0&&(c.shockTimer=Math.max(0,c.shockTimer-t)),c.chillTimer>0&&(c.chillTimer=Math.max(0,c.chillTimer-t)),c.attackCooldown>0&&(c.attackCooldown=Math.max(0,c.attackCooldown-t));const h=this.stunTimers.get(c.id)??0;if(h>0){const d=h-t;d<=0?this.stunTimers.delete(c.id):this.stunTimers.set(c.id,d)}if(c.burnTimer>0){c.burnTimer=Math.max(0,c.burnTimer-t);const d=(this.burnTickTimers.get(c.id)??0)+t;if(d>=.5){this.burnTickTimers.set(c.id,d-.5);const u=Math.max(1,Math.round(c.burnDps*.5));if(this.damageEnemy(c,u,"fire",e,i,!1,!1).killed||c.hp<=0){this.cleanupEnemyMaps(c.id);continue}}else this.burnTickTimers.set(c.id,d)}o.push(c)}this.enemies=o,this.rebuildSpatialGrid();let l=!1;for(const c of this.enemies){if(c.hp<=0)continue;const h=(this.stunTimers.get(c.id)??0)>0,d=c.chillTimer>0?.55:1;if(h?(c.vx=0,c.vz=0):c.isBoss?this.updateBossBehavior(c,t,d,e,i,s,r):this.updateMinionBehavior(c,t,d,e,i),c.chargePhase!=="charging"){const g=this.computeSeparationForce(c);c.x+=g.fx*t,c.z+=g.fz*t}const u=n.resolveMovement(c.x,c.z,c.radius),f=n.clampToArena(u.x,u.z,c.radius+.5);if(c.x=f.x,c.z=f.z,!l&&e.invulnTimer<=0&&e.hp>0){const g=e.x-c.x,v=e.z-c.z,m=c.radius+.52;g*g+v*v<=m*m&&(l=!0,this.applyDamageToPlayer(c.damage,e,i,s,r))}}this.updateEnemyProjectiles(t,e,n,i,s,r)}updateMinionBehavior(t,e,n,i,s){if(t.kind!=="stone_charger"&&t.stateTimer>0){t.stateTimer=Math.max(0,t.stateTimer-e),t.vx=0,t.vz=0;return}const r=i.x-t.x,o=i.z-t.z,l=Math.hypot(r,o)||.001,c=r/l,h=o/l;switch(t.kind){case"skeleton":case"shadow_elite":{const d=t.speed*n;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e;break}case"serpentine":{const d=Math.sin(this.elapsedSec*5.2+t.id*1.3)*.45,u=-h,f=c,g=t.speed*n;t.vx=(c+u*d)*g,t.vz=(h+f*d)*g,t.x+=t.vx*e,t.z+=t.vz*e;break}case"stone_charger":{if(t.chargePhase==="windup")t.vx=0,t.vz=0,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="charging",t.stateTimer=.55);else if(t.chargePhase==="charging"){const d=13.8*n,u=t.chargeDirX??c,f=t.chargeDirZ??h;t.vx=u*d,t.vz=f*d,t.x+=t.vx*e,t.z+=t.vz*e,t.stateTimer-=e,t.stateTimer<=0&&(t.chargePhase="idle",t.attackCooldown=3.6)}else if(l<=9.5&&t.attackCooldown<=0)t.chargePhase="windup",t.stateTimer=.8,t.chargeDirX=c,t.chargeDirZ=h,t.vx=0,t.vz=0,s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:c,dirZ:h,length:10.5,width:1.3,duration:.8,color:"#ef4444"});else{const d=t.speed*n;t.vx=c*d,t.vz=h*d,t.x+=t.vx*e,t.z+=t.vz*e}break}case"bone_archer":{const d=t.speed*n;if(l>11.5)t.vx=c*d,t.vz=h*d;else if(l<7.2)t.vx=-c*d*.75,t.vz=-h*d*.75;else{const u=(t.id%2===0?1:-1)*.55;t.vx=-h*d*u,t.vz=c*d*u}if(t.x+=t.vx*e,t.z+=t.vz*e,l<=14.5&&t.attackCooldown<=0){t.attackCooldown=2.45;const u=11.5;this.projectiles.push({x:t.x,z:t.z,vx:c*u,vz:h*u,radius:.35,damage:t.damage,life:1.75,color:"#e2e8f0"}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:c,dirZ:h,speed:u,life:1.75,color:"#e2e8f0"})}break}}}updateBossBehavior(t,e,n,i,s,r,o){const l=this.bossStates.get(t.id);if(!l)return;const c=i.x-t.x,h=i.z-t.z,d=Math.hypot(c,h)||.001,u=c/d,f=h/d;if(l.phase==="windup_aoe"){if(t.vx=0,t.vz=0,l.phaseTimer-=e,l.phaseTimer<=0){const m=l.aoeRadius,p=i.x-l.targetX,y=i.z-l.targetZ;p*p+y*y<=(m+.5)**2&&this.applyDamageToPlayer(Math.round(t.damage*1.25),i,s,r,o),s.onScreenShake(.3),s.onSpawnFx("synergy_burst",{x:l.targetX,z:l.targetZ,radius:m,color:t.kind==="boss_garmadon"?"#a855f7":t.kind==="boss_pythor"?"#a3e635":"#dc2626"}),t.kind==="boss_garmadon"&&this.spawnRadialProjectiles(t.x,t.z,8,10.5,Math.round(t.damage*.85),"#a855f7"),l.phase="chase",t.attackCooldown=2.6}return}if(l.phase==="windup_charge"){t.vx=0,t.vz=0,l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="charging",l.phaseTimer=.65);return}if(l.phase==="charging"){const m=15.5*n;t.vx=(t.chargeDirX??u)*m,t.vz=(t.chargeDirZ??f)*m,t.x+=t.vx*e,t.z+=t.vz*e,l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="chase",t.attackCooldown=2.5);return}if(l.phase==="whirlwind"){const m=t.speed*1.45*n;t.vx=u*m,t.vz=f*m,t.x+=t.vx*e,t.z+=t.vz*e,l.whirlTick-=e,l.whirlTick<=0&&(l.whirlTick=.45,s.onSpawnFx("spinjitzu",{x:t.x,z:t.z,radius:3.4,color:"#18181b",accentColor:"#a855f7"}),d<=3.5&&this.applyDamageToPlayer(Math.round(t.damage*.75),i,s,r,o)),l.phaseTimer-=e,l.phaseTimer<=0&&(l.phase="chase",t.attackCooldown=2.8);return}const g=t.speed*n;if(t.vx=u*g,t.vz=f*g,t.x+=t.vx*e,t.z+=t.vz*e,t.attackCooldown>0)return;const v=l.skillStep%3;if(l.skillStep+=1,t.kind==="boss_samukai")v===0?(l.phase="windup_aoe",l.phaseTimer=.85,l.targetX=t.x,l.targetZ=t.z,l.aoeRadius=4.6,l.phaseText="四臂骨刃横扫蓄力中！",s.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:l.aoeRadius,duration:.85,color:"#ef4444"})):v===1?(l.phase="windup_charge",l.phaseTimer=.9,t.chargeDirX=u,t.chargeDirZ=f,l.phaseText="狂暴冲锋瞄准！",s.onSpawnFx("charge_line",{x:t.x,z:t.z,dirX:u,dirZ:f,length:13,width:2.2,duration:.9,color:"#ef4444"})):(l.phaseText="召唤骷髅突击队！",this.summonMinionsAround(t.x,t.z,"skeleton",4,t.maxHp/2600,t.damage/24),t.attackCooldown=2.6);else if(t.kind==="boss_pythor")if(v===0){l.phaseText="毒液扇形弹幕！";const m=Math.atan2(u,f);for(let p=-2;p<=2;p++){const y=m+p*.22,_=10.5,M=Math.sin(y)*_,P=Math.cos(y)*_;this.projectiles.push({x:t.x,z:t.z,vx:M,vz:P,radius:.45,damage:Math.round(t.damage*.85),life:2,color:"#a3e635"}),s.onSpawnFx("enemy_projectile",{x:t.x,z:t.z,dirX:Math.sin(y),dirZ:Math.cos(y),speed:_,life:2,color:"#a3e635"})}t.attackCooldown=2.4}else v===1?(l.phase="windup_aoe",l.phaseTimer=.8,l.targetX=i.x,l.targetZ=i.z,l.aoeRadius=4.2,l.phaseText="蛇怪毒爆锁定！",s.onSpawnFx("warn_circle",{x:l.targetX,z:l.targetZ,radius:l.aoeRadius,duration:.8,color:"#a3e635"})):(l.phaseText="蛇怪大军围剿！",this.summonMinionsAround(t.x,t.z,"serpentine",4,t.maxHp/5600,t.damage/32),t.attackCooldown=2.6);else v===0?(l.phase="windup_aoe",l.phaseTimer=.95,l.targetX=t.x,l.targetZ=t.z,l.aoeRadius=6.2,l.phaseText="暗影冲击波蓄力！",s.onSpawnFx("warn_circle",{x:t.x,z:t.z,radius:l.aoeRadius,duration:.95,color:"#a855f7"})):v===1?(l.phase="whirlwind",l.phaseTimer=2.4,l.whirlTick=.1,l.phaseText="四武器毁灭旋风！",s.onBanner("加满都发动「四武器毁灭旋风」注意走位！","#a855f7")):(l.phaseText="暗影军团降临！",this.summonMinionsAround(t.x,t.z,"shadow_elite",2,t.maxHp/11500,t.damage/42),t.attackCooldown=3)}summonMinionsAround(t,e,n,i,s,r){if(!(this.enemies.length>=145))for(let o=0;o<i&&!(this.enemies.length>=148);o++){const l=o*Math.PI*2/i+Math.random()*.4,c=3.2+Math.random()*1.5;this.spawnEnemy(n,t+Math.cos(l)*c,e+Math.sin(l)*c,Math.max(.9,s),Math.max(.9,r))}}spawnRadialProjectiles(t,e,n,i,s,r){for(let o=0;o<n;o++){const l=o*Math.PI*2/n;this.projectiles.push({x:t,z:e,vx:Math.sin(l)*i,vz:Math.cos(l)*i,radius:.42,damage:s,life:2.2,color:r})}}updateEnemyProjectiles(t,e,n,i,s,r){for(let o=this.projectiles.length-1;o>=0;o--){const l=this.projectiles[o];if(l.life-=t,l.life<=0){this.projectiles.splice(o,1);continue}l.x+=l.vx*t,l.z+=l.vz*t;const c=n.worldSize*.5;if(Math.abs(l.x)>c||Math.abs(l.z)>c){this.projectiles.splice(o,1);continue}if(e.invulnTimer<=0&&e.hp>0){const h=e.x-l.x,d=e.z-l.z,u=l.radius+.5;h*h+d*d<=u*u&&(this.projectiles.splice(o,1),this.applyDamageToPlayer(l.damage,e,i,s,r))}}}applyDamageToPlayer(t,e,n,i,s){if(e.invulnTimer>0||e.hp<=0)return;const r=Math.max(1,Math.round(t));let o=r,l=0;e.shield>0&&(l=Math.min(e.shield,o),e.shield-=l,o-=l);let c=0;if(o>0){const h=e.hp;e.hp=Math.max(0,e.hp-o),c=Math.max(0,Math.round(h-e.hp))}if(e.invulnTimer=.42,n.onPlaySfx(c>0?"hurt":"shield_hit"),n.onScreenShake(c>0?.34:.16),i({totalDamage:r,hpLost:c,shieldLost:Math.round(l)}),e.hp<=0&&e.revivesLeft>0){e.revivesLeft-=1,e.hp=Math.round(e.maxHp*.75),e.maxShield=Math.max(e.maxShield,40),e.shield=Math.round(e.maxShield*.6),e.invulnTimer=2.5;const h=100;for(const d of this.enemies){if(d.hp<=0||d.isBoss)continue;const u=d.x-e.x,f=d.z-e.z,g=u*u+f*f;if(g<=h&&g>.001){const v=Math.sqrt(g);d.x+=u/v*6.5,d.z+=f/v*6.5,this.stunTimers.set(d.id,1.5)}}n.onPlaySfx("revive"),n.onScreenShake(.45),n.onBanner("吴大师不屈契约生效！原地复苏震退敌群！","#facc15"),n.onSpawnFx("revive_wave",{x:e.x,z:e.z,radius:10,color:"#facc15"}),s()}}rebuildSpatialGrid(){this.spatialGrid.clear();for(const t of this.enemies){if(t.hp<=0)continue;const e=this.cellKey(Math.floor(t.x/Ts),Math.floor(t.z/Ts));let n=this.spatialGrid.get(e);n||(n=[],this.spatialGrid.set(e,n)),n.push(t)}}computeSeparationForce(t){const e=Math.floor(t.x/Ts),n=Math.floor(t.z/Ts);let i=0,s=0,r=0;for(let o=e-1;o<=e+1;o++)for(let l=n-1;l<=n+1;l++){const c=this.spatialGrid.get(this.cellKey(o,l));if(c)for(const h of c){if(h===t)continue;const d=t.x-h.x,u=t.z-h.z,f=t.radius+h.radius+.12,g=d*d+u*u;if(g<f*f)if(g>4e-4){const v=Math.sqrt(g),m=(f-v)/f*5.2;i+=d/v*m,s+=u/v*m}else i+=(t.id%2===0?1:-1)*2.5,s+=(t.id%3===0?1:-1)*2.5;if(r+=1,r>=16)return{fx:i,fz:s}}}return{fx:i,fz:s}}cellKey(t,e){return t+512<<10|e+512}cleanupEnemyMaps(t){this.stunTimers.delete(t),this.burnTickTimers.delete(t),this.bossStates.delete(t)}}const Yr=["boss_samukai","boss_pythor","boss_garmadon"];class vm{constructor(){w(this,"mode","boss_10m");w(this,"difficulty","standard");w(this,"customDifficulty",{...nn});w(this,"spawnTimer",0);w(this,"samukaiSpawned",!1);w(this,"pythorSpawned",!1);w(this,"garmadonSpawned",!1);w(this,"garmadonId",null);w(this,"victoryEmitted",!1);w(this,"nextEndlessBossAtSec",120);w(this,"endlessBossCount",0);w(this,"lastEndlessTier",0)}reset(t,e,n){this.mode=t,this.difficulty=e,this.customDifficulty=n?{...n}:{...nn},this.spawnTimer=.6,this.samukaiSpawned=!1,this.pythorSpawned=!1,this.garmadonSpawned=!1,this.garmadonId=null,this.victoryEmitted=!1,this.nextEndlessBossAtSec=120,this.endlessBossCount=0,this.lastEndlessTier=0}getDifficultyMods(){return Zn(this.difficulty,this.customDifficulty)}update(t,e,n,i,s,r,o){const l=this.getDifficultyMods();if(this.mode==="boss_10m"){if(this.garmadonSpawned&&!this.victoryEmitted&&!r.enemies.some(d=>(this.garmadonId!==null?d.id===this.garmadonId:d.kind==="boss_garmadon")&&d.hp>0))return this.victoryEmitted=!0,{victoryTriggered:!0};if(!this.samukaiSpawned&&e>=Ke.boss_samukai.spawnTimeSec){this.samukaiSpawned=!0;const h=this.pickSpawnPoint(n,i,s,17,21),d=r.spawnBoss("boss_samukai",h.x,h.z,l.enemyHpMult*1.15,l.enemyDamageMult*1.2,o);d.speed*=l.enemySpeedMult}if(!this.pythorSpawned&&e>=Ke.boss_pythor.spawnTimeSec){this.pythorSpawned=!0;const h=this.pickSpawnPoint(n,i,s,17,21),d=r.spawnBoss("boss_pythor",h.x,h.z,l.enemyHpMult*1.15,l.enemyDamageMult*1.2,o);d.speed*=l.enemySpeedMult}if(!this.garmadonSpawned&&e>=Ke.boss_garmadon.spawnTimeSec){this.garmadonSpawned=!0;const h=this.pickSpawnPoint(n,i,s,18,22),d=r.spawnBoss("boss_garmadon",h.x,h.z,l.enemyHpMult*1.15,l.enemyDamageMult*1.2,o);d.speed*=l.enemySpeedMult,this.garmadonId=d.id}return this.updateBossModeWaves(t,e,n,i,s,r),{victoryTriggered:!1}}const c=Math.floor(e/30);if(c>this.lastEndlessTier&&(this.lastEndlessTier=c,c%2===0&&o.onBanner(`无尽第 ${c+1} 浪：敌潮强度再次提升！`,"#f97316")),e>=this.nextEndlessBossAtSec){const h=Yr[this.endlessBossCount%Yr.length];this.endlessBossCount+=1,this.nextEndlessBossAtSec+=120;const d=1+(this.endlessBossCount-1)*.45,u=this.pickSpawnPoint(n,i,s,18,22),f=r.spawnBoss(h,u.x,u.z,l.enemyHpMult*1.15*d,l.enemyDamageMult*1.2*(1+(this.endlessBossCount-1)*.18),o);f.speed*=l.enemySpeedMult}return this.updateEndlessWaves(t,c,n,i,s,r),{victoryTriggered:!1}}updateBossModeWaves(t,e,n,i,s,r){const o=this.getDifficultyMods(),l=Math.min(1,e/600),c=Math.round((30+l*88)*Math.min(1.4,Math.max(.7,o.spawnRateMult)));if(this.spawnTimer-=t,this.spawnTimer>0)return;const h=Math.max(.3,1.08-l*.75);if(this.spawnTimer=h/o.spawnRateMult,r.enemies.length>=c)return;const d=e<75?2:e<240?3:e<450?4:5,u=o.enemyHpMult*(1+l*2.2),f=o.enemyDamageMult*(1+l*.85);for(let g=0;g<d&&!(r.enemies.length>=c);g++){const v=this.pickBossModeEnemyKind(e),m=v!=="shadow_elite"&&e>90&&Math.random()<.05+l*.07,p=this.pickSpawnPoint(n,i,s,17,23),y=r.spawnEnemy(v,p.x,p.z,u,f,m);y.speed*=o.enemySpeedMult}}updateEndlessWaves(t,e,n,i,s,r){const o=this.getDifficultyMods(),l=Math.min(150,Math.round((34+e*6)*Math.min(1.35,Math.max(.75,o.spawnRateMult))));if(this.spawnTimer-=t,this.spawnTimer>0)return;const c=Math.max(.22,1*Math.pow(.92,e));if(this.spawnTimer=c/o.spawnRateMult,r.enemies.length>=l)return;const h=Math.min(6,2+Math.floor(e/3)),d=o.enemyHpMult*(1+e*.25+Math.pow(e,1.32)*.038),u=o.enemyDamageMult*(1+e*.1),f=Math.min(1.55,1+e*.025)*o.enemySpeedMult;for(let g=0;g<h&&!(r.enemies.length>=l);g++){const v=this.pickEndlessEnemyKind(e),m=v!=="shadow_elite"&&e>=2&&Math.random()<Math.min(.2,.04+e*.012),p=this.pickSpawnPoint(n,i,s,17,24),y=r.spawnEnemy(v,p.x,p.z,d,u,m);y.speed*=f}}pickBossModeEnemyKind(t){const e=Math.random();return t<40?e<.7?"skeleton":"serpentine":t<105?e<.44?"skeleton":e<.78?"serpentine":"stone_charger":t<220?e<.32?"skeleton":e<.6?"serpentine":e<.8?"stone_charger":"bone_archer":e<.26?"skeleton":e<.5?"serpentine":e<.7?"stone_charger":e<.88?"bone_archer":"shadow_elite"}pickEndlessEnemyKind(t){const e=Math.random();return t<2?e<.6?"skeleton":"serpentine":t<4?e<.4?"skeleton":e<.7?"serpentine":e<.88?"stone_charger":"bone_archer":e<.25?"skeleton":e<.48?"serpentine":e<.68?"stone_charger":e<.86?"bone_archer":"shadow_elite"}pickSpawnPoint(t,e,n,i,s){for(let o=0;o<5;o++){const l=Math.random()*Math.PI*2,c=i+Math.random()*(s-i),h=t+Math.cos(l)*c,d=e+Math.sin(l)*c,u=n.clampToArena(h,d,2),f=n.resolveMovement(u.x,u.z,1);if((f.x-t)*(f.x-t)+(f.z-e)*(f.z-e)>=121)return f}const r=n.clampToArena(t+(t>0?-i:i),e+(e>0?-i:i),2);return n.resolveMovement(r.x,r.z,1)}}class _m{constructor(t=document.body){w(this,"container");w(this,"pressedKeys",new Set);w(this,"dashPressed",!1);w(this,"spinjitzuPressed",!1);w(this,"interactPressed",!1);w(this,"toggleMapPressed",!1);w(this,"togglePausePressed",!1);w(this,"pickCardIndex",null);w(this,"rerollPressed",!1);w(this,"zoomDelta",0);w(this,"resetZoomPressed",!1);w(this,"lastPinchDist",null);w(this,"touchMode","auto");w(this,"activeTouchDetected",!1);w(this,"inGame",!1);w(this,"joyPointerId",null);w(this,"joyMoveX",0);w(this,"joyMoveZ",0);w(this,"joyOriginX",0);w(this,"joyOriginY",0);w(this,"touchLayer");w(this,"joyBase");w(this,"joyStick");w(this,"btnDash");w(this,"btnSpin");w(this,"btnInteract");w(this,"btnMap");w(this,"btnPause");w(this,"disposed",!1);w(this,"onKeyDown",t=>{const e=t.code;(e==="Tab"||e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const n=t.target;if(n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA")){e==="Escape"&&n.blur();return}if(this.pressedKeys.add(e),this.activeTouchDetected&&this.touchMode==="auto"&&(this.activeTouchDetected=!1,this.updateTouchVisibility()),!t.repeat)switch(e){case"Space":case"ShiftLeft":case"ShiftRight":this.dashPressed=!0;break;case"KeyQ":this.spinjitzuPressed=!0;break;case"KeyE":this.interactPressed=!0;break;case"Tab":this.toggleMapPressed=!0;break;case"Escape":case"KeyP":this.togglePausePressed=!0;break;case"Digit1":case"Numpad1":this.pickCardIndex=0;break;case"Digit2":case"Numpad2":this.pickCardIndex=1;break;case"Digit3":case"Numpad3":this.pickCardIndex=2;break;case"KeyR":this.rerollPressed=!0;break;case"Equal":case"NumpadAdd":this.zoomDelta-=.14;break;case"Minus":case"NumpadSubtract":this.zoomDelta+=.14;break;case"Digit0":case"Numpad0":this.resetZoomPressed=!0;break}});w(this,"onKeyUp",t=>{this.pressedKeys.delete(t.code)});w(this,"onWindowBlur",()=>{this.pressedKeys.clear(),this.resetJoystick()});w(this,"onWheel",t=>{const e=t.target;if(e&&e.closest(".modal-scrollable"))return;const n=Math.sign(t.deltaY);n!==0&&(this.zoomDelta+=n*.08)});w(this,"onTouchPinchStart",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],n=t.touches[1];this.lastPinchDist=Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)});w(this,"onTouchPinchMove",t=>{if(!this.inGame||t.touches.length!==2){this.lastPinchDist=null;return}const e=t.touches[0],n=t.touches[1],i=Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY);if(this.lastPinchDist!==null&&i>10){const s=i-this.lastPinchDist;Math.abs(s)>1.5&&(this.zoomDelta-=s*.0055)}this.lastPinchDist=i});w(this,"onTouchPinchEnd",t=>{t.touches.length<2&&(this.lastPinchDist=null)});w(this,"onGlobalPointerDown",t=>{this.touchMode==="auto"&&(t.pointerType==="touch"?this.activeTouchDetected||(this.activeTouchDetected=!0,this.updateTouchVisibility()):t.pointerType==="mouse"&&this.activeTouchDetected&&(this.activeTouchDetected=!1,this.updateTouchVisibility()))});this.container=t,this.touchLayer=document.createElement("div"),this.touchLayer.className="touch-controls-layer hidden",this.joyBase=document.createElement("div"),this.joyBase.className="touch-joystick-base",this.joyStick=document.createElement("div"),this.joyStick.className="touch-joystick-knob",this.joyBase.appendChild(this.joyStick);const e=document.createElement("div");e.className="touch-action-cluster",this.btnInteract=this.createTouchButton("touch-btn touch-btn-interact","E","互动"),this.btnDash=this.createTouchButton("touch-btn touch-btn-dash","⚡","瞬步"),this.btnSpin=this.createTouchButton("touch-btn touch-btn-spin","旋","旋风"),e.appendChild(this.btnInteract),e.appendChild(this.btnDash),e.appendChild(this.btnSpin);const n=document.createElement("div");n.className="touch-util-cluster",this.btnMap=this.createTouchButton("touch-util-btn","图",""),this.btnPause=this.createTouchButton("touch-util-btn","停",""),n.appendChild(this.btnMap),n.appendChild(this.btnPause),this.touchLayer.appendChild(this.joyBase),this.touchLayer.appendChild(e),this.touchLayer.appendChild(n),this.container.appendChild(this.touchLayer),this.bindDesktopEvents(),this.bindTouchEvents(),this.updateTouchVisibility()}setTouchMode(t){this.touchMode=t,this.updateTouchVisibility()}setInGame(t){this.inGame=t,t||this.resetJoystick(),this.updateTouchVisibility()}setTouchButtonHints(t,e){this.btnSpin.classList.toggle("is-ready",t),this.btnInteract.classList.toggle("is-ready",e)}consumeInput(){let t=0,e=0;(this.pressedKeys.has("KeyA")||this.pressedKeys.has("ArrowLeft"))&&(t-=1),(this.pressedKeys.has("KeyD")||this.pressedKeys.has("ArrowRight"))&&(t+=1),(this.pressedKeys.has("KeyW")||this.pressedKeys.has("ArrowUp"))&&(e-=1),(this.pressedKeys.has("KeyS")||this.pressedKeys.has("ArrowDown"))&&(e+=1),(Math.abs(this.joyMoveX)>.01||Math.abs(this.joyMoveZ)>.01)&&(t+=this.joyMoveX,e+=this.joyMoveZ);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const i={moveX:t,moveZ:e,dashPressed:this.dashPressed,spinjitzuPressed:this.spinjitzuPressed,interactPressed:this.interactPressed,toggleMapPressed:this.toggleMapPressed,togglePausePressed:this.togglePausePressed,pickCardIndex:this.pickCardIndex,rerollPressed:this.rerollPressed,zoomDelta:this.zoomDelta,resetZoomPressed:this.resetZoomPressed};return this.dashPressed=!1,this.spinjitzuPressed=!1,this.interactPressed=!1,this.toggleMapPressed=!1,this.togglePausePressed=!1,this.pickCardIndex=null,this.rerollPressed=!1,this.zoomDelta=0,this.resetZoomPressed=!1,i}dispose(){this.disposed||(this.disposed=!0,window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("wheel",this.onWheel),window.removeEventListener("pointerdown",this.onGlobalPointerDown),window.removeEventListener("touchstart",this.onTouchPinchStart),window.removeEventListener("touchmove",this.onTouchPinchMove),window.removeEventListener("touchend",this.onTouchPinchEnd),window.removeEventListener("touchcancel",this.onTouchPinchEnd),this.container.classList.remove("has-touch-controls"),this.touchLayer.remove())}bindDesktopEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),window.addEventListener("wheel",this.onWheel,{passive:!0}),window.addEventListener("pointerdown",this.onGlobalPointerDown,{passive:!0}),window.addEventListener("touchstart",this.onTouchPinchStart,{passive:!0}),window.addEventListener("touchmove",this.onTouchPinchMove,{passive:!0}),window.addEventListener("touchend",this.onTouchPinchEnd,{passive:!0}),window.addEventListener("touchcancel",this.onTouchPinchEnd,{passive:!0})}createTouchButton(t,e,n){const i=document.createElement("button");i.type="button",i.className=t;const s=document.createElement("span");if(s.className="touch-btn-icon",s.textContent=e,i.appendChild(s),n){const r=document.createElement("span");r.className="touch-btn-label",r.textContent=n,i.appendChild(r)}return i}bindTouchEvents(){this.joyBase.addEventListener("pointerdown",i=>{if(this.joyPointerId!==null)return;i.preventDefault(),this.joyPointerId=i.pointerId,this.joyBase.setPointerCapture(i.pointerId);const s=this.joyBase.getBoundingClientRect();this.joyOriginX=s.left+s.width/2,this.joyOriginY=s.top+s.height/2,this.joyBase.classList.add("is-active"),this.updateJoystickFromPoint(i.clientX,i.clientY,46)}),this.joyBase.addEventListener("pointermove",i=>{i.pointerId===this.joyPointerId&&(i.preventDefault(),this.updateJoystickFromPoint(i.clientX,i.clientY,46))});const e=i=>{i.pointerId===this.joyPointerId&&this.resetJoystick()};this.joyBase.addEventListener("pointerup",e),this.joyBase.addEventListener("pointercancel",e);const n=(i,s)=>{i.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),i.classList.add("is-pressed"),s()});const r=()=>{i.classList.remove("is-pressed")};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),i.addEventListener("pointerleave",r)};n(this.btnDash,()=>{this.dashPressed=!0}),n(this.btnSpin,()=>{this.spinjitzuPressed=!0}),n(this.btnInteract,()=>{this.interactPressed=!0}),n(this.btnMap,()=>{this.toggleMapPressed=!0}),n(this.btnPause,()=>{this.togglePausePressed=!0})}updateJoystickFromPoint(t,e,n){const i=t-this.joyOriginX,s=e-this.joyOriginY,r=Math.hypot(i,s),o=Math.min(r,n),l=Math.atan2(s,i),c=Math.cos(l)*o,h=Math.sin(l)*o;this.joyStick.style.transform=`translate(${c.toFixed(1)}px, ${h.toFixed(1)}px)`;const d=o/n;if(d<.12)this.joyMoveX=0,this.joyMoveZ=0;else{const u=(d-.12)/.88;this.joyMoveX=Math.cos(l)*u,this.joyMoveZ=Math.sin(l)*u}}resetJoystick(){this.joyPointerId=null,this.joyMoveX=0,this.joyMoveZ=0,this.joyBase.classList.remove("is-active"),this.joyStick.style.transform="translate(0px, 0px)"}isTouchEnabled(){if(this.touchMode==="on")return!0;if(this.touchMode==="off"||typeof window>"u")return!1;if(this.activeTouchDetected)return!0;const t=window.matchMedia?window.matchMedia("(pointer: coarse)").matches:!1,e=window.matchMedia?window.matchMedia("(any-pointer: fine)").matches:!1;return t&&!e}updateTouchVisibility(){const t=this.inGame&&this.isTouchEnabled();this.touchLayer.classList.toggle("hidden",!t),this.container.classList.toggle("has-touch-controls",t)}}const Gs=new Map;function Ji(a,t,e,n,i){const s=Gs.get(a);if(s)return s;const r=document.createElement("canvas");r.width=t,r.height=e;const o=r.getContext("2d");o&&n(o,t,e);const l=new Zp(r);return l.colorSpace=i?.srgb===!1?fn:Fe,i?.repeatX||i?.repeatY?(l.wrapS=Xi,l.wrapT=Xi,l.repeat.set(i.repeatX??1,i.repeatY??1)):(l.wrapS=mn,l.wrapT=mn),i?.nearest?l.magFilter=He:(l.magFilter=Ye,l.minFilter=Pn),l.needsUpdate=!0,Gs.set(a,l),l}function xm(){for(const a of Gs.values())a.dispose();Gs.clear()}function ji(a,t,e,n,i,s){a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+n-s,e),a.quadraticCurveTo(t+n,e,t+n,e+s),a.lineTo(t+n,e+i-s),a.quadraticCurveTo(t+n,e+i,t+n-s,e+i),a.lineTo(t+s,e+i),a.quadraticCurveTo(t,e+i,t,e+i-s),a.lineTo(t,e+s),a.quadraticCurveTo(t,e,t+s,e),a.closePath()}function Mm(a){const t=me[a];return Ji(`ninja_face_${a}`,256,128,(e,n,i)=>{e.fillStyle=t.color,e.fillRect(0,0,n,i),e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,0,n,16),e.fillRect(0,i-14,n,14),e.fillStyle=t.accentColor,e.fillRect(0,22,n,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,34,n,3);const s=104,r=44,o=(n-s)/2,l=44;e.fillStyle="#18181b",ji(e,o-3,l-3,s+6,r+6,14),e.fill(),e.fillStyle="#ffd43b",ji(e,o,l,s,r,12),e.fill(),e.fillStyle=t.color,e.beginPath(),e.moveTo(o-4,l+r-12),e.lineTo(o+s*.5,l+r+5),e.lineTo(o+s+4,l+r-12),e.lineTo(o+s+4,l+r+10),e.lineTo(o-4,l+r+10),e.closePath(),e.fill();const c=n/2-22,h=n/2+22,d=l+22;a==="zane"?(e.fillStyle="#0ea5e9",e.beginPath(),e.arc(c,d,8.5,0,Math.PI*2),e.arc(h,d,8.5,0,Math.PI*2),e.fill(),e.fillStyle="#e0f2fe",e.beginPath(),e.arc(c-2,d-2,3.2,0,Math.PI*2),e.arc(h-2,d-2,3.2,0,Math.PI*2),e.fill()):(e.fillStyle="#111827",e.beginPath(),e.arc(c,d,7.5,0,Math.PI*2),e.arc(h,d,7.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(c-2.3,d-2.5,2.7,0,Math.PI*2),e.arc(h-2.3,d-2.5,2.7,0,Math.PI*2),e.fill()),e.strokeStyle=a==="kai"?"#451a03":a==="lloyd"?"#a16207":"#111827",e.lineWidth=4.5,e.lineCap="round",e.beginPath(),e.moveTo(c-11,d-12),e.lineTo(c+8,d-8),e.moveTo(h+11,d-12),e.lineTo(h-8,d-8),e.stroke(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(n/2,29,5,0,Math.PI*2),e.fill()})}function ym(a){const t=me[a];return Ji(`ninja_torso_${a}`,256,256,(e,n,i)=>{e.fillStyle=t.color,e.fillRect(0,0,n,i),e.fillStyle=t.visorColor,e.beginPath(),e.moveTo(n*.25,0),e.lineTo(n*.52,i*.58),e.lineTo(n*.75,0),e.lineTo(n*.62,0),e.lineTo(n*.5,i*.36),e.lineTo(n*.38,0),e.closePath(),e.fill(),e.strokeStyle=t.accentColor,e.lineWidth=6,e.beginPath(),e.moveTo(n*.3,0),e.lineTo(n*.54,i*.58),e.moveTo(n*.7,0),e.lineTo(n*.46,i*.58),e.stroke(),e.fillStyle="#18181b",e.fillRect(0,i*.72,n,i*.16),e.fillStyle=t.accentColor,ji(e,n*.4,i*.7,n*.2,i*.2,8),e.fill(),e.fillStyle=t.accentColor,e.beginPath(),e.arc(n*.68,i*.38,20,0,Math.PI*2),e.fill(),e.fillStyle=t.visorColor,e.beginPath(),e.arc(n*.68,i*.38,12,0,Math.PI*2),e.fill()})}function Sm(a){return Ji(`enemy_face_${a}`,256,128,(t,e,n)=>{const i=e/2,s=n/2;if(a==="skeleton"||a==="bone_archer"){t.fillStyle=a==="bone_archer"?"#cbd5e1":"#f1f5f9",t.fillRect(0,0,e,n),t.fillStyle="#0f172a",t.beginPath(),t.arc(i-24,s-8,13,0,Math.PI*2),t.arc(i+24,s-8,13,0,Math.PI*2),t.fill(),t.fillStyle=a==="bone_archer"?"#38bdf8":"#ef4444",t.beginPath(),t.arc(i-24,s-8,4.5,0,Math.PI*2),t.arc(i+24,s-8,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#0f172a",t.beginPath(),t.moveTo(i,s+2),t.lineTo(i-6,s+14),t.lineTo(i+6,s+14),t.closePath(),t.fill(),t.fillRect(i-30,s+24,60,14),t.fillStyle="#f8fafc";for(let o=-24;o<=20;o+=12)t.fillRect(i+o,s+25,8,12);return}if(a==="serpentine"||a==="boss_pythor"){const o=a==="boss_pythor";t.fillStyle=o?"#7c3aed":"#4d7c0f",t.fillRect(0,0,e,n),t.fillStyle=o?"#5b21b6":"#365314";for(let l=0;l<e;l+=28)t.beginPath(),t.arc(l,18,9,0,Math.PI*2),t.fill();t.fillStyle=o?"#f43f5e":"#facc15",t.beginPath(),t.ellipse(i-24,s-6,13,9,-.25,0,Math.PI*2),t.ellipse(i+24,s-6,13,9,.25,0,Math.PI*2),t.fill(),t.fillStyle="#09090b",t.fillRect(i-26,s-14,4,16),t.fillRect(i+22,s-14,4,16),t.fillStyle="#18181b",ji(t,i-32,s+16,64,18,6),t.fill(),t.fillStyle="#fef08a",t.beginPath(),t.moveTo(i-24,s+16),t.lineTo(i-18,s+30),t.lineTo(i-12,s+16),t.moveTo(i+12,s+16),t.lineTo(i+18,s+30),t.lineTo(i+24,s+16),t.fill();return}if(a==="stone_charger"){t.fillStyle="#27272a",t.fillRect(0,0,e,n),t.strokeStyle="#f97316",t.lineWidth=4,t.beginPath(),t.moveTo(i-48,12),t.lineTo(i-18,42),t.moveTo(i+48,16),t.lineTo(i+20,44),t.stroke(),t.fillStyle="#fb923c",t.fillRect(i-34,s-10,22,11),t.fillRect(i+12,s-10,22,11),t.fillStyle="#fef08a",t.fillRect(i-28,s-7,10,5),t.fillRect(i+18,s-7,10,5),t.fillStyle="#f97316",t.fillRect(i-26,s+20,52,8);return}if(a==="boss_samukai"){t.fillStyle="#e2e8f0",t.fillRect(0,0,e,n),t.fillStyle="#7f1d1d",t.fillRect(0,0,e,28),t.fillStyle="#b91c1c",t.fillRect(i-42,s+12,84,34),t.fillStyle="#09090b",t.beginPath(),t.arc(i-24,s-8,14,0,Math.PI*2),t.arc(i+24,s-8,14,0,Math.PI*2),t.fill(),t.fillStyle="#ef4444",t.beginPath(),t.arc(i-24,s-8,6,0,Math.PI*2),t.arc(i+24,s-8,6,0,Math.PI*2),t.fill(),t.fillStyle="#f8fafc",t.fillRect(i-22,s+18,8,14),t.fillRect(i-4,s+18,8,14),t.fillRect(i+14,s+18,8,14);return}const r=a==="boss_garmadon";t.fillStyle="#141418",t.fillRect(0,0,e,n),t.fillStyle=r?"#a855f7":"#7c3aed",t.globalAlpha=.25,t.fillRect(0,0,e,n),t.globalAlpha=1,t.fillStyle=r?"#ef4444":"#c084fc",t.beginPath(),t.moveTo(i-38,s-16),t.lineTo(i-10,s-4),t.lineTo(i-34,s+4),t.closePath(),t.fill(),t.beginPath(),t.moveTo(i+38,s-16),t.lineTo(i+10,s-4),t.lineTo(i+34,s+4),t.closePath(),t.fill(),t.fillStyle="#f8fafc",ji(t,i-28,s+18,56,15,5),t.fill(),t.fillStyle="#18181b";for(let o=i-18;o<=i+18;o+=12)t.fillRect(o,s+18,2.5,15)})}function As(a,t,e,n=12,i=12){return Ji(`ground_stud_${a}_${n}_${i}`,256,256,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);const l=4,c=r/l;s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=3;for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=h*c,f=d*c;(h+d)%2===0&&(s.fillStyle=e,s.globalAlpha=.08,s.fillRect(u+2,f+2,c-4,c-4),s.globalAlpha=1),s.strokeRect(u,f,c,c);const g=u+c*.5,v=f+c*.5,m=c*.27;s.fillStyle="rgba(0,0,0,0.28)",s.beginPath(),s.arc(g+2,v+3,m,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(g,v,m,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2.5,s.beginPath(),s.arc(g-1,v-1,m*.85,Math.PI*.9,Math.PI*1.9),s.stroke()}},{repeatX:n,repeatY:i})}function Rn(a,t=4,e=4){return Ji(`pattern_${a}_${t}_${e}`,256,256,(n,i,s)=>{if(a==="roof_red"||a==="roof_jade"){const l=a==="roof_red"?"#b91c1c":"#047857",c=a==="roof_red"?"#7f1d1d":"#064e3b",h=a==="roof_red"?"#ef4444":"#10b981";n.fillStyle=l,n.fillRect(0,0,i,s);const d=8,u=s/d;for(let f=0;f<d;f++){n.fillStyle=c,n.fillRect(0,f*u+u-5,i,5);for(let g=0;g<i;g+=32)n.fillStyle=h,n.globalAlpha=.25,n.beginPath(),n.arc(g+16,f*u+12,10,0,Math.PI),n.fill(),n.globalAlpha=1}return}if(a==="wood_plank"){n.fillStyle="#92400e",n.fillRect(0,0,i,s);for(let l=0;l<s;l+=32){n.fillStyle=l%64===0?"#78350f":"#a16207",n.fillRect(0,l+2,i,28);for(let c=32;c<i;c+=64)n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(c,l+16,6,0,Math.PI*2),n.fill()}return}if(a==="water_stud"){n.fillStyle="#0284c7",n.fillRect(0,0,i,s);for(let l=0;l<s;l+=64)for(let c=0;c<i;c+=64)n.fillStyle="rgba(186, 230, 253, 0.22)",n.beginPath(),n.arc(c+32,l+32,18,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(224, 242, 254, 0.35)",n.lineWidth=3,n.beginPath(),n.arc(c+32,l+32,24,0,Math.PI*1.2),n.stroke();return}n.fillStyle="#991b1b",n.fillRect(0,0,i,s);const r=32,o=64;n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=3;for(let l=0;l<s/r;l++){const c=l%2*(o/2);for(let h=-1;h<i/o+1;h++)n.strokeRect(h*o+c,l*r,o,r)}},{repeatX:t,repeatY:e})}let qn=null;function Io(){return qn||(qn={headCyl:new It(.27,.27,.44,16),stud:new It(.13,.13,.09,12),torso:new Dt(.56,.56,.34),hip:new Dt(.54,.14,.3),leg:new Dt(.22,.42,.28),arm:new Dt(.16,.44,.18),claw:new Ii(.085,.032,8,12,Math.PI*1.45),shoulder:new Dt(.24,.2,.34),swordBlade:new Dt(.07,.72,.04),swordHilt:new It(.035,.035,.18,8),cape:new Dt(.56,.68,.06),tailSeg:new It(.2,.26,.34,12)},qn)}const Hs=new Map;let pn=null;function bm(){return pn||(pn={flash:new re({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.9,roughness:.2}),chill:new re({color:"#bae6fd",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.25}),burn:new re({color:"#fed7aa",emissive:"#f97316",emissiveIntensity:.5,roughness:.35})},pn)}function Cs(a,t,e=.45,n=.15,i,s,r=0){const o=Hs.get(a);if(o)return o;const l=new re({color:t,roughness:e,metalness:n,map:i??null,emissive:s?new Wt(s):new Wt("#000000"),emissiveIntensity:r});return Hs.set(a,l),l}function Em(){qn&&(Object.values(qn).forEach(a=>a.dispose()),qn=null);for(const a of Hs.values())a.dispose();Hs.clear(),pn&&(pn.flash.dispose(),pn.chill.dispose(),pn.burn.dispose(),pn=null)}function Vs(a){const t=Io().claw,e=new z(t,a);return e.rotation.x=Math.PI*.5,e.rotation.z=-Math.PI*.22,e.position.set(0,-.25,.04),e}function Uo(a){a.traverse(t=>{t instanceof z&&(t.castShadow=!0,t.receiveShadow=!0)})}function wm(a){const t=me[a],e=Io(),n=new Pt,i=new Pt;n.add(i);const s=new re({color:t.color,roughness:.35,metalness:.12}),r=new re({color:t.accentColor,roughness:.28,metalness:.35}),o=new re({color:t.visorColor,roughness:.45,metalness:.15}),l=new re({color:"#ffd43b",roughness:.35,metalness:.05}),c=new re({map:Mm(a),roughness:.32,metalness:.05}),h=new re({map:ym(a),roughness:.38,metalness:.1}),d=new re({color:"#fbbf24",roughness:.2,metalness:.78,emissive:"#f59e0b",emissiveIntensity:.15}),u=[s,r,o,l,c,h],f=new z(e.hip,o);f.position.y=.46,i.add(f);const g=new Pt;g.position.set(-.14,.42,0);const v=new z(e.leg,s);v.position.y=-.21,g.add(v),i.add(g);const m=new Pt;m.position.set(.14,.42,0);const p=new z(e.leg,s);p.position.y=-.21,m.add(p),i.add(m);const y=[s,s,s,s,h,s],_=new z(e.torso,y);_.position.y=.81,i.add(_);const M=new z(e.shoulder,r);M.position.set(-.32,1.04,0),M.scale.set(.7,.65,.85),i.add(M);const P=new z(e.shoulder,r);P.position.set(.32,1.04,0),P.scale.set(.7,.65,.85),i.add(P);const T=new Pt;T.position.set(-.36,1,0);const C=new z(e.arm,s);C.position.y=-.18,T.add(C),T.add(Vs(l)),i.add(T);const D=new Pt;D.position.set(.36,1,0);const E=new z(e.arm,s);E.position.y=-.18,D.add(E),D.add(Vs(l)),i.add(D);const x=new Pt;x.position.y=1.32,i.add(x);const R=[c,s,s],k=new z(e.headCyl,R);k.rotation.y=Math.PI,x.add(k);const O=new z(new It(.285,.295,.14,16),s);O.position.y=.19,x.add(O);const $=new z(e.stud,r);$.position.y=.29,x.add($);const j=new Dt(.08,.04,.42),W=new z(j,r);W.position.set(-.09,.09,-.34),W.rotation.y=.24,x.add(W);const Z=new z(j,r);Z.position.set(.09,.06,-.34),Z.rotation.y=-.24,x.add(Z);const G=new Pt;if(G.position.set(0,.85,-.22),i.add(G),t.weaponType==="katana"||t.weaponType==="dao"){const Ct=t.weaponType==="katana"?2:1;for(let wt=0;wt<Ct;wt++){const Xt=new Pt,I=new z(e.swordBlade,d);I.position.y=.22;const Se=new z(e.swordHilt,o);Se.position.y=-.22,Xt.add(I,Se),Xt.rotation.z=Ct===2?wt===0?.55:-.55:.48,Xt.position.x=Ct===2?wt===0?-.05:.05:0,G.add(Xt)}}else if(t.weaponType==="nunchaku"){const Ct=new It(.04,.04,.36,8),wt=new z(Ct,d);wt.position.set(-.1,0,0),wt.rotation.z=.35;const Xt=new z(Ct,d);Xt.position.set(.1,0,0),Xt.rotation.z=-.35,G.add(wt,Xt)}else if(t.weaponType==="shuriken"){const Ct=new z(new Qn(.24,0),d);Ct.scale.set(1,1,.24),G.add(Ct)}else{const Ct=new z(new It(.035,.035,1.05,8),o);Ct.rotation.z=-.45;const wt=new z(new Dt(.42,.14,.05),d);wt.position.set(-.18,.42,0),wt.rotation.z=-.2,G.add(Ct,wt)}Uo(i);const tt=new Pt;tt.visible=!1,n.add(tt);const at=new Wt(t.color),vt=new Wt(t.accentColor),zt=new de({color:at,transparent:!0,opacity:.42,side:oe,depthWrite:!1}),Qt=new de({color:vt,transparent:!0,opacity:.62,side:oe,depthWrite:!1}),q=new de({color:vt,transparent:!0,opacity:.8,side:oe,depthWrite:!1}),et=new z(new Me(1.55,2.3,18,1,!0),zt);et.rotation.x=Math.PI,et.position.y=1.15,tt.add(et);const gt=new z(new Me(1.02,2,14,1,!0),Qt);gt.rotation.x=Math.PI,gt.position.y=1.05,tt.add(gt);const ot=[];for(let Ct=0;Ct<3;Ct++){const wt=.68+Ct*.42,Xt=new z(new Ii(wt,.055,8,24),q);Xt.rotation.x=Math.PI*.5+(Ct%2===0?.14:-.14),Xt.position.y=.45+Ct*.52,tt.add(Xt),ot.push(Xt)}let yt=0,Tt=0,Ot=t.color;return{group:n,update(Ct,wt,Xt,I,Se,Ht){if(n.rotation.y=Xt,Se){tt.visible=!0,Ht&&Ht!==Ot&&(Ot=Ht,zt.color.set(Ht)),Tt+=Ct*24,i.rotation.y=Tt,i.position.y=.12+Math.sin(Tt*.6)*.05,i.rotation.x=0,et.rotation.y=Tt*.8,gt.rotation.y=-Tt*1.15,ot.forEach((Vt,St)=>{Vt.rotation.z=Tt*(St%2===0?1.2:-1.4);const ee=1+Math.sin(Tt*.35+St)*.08;Vt.scale.set(ee,ee,1)}),T.rotation.z=-1.1,D.rotation.z=1.1,T.rotation.x=0,D.rotation.x=0,g.rotation.x=.25,m.rotation.x=-.25;return}if(tt.visible=!1,i.rotation.y=0,T.rotation.z=0,D.rotation.z=0,wt>.25||I){const Vt=I?18:Math.min(15,7+wt*.9);yt+=Ct*Vt;const St=Math.sin(yt)*(I?.85:.62);g.rotation.x=St,m.rotation.x=-St,T.rotation.x=-St*.85,D.rotation.x=St*.85,i.position.y=Math.abs(Math.cos(yt))*.06,i.rotation.x=I?.32:.09,W.rotation.x=-.22+Math.sin(yt*1.5)*.16,Z.rotation.x=-.22-Math.sin(yt*1.5)*.16}else yt+=Ct*2.5,g.rotation.x*=.82,m.rotation.x*=.82,T.rotation.x*=.82,D.rotation.x*=.82,i.rotation.x*=.82,i.position.y=Math.sin(yt)*.025,W.rotation.x=-.08+Math.sin(yt)*.05,Z.rotation.x=-.08-Math.sin(yt)*.05},setFlash(Ct){for(const wt of u)wt.emissive.set(Ct?"#ffffff":"#000000"),wt.emissiveIntensity=Ct?.85:0}}}function Tm(a){const t=Io(),e=new Pt,n=new Pt;e.add(n);const i=a==="boss_samukai"||a==="boss_pythor"||a==="boss_garmadon",r={skeleton:{main:"#e2e8f0",accent:"#94a3b8",dark:"#334155",scale:.96},bone_archer:{main:"#cbd5e1",accent:"#38bdf8",dark:"#1e293b",scale:.96},serpentine:{main:"#65a30d",accent:"#facc15",dark:"#365314",scale:1},stone_charger:{main:"#3f3f46",accent:"#f97316",dark:"#18181b",scale:1.32},shadow_elite:{main:"#2e1065",accent:"#c084fc",dark:"#09090b",scale:1.24},boss_samukai:{main:"#f1f5f9",accent:"#dc2626",dark:"#450a0a",scale:1.95},boss_pythor:{main:"#7c3aed",accent:"#a3e635",dark:"#3b0764",scale:2.05},boss_garmadon:{main:"#18181b",accent:"#a855f7",dark:"#09090b",scale:2.3}}[a];n.scale.setScalar(r.scale);const o=Cs(`${a}_main`,r.main,.45,.15),l=Cs(`${a}_accent`,r.accent,.35,.3,void 0,i||a==="stone_charger"||a==="shadow_elite"?r.accent:void 0,i?.28:.15),c=Cs(`${a}_dark`,r.dark,.55,.2),h=Cs(`${a}_face`,"#ffffff",.35,.05,Sm(a)),d=[],u=(x,R)=>{x.userData.origMat=R,d.push(x)};let f=null,g=null;const v=[];if(a==="serpentine"||a==="boss_pythor"){const x=new z(t.tailSeg,o);x.position.set(0,.34,0),u(x,o),n.add(x);for(let R=0;R<3;R++){const k=new z(t.tailSeg,R%2===0?l:o);k.scale.set(.82-R*.16,.72,.82-R*.16),k.position.set(0,.18,-.28-R*.24),k.rotation.x=Math.PI*.38,u(k,k.material),n.add(k),v.push(k)}}else{const x=new z(t.hip,c);x.position.y=.46,u(x,c),n.add(x),f=new Pt,f.position.set(-.14,.42,0);const R=new z(t.leg,c);R.position.y=-.21,u(R,c),f.add(R),n.add(f),g=new Pt,g.position.set(.14,.42,0);const k=new z(t.leg,c);k.position.y=-.21,u(k,c),g.add(k),n.add(g)}const m=a==="serpentine"||a==="boss_pythor"?.76:.81,p=new z(t.torso,o);p.position.y=m,a==="stone_charger"&&p.scale.set(1.22,1.05,1.15),u(p,o),n.add(p);const y=new Pt;y.position.y=m+.51,n.add(y);const _=[h,o,o],M=new z(t.headCyl,_);M.rotation.y=Math.PI,u(M,_),y.add(M);const P=new z(t.stud,o);if(P.position.y=.25,u(P,o),y.add(P),a==="bone_archer"){const x=new z(new It(.3,.32,.22,12),c);x.position.y=.16,u(x,c),y.add(x)}else if(a==="serpentine"||a==="boss_pythor"){const x=new z(new Me(.18,.42,6),l);x.position.set(0,.34,-.05),x.rotation.x=-.4,u(x,l),y.add(x)}else if(a==="stone_charger"){const x=new z(new Me(.08,.28,6),l);x.position.set(-.22,.24,.06),x.rotation.z=.5;const R=new z(new Me(.08,.28,6),l);R.position.set(.22,.24,.06),R.rotation.z=-.5,u(x,l),u(R,l),y.add(x,R)}else if(a==="shadow_elite"){const x=new z(t.cape,c);x.position.set(0,m-.12,-.22),x.rotation.x=.16,u(x,c),n.add(x)}else if(a==="boss_samukai"){const x=new z(new It(.32,.34,.2,12),c);x.position.y=.2;const R=new z(new Dt(.54,.14,.12),l);R.position.y=.32,u(x,c),u(R,l),y.add(x,R)}else if(a==="boss_garmadon"){const x=new z(new It(.33,.36,.24,12),c);x.position.y=.18;const R=new z(new Dt(.46,.16,.38),l);R.position.y=.36;const k=new z(new Me(.07,.35,6),l);k.position.set(-.26,.36,.08),k.rotation.z=.45;const O=new z(new Me(.07,.35,6),l);O.position.set(.26,.36,.08),O.rotation.z=-.45,u(x,c),u(R,l),u(k,l),u(O,l),y.add(x,R,k,O);const $=new z(t.cape,l);$.position.set(0,m-.14,-.24),$.rotation.x=.2,u($,l),n.add($)}const T=[],C=(x,R)=>{const k=new Pt;k.position.set(-.37,x,0);const O=new z(t.arm,o);O.position.y=-.18;const $=Vs(c);u(O,o),u($,c),k.add(O,$);const j=new Pt;j.position.set(.37,x,0);const W=new z(t.arm,o);W.position.y=-.18;const Z=Vs(c);if(u(W,o),u(Z,c),j.add(W,Z),a==="bone_archer"){const G=new z(new Ii(.26,.035,6,12,Math.PI),l);G.rotation.z=-Math.PI*.5,G.position.set(0,-.26,.22),u(G,l),j.add(G)}else{const G=new z(t.swordBlade,l);if(G.position.set(0,-.26,.34),G.rotation.x=Math.PI*.45,u(G,l),j.add(G),a==="shadow_elite"||a==="boss_samukai"||a==="boss_garmadon"){const tt=new z(t.swordBlade,l);tt.position.set(0,-.26,.34),tt.rotation.x=Math.PI*.45,u(tt,l),k.add(tt)}}n.add(k,j),T.push(k,j)};C(m+.19),(a==="boss_samukai"||a==="boss_garmadon")&&C(m-.07),Uo(n);let D=Math.random()*Math.PI*2,E="normal";return{group:e,update(x,R,k,O,$,j){e.rotation.y=k;const W=R>.1?6+R*1.1:2.5;D+=x*W;const Z=R>.1?Math.sin(D)*.55:Math.sin(D)*.08;f&&g&&(f.rotation.x=Z,g.rotation.x=-Z),v.forEach((tt,at)=>{tt.position.x=Math.sin(D-at*.7)*(.09+at*.05)}),T.forEach((tt,at)=>{const vt=at%2===0?-1:1;tt.rotation.x=-.35+Z*.65*vt}),n.position.y=R>.1?Math.abs(Math.cos(D))*.05:0;const G=O>0?"flash":$>0?"chill":j>0?"burn":"normal";if(G!==E){E=G;const tt=bm();for(const at of d)at.material=G==="normal"?at.userData.origMat:tt[G]}}}}function Am(a){const t=new Pt,e=new re({color:"#fbbf24",roughness:.22,metalness:.78,emissive:"#d97706",emissiveIntensity:.25}),n=new re({color:"#1e293b",roughness:.45,metalness:.35});if(a==="gold_titan"){const i=new z(new Dt(1.4,1.5,.9),e);i.position.y=2;const s=new z(new It(.28,.28,.15,16),new de({color:"#38bdf8"}));s.rotation.x=Math.PI*.5,s.position.set(0,2.1,.45);const r=new z(new Dt(.68,.58,.62),e);r.position.y=3.05;const o=new z(new Dt(.48,1.2,.56),n);o.position.set(-.42,.6,0);const l=new z(new Dt(.48,1.2,.56),n);l.position.set(.42,.6,0);const c=new z(new Dt(.45,1.35,.48),e);c.position.set(-1.05,1.9,.2);const h=new z(new Dt(.45,1.35,.48),e);h.position.set(1.05,1.9,.2),t.add(i,s,r,o,l,c,h)}else if(a==="element_dragon"){const i=new re({color:"#22c55e",emissive:"#15803d",emissiveIntensity:.3,roughness:.3}),s=new z(new Dt(.85,.65,1.15),i);s.position.set(0,2.5,1.2);const r=new z(new Me(.1,.6,6),e);r.position.set(-.28,2.95,.9),r.rotation.x=-.5;const o=r.clone();o.position.x=.28;const l=new z(new Dt(.95,.72,1.9),i);l.position.set(0,2.4,-.2);const c=new Dt(2.1,.08,1),h=new z(c,e);h.position.set(-1.45,2.65,-.1),h.rotation.z=.24;const d=new z(c,e);d.position.set(1.45,2.65,-.1),d.rotation.z=-.24,t.add(s,r,o,l,h,d)}else if(a==="bounty_barrage"){const i=new re({color:"#dc2626",emissive:"#991b1b",emissiveIntensity:.35,transparent:!0,opacity:.88}),s=new z(new Dt(1.4,.7,3),i);s.position.y=4.2;const r=new z(new Me(.65,1.1,4),e);r.rotation.x=Math.PI*.5,r.rotation.y=Math.PI*.25,r.position.set(0,4.3,1.95);const o=new de({color:"#fef3c7",transparent:!0,opacity:.85,side:oe}),l=new z(new Ge(1.5,1.4),o);l.position.set(0,5.2,0),t.add(s,r,l)}else if(a==="spinjitzu_turret"){const i=new re({color:"#2563eb",emissive:"#1d4ed8",emissiveIntensity:.25,roughness:.3}),s=new z(new It(.65,.8,.45,8),n);s.position.y=.22;const r=new z(new It(.48,.52,.62,12),i);r.position.y=.75;const o=new It(.08,.08,.95,8),l=new z(o,e);l.rotation.x=Math.PI*.5,l.position.set(-.22,.82,.55);const c=l.clone();c.position.x=.22,t.add(s,r,l,c)}else{const i=new de({color:"#fef08a"}),s=new z(new It(.45,.38,.85,8),i);s.position.y=1.95;const r=new z(new Me(.62,.35,8),e);r.position.y=2.52;const o=new z(new It(.32,.2,.22,8),n);o.position.y=1.42;const l=new z(new Ii(1.15,.05,8,28),new de({color:"#fde047",transparent:!0,opacity:.75}));l.rotation.x=Math.PI*.5,l.position.y=.2,t.add(s,r,o,l)}return Uo(t),t}const Zr=280,Rs={silver:"#cbd5e1",gold:"#facc15",blue:"#38bdf8",purple:"#c084fc"};class Cm{constructor(t){w(this,"scene");w(this,"root",new Pt);w(this,"brickGeo",new Dt(.26,.18,.36));w(this,"ringGeo",new Ti(.76,1,32));w(this,"discGeo",new qs(1,28));w(this,"slashGeo",new Ti(.55,1,20,1,-.85,1.7));w(this,"pillarGeo",new It(.55,.95,7.5,16,1,!0));w(this,"planeGeo",new Ge(1,1));w(this,"spikeGeo",new Me(.24,.95,5));w(this,"xpGeo",new Qn(.26,0));w(this,"studBaseGeo",new It(.26,.26,.1,14));w(this,"studTopGeo",new It(.15,.15,.08,12));w(this,"colorMatCache",new Map);w(this,"xpMat",new re({color:"#22d3ee",emissive:"#06b6d4",emissiveIntensity:.65,roughness:.18,metalness:.2}));w(this,"studMats");w(this,"brickPool",[]);w(this,"brickCursor",0);w(this,"activeFxList",[]);w(this,"activePickups",new Map);w(this,"freeXpPool",[]);w(this,"freeStudPool",[]);w(this,"elapsedTime",0);this.scene=t,this.root.name="LegoFxRoot",this.scene.add(this.root),this.studMats={silver:this.makeStudMat(Rs.silver),gold:this.makeStudMat(Rs.gold),blue:this.makeStudMat(Rs.blue),purple:this.makeStudMat(Rs.purple)};const e=this.getBrickMat("#e2e8f0");for(let n=0;n<Zr;n++){const i=new z(this.brickGeo,e);i.visible=!1,this.root.add(i),this.brickPool.push({active:!1,mesh:i,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,age:0,life:.8,baseScale:1})}}makeStudMat(t){return new re({color:t,emissive:t,emissiveIntensity:.28,roughness:.22,metalness:.72})}getBrickMat(t){const e=this.colorMatCache.get(t);if(e)return e;const n=new re({color:t,roughness:.38,metalness:.18});return this.colorMatCache.set(t,n),n}spawnBrickBurst(t,e,n,i=10){const s=this.getBrickMat(n),r=Math.min(28,Math.max(1,i));for(let o=0;o<r;o++){const l=this.brickPool[this.brickCursor];this.brickCursor=(this.brickCursor+1)%Zr;const c=Math.random()*Math.PI*2,h=2.6+Math.random()*5.8;l.active=!0,l.mesh.material=s,l.mesh.visible=!0,l.mesh.position.set(t+(Math.random()-.5)*.45,.55+Math.random()*.6,e+(Math.random()-.5)*.45),l.mesh.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),l.baseScale=.65+Math.random()*.65,l.mesh.scale.setScalar(l.baseScale),l.vx=Math.cos(c)*h,l.vy=3.8+Math.random()*4.5,l.vz=Math.sin(c)*h,l.rx=(Math.random()-.5)*14,l.ry=(Math.random()-.5)*14,l.rz=(Math.random()-.5)*14,l.age=0,l.life=.65+Math.random()*.4}}spawnSkillFx(t,e){const n=Number(e.x??0),i=Number(e.z??0),s=e.tx!==void 0?Number(e.tx):e.toX!==void 0?Number(e.toX):n,r=e.tz!==void 0?Number(e.tz):e.toZ!==void 0?Number(e.toZ):i,o=Math.max(.5,Number(e.radius??e.range??3.6)),l=Number(e.angle??e.facing??0),c=Math.max(.12,Number(e.duration??.38)),h=String(e.color??this.defaultColorForFx(t));if(t==="charge_line"){const g=Math.max(2,Number(e.length??11)),v=Math.max(.6,Number(e.width??1.5)),m=e.tx!==void 0||e.toX!==void 0?Math.atan2(s-n,r-i):l,p=new Pt;p.position.set(n,.06,i),p.rotation.y=m;const y=new de({color:"#ef4444",transparent:!0,opacity:.36,side:oe,depthWrite:!1}),_=new de({color:"#fca5a5",transparent:!0,opacity:.85,side:oe,depthWrite:!1}),M=new z(this.planeGeo,y);M.rotation.x=-Math.PI*.5,M.scale.set(v,g,1),M.position.set(0,0,g*.5);const P=new z(this.planeGeo,_);P.rotation.x=-Math.PI*.5,P.scale.set(.1,g,1),P.position.set(-v*.5,.01,g*.5);const T=P.clone();T.position.x=v*.5,p.add(M,P,T),this.root.add(p),this.activeFxList.push({kind:"charge_line",group:p,age:0,duration:Math.max(.35,c),startScale:1,endScale:1,spinSpeed:0,mats:[y,_]});return}if(t==="warn_circle"||t==="danger_circle"){const g=new Pt;g.position.set(n,.06,i);const v=new de({color:"#ef4444",transparent:!0,opacity:.82,side:oe,depthWrite:!1}),m=new de({color:"#dc2626",transparent:!0,opacity:.28,side:oe,depthWrite:!1}),p=new z(this.ringGeo,v);p.rotation.x=-Math.PI*.5,p.scale.setScalar(o);const y=new z(this.discGeo,m);y.rotation.x=-Math.PI*.5,y.scale.setScalar(.05),g.add(p,y),this.root.add(g),this.activeFxList.push({kind:"warn_circle",group:g,age:0,duration:Math.max(.45,c),startScale:o,endScale:o,spinSpeed:0,mats:[v,m],innerFill:y});return}if(t==="thunder_shuriken"||t==="lightning"||t==="chain_lightning"){const g=new Pt,v=s-n,m=r-i,p=Math.hypot(v,m)||4,y=6,_=[];for(let E=0;E<=y;E++){const x=E/y,R=E===0||E===y?0:(Math.random()-.5)*.85,k=n+v*x+-m/p*R,O=i+m*x+v/p*R;_.push(new F(k,.85+E%2*.25,O))}const M=new Ce().setFromPoints(_),P=new Fl({color:h,transparent:!0,opacity:1}),T=new Aa(M,P);g.add(T);const C=new de({color:"#fde047",transparent:!0,opacity:.75,side:oe,depthWrite:!1}),D=new z(this.ringGeo,C);D.rotation.x=-Math.PI*.5,D.position.set(s,.08,r),D.scale.setScalar(1.2),g.add(D),this.root.add(g),this.activeFxList.push({kind:"lightning",group:g,age:0,duration:.24,startScale:1,endScale:1,spinSpeed:0,mats:[P,C]});return}if(t==="flame_slash"||t==="slash"){const g=new Pt;g.position.set(n,.78,i),g.rotation.y=l;const v=new de({color:h,transparent:!0,opacity:.85,side:oe,depthWrite:!1}),m=new z(this.slashGeo,v);m.rotation.x=-Math.PI*.5,m.rotation.z=-Math.PI*.5,g.add(m),this.root.add(g),this.activeFxList.push({kind:"flame_slash",group:g,age:0,duration:.28,startScale:o*.45,endScale:o,spinSpeed:3.5,mats:[v]});return}if(t==="earth_hammer"||t==="quake"||t==="shockwave"){const g=new Pt;g.position.set(n,.08,i);const v=new de({color:h,transparent:!0,opacity:.85,side:oe,depthWrite:!1}),m=new z(this.ringGeo,v);m.rotation.x=-Math.PI*.5,g.add(m);const p=new re({color:"#92400e",emissive:h,emissiveIntensity:.3,roughness:.7,transparent:!0,opacity:.9});for(let y=0;y<6;y++){const _=y/6*Math.PI*2,M=new z(this.spikeGeo,p);M.position.set(Math.cos(_)*.72,.35,Math.sin(_)*.72),M.rotation.z=-Math.cos(_)*.25,M.rotation.x=Math.sin(_)*.25,g.add(M)}this.root.add(g),this.activeFxList.push({kind:"quake",group:g,age:0,duration:.45,startScale:.4,endScale:o,spinSpeed:0,mats:[v,p]});return}if(t.includes("synergy")||t.includes("blast")||t.includes("storm")||t.includes("barrage")||t.includes("steam")||t.includes("pillar")||t==="facility_complete"||t==="levelup"){const g=new Pt;g.position.set(n,.08,i);const v=new de({color:h,transparent:!0,opacity:.62,side:oe,depthWrite:!1}),m=new z(this.pillarGeo,v);m.position.y=3.7,m.scale.set(o*.28,1,o*.28);const p=new de({color:h,transparent:!0,opacity:.9,side:oe,depthWrite:!1}),y=new z(this.ringGeo,p);y.rotation.x=-Math.PI*.5,g.add(m,y),this.root.add(g),this.spawnBrickBurst(n,i,h,12),this.activeFxList.push({kind:"synergy_pillar",group:g,age:0,duration:.55,startScale:.35,endScale:o,spinSpeed:4.5,mats:[v,p]});return}const d=new Pt;d.position.set(n,.28,i);const u=new de({color:h,transparent:!0,opacity:.82,side:oe,depthWrite:!1}),f=new z(this.ringGeo,u);if(f.rotation.x=-Math.PI*.5,d.add(f),t==="gold_kunai"||t==="frost_shuriken"||t==="green_orb"){const g=new z(this.xpGeo,u);g.position.set(0,.4,0),g.scale.setScalar(1.35),d.add(g)}this.root.add(d),this.activeFxList.push({kind:t,group:d,age:0,duration:c,startScale:.35,endScale:o,spinSpeed:t==="cyclone_chain"?10:3,mats:[u]})}defaultColorForFx(t){return t.includes("flame")||t.includes("fire")?"#ff5722":t.includes("thunder")||t.includes("lightning")?"#3b82f6":t.includes("frost")||t.includes("ice")?"#38bdf8":t.includes("earth")||t.includes("quake")?"#d97706":t.includes("green")||t.includes("energy")?"#22c55e":t.includes("cyclone")||t.includes("wind")?"#10b981":t.includes("water")||t.includes("tide")?"#06b6d4":t.includes("warn")||t.includes("charge")?"#ef4444":"#fbbf24"}syncPickups(t){const e=new Set;for(let n=0;n<t.length;n++){const i=t[n];e.add(i.id);let s=this.activePickups.get(i.id);if(!s){if(i.kind==="xp"){const o=this.freeXpPool.pop()??new z(this.xpGeo,this.xpMat);o.visible=!0,this.root.add(o),s={group:o,kind:"xp"}}else{const o=this.freeStudPool.pop()??this.createStudMesh(),l=i.tier??"gold",c=this.studMats[l];o.children.forEach(h=>{h instanceof z&&(h.material=c)}),o.visible=!0,this.root.add(o),s={group:o,kind:"stud"}}this.activePickups.set(i.id,s)}const r=Math.sin(this.elapsedTime*4.5+i.id*.7)*.1;s.group.position.set(i.x,(i.magnetized?.58:.34)+r,i.z),s.group.rotation.y=this.elapsedTime*(i.magnetized?6.5:2.6)+i.id}for(const[n,i]of this.activePickups)e.has(n)||(i.group.visible=!1,i.kind==="xp"?this.freeXpPool.push(i.group):this.freeStudPool.push(i.group),this.activePickups.delete(n))}createStudMesh(){const t=new Pt,e=new z(this.studBaseGeo,this.studMats.gold),n=new z(this.studTopGeo,this.studMats.gold);return n.position.y=.08,t.add(e,n),t}update(t){this.elapsedTime+=t;const e=22;for(let n=0;n<this.brickPool.length;n++){const i=this.brickPool[n];if(!i.active)continue;if(i.age+=t,i.age>=i.life){i.active=!1,i.mesh.visible=!1;continue}i.vy-=e*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.rx*t,i.mesh.rotation.y+=i.ry*t,i.mesh.rotation.z+=i.rz*t,i.mesh.position.y<.1&&(i.mesh.position.y=.1,i.vy=Math.abs(i.vy)*.42,i.vx*=.72,i.vz*=.72);const s=i.age/i.life;if(s>.65){const r=Math.max(.01,(1-s)/.35);i.mesh.scale.setScalar(i.baseScale*r)}}for(let n=this.activeFxList.length-1;n>=0;n--){const i=this.activeFxList[n];i.age+=t;const s=Math.min(1,i.age/i.duration);if(i.kind==="warn_circle"&&i.innerFill){const r=Math.max(.05,i.startScale*s);i.innerFill.scale.setScalar(r)}else if(i.kind==="charge_line"){const r=.45+Math.sin(i.age*24)*.25;i.mats.forEach(o=>{"opacity"in o&&(o.opacity=r)})}else{const r=i.startScale+(i.endScale-i.startScale)*s;if(i.kind==="synergy_pillar"){const l=i.group.children[1];l&&l.scale.setScalar(r)}else i.kind!=="lightning"&&i.group.scale.setScalar(r);i.group.rotation.y+=i.spinSpeed*t;const o=Math.max(0,1-s);i.mats.forEach(l=>{"opacity"in l&&(l.opacity=o*.85)})}i.age>=i.duration&&(this.root.remove(i.group),i.group.traverse(r=>{r instanceof Aa&&r.geometry.dispose()}),i.mats.forEach(r=>r.dispose()),this.activeFxList.splice(n,1))}}dispose(){for(const t of this.activeFxList)t.group.traverse(e=>{e instanceof Aa&&e.geometry.dispose()}),t.mats.forEach(e=>e.dispose());this.activeFxList.length=0,this.brickGeo.dispose(),this.ringGeo.dispose(),this.discGeo.dispose(),this.slashGeo.dispose(),this.pillarGeo.dispose(),this.planeGeo.dispose(),this.spikeGeo.dispose(),this.xpGeo.dispose(),this.studBaseGeo.dispose(),this.studTopGeo.dispose(),this.xpMat.dispose(),Object.values(this.studMats).forEach(t=>t.dispose());for(const t of this.colorMatCache.values())t.dispose();this.colorMatCache.clear(),this.activePickups.clear(),this.freeXpPool.length=0,this.freeStudPool.length=0,this.scene.remove(this.root)}}function ke(a,t,e){return Math.max(t,Math.min(e,a))}function Rm(){return{studs:ws.studs,talents:{...ws.talents},settings:{...Hl},customDifficulty:{...nn},records:{boss_10m:{...ws.records.boss_10m},endless:{...ws.records.endless}}}}class Pm{constructor(t=em){w(this,"storageKey");this.storageKey=t}load(){const t=Rm();if(typeof window>"u"||!window.localStorage)return t;try{const e=window.localStorage.getItem(this.storageKey);if(!e)return t;const n=JSON.parse(e);if(!n||typeof n!="object")return t;const i=n;if(typeof i.studs=="number"&&Number.isFinite(i.studs)&&i.studs>=0&&(t.studs=Math.floor(i.studs)),i.talents&&typeof i.talents=="object"){const s=i.talents;Object.keys(t.talents).forEach(r=>{const o=s[r];typeof o=="number"&&Number.isFinite(o)&&(t.talents[r]=ke(Math.floor(o),0,tn[r].maxLevel))})}if(i.settings&&typeof i.settings=="object"){const s=i.settings;t.settings=this.sanitizeSettings(s)}if(i.customDifficulty&&typeof i.customDifficulty=="object"){const s=i.customDifficulty;t.customDifficulty=this.sanitizeCustomDifficulty(s)}if(i.records&&typeof i.records=="object"){const s=i.records;["boss_10m","endless"].forEach(r=>{const o=s[r];o&&typeof o=="object"&&(t.records[r]=this.sanitizeRecord(o))})}return t}catch{return t}}save(t){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(this.storageKey,JSON.stringify(t))}catch{}}upgradeTalent(t,e){const n=tn[e],i=t.talents[e]??0;if(i>=n.maxLevel)return t;const s=Mo(e,i);if(t.studs<s)return t;const r={...t,studs:t.studs-s,talents:{...t.talents,[e]:i+1}};return this.save(r),r}refundAllTalents(t){let e=0;const n={hp:0,attack:0,magnet:0,speed:0,revive:0};if(Object.keys(tn).forEach(s=>{const r=ke(t.talents[s]??0,0,tn[s].maxLevel);for(let o=0;o<r;o++)e+=Mo(s,o)}),e===0)return t;const i={...t,studs:t.studs+e,talents:n};return this.save(i),i}recordRun(t,e){const n=t.records[e.mode]??{bestTimeSec:0,bestKills:0,bestCombo:0,clearedCount:0},i={bestTimeSec:Math.max(n.bestTimeSec,Math.floor(e.elapsedSec)),bestKills:Math.max(n.bestKills,e.kills),bestCombo:Math.max(n.bestCombo,e.maxCombo),clearedCount:n.clearedCount+(e.victory?1:0)},s={...t,studs:t.studs+Math.max(0,Math.floor(e.studsEarned)),records:{...t.records,[e.mode]:i}};return this.save(s),s}updateSettings(t,e){const n={...t.settings,...e,sfxVolume:ke(e.sfxVolume??t.settings.sfxVolume,0,1),bgmVolume:ke(e.bgmVolume??t.settings.bgmVolume,0,1),cameraDistance:ke(e.cameraDistance??t.settings.cameraDistance,_o,xo)},i={...t,settings:n};return this.save(i),i}updateCustomDifficulty(t,e){const n=t.customDifficulty??nn,i={enemyHpMult:Number(ke(e.enemyHpMult??n.enemyHpMult,.5,3).toFixed(2)),enemyDamageMult:Number(ke(e.enemyDamageMult??n.enemyDamageMult,.5,3).toFixed(2)),enemySpeedMult:Number(ke(e.enemySpeedMult??n.enemySpeedMult,.7,1.8).toFixed(2)),spawnRateMult:Number(ke(e.spawnRateMult??n.spawnRateMult,.5,2.5).toFixed(2))},s={...t,customDifficulty:i};return this.save(s),s}resetCustomDifficulty(t){const e={...t,customDifficulty:{...nn}};return this.save(e),e}sanitizeSettings(t){const e=Hl,n=typeof t.sfxVolume=="number"&&Number.isFinite(t.sfxVolume)?ke(t.sfxVolume,0,1):e.sfxVolume,i=typeof t.bgmVolume=="number"&&Number.isFinite(t.bgmVolume)?ke(t.bgmVolume,0,1):e.bgmVolume,s=typeof t.cameraDistance=="number"&&Number.isFinite(t.cameraDistance)?ke(t.cameraDistance,_o,xo):e.cameraDistance;return{sfxVolume:n,bgmVolume:i,showDamageNumbers:typeof t.showDamageNumbers=="boolean"?t.showDamageNumbers:e.showDamageNumbers,screenShake:typeof t.screenShake=="boolean"?t.screenShake:e.screenShake,cameraDistance:s,quality:t.quality==="low"||t.quality==="high"?t.quality:e.quality,showTouchControls:t.showTouchControls==="auto"||t.showTouchControls==="on"||t.showTouchControls==="off"?t.showTouchControls:e.showTouchControls}}sanitizeCustomDifficulty(t){const e=nn,n=(i,s,r,o)=>typeof i=="number"&&Number.isFinite(i)?Number(ke(i,s,r).toFixed(2)):o;return{enemyHpMult:n(t.enemyHpMult,.5,3,e.enemyHpMult),enemyDamageMult:n(t.enemyDamageMult,.5,3,e.enemyDamageMult),enemySpeedMult:n(t.enemySpeedMult,.7,1.8,e.enemySpeedMult),spawnRateMult:n(t.spawnRateMult,.5,2.5,e.spawnRateMult)}}sanitizeRecord(t){const e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0?Math.floor(n):0;return{bestTimeSec:e(t.bestTimeSec),bestKills:e(t.bestKills),bestCombo:e(t.bestCombo),clearedCount:e(t.clearedCount)}}}const Kr=0,Jr=22;class Dm{constructor(t){w(this,"scene");w(this,"root",new Pt);w(this,"states",[]);w(this,"visuals",new Map);w(this,"geosToDispose",[]);w(this,"matsToDispose",[]);w(this,"elapsed",0);this.scene=t,this.root.name="FacilityManagerRoot",this.scene.add(this.root),this.initVisuals(),this.reset()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}initVisuals(){const t=this.trackGeo(new It(.45,.75,11,14,1,!0));for(const e of xi){const n=new Pt;n.position.set(e.x,0,e.z),this.root.add(n);const i=this.trackMat(new de({color:e.color,transparent:!0,opacity:.48,side:oe,depthWrite:!1})),s=new z(this.trackGeo(new Ti(e.radius-.35,e.radius,40)),i);s.rotation.x=-Math.PI*.5,s.position.y=.165;const r=this.trackMat(new de({color:"#facc15",transparent:!0,opacity:.28,side:oe,depthWrite:!1})),o=new z(this.trackGeo(new qs(e.radius-.35,36)),r);o.rotation.x=-Math.PI*.5,o.position.y=.158,o.scale.setScalar(.01);const l=this.trackMat(new de({color:e.color,transparent:!0,opacity:.22,side:oe,depthWrite:!1})),c=new z(t,l);c.position.y=5.5;const h=new Pt,d=this.buildFacilityProp(e,h);n.add(s,o,c,h),this.visuals.set(e.id,{root:n,propGroup:h,ringMesh:s,progressRing:o,beamMesh:c,animatedPart:d,ringMat:i,progressMat:r,beamMat:l})}}buildFacilityProp(t,e){const n=this.trackMat(new re({color:t.color,emissive:t.color,emissiveIntensity:.45,roughness:.25,metalness:.35})),i=this.trackMat(new re({color:"#a8a29e",roughness:.68})),s=this.trackMat(new re({color:"#fbbf24",roughness:.25,metalness:.78})),r=this.trackMat(new re({color:"#1e293b",roughness:.45,metalness:.4}));if(t.type==="altar_hold"){const d=new z(this.trackGeo(new It(1.7,2.1,.7,8)),i);d.position.y=.35,d.castShadow=!0;const u=new z(this.trackGeo(new Qn(.95,0)),n);return u.position.y=2.4,u.castShadow=!0,e.add(d,u),u}if(t.type==="escort_cart"){const d=new Pt,u=new z(this.trackGeo(new Dt(2,1.35,3)),n);u.position.y=1.05,u.castShadow=!0;const f=new z(this.trackGeo(new Dt(2.3,.22,3.3)),s);f.position.y=2.45,f.castShadow=!0;const g=this.trackGeo(new It(.1,.1,1,8));for(const[p,y]of[[-.95,-1.35],[.95,-1.35],[-.95,1.35],[.95,1.35]]){const _=new z(g,r);_.position.set(p,1.95,y),d.add(_)}const v=new z(this.trackGeo(new It(.68,.42,.55,12)),this.trackMat(new re({color:"#ffffff",roughness:.3})));v.position.y=2.85;const m=this.trackGeo(new It(.42,.42,.24,12));for(const[p,y]of[[-1.08,-1],[1.08,-1],[-1.08,1],[1.08,1]]){const _=new z(m,r);_.rotation.z=Math.PI*.5,_.position.set(p,.42,y),d.add(_)}return d.add(u,f,v),e.add(d),v}if(t.type==="forge_purge"){const d=new z(this.trackGeo(new Dt(2.4,2.2,2.4)),r);d.position.y=1.1,d.castShadow=!0;const u=new z(this.trackGeo(new Qn(.85,0)),n);return u.position.y=2.7,e.add(d,u),u}if(t.type==="bell_guardian"){const d=new Pt,u=this.trackGeo(new It(.18,.22,3.2,8)),f=new z(u,r);f.position.set(-1.1,1.6,0);const g=new z(u,r);g.position.set(1.1,1.6,0);const v=new z(this.trackGeo(new Dt(2.8,.35,.45)),i);v.position.y=3.25;const m=new z(this.trackGeo(new It(.55,.85,1.2,12)),s);return m.position.y=2.35,m.castShadow=!0,d.add(f,g,v,m),e.add(d),m}const o=new z(this.trackGeo(new It(.85,1.35,4.4,10)),i);o.position.y=2.2,o.castShadow=!0;const l=new z(this.trackGeo(new It(1.06,1.18,1.2,10)),n);l.position.y=2.4;const c=new z(this.trackGeo(new It(.65,.65,.85,10)),s);c.position.y=4.8;const h=new z(this.trackGeo(new Me(.9,.7,10)),r);return h.position.y=5.55,e.add(o,l,c,h),c}reset(){this.states.length=0;for(const t of xi){const e={id:t.id,type:t.type,name:t.name,zoneName:t.zoneName,x:t.x,z:t.z,radius:t.radius,state:"idle",progress:0,target:t.target,timer:0,spawnedGuard:!1};t.type==="escort_cart"&&(e.cartX=t.x,e.cartZ=t.z),this.states.push(e);const n=this.visuals.get(t.id);n&&(n.root.position.set(t.x,0,t.z),n.progressRing.scale.setScalar(.01),n.ringMat.color.set(t.color),n.ringMat.opacity=.48,n.beamMat.opacity=.22,n.beamMesh.visible=!0)}}getStates(){return this.states}getFacCenter(t){return t.type==="escort_cart"&&t.cartX!==void 0&&t.cartZ!==void 0?{x:t.cartX,z:t.cartZ}:{x:t.x,z:t.z}}getNearbyInteractable(t,e){let n=null,i=1/0;for(const s of this.states){if(s.state!=="idle")continue;const r=this.getFacCenter(s),o=t-r.x,l=e-r.z,c=o*o+l*l;c<=s.radius*s.radius&&c<i&&(i=c,n=s)}return n}tryInteract(t,e){const n=this.getNearbyInteractable(t,e);return n?(n.state="active",n.timer=0,n):null}onGuardKilled(t){const e=this.states.find(n=>n.id===t);!e||e.state!=="active"||(e.progress=Math.min(e.target,e.progress+1))}update(t,e,n,i,s,r){this.elapsed+=t;for(const o of this.states){const l=xi.find(h=>h.id===o.id),c=this.visuals.get(o.id);if(o.state==="active"){o.timer+=t,o.spawnedGuard||(o.spawnedGuard=!0,s(o));const h=this.getFacCenter(o),d=(e-h.x)**2+(n-h.z)**2<=o.radius*o.radius;if(o.type==="altar_hold")d&&(o.progress=Math.min(o.target,o.progress+t*(1+i*.12)));else if(o.type==="escort_cart"){const u=100/Math.max(1,l.duration);d&&(o.progress=Math.min(o.target,o.progress+t*(u+i*.6)));const f=Math.min(1,o.progress/o.target),g=l.x+(Kr-l.x)*f,v=l.z+(Jr-l.z)*f,m=o.cartX??l.x,p=o.cartZ??l.z;o.cartX=g,o.cartZ=v,c&&(c.root.position.set(g,0,v),Math.hypot(g-m,v-p)>.001&&(c.propGroup.rotation.y=Math.atan2(Kr-l.x,Jr-l.z)))}else o.type==="forge_purge"||(o.type==="bell_guardian"||o.type==="harbor_beacon")&&d&&(o.progress=Math.min(o.target,o.progress+t*(1+i*.18)));o.progress>=o.target&&(o.progress=o.target,o.state="completed",r(o))}if(c){const h=Math.max(.01,Math.min(1,o.progress/Math.max(1,o.target)));o.state==="idle"?(c.ringMat.opacity=.35+Math.sin(this.elapsed*3)*.14,c.beamMat.opacity=.18+Math.sin(this.elapsed*2.4)*.08,c.progressRing.scale.setScalar(.01)):o.state==="active"?(c.ringMat.opacity=.72+Math.sin(this.elapsed*7)*.2,c.beamMat.opacity=.36,c.progressRing.scale.setScalar(h),c.progressMat.opacity=.35):(c.ringMat.color.set("#facc15"),c.ringMat.opacity=.24,c.progressRing.scale.setScalar(1),c.progressMat.opacity=.12,c.beamMesh.visible=!1),c.animatedPart&&(o.type==="altar_hold"||o.type==="forge_purge"?(c.animatedPart.rotation.y+=t*(o.state==="active"?3.8:1.4),c.animatedPart.position.y=2.4+Math.sin(this.elapsed*3.2)*.22):o.type==="bell_guardian"?c.animatedPart.rotation.z=o.state==="active"?Math.sin(this.elapsed*8)*.22:Math.sin(this.elapsed*1.5)*.05:o.type==="harbor_beacon"&&(c.animatedPart.rotation.y+=t*(o.state==="active"?6:1.5)))}}}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.visuals.clear(),this.scene.remove(this.root)}}class Lm{constructor(t){w(this,"worldSize",In);w(this,"scene");w(this,"root",new Pt);w(this,"sunLight");w(this,"hemiLight");w(this,"fillLight");w(this,"circleColliders",[]);w(this,"boxColliders",[]);w(this,"geosToDispose",[]);w(this,"matsToDispose",[]);w(this,"dojoRoofGroup",new Pt);w(this,"dojoRoofMats",[]);w(this,"dojoRoofOpacity",1);w(this,"sakuraCanopies",[]);w(this,"lanterns",[]);w(this,"sakuraPetals",[]);w(this,"waterMesh",null);w(this,"waterTex",null);w(this,"elapsed",0);this.scene=t,this.root.name="LegoWorldRoot",this.scene.add(this.root),this.scene.background=new Wt("#dbeafe"),this.scene.fog=new Wi("#fef3c7",.002),this.hemiLight=new Kp("#fffbeb","#475569",.9),this.root.add(this.hemiLight),this.sunLight=new Xr("#fff1d0",2.05),this.sunLight.position.set(34,48,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=175;const e=54;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.root.add(this.sunLight),this.root.add(this.sunLight.target),this.fillLight=new Xr("#93c5fd",.45),this.fillLight.position.set(-28,22,-24),this.root.add(this.fillLight),this.buildGroundAndZones(),this.buildArenaFence(),this.buildCenterDojo(),this.buildSakuraAlley(),this.buildForgeQuarter(),this.buildBellCourtyard(),this.buildNoodleMarket(),this.buildNinjagoHarbor()}trackGeo(t){return this.geosToDispose.push(t),t}trackMat(t){return this.matsToDispose.push(t),t}makeStdMat(t){return this.trackMat(new re(t))}addBoxProp(t,e,n,i,s,r,o,l,c=!1){const h=new z(this.trackGeo(new Dt(e,n,i)),l);return h.position.set(s,r,o),h.castShadow=!0,h.receiveShadow=!0,t.add(h),c&&this.boxColliders.push({minX:s-e*.5,maxX:s+e*.5,minZ:o-i*.5,maxZ:o+i*.5}),h}buildGroundAndZones(){const t=this.trackGeo(new Ge(In,In)),e=this.makeStdMat({map:As("base_stone","#475569","#94a3b8",32,32),roughness:.78}),n=new z(t,e);n.rotation.x=-Math.PI*.5,n.receiveShadow=!0,this.root.add(n);const i=(h,d,u,f,g,v,m,p,y,_=.016,M=-1)=>{const P=this.makeStdMat({map:As(h,v,m,p,y),roughness:.72,polygonOffset:!0,polygonOffsetFactor:M,polygonOffsetUnits:M}),T=new z(this.trackGeo(new Ge(d,u)),P);T.rotation.x=-Math.PI*.5,T.position.set(f,_,g),T.receiveShadow=!0,this.root.add(T)};i("sakura",160,56,0,-52,"#4c3549","#f472b6",24,9),i("forge",56,48,-52,0,"#4a2f2b","#fb7185",9,8),i("bell",56,48,52,0,"#28453b","#34d399",9,8),i("noodle",80,56,-40,52,"#4d3b2c","#fb923c",13,9),i("harbor",80,56,40,52,"#2d4152","#38bdf8",13,9),i("dojo",48,48,0,0,"#57534e","#f59e0b",10,10,.03,-2);const s=this.makeStdMat({map:As("road","#78716c","#e7e5e4",2,24),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),r=new z(this.trackGeo(new Ge(8.5,152)),s);r.rotation.x=-Math.PI*.5,r.position.set(0,.045,0),r.receiveShadow=!0;const o=this.makeStdMat({map:As("road_ew","#78716c","#e7e5e4",11,2),roughness:.65,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new z(this.trackGeo(new Ge(71.75,8.5)),o);l.rotation.x=-Math.PI*.5,l.position.set(-40.125,.045,0),l.receiveShadow=!0;const c=new z(this.trackGeo(new Ge(71.75,8.5)),o);c.rotation.x=-Math.PI*.5,c.position.set(40.125,.045,0),c.receiveShadow=!0,this.root.add(r,l,c)}buildArenaFence(){const t=this.makeStdMat({color:"#334155",roughness:.4,metalness:.6}),e=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.75}),n=this.trackGeo(new Dt(16,.26,.28)),i=this.trackGeo(new It(.32,.36,2.2,8)),s=this.trackGeo(new It(.22,.22,.14,8)),r=Ai-.8,o=16,l=(c,h)=>{for(let d=-r;d<=r;d+=o){const u=c?d:h,f=c?h:d,g=new z(i,t);g.position.set(u,1.1,f),g.castShadow=!0;const v=new z(s,e);if(v.position.set(u,2.26,f),this.root.add(g,v),d<r)for(const m of[.7,1.45]){const p=new z(n,t);p.position.set(c?u+o*.5:h,m,c?h:f+o*.5),c||(p.rotation.y=Math.PI*.5),p.castShadow=!0,this.root.add(p)}}};l(!0,-r),l(!0,r),l(!1,-r),l(!1,r)}buildCenterDojo(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Rn("wood_plank",6,6),roughness:.6}),n=new z(this.trackGeo(new Dt(22,.08,22)),e);n.position.set(0,.095,0),n.receiveShadow=!0,t.add(n);const i=this.makeStdMat({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.22,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new z(this.trackGeo(new Ti(2.6,3.2,24)),i);s.rotation.x=-Math.PI*.5,s.position.set(0,.142,0),t.add(s);const r=this.makeStdMat({color:"#dc2626",roughness:.35}),o=this.makeStdMat({map:Rn("brick_wall",2,2),roughness:.55}),l=this.trackGeo(new It(.55,.62,5.2,12)),c=this.makeStdMat({color:"#d6d3d1",roughness:.6}),h=[[-10.2,-10.2],[10.2,-10.2],[-10.2,10.2],[10.2,10.2]];for(const[y,_]of h){const M=new z(l,r);M.position.set(y,2.6,_),M.castShadow=!0,M.receiveShadow=!0;const P=new z(this.trackGeo(new Dt(1.5,.45,1.5)),c);P.position.set(y,.22,_),t.add(M,P),this.circleColliders.push({x:y,z:_,r:.85});const T=Math.sign(y),C=Math.sign(_);this.addBoxProp(t,4.2,3.8,.9,y-T*2.1,1.9,_,o,!0),this.addBoxProp(t,.9,3.8,4.2,y,1.9,_-C*2.1,o,!0)}const d=this.makeStdMat({color:"#a8a29e",roughness:.65}),u=this.makeStdMat({color:"#fef08a",emissive:"#facc15",emissiveIntensity:.7});for(const[y,_]of[[-17,-17],[17,-17],[-17,17],[17,17]]){const M=new z(this.trackGeo(new Dt(.9,2.4,.9)),d);M.position.set(y,1.2,_),M.castShadow=!0;const P=new z(this.trackGeo(new Dt(1.1,.75,1.1)),u);P.position.set(y,2.75,_),t.add(M,P),this.circleColliders.push({x:y,z:_,r:.75})}const f=this.makeStdMat({map:Rn("roof_red",6,4),roughness:.45,transparent:!0,opacity:1}),g=this.makeStdMat({color:"#fbbf24",roughness:.25,metalness:.7,transparent:!0,opacity:1});this.dojoRoofMats.push(f,g);const v=new z(this.trackGeo(new Me(17.5,3.2,4)),f);v.rotation.y=Math.PI*.25,v.position.y=6.7,v.castShadow=!0;const m=new z(this.trackGeo(new Me(10.8,3,4)),f);m.rotation.y=Math.PI*.25,m.position.y=9.2,m.castShadow=!0;const p=new z(this.trackGeo(new It(.45,.85,1.6,8)),g);p.position.y=11.1,this.dojoRoofGroup.add(v,m,p),t.add(this.dojoRoofGroup)}buildSakuraAlley(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#5c3a21",roughness:.75}),n=this.makeStdMat({color:"#f9a8d4",roughness:.55}),i=this.makeStdMat({color:"#f472b6",roughness:.55}),s=this.makeStdMat({color:"#b91c1c",roughness:.4}),r=this.makeStdMat({color:"#fef08a",emissive:"#f97316",emissiveIntensity:.75}),o=[[-18,-38],[18,-38],[-32,-52],[32,-52],[-52,-38],[52,-38],[-56,-64],[56,-64],[-22,-68],[22,-68]],l=this.trackGeo(new It(.42,.58,3.2,8)),c=this.trackGeo(new Dt(3.8,1.6,3.8)),h=this.trackGeo(new Dt(2.6,1.4,2.6)),d=this.trackGeo(new Dt(.28,.06,.28));o.forEach(([v,m],p)=>{const y=new Pt;y.position.set(v,0,m);const _=new z(l,e);_.position.y=1.6,_.castShadow=!0;const M=new Pt;M.position.y=3.6;const P=new z(c,n),T=new z(h,i);T.position.y=1.15,P.castShadow=!0,T.castShadow=!0,M.add(P,T),this.sakuraCanopies.push(M),y.add(_,M),t.add(y),this.circleColliders.push({x:v,z:m,r:.8});const C=new z(d,i);C.position.set(v,2.5,m),t.add(C),this.sakuraPetals.push({mesh:C,baseX:v,baseZ:m,phase:p*1.1})});const u=[[-9,-34],[9,-34],[-12,-54],[12,-54],[-38,-32],[38,-32]],f=this.trackGeo(new It(.18,.24,3.6,8)),g=this.trackGeo(new It(.45,.45,.72,8));for(const[v,m]of u){const p=new z(f,s);p.position.set(v,1.8,m),p.castShadow=!0;const y=new z(g,r);y.position.set(v,3.85,m),t.add(p,y),this.lanterns.push(y),this.circleColliders.push({x:v,z:m,r:.45})}}buildForgeQuarter(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({color:"#57534e",roughness:.72}),n=this.makeStdMat({color:"#1e293b",roughness:.35,metalness:.7}),i=this.makeStdMat({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.9}),s=this.makeStdMat({map:Rn("roof_red",4,3),roughness:.45});this.addBoxProp(t,8.5,4.4,7,-67,2.2,-12,e,!0);const r=new z(this.trackGeo(new Me(6.8,2.6,4)),s);r.rotation.y=Math.PI*.25,r.position.set(-67,5.7,-12),r.castShadow=!0,t.add(r),this.addBoxProp(t,2,7.2,2,-70,3.6,-14,n,!1);const o=new z(this.trackGeo(new It(.7,.7,.3,10)),i);o.position.set(-70,7.25,-14),t.add(o);for(const[l,c]of[[-40,-14],[-42,18],[-68,16]]){this.addBoxProp(t,2.4,1.1,1.4,l,.55,c,n,!0);const h=new z(this.trackGeo(new Dt(1,.25,.8)),i);h.position.set(l,1.15,c),t.add(h)}}buildBellCourtyard(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Rn("roof_jade",4,4),roughness:.42}),n=this.makeStdMat({color:"#d6d3d1",roughness:.68}),i=this.makeStdMat({color:"#059669",roughness:.38}),s=this.makeStdMat({color:"#facc15",roughness:.22,metalness:.85,emissive:"#ca8a04",emissiveIntensity:.25}),r=66,o=-12;this.addBoxProp(t,9.5,.5,9.5,r,.25,o,n,!1);const l=this.trackGeo(new It(.45,.5,5.4,10));for(const[f,g]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){const v=new z(l,i);v.position.set(r+f,2.9,o+g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:r+f,z:o+g,r:.75})}const c=new z(this.trackGeo(new Me(7.8,3.4,4)),e);c.rotation.y=Math.PI*.25,c.position.set(r,7.2,o),c.castShadow=!0;const h=new z(this.trackGeo(new It(.95,1.45,2.1,14)),s);h.position.set(r,4.1,o),h.castShadow=!0,t.add(c,h);const d=this.makeStdMat({color:"#16a34a",roughness:.45}),u=this.trackGeo(new It(.24,.28,4.8,8));for(const[f,g]of[[38,-14],[40,-16],[42,18],[68,18],[70,16]]){const v=new z(u,d);v.position.set(f,2.4,g),v.castShadow=!0,t.add(v),this.circleColliders.push({x:f,z:g,r:.48})}}buildNoodleMarket(){const t=new Pt;this.root.add(t);const e=this.makeStdMat({map:Rn("wood_plank",2,2),roughness:.65}),n=this.makeStdMat({color:"#fb923c",roughness:.45}),i=this.makeStdMat({color:"#ef4444",roughness:.45}),s=this.makeStdMat({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:.7}),r=[{x:-64,z:40,rotY:0,orange:!0},{x:-64,z:64,rotY:0,orange:!1},{x:-24,z:66,rotY:Math.PI*.5,orange:!0},{x:-16,z:42,rotY:-Math.PI*.5,orange:!1}];for(const o of r){const l=new Pt;l.position.set(o.x,0,o.z),l.rotation.y=o.rotY;const c=new z(this.trackGeo(new Dt(5.2,1.3,2.8)),e);c.position.y=.65,c.castShadow=!0,c.receiveShadow=!0;const h=new z(this.trackGeo(new Dt(5.6,.35,3.4)),o.orange?n:i);h.position.y=3.2,h.castShadow=!0;const d=new z(this.trackGeo(new Dt(2.6,.7,.25)),s);d.position.set(0,3.85,1.2);const u=this.trackGeo(new It(.14,.14,3.2,8));for(const f of[-2.3,2.3]){const g=new z(u,e);g.position.set(f,1.6,1.2),l.add(g)}l.add(c,h,d),t.add(l),o.rotY===0?this.boxColliders.push({minX:o.x-2.7,maxX:o.x+2.7,minZ:o.z-1.5,maxZ:o.z+1.5}):this.boxColliders.push({minX:o.x-1.5,maxX:o.x+1.5,minZ:o.z-2.7,maxZ:o.z+2.7})}}buildNinjagoHarbor(){const t=new Pt;this.root.add(t),this.waterTex=Rn("water_stud",8,8);const e=this.makeStdMat({map:this.waterTex,color:"#38bdf8",roughness:.2,metalness:.15,transparent:!0,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.waterMesh=new z(this.trackGeo(new Ge(46,44)),e),this.waterMesh.rotation.x=-Math.PI*.5,this.waterMesh.position.set(55,.06,56),this.waterMesh.receiveShadow=!0,t.add(this.waterMesh);const n=this.makeStdMat({map:Rn("wood_plank",5,5),roughness:.62}),i=new z(this.trackGeo(new Dt(22,.08,22)),n);i.position.set(48,.105,54),i.receiveShadow=!0,t.add(i);const s=new z(this.trackGeo(new Dt(17,.08,10)),n);s.position.set(28.5,.105,54),s.receiveShadow=!0,t.add(s);const r=new z(this.trackGeo(new Dt(12,.08,19)),n);r.position.set(48,.105,33.5),r.receiveShadow=!0,t.add(r);const o=this.makeStdMat({color:"#1d4ed8",roughness:.5}),l=this.makeStdMat({color:"#eab308",roughness:.5});this.addBoxProp(t,3.6,2.4,2.4,20,1.2,40,o,!0),this.addBoxProp(t,2.2,1.8,2.2,22,.9,68,l,!0),this.addBoxProp(t,3.2,2.2,2.2,66,1.1,36,o,!0);const c=this.makeStdMat({color:"#78350f",roughness:.75}),h=this.trackGeo(new It(.32,.36,1.8,8));for(const[d,u]of[[37.5,43.5],[58.5,43.5],[37.5,64.5],[58.5,64.5]]){const f=new z(h,c);f.position.set(d,.9,u),f.castShadow=!0,t.add(f),this.circleColliders.push({x:d,z:u,r:.45})}}resolveMovement(t,e,n){let i=t,s=e;for(let r=0;r<this.boxColliders.length;r++){const o=this.boxColliders[r],l=Math.max(o.minX,Math.min(i,o.maxX)),c=Math.max(o.minZ,Math.min(s,o.maxZ)),h=i-l,d=s-c,u=h*h+d*d;if(u<n*n)if(u>1e-6){const f=Math.sqrt(u),g=n-f;i+=h/f*g,s+=d/f*g}else{const f=Math.abs(i-o.minX),g=Math.abs(o.maxX-i),v=Math.abs(s-o.minZ),m=Math.abs(o.maxZ-s),p=Math.min(f,g,v,m);p===f?i=o.minX-n:p===g?i=o.maxX+n:p===v?s=o.minZ-n:s=o.maxZ+n}}for(let r=0;r<this.circleColliders.length;r++){const o=this.circleColliders[r],l=i-o.x,c=s-o.z,h=n+o.r,d=l*l+c*c;if(d<h*h){const u=Math.sqrt(d)||.001,f=h-u;i+=l/u*f,s+=c/u*f}}return this.clampToArena(i,s,n+1)}getZoneAt(t,e){for(let n=0;n<Yn.length;n++){const i=Yn[n];if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return i}return Yn[0]}isInsideDojo(t,e){return Math.abs(t)<=11.4&&Math.abs(e)<=11.4}clampToArena(t,e,n=1.2){const i=Ai-n;return{x:Math.max(-i,Math.min(i,t)),z:Math.max(-i,Math.min(i,e))}}setQuality(t){const e=t==="high",n=e?2048:1024;this.sunLight.shadow.mapSize.width!==n&&(this.sunLight.shadow.mapSize.set(n,n),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null),this.scene.fog=e?new Wi("#fef3c7",.002):new Wi("#fef3c7",.001)}update(t,e,n){this.elapsed+=t,this.sunLight.position.set(e+34,48,n+28),this.sunLight.target.position.set(e,0,n),this.sunLight.target.updateMatrixWorld();const i=this.isInsideDojo(e,n),s=i?.14:1;this.dojoRoofOpacity+=(s-this.dojoRoofOpacity)*Math.min(1,t*8);for(const r of this.dojoRoofMats)r.opacity=this.dojoRoofOpacity;this.dojoRoofGroup.visible=this.dojoRoofOpacity>.08,this.dojoRoofGroup.children.forEach(r=>{r.castShadow=!i});for(let r=0;r<this.sakuraCanopies.length;r++)this.sakuraCanopies[r].rotation.z=Math.sin(this.elapsed*1.4+r)*.035;for(const r of this.sakuraPetals){const o=(this.elapsed*.35+r.phase)%1;r.mesh.position.set(r.baseX+Math.sin(this.elapsed*2+r.phase)*1.4,3.5-o*3.3,r.baseZ+Math.cos(this.elapsed*1.6+r.phase)*1.4),r.mesh.rotation.y+=t*1.8}for(let r=0;r<this.lanterns.length;r++)this.lanterns[r].position.y=3.85+Math.sin(this.elapsed*2.5+r)*.06;this.waterTex&&(this.waterTex.offset.x=this.elapsed*.04%1,this.waterTex.offset.y=Math.sin(this.elapsed*.6)*.04)}dispose(){this.geosToDispose.forEach(t=>t.dispose()),this.matsToDispose.forEach(t=>t.dispose()),this.geosToDispose.length=0,this.matsToDispose.length=0,this.sunLight.shadow.map?.dispose(),this.scene.remove(this.root)}}const Im=48;function Pa(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class Um{constructor(t,e){w(this,"hudRoot");w(this,"dmgLayer");w(this,"callbacks");w(this,"avatarEl");w(this,"ninjaNameEl");w(this,"lvEl");w(this,"xpFillEl");w(this,"reviveEl");w(this,"spinBadgeEl");w(this,"spinFillEl");w(this,"centerHpWrapEl");w(this,"shieldTrackEl");w(this,"shieldFillEl");w(this,"hpFillEl");w(this,"hpTextEl");w(this,"lowHpTagEl");w(this,"damageFlashEl");w(this,"lowHpVignetteEl");w(this,"hitFlashTimeoutId",null);w(this,"worldHpEl");w(this,"worldShieldTrackEl");w(this,"worldShieldFillEl");w(this,"worldHpFillEl");w(this,"zoneEl");w(this,"timerEl");w(this,"killsEl");w(this,"studsEl");w(this,"minimapCanvas");w(this,"minimapCtx",null);w(this,"zoomResetBtn");w(this,"bannerEl");w(this,"bossBoxEl");w(this,"bossNameEl");w(this,"bossPhaseEl");w(this,"bossFillEl");w(this,"bossHpTextEl");w(this,"synergyStripEl");w(this,"lastSynergyKey","");w(this,"skillSlots",[]);w(this,"supportSlotEl");w(this,"supportIconEl");w(this,"supportCdEl");w(this,"supportLvEl");w(this,"supportTooltipEl");w(this,"lastSupportKey","");w(this,"dashHintEl");w(this,"interactHintEl");w(this,"comboBoxEl");w(this,"comboNumEl");w(this,"comboDecayFillEl");w(this,"facGuideBoxEl");w(this,"facArrowEl");w(this,"facNameEl");w(this,"facMetaEl");w(this,"dmgPool",[]);w(this,"projVec",new F);this.callbacks=e,this.dmgLayer=document.createElement("div"),this.dmgLayer.className="damage-numbers-layer hidden",t.appendChild(this.dmgLayer),this.hudRoot=document.createElement("div"),this.hudRoot.className="hud-layer hidden",t.appendChild(this.hudRoot),this.buildDom(),this.initDamagePool()}setVisible(t){this.hudRoot.classList.toggle("hidden",!t),this.dmgLayer.classList.toggle("hidden",!t),t||(this.lowHpVignetteEl.classList.add("hidden"),this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.worldHpEl.classList.add("hidden"))}triggerHitFeedback(t){this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.damageFlashEl.offsetWidth,t.hpLost>0?this.damageFlashEl.classList.add("is-hp-hit"):t.shieldLost>0&&this.damageFlashEl.classList.add("is-shield-hit"),this.hitFlashTimeoutId!==null&&window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=window.setTimeout(()=>{this.damageFlashEl.classList.remove("is-hp-hit","is-shield-hit"),this.hitFlashTimeoutId=null},340)}updateWorldPlayerHp(t,e,n,i){if(t.hp<=0){this.worldHpEl.classList.add("hidden");return}if(this.projVec.set(t.x,2.75,t.z),this.projVec.project(e),this.projVec.z>1){this.worldHpEl.classList.add("hidden");return}const s=(this.projVec.x*.5+.5)*n,r=(-this.projVec.y*.5+.5)*i,o=t.maxHp>0?Math.max(0,Math.min(100,t.hp/t.maxHp*100)):0,l=t.maxShield>0&&t.shield>0,c=l?Math.min(100,t.shield/t.maxShield*100):0;this.worldHpEl.classList.remove("hidden"),this.worldHpEl.classList.toggle("is-low-hp",o<=30),this.worldHpEl.style.transform=`translate3d(${s.toFixed(1)}px, ${r.toFixed(1)}px, 0) translate(-50%, -100%)`,this.worldHpFillEl.style.width=`${o.toFixed(1)}%`,this.worldShieldTrackEl.classList.toggle("hidden",!l),l&&(this.worldShieldFillEl.style.width=`${c.toFixed(1)}%`)}update(t){const{player:e}=t,n=me[t.ninjaId];this.avatarEl.style.background=n.color,this.avatarEl.style.borderColor=n.accentColor,this.avatarEl.textContent=n.name.slice(0,1),this.ninjaNameEl.textContent=n.name,this.lvEl.textContent=`LV.${e.level}`,this.reviveEl.textContent=e.revivesLeft>0?`契约×${e.revivesLeft}`:"";const i=e.xpToNext>0?Math.min(100,e.xp/e.xpToNext*100):0;this.xpFillEl.style.width=`${i.toFixed(1)}%`;const s=e.maxShield>0||e.shield>0;if(this.shieldTrackEl.classList.toggle("hidden",!s),s){const l=e.maxShield>0?Math.min(100,e.shield/e.maxShield*100):0;this.shieldFillEl.style.width=`${l.toFixed(1)}%`}const r=e.maxHp>0?Math.max(0,Math.min(100,e.hp/e.maxHp*100)):0;this.hpFillEl.style.width=`${r.toFixed(1)}%`,this.hpTextEl.textContent=e.shield>0?`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)} (+${Math.ceil(e.shield)} 护盾)`:`HP ${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}`;const o=t.isLowHp&&t.phase==="playing";if(this.centerHpWrapEl.classList.toggle("is-low-hp",t.isLowHp),this.lowHpTagEl.classList.toggle("hidden",!t.isLowHp),this.lowHpVignetteEl.classList.toggle("hidden",!o),e.spinjitzuActiveTimer>0){this.spinBadgeEl.textContent=`Q 旋风 ${e.spinjitzuActiveTimer.toFixed(1)}s`,this.spinBadgeEl.classList.add("is-ready");const l=e.spinjitzuMaxTimer>0?e.spinjitzuActiveTimer/e.spinjitzuMaxTimer*100:0;this.spinFillEl.style.width=`${Math.max(0,Math.min(100,l)).toFixed(1)}%`}else e.spinjitzuCharge>=100?(this.spinBadgeEl.textContent="Q 旋风就绪",this.spinBadgeEl.classList.add("is-ready"),this.spinFillEl.style.width="100%"):(this.spinBadgeEl.textContent=`Q 充能 ${Math.floor(e.spinjitzuCharge)}%`,this.spinBadgeEl.classList.remove("is-ready"),this.spinFillEl.style.width=`${Math.max(0,Math.min(100,e.spinjitzuCharge)).toFixed(1)}%`);if(this.zoneEl.textContent=t.zone.name,this.zoneEl.style.borderColor=t.zone.themeColor,this.timerEl.textContent=t.mode==="boss_10m"?`${Pa(t.elapsedSec)} / ${Pa(tm)}`:`${Pa(t.elapsedSec)} · 无尽`,this.killsEl.textContent=`💀 ${t.kills}`,this.studsEl.textContent=`${t.studsThisRun}`,this.zoomResetBtn.textContent=`${t.cameraZoom.toFixed(2).replace(/\.?0+$/,"")}x`,this.renderMinimap(t),t.bannerText?(this.bannerEl.classList.remove("hidden"),this.bannerEl.textContent=t.bannerText,this.bannerEl.style.borderColor=t.bannerColor||"#fbbf24"):this.bannerEl.classList.add("hidden"),t.boss){this.bossBoxEl.classList.remove("hidden"),this.bossNameEl.textContent=`${t.boss.name} · ${t.boss.title}`,this.bossPhaseEl.textContent=t.boss.phaseText||"Boss 激战中";const l=t.boss.maxHp>0?Math.max(0,Math.min(100,t.boss.hp/t.boss.maxHp*100)):0;this.bossFillEl.style.width=`${l.toFixed(2)}%`,this.bossHpTextEl.textContent=`${Math.ceil(t.boss.hp).toLocaleString()} / ${Math.ceil(t.boss.maxHp).toLocaleString()} (${Math.ceil(l)}%)`}else this.bossBoxEl.classList.add("hidden");if(this.updateSynergyStrip(t),this.updateSkillSlots(t.skills),this.updateSupportSlot(t.support),e.dashCooldown>.05?(this.dashHintEl.textContent=`[Space] 瞬步 ${e.dashCooldown.toFixed(1)}s`,this.dashHintEl.classList.remove("is-highlight")):(this.dashHintEl.textContent="[Space] 瞬步就绪",this.dashHintEl.classList.remove("is-highlight")),t.nearbyFacility?(this.interactHintEl.classList.remove("hidden"),this.interactHintEl.classList.add("is-highlight"),this.interactHintEl.textContent=`[E] 激活 ${t.nearbyFacility.name}`):this.interactHintEl.classList.add("hidden"),t.combo>=2){this.comboBoxEl.classList.remove("hidden"),this.comboNumEl.textContent=`${t.combo}`;const l=Math.max(0,Math.min(100,t.comboTimer/Ol*100));this.comboDecayFillEl.style.width=`${l.toFixed(1)}%`}else this.comboBoxEl.classList.add("hidden");this.updateFacilityGuide(t.player.x,t.player.z,t.facilities)}spawnDamageNumber(t,e,n,i){let s=this.dmgPool.find(o=>!o.active);if(s||(s=this.dmgPool.reduce((o,l)=>l.age>o.age?l:o,this.dmgPool[0])),!s)return;s.active=!0,s.worldX=t.worldX,s.worldY=t.worldY,s.worldZ=t.worldZ,s.age=0,s.duration=t.isSynergy?1.05:t.isCrit?.85:.68,s.driftX=(Math.random()-.5)*24,s.isCrit=!!t.isCrit,s.isSynergy=!!t.isSynergy;const r=Math.max(1,Math.round(t.amount)).toString();s.el.textContent=t.label?`${t.label} ${r}`:t.isCrit?`${r}!`:r,s.el.style.color=t.color,s.el.classList.toggle("is-crit",s.isCrit),s.el.classList.toggle("is-synergy",s.isSynergy),s.el.classList.remove("hidden"),this.positionDamageSlot(s,e,n,i)}updateDamageNumbers(t,e,n,i){for(let s=0;s<this.dmgPool.length;s++){const r=this.dmgPool[s];if(r.active){if(r.age+=t,r.age>=r.duration){r.active=!1,r.el.classList.add("hidden");continue}this.positionDamageSlot(r,e,n,i)}}}clearDamageNumbers(){for(let t=0;t<this.dmgPool.length;t++){const e=this.dmgPool[t];e.active=!1,e.el.classList.add("hidden")}}dispose(){this.hitFlashTimeoutId!==null&&(window.clearTimeout(this.hitFlashTimeoutId),this.hitFlashTimeoutId=null),this.hudRoot.remove(),this.dmgLayer.remove()}buildDom(){this.hudRoot.innerHTML=`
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
    `;const t=i=>{const s=this.hudRoot.querySelector(i);if(!s)throw new Error(`HUD 元素缺失: ${i}`);return s};this.damageFlashEl=t('[data-hud="damage-flash"]'),this.lowHpVignetteEl=t('[data-hud="low-hp-vignette"]'),this.avatarEl=t('[data-hud="avatar"]'),this.ninjaNameEl=t('[data-hud="ninja-name"]'),this.lvEl=t('[data-hud="lv"]'),this.xpFillEl=t('[data-hud="xp-fill"]'),this.reviveEl=t('[data-hud="revive"]'),this.spinBadgeEl=t('[data-hud="spin-badge"]'),this.spinFillEl=t('[data-hud="spin-fill"]'),this.centerHpWrapEl=t('[data-hud="center-hp-wrap"]'),this.lowHpTagEl=t('[data-hud="low-hp-tag"]'),this.shieldTrackEl=t('[data-hud="shield-track"]'),this.shieldFillEl=t('[data-hud="shield-fill"]'),this.hpFillEl=t('[data-hud="hp-fill"]'),this.hpTextEl=t('[data-hud="hp-text"]'),this.zoneEl=t('[data-hud="zone"]'),this.timerEl=t('[data-hud="timer"]'),this.killsEl=t('[data-hud="kills"]'),this.studsEl=t('[data-hud="studs"]'),this.minimapCanvas=t('[data-hud="minimap-canvas"]'),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.zoomResetBtn=t('[data-hud-btn="zoom-reset"]'),this.worldHpEl=document.createElement("div"),this.worldHpEl.className="hud-world-player-hp hidden",this.worldShieldTrackEl=document.createElement("div"),this.worldShieldTrackEl.className="world-hp-shield-track hidden",this.worldShieldFillEl=document.createElement("div"),this.worldShieldFillEl.className="world-hp-shield-fill",this.worldShieldTrackEl.appendChild(this.worldShieldFillEl);const e=document.createElement("div");e.className="world-hp-track",this.worldHpFillEl=document.createElement("div"),this.worldHpFillEl.className="world-hp-fill",e.appendChild(this.worldHpFillEl),this.worldHpEl.appendChild(this.worldShieldTrackEl),this.worldHpEl.appendChild(e),this.dmgLayer.appendChild(this.worldHpEl),this.bannerEl=t('[data-hud="banner"]'),this.bossBoxEl=t('[data-hud="boss-box"]'),this.bossNameEl=t('[data-hud="boss-name"]'),this.bossPhaseEl=t('[data-hud="boss-phase"]'),this.bossFillEl=t('[data-hud="boss-fill"]'),this.bossHpTextEl=t('[data-hud="boss-hp-text"]'),this.synergyStripEl=t('[data-hud="synergies"]');const n=t('[data-hud="skills-row"]');this.dashHintEl=t('[data-hud="dash-hint"]'),this.interactHintEl=t('[data-hud="interact-hint"]'),this.comboBoxEl=t('[data-hud="combo-box"]'),this.comboNumEl=t('[data-hud="combo-num"]'),this.comboDecayFillEl=t('[data-hud="combo-decay"]'),this.facGuideBoxEl=t('[data-hud="fac-guide"]'),this.facArrowEl=t('[data-hud="fac-arrow"]'),this.facNameEl=t('[data-hud="fac-name"]'),this.facMetaEl=t('[data-hud="fac-meta"]');for(let i=0;i<Bs;i++){const s=document.createElement("div");s.className="skill-slot";const r=document.createElement("div");r.className="skill-slot-cd hidden";const o=document.createElement("span");o.className="skill-slot-icon",o.textContent="空";const l=document.createElement("span");l.className="skill-slot-lv",l.textContent="槽位";const c=document.createElement("div");c.className="skill-tooltip",c.textContent="空技能槽：升级三选一时可学习新元素忍术。",s.appendChild(r),s.appendChild(o),s.appendChild(l),s.appendChild(c),n.appendChild(s),this.skillSlots.push({root:s,cdMask:r,iconEl:o,lvEl:l,tooltipEl:c,lastKey:""})}this.supportSlotEl=document.createElement("div"),this.supportSlotEl.className="support-slot-circle",this.supportCdEl=document.createElement("div"),this.supportCdEl.className="skill-slot-cd hidden",this.supportCdEl.style.borderRadius="50%",this.supportIconEl=document.createElement("span"),this.supportIconEl.className="skill-slot-icon",this.supportIconEl.style.fontSize="14px",this.supportIconEl.textContent="援",this.supportLvEl=document.createElement("span"),this.supportLvEl.className="skill-slot-lv",this.supportLvEl.textContent="第5格",this.supportTooltipEl=document.createElement("div"),this.supportTooltipEl.className="skill-tooltip",this.supportTooltipEl.textContent="第 5 格强力援护槽：探索街区并完成 E 键地图设施即可召唤！",this.supportSlotEl.appendChild(this.supportCdEl),this.supportSlotEl.appendChild(this.supportIconEl),this.supportSlotEl.appendChild(this.supportLvEl),this.supportSlotEl.appendChild(this.supportTooltipEl),n.appendChild(this.supportSlotEl),t('[data-hud-btn="map"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="minimap-open"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onToggleMap()}),t('[data-hud-btn="pause"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onTogglePause()}),t('[data-hud-btn="zoom-in"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(-.15)}),t('[data-hud-btn="zoom-out"]').addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomStep(.15)}),this.zoomResetBtn.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onZoomReset()})}renderMinimap(t){const e=this.minimapCtx;if(!e)return;const n=this.minimapCanvas.width,i=(h,d)=>[(h+Ai)/In*n,(d+Ai)/In*n];e.clearRect(0,0,n,n),e.fillStyle="#0f172a",e.fillRect(0,0,n,n);for(let h=Yn.length-1;h>=0;h--){const d=Yn[h],[u,f]=i(d.minX,d.minZ),[g,v]=i(d.maxX,d.maxZ);e.fillStyle=`${d.themeColor}28`,e.fillRect(u,f,g-u,v-f),e.strokeStyle=`${d.themeColor}55`,e.lineWidth=1,e.strokeRect(u,f,g-u,v-f)}const[s,r]=i(0,0);e.strokeStyle="rgba(226, 232, 240, 0.25)",e.lineWidth=4,e.beginPath(),e.moveTo(s,4),e.lineTo(s,n-4),e.moveTo(4,r),e.lineTo(n-4,r),e.stroke();for(const h of t.facilities){const d=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,u=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,[f,g]=i(d,u);e.beginPath(),e.arc(f,g,h.state==="active"?4.2:3.2,0,Math.PI*2),e.fillStyle=h.state==="completed"?"#64748b":h.state==="active"?"#fde047":"#38bdf8",e.fill(),h.state!=="completed"&&(e.strokeStyle="#0f172a",e.lineWidth=1,e.stroke())}for(let h=0;h<t.minimapEnemies.length;h++){const d=t.minimapEnemies[h],[u,f]=i(d.x,d.z);d.isBoss?(e.beginPath(),e.arc(u,f,5.2,0,Math.PI*2),e.fillStyle="#e11d48",e.fill(),e.strokeStyle="#fde047",e.lineWidth=1.5,e.stroke()):d.isElite?(e.beginPath(),e.arc(u,f,3,0,Math.PI*2),e.fillStyle="#fb923c",e.fill()):(e.fillStyle="#f87171",e.fillRect(u-1.3,f-1.3,2.6,2.6))}const[o,l]=i(t.player.x,t.player.z);e.save(),e.translate(o,l);const c=Math.atan2(Math.sin(t.player.facing),Math.cos(t.player.facing));e.rotate(-c+Math.PI*.5),e.beginPath(),e.moveTo(6.5,0),e.lineTo(-4.2,-4.2),e.lineTo(-2.2,0),e.lineTo(-4.2,4.2),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#22c55e",e.lineWidth=1.6,e.stroke(),e.restore()}initDamagePool(){for(let t=0;t<Im;t++){const e=document.createElement("div");e.className="dmg-float hidden",this.dmgLayer.appendChild(e),this.dmgPool.push({el:e,active:!1,worldX:0,worldY:0,worldZ:0,age:0,duration:.7,driftX:0,isCrit:!1,isSynergy:!1})}}positionDamageSlot(t,e,n,i){const s=Math.min(1,t.age/t.duration);if(this.projVec.set(t.worldX,t.worldY+s*1.15,t.worldZ),this.projVec.project(e),this.projVec.z>1){t.el.style.opacity="0";return}const r=(this.projVec.x*.5+.5)*n+t.driftX*s,o=(-this.projVec.y*.5+.5)*i-s*26,l=t.isCrit||t.isSynergy?1.15-s*.2:1-s*.1,c=s<.7?1:Math.max(0,1-(s-.7)/.3);t.el.style.opacity=c.toFixed(2),t.el.style.transform=`translate3d(${r.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -50%) scale(${l.toFixed(2)})`}updateSynergyStrip(t){const e=t.synergies.filter(i=>i.active).map(i=>i.id),n=e.join(",");if(n!==this.lastSynergyKey){if(this.lastSynergyKey=n,e.length===0){this.synergyStripEl.innerHTML="";return}this.synergyStripEl.innerHTML=e.map(i=>{const s=Ci[i];return`<span class="hud-synergy-badge" style="--syn-color:${s.color};">⚡ ${s.name}</span>`}).join("")}}updateSkillSlots(t){for(let e=0;e<Bs;e++){const n=this.skillSlots[e],i=t[e];if(!i){n.lastKey!=="empty"&&(n.lastKey="empty",n.root.className="skill-slot",n.root.style.removeProperty("--slot-color"),n.iconEl.textContent="空",n.iconEl.style.color="#64748b",n.lvEl.textContent=`槽${e+1}`,n.cdMask.classList.add("hidden"),n.tooltipEl.textContent="空忍术槽：升级三选一时可习得全新元素忍术。");continue}const s=ie[i.id],r=`${i.id}:${i.level}:${i.isGolden?1:0}`;if(n.lastKey!==r&&(n.lastKey=r,n.root.className=`skill-slot is-filled ${i.isGolden?"is-golden":""}`,n.root.style.setProperty("--slot-color",s.color),n.iconEl.textContent=s.iconLabel,n.iconEl.style.color=i.isGolden?"#fef08a":s.color,n.lvEl.textContent=i.isGolden?"黄金★":`Lv.${i.level}`,n.tooltipEl.innerHTML=`
          <div style="font-weight:900;color:${i.isGolden?"#fde047":s.color};margin-bottom:3px;">
            ${i.isGolden?s.lv5Name:s.name} (Lv.${i.level}/5)
          </div>
          <div>${i.isGolden?s.lv5Description:s.description}</div>
          <div style="margin-top:4px;color:#94a3b8;">冷却 ${i.maxCooldown.toFixed(2)}s · ${s.tag}</div>
        `),i.cooldownTimer>.04&&i.maxCooldown>0){const o=Math.min(1,i.cooldownTimer/i.maxCooldown);n.cdMask.classList.remove("hidden"),n.cdMask.style.transform=`scaleY(${o.toFixed(3)})`}else n.cdMask.classList.add("hidden")}}updateSupportSlot(t){if(!t){this.lastSupportKey!=="none"&&(this.lastSupportKey="none",this.supportSlotEl.className="support-slot-circle",this.supportSlotEl.style.removeProperty("--sup-color"),this.supportIconEl.textContent="援",this.supportIconEl.style.color="#64748b",this.supportLvEl.textContent="第5格",this.supportCdEl.classList.add("hidden"),this.supportTooltipEl.textContent="第 5 格强力召唤槽：前往街区按 E 完成地图设施即可解锁强力召唤援护！");return}const e=_n[t.id],n=t.id;if(this.lastSupportKey!==n&&(this.lastSupportKey=n,this.supportSlotEl.className="support-slot-circle is-active",this.supportSlotEl.style.setProperty("--sup-color",e.color),this.supportIconEl.textContent=e.name.slice(0,1),this.supportIconEl.style.color=e.color,this.supportTooltipEl.innerHTML=`
        <div style="font-weight:900;color:${e.color};margin-bottom:3px;">${e.name}</div>
        <div style="color:#fde68a;font-size:10px;margin-bottom:3px;">${e.subtitle}</div>
        <div>${e.description}</div>
      `),t.activeTimer>0)this.supportLvEl.textContent=`${t.activeTimer.toFixed(1)}s`,this.supportCdEl.classList.add("hidden");else if(t.cooldownTimer>.05){this.supportLvEl.textContent=`${Math.ceil(t.cooldownTimer)}s`;const i=Math.min(1,t.cooldownTimer/e.cooldown);this.supportCdEl.classList.remove("hidden"),this.supportCdEl.style.transform=`scaleY(${i.toFixed(3)})`}else this.supportLvEl.textContent="就绪",this.supportCdEl.classList.add("hidden")}updateFacilityGuide(t,e,n){const i=n.filter(f=>f.state!=="completed");if(i.length===0){this.facGuideBoxEl.classList.add("hidden");return}let s=i.find(f=>f.state==="active")??i[0],r=1/0;if(s.state!=="active")for(const f of i){const g=Math.hypot(f.x-t,f.z-e);g<r&&(r=g,s=f)}const o=s.type==="escort_cart"&&s.cartX!==void 0?s.cartX:s.x,l=s.type==="escort_cart"&&s.cartZ!==void 0?s.cartZ:s.z,c=o-t,h=l-e,d=Math.hypot(c,h),u=Math.atan2(h,c)*180/Math.PI;if(this.facGuideBoxEl.classList.remove("hidden"),this.facArrowEl.style.transform=`rotate(${u.toFixed(1)}deg)`,this.facArrowEl.style.borderColor=s.state==="active"?"#34d399":"#fbbf24",this.facNameEl.textContent=s.name,s.state==="active"){const f=s.target>0?Math.min(100,Math.round(s.progress/s.target*100)):0;this.facMetaEl.textContent=`进行中 ${f}% · 距 ${Math.round(d)}m`}else this.facMetaEl.textContent=`${s.zoneName} · 距 ${Math.round(d)}m`}}const Qr=["① 键鼠与触屏操作","② 8大忍术与6条连携","③ E键设施与第5格援护","④ 双模式与Boss攻略"];class Nm{constructor(t,e){w(this,"backdrop");w(this,"tabsEl");w(this,"contentEl");w(this,"callbacks");w(this,"activeTab",0);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.style.zIndex="55",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const n=this.backdrop.querySelector("[data-manual-tabs]"),i=this.backdrop.querySelector("[data-manual-content]");if(!n||!i)throw new Error("教学手册容器缺失");this.tabsEl=n,this.contentEl=i,this.backdrop.querySelector("[data-manual-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.close()}),this.renderTabs(),this.renderContent()}open(t=0){this.activeTab=Math.max(0,Math.min(Qr.length-1,t)),this.renderTabs(),this.renderContent(),this.backdrop.classList.remove("hidden")}close(){this.backdrop.classList.add("hidden"),this.callbacks.onClose?.()}isOpen(){return!this.backdrop.classList.contains("hidden")}dispose(){this.backdrop.remove()}renderTabs(){this.tabsEl.innerHTML=Qr.map((t,e)=>`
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
    `}buildSkillsSynergiesHtml(){const t=Bl.map(n=>`
        <div class="manual-card" style="border-left:3px solid ${n.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${n.color};">${n.iconLabel} · ${n.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">${n.tag}</span>
          </div>
          <div style="margin-top:4px;">${n.description}</div>
          <div style="margin-top:5px;color:#fde047;font-size:11px;">
            ★ Lv.5 黄金终阶 · ${n.lv5Name}：${n.lv5Description}
          </div>
        </div>
      `).join("");return`
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">6 条双元素即时连携（同时持有对应双元素忍术即自动触发）</div>
      <div class="manual-grid" style="margin-bottom:14px;">${jn.map(n=>{const i=ie[n.skillsHint[0]],s=ie[n.skillsHint[1]];return`
        <div class="manual-card" style="border-left:3px solid ${n.color};">
          <div style="font-weight:900;color:${n.color};">⚡ ${n.name}</div>
          <div style="font-size:11px;color:#fde68a;margin:3px 0;">
            推荐组合：<b>${i.name}</b> + <b>${s.name}</b>
          </div>
          <div>${n.description}</div>
        </div>
      `}).join("")}</div>
      <div style="font-weight:800;color:#fde68a;margin-bottom:8px;">8 种自动元素忍术（最多装备 4 个，升至 Lv.5 觉醒黄金终阶）</div>
      <div class="manual-grid">${t}</div>
    `}buildFacilitiesSupportHtml(){const t=xi.map(n=>`
        <div class="manual-card" style="border-left:3px solid ${n.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${n.color};">${n.name}</span>
            <span style="font-size:11px;color:#fde68a;">${n.zoneName}</span>
          </div>
          <div style="margin-top:4px;">${n.rewardDesc}</div>
        </div>
      `).join(""),e=Gl.map(n=>`
        <div class="manual-card" style="border-left:3px solid ${n.color};">
          <div style="display:flex;justify-content:space-between;font-weight:900;">
            <span style="color:${n.color};">${n.name}</span>
            <span style="font-size:11px;color:var(--text-dim);">冷却 ${n.cooldown}s · 持续 ${n.duration}s</span>
          </div>
          <div style="margin-top:4px;">${n.description}</div>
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
      <div class="manual-grid">${Object.values(Ke).map(e=>{const n=Math.floor(e.spawnTimeSec/60),i=String(e.spawnTimeSec%60).padStart(2,"0");return`
          <div class="manual-card" style="border-left:3px solid ${e.accentColor};">
            <div style="display:flex;justify-content:space-between;font-weight:900;">
              <span style="color:${e.accentColor};">${e.name} · ${e.title}</span>
              <span style="color:#fde047;">${n}:${i} 降临</span>
            </div>
            <div style="margin-top:5px;">技能威胁：${e.skillsDesc}</div>
            <div style="margin-top:4px;color:#94a3b8;">基础生命 ${e.baseHp.toLocaleString()} · 移动速度 ${e.speed}</div>
          </div>
        `}).join("")}</div>
    `}}function tl(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class km{constructor(t,e,n){w(this,"root");w(this,"callbacks");w(this,"saveData");w(this,"selectedMode","boss_10m");w(this,"selectedDifficulty","standard");w(this,"selectedNinja","kai");this.saveData=e,this.callbacks=n,this.root=document.createElement("div"),this.root.className="main-menu-overlay",t.appendChild(this.root),this.render()}setVisible(t){this.root.classList.toggle("hidden",!t)}setSaveData(t){this.saveData=t,this.render()}dispose(){this.root.remove()}render(){const t=me[this.selectedNinja],e=ie[t.initialSkill],n=this.saveData.records.boss_10m,i=this.saveData.records.endless,s=Object.values(this.saveData.talents).some(r=>r>0);this.root.innerHTML=`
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
                    最佳 ${tl(n.bestTimeSec)} · 通关 ${n.clearedCount} 次 · 最高击破 ${n.bestKills}
                  </div>
                </button>

                <button type="button" class="mode-card ${this.selectedMode==="endless"?"is-selected":""}" data-mode="endless">
                  <div class="mode-card-title">
                    <span>∞ 独立无尽刷怪</span>
                    <span style="font-size:11px;color:#38bdf8;">极限冲榜</span>
                  </div>
                  <div class="mode-card-desc">敌潮与精英随时间指数升温，无限叠加流派构筑、挑战极限连击与 Studs 收益！</div>
                  <div class="mode-record-line">
                    最长生存 ${tl(i.bestTimeSec)} · 最高击破 ${i.bestKills} · 连击 ${i.bestCombo}
                  </div>
                </button>
              </div>

              <div class="diff-row">
                ${["standard","hard","custom"].map(r=>{const o=Zn(r,this.saveData.customDifficulty);return`
                      <button type="button" class="diff-pill ${this.selectedDifficulty===r?"is-selected":""}" data-diff="${r}">
                        <span>${r==="hard"?"🔥 ":r==="custom"?"⚙ ":"🛡 "}${o.name}</span>
                        <span style="color:var(--text-dim);font-weight:600;">
                          敌血×${o.enemyHpMult} · Studs×${o.studsMult}
                        </span>
                      </button>
                    `}).join("")}
              </div>

              ${this.selectedDifficulty==="custom"?this.renderCustomDifficultyHtml():""}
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
                ${nm.map(r=>`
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
                ${am.map(r=>{const o=this.saveData.talents[r.id]??0,l=o>=r.maxLevel,c=l?0:Mo(r.id,o),h=!l&&this.saveData.studs>=c,d=+(o*r.bonusPerLevel).toFixed(2),u=Array.from({length:r.maxLevel},(f,g)=>`<span class="talent-pip ${g<o?"is-filled":""}"></span>`).join("");return`
                    <div class="talent-item">
                      <div class="talent-info">
                        <div class="talent-name-row">
                          <span>${r.name}</span>
                          <span class="talent-lv-badge">Lv.${o}/${r.maxLevel}</span>
                          ${o>0?`<span style="font-size:11px;color:#34d399;">+${d}${r.unit}</span>`:""}
                        </div>
                        <div class="talent-desc">${r.description}</div>
                        <div class="talent-pips">${u}</div>
                      </div>
                      <button
                        type="button"
                        class="btn-lego ${h?"btn-lego-primary":""}"
                        data-upgrade-talent="${r.id}"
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
    `,this.bindEvents()}bindEvents(){this.root.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.mode;e!==this.selectedMode&&(this.callbacks.onUiClick(),this.selectedMode=e,this.render())})}),this.root.querySelectorAll("[data-diff]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.diff;e!==this.selectedDifficulty&&(this.callbacks.onUiClick(),this.selectedDifficulty=e,this.render())})}),this.root.querySelectorAll("[data-ninja]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.ninja;e!==this.selectedNinja&&(this.callbacks.onUiClick(),this.selectedNinja=e,this.render())})}),this.root.querySelectorAll("[data-upgrade-talent]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.upgradeTalent;this.callbacks.onUiClick(),this.callbacks.onUpgradeTalent(e)})}),this.root.querySelector('[data-action="refund"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRefundTalents()}),this.root.querySelector('[data-action="manual"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenManual()}),this.root.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onOpenSettings()}),this.root.querySelector('[data-action="start"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onStartRun(this.selectedMode,this.selectedDifficulty,this.selectedNinja)}),this.root.querySelectorAll("[data-custom-diff]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.customDiff,n=Number(t.value),i=this.root.querySelector(`[data-custom-val="${e}"]`);i&&(i.textContent=`${n.toFixed(2).replace(/\.?0+$/,"")}x`);const s={...this.saveData.customDifficulty??nn,[e]:n};this.saveData={...this.saveData,customDifficulty:s};const r=Zn("custom",s),o=this.root.querySelector("[data-custom-studs]");o&&(o.textContent=`Studs 收益 ×${r.studsMult}`);const l=this.root.querySelector('[data-diff="custom"] span:last-child');l&&(l.textContent=`敌血×${r.enemyHpMult} · Studs×${r.studsMult}`)}),t.addEventListener("change",()=>{const e=t.dataset.customDiff;this.callbacks.onUpdateCustomDifficulty({[e]:Number(t.value)})})}),this.root.querySelector("[data-custom-reset]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onResetCustomDifficulty()})}renderCustomDifficultyHtml(){const t=this.saveData.customDifficulty??nn,e=Zn("custom",t),n=[{key:"enemyHpMult",label:"怪物血量",min:.5,max:3,step:.1,val:t.enemyHpMult},{key:"enemyDamageMult",label:"怪物伤害",min:.5,max:3,step:.1,val:t.enemyDamageMult},{key:"enemySpeedMult",label:"怪物移速",min:.7,max:1.8,step:.05,val:t.enemySpeedMult},{key:"spawnRateMult",label:"刷怪速率",min:.5,max:2.5,step:.1,val:t.spawnRateMult}];return`
      <div class="custom-diff-panel">
        <div class="custom-diff-head">
          <span style="font-weight:800;color:#fde68a;">⚙ 自定义难度微调</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="custom-studs-badge" data-custom-studs>Studs 收益 ×${e.studsMult}</span>
            <button type="button" class="btn-lego" style="padding:3px 8px;font-size:11px;" data-custom-reset>恢复默认</button>
          </div>
        </div>
        <div class="custom-diff-grid">
          ${n.map(i=>`
              <label class="custom-diff-item">
                <div style="display:flex;justify-content:space-between;font-size:11px;">
                  <span>${i.label}</span>
                  <strong style="color:#fde047;" data-custom-val="${i.key}">${i.val.toFixed(2).replace(/\.?0+$/,"")}x</strong>
                </div>
                <input
                  type="range"
                  class="setting-range"
                  min="${i.min}"
                  max="${i.max}"
                  step="${i.step}"
                  value="${i.val}"
                  data-custom-diff="${i.key}"
                />
              </label>
            `).join("")}
        </div>
      </div>
    `}}function el(a){const t=Math.max(0,Math.floor(a)),e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class Fm{constructor(t,e,n){w(this,"modalBackdrop");w(this,"settingsBackdrop");w(this,"callbacks");w(this,"settings");w(this,"lastRenderSig","");w(this,"currentPhase","menu");this.settings={...e},this.callbacks=n,this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop hidden",t.appendChild(this.modalBackdrop),this.settingsBackdrop=document.createElement("div"),this.settingsBackdrop.className="modal-backdrop hidden",this.settingsBackdrop.style.zIndex="50",t.appendChild(this.settingsBackdrop)}setSettings(t){this.settings={...t}}openSettings(){this.renderSettingsModal(),this.settingsBackdrop.classList.remove("hidden")}closeSettings(){this.settingsBackdrop.classList.add("hidden")}isSettingsOpen(){return!this.settingsBackdrop.classList.contains("hidden")}sync(t){if(this.currentPhase=t.phase,!["levelup","support_pick","paused","victory","gameover"].includes(t.phase)){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig="";return}if(this.modalBackdrop.classList.remove("hidden"),t.phase==="levelup"){const n=this.buildLevelupSignature(t);n!==this.lastRenderSig&&(this.lastRenderSig=n,this.renderLevelUp(t));return}if(t.phase==="support_pick"){const n=this.buildSupportSignature(t);n!==this.lastRenderSig&&(this.lastRenderSig=n,this.renderSupportPick(t));return}if(t.phase==="paused"){const n=this.buildPausedSignature(t);n!==this.lastRenderSig&&(this.lastRenderSig=n,this.renderPaused(t));return}if(t.phase==="victory"||t.phase==="gameover"){const n=`${t.phase}:${Math.floor(t.elapsedSec)}:${t.kills}`;n!==this.lastRenderSig&&(this.lastRenderSig=n,this.renderSummary(t))}}hidePhaseModal(){this.modalBackdrop.classList.add("hidden"),this.lastRenderSig=""}dispose(){this.modalBackdrop.remove(),this.settingsBackdrop.remove()}buildLevelupSignature(t){const n=(t.upgradeCards??[]).map(i=>`${i.kind}:${i.skillId??i.modId??i.title}:${i.nextLevel??0}`).join("|");return`levelup:${t.player.level}:${t.player.rerollsLeft}:${n}`}renderLevelUp(t){const e=t.upgradeCards??[],n=t.player.rerollsLeft;this.modalBackdrop.innerHTML=`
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
            class="btn-lego ${n>0?"btn-lego-primary":""}"
            data-reroll
            ${n>0?"":"disabled"}
          >
            🎲 [R] 重抽 (${n})
          </button>
        </div>
        <div class="modal-body modal-scrollable">
          <div class="cards-3-grid">
            ${e.map((i,s)=>this.renderUpgradeCardHtml(i,s)).join("")}
          </div>
        </div>
      </div>
    `,this.modalBackdrop.querySelector("[data-reroll]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRerollUpgrades()}),this.modalBackdrop.querySelectorAll("[data-pick-upgrade]").forEach(i=>{i.addEventListener("click",()=>{const s=Number(i.dataset.pickUpgrade);this.callbacks.onUiClick(),this.callbacks.onPickUpgrade(s)})})}renderUpgradeCardHtml(t,e){const n=(t.unlocksSynergies??[]).map(r=>`<div class="synergy-unlock-pill">⚡ 接入后点亮【${Ci[r].name}】连携</div>`).join(""),i=t.isGoldenNext?'<div class="golden-next-pill">★ 黄金终阶觉醒！质变全屏/多段强化</div>':"",s=t.nextLevel!==void 0?`<span style="font-size:11px;color:#fde047;margin-left:6px;">Lv.${t.currentLevel??0} → Lv.${t.nextLevel}</span>`:"";return`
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
          ${i}
          ${n}
        </div>
      </button>
    `}buildSupportSignature(t){return`support:${(t.supportCards??[]).map(n=>`${n.kind}:${n.supportId??n.title}`).join("|")}`}renderSupportPick(t){const e=t.supportCards??[];this.modalBackdrop.innerHTML=`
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
            ${e.map((n,i)=>`
                  <button
                    type="button"
                    class="pick-card"
                    data-pick-support="${i}"
                    style="--card-accent:${n.color};"
                  >
                    <span class="pick-card-key">${i+1}</span>
                    <div class="pick-card-sub">${n.subtitle}</div>
                    <div class="pick-card-title">${n.title}</div>
                    <div class="pick-card-desc">${n.description}</div>
                  </button>
                `).join("")}
          </div>
        </div>
      </div>
    `,this.modalBackdrop.querySelectorAll("[data-pick-support]").forEach(n=>{n.addEventListener("click",()=>{const i=Number(n.dataset.pickSupport);this.callbacks.onUiClick(),this.callbacks.onPickSupport(i)})})}buildPausedSignature(t){const e=t.synergies.map(i=>`${i.id}:${i.active?1:0}:${i.triggerCount}:${Math.round(i.totalDamage)}`).join(","),n=t.skills.map(i=>`${i.id}:${i.level}`).join(",");return`paused:${t.player.level}:${t.kills}:${n}:${e}`}renderPaused(t){const e=me[t.ninjaId],{player:n}=t,i=t.skills.map(h=>{const d=ie[h.id];return`
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(30,41,59,0.75);border-left:3px solid ${h.isGolden?"#fde047":d.color};font-size:12px;">
            <span style="font-weight:800;">${h.isGolden?`★ ${d.lv5Name}`:d.name}</span>
            <span style="color:${h.isGolden?"#fde047":"#cbd5e1"};font-weight:800;">Lv.${h.level}/5</span>
          </div>
        `}).join(""),s=t.support?`<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.16);border:1px solid ${_n[t.support.id].color};font-size:12px;">
          <b>第 5 格援护：</b>${_n[t.support.id].name}
        </div>`:'<div style="margin-top:6px;font-size:11px;color:var(--text-dim);">第 5 格援护：尚未解锁（前往街区按 E 完成设施获取）</div>',r=Object.entries(n.mods).filter(([,h])=>h>0),o=r.length>0?r.map(([h,d])=>{const u=Lo[h];return`<span style="padding:3px 8px;border-radius:999px;background:rgba(30,41,59,0.85);border:1px solid ${u.color};font-size:11px;font-weight:700;">${u.name} ×${d}</span>`}).join(""):'<span style="font-size:11px;color:var(--text-dim);">暂无秘卷改装词条</span>',l=jn.map(h=>{const d=t.synergies.find(v=>v.id===h.id),u=d?.active??!1,f=d?.triggerCount??0,g=Math.round(d?.totalDamage??0);return`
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
            ${e.name} · LV.${n.level} · 存活 ${el(t.elapsedSec)}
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
                <div>生命：<b>${Math.ceil(n.hp)}/${Math.ceil(n.maxHp)}</b> · 护盾：<b>${Math.ceil(n.shield)}/${Math.ceil(n.maxShield)}</b></div>
                <div>伤害倍率：<b>${Math.round(n.damageMultiplier*100)}%</b> · 暴击率：<b>${Math.round(n.critChance*100)}%</b></div>
                <div>移速倍率：<b>${Math.round(n.speedMultiplier*100)}%</b> · 磁吸：<b>${n.magnetRadius.toFixed(1)}m</b></div>
              </div>
            </div>

            <div class="pause-build-col">
              <div class="build-block">
                <div class="build-block-title">忍术栏位与第 5 格援护</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                  ${i||'<div style="font-size:12px;color:var(--text-dim);">暂无忍术</div>'}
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
    `;const c=(h,d)=>{this.modalBackdrop.querySelector(`[data-pause-action="${h}"]`)?.addEventListener("click",()=>{this.callbacks.onUiClick(),d()})};c("resume",()=>this.callbacks.onResume()),c("map",()=>this.callbacks.onOpenMap()),c("manual",()=>this.callbacks.onOpenManual()),c("settings",()=>this.openSettings()),c("restart",()=>this.callbacks.onRestart()),c("menu",()=>this.callbacks.onReturnToMenu())}renderSummary(t){const e=t.phase==="victory",n=t.summary,i=me[n?.ninjaId??t.ninjaId],s=n?.synergies??t.synergies,r=n?.skills??t.skills,o=n?.elapsedSec??t.elapsedSec,l=n?.kills??t.kills,c=n?.maxCombo??t.combo,h=n?.studsEarned??t.studsThisRun,d=s.filter(u=>u.active||u.triggerCount>0).map(u=>{const f=Ci[u.id];return`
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
          <span style="font-size:12px;color:var(--text-dim);">${i.name}</span>
        </div>
        <div class="modal-body modal-scrollable">
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px;">
            <div class="build-block" style="text-align:center;">
              <div style="font-size:11px;color:var(--text-dim);">作战时长</div>
              <div style="font-size:20px;font-weight:900;color:#fde047;">${el(o)}</div>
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

          <div class="build-block" style="margin-bottom:12px;">
            <div class="build-block-title">最终忍术构筑</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${r.map(u=>{const f=ie[u.id];return`<span style="padding:4px 10px;border-radius:8px;background:rgba(30,41,59,0.85);border:1px solid ${u.isGolden?"#fde047":f.color};font-size:12px;font-weight:800;">${f.name} Lv.${u.level}${u.isGolden?" ★黄金":""}</span>`}).join("")}
              ${n?.support?`<span style="padding:4px 10px;border-radius:8px;background:rgba(245,158,11,0.2);border:1px solid #fbbf24;font-size:12px;font-weight:800;">援护：${_n[n.support].name}</span>`:""}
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
    `,this.modalBackdrop.querySelector('[data-sum-action="menu"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onReturnToMenu()}),this.modalBackdrop.querySelector('[data-sum-action="restart"]')?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onRestart()})}renderSettingsModal(){const t=this.settings,e=Math.round(t.cameraDistance*27),n=Math.round(t.cameraDistance*100);this.settingsBackdrop.innerHTML=`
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
                <span style="min-width:78px;text-align:right;font-weight:800;color:#fde047;" data-val="cameraDistance">${n}% (${e}m)</span>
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
          </div>
        </div>
      </div>
    `,this.settingsBackdrop.querySelector("[data-set-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.closeSettings()});const i=()=>{this.callbacks.onUpdateSettings({...this.settings})};this.settingsBackdrop.querySelectorAll("[data-set]").forEach(s=>{s.addEventListener("input",()=>{const r=s.dataset.set,o=Number(s.value);this.settings[r]=o;const l=this.settingsBackdrop.querySelector(`[data-val="${r}"]`);l&&(r==="cameraDistance"?l.textContent=`${Math.round(o*100)}% (${Math.round(o*27)}m)`:l.textContent=`${Math.round(o*100)}%`),i()})}),this.settingsBackdrop.querySelectorAll("[data-quality]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.quality=s.dataset.quality,i(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-touch]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick(),this.settings.showTouchControls=s.dataset.touch,i(),this.renderSettingsModal()})}),this.settingsBackdrop.querySelectorAll("[data-toggle]").forEach(s=>{s.addEventListener("click",()=>{this.callbacks.onUiClick();const r=s.dataset.toggle;this.settings[r]=!this.settings[r],i(),this.renderSettingsModal()})})}getCurrentPhase(){return this.currentPhase}}class zm{constructor(t,e){w(this,"backdrop");w(this,"canvas");w(this,"ctx");w(this,"legendEl");w(this,"callbacks");w(this,"visible",!1);this.callbacks=e,this.backdrop=document.createElement("div"),this.backdrop.className="modal-backdrop hidden",this.backdrop.innerHTML=`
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
    `,t.appendChild(this.backdrop);const n=this.backdrop.querySelector(".tactical-canvas");if(!n)throw new Error("战术地图 Canvas 初始化失败");const i=n.getContext("2d");if(!i)throw new Error("战术地图 2D 上下文获取失败");const s=this.backdrop.querySelector("[data-map-legend]");if(!s)throw new Error("战术地图图例容器缺失");this.canvas=n,this.ctx=i,this.legendEl=s,this.backdrop.querySelector("[data-map-close]")?.addEventListener("click",()=>{this.callbacks.onUiClick(),this.callbacks.onClose()})}setVisible(t){this.visible=t,this.backdrop.classList.toggle("hidden",!t)}render(t){this.visible&&(this.drawCanvas(t),this.renderLegend(t))}dispose(){this.backdrop.remove()}worldToCanvas(t,e,n){const s=n-36;return{x:18+(t+Ai)/In*s,y:18+(e+Ai)/In*s}}drawCanvas(t){const e=this.ctx,n=this.canvas.width,i=this.canvas.height,s=18,r=n-s*2;e.clearRect(0,0,n,i),e.fillStyle="#0f172a",e.fillRect(0,0,n,i);const o=[...Yn].sort((h,d)=>h.id==="dojo_plaza"?1:d.id==="dojo_plaza"?-1:0);for(const h of o){const d=this.worldToCanvas(h.minX,h.minZ,n),u=this.worldToCanvas(h.maxX,h.maxZ,n),f=u.x-d.x,g=u.y-d.y;e.fillStyle=h.groundColor,e.fillRect(d.x,d.y,f,g),e.strokeStyle=`${h.themeColor}88`,e.lineWidth=h.id==="dojo_plaza"?2.5:1.5,e.strokeRect(d.x,d.y,f,g),e.fillStyle=h.themeColor,e.font='bold 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.fillText(h.name,d.x+f/2,d.y+(h.id==="dojo_plaza"?20:18))}e.strokeStyle="rgba(255, 255, 255, 0.05)",e.lineWidth=1;for(let h=-60;h<=60;h+=20){const d=this.worldToCanvas(h,h,n);e.beginPath(),e.moveTo(d.x,s),e.lineTo(d.x,s+r),e.stroke(),e.beginPath(),e.moveTo(s,d.y),e.lineTo(s+r,d.y),e.stroke()}const l=this.worldToCanvas(0,0,n);e.fillStyle="rgba(220, 38, 38, 0.38)",e.strokeStyle="#fbbf24",e.lineWidth=2,e.fillRect(l.x-24,l.y-20,48,40),e.strokeRect(l.x-24,l.y-20,48,40),e.fillStyle="#fef08a",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("修道院",l.x,l.y+4);for(const h of t.facilities){const u=xi.find(m=>m.id===h.id)?.color??"#fbbf24",f=h.type==="escort_cart"&&h.cartX!==void 0?h.cartX:h.x,g=h.type==="escort_cart"&&h.cartZ!==void 0?h.cartZ:h.z,v=this.worldToCanvas(f,g,n);e.beginPath(),e.arc(v.x,v.y,13,0,Math.PI*2),h.state==="completed"?(e.fillStyle="rgba(16, 185, 129, 0.25)",e.strokeStyle="#34d399"):h.state==="active"?(e.fillStyle=`${u}44`,e.strokeStyle="#fde047"):(e.fillStyle=`${u}28`,e.strokeStyle=u),e.lineWidth=2,e.fill(),e.stroke(),e.fillStyle=h.state==="completed"?"#6ee7b7":"#ffffff",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText(h.state==="completed"?"✓":h.state==="active"?"⚡":"E",v.x,v.y+4),e.fillStyle="#e2e8f0",e.font="10px sans-serif",e.fillText(h.name,v.x,v.y+24)}if(t.boss){const h=this.worldToCanvas(0,-14,n);e.save(),e.beginPath(),e.arc(h.x,h.y,12,0,Math.PI*2),e.fillStyle="rgba(239, 68, 68, 0.85)",e.fill(),e.strokeStyle="#fecaca",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffffff",e.font="bold 10px sans-serif",e.textAlign="center",e.fillText("BOSS",h.x,h.y-16),e.restore()}const c=this.worldToCanvas(t.player.x,t.player.z,n);e.save(),e.translate(c.x,c.y),e.rotate(-t.player.facing),e.beginPath(),e.moveTo(0,12),e.lineTo(8,-8),e.lineTo(0,-4),e.lineTo(-8,-8),e.closePath(),e.fillStyle="#fde047",e.fill(),e.strokeStyle="#0f172a",e.lineWidth=2,e.stroke(),e.restore(),e.fillStyle="rgba(226, 232, 240, 0.7)",e.font="bold 11px sans-serif",e.textAlign="center",e.fillText("北 · 樱花灯笼巷",n/2,13),e.fillText("南 · 面馆街 / 旧港湾",n/2,i-5)}renderLegend(t){const e=t.boss?`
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
            03:00 ${Ke.boss_samukai.name}<br/>
            06:00 ${Ke.boss_pythor.name}<br/>
            10:00 ${Ke.boss_garmadon.name}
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
          ${t.facilities.map(n=>{const i=xi.find(r=>r.id===n.id),s=n.state==="completed"?'<span style="color:#34d399;font-weight:800;">已完成</span>':n.state==="active"?`<span style="color:#fde047;font-weight:800;">进行中 ${Math.round(n.progress/Math.max(1,n.target)*100)}%</span>`:'<span style="color:#cbd5e1;">待探索 (按 E)</span>';return`
                <div style="padding:6px 8px;border-radius:8px;background:rgba(30,41,59,0.65);border-left:3px solid ${i?.color??"#fbbf24"};">
                  <div style="display:flex;justify-content:space-between;font-weight:800;">
                    <span>${n.name}</span>
                    ${s}
                  </div>
                  <div style="font-size:10px;color:var(--text-dim);margin-top:2px;">${n.zoneName} · ${i?.rewardDesc??""}</div>
                </div>
              `}).join("")}
        </div>
      </div>
    `}}class Om{constructor(t,e,n){w(this,"root");w(this,"callbacks");w(this,"mainMenu");w(this,"hud");w(this,"modals");w(this,"tacticalMap");w(this,"manual");w(this,"showDamageNumbers",!0);this.callbacks=n,this.showDamageNumbers=e.settings.showDamageNumbers,this.root=document.createElement("div"),this.root.className="ui-root",t.appendChild(this.root);const i=()=>{this.callbacks.onPlayUiSfx?.()};this.mainMenu=new km(this.root,e,{onStartRun:(s,r,o)=>this.callbacks.onStartRun(s,r,o),onUpdateCustomDifficulty:s=>this.callbacks.onUpdateCustomDifficulty(s),onResetCustomDifficulty:()=>this.callbacks.onResetCustomDifficulty(),onUpgradeTalent:s=>this.callbacks.onUpgradeTalent(s),onRefundTalents:()=>this.callbacks.onRefundTalents(),onOpenManual:()=>this.openManual(0),onOpenSettings:()=>this.openSettings(),onUiClick:i}),this.hud=new Um(this.root,{onToggleMap:()=>this.callbacks.onToggleMap(),onTogglePause:()=>this.callbacks.onTogglePause(),onZoomStep:s=>this.callbacks.onZoomStep(s),onZoomReset:()=>this.callbacks.onZoomReset(),onUiClick:i}),this.modals=new Fm(this.root,e.settings,{onResume:()=>this.callbacks.onResume(),onRestart:()=>this.callbacks.onRestart(),onReturnToMenu:()=>this.callbacks.onReturnToMenu(),onPickUpgrade:s=>this.callbacks.onPickUpgrade(s),onRerollUpgrades:()=>this.callbacks.onRerollUpgrades(),onPickSupport:s=>this.callbacks.onPickSupport(s),onOpenMap:()=>this.callbacks.onToggleMap(),onOpenManual:()=>this.openManual(0),onUpdateSettings:s=>{this.showDamageNumbers=s.showDamageNumbers,this.callbacks.onUpdateSettings(s)},onUiClick:i}),this.tacticalMap=new zm(this.root,{onClose:()=>this.callbacks.onToggleMap(),onUiClick:i}),this.manual=new Nm(this.root,{onUiClick:i}),this.showScreen("menu")}showScreen(t){const e=t==="menu";this.mainMenu.setVisible(e),this.hud.setVisible(!e),this.tacticalMap.setVisible(t==="map"),(e||t==="playing"||t==="map")&&this.modals.hidePhaseModal(),e&&this.hud.clearDamageNumbers()}setSaveData(t){this.showDamageNumbers=t.settings.showDamageNumbers,this.mainMenu.setSaveData(t),this.modals.setSettings(t.settings)}updateHud(t){this.showScreen(t.phase),t.phase!=="menu"&&(this.hud.update(t),this.modals.sync(t),t.phase==="map"&&this.tacticalMap.render(t))}spawnDamageNumber(t,e,n,i){this.showDamageNumbers&&this.hud.spawnDamageNumber(t,e,n,i)}triggerHitFeedback(t){this.hud.triggerHitFeedback(t)}updateWorldPlayerHp(t,e,n,i){this.hud.updateWorldPlayerHp(t,e,n,i)}renderDamageNumbers(t,e,n,i){if(!this.showDamageNumbers){this.hud.clearDamageNumbers();return}this.hud.updateDamageNumbers(t,e,n,i)}clearDamageNumbers(){this.hud.clearDamageNumbers()}openManual(t=0){this.manual.open(t)}openSettings(){this.modals.openSettings()}hasOverlayOpen(){return this.manual.isOpen()||this.modals.isSettingsOpen()}closeTopOverlay(){return this.manual.isOpen()?(this.manual.close(),!0):this.modals.isSettingsOpen()?(this.modals.closeSettings(),!0):!1}dispose(){this.mainMenu.dispose(),this.hud.dispose(),this.modals.dispose(),this.tacticalMap.dispose(),this.manual.dispose(),this.root.remove()}}const Bm=27,Gm=220,Hm={skeleton:"#e2e8f0",serpentine:"#38bdf8",stone_charger:"#dc2626",bone_archer:"#cbd5e1",shadow_elite:"#7c3aed",boss_samukai:"#f87171",boss_pythor:"#a855f7",boss_garmadon:"#3f3f46"};class Vm{constructor(t){w(this,"container");w(this,"renderer");w(this,"scene");w(this,"camera");w(this,"world");w(this,"facilityManager");w(this,"fxSystem");w(this,"combatSystem",new um);w(this,"supportSystem",new fm);w(this,"enemyManager",new gm);w(this,"waveSpawner",new vm);w(this,"soundEngine",new rm);w(this,"inputManager");w(this,"storageManager",new Pm);w(this,"uiManager");w(this,"saveData");w(this,"phase","menu");w(this,"mode","boss_10m");w(this,"difficulty","standard");w(this,"ninjaId","kai");w(this,"player");w(this,"playerRig",null);w(this,"enemyRigs",new Map);w(this,"supportMesh",null);w(this,"supportMeshId",null);w(this,"projRoot",new Pt);w(this,"projGeoStar",new Qn(.28,0));w(this,"projGeoOrb",new Do(.22,8,8));w(this,"projMatCache",new Map);w(this,"activeProjMeshes",new Map);w(this,"freeProjStarPool",[]);w(this,"freeProjOrbPool",[]);w(this,"pickups",[]);w(this,"nextPickupId",1);w(this,"elapsedSec",0);w(this,"kills",0);w(this,"combo",0);w(this,"comboTimer",0);w(this,"maxCombo",0);w(this,"studsThisRun",0);w(this,"recentKillsInZone",0);w(this,"recentKillsDecayTimer",0);w(this,"forgeGuardIds",new Set);w(this,"bannerText","");w(this,"bannerColor","#facc15");w(this,"bannerTimer",0);w(this,"currentUpgradeCards",[]);w(this,"currentSupportCards",[]);w(this,"currentSummary");w(this,"pendingLevelUps",0);w(this,"shakeTimer",0);w(this,"shakeIntensity",0);w(this,"menuOrbitAngle",0);w(this,"camTargetX",0);w(this,"camTargetZ",0);w(this,"currentCamZoom",Ra);w(this,"playerHitFlashTimer",0);w(this,"nextDamageFloatId",9e5);w(this,"rafId",null);w(this,"lastTimeMs",0);w(this,"disposed",!1);w(this,"combatCallbacks");w(this,"loop",t=>{if(this.disposed)return;const e=(t-this.lastTimeMs)/1e3;this.lastTimeMs=t;const n=Math.min(Math.max(e,0),.05);this.tick(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)});w(this,"handleResize",()=>{const t=Math.max(1,this.container.clientWidth),e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e)});this.container=t,this.saveData=this.storageManager.load(),this.renderer=new qp({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(Math.max(1,t.clientWidth),Math.max(1,t.clientHeight)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=il,this.renderer.toneMapping=al,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",t.appendChild(this.renderer.domElement),this.scene=new Yp;const e=Math.max(1,t.clientWidth)/Math.max(1,t.clientHeight);this.camera=new Be(44,e,.5,280),this.projRoot.name="ProjectilePoolRoot",this.scene.add(this.projRoot),this.world=new Lm(this.scene),this.facilityManager=new Dm(this.scene),this.fxSystem=new Cm(this.scene),this.player=this.combatSystem.reset("kai",1,0,0,1,0),this.inputManager=new _m(t),this.currentCamZoom=this.saveData.settings.cameraDistance,this.applySettings(this.saveData.settings),this.uiManager=new Om(t,this.saveData,{onStartRun:(n,i,s)=>this.startRun(n,i,s),onResume:()=>this.resumeGame(),onRestart:()=>this.startRun(this.mode,this.difficulty,this.ninjaId),onReturnToMenu:()=>this.returnToMenu(),onPickUpgrade:n=>this.pickUpgradeCard(n),onRerollUpgrades:()=>this.rerollUpgradeCards(),onPickSupport:n=>this.pickSupportCard(n),onToggleMap:()=>this.toggleMap(),onTogglePause:()=>this.togglePause(),onUpdateSettings:n=>this.updateAndSaveSettings(n),onUpdateCustomDifficulty:n=>this.handleUpdateCustomDifficulty(n),onResetCustomDifficulty:()=>this.handleResetCustomDifficulty(),onZoomStep:n=>this.adjustCameraZoom(n),onZoomReset:()=>this.resetCameraZoom(),onUpgradeTalent:n=>this.handleUpgradeTalent(n),onRefundTalents:()=>this.handleRefundTalents(),onPlayUiSfx:()=>this.soundEngine.playSfx("ui_click")}),this.combatCallbacks={onDamageNumber:n=>this.handleDamageNumber(n),onHitEnemy:()=>{},onKillEnemy:n=>this.handleKillEnemy(n),onSynergyTriggered:(n,i,s,r)=>this.handleSynergyTriggered(n),onSpawnFx:(n,i)=>this.dispatchSpawnFx(n,i),onScreenShake:n=>this.triggerScreenShake(n),onPlaySfx:n=>this.soundEngine.playSfx(n),onBanner:(n,i)=>this.showBanner(n,i??"#facc15")},window.addEventListener("resize",this.handleResize),this.handleResize(),this.uiManager.showScreen("menu"),this.lastTimeMs=performance.now(),this.loop(this.lastTimeMs)}startRun(t,e,n){this.clearRunEntities(),this.mode=t,this.difficulty=e,this.ninjaId=n;const i=this.saveData.talents,s=(i.hp??0)*tn.hp.bonusPerLevel,r=1+(i.attack??0)*tn.attack.bonusPerLevel/100,o=(i.magnet??0)*tn.magnet.bonusPerLevel,l=1+(i.speed??0)*tn.speed.bonusPerLevel/100,c=i.revive??0;this.player=this.combatSystem.reset(n,r,s,o,l,c),this.supportSystem.reset(),this.enemyManager.reset(n),this.waveSpawner.reset(t,e,this.saveData.customDifficulty),this.facilityManager.reset(),this.playerRig=wm(n),this.playerRig.group.position.set(this.player.x,0,this.player.z),this.scene.add(this.playerRig.group),this.camTargetX=this.player.x,this.camTargetZ=this.player.z,this.elapsedSec=0,this.kills=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.studsThisRun=0,this.recentKillsInZone=0,this.recentKillsDecayTimer=0,this.pendingLevelUps=0,this.currentUpgradeCards=[],this.currentSupportCards=[],this.currentSummary=void 0,this.shakeTimer=0,this.shakeIntensity=0,this.playerHitFlashTimer=0,this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!1),this.soundEngine.startBgm();const h=t==="boss_10m"?"10分钟 Boss 决战":"无尽波次挑战",d=me[n];this.showBanner(`${d.name} 出击！目标：${h}`,d.accentColor),this.syncHudSnapshot()}returnToMenu(){this.clearRunEntities(),this.phase="menu",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.uiManager.setSaveData(this.saveData),this.uiManager.showScreen("menu")}resumeGame(){(this.phase==="paused"||this.phase==="map")&&(this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}togglePause(){if(!this.uiManager.closeTopOverlay()&&!(this.phase==="menu"||this.phase==="victory"||this.phase==="gameover")){if(this.phase==="map"){this.resumeGame();return}this.phase==="playing"?(this.phase="paused",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="paused"&&this.resumeGame()}}toggleMap(){this.phase==="playing"?(this.phase="map",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()):this.phase==="map"&&this.resumeGame()}finishRun(t){if(this.phase==="victory"||this.phase==="gameover")return;const e=Zn(this.difficulty,this.saveData.customDifficulty).studsMult,n=t?Math.round(150*e):0,i=this.studsThisRun+n;this.studsThisRun=i;const s={mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,victory:t,elapsedSec:this.elapsedSec,level:this.player.level,kills:this.kills,maxCombo:this.maxCombo,studsEarned:i,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState()?.id??null,mods:{...this.player.mods}};this.currentSummary=s,this.saveData=this.storageManager.recordRun(this.saveData,s),this.uiManager.setSaveData(this.saveData),this.phase=t?"victory":"gameover",this.inputManager.setInGame(!1),this.soundEngine.setLowHpWarning(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx(t?"victory":"gameover"),this.syncHudSnapshot()}openLevelUpModal(){this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.phase="levelup",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.soundEngine.playSfx("levelup"),this.syncHudSnapshot()}pickUpgradeCard(t){if(this.phase!=="levelup")return;const e=this.currentUpgradeCards[t];if(e){if(this.combatSystem.applyUpgradeCard(this.player,e,this.combatCallbacks),this.soundEngine.playSfx("upgrade_pick"),this.currentUpgradeCards=[],this.pendingLevelUps>0){this.pendingLevelUps-=1,this.openLevelUpModal();return}this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot()}}rerollUpgradeCards(){this.phase!=="levelup"||this.player.rerollsLeft<=0||(this.player.rerollsLeft-=1,this.currentUpgradeCards=this.combatSystem.rollUpgradeCards(this.player),this.soundEngine.playSfx("ui_click"),this.syncHudSnapshot())}openSupportPickModal(){this.currentSupportCards=this.supportSystem.rollSupportCards(),this.phase="support_pick",this.inputManager.setInGame(!1),this.soundEngine.setPaused(!0),this.syncHudSnapshot()}pickSupportCard(t){if(this.phase!=="support_pick")return;const e=this.currentSupportCards[t];e&&(this.supportSystem.applySupportCard(e,this.player,this.combatCallbacks),this.currentSupportCards=[],this.phase="playing",this.inputManager.setInGame(!0),this.soundEngine.setPaused(!1),this.syncHudSnapshot())}applySettings(t){this.soundEngine.applySettings(t),this.world.setQuality(t.quality),this.inputManager.setTouchMode(t.showTouchControls)}updateAndSaveSettings(t){this.saveData=this.storageManager.updateSettings(this.saveData,t),this.applySettings(this.saveData.settings),this.uiManager.setSaveData(this.saveData),this.phase!=="menu"&&this.syncHudSnapshot()}handleUpdateCustomDifficulty(t){this.saveData=this.storageManager.updateCustomDifficulty(this.saveData,t),this.uiManager.setSaveData(this.saveData)}handleResetCustomDifficulty(){this.saveData=this.storageManager.resetCustomDifficulty(this.saveData),this.uiManager.setSaveData(this.saveData)}adjustCameraZoom(t){const e=Math.max(_o,Math.min(xo,this.saveData.settings.cameraDistance+t));Math.abs(e-this.saveData.settings.cameraDistance)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Number(e.toFixed(2))})}resetCameraZoom(){Math.abs(this.saveData.settings.cameraDistance-Ra)>.001&&this.updateAndSaveSettings({...this.saveData.settings,cameraDistance:Ra})}handleUpgradeTalent(t){this.saveData=this.storageManager.upgradeTalent(this.saveData,t),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("upgrade_pick")}handleRefundTalents(){this.saveData=this.storageManager.refundAllTalents(this.saveData),this.uiManager.setSaveData(this.saveData),this.soundEngine.playSfx("ui_click")}tick(t){const e=this.inputManager.consumeInput();if(e.resetZoomPressed?this.resetCameraZoom():Math.abs(e.zoomDelta)>.001&&this.adjustCameraZoom(e.zoomDelta),this.phase==="menu"){this.menuOrbitAngle+=t*.14;const c=34;this.camera.position.set(Math.sin(this.menuOrbitAngle)*c,24,Math.cos(this.menuOrbitAngle)*c),this.camera.lookAt(0,1.5,0),this.world.update(t,0,0);return}if(e.togglePausePressed){this.togglePause();return}if(e.toggleMapPressed&&(this.phase==="playing"||this.phase==="map")){this.toggleMap();return}if(this.phase==="levelup"){e.rerollPressed?this.rerollUpgradeCards():e.pickCardIndex!==null&&this.pickUpgradeCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase==="support_pick"){e.pickCardIndex!==null&&this.pickSupportCard(e.pickCardIndex),this.updateCamera(t);return}if(this.phase!=="playing"){this.updateCamera(t);return}if(this.elapsedSec+=t,e.dashPressed&&this.combatSystem.triggerDash(this.player,e.moveX,e.moveZ,this.ninjaId,this.combatCallbacks),e.spinjitzuPressed&&this.combatSystem.triggerSpinjitzu(this.player,this.ninjaId,this.combatCallbacks),e.interactPressed){const c=this.facilityManager.tryInteract(this.player.x,this.player.z);c&&(this.soundEngine.playSfx("facility_start"),this.showBanner(`启动设施事件：${c.name}`,"#38bdf8"))}this.updatePlayerMovement(t,e.moveX,e.moveZ);const n=(c,h,d,u,f)=>{this.enemyManager.damageEnemy(c,h,d,this.player,this.combatCallbacks,u,f)};this.combatSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,n),this.supportSystem.update(t,this.player,this.enemyManager.enemies,this.combatCallbacks,(c,h,d)=>n(c,h,d,!1,!1));const i=this.waveSpawner.update(t,this.elapsedSec,this.player.x,this.player.z,this.world,this.enemyManager,this.combatCallbacks);if(this.enemyManager.update(t,this.player,this.world,this.combatCallbacks,c=>this.handlePlayerDamaged(c),()=>{}),this.player.hp<=0&&this.player.revivesLeft<=0){this.finishRun(!1);return}if(i.victoryTriggered){this.finishRun(!0);return}this.recentKillsDecayTimer>0&&(this.recentKillsDecayTimer-=t,this.recentKillsDecayTimer<=0&&(this.recentKillsInZone=0)),this.facilityManager.update(t,this.player.x,this.player.z,this.recentKillsInZone,c=>this.handleFacilitySpawnGuard(c),c=>this.handleFacilityCompleted(c)),this.updatePickups(t),this.syncPlayerRig(t),this.syncEnemyRigs(t),this.syncSupportMesh(t),this.syncProjectiles(t),this.world.update(t,this.player.x,this.player.z),this.fxSystem.update(t),this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-t),this.comboTimer<=0&&(this.combo=0)),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-t),this.bannerTimer<=0&&(this.bannerText="")),this.updateCamera(t);const s=Math.max(1,this.container.clientWidth),r=Math.max(1,this.container.clientHeight);this.uiManager.renderDamageNumbers(t,this.camera,s,r),this.uiManager.updateWorldPlayerHp(this.player,this.camera,s,r);const o=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3;if(this.soundEngine.setLowHpWarning(o&&this.phase==="playing"),this.pendingLevelUps>0&&this.phase==="playing"){this.pendingLevelUps-=1,this.openLevelUpModal();return}const l=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z);this.inputManager.setTouchButtonHints(this.player.spinjitzuCharge>=100&&this.player.spinjitzuActiveTimer<=0,l!==null),this.syncHudSnapshot()}updatePlayerMovement(t,e,n){if(!this.player.isDashing){const o=Math.hypot(e,n),l=me[this.ninjaId].baseSpeed*this.player.speedMultiplier;if(o>.01){const c=e/Math.max(1,o),h=n/Math.max(1,o);this.player.vx=c*l,this.player.vz=h*l,this.player.facing=Math.atan2(c,h)}else this.player.vx=0,this.player.vz=0}const i=this.player.x+this.player.vx*t,s=this.player.z+this.player.vz*t,r=this.world.resolveMovement(i,s,.55);this.player.x=r.x,this.player.z=r.z}updateCamera(t){const e=Math.min(1,t*8.5);this.camTargetX+=(this.player.x-this.camTargetX)*e,this.camTargetZ+=(this.player.z-this.camTargetZ)*e;const n=Math.min(1,t*10);this.currentCamZoom+=(this.saveData.settings.cameraDistance-this.currentCamZoom)*n;const i=Bm*this.currentCamZoom;let s=0,r=0,o=0;if(this.shakeTimer>0&&this.saveData.settings.screenShake){this.shakeTimer=Math.max(0,this.shakeTimer-t);const l=this.shakeIntensity*(this.shakeTimer/.28);s=(Math.random()-.5)*l,r=(Math.random()-.5)*l*.5,o=(Math.random()-.5)*l}this.camera.position.set(this.camTargetX+s,i*.84+r,this.camTargetZ+i*.58+o),this.camera.lookAt(this.camTargetX,.65,this.camTargetZ)}syncPlayerRig(t){if(!this.playerRig)return;this.playerHitFlashTimer>0&&(this.playerHitFlashTimer=Math.max(0,this.playerHitFlashTimer-t));const e=me[this.ninjaId],n=Math.hypot(this.player.vx,this.player.vz);this.playerRig.group.position.set(this.player.x,0,this.player.z),this.playerRig.setFlash(this.playerHitFlashTimer>0||this.player.invulnTimer>0&&Math.floor(this.player.invulnTimer*18)%2===0),this.playerRig.update(t,n,this.player.facing,this.player.isDashing,this.player.spinjitzuActiveTimer>0,e.accentColor)}syncEnemyRigs(t){const e=new Set;for(const n of this.enemyManager.enemies){if(n.hp<=0)continue;e.add(n.id);let i=this.enemyRigs.get(n.id);i||(i=Tm(n.kind),n.isElite&&!n.isBoss&&i.group.scale.setScalar(1.24),this.scene.add(i.group),this.enemyRigs.set(n.id,i)),i.group.position.set(n.x,0,n.z);const s=Math.hypot(n.vx,n.vz),r=s>.15?Math.atan2(n.vx,n.vz):Math.atan2(this.player.x-n.x,this.player.z-n.z);i.update(t,s,r,n.flashTimer,n.chillTimer,n.burnTimer)}for(const[n,i]of this.enemyRigs.entries())e.has(n)||(this.scene.remove(i.group),this.enemyRigs.delete(n))}syncSupportMesh(t){const e=this.supportSystem.getState();if(!e){this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);return}(!this.supportMesh||this.supportMeshId!==e.id)&&(this.supportMesh&&this.scene.remove(this.supportMesh),this.supportMesh=Am(e.id),this.supportMeshId=e.id,this.scene.add(this.supportMesh)),this.supportMesh.visible=e.activeTimer>0,this.supportMesh.visible&&(this.supportMesh.position.set(e.x,Math.sin(this.elapsedSec*4)*.14,e.z),e.id==="spinjitzu_turret"||e.id==="wu_lantern"?this.supportMesh.rotation.y+=t*3.2:this.supportMesh.rotation.y=Math.atan2(this.player.x-e.x,this.player.z-e.z))}syncProjectiles(t){const e=new Set,n=(s,r,o,l,c,h,d)=>{e.add(s);let u=this.activeProjMeshes.get(s);u||(u=(r?this.freeProjOrbPool:this.freeProjStarPool).pop()??new z(r?this.projGeoOrb:this.projGeoStar,this.getProjMat(h)),u.material=this.getProjMat(h),u.visible=!0,this.projRoot.add(u),this.activeProjMeshes.set(s,u)),u.position.set(o,l,c),u.scale.setScalar(d),u.rotation.y+=t*14,u.rotation.x+=t*8};for(const s of this.combatSystem.getProjectiles())n(`p:${s.id}`,s.kind==="energy_bolt",s.x,.95,s.z,s.color,s.isGolden?1.35:1);const i=this.enemyManager.getProjectiles();for(let s=0;s<i.length;s++){const r=i[s];n(`e:${s}`,!0,r.x,.95,r.z,r.color,1.15)}for(const[s,r]of this.activeProjMeshes.entries())e.has(s)||(r.visible=!1,r.geometry===this.projGeoOrb?this.freeProjOrbPool.push(r):this.freeProjStarPool.push(r),this.activeProjMeshes.delete(s))}getProjMat(t){let e=this.projMatCache.get(t);return e||(e=new de({color:t}),this.projMatCache.set(t,e)),e}handlePlayerDamaged(t){this.uiManager.triggerHitFeedback(t),t.hpLost>0?(this.playerHitFlashTimer=.24,this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.hpLost,color:"#ef4444",isCrit:!0,label:"-"})):t.shieldLost>0&&this.handleDamageNumber({id:this.nextDamageFloatId++,worldX:this.player.x,worldY:2.35,worldZ:this.player.z,amount:t.shieldLost,color:"#38bdf8",label:"盾 -"})}handleDamageNumber(t){const e=Math.max(1,this.container.clientWidth),n=Math.max(1,this.container.clientHeight);this.uiManager.spawnDamageNumber(t,this.camera,e,n)}handleSynergyTriggered(t){this.soundEngine.playSfx("synergy"),this.triggerScreenShake(t==="quake_pull"?.25:.16)}handleKillEnemy(t){this.kills+=1,this.combo+=1,this.comboTimer=Ol,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.recentKillsInZone+=1,this.recentKillsDecayTimer=2.5;const e=t.isBoss?36:t.isElite?12:4;this.combatSystem.addCharge(this.player,e),this.fxSystem.spawnBrickBurst(t.x,t.z,Hm[t.kind]??"#e2e8f0",t.isBoss?26:t.isElite?15:8);const n=t.isBoss?75:t.isElite?22:7;this.spawnPickup("xp",n,t.x,t.z);const i=t.isBoss?1:t.isElite?.95:.34;if(Math.random()<i){const s=Zn(this.difficulty,this.saveData.customDifficulty).studsMult,r=t.isBoss?"purple":t.isElite?"blue":Math.random()<.35?"gold":"silver",o=r==="purple"?80:r==="blue"?25:r==="gold"?10:4;this.spawnPickup("stud",Math.round(o*s),t.x+(Math.random()-.5)*.7,t.z+(Math.random()-.5)*.7,r)}if(this.forgeGuardIds.has(t.id)&&(this.forgeGuardIds.delete(t.id),this.facilityManager.onGuardKilled("fac_forge")),t.isBoss&&t.kind!=="boss_garmadon"){const s=Ke[t.kind];this.showBanner(`✔ 已击败 ${s.name}！爆出大量 Studs！`,"#facc15")}}spawnPickup(t,e,n,i,s){if(this.pickups.length>=Gm){const r=this.pickups.findIndex(o=>o.kind===t&&!o.magnetized);if(r>=0){this.pickups[r].value+=e;return}this.pickups.shift()}this.pickups.push({id:this.nextPickupId++,kind:t,value:e,x:n,z:i,tier:s,magnetized:!1})}updatePickups(t){const e=this.player.magnetRadius*this.player.magnetRadius,n=this.ninjaId==="lloyd"?1.15:1;for(let i=this.pickups.length-1;i>=0;i--){const s=this.pickups[i],r=this.player.x-s.x,o=this.player.z-s.z,l=r*r+o*o;if(l<=e&&(s.magnetized=!0),s.magnetized){const c=Math.sqrt(l)||.001,h=16.5;s.x+=r/c*h*t,s.z+=o/c*h*t}if(l<=.95*.95)if(this.pickups.splice(i,1),s.kind==="xp")for(this.player.xp+=Math.max(1,Math.round(s.value*n)),this.soundEngine.playSfx("xp_pickup");this.player.xp>=this.player.xpToNext;)this.player.xp-=this.player.xpToNext,this.player.level+=1,this.player.xpToNext=Math.round(this.player.xpToNext*1.24+10),this.pendingLevelUps+=1;else this.studsThisRun+=s.value,this.soundEngine.playSfx("stud_pickup")}this.fxSystem.syncPickups(this.pickups)}handleFacilitySpawnGuard(t){const e=Zn(this.difficulty,this.saveData.customDifficulty),n=1+this.elapsedSec/360,i=e.enemyHpMult*n,s=e.enemyDamageMult;if(t.type==="forge_purge"){const o=this.enemyManager.spawnEnemy("shadow_elite",t.x+3.5,t.z+2.5,i*1.35,s,!0);o.speed*=e.enemySpeedMult,this.forgeGuardIds.add(o.id),this.showBanner("熔炉暗影守卫现身！击败它以净化熔炉！","#ef4444");for(let l=0;l<4;l++){const c=l/4*Math.PI*2,h=this.enemyManager.spawnEnemy("skeleton",t.x+Math.cos(c)*5,t.z+Math.sin(c)*5,i,s);h.speed*=e.enemySpeedMult}return}const r=t.type==="escort_cart"?["serpentine","serpentine","bone_archer","skeleton","serpentine"]:["skeleton","skeleton","stone_charger","bone_archer","serpentine"];for(let o=0;o<r.length;o++){const l=o/r.length*Math.PI*2,c=this.enemyManager.spawnEnemy(r[o],t.x+Math.cos(l)*(t.radius+1.5),t.z+Math.sin(l)*(t.radius+1.5),i,s);c.speed*=e.enemySpeedMult}}handleFacilityCompleted(t){if(this.soundEngine.playSfx("facility_done"),this.triggerScreenShake(.28),this.fxSystem.spawnSkillFx("facility_complete",{x:t.cartX??t.x,z:t.cartZ??t.z,radius:7,color:"#facc15"}),t.type==="altar_hold"){this.player.hp=Math.min(this.player.maxHp,this.player.hp+Math.round(this.player.maxHp*.55)),this.player.maxShield=Math.max(this.player.maxShield,40),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.showBanner("元素神坛净化成功！全员恢复 + 援护增援！","#f472b6"),this.openSupportPickModal();return}if(t.type==="escort_cart"){const n=t.cartX??0,i=t.cartZ??22;for(let s=0;s<10;s++){const r=s/10*Math.PI*2;this.spawnPickup("stud",20,n+Math.cos(r)*2.2,i+Math.sin(r)*2.2,s%3===0?"blue":"gold"),this.spawnPickup("xp",15,n+Math.cos(r+.3)*1.6,i+Math.sin(r+.3)*1.6)}this.showBanner("面条补给车安全抵达！爆出海量 Studs 与经验！","#fb923c");return}if(t.type==="forge_purge"){this.player.damageMultiplier*=1.15;for(let n=0;n<8;n++){const i=n/8*Math.PI*2;this.spawnPickup("stud",25,t.x+Math.cos(i)*2.5,t.z+Math.sin(i)*2.5,"blue")}this.showBanner("凯氏熔炉净化完成！全武器伤害永久 +15%！","#ef4444");return}if(t.type==="bell_guardian"){this.enemyManager.stunAllEnemies(4.5),this.combatSystem.addCharge(this.player,60),this.showBanner("翡翠古钟鸣响！全场敌军震晕 + 第5格援护唤醒！","#10b981"),this.openSupportPickModal();return}const e=784;for(const n of this.enemyManager.enemies){if(n.hp<=0)continue;const i=n.x-t.x,s=n.z-t.z;if(i*i+s*s<=e){const r=n.isBoss?480:9999;this.enemyManager.damageEnemy(n,r,"fire",this.player,this.combatCallbacks,!0,!0)}}for(let n=0;n<10;n++){const i=n/10*Math.PI*2;this.spawnPickup("stud",22,t.x+Math.cos(i)*2.5,t.z+Math.sin(i)*2.5,"gold")}this.showBanner("旧港灯塔已点亮！命运赏金号完成火力洗地清场！","#38bdf8")}dispatchSpawnFx(t,e){const n={...e};let i=t;if(n.targetX!==void 0&&n.tx===void 0&&(n.tx=n.targetX),n.targetZ!==void 0&&n.tz===void 0&&(n.tz=n.targetZ),n.dirX!==void 0&&n.dirZ!==void 0&&n.angle===void 0&&(n.angle=Math.atan2(Number(n.dirX),Number(n.dirZ))),t==="thunder_bolt")i="lightning";else if(t==="earth_quake")i="quake";else if(t==="revive_wave")i="shockwave";else if(t==="enemy_projectile")return;this.fxSystem.spawnSkillFx(i,n)}triggerScreenShake(t){this.saveData.settings.screenShake&&(this.shakeIntensity=Math.max(this.shakeIntensity,t*1.8),this.shakeTimer=Math.max(this.shakeTimer,.28))}showBanner(t,e="#facc15"){this.bannerText=t,this.bannerColor=e,this.bannerTimer=3.6}syncHudSnapshot(){const t=this.world.getZoneAt(this.player.x,this.player.z)??Yn[0],e=this.facilityManager.getNearbyInteractable(this.player.x,this.player.z),n=[];for(let r=0;r<this.enemyManager.enemies.length;r++){const o=this.enemyManager.enemies[r];o.hp<=0||n.push({x:o.x,z:o.z,isElite:o.isElite,isBoss:o.isBoss})}const i=this.player.hp>0&&this.player.hp/Math.max(1,this.player.maxHp)<=.3,s={phase:this.phase,mode:this.mode,difficulty:this.difficulty,ninjaId:this.ninjaId,player:{...this.player,mods:{...this.player.mods}},zone:t,elapsedSec:this.elapsedSec,kills:this.kills,combo:this.combo,comboTimer:this.comboTimer,studsThisRun:this.studsThisRun,skills:this.combatSystem.getSkills(),synergies:this.combatSystem.getSynergies(),support:this.supportSystem.getState(),boss:this.enemyManager.getActiveBossHud(),nearbyFacility:e,facilities:this.facilityManager.getStates(),minimapEnemies:n,cameraZoom:this.saveData.settings.cameraDistance,isLowHp:i,bannerText:this.bannerTimer>0?this.bannerText:void 0,bannerColor:this.bannerTimer>0?this.bannerColor:void 0,upgradeCards:this.phase==="levelup"?this.currentUpgradeCards:void 0,supportCards:this.phase==="support_pick"?this.currentSupportCards:void 0,summary:this.phase==="victory"||this.phase==="gameover"?this.currentSummary:void 0};this.uiManager.updateHud(s)}clearRunEntities(){this.playerRig&&(this.scene.remove(this.playerRig.group),this.playerRig=null);for(const t of this.enemyRigs.values())this.scene.remove(t.group);this.enemyRigs.clear(),this.supportMesh&&(this.scene.remove(this.supportMesh),this.supportMesh=null,this.supportMeshId=null);for(const t of this.activeProjMeshes.values())t.visible=!1,t.geometry===this.projGeoOrb?this.freeProjOrbPool.push(t):this.freeProjStarPool.push(t);this.activeProjMeshes.clear(),this.pickups=[],this.forgeGuardIds.clear(),this.fxSystem.syncPickups([]),this.uiManager.clearDamageNumbers()}dispose(){if(!this.disposed){this.disposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.handleResize),this.clearRunEntities(),this.projGeoStar.dispose(),this.projGeoOrb.dispose();for(const t of this.projMatCache.values())t.dispose();this.projMatCache.clear(),this.scene.remove(this.projRoot),this.fxSystem.dispose(),this.facilityManager.dispose(),this.world.dispose(),this.soundEngine.dispose(),this.inputManager.dispose(),this.uiManager.dispose(),Em(),xm(),this.renderer.dispose(),this.renderer.domElement.remove()}}}const Vl=document.getElementById("app");if(!Vl)throw new Error("未找到 #app 挂载容器");const Wm=new Vm(Vl);window.addEventListener("beforeunload",()=>{Wm.dispose()});
