(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Kd={exports:{}},il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function rM(){if(z_)return il;z_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return il.Fragment=n,il.jsx=a,il.jsxs=a,il}var P_;function sM(){return P_||(P_=1,Kd.exports=rM()),Kd.exports}var ce=sM(),Jd={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function oM(){if(I_)return ue;I_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,v={};function L(w,W,gt){this.props=w,this.context=W,this.refs=v,this.updater=gt||b}L.prototype.isReactComponent={},L.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},L.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function U(){}U.prototype=L.prototype;function D(w,W,gt){this.props=w,this.context=W,this.refs=v,this.updater=gt||b}var V=D.prototype=new U;V.constructor=D,y(V,L.prototype),V.isPureReactComponent=!0;var B=Array.isArray;function z(){}var F={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function C(w,W,gt){var ft=gt.ref;return{$$typeof:o,type:w,key:W,ref:ft!==void 0?ft:null,props:gt}}function P(w,W){return C(w.type,W,w.props)}function st(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function nt(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(gt){return W[gt]})}var tt=/\/+/g;function it(w,W){return typeof w=="object"&&w!==null&&w.key!=null?nt(""+w.key):W.toString(36)}function H(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(z,z):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function J(w,W,gt,ft,Dt){var It=typeof w;(It==="undefined"||It==="boolean")&&(w=null);var Xt=!1;if(w===null)Xt=!0;else switch(It){case"bigint":case"string":case"number":Xt=!0;break;case"object":switch(w.$$typeof){case o:case n:Xt=!0;break;case x:return Xt=w._init,J(Xt(w._payload),W,gt,ft,Dt)}}if(Xt)return Dt=Dt(w),Xt=ft===""?"."+it(w,0):ft,B(Dt)?(gt="",Xt!=null&&(gt=Xt.replace(tt,"$&/")+"/"),J(Dt,W,gt,"",function(Re){return Re})):Dt!=null&&(st(Dt)&&(Dt=P(Dt,gt+(Dt.key==null||w&&w.key===Dt.key?"":(""+Dt.key).replace(tt,"$&/")+"/")+Xt)),W.push(Dt)),1;Xt=0;var Ct=ft===""?".":ft+":";if(B(w))for(var Nt=0;Nt<w.length;Nt++)ft=w[Nt],It=Ct+it(ft,Nt),Xt+=J(ft,W,gt,It,Dt);else if(Nt=T(w),typeof Nt=="function")for(w=Nt.call(w),Nt=0;!(ft=w.next()).done;)ft=ft.value,It=Ct+it(ft,Nt++),Xt+=J(ft,W,gt,It,Dt);else if(It==="object"){if(typeof w.then=="function")return J(H(w),W,gt,ft,Dt);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Xt}function q(w,W,gt){if(w==null)return w;var ft=[],Dt=0;return J(w,ft,"","",function(It){return W.call(gt,It,Dt++)}),ft}function St(w){if(w._status===-1){var W=w._result,gt=W();gt.then(function(ft){(w._status===0||w._status===-1)&&(w._status=1,w._result=ft,gt.status===void 0&&(gt.status="fulfilled",gt.value=ft))},function(ft){(w._status===0||w._status===-1)&&(w._status=2,w._result=ft,gt.status===void 0&&(gt.status="rejected",gt.reason=ft))}),w._status===-1&&(w._status=0,w._result=gt)}if(w._status===1)return w._result.default;throw w._result}var xt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function kt(w){var W=F.T,gt={};gt.types=W!==null?W.types:null,F.T=gt;try{var ft=w(),Dt=F.S;Dt!==null&&Dt(gt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(z,xt)}catch(It){xt(It)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),F.T=W}}function ne(w){var W=F.T;if(W!==null){var gt=W.types;gt===null?W.types=[w]:gt.indexOf(w)===-1&&gt.push(w)}else kt(ne.bind(null,w))}var fe={map:q,forEach:function(w,W,gt){q(w,function(){W.apply(this,arguments)},gt)},count:function(w){var W=0;return q(w,function(){W++}),W},toArray:function(w){return q(w,function(W){return W})||[]},only:function(w){if(!st(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ue.Activity=p,ue.Children=fe,ue.Component=L,ue.Fragment=a,ue.Profiler=u,ue.PureComponent=D,ue.StrictMode=s,ue.Suspense=m,ue.ViewTransition=S,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ue.__COMPILER_RUNTIME={__proto__:null,c:function(w){return F.H.useMemoCache(w)}},ue.addTransitionType=ne,ue.cache=function(w){return function(){return w.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(w,W,gt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ft=y({},w.props),Dt=w.key;if(W!=null)for(It in W.key!==void 0&&(Dt=""+W.key),W)!N.call(W,It)||It==="key"||It==="__self"||It==="__source"||It==="ref"&&W.ref===void 0||(ft[It]=W[It]);var It=arguments.length-2;if(It===1)ft.children=gt;else if(1<It){for(var Xt=Array(It),Ct=0;Ct<It;Ct++)Xt[Ct]=arguments[Ct+2];ft.children=Xt}return C(w.type,Dt,ft)},ue.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ue.createElement=function(w,W,gt){var ft,Dt={},It=null;if(W!=null)for(ft in W.key!==void 0&&(It=""+W.key),W)N.call(W,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Dt[ft]=W[ft]);var Xt=arguments.length-2;if(Xt===1)Dt.children=gt;else if(1<Xt){for(var Ct=Array(Xt),Nt=0;Nt<Xt;Nt++)Ct[Nt]=arguments[Nt+2];Dt.children=Ct}if(w&&w.defaultProps)for(ft in Xt=w.defaultProps,Xt)Dt[ft]===void 0&&(Dt[ft]=Xt[ft]);return C(w,It,Dt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(w){return{$$typeof:d,render:w}},ue.isValidElement=st,ue.lazy=function(w){return{$$typeof:x,_payload:{_status:-1,_result:w},_init:St}},ue.memo=function(w,W){return{$$typeof:g,type:w,compare:W===void 0?null:W}},ue.startTransition=kt,ue.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ue.use=function(w){return F.H.use(w)},ue.useActionState=function(w,W,gt){return F.H.useActionState(w,W,gt)},ue.useCallback=function(w,W){return F.H.useCallback(w,W)},ue.useContext=function(w){return F.H.useContext(w)},ue.useDebugValue=function(){},ue.useDeferredValue=function(w,W){return F.H.useDeferredValue(w,W)},ue.useEffect=function(w,W){return F.H.useEffect(w,W)},ue.useEffectEvent=function(w){return F.H.useEffectEvent(w)},ue.useId=function(){return F.H.useId()},ue.useImperativeHandle=function(w,W,gt){return F.H.useImperativeHandle(w,W,gt)},ue.useInsertionEffect=function(w,W){return F.H.useInsertionEffect(w,W)},ue.useLayoutEffect=function(w,W){return F.H.useLayoutEffect(w,W)},ue.useMemo=function(w,W){return F.H.useMemo(w,W)},ue.useOptimistic=function(w,W){return F.H.useOptimistic(w,W)},ue.useReducer=function(w,W,gt){return F.H.useReducer(w,W,gt)},ue.useRef=function(w){return F.H.useRef(w)},ue.useState=function(w){return F.H.useState(w)},ue.useSyncExternalStore=function(w,W,gt){return F.H.useSyncExternalStore(w,W,gt)},ue.useTransition=function(){return F.H.useTransition()},ue.version="19.3.1",ue}var B_;function Sp(){return B_||(B_=1,Jd.exports=oM()),Jd.exports}var Mt=Sp(),$d={exports:{}},al={},th={exports:{}},eh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function lM(){return F_||(F_=1,(function(o){function n(H,J){var q=H.length;H.push(J);t:for(;0<q;){var St=q-1>>>1,xt=H[St];if(0<u(xt,J))H[St]=J,H[q]=xt,q=St;else break t}}function a(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var J=H[0],q=H.pop();if(q!==J){H[0]=q;t:for(var St=0,xt=H.length,kt=xt>>>1;St<kt;){var ne=2*(St+1)-1,fe=H[ne],w=ne+1,W=H[w];if(0>u(fe,q))w<xt&&0>u(W,fe)?(H[St]=W,H[w]=q,St=w):(H[St]=fe,H[ne]=q,St=ne);else if(w<xt&&0>u(W,q))H[St]=W,H[w]=q,St=w;else break t}}return J}function u(H,J){var q=H.sortIndex-J.sortIndex;return q!==0?q:H.id-J.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],g=[],x=1,p=null,S=3,M=!1,T=!1,b=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function D(H){for(var J=a(g);J!==null;){if(J.callback===null)s(g);else if(J.startTime<=H)s(g),J.sortIndex=J.expirationTime,n(m,J);else break;J=a(g)}}function V(H){if(b=!1,D(H),!T)if(a(m)!==null)T=!0,B||(B=!0,st());else{var J=a(g);J!==null&&it(V,J.startTime-H)}}var B=!1,z=-1,F=5,N=-1;function C(){return y?!0:!(o.unstable_now()-N<F)}function P(){if(y=!1,B){var H=o.unstable_now();N=H;var J=!0;try{t:{T=!1,b&&(b=!1,L(z),z=-1),M=!0;var q=S;try{e:{for(D(H),p=a(m);p!==null&&!(p.expirationTime>H&&C());){var St=p.callback;if(typeof St=="function"){p.callback=null,S=p.priorityLevel;var xt=St(p.expirationTime<=H);if(H=o.unstable_now(),typeof xt=="function"){p.callback=xt,D(H),J=!0;break e}p===a(m)&&s(m),D(H)}else s(m);p=a(m)}if(p!==null)J=!0;else{var kt=a(g);kt!==null&&it(V,kt.startTime-H),J=!1}}break t}finally{p=null,S=q,M=!1}J=void 0}}finally{J?st():B=!1}}}var st;if(typeof U=="function")st=function(){U(P)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,tt=nt.port2;nt.port1.onmessage=P,st=function(){tt.postMessage(null)}}else st=function(){v(P,0)};function it(H,J){z=v(function(){H(o.unstable_now())},J)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(H){H.callback=null},o.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<H?Math.floor(1e3/H):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(H){switch(S){case 1:case 2:case 3:var J=3;break;default:J=S}var q=S;S=J;try{return H()}finally{S=q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(H,J){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=S;S=H;try{return J()}finally{S=q}},o.unstable_scheduleCallback=function(H,J,q){var St=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?St+q:St):q=St,H){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=q+xt,H={id:x++,callback:J,priorityLevel:H,startTime:q,expirationTime:xt,sortIndex:-1},q>St?(H.sortIndex=q,n(g,H),a(m)===null&&H===a(g)&&(b?(L(z),z=-1):b=!0,it(V,q-St))):(H.sortIndex=xt,n(m,H),T||M||(T=!0,B||(B=!0,st()))),H},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(H){var J=S;return function(){var q=S;S=J;try{return H.apply(this,arguments)}finally{S=q}}}})(eh)),eh}var H_;function uM(){return H_||(H_=1,th.exports=lM()),th.exports}var nh={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function cM(){if(G_)return On;G_=1;var o=Sp();function n(x){var p="https://react.dev/errors/"+x;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+x+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(x,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:x,containerInfo:p,implementation:S}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(x,p){if(x==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(x){return{$$typeof:f,_reason:x}},On.createPortal=function(x,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return d(x,p,null,S)},On.flushSync=function(x){var p=m.T,S=s.p;try{if(m.T=null,s.p=2,x)return x()}finally{m.T=p,s.p=S,s.d.f()}},On.preconnect=function(x,p){typeof x=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(x,p))},On.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},On.preinit=function(x,p){if(typeof x=="string"&&p&&typeof p.as=="string"){var S=p.as,M=g(S,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?s.d.S(x,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:b}):S==="script"&&s.d.X(x,{crossOrigin:M,integrity:T,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(x,p){if(typeof x=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=g(p.as,p.crossOrigin);s.d.M(x,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(x)},On.preload=function(x,p){if(typeof x=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=g(S,p.crossOrigin);s.d.L(x,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(x,p){if(typeof x=="string")if(p){var S=g(p.as,p.crossOrigin);s.d.m(x,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(x)},On.requestFormReset=function(x){s.d.r(x)},On.unstable_batchedUpdates=function(x,p){return x(p)},On.useFormState=function(x,p,S){return m.H.useFormState(x,p,S)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var V_;function fM(){if(V_)return nh.exports;V_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),nh.exports=cM(),nh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function dM(){if(X_)return al;X_=1;var o=uM(),n=Sp(),a=fM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return m(l),t;if(c===r)return m(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var _=!1,E=l.child;E;){if(E===i){_=!0,i=l,r=c;break}if(E===r){_=!0,r=l,i=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===i){_=!0,i=c,r=l;break}if(E===r){_=!0,r=c,i=l;break}E=E.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function x(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=x(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function T(t){var e=[null,null],i=S(t);return i===null||b(e,t,i.child,{foundSelf:!1}),e}function b(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&b(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var v=null,L=null;function U(t,e,i){return t===i?!0:t===e?(v=t,!0):!1}function D(t,e,i){return t===i?(L=t,!1):t===e?(L!==null&&(v=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var z=Object.assign,F=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),tt=Symbol.for("react.consumer"),it=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),ne=Symbol.for("react.legacy_hidden"),fe=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function It(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case P:return"Fragment";case nt:return"Profiler";case st:return"StrictMode";case J:return"Suspense";case q:return"SuspenseList";case kt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case it:return t.displayName||"Context";case tt:return(t._context.displayName||"Context")+".Consumer";case H:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:It(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return It(t(e))}catch{}}return null}var Xt=Array.isArray,Ct=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re={pending:!1,data:null,method:null,action:null},k=[],an=-1;function re(t){return{current:t}}function Jt(t){0>an||(t.current=k[an],k[an]=null,an--)}function Tt(t,e){an++,k[an]=t.current,t.current=e}var _e=re(null),Wt=re(null),O=re(null),A=re(null);function at(t,e){switch(Tt(O,e),Tt(Wt,t),Tt(_e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?k0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=k0(e),t=Y0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(_e),Tt(_e,t)}function vt(){Jt(_e),Jt(Wt),Jt(O)}function yt(t){var e=t.memoizedState;e!==null&&(Os._currentValue=e.memoizedState,Tt(A,t)),e=_e.current;var i=Y0(e,t.type);e!==i&&(Tt(Wt,t),Tt(_e,i))}function _t(t){Wt.current===t&&(Jt(_e),Jt(Wt)),A.current===t&&(Jt(A),Os._currentValue=Re)}var Qt,Ht;function Gt(t){if(Qt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Qt=e&&e[1]||"",Ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qt+t+Ht}var bt=!1;function dt(t,e){if(!t||bt)return"";bt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Bt){var Y=Bt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Bt){Y=Bt}mt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){Y=Bt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Bt){if(Bt&&Y&&typeof Bt.stack=="string")return[Bt.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var I=_.split(`
`),j=E.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===j.length)for(r=I.length-1,l=j.length-1;1<=r&&0<=l&&I[r]!==j[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==j[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==j[l]){var rt=`
`+I[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=l);break}}}finally{bt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Gt(i):""}function wt(t,e){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==e&&e!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return dt(t.type,!1);case 11:return dt(t.type.render,!1);case 1:return dt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function Yt(t){try{var e="",i=null;do e+=wt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Zt=Object.prototype.hasOwnProperty,Et=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,se=o.unstable_requestPaint,G=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,ct=o.unstable_ImmediatePriority,ht=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,He=o.log,ln=o.unstable_setDisableYieldValue,ve=null,Ge=null;function rn(t){if(typeof He=="function"&&ln(t),Ge&&typeof Ge.setStrictMode=="function")try{Ge.setStrictMode(ve,t)}catch{}}var yn=Math.clz32?Math.clz32:di,pr=Math.log,ti=Math.LN2;function di(t){return t>>>=0,t===0?32:31-(pr(t)/ti|0)|0}var Ke=256,Ve=262144,gn=4194304;function ei(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hi(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=ei(r):(_&=E,_!==0?l=ei(_):i||(i=E&~t,i!==0&&(l=ei(i))))):(E=r&~c,E!==0?l=ei(E):_!==0?l=ei(_):i||(i=r&~t,i!==0&&(l=ei(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Fi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function mr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-yn(i),l=1<<r;e|=t[r],i&=~l}return e}function Ca(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yl(){var t=gn;return gn<<=1,(gn&62914560)===0&&(gn=4194304),t}function po(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function gr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function bc(t,e,i,r,l,c){var _=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(i=_&~i;0<i;){var rt=31-yn(i),mt=1<<rt;E[rt]=0,I[rt]=-1;var Y=j[rt];if(Y!==null)for(j[rt]=null,rt=0;rt<Y.length;rt++){var et=Y[rt];et!==null&&(et.lane&=-536870913)}i&=~mt}r!==0&&Ml(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~e))}function Ml(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-yn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function R(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-yn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:ot(i),(i&(t.suspendedLanes|e))!==0?0:i}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:C_(t.type))}function Rt(t,e){var i=Nt.p;try{return Nt.p=t,e()}finally{Nt.p=i}}var Pt=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Pt,Ft="__reactProps$"+Pt,ie="__reactContainer$"+Pt,le="__reactEvents$"+Pt,ee="__reactListeners$"+Pt,Ae="__reactHandles$"+Pt,we="__reactResources$"+Pt,We="__reactMarker$"+Pt,Xe="__reactLoad$"+Pt;function Se(t){delete t[Lt],delete t[Ft],delete t[ee],delete t[Ae]}function Kt(t){var e;if(e=t[Lt])return e;for(var i=t.parentNode;i;){if(e=i[ie]||i[Lt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=l_(t);t!==null;){if(i=t[Lt])return i;t=l_(t)}return e}t=i,i=t.parentNode}return null}function Je(t){if(t=t[Lt]||t[ie]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Me(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Mn(t){var e=t[we];return e||(e=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Qe(t){t[We]=!0}function zn(t){t[Xe]=void 0}var wa=new Set,ke={};function un(t,e){_n(t,e),_n(t+"Capture",e)}function _n(t,e){for(ke[t]=e,t=0;t<e.length;t++)wa.add(e[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},Kr={};function ea(t){return Zt.call(Kr,t)?!0:Zt.call(Cn,t)?!1:Rn.test(t)?Kr[t]=!0:(Cn[t]=!0,!1)}var De=!1;function Dp(){var t=De;return De=!1,t}function El(t,e,i){if(ea(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Tl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function na(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Up(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,c.call(this,_)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ac(t){if(!t._valueTracker){var e=Up(t)?"checked":"value";t._valueTracker=bS(t,e,""+t[e])}}function Np(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Up(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var AS=/[\n"\\]/g;function pi(t){return t.replace(AS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Rc(t,e,i,r,l,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),e!=null?_==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ni(e)):t.value!==""+ni(e)&&(t.value=""+ni(e)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),e!=null?_==="number"&&t.value==e?Cc(t,ni(t.value)):Cc(t,ni(e)):i!=null?Cc(t,ni(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function Lp(t,e,i,r,l,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Ac(t);return}i=i!=null?""+ni(i):"",e=e!=null?""+ni(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ac(t)}function Cc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Jr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ni(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Op(t,e,i){if(e!=null&&(e=""+ni(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+ni(i):""}function zp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Xt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=ni(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Ac(t)}function $r(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||RS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Ip(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Pp(t,l,r),De=!0)}else for(var c in e)e.hasOwnProperty(c)&&Pp(t,c,e[c])}function wc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var CS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return wS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Hi(){}var Dc=null;function Uc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ts=null,es=null;function Bp(t){var e=Je(t);if(e&&(t=e.stateNode)){var i=t[Ft]||null;t:switch(t=e.stateNode,e.type){case"input":if(Rc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+pi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Ft]||null;if(!l)throw Error(s(90));Rc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Np(r)}break t;case"textarea":Op(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Jr(t,!!i.multiple,e,!1)}}}var Nc=!1;function Fp(t,e,i){if(Nc)return t(e,i);Nc=!0;try{var r=t(e);return r}finally{if(Nc=!1,(ts!==null||es!==null)&&(bu(),ts&&(e=ts,t=es,es=ts=null,Bp(e),t)))for(e=0;e<t.length;e++)Bp(t[e])}}function mo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Ft]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lc=!1;if(ia)try{var go={};Object.defineProperty(go,"passive",{get:function(){Lc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Lc=!1}var Da=null,Oc=null,Al=null;function Hp(){if(Al)return Al;var t,e=Oc,i=e.length,r,l="value"in Da?Da.value:Da.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var _=i-t;for(r=1;r<=_&&e[i-r]===l[c-r];r++);return Al=l.slice(t,1<r?1-r:void 0)}function Rl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cl(){return!0}function Gp(){return!1}function Fn(t){function e(i,r,l,c,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Cl:Gp,this.isPropagationStopped=Gp,this}return z(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),e}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wl=Fn(Ua),_o=z({},Ua,{view:0,detail:0}),DS=Fn(_o),zc,Pc,vo,Dl=z({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(zc=t.screenX-vo.screenX,Pc=t.screenY-vo.screenY):Pc=zc=0,vo=t),zc)},movementY:function(t){return"movementY"in t?t.movementY:Pc}}),Vp=Fn(Dl),US=z({},Dl,{dataTransfer:0}),NS=Fn(US),LS=z({},_o,{relatedTarget:0}),Ic=Fn(LS),OS=z({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),zS=Fn(OS),PS=z({},Ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),IS=Fn(PS),BS=z({},Ua,{data:0}),Xp=Fn(BS),FS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},GS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=GS[t])?!!e[t]:!1}function Bc(){return VS}var XS=z({},_o,{key:function(t){if(t.key){var e=FS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Rl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?HS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bc,charCode:function(t){return t.type==="keypress"?Rl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kS=Fn(XS),YS=z({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kp=Fn(YS),qS=z({},Ua,{submitter:0}),WS=Fn(qS),ZS=z({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bc}),jS=Fn(ZS),QS=z({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),KS=Fn(QS),JS=z({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=Fn(JS),tx=z({},Ua,{newState:0,oldState:0,source:0}),ex=Fn(tx),nx=[9,13,27,32],Fc=ia&&"CompositionEvent"in window,So=null;ia&&"documentMode"in document&&(So=document.documentMode);var ix=ia&&"TextEvent"in window&&!So,Yp=ia&&(!Fc||So&&8<So&&11>=So),qp=" ",Wp=!1;function Zp(t,e){switch(t){case"keyup":return nx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function ax(t,e){switch(t){case"compositionend":return jp(e);case"keypress":return e.which!==32?null:(Wp=!0,qp);case"textInput":return t=e.data,t===qp&&Wp?null:t;default:return null}}function rx(t,e){if(ns)return t==="compositionend"||!Fc&&Zp(t,e)?(t=Hp(),Al=Oc=Da=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yp&&e.locale!=="ko"?null:e.data;default:return null}}var sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sx[t.type]:e==="textarea"}function Kp(t,e,i,r){ts?es?es.push(r):es=[r]:ts=r,e=Uu(e,"onChange"),0<e.length&&(i=new wl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var xo=null,yo=null;function ox(t){B0(t,0)}function Ul(t){var e=Me(t);if(Np(e))return t}function Jp(t,e){if(t==="change")return e}var $p=!1;if(ia){var Hc;if(ia){var Gc="oninput"in document;if(!Gc){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),Gc=typeof tm.oninput=="function"}Hc=Gc}else Hc=!1;$p=Hc&&(!document.documentMode||9<document.documentMode)}function em(){xo&&(xo.detachEvent("onpropertychange",nm),yo=xo=null)}function nm(t){if(t.propertyName==="value"&&Ul(yo)){var e=[];Kp(e,yo,t,Uc(t)),Fp(ox,e)}}function lx(t,e,i){t==="focusin"?(em(),xo=e,yo=i,xo.attachEvent("onpropertychange",nm)):t==="focusout"&&em()}function ux(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ul(yo)}function cx(t,e){if(t==="click")return Ul(e)}function fx(t,e){if(t==="input"||t==="change")return Ul(e)}function dx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ii=typeof Object.is=="function"?Object.is:dx;function Mo(t,e){if(ii(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Zt.call(e,l)||!ii(t[l],e[l]))return!1}return!0}function Vc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function am(t,e){var i=im(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=im(i)}}function rm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Vc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Vc(t.document)}return e}function Xc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var hx=ia&&"documentMode"in document&&11>=document.documentMode,is=null,kc=null,Eo=null,Yc=!1;function om(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Yc||is==null||is!==Vc(r)||(r=is,"selectionStart"in r&&Xc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Eo&&Mo(Eo,r)||(Eo=r,r=Uu(kc,"onSelect"),0<r.length&&(e=new wl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=is)))}function _r(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var as={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},qc={},lm={};ia&&(lm=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function vr(t){if(qc[t])return qc[t];if(!as[t])return t;var e=as[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in lm)return qc[t]=e[i];return t}var um=vr("animationend"),cm=vr("animationiteration"),fm=vr("animationstart"),px=vr("transitionrun"),mx=vr("transitionstart"),gx=vr("transitioncancel"),dm=vr("transitionend"),hm=new Map,Wc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wc.push("scrollEnd");function bi(t,e){hm.set(t,e),un(e,[t])}var _x=0;function aa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=wi.identifierPrefix;var i=_x++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function pm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ts;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ra(t,e){return t=pm(t),e=pm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Nl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],rs=0,Zc=0;function Ll(){for(var t=rs,e=Zc=rs=0;e<t;){var i=mi[e];mi[e++]=null;var r=mi[e];mi[e++]=null;var l=mi[e];mi[e++]=null;var c=mi[e];if(mi[e++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}c!==0&&mm(i,l,c)}}function Ol(t,e,i,r){mi[rs++]=t,mi[rs++]=e,mi[rs++]=i,mi[rs++]=r,Zc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function jc(t,e,i,r){return Ol(t,e,i,r),zl(t)}function Sr(t,e){return Ol(t,null,null,e),zl(t)}function mm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-yn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function zl(t){if(50<Yo)throw Yo=0,Tu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ss={};function vx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,i,r){return new vx(t,e,i,r)}function Qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,e){var i=t.alternate;return i===null?(i=qn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function gm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Pl(t,e,i,r,l,c){var _=0;if(r=t,typeof r=="function")Qc(r)&&(_=1);else if(typeof r=="string")_=qy(t,i,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case kt:return t=qn(31,i,e,l),t.elementType=kt,t.lanes=c,t;case P:return xr(i.children,l,c,e);case st:_=8,l|=24;break;case nt:return t=qn(12,i,e,l|2),t.elementType=nt,t.lanes=c,t;case J:return t=qn(13,i,e,l),t.elementType=J,t.lanes=c,t;case q:return t=qn(19,i,e,l),t.elementType=q,t.lanes=c,t;case ne:case w:return t=l|32,t=qn(30,i,e,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case it:_=10;break t;case tt:_=9;break t;case H:_=11;break t;case St:_=14;break t;case xt:_=16,r=null;break t}_=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=qn(_,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function xr(t,e,i,r){return t=qn(7,t,r,e),t.lanes=i,t}function Kc(t,e,i){return t=qn(6,t,null,e),t.lanes=i,t}function _m(t){var e=qn(18,null,null,0);return e.stateNode=t,e}function Jc(t,e,i){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var vm=new WeakMap;function gi(t,e){if(typeof t=="object"&&t!==null){var i=vm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Yt(e)},vm.set(t,e),e)}return{value:t,source:e,stack:Yt(e)}}var os=[],ls=0,Il=null,To=0,_i=[],vi=0,Na=null,Gi=1,Vi="";function oa(t,e){os[ls++]=To,os[ls++]=Il,Il=t,To=e}function Sm(t,e,i){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Na,Na=t;var r=Gi;t=Vi;var l=32-yn(r)-1;r&=~(1<<l),i+=1;var c=32-yn(e)+l;if(30<c){var _=l-l%5;c=(r&(1<<_)-1).toString(32),r>>=_,l-=_,Gi=1<<32-yn(e)+l|i<<l|r,Vi=c+t}else Gi=1<<c|i<<l|r,Vi=t}function Bl(t){t.return!==null&&(oa(t,1),Sm(t,1,0))}function $c(t){for(;t===Il;)Il=os[--ls],os[ls]=null,To=os[--ls],os[ls]=null;for(;t===Na;)Na=_i[--vi],_i[vi]=null,Vi=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null}function xm(t,e){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Na,Gi=e.id,Vi=e.overflow,Na=t}var En=null,Ze=null,ge=!1,La=null,Si=!1,tf=Error(s(519));function Oa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bo(gi(e,t)),tf}function ym(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Lt]=t,e[Ft]=r,i){case"dialog":ye("cancel",e),ye("close",e);break;case"iframe":case"object":case"embed":ye("load",e);break;case"video":case"audio":for(i=0;i<Wo.length;i++)ye(Wo[i],e);break;case"source":ye("error",e);break;case"img":case"image":case"link":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"input":ye("invalid",e),Lp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",e);break;case"textarea":ye("invalid",e),zp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||V0(e.textContent,i)?(r.popover!=null&&(ye("beforetoggle",e),ye("toggle",e)),r.onScroll!=null&&ye("scroll",e),r.onScrollEnd!=null&&ye("scrollend",e),r.onClick!=null&&(e.onclick=Hi),e=!0):e=!1,e||Oa(t,!0)}function Fl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:En=En.return}}function us(t){if(t!==En)return!1;if(!ge)return Fl(t),ge=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ud(t.type,t.memoizedProps)),i=!i),i&&Ze&&Oa(t),Fl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=o_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=o_(t)}else e===27?(e=Ze,Qa(t.type)?(t=Hd,Hd=null,Ze=t):Ze=e):Ze=En?yi(t.stateNode.nextSibling):null;return!0}function yr(){Ze=En=null,ge=!1}function ef(){var t=La;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),La=null),t}function bo(t){La===null?La=[t]:La.push(t)}var nf=re(null),Mr=null,la=null;function za(t,e,i){Tt(nf,e._currentValue),e._currentValue=i}function ua(t){t._currentValue=nf.current,Jt(nf)}function Hl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function af(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var _=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var I=0;I<e.length;I++)if(E.context===e[I]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Hl(c.return,i,t),r||(_=null);break t}c=E.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,c=_.alternate,c!==null&&(c.lanes|=i),Hl(_,i,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),Hl(l.return,i,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Er(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=l.type;ii(l.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(l===A.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Os):t=[Os])}l=l.return}return t!==null&&af(e,t,i,r),e.flags|=262144,t!==null}function Gl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Mm(Mr,t)}function Vl(t,e){return Mr===null&&Tr(t),Mm(t,e)}function Mm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},la===null){if(t===null)throw Error(s(308));la=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else la=la.next=e;return i}var Sx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},xx=o.unstable_scheduleCallback,yx=o.unstable_NormalPriority,cn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rf(){return{controller:new Sx,data:new Map,refCount:0}}function Ao(t){t.refCount--,t.refCount===0&&xx(yx,function(){t.controller.abort()})}function Em(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Ro=null;function Mx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Co=null,sf=0,br=0,cs=null;function Ex(t,e){if(Co===null){var i=Co=[];sf=0,br=Md(),cs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return sf++,e.then(Tm,Tm),e}function Tm(){if(--sf===0&&(Ro=null,Co!==null)){cs!==null&&(cs.status="fulfilled");var t=Co;Co=null,br=0,cs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Tx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var bm=Ct.S;Ct.S=function(t,e){if(_0=G(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Ex(t,e),Ro!==null)for(var i=Cs;i!==null;)Em(i,Ro),i=i.next;if(i=t.types,i!==null){for(var r=Cs;r!==null;)Em(r,i),r=r.next;if(br!==0){r=Ro,r===null&&(r=Ro=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}bm!==null&&bm(t,e)};var Ar=re(null);function of(){var t=Ar.current;return t!==null?t:Ye.pooledCache}function Xl(t,e){e===null?Tt(Ar,Ar.current):Tt(Ar,e.pool)}function Am(){var t=of();return t===null?null:{parent:cn._currentValue,pool:t}}var fs=Error(s(460)),lf=Error(s(474)),kl=Error(s(542)),Yl={then:function(){}};function Rm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Hi,Hi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Hi,Hi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t}throw Cr=e,fs}}function Rr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cr=i,fs):i}}var Cr=null;function wm(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function Dm(t){if(t===fs||t===kl)throw Error(s(483))}var ds=null,wo=0;function ql(t){var e=wo;return wo+=1,ds===null&&(ds=[]),Cm(ds,t,e)}function Pa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Wl(t,e){throw e.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Um(t){function e(Z,X){if(t){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function i(Z,X){if(!t)return null;for(;X!==null;)e(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key===null?X.set(Z.index,Z):X.set(Z.key,Z),Z=Z.sibling;return X}function l(Z,X){return Z=sa(Z,X),Z.index=0,Z.sibling=null,Z}function c(Z,X,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=2,X):$):(Z.flags|=134217730,X)):(Z.flags|=1048576,X)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,X,$,pt){return X===null||X.tag!==6?(X=Kc($,Z.mode,pt),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function I(Z,X,$,pt){var qt=$.type;return qt===P?(Z=rt(Z,X,$.props.children,pt,$.key),Pa(Z,$),Z):X!==null&&(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type)?(X=l(X,$.props),Pa(X,$),X.return=Z,X):(X=Pl($.type,$.key,$.props,null,Z.mode,pt),Pa(X,$),X.return=Z,X)}function j(Z,X,$,pt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=Jc($,Z.mode,pt),X.return=Z,X):(X=l(X,$.children||[]),X.return=Z,X)}function rt(Z,X,$,pt,qt){return X===null||X.tag!==7?(X=xr($,Z.mode,pt,qt),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function mt(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Kc(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return $=Pl(X.type,X.key,X.props,null,Z.mode,$),Pa($,X),$.return=Z,$;case C:return X=Jc(X,Z.mode,$),X.return=Z,X;case xt:return X=Rr(X),mt(Z,X,$)}if(Xt(X)||ft(X))return X=xr(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return mt(Z,ql(X),$);if(X.$$typeof===it)return mt(Z,Vl(Z,X),$);Wl(Z,X)}return null}function Y(Z,X,$,pt){var qt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:E(Z,X,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case N:return $.key===qt?I(Z,X,$,pt):null;case C:return $.key===qt?j(Z,X,$,pt):null;case xt:return $=Rr($),Y(Z,X,$,pt)}if(Xt($)||ft($))return qt!==null?null:rt(Z,X,$,pt,null);if(typeof $.then=="function")return Y(Z,X,ql($),pt);if($.$$typeof===it)return Y(Z,X,Vl(Z,$),pt);Wl(Z,$)}return null}function et(Z,X,$,pt,qt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get($)||null,E(X,Z,""+pt,qt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case N:return Z=Z.get(pt.key===null?$:pt.key)||null,I(X,Z,pt,qt);case C:return Z=Z.get(pt.key===null?$:pt.key)||null,j(X,Z,pt,qt);case xt:return pt=Rr(pt),et(Z,X,$,pt,qt)}if(Xt(pt)||ft(pt))return Z=Z.get($)||null,rt(X,Z,pt,qt,null);if(typeof pt.then=="function")return et(Z,X,$,ql(pt),qt);if(pt.$$typeof===it)return et(Z,X,$,Vl(X,pt),qt);Wl(X,pt)}return null}function Bt(Z,X,$,pt){for(var qt=null,Te=null,te=X,ae=X=0,hn=null;te!==null&&ae<$.length;ae++){te.index>ae?(hn=te,te=null):hn=te.sibling;var Ce=Y(Z,te,$[ae],pt);if(Ce===null){te===null&&(te=hn);break}t&&te&&Ce.alternate===null&&e(Z,te),X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce,te=hn}if(ae===$.length)return i(Z,te),ge&&oa(Z,ae),qt;if(te===null){for(;ae<$.length;ae++)te=mt(Z,$[ae],pt),te!==null&&(X=c(te,X,ae),Te===null?qt=te:Te.sibling=te,Te=te);return ge&&oa(Z,ae),qt}for(te=r(te);ae<$.length;ae++)hn=et(te,Z,ae,$[ae],pt),hn!==null&&(t&&(Ce=hn.alternate,Ce!==null&&te.delete(Ce.key===null?ae:Ce.key)),X=c(hn,X,ae),Te===null?qt=hn:Te.sibling=hn,Te=hn);return t&&te.forEach(function(er){return e(Z,er)}),ge&&oa(Z,ae),qt}function jt(Z,X,$,pt){if($==null)throw Error(s(151));for(var qt=null,Te=null,te=X,ae=X=0,hn=null,Ce=$.next();te!==null&&!Ce.done;ae++,Ce=$.next()){te.index>ae?(hn=te,te=null):hn=te.sibling;var er=Y(Z,te,Ce.value,pt);if(er===null){te===null&&(te=hn);break}t&&te&&er.alternate===null&&e(Z,te),X=c(er,X,ae),Te===null?qt=er:Te.sibling=er,Te=er,te=hn}if(Ce.done)return i(Z,te),ge&&oa(Z,ae),qt;if(te===null){for(;!Ce.done;ae++,Ce=$.next())Ce=mt(Z,Ce.value,pt),Ce!==null&&(X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce);return ge&&oa(Z,ae),qt}for(te=r(te);!Ce.done;ae++,Ce=$.next())Ce=et(te,Z,ae,Ce.value,pt),Ce!==null&&(t&&(hn=Ce.alternate,hn!==null&&te.delete(hn.key===null?ae:hn.key)),X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce);return t&&te.forEach(function(aM){return e(Z,aM)}),ge&&oa(Z,ae),qt}function he(Z,X,$,pt){if(typeof $=="object"&&$!==null&&$.type===P&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case N:t:{for(var qt=$.key;X!==null;){if(X.key===qt){if(qt=$.type,qt===P){if(X.tag===7){i(Z,X.sibling),pt=l(X,$.props.children),Pa(pt,$),pt.return=Z,Z=pt;break t}}else if(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type){i(Z,X.sibling),pt=l(X,$.props),Pa(pt,$),pt.return=Z,Z=pt;break t}i(Z,X);break}else e(Z,X);X=X.sibling}$.type===P?(pt=xr($.props.children,Z.mode,pt,$.key),Pa(pt,$),pt.return=Z,Z=pt):(pt=Pl($.type,$.key,$.props,null,Z.mode,pt),Pa(pt,$),pt.return=Z,Z=pt)}return _(Z);case C:t:{for(qt=$.key;X!==null;){if(X.key===qt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){i(Z,X.sibling),pt=l(X,$.children||[]),pt.return=Z,Z=pt;break t}else{i(Z,X);break}else e(Z,X);X=X.sibling}pt=Jc($,Z.mode,pt),pt.return=Z,Z=pt}return _(Z);case xt:return $=Rr($),he(Z,X,$,pt)}if(Xt($))return Bt(Z,X,$,pt);if(ft($)){if(qt=ft($),typeof qt!="function")throw Error(s(150));return $=qt.call($),jt(Z,X,$,pt)}if(typeof $.then=="function")return he(Z,X,ql($),pt);if($.$$typeof===it)return he(Z,X,Vl(Z,$),pt);Wl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(i(Z,X.sibling),pt=l(X,$),pt.return=Z,Z=pt):(i(Z,X),pt=Kc($,Z.mode,pt),pt.return=Z,Z=pt),_(Z)):i(Z,X)}return function(Z,X,$,pt){try{wo=0;var qt=he(Z,X,$,pt);return ds=null,qt}catch(te){if(te===fs||te===kl)throw te;var Te=qn(29,te,null,Z.mode);return Te.lanes=pt,Te.return=Z,Te}finally{}}}var wr=Um(!0),Nm=Um(!1),Ia=!1;function uf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=zl(t),mm(t,null,i),e}return Ol(t,r,e,i),zl(t)}function Do(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}function ff(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=_:c=c.next=_,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var df=!1;function Uo(){if(df){var t=cs;if(t!==null)throw t}}function No(t,e,i,r){df=!1;var l=t.updateQueue;Ia=!1;var c=l.firstBaseUpdate,_=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,j=I.next;I.next=null,_===null?c=j:_.next=j,_=I;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,E=rt.lastBaseUpdate,E!==_&&(E===null?rt.firstBaseUpdate=j:E.next=j,rt.lastBaseUpdate=I))}if(c!==null){var mt=l.baseState;_=0,rt=j=I=null,E=c;do{var Y=E.lane&-536870913,et=Y!==E.lane;if(et?(Ee&Y)===Y:(r&Y)===Y){Y!==0&&Y===br&&(df=!0),rt!==null&&(rt=rt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Bt=t,jt=E;Y=e;var he=i;switch(jt.tag){case 1:if(Bt=jt.payload,typeof Bt=="function"){mt=Bt.call(he,mt,Y);break t}mt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=jt.payload,Y=typeof Bt=="function"?Bt.call(he,mt,Y):Bt,Y==null)break t;mt=z({},mt,Y);break t;case 2:Ia=!0}}Y=E.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},rt===null?(j=rt=et,I=mt):rt=rt.next=et,_|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);rt===null&&(I=mt),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=rt,c===null&&(l.shared.lanes=0),qa|=_,t.lanes=_,t.memoizedState=mt}}function Lm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Om(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Lm(i[t],e)}var Ha=re(null),Zl=re(0);function zm(t,e){t=pa,Tt(Zl,t),Tt(Ha,e),pa=t|e.baseLanes}function hf(){Tt(Zl,pa),Tt(Ha,Ha.current)}function pf(){pa=Zl.current,Jt(Ha),Jt(Zl)}var Dn=re(null),Pn=null;function Ga(t){var e=t.alternate;Tt(Un,Un.current&1),Tt(Dn,t),Pn===null&&(e===null||Ha.current!==null||e.memoizedState!==null)&&(Pn=t)}function mf(t){Tt(Un,Un.current),Tt(Dn,t),Pn===null&&(Pn=t)}function Pm(t){t.tag===22?(Tt(Un,Un.current),Tt(Dn,t),Pn===null&&(Pn=t)):Va()}function Va(){Tt(Un,Un.current),Tt(Dn,Dn.current)}function ai(t){Jt(Dn),Pn===t&&(Pn=null),Jt(Un)}var Un=re(0);function Lo(t,e){Tt(Dn,Dn.current),Tt(Un,e)}function gf(t){Jt(Un),Jt(Dn),Pn===t&&(Pn=null)}function jl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Bd(i)||Fd(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ca=0,de=null,Be=null,fn=null,Ql=!1,hs=!1,Dr=!1,Kl=0,Oo=0,ps=null,bx=0;function en(){throw Error(s(321))}function _f(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ii(t[i],e[i]))return!1;return!0}function vf(t,e,i,r,l,c){return ca=c,de=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ct.H=t===null||t.memoizedState===null?Sg:xg,Dr=!1,c=i(r,l),Dr=!1,hs&&(c=Bm(e,i,r,l)),Im(t),c}function Im(t){Ct.H=au;var e=Be!==null&&Be.next!==null;if(ca=0,fn=Be=de=null,Ql=!1,Oo=0,ps=null,e)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&Gl(t)&&(dn=!0))}function Bm(t,e,i,r){de=t;var l=0;do{if(hs&&(ps=null),Oo=0,hs=!1,25<=l)throw Error(s(301));if(l+=1,fn=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=Lx,c=e(i,r)}while(hs);return c}function Ax(){var t=Ct.H,e=t.useState()[0];return e=typeof e.then=="function"?zo(e):e,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(de.flags|=1024),e}function Sf(){var t=Kl!==0;return Kl=0,t}function xf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function yf(t){if(Ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ql=!1}ca=0,fn=Be=de=null,hs=!1,Oo=Kl=0,ps=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?de.memoizedState=fn=t:fn=fn.next=t,fn}function sn(){if(Be===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var e=fn===null?de.memoizedState:fn.next;if(e!==null)fn=e,Be=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},fn===null?de.memoizedState=fn=t:fn=fn.next=t}return fn}function Jl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var e=Oo;return Oo+=1,ps===null&&(ps=[]),t=Cm(ps,t,e),e=de,(fn===null?e.memoizedState:fn.next)===null&&(e=e.alternate,Ct.H=e===null||e.memoizedState===null?Sg:xg),t}function $l(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===W)return;if(t.$$typeof===it)return wn(t)}throw Error(s(438,String(t)))}function Mf(t){var e=null,i=de.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Jl(),de.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=fe;return e.index++,i}function fa(t,e){return typeof e=="function"?e(t):e}function tu(t){var e=sn();return Ef(e,Be,t)}function Ef(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var _=l.next;l.next=c.next,c.next=_}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=_=null,I=null,j=e,rt=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Ee&mt)===mt:(ca&mt)===mt){var Y=j.revertLane;if(Y===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===br&&(rt=!0);else if((ca&Y)===Y){j=j.next,Y===br&&(rt=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=mt,_=c):I=I.next=mt,de.lanes|=Y,qa|=Y;mt=j.action,Dr&&i(c,mt),c=j.hasEagerState?j.eagerState:i(c,mt)}else Y={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=Y,_=c):I=I.next=Y,de.lanes|=mt,qa|=mt;j=j.next}while(j!==null&&j!==e);if(I===null?_=c:I.next=E,!ii(c,t.memoizedState)&&(dn=!0,rt&&(i=cs,i!==null)))throw i;t.memoizedState=c,t.baseState=_,t.baseQueue=I,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Tf(t){var e=sn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do c=t(c,_.action),_=_.next;while(_!==l);ii(c,e.memoizedState)||(dn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Fm(t,e,i){var r=de,l=sn(),c=ge;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var _=!ii((Be||l).memoizedState,i);if(_&&(l.memoizedState=i,dn=!0),l=l.queue,Rf(Vm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||_||fn!==null&&(fn.memoizedState.tag&1)!==0,ms(t?9:8,{destroy:void 0},Gm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));c||(ca&127)!==0||Hm(r,e,i)}return i}function Hm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=de.updateQueue,e===null?(e=Jl(),de.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Gm(t,e,i,r){e.value=i,e.getSnapshot=r,Xm(e)&&km(t)}function Vm(t,e,i){return i(function(){Xm(e)&&km(t)})}function Xm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ii(t,i)}catch{return!0}}function km(t){var e=Sr(t,2);e!==null&&Qn(e,t,2)}function bf(t){var e=Hn();if(typeof t=="function"){var i=t;if(t=i(),Dr){rn(!0);try{i()}finally{rn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},e}function Ym(t,e,i,r){return t.baseState=i,Ef(t,Be,typeof r=="function"?r:fa)}function Rx(t,e,i,r,l){if(iu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Ct.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,qm(e,c)):(c.next=i.next,e.pending=i.next=c)}}function qm(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Ct.T,_={};_.types=c!==null?c.types:null,Ct.T=_;try{var E=i(l,r),I=Ct.S;I!==null&&I(_,E),Wm(t,e,E)}catch(j){Af(t,e,j)}finally{c!==null&&_.types!==null&&(c.types=_.types),Ct.T=c}}else try{c=i(l,r),Wm(t,e,c)}catch(j){Af(t,e,j)}}function Wm(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){Zm(t,e,r)},function(r){return Af(t,e,r)}):Zm(t,e,i)}function Zm(t,e,i){e.status="fulfilled",e.value=i,jm(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,qm(t,i)))}function Af(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,jm(e),e=e.next;while(e!==r)}t.action=null}function jm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Qm(t,e){return e}function Km(t,e){if(ge){var i=Ye.formState;if(i!==null){t:{var r=de;if(ge){if(Ze){e:{for(var l=Ze,c=Si;l.nodeType!==8;){if(!c){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=yi(l.nextSibling),r=l.data==="F!";break t}}Oa(r)}r=!1}r&&(e=i[0])}}return i=Hn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qm,lastRenderedState:e},i.queue=r,i=gg.bind(null,de,r),r.dispatch=i,r=bf(!1),c=Nf.bind(null,de,!1,r.queue),r=Hn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Rx.bind(null,de,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Jm(t){var e=sn();return $m(e,Be,t)}function $m(t,e,i){if(e=Ef(t,e,Qm)[0],t=tu(fa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=zo(e)}catch(_){throw _===fs?kl:_}else r=e;e=sn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(de.flags|=2048,ms(9,{destroy:void 0},Cx.bind(null,l,i),null)),[r,c,t]}function Cx(t,e){t.action=e}function tg(t){var e=sn(),i=Be;if(i!==null)return $m(e,i,t);sn(),e=e.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ms(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=de.updateQueue,e===null&&(e=Jl(),de.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function eg(){return sn().memoizedState}function eu(t,e,i,r){var l=Hn();de.flags|=t,l.memoizedState=ms(1|e,{destroy:void 0},i,r===void 0?null:r)}function nu(t,e,i,r){var l=sn();r=r===void 0?null:r;var c=l.memoizedState.inst;Be!==null&&r!==null&&_f(r,Be.memoizedState.deps)?l.memoizedState=ms(e,c,i,r):(de.flags|=t,l.memoizedState=ms(1|e,c,i,r))}function ng(t,e){eu(8390656,8,t,e)}function Rf(t,e){nu(2048,8,t,e)}function wx(t){de.flags|=4;var e=de.updateQueue;if(e===null)e=Jl(),de.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function ig(t){var e=sn().memoizedState;return wx({ref:e,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ag(t,e){return nu(4,2,t,e)}function rg(t,e){return nu(4,4,t,e)}function sg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function og(t,e,i){i=i!=null?i.concat([t]):null,nu(4,4,sg.bind(null,e,t),i)}function Cf(){}function lg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&_f(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function ug(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&_f(e,r[1]))return r[0];if(r=t(),Dr){rn(!0);try{t()}finally{rn(!1)}}return i.memoizedState=[r,e],r}function wf(t,e,i){return i===void 0||(ca&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=S0(),de.lanes|=t,qa|=t,i)}function cg(t,e,i,r){return ii(i,e)?i:Ha.current!==null?(t=wf(t,i,r),ii(t,e)||(dn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Ee&261930)===0?(dn=!0,t.memoizedState=i):(t=S0(),de.lanes|=t,qa|=t,e)}function fg(t,e,i,r,l){var c=Nt.p;Nt.p=c!==0&&8>c?c:8;var _=Ct.T,E={};E.types=_!==null?_.types:null,Ct.T=E,Nf(t,!1,e,i);try{var I=l(),j=Ct.S;if(j!==null&&j(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var rt=Tx(I,r);Po(t,e,rt,li(t))}else Po(t,e,r,li(t))}catch(mt){Po(t,e,{then:function(){},status:"rejected",reason:mt},li())}finally{Nt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Ct.T=_}}function Dx(){}function Df(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=dg(t).queue;fg(t,l,e,Re,i===null?Dx:function(){return hg(t),i(r)})}function dg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Re,baseState:Re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:Re},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function hg(t){var e=dg(t);e.next===null&&(e=t.alternate.memoizedState),Po(t,e.next.queue,{},li())}function Uf(){return wn(Os)}function pg(){return sn().memoizedState}function mg(){return sn().memoizedState}function Ux(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=li();t=Ba(i);var r=Fa(e,t,i);r!==null&&(Qn(r,e,i),Do(r,e,i)),e={cache:rf()},t.payload=e;return}e=e.return}}function Nx(t,e,i){var r=li();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},iu(t)?_g(e,i):(i=jc(t,e,i,r),i!==null&&(Qn(i,t,r),vg(i,e,r)))}function gg(t,e,i){var r=li();Po(t,e,i,r)}function Po(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(iu(t))_g(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var _=e.lastRenderedState,E=c(_,i);if(l.hasEagerState=!0,l.eagerState=E,ii(E,_))return Ol(t,e,l,0),Ye===null&&Ll(),!1}catch{}finally{}if(i=jc(t,e,l,r),i!==null)return Qn(i,t,r),vg(i,e,r),!0}return!1}function Nf(t,e,i,r){if(r={lane:2,revertLane:Md(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},iu(t)){if(e)throw Error(s(479))}else e=jc(t,i,r,2),e!==null&&Qn(e,t,2)}function iu(t){var e=t.alternate;return t===de||e!==null&&e===de}function _g(t,e){hs=Ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function vg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}var au={readContext:wn,use:$l,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},Sg={readContext:wn,use:$l,useCallback:function(t,e){return Hn().memoizedState=[t,e===void 0?null:e],t},useContext:wn,useEffect:ng,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,eu(4194308,4,sg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return eu(4194308,4,t,e)},useInsertionEffect:function(t,e){eu(4,2,t,e)},useMemo:function(t,e){var i=Hn();e=e===void 0?null:e;var r=t();if(Dr){rn(!0);try{t()}finally{rn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Hn();if(i!==void 0){var l=i(e);if(Dr){rn(!0);try{i(e)}finally{rn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Nx.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var e=Hn();return t={current:t},e.memoizedState=t},useState:function(t){t=bf(t);var e=t.queue,i=gg.bind(null,de,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Cf,useDeferredValue:function(t,e){var i=Hn();return wf(i,t,e)},useTransition:function(){var t=bf(!1);return t=fg.bind(null,de,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=de,l=Hn();if(ge){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ye===null)throw Error(s(349));(Ee&127)!==0||Hm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,ng(Vm.bind(null,r,c,t),[t]),r.flags|=2048,ms(9,{destroy:void 0},Gm.bind(null,r,c,i,e),null),i},useId:function(){var t=Hn(),e=Ye.identifierPrefix;if(ge){var i=Vi,r=Gi;i=(r&~(1<<32-yn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Kl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=bx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Uf,useFormState:Km,useActionState:Km,useOptimistic:function(t){var e=Hn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Nf.bind(null,de,!0,i),i.dispatch=e,[t,e]},useMemoCache:Mf,useCacheRefresh:function(){return Hn().memoizedState=Ux.bind(null,de)},useEffectEvent:function(t){var e=Hn(),i={impl:t};return e.memoizedState=i,function(){if((Ne&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},xg={readContext:wn,use:$l,useCallback:lg,useContext:wn,useEffect:Rf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:tu,useRef:eg,useState:function(){return tu(fa)},useDebugValue:Cf,useDeferredValue:function(t,e){var i=sn();return cg(i,Be.memoizedState,t,e)},useTransition:function(){var t=tu(fa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Uf,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var i=sn();return Ym(i,Be,t,e)},useMemoCache:Mf,useCacheRefresh:mg,useEffectEvent:ig},Lx={readContext:wn,use:$l,useCallback:lg,useContext:wn,useEffect:Rf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:Tf,useRef:eg,useState:function(){return Tf(fa)},useDebugValue:Cf,useDeferredValue:function(t,e){var i=sn();return Be===null?wf(i,t,e):cg(i,Be.memoizedState,t,e)},useTransition:function(){var t=Tf(fa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Uf,useFormState:tg,useActionState:tg,useOptimistic:function(t,e){var i=sn();return Be!==null?Ym(i,Be,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Mf,useCacheRefresh:mg,useEffectEvent:ig};function Lf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:z({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Of={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=li(),l=Ba(r);l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&(Qn(e,t,r),Do(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=li(),l=Ba(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&(Qn(e,t,r),Do(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=li(),r=Ba(i);r.tag=2,e!=null&&(r.callback=e),e=Fa(t,r,i),e!==null&&(Qn(e,t,i),Do(e,t,i))}};function yg(t,e,i,r,l,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):e.prototype&&e.prototype.isPureReactComponent?!Mo(i,r)||!Mo(l,c):!0}function Mg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Of.enqueueReplaceState(e,e.state,null)}function Ur(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=z({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Eg(t){Nl(t)}function Tg(t){console.error(t)}function bg(t){Nl(t)}function ru(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Ag(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function zf(t,e,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){ru(t,e)},i}function Rg(t){return t=Ba(t),t.tag=3,t}function Cg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Ag(e,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Ag(e,i,r),typeof l!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Ox(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Er(e,i,l,!0),i=Dn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Au():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Sd(t,r,l)),!1;case 22:return i.flags|=65536,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Sd(t,r,l)),!1}throw Error(s(435,i.tag))}return Sd(t,r,l),Au(),!1}if(ge)return e=Dn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==tf&&(t=Error(s(422),{cause:r}),bo(gi(t,i)))):(r!==tf&&(e=Error(s(423),{cause:r}),bo(gi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=gi(r,i),l=zf(t.stateNode,r,l),ff(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=gi(c,i),ko===null?ko=[c]:ko.push(c),nn!==4&&(nn=2),e===null)return!0;r=gi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=zf(i.stateNode,r,t),ff(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Wa===null||!Wa.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Rg(l),Cg(l,t,i,r),ff(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Pf=Error(s(461)),dn=!1;function vn(t,e,i,r){e.child=t===null?Nm(e,null,i,r):wr(e,t.child,i,r)}function wg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return Tr(e),r=vf(t,e,i,_,c,l),E=Sf(),t!==null&&!dn?(xf(t,e,l),da(t,e,l)):(ge&&E&&Bl(e),e.flags|=1,vn(t,e,r,l),e.child)}function Dg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Qc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Ug(t,e,c,r,l)):(t=Pl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!kf(t,l)){var _=c.memoizedProps;if(i=i.compare,i=i!==null?i:Mo,i(_,r)&&t.ref===e.ref)return da(t,e,l)}return e.flags|=1,t=sa(c,r),t.ref=e.ref,t.return=e,e.child=t}function Ug(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Mo(c,r)&&t.ref===e.ref)if(dn=!1,e.pendingProps=r=c,kf(t,l))(t.flags&131072)!==0&&(dn=!0);else return e.lanes=t.lanes,da(t,e,l)}return If(t,e,i,r,l)}function Ng(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Lg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xl(e,c!==null?c.cachePool:null),c!==null?zm(e,c):hf(),Pm(e);else return r=e.lanes=536870912,Lg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Xl(e,c.cachePool),zm(e,c),Va(),e.memoizedState=null):(t!==null&&Xl(e,null),hf(),Va());return vn(t,e,l,i),e.child}function Io(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Lg(t,e,i,r,l){var c=of();return c=c===null?null:{parent:cn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Xl(e,null),hf(),Pm(e),t!==null&&Er(t,e,r,!0),e.childLanes=l,null}function su(t,e){return e=ou({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Og(t,e,i){return wr(e,t.child,null,i),t=su(e,e.pendingProps),t.flags|=2,ai(e),e.memoizedState=null,t}function zx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(r.mode==="hidden")return t=su(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(mf(e),(t=Ze)?(t=s_(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,En=e,Ze=null)):t=null,t===null)throw Oa(e);return e.lanes=536870912,null}return su(e,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(mf(e),l)if(e.flags&256)e.flags&=-257,e=Og(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(dn||Er(t,e,i,!1),l=(i&t.childLanes)!==0,dn||l){if(Ha.current===null){if(r=Ye,r!==null&&(_=Q(r,i),_!==0&&_!==c.retryLane))throw c.retryLane=_,Sr(t,_),Qn(r,t,_),Pf;Au()}e=Og(t,e,i)}else t=c.treeContext,Ze=yi(_.nextSibling),En=e,ge=!0,La=null,Si=!1,t!==null&&xm(e,t),e=su(e,r),e.flags|=134221824;return e}return t=sa(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function gs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function If(t,e,i,r,l){return Tr(e),i=vf(t,e,i,r,void 0,l),r=Sf(),t!==null&&!dn?(xf(t,e,l),da(t,e,l)):(ge&&r&&Bl(e),e.flags|=1,vn(t,e,i,l),e.child)}function zg(t,e,i,r,l,c){return Tr(e),e.updateQueue=null,i=Bm(e,r,i,l),Im(t),r=Sf(),t!==null&&!dn?(xf(t,e,c),da(t,e,c)):(ge&&r&&Bl(e),e.flags|=1,vn(t,e,i,c),e.child)}function Pg(t,e,i,r,l){if(Tr(e),e.stateNode===null){var c=ss,_=i.contextType;typeof _=="object"&&_!==null&&(c=wn(_)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Of,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},uf(e),_=i.contextType,c.context=typeof _=="object"&&_!==null?wn(_):ss,c.state=e.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Lf(e,i,_,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Of.enqueueReplaceState(c,c.state,null),No(e,r,c,l),Uo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,I=Ur(i,E);c.props=I;var j=c.context,rt=i.contextType;_=ss,typeof rt=="object"&&rt!==null&&(_=wn(rt));var mt=i.getDerivedStateFromProps;rt=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==_)&&Mg(e,c,r,_),Ia=!1;var Y=e.memoizedState;c.state=Y,No(e,r,c,l),Uo(),j=e.memoizedState,E||Y!==j||Ia?(typeof mt=="function"&&(Lf(e,i,mt,r),j=e.memoizedState),(I=Ia||yg(e,i,I,r,Y,j,_))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=j),c.props=r,c.state=j,c.context=_,r=I):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,cf(t,e),_=e.memoizedProps,rt=Ur(i,_),c.props=rt,mt=e.pendingProps,Y=c.context,j=i.contextType,I=ss,typeof j=="object"&&j!==null&&(I=wn(j)),E=i.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==mt||Y!==I)&&Mg(e,c,r,I),Ia=!1,Y=e.memoizedState,c.state=Y,No(e,r,c,l),Uo();var et=e.memoizedState;_!==mt||Y!==et||Ia||t!==null&&t.dependencies!==null&&Gl(t.dependencies)?(typeof E=="function"&&(Lf(e,i,E,r),et=e.memoizedState),(rt=Ia||yg(e,i,rt,r,Y,et,I)||t!==null&&t.dependencies!==null&&Gl(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,et,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,et,I)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=et),c.props=r,c.state=et,c.context=I,r=rt):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,gs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=wr(e,t.child,null,l),e.child=wr(e,null,i,l)):vn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=da(t,e,l),t}function Ig(t,e,i,r){return yr(),e.flags|=256,vn(t,e,i,r),e.child}var Bf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ff(t){return{baseLanes:t,cachePool:Am()}}function Hf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=oi),t}function Bg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),_&&(l=!0,e.flags&=-129),_=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(l?Ga(e):Va(),(t=Ze)?(t=s_(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,En=e,Ze=null)):t=null,t===null)throw Oa(e);return Fd(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Va(),l=e.mode,c=ou({mode:"hidden",children:c},l),r=xr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Ff(i),r.childLanes=Hf(t,_,i),e.memoizedState=Bf,Io(null,r)):(Ga(e),Gf(e,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return Px(t,e,c,_,r,I,E,i)}return l?(Va(),l=r.fallback,c=e.mode,E=t.child,I=E.sibling,r=sa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=sa(I,l):(l=xr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Io(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Ff(i):(c=l.cachePool,c!==null?(E=cn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Am(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Hf(t,_,i),e.memoizedState=Bf,Io(t.child,r)):(Ga(e),i=t.child,t=i.sibling,i=sa(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(_=e.deletions,_===null?(e.deletions=[t],e.flags|=16):_.push(t)),e.child=i,e.memoizedState=null,i)}function Gf(t,e){return e=ou({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ou(t,e){return t=qn(22,t,null,e),t.lanes=0,t}function lu(t,e,i){return wr(e,t.child,null,i),t=Gf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Px(t,e,i,r,l,c,_,E){if(i)return e.flags&256?(Ga(e),e.flags&=-257,lu(t,e,E)):e.memoizedState!==null?(Va(),e.child=t.child,e.flags|=128,null):(Va(),c=l.fallback,_=e.mode,l=ou({mode:"visible",children:l.children},_),c=xr(c,_,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,wr(e,t.child,null,E),l=e.child,l.memoizedState=Ff(E),l.childLanes=Hf(t,r,E),e.memoizedState=Bf,Io(null,l));if(Ga(e),Fd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,bo({value:l,source:null,stack:null})),lu(t,e,E)}if(dn||Er(t,e,E,!1),r=(E&t.childLanes)!==0,dn||r){if(Ha.current!==null)return lu(t,e,E);if(r=Ye,r!==null&&(l=Q(r,E),l!==0&&l!==_.retryLane))throw _.retryLane=l,Sr(t,l),Qn(r,t,l),Pf;return Bd(c)||Au(),lu(t,e,E)}return Bd(c)?(e.flags|=192,e.child=t.child,null):(t=_.treeContext,Ze=yi(c.nextSibling),En=e,ge=!0,La=null,Si=!1,t!==null&&xm(e,t),e=Gf(e,l.children),e.flags|=134221824,e)}function Fg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Hl(t.return,e,i)}function Hg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&jl(i)===null&&(e=t),t=t.sibling}return e}function uu(t,e,i,r,l,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(_.isBackwards=e,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=c)}function Vf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Xf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var _=Un.current;if(e.flags&128)return Lo(e,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,e.flags|=128):_&=1,Lo(e,_),l==="backwards"&&t!==null?(Vf(t),vn(t,e,r,i),Vf(t)):vn(t,e,r,i),r=ge?To:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fg(t,i,e);else if(t.tag===19)Fg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Vf(e)),uu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&jl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}uu(e,!0,i,null,c,r);break;case"together":uu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),uu(e,!1,l,i,c,r)}return e.child}function Gg(t,e,i){var r=e.pendingProps;return za(e,e.type,r.value),vn(t,e,r.children,i),e.child}function da(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),qa|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Er(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=sa(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=sa(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function kf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Gl(t)))}function Ix(t,e,i){switch(e.tag){case 3:at(e,e.stateNode.containerInfo),za(e,cn,t.memoizedState.cache),yr();break;case 27:case 5:yt(e);break;case 4:at(e,e.stateNode.containerInfo);break;case 10:za(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,mf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(e),e.flags|=128,null;r=Er(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Bg(t,e,i):(Ga(e),t=da(t,e,i),t!==null?t.sibling:null)}Ga(e);break;case 19:if(e.flags&128)return Xf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Er(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Xf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Lo(e,Un.current),r)break;return null;case 22:return e.lanes=0,Ng(t,e,i,e.pendingProps);case 24:za(e,cn,t.memoizedState.cache)}return da(t,e,i)}function Vg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)dn=!0;else{if(!kf(t,i)&&(e.flags&128)===0)return dn=!1,Ix(t,e,i);dn=(t.flags&131072)!==0}else dn=!1,ge&&(e.flags&1048576)!==0&&Sm(e,To,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Rr(e.elementType),e.type=t,typeof t=="function")Qc(t)?(r=Ur(t,r),e.tag=1,e=Pg(null,e,t,r,i)):(e.tag=0,e=If(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===H){e.tag=11,e=wg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Dg(null,e,t,r,i);break t}else if(l===it){e.tag=10,e.type=t,e=Gg(null,e,i);break t}}throw e=It(t)||t,Error(s(306,e,""))}}return e;case 0:return If(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ur(r,e.pendingProps),Pg(t,e,r,l,i);case 3:t:{if(at(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,cf(t,e),No(e,r,null,i);var _=e.memoizedState;if(r=_.cache,za(e,cn,r),r!==c.cache&&af(e,[cn],i,!0),Uo(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Ig(t,e,r,i);break t}else if(r!==l){l=gi(Error(s(424)),e),bo(l),e=Ig(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=yi(t.firstChild),En=e,ge=!0,La=null,Si=!0,i=Nm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(yr(),r===l){e=da(t,e,i);break t}vn(t,e,r,i)}e=e.child}return e;case 26:return gs(t,e),t===null?(i=h_(e.type,null,e.pendingProps,null))?e.memoizedState=i:ge||(e.stateNode=q0(e.type,e.pendingProps,O.current,e)):e.memoizedState=h_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return yt(e),t===null&&ge&&(r=e.stateNode=u_(e.type,e.pendingProps,O.current),En=e,Si=!0,l=Ze,Qa(e.type)?(Hd=l,Ze=yi(r.firstChild)):Ze=l),vn(t,e,e.pendingProps.children,i),gs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ge&&((l=r=Ze)&&(r=Uy(r,e.type,e.pendingProps,Si),r!==null?(e.stateNode=r,En=e,Ze=yi(r.firstChild),Si=!1,l=!0):l=!1),l||Oa(e)),yt(e),l=e.type,c=e.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,Ud(l,c)?r=null:_!==null&&Ud(l,_)&&(e.flags|=32),e.memoizedState!==null&&(l=vf(t,e,Ax,null,null,i),Os._currentValue=l),gs(t,e),vn(t,e,r,i),e.child;case 6:return t===null&&ge&&((t=i=Ze)&&(i=Ny(i,e.pendingProps,Si),i!==null?(e.stateNode=i,En=e,Ze=null,t=!0):t=!1),t||Oa(e)),null;case 13:return Bg(t,e,i);case 4:return at(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=wr(e,null,r,i):vn(t,e,r,i),e.child;case 11:return wg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,gs(t,e),vn(t,e,r,i),e.child;case 8:return vn(t,e,e.pendingProps.children,i),e.child;case 12:return vn(t,e,e.pendingProps.children,i),e.child;case 10:return Gg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Tr(e),l=wn(l),r=r(l),e.flags|=1,vn(t,e,r,i),e.child;case 14:return Dg(t,e,e.type,e.pendingProps,i);case 15:return Ug(t,e,e.type,e.pendingProps,i);case 19:return Xf(t,e,i);case 31:return zx(t,e,i);case 22:return Ng(t,e,i,e.pendingProps);case 24:return Tr(e),r=wn(cn),t===null?(l=of(),l===null&&(l=Ye,c=rf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},uf(e),za(e,cn,l)):((t.lanes&i)!==0&&(cf(t,e),No(e,null,null,i),Uo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),za(e,cn,r)):(r=c.cache,za(e,cn,r),r!==l.cache&&af(e,[cn],i,!0))),vn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:ge&&Bl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:gs(t,e),vn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ha(t){t.flags|=4}function Yf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?__(e,r):__(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(E0())t.flags|=8192;else throw Cr=Yl,lf}else t.flags&=-16777217}function Xg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!v_(e))if(E0())t.flags|=8192;else throw Cr=Yl,lf}function cu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?yl():536870912,t.lanes|=e,ys|=e)}function Bo(t,e){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function je(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Bx(t,e,i){var r=e.pendingProps;switch($c(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(e),null;case 1:return je(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ua(cn),vt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(us(e)?ha(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ef())),je(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ha(e),c!==null?(je(e),Xg(e,c)):(je(e),Yf(e,l,null,r,i))):c?c!==t.memoizedState?(ha(e),je(e),Xg(e,c)):(je(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(e),je(e),Yf(e,l,t,r,i)),null;case 27:if(_t(e),i=O.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}t=_e.current,us(e)?ym(e):(t=u_(l,r,i),e.stateNode=t,ha(e))}return je(e),e.subtreeFlags&=-33554433,null;case 5:if(_t(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}if(c=_e.current,us(e))ym(e);else{var _=jo(O.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}c[Lt]=e,c[Ft]=r;t:for(_=e.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===e)break t;for(;_.sibling===null;){if(_.return===null||_.return===e)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}e.stateNode=c;t:switch(Ln(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(e)}}return je(e),e.subtreeFlags&=-33554433,Yf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=O.current,us(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=En,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Lt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||V0(t.nodeValue,i)),t||Oa(e,!0)}else t=jo(t).createTextNode(r),t[Lt]=e,e.stateNode=t}return je(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=us(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),t=!1}else i=ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ai(e),e):(ai(e),null);if((e.flags&128)!==0)throw Error(s(558))}return je(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),l=!1}else l=ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ai(e),e):(ai(e),null)}return ai(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),cu(e,e.updateQueue),je(e),null);case 4:return vt(),t===null&&Ad(e.stateNode.containerInfo),e.flags|=67108864,je(e),null;case 10:return ua(e.type),je(e),null;case 19:if(gf(e),r=e.memoizedState,r===null)return je(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Bo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=jl(t),c!==null){for(e.flags|=128,Bo(r,!1),t=c.updateQueue,e.updateQueue=t,cu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)gm(i,t),i=i.sibling;return Lo(e,Un.current&1|2),ge&&oa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&G()>Mu&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304)}else{if(!l)if(t=jl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,cu(e,t),Bo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ge)return je(e),null}else 2*G()-r.renderingStartTime>Mu&&i!==536870912&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=Un.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ge?Lo(e,c):(i=c,Tt(Dn,e),Tt(Un,i),Pn===null&&(Pn=e)),ge&&oa(e,r.treeForkCount),t}return je(e),null;case 22:case 23:return ai(e),pf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(je(e),e.subtreeFlags&6&&(e.flags|=8192)):je(e),i=e.updateQueue,i!==null&&cu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Jt(Ar),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ua(cn),je(e),null;case 25:return null;case 30:return e.flags|=33554432,je(e),null}throw Error(s(156,e.tag))}function Fx(t,e){switch($c(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ua(cn),vt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return _t(e),null;case 31:if(e.memoizedState!==null){if(ai(e),e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ai(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return vt(),null;case 10:return ua(e.type),null;case 22:case 23:return ai(e),pf(),t!==null&&Jt(Ar),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ua(cn),null;case 25:return null;default:return null}}function kg(t,e){switch($c(e),e.tag){case 3:ua(cn),vt();break;case 26:case 27:case 5:_t(e);break;case 4:vt();break;case 31:e.memoizedState!==null&&ai(e);break;case 13:ai(e);break;case 19:gf(e);break;case 10:ua(e.type);break;case 22:case 23:ai(e),pf(),t!==null&&Jt(Ar);break;case 24:ua(cn)}}function Fo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,_=i.inst;r=c(),_.destroy=r}i=i.next}while(i!==l)}}catch(E){Pe(e,e.return,E)}}function Xa(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,l=e;var I=i,j=E;try{j()}catch(rt){Pe(l,I,rt)}}}r=r.next}while(r!==c)}}catch(rt){Pe(e,e.return,rt)}}function Yg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Om(e,i)}catch(r){Pe(t,t.return,r)}}}function qg(t,e,i){i.props=Ur(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Pe(t,e,r)}}function Xi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=aa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=$0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);p(t.child,!1,wy,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Pe(t,e,E)}}function Nn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Pe(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Pe(t,e,l)}else i.current=null}function fu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)r_(t.stateNode,e[i])}function Wg(t){for(var e=t.return;e!==null&&(Wf(e)&&r_(t.stateNode,e.stateNode),!qf(e));)e=e.return}function Ho(t){for(var e=t.return;e!==null&&(Wf(e)&&Dy(t.stateNode,e.stateNode),!qf(e));)e=e.return}function qf(t){return t.tag===5||t.tag===3||t.tag===27}function Wf(t){return t&&t.tag===7&&t.stateNode!==null}function Zf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Pe(t,t.return,l)}}function jf(t,e,i){try{var r=t.stateNode;fy(r,t.type,i,e),r[Ft]=e}catch(l){Pe(t,t.return,l)}}function Zg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function Qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Zg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Hi)),fu(t,r),De=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Kf(t,e,i,r),t=t.sibling;t!==null;)Kf(t,e,i,r),t=t.sibling}function du(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),fu(t,r),De=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(du(t,e,i,r),t=t.sibling;t!==null;)du(t,e,i,r),t=t.sibling}function jg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Ln(e,r,i),e[Lt]=t,e[Ft]=i}catch(c){Pe(t,t.return,c)}}var hu=!1,ri=null;function Qg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(hu=!0)}var ki=null;function Kg(){var t=ki;return ki=null,t}var Wn=0;function _s(t,e,i,r,l){return Wn=0,Jg(t.child,e,i,r,l)}function Jg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var E=Od(_);r.push(E),E.view&&(c=!0)}else c||Od(_).view&&(c=!0);hu=!0,K0(_,Wn===0?e:e+"_"+Wn,i),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Jg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Yi(t,e){for(;t!==null;)t.tag===5?J0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Yi(t.child,e)),t=t.sibling}function pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ra(e.default,e.share),e!=="none"&&(_s(t,i,e,null,!1)||Yi(t.child,!1))}t=t.sibling}}function Jf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=aa(r,i),c=ra(r.default,i.paired?r.share:r.enter);c!=="none"?_s(t,l,c,null,!1)?(pu(t),i.paired||e||bs(t,r.onEnter)):Yi(t.child,!1):pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jf(t,e),t=t.sibling;else pu(t)}function $f(t){if(ri!==null&&ri.size!==0){var e=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ra(i.default,i.share);if(c!=="none"&&(_s(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,bs(t,i.onShare)):Yi(t.child,!1)),e.delete(r),e.size===0)break}}}$f(t)}t=t.sibling}}}function td(t){if(t.tag===30){var e=t.memoizedProps,i=aa(e,t.stateNode),r=ri!==null?ri.get(i):void 0,l=ra(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(_s(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ri.delete(i),bs(t,e.onShare)):bs(t,e.onExit):Yi(t.child,!1)),ri!==null&&$f(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)td(t),t=t.sibling;else ri!==null&&$f(t)}function $g(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=aa(e,t.stateNode);e=ra(e.default,e.update),t.flags&=-5,e!=="none"&&_s(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}function ed(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Yi(t.child,!1))}ed(t)}t=t.sibling}}function mu(t){if(t.tag===30)t.stateNode.paired=null,Yi(t.child,!1),ed(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mu(t),t=t.sibling;else ed(t)}function t0(t){for(t=t.child;t!==null;)t.tag===30?Yi(t.child,!1):(t.subtreeFlags&33554432)!==0&&t0(t),t=t.sibling}function nd(t,e,i,r,l,c,_){for(var E=!1;e!==null;){if(e.tag===5){var I=e.stateNode;if(c!==null&&Wn<c.length){var j=c[Wn],rt=Od(I);(j.view||rt.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(rt.clip)mt=!0;else{mt=j.rect;var Y=rt.rect;mt=mt.y!==Y.y||mt.x!==Y.x||mt.height!==Y.height||mt.width!==Y.width}mt&&(t.flags|=4),rt.abs?rt=!j.abs:(j=j.rect,rt=rt.rect,rt=j.height!==rt.height||j.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&K0(I,Wn===0?i:i+"_"+Wn,l),E&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(I,Wn===0?r:r+"_"+Wn,e.memoizedProps)),Wn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&_?t.flags|=e.flags&32:nd(t,e.child,i,r,l,c,_)&&(E=!0));e=e.sibling}return E}function e0(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=aa(i,r),c=ra(i.default,i.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Wn=0,l=nd(r,E,l,l,c,_,!1),(t.flags&4)!==0&&l&&bs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&e0(t);t=t.sibling}}var Tn=!1,Le=!1,qi=!1,id=!1,n0=typeof WeakSet=="function"?WeakSet:Set,bn=null,Wi=!1,Go=!1,gu=!1,ad=!1;function Hx(t,e,i){if(t=t.containerInfo,wd=zs,t=sm(t),Xc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var E=0,I=-1,j=-1,rt=0,mt=0,Y=t,et=null;e:for(;;){for(var Bt;Y!==r||c!==0&&Y.nodeType!==3||(I=E+c),Y!==_||l!==0&&Y.nodeType!==3||(j=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(Bt=Y.firstChild)!==null;)et=Y,Y=Bt;for(;;){if(Y===t)break e;if(et===r&&++rt===c&&(I=E),et===_&&++mt===l&&(j=E),(Bt=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=Bt}r=I===-1||j===-1?null:{start:I,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Dd={focusedElem:t,selectionRange:r},zs=!1,i=(i&335544064)===i,bn=e,e=i?9270:1024;bn!==null;){if(t=bn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&td(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Qg(t),_u(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&td(r),_u(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Qg(t),_u(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,bn=r):(i&&$g(t),_u(i))}}ri=null}function _u(t){for(;bn!==null;){var e=bn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var _=Ur(e.type,l);i=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Pe(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Id(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Id(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=aa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ra(l.default,l.update),l!=="none"&&_s(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,bn=r;break}bn=e.return}}function i0(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Zi(t,i),r&4&&Fo(5,i);break;case 1:if(Zi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(_){Pe(i,i.return,_)}else{var l=Ur(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Pe(i,i.return,_)}}r&64&&Yg(i),r&512&&Xi(i,i.return);break;case 3:if(Zi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Om(t,e)}catch(_){Pe(i,i.return,_)}}break;case 27:e===null&&r&4&&jg(i);case 26:case 5:Zi(t,i),e===null&&r&4&&Zf(i),r&512&&Xi(i,i.return);break;case 12:Zi(t,i);break;case 31:Zi(t,i),r&4&&o0(t,i);break;case 13:Zi(t,i),r&4&&l0(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Jx.bind(null,i),Ly(t,i))));break;case 22:if(r=i.memoizedState!==null||Tn,!r){var c=e!==null&&e.memoizedState!==null||Le;e=Tn,l=Le,Tn=r,(Le=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ci(t,i,r)):Zi(t,i),Tn=e,Le=l}break;case 30:Zi(t,i),r&512&&Xi(i,i.return);break;case 7:r&512&&Xi(i,i.return);default:Zi(t,i)}}function rd(t,e){for(t=t.child;t!==null;)a0(t,e),t=t.sibling}function a0(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){Pe(t,t.return,I)}sd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,De=!0}catch(I){Pe(t,t.return,I)}break;case 18:try{var E=t.stateNode;e?Q0(E,!0):Q0(t.stateNode,!1)}catch(I){Pe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&rd(t,e);break;default:rd(t,e)}}function sd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:a0(i,r);break t;case 22:i.memoizedState===null&&sd(i,r);break t;default:sd(i,r)}}t=t.sibling}}function r0(t){var e=t.alternate;e!==null&&(t.alternate=null,r0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Se(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function Ai(t,e,i){for(i=i.child;i!==null;)s0(t,e,i),i=i.sibling}function s0(t,e,i){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(ve,i)}catch{}switch(i.tag){case 26:Le||Nn(i,e),Ai(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Le&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Le||Nn(i,e),Ho(i);var r=$e,l=Zn;Qa(i.type)&&($e=i.stateNode,Zn=!1),Ai(t,e,i),c_(i.stateNode,i.type,i.memoizedProps),$e=r,Zn=l;break;case 5:Le||Nn(i,e),Ho(i);case 6:if(i.tag===6&&Ho(i),r=$e,l=Zn,$e=null,Ai(t,e,i),$e=r,Zn=l,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),De=!0}catch(c){Pe(i,e,c)}else try{$e.removeChild(i.stateNode),De=!0}catch(c){Pe(i,e,c)}break;case 18:$e!==null&&(Zn?(t=$e,j0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ps(t)):j0($e,i.stateNode));break;case 4:r=$e,l=Zn,$e=i.stateNode.containerInfo,Zn=!0,Ai(t,e,i),$e=r,Zn=l;break;case 0:case 11:case 14:case 15:Xa(2,i,e),Le||Xa(4,i,e),Ai(t,e,i);break;case 1:Le||(Nn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&qg(i,e,r)),Ai(t,e,i);break;case 21:Ai(t,e,i);break;case 22:Le=(r=Le)||i.memoizedState!==null,Ai(t,e,i),Le=r;break;case 30:Nn(i,e),Ai(t,e,i);break;case 7:Le||Nn(i,e),Ai(t,e,i);break;default:Ai(t,e,i)}}function o0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ps(t)}catch(i){Pe(e,e.return,i)}}}function l0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ps(t)}catch(i){Pe(e,e.return,i)}}function Gx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new n0),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new n0),e;default:throw Error(s(435,t.tag))}}function vu(t,e){var i=Gx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=$x.bind(null,t,r);r.then(l,l)}})}function Gn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],_=t,E=e,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(Qa(I.type)){$e=I.stateNode,Zn=!1;break t}break;case 5:$e=I.stateNode,Zn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if($e===null)throw Error(s(160));s0(_,E,c),$e=null,Zn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)u0(e,t,i),e=e.sibling}var Ri=null;function u0(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Gn(e,t,i),Vn(t),l&4&&(Xa(3,t,t.return),Fo(3,t),Xa(5,t,t.return));break;case 1:Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),l&64&&Tn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Ri,Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Tn)t.stateNode=q0(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[We]||r[Lt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Ln(r,e,i),r[Lt]=t,Qe(r),e=r;break t;case"link":if(c=g_("link","href",l).get(e+(i.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(_,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;case"meta":if(c=g_("meta","content",l).get(e+(i.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(_,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Lt]=t,Qe(r),e=r}t.stateNode=e}else Tn||kd(c,t.type,t.stateNode);else t.stateNode=m_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Le||e.parentNode.removeChild(e)):l.count--,i===null?Tn||kd(c,t.type,t.stateNode):m_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&jf(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),r!==null&&l&4&&jf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=qi,qi=!1,Gn(e,t,i),qi=c,Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),t.flags&32){e=t.stateNode;try{$r(e,""),De=!0}catch(rt){Pe(t,t.return,rt)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,jf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(id=!0);break;case 6:if(Gn(e,t,i),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,De=!0}catch(rt){Pe(t,t.return,rt)}}break;case 3:if(De=!1,Lu=null,c=Ri,Ri=Qo(e.containerInfo),Gn(e,t,i),Ri=c,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ps(e.containerInfo)}catch(rt){Pe(t,t.return,rt)}id&&(id=!1,c0(t)),De=!1;break;case 4:l=qi,qi=Tn,r=Dp(),c=Ri,Ri=Qo(t.stateNode.containerInfo),Gn(e,t,i),Vn(t),Ri=c,De&&Go&&(gu=!0),De=r,qi=l;break;case 12:Gn(e,t,i),Vn(t);break;case 31:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 13:Gn(e,t,i),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(yu=G()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var E=Tn,I=Le,j=qi;Tn=E||c,qi=j||c,Le=I||_,Gn(e,t,i),Le=I,qi=j,Tn=E,Vn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||_||Tn||Le||(e=_||Le,i=Tn,r=Le,Tn=c||Tn,Le=e,ka(t,2),Tn=i,Le=r),!c&&qi||rd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,vu(t,i))));break;case 19:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 30:l&512&&(Le||r===null||Nn(r,r.return)),l=Dp(),c=Go,_=(i&335544064)===i,E=t.memoizedProps,Go=_&&ra(E.default,E.update)!=="none",Gn(e,t,i),Vn(t),_&&r!==null&&De&&(t.flags|=4),Go=c,De=l;break;case 21:break;case 7:l&512&&(Le||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(e,t,i),Vn(t)}}function Vn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(Zg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Wf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(qf(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,I=Qf(t);du(t,I,E,_);break;case 5:var j=i.stateNode;i.flags&32&&($r(j,""),i.flags&=-33);var rt=Qf(t);du(t,rt,j,_);break;case 3:case 4:var mt=i.stateNode.containerInfo,Y=Qf(t);Kf(t,Y,mt,_);break;default:throw Error(s(161))}}catch(et){Pe(t,t.return,et)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function c0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;c0(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,zs=!0,e.reset(),zs=!1),t=t.sibling}}function vs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)f0(e,t),e=e.sibling;else e0(e)}function f0(t,e){var i=t.alternate;if(i===null)Jf(t,!1);else switch(t.tag){case 3:if(ad=Wi=!1,Kg(),vs(e,t),!Wi&&!gu){if(t=ki,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];J0(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ad=!0}ki=null;break;case 5:vs(e,t);break;case 4:r=Wi,Wi=!1,vs(e,t),Wi&&(gu=!0),Wi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Jf(t,!1):vs(e,t));break;case 30:r=Wi,l=Kg(),Wi=!1,vs(e,t),Wi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;e=aa(c,_),_=aa(i.memoizedProps,_);var E=ra(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Wn=0,e=nd(t,i,e,_,E,c,!0),Wn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(bs(t,t.memoizedProps.onUpdate),ki=l):l!==null&&(l.push.apply(l,ki),ki=l),Wi=(t.flags&32)!==0?!0:r;break;default:vs(e,t)}}function Zi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)i0(t,e.alternate,e),e=e.sibling}function ka(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Xa(4,i,i.return),ka(i,r);break;case 1:Nn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&qg(i,i.return,l),ka(i,r);break;case 27:(r&2)!==0&&c_(i.stateNode,i.type,i.memoizedProps);case 5:Nn(i,i.return),i.tag!==5&&i.tag!==27||Ho(i),ka(i,r);break;case 6:Ho(i);break;case 26:Nn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Le||l.parentNode.removeChild(l),ka(i,r);break;case 22:i.memoizedState===null&&ka(i,r);break;case 30:Nn(i,i.return),ka(i,r);break;case 7:Nn(i,i.return);default:ka(i,r)}t=t.sibling}}function Ci(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,_=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ci(l,c,i),Fo(4,c);break;case 1:if(Ci(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){Pe(r,r.return,rt)}if(r=c,l=r.updateQueue,l!==null){var I=r.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Lm(j[l],I)}catch(rt){Pe(r,r.return,rt)}}E&&_&64&&Yg(c),Xi(c,c.return);break;case 27:(i&2)!==0&&jg(c);case 5:c.tag!==5&&c.tag!==27||Wg(c),Ci(l,c,i),E&&r===null&&_&4&&Zf(c),Xi(c,c.return);break;case 6:Wg(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Tn||kd(Qo(I.ownerDocument),c.type,I),Ci(l,c,i),E&&r===null&&_&4&&Zf(c),Xi(c,c.return);break;case 12:Ci(l,c,i);break;case 31:Ci(l,c,i),E&&_&4&&o0(l,c);break;case 13:Ci(l,c,i),E&&_&4&&l0(l,c);break;case 22:c.memoizedState===null&&Ci(l,c,i),Xi(c,c.return);break;case 30:Ci(l,c,i),Xi(c,c.return);break;case 7:Xi(c,c.return);default:Ci(l,c,i)}e=e.sibling}}function od(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ao(i))}function ld(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ao(t))}function xi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)d0(t,e,i,r),e=e.sibling;else l&&t0(e)}function d0(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&mu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:xi(t,e,i,r),c&2048&&Fo(9,e);break;case 1:xi(t,e,i,r);break;case 3:xi(t,e,i,r),l&&ad&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Ao(c)));break;case 12:if(c&2048){xi(t,e,i,r),c=e.stateNode;try{var _=e.memoizedProps,E=_.id,I=_.onPostCommit;typeof I=="function"&&I(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Pe(e,e.return,j)}}else xi(t,e,i,r);break;case 31:xi(t,e,i,r);break;case 13:xi(t,e,i,r);break;case 23:break;case 22:_=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&mu(E),_._visibility&2?xi(t,e,i,r):Vo(t,e)):(l&&E!==null&&E.memoizedState!==null&&mu(e),_._visibility&2?xi(t,e,i,r):(_._visibility|=2,Ss(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&od(E,e);break;case 24:xi(t,e,i,r),c&2048&&ld(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Yi(c.child,!0),Yi(e.child,!0))),xi(t,e,i,r);break;default:xi(t,e,i,r)}}function Ss(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,_=e,E=i,I=r,j=_.flags;switch(_.tag){case 0:case 11:case 15:Ss(c,_,E,I,l),Fo(8,_);break;case 23:break;case 22:var rt=_.stateNode;_.memoizedState!==null?rt._visibility&2?Ss(c,_,E,I,l):Vo(c,_):(rt._visibility|=2,Ss(c,_,E,I,l)),l&&j&2048&&od(_.alternate,_);break;case 24:Ss(c,_,E,I,l),l&&j&2048&&ld(_.alternate,_);break;default:Ss(c,_,E,I,l)}e=e.sibling}}function Vo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Vo(i,r),l&2048&&od(r.alternate,r);break;case 24:Vo(i,r),l&2048&&ld(r.alternate,r);break;default:Vo(i,r)}e=e.sibling}}var Nr=8192;function Lr(t,e,i){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)h0(t,e,i),t=t.sibling}function h0(t,e,i){switch(t.tag){case 26:Lr(t,e,i),t.flags&Nr&&(t.memoizedState!==null?Wy(i,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&x_(i,t)));break;case 5:Lr(t,e,i),t.flags&Nr&&(t=t.stateNode,(e&335544128)===e&&x_(i,t));break;case 3:case 4:var r=Ri;Ri=Qo(t.stateNode.containerInfo),Lr(t,e,i),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Lr(t,e,i),Nr=r):Lr(t,e,i));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ri===null&&(ri=new Map),ri.set(r,l)}Lr(t,e,i);break;default:Lr(t,e,i)}}function p0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,g0(r,t)}p0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)m0(t),t=t.sibling}function m0(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Su(t)):Xo(t);break;default:Xo(t)}}function Su(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,g0(r,t)}p0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Xa(8,e,e.return),Su(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Su(e));break;default:Su(e)}t=t.sibling}}function g0(t,e){for(;bn!==null;){var i=bn;switch(i.tag){case 0:case 11:case 15:Xa(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ao(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,bn=r;else t:for(i=t;bn!==null;){r=bn;var l=r.sibling,c=r.return;if(r0(r),r===i){bn=null;break t}if(l!==null){l.return=c,bn=l;break t}bn=c}}}var Vx={getCacheForType:function(t){var e=wn(cn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return wn(cn).controller.signal}},Xx=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ye=null,xe=null,Ee=0,ze=0,si=null,Ya=!1,xs=!1,ud=!1,pa=0,nn=0,qa=0,Or=0,xu=0,oi=0,ys=0,ko=null,jn=null,cd=!1,yu=0,_0=0,Mu=1/0,Eu=null,Wa=null,tn=0,wi=null,zr=null,ji=0,fd=0,dd=null,v0=null,Ms=null,Es=null,Ts=null,Yo=0,Tu=null;function li(){return(Ne&2)!==0&&Ee!==0?Ee&-Ee:Ct.T!==null?Md():K()}function S0(){if(oi===0)if((Ee&536870912)===0||ge){var t=Ve;Ve<<=1,(Ve&3932160)===0&&(Ve=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function bs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=$0(aa(t.memoizedProps,i))),Es===null&&(Es=[]),Es.push(e.bind(null,r))}}function Qn(t,e,i){(t===Ye&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(As(t,0),Za(t,Ee,oi,!1)),gr(t,i),((Ne&2)===0||t!==Ye)&&(t===Ye&&((Ne&2)===0&&(Or|=i),nn===4&&Za(t,Ee,oi,!1)),Qi(t))}function x0(t,e,i){if((Ne&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Fi(t,e),l=r?qx(t,e):pd(t,e,!0),c=r;do{if(l===0){xs&&!r&&Za(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!kx(i)){l=pd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){e=_;t:{var E=t;l=ko;var I=E.current.memoizedState.isDehydrated;if(I&&(As(E,_).flags|=256),_=pd(E,_,!1),_!==2&&_!==6){if(ud&&!I){E.errorRecoveryDisabledLanes|=c,Or|=c,l=4;break t}c=jn,jn=l,c!==null&&(jn===null?jn=c:jn.push.apply(jn,c))}l=_}if(c=!1,l!==2)continue}}if(l===1){As(t,0),Za(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Za(r,e,oi,!Ya);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=yu+300-G(),10<l)){if(Za(r,e,oi,!Ya),hi(r,0,!0)!==0)break t;ji=e,r.timeoutHandle=Ld(y0.bind(null,r,i,jn,Eu,cd,e,oi,Or,ys,Ya,c,"Throttled",-0,0),l);break t}y0(r,i,jn,Eu,cd,e,oi,Or,ys,Ya,c,null,-0,0)}}break}while(!0);Qi(t)}function y0(t,e,i,r,l,c,_,E,I,j,rt,mt,Y,et){t.timeoutHandle=-1;var Bt=e.subtreeFlags,jt=(c&335544064)===c;if(mt=null,(jt||Bt&8192||(Bt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},ri=null,h0(e,c,mt),jt&&(Bt=mt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=$o.bind(Bt),jt.finished.then(Bt,Bt))),Bt=(c&62914560)===c?yu-G():(c&4194048)===c?_0-G():0,Bt=Zy(mt,Bt),Bt!==null)){ji=c,t.cancelPendingCommit=Bt(w0.bind(null,t,e,c,i,r,l,_,E,I,j,rt,mt,null,Y,et)),Za(t,c,_,!j);return}w0(t,e,c,i,r,l,_,E,I,j,rt,mt)}function kx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Za(t,e,i,r){e=mr(t,e),e&=~xu,e&=~Or,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-yn(l),_=1<<c;r[c]=-1,l&=~_}i!==0&&Ml(t,i,e)}function bu(){return(Ne&6)===0?(qo(0),!1):!0}function hd(){if(xe!==null){if(ze===0)var t=xe.return;else t=xe,la=Mr=null,yf(t),ds=null,wo=0,t=xe;for(;t!==null;)kg(t.alternate,t),t=t.return;xe=null}}function As(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,py(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ji=0,hd(),Ye=t,xe=i=sa(t.current,null),Ee=e,ze=0,si=null,Ya=!1,xs=Fi(t,e),ud=!1,ys=oi=xu=Or=qa=nn=0,jn=ko=null,cd=!1,pa=mr(t,e),Ll(),i}function M0(t,e){de=null,Ct.H=au,e===fs||e===kl?(e=wm(),ze=3):e===lf?(e=wm(),ze=4):ze=e===Pf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,si=e,xe===null&&(nn=1,ru(t,gi(e,t.current)))}function E0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?Pn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Pn:!1}function T0(){var t=Ct.H;return Ct.H=au,t===null?au:t}function b0(){var t=Ct.A;return Ct.A=Vx,t}function Au(){nn=4,Ya||(Ee&4194048)!==Ee&&Dn.current!==null||(xs=!0),(qa&134217727)===0&&(Or&134217727)===0||Ye===null||Za(Ye,Ee,oi,!1)}function pd(t,e,i){var r=Ne;Ne|=2;var l=T0(),c=b0();(Ye!==t||Ee!==e)&&(Eu=null,As(t,e)),e=!1;var _=nn;t:do try{if(ze!==0&&xe!==null){var E=xe,I=si;switch(ze){case 8:hd(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(e=!0);var j=ze;if(ze=0,si=null,Rs(t,E,I,j),i&&xs){_=0;break t}break;default:j=ze,ze=0,si=null,Rs(t,E,I,j)}}Yx(),_=nn;break}catch(rt){M0(t,rt)}while(!0);return e&&t.shellSuspendCounter++,la=Mr=null,Ne=r,Ct.H=l,Ct.A=c,xe===null&&(Ye=null,Ee=0,Ll()),_}function Yx(){for(;xe!==null;)A0(xe)}function qx(t,e){var i=Ne;Ne|=2;var r=T0(),l=b0();Ye!==t||Ee!==e?(Eu=null,Mu=G()+500,As(t,e)):xs=Fi(t,e);t:do try{if(ze!==0&&xe!==null){e=xe;var c=si;e:switch(ze){case 1:ze=0,si=null,Rs(t,e,c,1);break;case 2:case 9:if(Rm(c)){ze=0,si=null,R0(e);break}e=function(){ze!==2&&ze!==9||Ye!==t||(ze=7),Qi(t)},c.then(e,e);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Rm(c)?(ze=0,si=null,R0(e)):(ze=0,si=null,Rs(t,e,c,7));break;case 5:var _=null;switch(xe.tag){case 26:_=xe.memoizedState;case 5:case 27:var E=xe;if(_?v_(_):E.stateNode.complete){ze=0,si=null;var I=E.sibling;if(I!==null)xe=I;else{var j=E.return;j!==null?(xe=j,Ru(j)):xe=null}break e}}ze=0,si=null,Rs(t,e,c,5);break;case 6:ze=0,si=null,Rs(t,e,c,6);break;case 8:hd(),nn=6;break t;default:throw Error(s(462))}}Wx();break}catch(rt){M0(t,rt)}while(!0);return la=Mr=null,Ct.H=r,Ct.A=l,Ne=i,xe!==null?0:(Ye=null,Ee=0,Ll(),nn)}function Wx(){for(;xe!==null&&!Ot();)A0(xe)}function A0(t){var e=Vg(t.alternate,t,pa);t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function R0(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=zg(i,e,e.pendingProps,e.type,void 0,Ee);break;case 11:e=zg(i,e,e.pendingProps,e.type.render,e.ref,Ee);break;case 5:yf(e);var r=e;r===En&&(ge?(Fl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Fl(r),ge=!0));default:kg(i,e),e=xe=gm(e,pa),e=Vg(i,e,pa)}t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function Rs(t,e,i,r){la=Mr=null,yf(e),ds=null,wo=0;var l=e.return;try{if(Ox(t,l,e,i,Ee)){nn=1,ru(t,gi(i,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;nn=1,ru(t,gi(i,t.current)),xe=null;return}e.flags&32768?(ge||r===1?t=!0:xs||(Ee&536870912)!==0?t=!1:(Ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),C0(e,t)):Ru(e)}function Ru(t){var e=t;do{if((e.flags&32768)!==0){C0(e,Ya);return}t=e.return;var i=Bx(e.alternate,e,pa);if(i!==null){xe=i;return}if(e=e.sibling,e!==null){xe=e;return}xe=e=t}while(e!==null);nn===0&&(nn=5)}function C0(t,e){do{var i=Fx(t.alternate,t);if(i!==null){i.flags&=32767,xe=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){xe=t;return}xe=t=i}while(t!==null);nn=6,xe=null}function w0(t,e,i,r,l,c,_,E,I,j,rt,mt){t.cancelPendingCommit=null;do Cu();while(tn!==0);if((Ne&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ye&&(xe=Ye=null,Ee=0),zr=e,wi=t,ji=i,dd=l,v0=r,Zx(t,e,i,_,E,I,mt)}}function Zx(t,e,i,r,l,c,_){var E=e.lanes|e.childLanes;if(fd=E,E|=Zc,bc(t,i,E,r,l,c),Es=null,(i&335544064)===i?(Ts=Mx(t),r=10262):(Ts=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ty(Ut,function(){return vd(),null})):(t.callbackNode=null,t.callbackPriority=0),hu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,l=Nt.p,Nt.p=2,c=Ne,Ne|=4;try{Hx(t,e,i)}finally{Ne=c,Nt.p=l,Ct.T=r}}tn=1,hu?Ms=xy(_,t.containerInfo,Ts,md,gd,Qx,_d,vd,jx):(md(),gd(),_d())}function jx(t){if(tn!==0){var e=wi.onRecoverableError;e(t,{componentStack:null})}}function Qx(){tn===3&&(tn=0,f0(zr,wi),tn=4)}function md(){if(tn===1){tn=0;var t=wi,e=zr,i=ji,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var l=Nt.p;Nt.p=2;var c=Ne;Ne|=4;try{Go=gu=!1,u0(e,t,i),i=Dd;var _=sm(t.containerInfo),E=i.focusedElem,I=i.selectionRange;if(_!==E&&E&&E.ownerDocument&&rm(E.ownerDocument.documentElement,E)){if(I!==null&&Xc(E)){var j=I.start,rt=I.end;if(rt===void 0&&(rt=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(rt,E.value.length);else{var mt=E.ownerDocument||document,Y=mt&&mt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),Bt=E.textContent.length,jt=Math.min(I.start,Bt),he=I.end===void 0?jt:Math.min(I.end,Bt);!et.extend&&jt>he&&(_=he,he=jt,jt=_);var Z=am(E,jt),X=am(E,he);if(Z&&X&&(et.rangeCount!==1||et.anchorNode!==Z.node||et.anchorOffset!==Z.offset||et.focusNode!==X.node||et.focusOffset!==X.offset)){var $=mt.createRange();$.setStart(Z.node,Z.offset),et.removeAllRanges(),jt>he?(et.addRange($),et.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),et.addRange($))}}}}for(mt=[],et=E;et=et.parentNode;)et.nodeType===1&&mt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var pt=mt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}zs=!!wd,Dd=wd=null}finally{Ne=c,Nt.p=l,Ct.T=r}}t.current=e,tn=2}}function gd(){if(tn===2){tn=0;var t=wi,e=zr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Ct.T,Ct.T=null;var r=Nt.p;Nt.p=2;var l=Ne;Ne|=4;try{i0(t,e.alternate,e)}finally{Ne=l,Nt.p=r,Ct.T=i}}tn=3}}function _d(){if(tn===4||tn===3){tn=0;var t=Ms;Ms=null,se();var e=wi,i=zr,r=ji,l=v0,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?tn=5:(tn=0,zr=wi=null,D0(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Wa=null),lt(r),i=i.stateNode,Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(ve,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Ct.T,c=Nt.p,Nt.p=2,Ct.T=null;try{for(var _=e.onRecoverableError,E=0;E<l.length;E++){var I=l[E];_(I.value,{componentStack:I.stack})}}finally{Ct.T=i,Nt.p=c}}if(l=Es,_=Ts,Ts=null,l!==null&&(Es=null,_===null&&(_=[]),t!==null))for(I=0;I<l.length;I++)i=(0,l[I])(_),i!==void 0&&t.finished.finally(i);(ji&3)!==0&&Cu(),Qi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Tu?Yo++:(Yo=0,Tu=e):(Yo=0,Tu=null),qo(0)}}function D0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ao(e)))}function Cu(){return Ms!==null&&(Ms.skipTransition(),Ms=null),md(),gd(),_d(),vd()}function vd(){if(tn!==5)return!1;var t=wi,e=fd;fd=0;var i=lt(ji),r=Ct.T,l=Nt.p;try{Nt.p=32>i?32:i,Ct.T=null,i=dd,dd=null;var c=wi,_=ji;if(tn=0,zr=wi=null,ji=0,(Ne&6)!==0)throw Error(s(331));var E=Ne;if(Ne|=4,m0(c.current),d0(c,c.current,_,i),Ne=E,qo(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(ve,c)}catch{}return!0}finally{Nt.p=l,Ct.T=r,D0(t,e)}}function U0(t,e,i){e=gi(i,e),e=zf(t.stateNode,e,2),t=Fa(t,e,2),t!==null&&(gr(t,2),Qi(t))}function Pe(t,e,i){if(t.tag===3)U0(t,t,i);else for(;e!==null;){if(e.tag===3){U0(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wa===null||!Wa.has(r))){t=gi(i,t),i=Rg(2),r=Fa(e,i,2),r!==null&&(Cg(i,r,e,t),gr(r,2),Qi(r));break}}e=e.return}}function Sd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Xx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ud=!0,l.add(i),t=Kx.bind(null,t,e,i),e.then(t,t))}function Kx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ye===t&&(Ee&i)===i&&((nn===4||nn===3&&(Ee&62914560)===Ee&&300>G()-yu)&&(Ne&2)===0?As(t,0):xu|=i,ys===Ee&&(ys=0)),Qi(t)}function N0(t,e){e===0&&(e=yl()),t=Sr(t,e),t!==null&&(gr(t,e),Qi(t))}function Jx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),N0(t,i)}function $x(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),N0(t,i)}function ty(t,e){return Et(t,e)}var Cs=null,ws=null,xd=!1,wu=!1,yd=!1,ja=0;function Qi(t){t!==ws&&t.next===null&&(ws===null?Cs=ws=t:ws=ws.next=t),wu=!0,xd||(xd=!0,ny())}function qo(t,e){if(!yd&&wu){yd=!0;do for(var i=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var _=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-yn(42|t)+1)-1,c&=l&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,P0(r,c))}else c=Ee,c=hi(r,r===Ye?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Fi(r,c)||(i=!0,P0(r,c));r=r.next}while(i);yd=!1}}function ey(){L0()}function L0(){wu=xd=!1;var t=0;ja!==0&&hy()&&(t=ja);for(var e=G(),i=null,r=Cs;r!==null;){var l=r.next,c=O0(r,e);c===0?(r.next=null,i===null?Cs=l:i.next=l,l===null&&(ws=i)):(i=r,(t!==0||(c&3)!==0)&&(wu=!0)),r=l}tn!==0&&tn!==5||qo(t),ja!==0&&(ja=0)}function O0(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-yn(c),E=1<<_,I=l[_];I===-1?((E&i)===0||(E&r)!==0)&&(l[_]=Ca(E,e)):I<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ye,i=Ee,i=hi(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Fi(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&$t(r),lt(i)){case 2:case 8:i=ht;break;case 32:i=Ut;break;case 268435456:i=oe;break;default:i=Ut}return r=z0.bind(null,t),i=Et(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&$t(r),t.callbackPriority=2,t.callbackNode=null,2}function z0(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Cu()&&t.callbackNode!==i)return null;var r=Ee;return r=hi(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(x0(t,r,e),O0(t,G()),t.callbackNode!=null&&t.callbackNode===i?z0.bind(null,t):null)}function P0(t,e){if(Cu())return null;x0(t,e,!0)}function ny(){my(function(){(Ne&6)!==0?Et(ct,ey):L0()})}function Md(){if(ja===0){var t=br;t===0&&(t=Ke,Ke<<=1,(Ke&261888)===0&&(Ke=256)),ja=t}return ja}function I0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function iy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=I0((l[Ft]||null).action),_=r.submitter;_&&(e=(e=_[Ft]||null)?I0(e.formAction):_.getAttribute("formAction"),e!==null&&(c=e,_=null));var E=new wl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var I=new FormData(l,_);Df(i,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(l,_),Df(i,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Ed=0;Ed<Wc.length;Ed++){var Td=Wc[Ed],ay=Td.toLowerCase(),ry=Td[0].toUpperCase()+Td.slice(1);bi(ay,"on"+ry)}bi(um,"onAnimationEnd"),bi(cm,"onAnimationIteration"),bi(fm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(px,"onTransitionRun"),bi(mx,"onTransitionStart"),bi(gx,"onTransitionCancel"),bi(dm,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function B0(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var _=r.length-1;0<=_;_--){var E=r[_],I=E.instance,j=E.currentTarget;if(E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(rt){Nl(rt)}l.currentTarget=null,c=I}else for(_=0;_<r.length;_++){if(E=r[_],I=E.instance,j=E.currentTarget,E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(rt){Nl(rt)}l.currentTarget=null,c=I}}}}function ye(t,e){var i=e[le];i===void 0&&(i=e[le]=new Set);var r=t+"__bubble";i.has(r)||(F0(e,t,2,!1),i.add(r))}function bd(t,e,i){var r=0;e&&(r|=4),F0(i,t,r,e)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Ad(t){if(!t[Du]){t[Du]=!0,wa.forEach(function(i){i!=="selectionchange"&&(sy.has(i)||bd(i,!1,t),bd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Du]||(e[Du]=!0,bd("selectionchange",!1,e))}}function F0(t,e,i,r){switch(C_(e)){case 2:var l=Jy;break;case 8:l=$y;break;default:l=qd}i=l.bind(null,e,i,t),l=void 0,!Lc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Rd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===l)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;E!==null;){if(_=Kt(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=c=_;continue t}E=E.parentNode}}r=r.return}Fp(function(){var j=c,rt=Uc(i),mt=[];t:{var Y=hm.get(t);if(Y!==void 0){var et=wl,Bt=t;switch(t){case"keypress":if(Rl(i)===0)break t;case"keydown":case"keyup":et=kS;break;case"focusin":Bt="focus",et=Ic;break;case"focusout":Bt="blur",et=Ic;break;case"beforeblur":case"afterblur":et=Ic;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Vp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=NS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=jS;break;case um:case cm:case fm:et=zS;break;case dm:et=KS;break;case"scroll":case"scrollend":et=DS;break;case"wheel":et=$S;break;case"copy":case"cut":case"paste":et=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=kp;break;case"submit":et=WS;break;case"toggle":case"beforetoggle":et=ex}var jt=(e&4)!==0,he=!jt&&(t==="scroll"||t==="scrollend"),Z=jt?Y!==null?Y+"Capture":null:Y;jt=[];for(var X=j,$;X!==null;){var pt=X;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Z===null||(pt=mo(X,Z),pt!=null&&jt.push(Zo(X,pt,$))),he)break;X=X.return}0<jt.length&&(Y=new et(Y,Bt,null,i,rt),mt.push({event:Y,listeners:jt}))}}if((e&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&i!==Dc&&(Bt=i.relatedTarget||i.fromElement)&&(Kt(Bt)||Bt[ie]))break t;(Y||et)&&(Bt=rt.window===rt?rt:(et=rt.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=i.relatedTarget||i.toElement,Y=j,et=et?Kt(et):null,et!==null&&(he=f(et),jt=et.tag,et!==he||jt!==5&&jt!==27&&jt!==6)&&(et=null)):(Y=null,et=j),Y!==et&&(jt=Vp,pt="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(jt=kp,pt="onPointerLeave",Z="onPointerEnter",X="pointer"),he=Y==null?Bt:Me(Y),$=et==null?Bt:Me(et),Bt=new jt(pt,X+"leave",Y,i,rt),Bt.target=he,Bt.relatedTarget=$,pt=null,Kt(rt)===j&&(jt=new jt(Z,X+"enter",et,i,rt),jt.target=$,jt.relatedTarget=he,pt=jt),he=pt,jt=Y&&et?B(Y,et,oy):null,Y!==null&&H0(mt,Bt,Y,jt,!1),et!==null&&he!==null&&H0(mt,he,et,jt,!0)))}t:{if(Y=j?Me(j):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var qt=Jp;else if(Qp(Y))if($p)qt=fx;else{qt=ux;var Te=lx}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&wc(j.elementType)&&(qt=Jp):qt=cx;if(qt&&(qt=qt(t,j))){Kp(mt,qt,i,rt);break t}Te&&Te(t,Y,j)}switch(Te=j?Me(j):window,t){case"focusin":(Qp(Te)||Te.contentEditable==="true")&&(is=Te,kc=j,Eo=null);break;case"focusout":Eo=kc=is=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,om(mt,i,rt);break;case"selectionchange":if(hx)break;case"keydown":case"keyup":om(mt,i,rt)}var te;if(Fc)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else ns?Zp(t,i)&&(ae="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ae="onCompositionStart");ae&&(Yp&&i.locale!=="ko"&&(ns||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&ns&&(te=Hp()):(Da=rt,Oc="value"in Da?Da.value:Da.textContent,ns=!0)),Te=Uu(j,ae),0<Te.length&&(ae=new Xp(ae,t,null,i,rt),mt.push({event:ae,listeners:Te}),te?ae.data=te:(te=jp(i),te!==null&&(ae.data=te)))),(te=ix?ax(t,i):rx(t,i))&&(ae=Uu(j,"onBeforeInput"),0<ae.length&&(Te=new Xp("onBeforeInput","beforeinput",null,i,rt),mt.push({event:Te,listeners:ae}),Te.data=te)),iy(mt,t,j,i,rt)}B0(mt,e)})}function Zo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Uu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=mo(t,i),l!=null&&r.unshift(Zo(t,l,c)),l=mo(t,e),l!=null&&r.push(Zo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function H0(t,e,i,r,l){for(var c=e._reactName,_=[];i!==null&&i!==r;){var E=i,I=E.alternate,j=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||j===null||(I=j,l?(j=mo(i,c),j!=null&&_.unshift(Zo(i,j,I))):l||(j=mo(i,c),j!=null&&_.push(Zo(i,j,I)))),i=i.return}_.length!==0&&t.push({event:e,listeners:_})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function G0(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function V0(t,e){return e=G0(e),G0(t)===e}function Ie(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||$r(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&$r(t,""+r);else return;break;case"className":Tl(t,"class",r);break;case"tabIndex":Tl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tl(t,i,r);break;case"style":Ip(t,r,c);return;case"data":if(e!=="object"){Tl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ie(t,e,"name",l.name,l,null),Ie(t,e,"formEncType",l.formEncType,l,null),Ie(t,e,"formMethod",l.formMethod,l,null),Ie(t,e,"formTarget",l.formTarget,l,null)):(Ie(t,e,"encType",l.encType,l,null),Ie(t,e,"method",l.method,l,null),Ie(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Hi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),El(t,"popover",r);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":El(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=CS.get(i)||i,El(t,i,r);else return}De=!0}function Cd(t,e,i,r,l,c){switch(i){case"style":Ip(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")$r(t,r);else if(typeof r=="number"||typeof r=="bigint")$r(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Ft]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}De=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):El(t,i,r)}return}De=!0}function Ln(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var _=i[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,c,_,i,null)}}l&&Ie(t,e,"srcSet",i.srcSet,i,null),r&&Ie(t,e,"src",i.src,i,null);return;case"input":ye("invalid",t);var E=c=_=l=null,I=null,j=null;for(r in i)if(i.hasOwnProperty(r)){var rt=i[r];if(rt!=null)switch(r){case"name":l=rt;break;case"type":_=rt;break;case"checked":I=rt;break;case"defaultChecked":j=rt;break;case"value":c=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,e));break;default:Ie(t,e,r,rt,i,null)}}Lp(t,c,E,I,j,_,l,!1);return;case"select":ye("invalid",t),r=_=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:Ie(t,e,l,E,i,null)}e=c,i=_,t.multiple=!!r,e!=null?Jr(t,!!r,e,!1):i!=null&&Jr(t,!!r,i,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(E=i[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ie(t,e,_,E,i,null)}zp(t,r,l,c);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(r=i[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,e,I,r,i,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)ye(Wo[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in i)if(i.hasOwnProperty(j)&&(r=i[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,j,r,i,null)}return;default:if(wc(e)){for(rt in i)i.hasOwnProperty(rt)&&(r=i[rt],r!==void 0&&Cd(t,e,rt,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ie(t,e,E,r,i,null))}var cy={};function fy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,_=null,E=null,I=null,j=null,rt=null;for(et in i){var mt=i[et];if(i.hasOwnProperty(et)&&mt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":I=mt;default:r.hasOwnProperty(et)||Ie(t,e,et,null,r,mt)}}for(var Y in r){var et=r[Y];if(mt=i[Y],r.hasOwnProperty(Y)&&(et!=null||mt!=null))switch(Y){case"type":et!==mt&&(De=!0),c=et;break;case"name":et!==mt&&(De=!0),l=et;break;case"checked":et!==mt&&(De=!0),j=et;break;case"defaultChecked":et!==mt&&(De=!0),rt=et;break;case"value":et!==mt&&(De=!0),_=et;break;case"defaultValue":et!==mt&&(De=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:et!==mt&&Ie(t,e,Y,et,r,mt)}}Rc(t,_,E,I,j,rt,c,l);return;case"select":et=_=E=Y=null;for(c in i)if(I=i[c],i.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":et=I;default:r.hasOwnProperty(c)||Ie(t,e,c,null,r,I)}for(l in r)if(c=r[l],I=i[l],r.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(De=!0),Y=c;break;case"defaultValue":c!==I&&(De=!0),E=c;break;case"multiple":c!==I&&(De=!0),_=c;default:c!==I&&Ie(t,e,l,c,r,I)}e=E,i=_,r=et,Y!=null?Jr(t,!!i,Y,!1):!!r!=!!i&&(e!=null?Jr(t,!!i,e,!0):Jr(t,!!i,i?[]:"",!1));return;case"textarea":et=Y=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,e,E,null,r,l)}for(_ in r)if(l=r[_],c=i[_],r.hasOwnProperty(_)&&(l!=null||c!=null))switch(_){case"value":l!==c&&(De=!0),Y=l;break;case"defaultValue":l!==c&&(De=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ie(t,e,_,l,r,c)}Op(t,Y,et);return;case"option":for(var Bt in i)if(Y=i[Bt],i.hasOwnProperty(Bt)&&Y!=null&&!r.hasOwnProperty(Bt))switch(Bt){case"selected":t.selected=!1;break;default:Ie(t,e,Bt,null,r,Y)}for(I in r)if(Y=r[I],et=i[I],r.hasOwnProperty(I)&&Y!==et&&(Y!=null||et!=null))switch(I){case"selected":Y!==et&&(De=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ie(t,e,I,Y,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in i)Y=i[jt],i.hasOwnProperty(jt)&&Y!=null&&!r.hasOwnProperty(jt)&&Ie(t,e,jt,null,r,Y);for(j in r)if(Y=r[j],et=i[j],r.hasOwnProperty(j)&&Y!==et&&(Y!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,e));break;default:Ie(t,e,j,Y,r,et)}return;default:if(wc(e)){for(var he in i)Y=i[he],i.hasOwnProperty(he)&&Y!==void 0&&!r.hasOwnProperty(he)&&Cd(t,e,he,void 0,r,Y);for(rt in r)Y=r[rt],et=i[rt],!r.hasOwnProperty(rt)||Y===et||Y===void 0&&et===void 0||Cd(t,e,rt,Y,r,et);return}}for(var Z in i)Y=i[Z],i.hasOwnProperty(Z)&&Y!=null&&!r.hasOwnProperty(Z)&&Ie(t,e,Z,null,r,Y);for(mt in r)Y=r[mt],et=i[mt],!r.hasOwnProperty(mt)||Y===et||Y==null&&et==null||Ie(t,e,mt,Y,r,et)}function X0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,_=l.initiatorType,E=l.duration;if(c&&E&&X0(_)){for(_=0,E=l.responseEnd,r+=1;r<i.length;r++){var I=i[r],j=I.startTime;if(j>E)break;var rt=I.transferSize,mt=I.initiatorType;rt&&X0(mt)&&(I=I.responseEnd,_+=rt*(I<E?1:(E-j)/(I-j)))}if(--r,e+=8*(c+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var wd=null,Dd=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function k0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function q0(t,e,i,r){return i=jo(i).createElement(t),i[Lt]=r,i[Ft]=e,Ln(i,t,e),Qe(i),i}function Ud(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nd=null;function hy(){var t=window.event;return t&&t.type==="popstate"?t===Nd?!1:(Nd=t,!0):(Nd=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,W0=typeof Promise=="function"?Promise:void 0,Z0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,my=typeof queueMicrotask=="function"?queueMicrotask:typeof W0<"u"?function(t){return W0.resolve(null).then(t).catch(gy)}:Ld;function gy(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function j0(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ps(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Gd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Gd(i);for(var c=i.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[We]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=_}}else i==="body"&&Gd(t.ownerDocument.body);i=l}while(i);Ps(e)}function Q0(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function K0(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function J0(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function _y(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Od(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return _y(e,i,t)}function vy(t){return t.documentElement.clientHeight}function Sy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xy(t,e,i,r,l,c,_,E,I){var j=e.nodeType===9?e:e.ownerDocument;try{var rt=j.startViewTransition({update:function(){var Y=j.defaultView,et=Y.navigation&&Y.navigation.transition,Bt=j.fonts.status;r();var jt=[];if(Bt==="loaded"&&(vy(j),j.fonts.status==="loading"&&jt.push(j.fonts.ready)),Bt=jt.length,t!==null)for(var he=t.suspenseyImages,Z=0,X=0;X<he.length;X++){var $=he[X];if(!$.complete){var pt=$.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<Y.innerHeight&&pt.left<Y.innerWidth){if(Z+=S_($),Z>Ou){jt.length=Bt;break}$=new Promise(Sy.bind($)),jt.push($)}}}if(0<jt.length)return Y=Promise.race([Promise.all(jt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,Y]):Y).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:i});j.__reactViewTransition=rt;var mt=[];return rt.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var Bt=Y[et],jt=Bt.effect,he=jt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){mt.push(Bt),Bt=jt.getKeyframes();for(var Z=he=void 0,X=!0,$=0;$<Bt.length;$++){var pt=Bt[$],qt=pt.width;if(he===void 0)he=qt;else if(he!==qt){X=!1;break}if(qt=pt.height,Z===void 0)Z=qt;else if(Z!==qt){X=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}X&&he!==void 0&&Z!==void 0&&(jt.setKeyframes(Bt),X=getComputedStyle(jt.target,jt.pseudoElement),X.width!==he||X.height!==Z)&&(X=Bt[0],X.width=he,X.height=Z,X=Bt[Bt.length-1],X.width=he,X.height=Z,jt.setKeyframes(Bt))}}_()},function(Y){j.__reactViewTransition===rt&&(j.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&I(Y)}finally{r(),l(),_()}}),rt.finished.finally(function(){for(var Y=0;Y<mt.length;Y++)mt[Y].cancel();j.__reactViewTransition===rt&&(j.__reactViewTransition=null),E()}),rt}catch{return r(),l(),_(),null}}function Pr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Pr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:z({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Pr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $0(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(e_(c,t,e,i)===-1){var _=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(I){_.removeEventListener(t,e,i),typeof e=="function"?e.call(this,I):e.handleEvent(I)}),r!==null&&(l=_.removeEventListener.bind(_,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,yy,t,E,r)}this._eventListeners=c}};function yy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ui.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=e_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ds(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,My,t,i,l),r.splice(e,1),c!==null&&c()}};function My(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function t_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function e_(t,e,i,r){if(t.length===0)return-1;r=t_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&t_(c.optionsOrUseCapture)===r)return l}return-1}ui.prototype.dispatchEvent=function(t){var e=S(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ui.prototype.focus=function(t){p(this._fragmentFiber.child,!0,n_,t,void 0,void 0)};function n_(t,e){return t.tag===6?!1:(t=y(t),Oy(t,e))}ui.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,zd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!n_(e[i],t);i--);};function zd(t,e){return e.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=jo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Ey,t,void 0,void 0))};function Ey(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ty,t,void 0,void 0)};function Ty(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,by,t,void 0,void 0);for(var i=e=0;i<Di.length;i++){var r=Di[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[e++]=r}Di.length=e}};function by(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Di=[],Pd=!1;function Ay(t,e,i){Di.push({fragmentInstance:t,observer:e,instance:i}),Pd||(Pd=!0,zy(function(){Pd=!1;var r=Di;Di=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ry,t,void 0,void 0),t};function Ry(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var e=S(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var e=S(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,zd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cy(t,e,i,r,l){var c=Kt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=S(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,V),e===null?e=!1:(p(e,!0,U,c,i),c=v,v=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,V),e===null?e=!1:(p(e,!0,D,c,r),c=v,L=v=null,e=c!==null)),e):!1}function i_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,zd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=T(this._fragmentFiber);if(r=i?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),i_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),i_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function wy(t,e){return t=y(t),a_(t,e),!1}function a_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function r_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var _=0,E=0;E<Di.length;E++){var I=Di[E];(I.fragmentInstance!==e||I.observer!==c||I.instance!==t)&&(Di[_++]=I)}Di.length=_,c.observe(t)}),a_(t,e))}function Dy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ay(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Id(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Id(i),Se(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Uy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[We])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function Ny(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=yi(t.nextSibling),t===null))return null;return t}function s_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=yi(t.nextSibling),t===null))return null;return t}function Bd(t){return t.data==="$?"||t.data==="$~"}function Fd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ly(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Hd=null;function o_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return yi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function l_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Oy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function zy(t){Z0(function(){Z0(function(e){return t(e)})})}function u_(t,e,i){switch(e=jo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function c_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ie(t,e,r,null,cy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Hi&&(t.onclick=null),Se(t)}function Gd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Se(t)}var Mi=new Map,f_=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ma=Nt.d;Nt.d={f:Py,r:Iy,D:By,C:Fy,L:Hy,m:Gy,X:Xy,S:Vy,M:ky};function Py(){var t=ma.f(),e=bu();return t||e}function Iy(t){var e=Je(t);e!==null&&e.tag===5&&e.type==="form"?hg(e):ma.r(t)}var Us=typeof document>"u"?null:document;function d_(t,e,i){var r=Us;if(r&&typeof e=="string"&&e){var l=pi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),f_.has(l)||(f_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Ln(e,"link",t),Qe(e),r.head.appendChild(e)))}}function By(t){ma.D(t),d_("dns-prefetch",t,null)}function Fy(t,e){ma.C(t,e),d_("preconnect",t,e)}function Hy(t,e,i){ma.L(t,e,i);var r=Us;if(r&&t&&e){var l='link[rel="preload"][as="'+pi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+pi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+pi(i.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var c=l;switch(e){case"style":c=Ns(t);break;case"script":c=Ls(t)}if(!(Mi.has(c)||(t=z({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Mi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Ko(c))||e==="script"&&r.querySelector(Jo(c))))){var _=r.createElement("link");Ln(_,"link",t),e==="style"&&(_[Xe]=!0,_.onload=_.onerror=function(){zn(_)}),Qe(_),r.head.appendChild(_)}}}function Gy(t,e){ma.m(t,e);var i=Us;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+pi(r)+'"][href="'+pi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ls(t)}if(!Mi.has(c)&&(t=z({rel:"modulepreload",href:t},e),Mi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Jo(c)))return}r=i.createElement("link"),Ln(r,"link",t),Qe(r),i.head.appendChild(r)}}}function Vy(t,e,i){ma.S(t,e,i);var r=Us;if(r&&t){var l=Mn(r).hoistableStyles,c=Ns(t);e=e||"default";var _=l.get(c);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(Ko(c)))E.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Mi.get(c))&&Vd(t,i);var I=_=r.createElement("link");Qe(I),Ln(I,"link",t),I._p=new Promise(function(j,rt){I.onload=j,I.onerror=rt}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Nu(_,e,r)}_={type:"stylesheet",instance:_,count:1,state:E},l.set(c,_)}}}function Xy(t,e){ma.X(t,e);var i=Us;if(i&&t){var r=Mn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0},e),(e=Mi.get(l))&&Xd(t,e),c=i.createElement("script"),Qe(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function ky(t,e){ma.M(t,e);var i=Us;if(i&&t){var r=Mn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0,type:"module"},e),(e=Mi.get(l))&&Xd(t,e),c=i.createElement("script"),Qe(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function h_(t,e,i,r){var l=(l=O.current)?Qo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ns(i.href),e=Mn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ns(i.href);var c=Mn(l).hoistableStyles,_=c.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=l.querySelector(Ko(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Mi.set(t,c)),Yy(l,t,c,_.state))),e&&r===null)throw Error(s(528,""));return _}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ls(i),e=Mn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+pi(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function p_(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function Yy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Xe]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Xe]=!0,e.onload=e.onerror=zn.bind(null,e),Ln(e,"link",i),Qe(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ls(t){return'[src="'+pi(t)+'"]'}function Jo(t){return"script[async]"+t}function m_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+pi(i.href)+'"]');if(r)return e.instance=r,Qe(r),r;var l=z({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Qe(r),Ln(r,"style",l),Nu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ns(i.href);var c=t.querySelector(Ko(l));if(c)return e.state.loading|=4,e.instance=c,Qe(c),c;r=p_(i),(l=Mi.get(l))&&Vd(r,l),c=(t.ownerDocument||t).createElement("link"),Qe(c);var _=c;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Ln(c,"link",r),e.state.loading|=4,Nu(c,i.precedence,t),e.instance=c;case"script":return c=Ls(i.src),(l=t.querySelector(Jo(c)))?(e.instance=l,Qe(l),l):(r=i,(l=Mi.get(c))&&(r=z({},i),Xd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Qe(l),Ln(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Nu(r,i.precedence,t));return e.instance}function Nu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Vd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Xd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Lu=null;function g_(t,e,i){if(Lu===null){var r=new Map,l=Lu=new Map;l.set(i,r)}else l=Lu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[We]||c[Lt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(e)||"";_=t+_;var E=r.get(_);E?E.push(c):r.set(_,[c])}}return r}function kd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function qy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function __(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function v_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function S_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function x_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=S_(e),t.suspenseyImages.push(e)),t=jy.bind(t),e.decode().then(t,t))}function Wy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ns(r.href),c=e.querySelector(Ko(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$o.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Qe(c);return}c=e.ownerDocument||e,r=p_(r),(l=Mi.get(l))&&Vd(r,l),c=c.createElement("link"),Qe(c);var _=c;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Ln(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=$o.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ou=0;function Zy(t,e){return t.stylesheets&&t.count===0&&Pu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ou===0&&(Ou=62500*dy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ou?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function y_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Pu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $o(){this.count--,y_(this)}function jy(){this.imgCount--,y_(this)}var zu=null;function Pu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zu=new Map,e.forEach(Qy,t),zu=null,$o.call(t))}function Qy(t,e){if(!(e.state.loading&4)){var i=zu.get(t);if(i)var r=i.get(null);else{i=new Map,zu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var _=l[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=e.instance,_=l.getAttribute("data-precedence"),c=i.get(_)||r,c===r&&i.set(null,l),i.set(_,l),this.count++,r=$o.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Os={$$typeof:it,Provider:null,Consumer:null,_currentValue:Re,_currentValue2:Re,_threadCount:0};function Ky(t,e,i,r,l,c,_,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function M_(t,e,i,r,l,c,_,E,I,j,rt,mt){return t=new Ky(t,e,i,_,I,j,rt,mt,E),e=1,c===!0&&(e|=24),c=qn(3,null,null,e),t.current=c,c.stateNode=t,e=rf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},uf(c),t}function E_(t){return t?(t=ss,t):ss}function T_(t,e,i,r,l,c){l=E_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ba(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Fa(t,r,e),i!==null&&(Qn(i,t,e),Do(i,t,e))}function b_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Yd(t,e){b_(t,e),(t=t.alternate)&&b_(t,e)}function A_(t){if(t.tag===13||t.tag===31){var e=Sr(t,67108864);e!==null&&Qn(e,t,67108864),Yd(t,67108864)}}function R_(t){if(t.tag===13||t.tag===31){var e=li();e=ot(e);var i=Sr(t,e);i!==null&&Qn(i,t,e),Yd(t,e)}}var zs=!0;function Jy(t,e,i,r){var l=Ct.T;Ct.T=null;var c=Nt.p;try{Nt.p=2,qd(t,e,i,r)}finally{Nt.p=c,Ct.T=l}}function $y(t,e,i,r){var l=Ct.T;Ct.T=null;var c=Nt.p;try{Nt.p=8,qd(t,e,i,r)}finally{Nt.p=c,Ct.T=l}}function qd(t,e,i,r){if(zs){var l=Wd(r);if(l===null)Rd(t,e,r,Iu,i),w_(t,r);else if(eM(l,t,e,i,r))r.stopPropagation();else if(w_(t,r),e&4&&-1<tM.indexOf(t)){for(;l!==null;){var c=Je(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=ei(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-yn(_);E.entanglements[1]|=I,_&=~I}Qi(c),(Ne&6)===0&&(Mu=G()+500,qo(0))}}break;case 31:case 13:E=Sr(c,2),E!==null&&Qn(E,c,2),bu(),Yd(c,2)}if(c=Wd(r),c===null&&Rd(t,e,r,Iu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Rd(t,e,r,null,i)}}function Wd(t){return t=Uc(t),Zd(t)}var Iu=null;function Zd(t){if(Iu=null,t=Kt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Iu=t,null}function C_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case ct:return 2;case ht:return 8;case Ut:case zt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var jd=!1,Ka=null,Ja=null,$a=null,tl=new Map,el=new Map,tr=[],tM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w_(t,e){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":tl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function nl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Je(e),e!==null&&A_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function eM(t,e,i,r,l){switch(e){case"focusin":return Ka=nl(Ka,t,e,i,r,l),!0;case"dragenter":return Ja=nl(Ja,t,e,i,r,l),!0;case"mouseover":return $a=nl($a,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return tl.set(c,nl(tl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,el.set(c,nl(el.get(c)||null,t,e,i,r,l)),!0}return!1}function D_(t){var e=Kt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,Rt(t.priority,function(){R_(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,Rt(t.priority,function(){R_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Wd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Dc=r,i.target.dispatchEvent(r),Dc=null}else return e=Je(i),e!==null&&A_(e),t.blockedOn=i,!1;e.shift()}return!0}function U_(t,e,i){Bu(t)&&i.delete(e)}function nM(){jd=!1,Ka!==null&&Bu(Ka)&&(Ka=null),Ja!==null&&Bu(Ja)&&(Ja=null),$a!==null&&Bu($a)&&($a=null),tl.forEach(U_),el.forEach(U_)}function Fu(t,e){t.blockedOn===e&&(t.blockedOn=null,jd||(jd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nM)))}var Hu=null;function N_(t){Hu!==t&&(Hu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Hu===t&&(Hu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Zd(r||i)===null)continue;break}var c=Je(i);c!==null&&(t.splice(e,3),e-=3,Df(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ps(t){function e(I){return Fu(I,t)}Ka!==null&&Fu(Ka,t),Ja!==null&&Fu(Ja,t),$a!==null&&Fu($a,t),tl.forEach(e),el.forEach(e);for(var i=0;i<tr.length;i++){var r=tr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<tr.length&&(i=tr[0],i.blockedOn===null);)D_(i),i.blockedOn===null&&tr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],_=l[Ft]||null;if(typeof c=="function")_||N_(i);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,_=c[Ft]||null)E=_.formAction;else if(Zd(l)!==null)continue}else E=_.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),N_(i)}}}function L_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Qd(t){this._internalRoot=t}Gu.prototype.render=Qd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=li();T_(i,r,t,e,null,null)},Gu.prototype.unmount=Qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;T_(t.current,2,null,t,null,null),bu(),e[ie]=null}};function Gu(t){this._internalRoot=t}Gu.prototype.unstable_scheduleHydration=function(t){if(t){var e=K();t={blockedOn:null,target:t,priority:e};for(var i=0;i<tr.length&&e!==0&&e<tr[i].priority;i++);tr.splice(i,0,t),i===0&&D_(t)}};var O_=n.version;if(O_!=="19.3.1")throw Error(s(527,O_,"19.3.1"));Nt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?x(t):null,t=t===null?null:t.stateNode,t};var iM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vu.isDisabled&&Vu.supportsFiber)try{ve=Vu.inject(iM),Ge=Vu}catch{}}return al.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Eg,c=Tg,_=bg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(_=e.onRecoverableError)),e=M_(t,1,!1,null,null,i,r,null,l,c,_,L_),t[ie]=e.current,Ad(t),new Qd(e)},al.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Eg,_=Tg,E=bg,I=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),e=M_(t,1,!0,e,i??null,r,l,I,c,_,E,L_),e.context=E_(null),i=e.current,r=li(),r=ot(r),l=Ba(r),l.callback=null,Fa(i,l,r),i=r,e.current.lanes=i,gr(e,i),Qi(e),t[ie]=e.current,Ad(t),new Gu(e)},al.version="19.3.1",al}var k_;function hM(){if(k_)return $d.exports;k_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),$d.exports=dM(),$d.exports}var pM=hM();function Y_(o){const n=window.innerWidth,a=window.innerHeight,s=n<760,u=s?n-24:n*.86,f=a*(s?.82:.84),h=Math.max(.25,o||1);let d=u,m=d/h;return m>f&&(m=f,d=m*h),{left:(n-d)/2,top:(a-m)/2,width:d,height:m}}function mM({selection:o,onCloseComplete:n}){const{photo:a,sourceRect:s}=o,u=Mt.useRef(null),f=Mt.useRef(null),h=Mt.useRef(null),d=Mt.useRef(null),m=Mt.useRef(document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:null),g=Mt.useRef(!1),[x,p]=Mt.useState(!1),[S,M]=Mt.useState(()=>Y_(a.aspectRatio));Mt.useEffect(()=>{const b=()=>{g.current||M(Y_(a.aspectRatio))};return window.addEventListener("resize",b),()=>window.removeEventListener("resize",b)},[a.aspectRatio]),Mt.useEffect(()=>{let b=!0;p(!1);const y=new Image;return y.src=a.urls.full,y.onload=()=>{b&&p(!0)},()=>{b=!1}},[a.urls.full]),Mt.useEffect(()=>{const b=u.current,y=f.current;if(!b||!y)return;const v=s.left-S.left,L=s.top-S.top,U=s.width/Math.max(1,S.width),D=s.height/Math.max(1,S.height);b.style.transition="none",b.style.transformOrigin="top left",b.style.transform=`translate3d(${v}px, ${L}px, 0) scale(${U}, ${D})`,b.style.boxShadow="0 6px 18px -8px rgba(20, 18, 15, 0.08)",y.style.opacity="0";let V=0;const B=requestAnimationFrame(()=>{V=requestAnimationFrame(()=>{b.style.transition="transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms cubic-bezier(0.22, 1, 0.36, 1)",b.style.transform="translate3d(0px, 0px, 0) scale(1, 1)",b.style.boxShadow="0 36px 96px -18px rgba(0, 0, 0, 0.55)",y.style.transition="opacity 360ms ease",y.style.opacity="1"})});return()=>{cancelAnimationFrame(B),cancelAnimationFrame(V)}},[a.id]);const T=Mt.useCallback(()=>{if(g.current)return;g.current=!0;const b=u.current,y=f.current;if(!b||!y){n();return}const v=document.querySelector(`[data-photo-id="${a.id}"]`),L=v?v.getBoundingClientRect():s,U=L.left-S.left,D=L.top-S.top,V=L.width/Math.max(1,S.width),B=L.height/Math.max(1,S.height);b.style.transition="transform 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease",b.style.transformOrigin="top left",b.style.transform=`translate3d(${U}px, ${D}px, 0) scale(${V}, ${B})`,b.style.boxShadow="0 4px 12px -6px rgba(20, 18, 15, 0.06)",y.style.transition="opacity 320ms ease",y.style.opacity="0",d.current=window.setTimeout(()=>{d.current=null,n()},365)},[n,a.id,s,S]);return Mt.useEffect(()=>{const b=v=>{var L;v.key==="Escape"?(v.preventDefault(),T()):v.key==="Tab"&&(v.preventDefault(),(L=h.current)==null||L.focus({preventScroll:!0}))},y=v=>{v.preventDefault()};return window.addEventListener("keydown",b),window.addEventListener("wheel",y,{passive:!1}),window.addEventListener("touchmove",y,{passive:!1}),()=>{window.removeEventListener("keydown",b),window.removeEventListener("wheel",y),window.removeEventListener("touchmove",y)}},[T]),Mt.useEffect(()=>{var b;return(b=h.current)==null||b.focus({preventScroll:!0}),()=>{d.current!==null&&window.clearTimeout(d.current);const y=m.current,v=y!=null&&y.isConnected?y:document.querySelector(`[data-photo-id="${a.id}"]`);v==null||v.focus({preventScroll:!0})}},[a.id]),ce.jsxs("div",{onClick:T,style:{position:"fixed",inset:0,zIndex:50,cursor:"zoom-out"},"aria-modal":"true","aria-label":`${a.month} 月照片预览`,role:"dialog",children:[ce.jsx("div",{ref:f,style:{position:"absolute",inset:0,backgroundColor:"rgba(18, 17, 15, 0.76)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)"}}),ce.jsxs("div",{ref:u,style:{position:"absolute",left:S.left,top:S.top,width:S.width,height:S.height,backgroundColor:"var(--surface)",overflow:"hidden",willChange:"transform"},children:[ce.jsx("img",{src:a.urls.wall,alt:"",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",userSelect:"none"}}),ce.jsx("img",{src:a.urls.full,alt:`${a.month} 月照片`,draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",opacity:x?1:0,transition:"opacity 220ms ease",userSelect:"none"}})]}),ce.jsx("button",{ref:h,type:"button",autoFocus:!0,"aria-label":"关闭照片预览",title:"关闭照片预览",onClick:b=>{b.stopPropagation(),T()},style:{position:"absolute",top:"calc(env(safe-area-inset-top, 0px) + 14px)",right:14,zIndex:2,width:44,height:44,display:"grid",placeItems:"center",borderRadius:"50%",border:"1px solid rgba(245, 244, 240, 0.24)",backgroundColor:"rgba(26, 25, 24, 0.42)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",color:"#F5F4F0"},children:ce.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:ce.jsx("path",{d:"M4 4L14 14M14 4L4 14",stroke:"currentColor",strokeWidth:"1.2"})})})]})}const gM=3;function vc(o,n,a){return Math.min(a,Math.max(n,o))}function _M(o,n){if(n.length<=1||o<=n[0].y)return 0;for(let a=0;a<n.length-1;a+=1){const s=n[a],u=n[a+1];if(u.y<=s.y||o>u.y)continue;const f=(o-s.y)/(u.y-s.y);return vc((a+f)/(n.length-1),0,1)}return 1}function vM(o,n){if(n.length===0)return 0;if(n.length===1)return n[0].y;const a=vc(o,0,1)*(n.length-1),s=Math.min(n.length-2,Math.floor(a)),u=a-s,f=n[s],h=n[s+1];return f.y+(h.y-f.y)*u}function SM(o,n,a){const[s,u]=Mt.useState(!1),[f,h]=Mt.useState(null),d=Mt.useRef(null),m=Mt.useRef(!1),g=Mt.useCallback(y=>{if(!o||y.button!==0)return;const v=y.currentTarget,L=v.closest("nav"),U=n();if(!L||U.length<2)return;window.scrollTo({top:window.scrollY,behavior:"auto"});const D=L.getBoundingClientRect(),V=v.getBoundingClientRect(),B=V.top+V.height/2,z=Math.min(0,D.top+V.height/2-B),F=Math.max(0,D.bottom-V.height/2-B),N=_M(window.scrollY,U),C=V.left+V.width/2,P=Math.max(V.width,V.height);d.current={pointerId:y.pointerId,startY:y.clientY,startProgress:N,stops:U,minOffset:z,maxOffset:F,upRatio:z<0?N/-z:0,downRatio:F>0?(1-N)/F:0,centerX:C,startCenterY:B,size:P,moved:!1},v.setPointerCapture(y.pointerId),h({centerX:C,centerY:B,size:P,month:null}),u(!0)},[o,n]),x=Mt.useCallback(y=>{const v=d.current;if(!v||v.pointerId!==y.pointerId)return;const L=y.clientY-v.startY;if(!v.moved&&Math.abs(L)<gM)return;y.preventDefault(),v.moved=!0;const U=vc(L,v.minOffset,v.maxOffset),D=U>=0?v.downRatio:v.upRatio,V=vc(v.startProgress+U*D,0,1),B=D>0?(V-v.startProgress)/D:0,z=vM(V,v.stops),F=window.scrollY;window.scrollTo({top:z,behavior:"auto"});const N=window.scrollY,C=N>=F?1:-1;h({centerX:v.centerX,centerY:v.startCenterY+B,size:v.size,month:a(N,C)})},[a]),p=Mt.useCallback(y=>{const v=d.current;!v||y&&v.pointerId!==y.pointerId||(d.current=null,u(!1),h(null),v.moved&&(m.current=!0,window.setTimeout(()=>{m.current=!1},140)))},[]),S=Mt.useCallback(y=>p(y),[p]),M=Mt.useCallback(y=>p(y),[p]),T=Mt.useCallback(()=>p(null),[p]),b=Mt.useCallback(()=>m.current?(m.current=!1,!0):!1,[]);return Mt.useEffect(()=>{const y=()=>M(null);return window.addEventListener("pointermove",x,{passive:!1}),window.addEventListener("pointerup",S),window.addEventListener("pointercancel",M),window.addEventListener("blur",y),()=>{window.removeEventListener("pointermove",x),window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",M),window.removeEventListener("blur",y)}},[M,x,S]),Mt.useEffect(()=>{o||T()},[T,o]),Mt.useEffect(()=>{if(!o)return;const y=()=>{var v;(v=d.current)!=null&&v.moved&&T()};return window.addEventListener("wheel",y,{passive:!0}),()=>window.removeEventListener("wheel",y)},[T,o]),Mt.useEffect(()=>()=>{d.current=null},[]),{dragging:s,position:f,cancel:T,onPointerDown:g,onPointerMove:x,onPointerUp:S,onPointerCancel:M,consumeClickSuppression:b}}const xM="./music/blood-orange-essex-honey.mp3",yM=15e3;function MM(){const o=Mt.useRef(null),n=Mt.useRef(null),a=Mt.useRef(null),s=Mt.useRef(!1),u=Mt.useRef(async()=>{}),[f,h]=Mt.useState(!1),[d,m]=Mt.useState(!1),[g,x]=Mt.useState(null),p=Mt.useCallback(()=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),x(null)},[]),S=Mt.useCallback((v,L=!1)=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),x(v),L||(n.current=window.setTimeout(()=>{x(null),n.current=null},3200))},[]),M=Mt.useCallback(()=>{var v;(v=a.current)==null||v.call(a)},[]),T=Mt.useCallback(()=>{M();const v=()=>{M(),u.current(!1)},L=()=>{document.removeEventListener("pointerdown",v,!0),document.removeEventListener("keydown",v,!0),a.current===L&&(a.current=null)};document.addEventListener("pointerdown",v,!0),document.addEventListener("keydown",v,!0),a.current=L},[M]);Mt.useEffect(()=>{let v=!0;const L=new Audio(xM);L.loop=!0,L.preload="auto",o.current=L;const U=()=>{v&&(h(!0),p(),M())},D=()=>{v&&h(!1)},V=()=>{v&&(s.current=!1,m(!1),h(!1),S("音乐加载失败，请点击播放按钮重试"))};return L.addEventListener("play",U),L.addEventListener("pause",D),L.addEventListener("error",V),()=>{v=!1,L.pause(),L.removeEventListener("play",U),L.removeEventListener("pause",D),L.removeEventListener("error",V),o.current=null}},[M,p,S]),Mt.useEffect(()=>()=>{n.current!==null&&window.clearTimeout(n.current),M()},[M]);const b=Mt.useCallback(async(v=!1)=>{const L=o.current;if(!L||!L.paused||s.current)return;s.current=!0,m(!0),p(),M();let U=null;try{L.error&&L.load(),await Promise.race([L.play(),new Promise((D,V)=>{U=window.setTimeout(()=>{V(new DOMException("Audio playback timed out","TimeoutError"))},yM)})])}catch(D){const V=D instanceof DOMException?D.name:"",B=V==="NotAllowedError";B&&v?(T(),S("点击页面任意位置开启音乐",!0)):V==="TimeoutError"?(L.pause(),L.load(),S("音乐加载超时，请再点一次播放")):S(B?"浏览器暂未允许播放，请再点一次":"音乐暂时无法播放，请点击播放按钮重试")}finally{U!==null&&window.clearTimeout(U),s.current=!1,m(!1)}},[T,M,p,S]);u.current=b;const y=Mt.useCallback(async()=>{const v=o.current;if(v&&!v.paused){v.pause();return}await b()},[b]);return{isPlaying:f,isLoading:d,notice:g,play:b,toggle:y}}function EM({mode:o,isLocal:n,months:a,activeMonth:s,onSelectMonth:u,getMonthStops:f,getMonthAtScroll:h,onFold:d,onOpenUpload:m,hasZoomedPhoto:g,registerMusicAutoPlay:x}){const p=o==="wall",S=o==="sphere",[M,T]=Mt.useState(()=>window.matchMedia("(max-width: 759px)").matches),b=SM(p&&!g,f,h),y=MM(),v=b.position?b.position.month??s:null;return Mt.useEffect(()=>(x(()=>y.play(!0)),()=>x(null)),[y.play,x]),Mt.useEffect(()=>{const L=window.matchMedia("(max-width: 759px)"),U=()=>T(L.matches);return L.addEventListener("change",U),()=>L.removeEventListener("change",U)},[]),ce.jsxs(ce.Fragment,{children:[ce.jsx("div",{inert:!p||g,"aria-hidden":!p||g,style:{position:"fixed",display:M?"none":"block",top:M?"calc(env(safe-area-inset-top, 0px) + 12px)":28,left:M?12:"clamp(22px, 4vw, 56px)",zIndex:30,pointerEvents:p&&!g?"auto":"none",opacity:p&&!g?1:0,transform:p?"translateY(0)":"translateY(-6px)",transition:"opacity 360ms ease, transform 360ms ease"},children:ce.jsx("button",{type:"button",onClick:d,title:"收拢回球体","aria-label":"收拢回球体",style:{minWidth:44,minHeight:44,fontFamily:"var(--font-serif)",fontSize:M?20:"clamp(22px, 2.2vw, 28px)",fontWeight:300,letterSpacing:M?"0.16em":"0.2em",color:"var(--ink)",lineHeight:1,textAlign:"left",padding:0},children:"2026"})}),ce.jsxs("div",{inert:g||!S&&!p,"aria-hidden":g||!S&&!p,style:{position:"fixed",top:M?"calc(env(safe-area-inset-top, 0px) + 12px)":26,right:M?12:"clamp(22px, 4vw, 56px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:M?8:10,opacity:g?0:1,pointerEvents:g?"none":"auto",transition:"opacity 260ms ease"},children:[p&&ce.jsx("button",{type:"button",onClick:d,title:"收拢回球体","aria-label":"收拢回球体",style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:"1px solid var(--hairline)",backgroundColor:"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",transition:"border-color 220ms ease, transform 220ms ease"},children:ce.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[ce.jsx("circle",{cx:"8",cy:"8",r:"5.5",stroke:"currentColor",strokeWidth:"1"}),ce.jsx("ellipse",{cx:"8",cy:"8",rx:"7",ry:"2.4",transform:"rotate(-18 8 8)",stroke:"currentColor",strokeWidth:"0.85",strokeOpacity:"0.6"})]})}),(S||p)&&ce.jsx("button",{type:"button","data-music-control":!0,"data-playing":y.isPlaying?"true":"false",onClick:()=>void y.toggle(),disabled:y.isLoading,title:y.isPlaying?"暂停音乐":"播放音乐","aria-label":y.isPlaying?"暂停音乐":"播放音乐","aria-pressed":y.isPlaying,style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:y.isPlaying?"1px solid rgba(26, 25, 24, 0.2)":"1px solid var(--hairline)",backgroundColor:y.isPlaying?"rgba(234, 232, 225, 0.94)":"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",color:"var(--ink)",opacity:y.isLoading?.55:1,cursor:y.isLoading?"wait":"pointer",transition:"border-color 220ms ease, background-color 220ms ease, opacity 220ms ease"},children:ce.jsx("svg",{width:"15",height:"15",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:y.isPlaying?ce.jsx("path",{d:"M5.25 3.5V12.5M10.75 3.5V12.5",stroke:"currentColor",strokeWidth:"1.4"}):ce.jsx("path",{d:"M5.25 3.4L12 8L5.25 12.6V3.4Z",fill:"currentColor"})})}),n&&(S||p)&&ce.jsx("button",{type:"button",onClick:m,title:"添加新照片","aria-label":"添加新照片",style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:"1px solid var(--hairline)",backgroundColor:"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",color:"var(--ink)",transition:"border-color 220ms ease, transform 220ms ease"},children:ce.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:ce.jsx("path",{d:"M7 1.5V12.5M1.5 7H12.5",stroke:"currentColor",strokeWidth:"1.05"})})}),y.notice&&(S||p)&&ce.jsx("span",{role:"status",style:{position:"absolute",top:"calc(100% + 10px)",right:0,width:"max-content",maxWidth:"min(270px, calc(100vw - 32px))",padding:"8px 12px",border:"1px solid var(--hairline)",borderRadius:6,backgroundColor:"rgba(245, 244, 240, 0.96)",color:"var(--ink)",fontSize:12,lineHeight:1.5,textAlign:"right",pointerEvents:"none"},children:y.notice})]}),ce.jsx("div",{style:{position:"fixed",bottom:M?"calc(env(safe-area-inset-bottom, 0px) + 22px)":26,left:"50%",transform:"translateX(-50%)",zIndex:20,pointerEvents:"none",opacity:S?1:0,transition:"opacity 300ms ease"},children:ce.jsx("span",{className:"whisper-cue",style:{display:"block",fontSize:12,letterSpacing:M?"0.12em":"0.24em",textTransform:"uppercase",color:M?"var(--ink)":"var(--muted)",fontWeight:M?400:300,whiteSpace:"nowrap"},children:M?"轻触或上滑展开":"click or scroll"})}),ce.jsx("nav",{inert:!p||g,"aria-hidden":!p||g,"aria-label":"月份导航",style:{position:"fixed",top:M?"50svh":"50%",left:M?6:"clamp(18px, 4vw, 52px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:M?0:4,padding:M?"2px":"10px 6px",borderRadius:999,border:"1px solid rgba(26, 25, 24, 0.18)",backgroundColor:"rgba(234, 232, 225, 0.98)",boxShadow:"0 4px 18px rgba(45, 40, 32, 0.10)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",opacity:p&&!g?1:0,transform:p?"translateY(-50%)":"translateY(calc(-50% + 8px))",pointerEvents:p&&!g?"auto":"none",transition:"opacity 360ms ease, transform 360ms ease",maxHeight:M?"calc(100svh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))":"calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))",overflowX:"hidden",overflowY:"hidden"},children:a.map(L=>{const U=s===L,D=U&&!b.dragging;return ce.jsx("button",{type:"button","data-month":L,"aria-current":U?"location":void 0,title:U?"按住拖动以滚动页面":`跳转到 ${L} 月`,onPointerDown:V=>{U&&b.onPointerDown(V)},onClick:()=>{b.consumeClickSuppression()||(b.cancel(),u(L))},style:{flexShrink:0,cursor:b.dragging&&U?"grabbing":U?"grab":"pointer",touchAction:U?"none":"auto",userSelect:"none",display:"grid",placeItems:"center",width:M?44:32,height:M?44:32,padding:0,border:0,borderRadius:"50%",background:D?"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)":"transparent",boxShadow:D?"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)":"none",backdropFilter:D?"blur(5px) saturate(108%) contrast(104%)":"none",WebkitBackdropFilter:D?"blur(5px) saturate(108%) contrast(104%)":"none",transform:D?`scale(${M?1.04:1.16})`:"scale(1)",fontSize:M?12:11,letterSpacing:"0.1em",color:U?"var(--ink)":"#625E58",opacity:b.dragging&&U?0:1,fontWeight:400,transition:b.dragging?"none":"color 200ms ease, background 200ms ease, box-shadow 200ms ease, transform 220ms ease"},children:L},L)})}),p&&!g&&b.position&&v&&ce.jsx("div",{"aria-hidden":"true","data-lens-drag":!0,style:{position:"fixed",left:b.position.centerX,top:b.position.centerY,zIndex:31,width:b.position.size,height:b.position.size,transform:"translate(-50%, -50%)",display:"grid",placeItems:"center",borderRadius:"50%",background:"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)",boxShadow:"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)",backdropFilter:"blur(5px) saturate(108%) contrast(104%)",WebkitBackdropFilter:"blur(5px) saturate(108%) contrast(104%)",color:"var(--ink)",fontSize:M?12:11,letterSpacing:"0.1em",lineHeight:1,userSelect:"none",pointerEvents:"none"},children:v})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="172",TM=0,q_=1,bM=2,qv=1,AM=2,ya=3,dr=0,Jn=1,$i=2,cr=0,to=1,W_=2,Z_=3,j_=4,RM=5,Yr=100,CM=101,wM=102,DM=103,UM=104,NM=200,LM=201,OM=202,zM=203,Lh=204,Oh=205,PM=206,IM=207,BM=208,FM=209,HM=210,GM=211,VM=212,XM=213,kM=214,zh=0,Ph=1,Ih=2,io=3,Bh=4,Fh=5,Hh=6,Gh=7,Wv=0,YM=1,qM=2,fr=0,WM=1,ZM=2,jM=3,QM=4,KM=5,JM=6,$M=7,Zv=300,ao=301,ro=302,Vh=303,Xh=304,Mc=306,kh=1e3,Wr=1001,Yh=1002,Ii=1003,tE=1004,Xu=1005,zi=1006,ih=1007,ur=1008,ba=1009,jv=1010,Qv=1011,pl=1012,yp=1013,jr=1014,Ma=1015,gl=1016,Mp=1017,Ep=1018,so=1020,Kv=35902,Jv=1021,$v=1022,Pi=1023,tS=1024,eS=1025,eo=1026,oo=1027,nS=1028,Tp=1029,iS=1030,bp=1031,Ap=1033,fc=33776,dc=33777,hc=33778,pc=33779,qh=35840,Wh=35841,Zh=35842,jh=35843,Qh=36196,Kh=37492,Jh=37496,$h=37808,tp=37809,ep=37810,np=37811,ip=37812,ap=37813,rp=37814,sp=37815,op=37816,lp=37817,up=37818,cp=37819,fp=37820,dp=37821,mc=36492,hp=36494,pp=36495,aS=36283,mp=36284,gp=36285,_p=36286,eE=3200,nE=3201,iE=0,aE=1,lr="",Kn="srgb",lo="srgb-linear",Sc="linear",Fe="srgb",Is=7680,Q_=519,rE=512,sE=513,oE=514,rS=515,lE=516,uE=517,cE=518,fE=519,K_=35044,J_="300 es",Ea=2e3,xc=2001;class co{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){if(this._listeners===void 0)return!1;const s=this._listeners;return s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){if(this._listeners===void 0)return;const u=this._listeners[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const s=this._listeners[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $_=1234567;const fl=Math.PI/180,ml=180/Math.PI;function fo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[n&255]+In[n>>8&255]+"-"+In[n>>16&15|64]+In[n>>24&255]+"-"+In[a&63|128]+In[a>>8&255]+"-"+In[a>>16&255]+In[a>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function be(o,n,a){return Math.max(n,Math.min(a,o))}function Rp(o,n){return(o%n+n)%n}function dE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function hE(o,n,a){return o!==n?(a-o)/(n-o):0}function dl(o,n,a){return(1-a)*o+a*n}function pE(o,n,a,s){return dl(o,n,1-Math.exp(-a*s))}function mE(o,n=1){return n-Math.abs(Rp(o,n*2)-n)}function gE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function _E(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function vE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function SE(o,n){return o+Math.random()*(n-o)}function xE(o){return o*(.5-Math.random())}function yE(o){o!==void 0&&($_=o);let n=$_+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function ME(o){return o*fl}function EE(o){return o*ml}function TE(o){return(o&o-1)===0&&o!==0}function bE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function AE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function RE(o,n,a,s,u){const f=Math.cos,h=Math.sin,d=f(a/2),m=h(a/2),g=f((n+s)/2),x=h((n+s)/2),p=f((n-s)/2),S=h((n-s)/2),M=f((s-n)/2),T=h((s-n)/2);switch(u){case"XYX":o.set(d*x,m*p,m*S,d*g);break;case"YZY":o.set(m*S,d*x,m*p,d*g);break;case"ZXZ":o.set(m*p,m*S,d*x,d*g);break;case"XZX":o.set(d*x,m*T,m*M,d*g);break;case"YXY":o.set(m*M,d*x,m*T,d*g);break;case"ZYZ":o.set(m*T,m*M,d*x,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Ks(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const hl={DEG2RAD:fl,RAD2DEG:ml,generateUUID:fo,clamp:be,euclideanModulo:Rp,mapLinear:dE,inverseLerp:hE,lerp:dl,damp:pE,pingpong:mE,smoothstep:gE,smootherstep:_E,randInt:vE,randFloat:SE,randFloatSpread:xE,seededRandom:yE,degToRad:ME,radToDeg:EE,isPowerOfTwo:TE,ceilPowerOfTwo:bE,floorPowerOfTwo:AE,setQuaternionFromProperEuler:RE,normalize:Xn,denormalize:Ks};class qe{constructor(n=0,a=0){qe.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(n,a,s,u,f,h,d,m,g){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,g)}set(n,a,s,u,f,h,d,m,g){const x=this.elements;return x[0]=n,x[1]=u,x[2]=d,x[3]=a,x[4]=f,x[5]=m,x[6]=s,x[7]=h,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],m=s[6],g=s[1],x=s[4],p=s[7],S=s[2],M=s[5],T=s[8],b=u[0],y=u[3],v=u[6],L=u[1],U=u[4],D=u[7],V=u[2],B=u[5],z=u[8];return f[0]=h*b+d*L+m*V,f[3]=h*y+d*U+m*B,f[6]=h*v+d*D+m*z,f[1]=g*b+x*L+p*V,f[4]=g*y+x*U+p*B,f[7]=g*v+x*D+p*z,f[2]=S*b+M*L+T*V,f[5]=S*y+M*U+T*B,f[8]=S*v+M*D+T*z,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],g=n[7],x=n[8];return a*h*x-a*d*g-s*f*x+s*d*m+u*f*g-u*h*m}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],g=n[7],x=n[8],p=x*h-d*g,S=d*m-x*f,M=g*f-h*m,T=a*p+s*S+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/T;return n[0]=p*b,n[1]=(u*g-x*s)*b,n[2]=(d*s-u*h)*b,n[3]=S*b,n[4]=(x*a-u*m)*b,n[5]=(u*f-d*a)*b,n[6]=M*b,n[7]=(s*m-g*a)*b,n[8]=(h*a-s*f)*b,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const m=Math.cos(f),g=Math.sin(f);return this.set(s*m,s*g,-s*(m*h+g*d)+h+n,-u*g,u*m,-u*(-g*h+m*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(ah.makeScale(n,a)),this}rotate(n){return this.premultiply(ah.makeRotation(-n)),this}translate(n,a){return this.premultiply(ah.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const ah=new pe;function sS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function yc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function CE(){const o=yc("canvas");return o.style.display="block",o}const tv={};function Js(o){o in tv||(tv[o]=!0,console.warn(o))}function wE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function DE(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function UE(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const ev=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nv=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NE(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(u.r=Ta(u.r),u.g=Ta(u.g),u.b=Ta(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(u.r=no(u.r),u.g=no(u.g),u.b=no(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===lr?Sc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[lo]:{primaries:n,whitePoint:s,transfer:Sc,toXYZ:ev,fromXYZ:nv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:n,whitePoint:s,transfer:Fe,toXYZ:ev,fromXYZ:nv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),o}const Ue=NE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Bs;class LE{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{Bs===void 0&&(Bs=yc("canvas")),Bs.width=n.width,Bs.height=n.height;const s=Bs.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=Bs}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",n),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=yc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ta(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ta(a[s]/255)*255):a[s]=Ta(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let OE=0;class oS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=fo(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(rh(u[h].image)):f.push(rh(u[h]))}else f=rh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function rh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?LE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zE=0;class Yn extends co{constructor(n=Yn.DEFAULT_IMAGE,a=Yn.DEFAULT_MAPPING,s=Wr,u=Wr,f=zi,h=ur,d=Pi,m=ba,g=Yn.DEFAULT_ANISOTROPY,x=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=fo(),this.name="",this.source=new oS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=m,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Zv)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case kh:n.x=n.x-Math.floor(n.x);break;case Wr:n.x=n.x<0?0:1;break;case Yh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case kh:n.y=n.y-Math.floor(n.y);break;case Wr:n.y=n.y<0?0:1;break;case Yh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Zv;Yn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,u=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const m=n.elements,g=m[0],x=m[4],p=m[8],S=m[1],M=m[5],T=m[9],b=m[2],y=m[6],v=m[10];if(Math.abs(x-S)<.01&&Math.abs(p-b)<.01&&Math.abs(T-y)<.01){if(Math.abs(x+S)<.1&&Math.abs(p+b)<.1&&Math.abs(T+y)<.1&&Math.abs(g+M+v-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const U=(g+1)/2,D=(M+1)/2,V=(v+1)/2,B=(x+S)/4,z=(p+b)/4,F=(T+y)/4;return U>D&&U>V?U<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(U),u=B/s,f=z/s):D>V?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=B/u,f=F/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=z/f,u=F/f),this.set(s,u,f,a),this}let L=Math.sqrt((y-T)*(y-T)+(p-b)*(p-b)+(S-x)*(S-x));return Math.abs(L)<.001&&(L=1),this.x=(y-T)/L,this.y=(p-b)/L,this.z=(S-x)/L,this.w=Math.acos((g+M+v-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this.w=be(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this.w=be(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PE extends co{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const u={width:n,height:a,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Yn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let s=0,u=n.textures.length;s<u;s++)this.textures[s]=n.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const a=Object.assign({},n.texture.image);return this.texture.source=new oS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends PE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class lS extends Yn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class IE extends Yn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let m=s[u+0],g=s[u+1],x=s[u+2],p=s[u+3];const S=f[h+0],M=f[h+1],T=f[h+2],b=f[h+3];if(d===0){n[a+0]=m,n[a+1]=g,n[a+2]=x,n[a+3]=p;return}if(d===1){n[a+0]=S,n[a+1]=M,n[a+2]=T,n[a+3]=b;return}if(p!==b||m!==S||g!==M||x!==T){let y=1-d;const v=m*S+g*M+x*T+p*b,L=v>=0?1:-1,U=1-v*v;if(U>Number.EPSILON){const V=Math.sqrt(U),B=Math.atan2(V,v*L);y=Math.sin(y*B)/V,d=Math.sin(d*B)/V}const D=d*L;if(m=m*y+S*D,g=g*y+M*D,x=x*y+T*D,p=p*y+b*D,y===1-d){const V=1/Math.sqrt(m*m+g*g+x*x+p*p);m*=V,g*=V,x*=V,p*=V}}n[a]=m,n[a+1]=g,n[a+2]=x,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],m=s[u+1],g=s[u+2],x=s[u+3],p=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return n[a]=d*T+x*p+m*M-g*S,n[a+1]=m*T+x*S+g*p-d*M,n[a+2]=g*T+x*M+d*S-m*p,n[a+3]=x*T-d*p-m*S-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,m=Math.sin,g=d(s/2),x=d(u/2),p=d(f/2),S=m(s/2),M=m(u/2),T=m(f/2);switch(h){case"XYZ":this._x=S*x*p+g*M*T,this._y=g*M*p-S*x*T,this._z=g*x*T+S*M*p,this._w=g*x*p-S*M*T;break;case"YXZ":this._x=S*x*p+g*M*T,this._y=g*M*p-S*x*T,this._z=g*x*T-S*M*p,this._w=g*x*p+S*M*T;break;case"ZXY":this._x=S*x*p-g*M*T,this._y=g*M*p+S*x*T,this._z=g*x*T+S*M*p,this._w=g*x*p-S*M*T;break;case"ZYX":this._x=S*x*p-g*M*T,this._y=g*M*p+S*x*T,this._z=g*x*T-S*M*p,this._w=g*x*p+S*M*T;break;case"YZX":this._x=S*x*p+g*M*T,this._y=g*M*p+S*x*T,this._z=g*x*T-S*M*p,this._w=g*x*p-S*M*T;break;case"XZY":this._x=S*x*p-g*M*T,this._y=g*M*p-S*x*T,this._z=g*x*T+S*M*p,this._w=g*x*p+S*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],m=a[9],g=a[2],x=a[6],p=a[10],S=s+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(x-m)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(x-m)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(m+x)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(m+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(be(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,m=a._y,g=a._z,x=a._w;return this._x=s*x+h*d+u*g-f*m,this._y=u*x+h*m+f*d-s*g,this._z=f*x+h*g+s*m-u*d,this._w=h*x-s*d-u*m-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(m),x=Math.atan2(g,d),p=Math.sin((1-a)*x)/g,S=Math.sin(a*x)/g;return this._w=h*p+this._w*S,this._x=s*p+this._x*S,this._y=u*p+this._y*S,this._z=f*p+this._z*S,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(iv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(iv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,m=n.w,g=2*(h*u-d*s),x=2*(d*a-f*u),p=2*(f*s-h*a);return this.x=a+m*g+h*p-d*x,this.y=s+m*x+d*g-f*p,this.z=u+m*p+f*x-h*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,m=a.z;return this.x=u*m-f*d,this.y=f*h-s*m,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return sh.copy(this).projectOnVector(n),this.sub(sh)}reflect(n){return this.sub(sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sh=new ut,iv=new _l;class vl{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ui.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ui.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ui.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(n.matrixWorld),this.expandByPoint(Ui);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),ku.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ku.copy(s.boundingBox)),ku.applyMatrix4(n.matrixWorld),this.union(ku)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ui),Ui.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(rl),Yu.subVectors(this.max,rl),Fs.subVectors(n.a,rl),Hs.subVectors(n.b,rl),Gs.subVectors(n.c,rl),nr.subVectors(Hs,Fs),ir.subVectors(Gs,Hs),Ir.subVectors(Fs,Gs);let a=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ir.z,Ir.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ir.z,0,-Ir.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ir.y,Ir.x,0];return!oh(a,Fs,Hs,Gs,Yu)||(a=[1,0,0,0,1,0,0,0,1],!oh(a,Fs,Hs,Gs,Yu))?!1:(qu.crossVectors(nr,ir),a=[qu.x,qu.y,qu.z],oh(a,Fs,Hs,Gs,Yu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ui).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ui).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ga),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const ga=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Ui=new ut,ku=new vl,Fs=new ut,Hs=new ut,Gs=new ut,nr=new ut,ir=new ut,Ir=new ut,rl=new ut,Yu=new ut,qu=new ut,Br=new ut;function oh(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Br.fromArray(o,f);const d=u.x*Math.abs(Br.x)+u.y*Math.abs(Br.y)+u.z*Math.abs(Br.z),m=n.dot(Br),g=a.dot(Br),x=s.dot(Br);if(Math.max(-Math.max(m,g,x),Math.min(m,g,x))>d)return!1}return!0}const BE=new vl,sl=new ut,lh=new ut;class Cp{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):BE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;sl.subVectors(n,this.center);const a=sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(sl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(lh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(sl.copy(n.center).add(lh)),this.expandByPoint(sl.copy(n.center).sub(lh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new ut,uh=new ut,Wu=new ut,ar=new ut,ch=new ut,Zu=new ut,fh=new ut;class FE{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,_a)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=_a.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(_a.copy(this.origin).addScaledVector(this.direction,a),_a.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){uh.copy(n).add(a).multiplyScalar(.5),Wu.copy(a).sub(n).normalize(),ar.copy(this.origin).sub(uh);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Wu),d=ar.dot(this.direction),m=-ar.dot(Wu),g=ar.lengthSq(),x=Math.abs(1-h*h);let p,S,M,T;if(x>0)if(p=h*m-d,S=h*d-m,T=f*x,p>=0)if(S>=-T)if(S<=T){const b=1/x;p*=b,S*=b,M=p*(p+h*S+2*d)+S*(h*p+S+2*m)+g}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*m)+g;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*m)+g;else S<=-T?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+S*(S+2*m)+g):S<=T?(p=0,S=Math.min(Math.max(-f,-m),f),M=S*(S+2*m)+g):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+S*(S+2*m)+g);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(uh).addScaledVector(Wu,S),M}intersectSphere(n,a){_a.subVectors(n.center,this.origin);const s=_a.dot(this.direction),u=_a.dot(_a)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,m;const g=1/this.direction.x,x=1/this.direction.y,p=1/this.direction.z,S=this.origin;return g>=0?(s=(n.min.x-S.x)*g,u=(n.max.x-S.x)*g):(s=(n.max.x-S.x)*g,u=(n.min.x-S.x)*g),x>=0?(f=(n.min.y-S.y)*x,h=(n.max.y-S.y)*x):(f=(n.max.y-S.y)*x,h=(n.min.y-S.y)*x),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(n.min.z-S.z)*p,m=(n.max.z-S.z)*p):(d=(n.max.z-S.z)*p,m=(n.min.z-S.z)*p),s>m||d>u)||((d>s||s!==s)&&(s=d),(m<u||u!==u)&&(u=m),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,_a)!==null}intersectTriangle(n,a,s,u,f){ch.subVectors(a,n),Zu.subVectors(s,n),fh.crossVectors(ch,Zu);let h=this.direction.dot(fh),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ar.subVectors(this.origin,n);const m=d*this.direction.dot(Zu.crossVectors(ar,Zu));if(m<0)return null;const g=d*this.direction.dot(ch.cross(ar));if(g<0||m+g>h)return null;const x=-d*ar.dot(fh);return x<0?null:this.at(x/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mn{constructor(n,a,s,u,f,h,d,m,g,x,p,S,M,T,b,y){mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,g,x,p,S,M,T,b,y)}set(n,a,s,u,f,h,d,m,g,x,p,S,M,T,b,y){const v=this.elements;return v[0]=n,v[4]=a,v[8]=s,v[12]=u,v[1]=f,v[5]=h,v[9]=d,v[13]=m,v[2]=g,v[6]=x,v[10]=p,v[14]=S,v[3]=M,v[7]=T,v[11]=b,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Vs.setFromMatrixColumn(n,0).length(),f=1/Vs.setFromMatrixColumn(n,1).length(),h=1/Vs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(u),g=Math.sin(u),x=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const S=h*x,M=h*p,T=d*x,b=d*p;a[0]=m*x,a[4]=-m*p,a[8]=g,a[1]=M+T*g,a[5]=S-b*g,a[9]=-d*m,a[2]=b-S*g,a[6]=T+M*g,a[10]=h*m}else if(n.order==="YXZ"){const S=m*x,M=m*p,T=g*x,b=g*p;a[0]=S+b*d,a[4]=T*d-M,a[8]=h*g,a[1]=h*p,a[5]=h*x,a[9]=-d,a[2]=M*d-T,a[6]=b+S*d,a[10]=h*m}else if(n.order==="ZXY"){const S=m*x,M=m*p,T=g*x,b=g*p;a[0]=S-b*d,a[4]=-h*p,a[8]=T+M*d,a[1]=M+T*d,a[5]=h*x,a[9]=b-S*d,a[2]=-h*g,a[6]=d,a[10]=h*m}else if(n.order==="ZYX"){const S=h*x,M=h*p,T=d*x,b=d*p;a[0]=m*x,a[4]=T*g-M,a[8]=S*g+b,a[1]=m*p,a[5]=b*g+S,a[9]=M*g-T,a[2]=-g,a[6]=d*m,a[10]=h*m}else if(n.order==="YZX"){const S=h*m,M=h*g,T=d*m,b=d*g;a[0]=m*x,a[4]=b-S*p,a[8]=T*p+M,a[1]=p,a[5]=h*x,a[9]=-d*x,a[2]=-g*x,a[6]=M*p+T,a[10]=S-b*p}else if(n.order==="XZY"){const S=h*m,M=h*g,T=d*m,b=d*g;a[0]=m*x,a[4]=-p,a[8]=g*x,a[1]=S*p+b,a[5]=h*x,a[9]=M*p-T,a[2]=T*p-M,a[6]=d*x,a[10]=b*p+S}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(HE,n,GE)}lookAt(n,a,s){const u=this.elements;return ci.subVectors(n,a),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),rr.crossVectors(s,ci),rr.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),rr.crossVectors(s,ci)),rr.normalize(),ju.crossVectors(ci,rr),u[0]=rr.x,u[4]=ju.x,u[8]=ci.x,u[1]=rr.y,u[5]=ju.y,u[9]=ci.y,u[2]=rr.z,u[6]=ju.z,u[10]=ci.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],m=s[8],g=s[12],x=s[1],p=s[5],S=s[9],M=s[13],T=s[2],b=s[6],y=s[10],v=s[14],L=s[3],U=s[7],D=s[11],V=s[15],B=u[0],z=u[4],F=u[8],N=u[12],C=u[1],P=u[5],st=u[9],nt=u[13],tt=u[2],it=u[6],H=u[10],J=u[14],q=u[3],St=u[7],xt=u[11],kt=u[15];return f[0]=h*B+d*C+m*tt+g*q,f[4]=h*z+d*P+m*it+g*St,f[8]=h*F+d*st+m*H+g*xt,f[12]=h*N+d*nt+m*J+g*kt,f[1]=x*B+p*C+S*tt+M*q,f[5]=x*z+p*P+S*it+M*St,f[9]=x*F+p*st+S*H+M*xt,f[13]=x*N+p*nt+S*J+M*kt,f[2]=T*B+b*C+y*tt+v*q,f[6]=T*z+b*P+y*it+v*St,f[10]=T*F+b*st+y*H+v*xt,f[14]=T*N+b*nt+y*J+v*kt,f[3]=L*B+U*C+D*tt+V*q,f[7]=L*z+U*P+D*it+V*St,f[11]=L*F+U*st+D*H+V*xt,f[15]=L*N+U*nt+D*J+V*kt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],m=n[9],g=n[13],x=n[2],p=n[6],S=n[10],M=n[14],T=n[3],b=n[7],y=n[11],v=n[15];return T*(+f*m*p-u*g*p-f*d*S+s*g*S+u*d*M-s*m*M)+b*(+a*m*M-a*g*S+f*h*S-u*h*M+u*g*x-f*m*x)+y*(+a*g*p-a*d*M-f*h*p+s*h*M+f*d*x-s*g*x)+v*(-u*d*x-a*m*p+a*d*S+u*h*p-s*h*S+s*m*x)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],g=n[7],x=n[8],p=n[9],S=n[10],M=n[11],T=n[12],b=n[13],y=n[14],v=n[15],L=p*y*g-b*S*g+b*m*M-d*y*M-p*m*v+d*S*v,U=T*S*g-x*y*g-T*m*M+h*y*M+x*m*v-h*S*v,D=x*b*g-T*p*g+T*d*M-h*b*M-x*d*v+h*p*v,V=T*p*m-x*b*m-T*d*S+h*b*S+x*d*y-h*p*y,B=a*L+s*U+u*D+f*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return n[0]=L*z,n[1]=(b*S*f-p*y*f-b*u*M+s*y*M+p*u*v-s*S*v)*z,n[2]=(d*y*f-b*m*f+b*u*g-s*y*g-d*u*v+s*m*v)*z,n[3]=(p*m*f-d*S*f-p*u*g+s*S*g+d*u*M-s*m*M)*z,n[4]=U*z,n[5]=(x*y*f-T*S*f+T*u*M-a*y*M-x*u*v+a*S*v)*z,n[6]=(T*m*f-h*y*f-T*u*g+a*y*g+h*u*v-a*m*v)*z,n[7]=(h*S*f-x*m*f+x*u*g-a*S*g-h*u*M+a*m*M)*z,n[8]=D*z,n[9]=(T*p*f-x*b*f-T*s*M+a*b*M+x*s*v-a*p*v)*z,n[10]=(h*b*f-T*d*f+T*s*g-a*b*g-h*s*v+a*d*v)*z,n[11]=(x*d*f-h*p*f-x*s*g+a*p*g+h*s*M-a*d*M)*z,n[12]=V*z,n[13]=(x*b*u-T*p*u+T*s*S-a*b*S-x*s*y+a*p*y)*z,n[14]=(T*d*u-h*b*u-T*s*m+a*b*m+h*s*y-a*d*y)*z,n[15]=(h*p*u-x*d*u+x*s*m-a*p*m-h*s*S+a*d*S)*z,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,m=n.z,g=f*h,x=f*d;return this.set(g*h+s,g*d-u*m,g*m+u*d,0,g*d+u*m,x*d+s,x*m-u*h,0,g*m-u*d,x*m+u*h,f*m*m+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,m=a._w,g=f+f,x=h+h,p=d+d,S=f*g,M=f*x,T=f*p,b=h*x,y=h*p,v=d*p,L=m*g,U=m*x,D=m*p,V=s.x,B=s.y,z=s.z;return u[0]=(1-(b+v))*V,u[1]=(M+D)*V,u[2]=(T-U)*V,u[3]=0,u[4]=(M-D)*B,u[5]=(1-(S+v))*B,u[6]=(y+L)*B,u[7]=0,u[8]=(T+U)*z,u[9]=(y-L)*z,u[10]=(1-(S+b))*z,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Vs.set(u[0],u[1],u[2]).length();const h=Vs.set(u[4],u[5],u[6]).length(),d=Vs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ni.copy(this);const g=1/f,x=1/h,p=1/d;return Ni.elements[0]*=g,Ni.elements[1]*=g,Ni.elements[2]*=g,Ni.elements[4]*=x,Ni.elements[5]*=x,Ni.elements[6]*=x,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,a.setFromRotationMatrix(Ni),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Ea){const m=this.elements,g=2*f/(a-n),x=2*f/(s-u),p=(a+n)/(a-n),S=(s+u)/(s-u);let M,T;if(d===Ea)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===xc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=x,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Ea){const m=this.elements,g=1/(a-n),x=1/(s-u),p=1/(h-f),S=(a+n)*g,M=(s+u)*x;let T,b;if(d===Ea)T=(h+f)*p,b=-2*p;else if(d===xc)T=f*p,b=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-S,m[1]=0,m[5]=2*x,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=b,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Vs=new ut,Ni=new mn,HE=new ut(0,0,0),GE=new ut(1,1,1),rr=new ut,ju=new ut,ci=new ut,av=new mn,rv=new _l;class Aa{constructor(n=0,a=0,s=0,u=Aa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],m=u[1],g=u[5],x=u[9],p=u[2],S=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return av.makeRotationFromQuaternion(n),this.setFromRotationMatrix(av,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return rv.setFromEuler(this),this.setFromQuaternion(rv,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Aa.DEFAULT_ORDER="XYZ";class uS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let VE=0;const sv=new ut,Xs=new _l,va=new mn,Qu=new ut,ol=new ut,XE=new ut,kE=new _l,ov=new ut(1,0,0),lv=new ut(0,1,0),uv=new ut(0,0,1),cv={type:"added"},YE={type:"removed"},ks={type:"childadded",child:null},dh={type:"childremoved",child:null};class $n extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const n=new ut,a=new Aa,s=new _l,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new mn},normalMatrix:{value:new pe}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.premultiply(Xs),this}rotateX(n){return this.rotateOnAxis(ov,n)}rotateY(n){return this.rotateOnAxis(lv,n)}rotateZ(n){return this.rotateOnAxis(uv,n)}translateOnAxis(n,a){return sv.copy(n).applyQuaternion(this.quaternion),this.position.add(sv.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(ov,n)}translateY(n){return this.translateOnAxis(lv,n)}translateZ(n){return this.translateOnAxis(uv,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Qu.copy(n):Qu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(ol,Qu,this.up):va.lookAt(Qu,ol,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(va),this.quaternion.premultiply(Xs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(cv),ks.child=n,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(YE),dh.child=n,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),va.multiply(n.parent.matrixWorld)),n.applyMatrix4(va),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(cv),ks.child=n,this.dispatchEvent(ks),ks.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,n,XE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,kE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(n)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let g=0,x=m.length;g<x;g++){const p=m[g];f(n.shapes,p)}else f(n.shapes,m)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,g=this.material.length;m<g;m++)d.push(f(n.materials,this.material[m]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];u.animations.push(f(n.animations,m))}}if(a){const d=h(n.geometries),m=h(n.materials),g=h(n.textures),x=h(n.images),p=h(n.shapes),S=h(n.skeletons),M=h(n.animations),T=h(n.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),x.length>0&&(s.images=x),p.length>0&&(s.shapes=p),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=u,s;function h(d){const m=[];for(const g in d){const x=d[g];delete x.metadata,m.push(x)}return m}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}$n.DEFAULT_UP=new ut(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new ut,Sa=new ut,hh=new ut,xa=new ut,Ys=new ut,qs=new ut,fv=new ut,ph=new ut,mh=new ut,gh=new ut,_h=new on,vh=new on,Sh=new on;class Oi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Li.subVectors(n,a),u.cross(Li);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Li.subVectors(u,a),Sa.subVectors(s,a),hh.subVectors(n,a);const h=Li.dot(Li),d=Li.dot(Sa),m=Li.dot(hh),g=Sa.dot(Sa),x=Sa.dot(hh),p=h*g-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(g*m-d*x)*S,T=(h*x-d*m)*S;return f.set(1-M-T,T,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(n,a,s,u,f,h,d,m){return this.getBarycoord(n,a,s,u,xa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,xa.x),m.addScaledVector(h,xa.y),m.addScaledVector(d,xa.z),m)}static getInterpolatedAttribute(n,a,s,u,f,h){return _h.setScalar(0),vh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(n,a),vh.fromBufferAttribute(n,s),Sh.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(_h,f.x),h.addScaledVector(vh,f.y),h.addScaledVector(Sh,f.z),h}static isFrontFacing(n,a,s,u){return Li.subVectors(s,a),Sa.subVectors(n,a),Li.cross(Sa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Oi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Oi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Oi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Oi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Oi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Ys.subVectors(u,s),qs.subVectors(f,s),ph.subVectors(n,s);const m=Ys.dot(ph),g=qs.dot(ph);if(m<=0&&g<=0)return a.copy(s);mh.subVectors(n,u);const x=Ys.dot(mh),p=qs.dot(mh);if(x>=0&&p<=x)return a.copy(u);const S=m*p-x*g;if(S<=0&&m>=0&&x<=0)return h=m/(m-x),a.copy(s).addScaledVector(Ys,h);gh.subVectors(n,f);const M=Ys.dot(gh),T=qs.dot(gh);if(T>=0&&M<=T)return a.copy(f);const b=M*g-m*T;if(b<=0&&g>=0&&T<=0)return d=g/(g-T),a.copy(s).addScaledVector(qs,d);const y=x*T-M*p;if(y<=0&&p-x>=0&&M-T>=0)return fv.subVectors(f,u),d=(p-x)/(p-x+(M-T)),a.copy(u).addScaledVector(fv,d);const v=1/(y+b+S);return h=b*v,d=S*v,a.copy(s).addScaledVector(Ys,h).addScaledVector(qs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const cS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Ku={h:0,s:0,l:0};function xh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Oe{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Kn){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ue.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=Ue.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ue.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=Ue.workingColorSpace){if(n=Rp(n,1),a=be(a,0,1),s=be(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=xh(h,f,n+1/3),this.g=xh(h,f,n),this.b=xh(h,f,n-1/3)}return Ue.toWorkingColorSpace(this,u),this}setStyle(n,a=Kn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Kn){const s=cS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ta(n.r),this.g=Ta(n.g),this.b=Ta(n.b),this}copyLinearToSRGB(n){return this.r=no(n.r),this.g=no(n.g),this.b=no(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Kn){return Ue.fromWorkingColorSpace(Bn.copy(this),n),Math.round(be(Bn.r*255,0,255))*65536+Math.round(be(Bn.g*255,0,255))*256+Math.round(be(Bn.b*255,0,255))}getHexString(n=Kn){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Bn.copy(this),a);const s=Bn.r,u=Bn.g,f=Bn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let m,g;const x=(d+h)/2;if(d===h)m=0,g=0;else{const p=h-d;switch(g=x<=.5?p/(h+d):p/(2-h-d),h){case s:m=(u-f)/p+(u<f?6:0);break;case u:m=(f-s)/p+2;break;case f:m=(s-u)/p+4;break}m/=6}return n.h=m,n.s=g,n.l=x,n}getRGB(n,a=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Bn.copy(this),a),n.r=Bn.r,n.g=Bn.g,n.b=Bn.b,n}getStyle(n=Kn){Ue.fromWorkingColorSpace(Bn.copy(this),n);const a=Bn.r,s=Bn.g,u=Bn.b;return n!==Kn?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(sr),this.setHSL(sr.h+n,sr.s+a,sr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(sr),n.getHSL(Ku);const s=dl(sr.h,Ku.h,a),u=dl(sr.s,Ku.s,a),f=dl(sr.l,Ku.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Oe;Oe.NAMES=cS;let qE=0;class Ec extends co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=to,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Oh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(s.blending=this.blending),this.side!==dr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==Yr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Q_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fS extends Ec{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Aa,this.combine=Wv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const pn=new ut,Ju=new qe;class Bi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=K_,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ju.fromBufferAttribute(this,a),Ju.applyMatrix3(n),this.setXY(a,Ju.x,Ju.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix3(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix4(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyNormalMatrix(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.transformDirection(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Ks(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Xn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Ks(a,this.array)),a}setX(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Ks(a,this.array)),a}setY(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Ks(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Ks(a,this.array)),a}setW(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array),u=Xn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array),u=Xn(u,this.array),f=Xn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==K_&&(n.usage=this.usage),n}}class dS extends Bi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class hS extends Bi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Zr extends Bi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let WE=0;const Ei=new mn,yh=new $n,Ws=new ut,fi=new vl,ll=new vl,An=new ut;class hr extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(sS(n)?hS:dS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new pe().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ei.makeRotationFromQuaternion(n),this.applyMatrix4(Ei),this}rotateX(n){return Ei.makeRotationX(n),this.applyMatrix4(Ei),this}rotateY(n){return Ei.makeRotationY(n),this.applyMatrix4(Ei),this}rotateZ(n){return Ei.makeRotationZ(n),this.applyMatrix4(Ei),this}translate(n,a,s){return Ei.makeTranslation(n,a,s),this.applyMatrix4(Ei),this}scale(n,a,s){return Ei.makeScale(n,a,s),this.applyMatrix4(Ei),this}lookAt(n){return yh.lookAt(n),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];ll.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,ll.min),fi.expandByPoint(An),An.addVectors(fi.max,ll.max),fi.expandByPoint(An)):(fi.expandByPoint(ll.min),fi.expandByPoint(ll.max))}fi.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)An.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(An));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],m=this.morphTargetsRelative;for(let g=0,x=d.count;g<x;g++)An.fromBufferAttribute(d,g),m&&(Ws.fromBufferAttribute(n,g),An.add(Ws)),u=Math.max(u,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let F=0;F<s.count;F++)d[F]=new ut,m[F]=new ut;const g=new ut,x=new ut,p=new ut,S=new qe,M=new qe,T=new qe,b=new ut,y=new ut;function v(F,N,C){g.fromBufferAttribute(s,F),x.fromBufferAttribute(s,N),p.fromBufferAttribute(s,C),S.fromBufferAttribute(f,F),M.fromBufferAttribute(f,N),T.fromBufferAttribute(f,C),x.sub(g),p.sub(g),M.sub(S),T.sub(S);const P=1/(M.x*T.y-T.x*M.y);isFinite(P)&&(b.copy(x).multiplyScalar(T.y).addScaledVector(p,-M.y).multiplyScalar(P),y.copy(p).multiplyScalar(M.x).addScaledVector(x,-T.x).multiplyScalar(P),d[F].add(b),d[N].add(b),d[C].add(b),m[F].add(y),m[N].add(y),m[C].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:n.count}]);for(let F=0,N=L.length;F<N;++F){const C=L[F],P=C.start,st=C.count;for(let nt=P,tt=P+st;nt<tt;nt+=3)v(n.getX(nt+0),n.getX(nt+1),n.getX(nt+2))}const U=new ut,D=new ut,V=new ut,B=new ut;function z(F){V.fromBufferAttribute(u,F),B.copy(V);const N=d[F];U.copy(N),U.sub(V.multiplyScalar(V.dot(N))).normalize(),D.crossVectors(B,N);const P=D.dot(m[F])<0?-1:1;h.setXYZW(F,U.x,U.y,U.z,P)}for(let F=0,N=L.length;F<N;++F){const C=L[F],P=C.start,st=C.count;for(let nt=P,tt=P+st;nt<tt;nt+=3)z(n.getX(nt+0)),z(n.getX(nt+1)),z(n.getX(nt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Bi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const u=new ut,f=new ut,h=new ut,d=new ut,m=new ut,g=new ut,x=new ut,p=new ut;if(n)for(let S=0,M=n.count;S<M;S+=3){const T=n.getX(S+0),b=n.getX(S+1),y=n.getX(S+2);u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,b),h.fromBufferAttribute(a,y),x.subVectors(h,f),p.subVectors(u,f),x.cross(p),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),d.add(x),m.add(x),g.add(x),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(b,m.x,m.y,m.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let S=0,M=a.count;S<M;S+=3)u.fromBufferAttribute(a,S+0),f.fromBufferAttribute(a,S+1),h.fromBufferAttribute(a,S+2),x.subVectors(h,f),p.subVectors(u,f),x.cross(p),s.setXYZ(S+0,x.x,x.y,x.z),s.setXYZ(S+1,x.x,x.y,x.z),s.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)An.fromBufferAttribute(n,a),An.normalize(),n.setXYZ(a,An.x,An.y,An.z)}toNonIndexed(){function n(d,m){const g=d.array,x=d.itemSize,p=d.normalized,S=new g.constructor(m.length*x);let M=0,T=0;for(let b=0,y=m.length;b<y;b++){d.isInterleavedBufferAttribute?M=m[b]*d.data.stride+d.offset:M=m[b]*x;for(let v=0;v<x;v++)S[T++]=g[M++]}return new Bi(S,x,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new hr,s=this.index.array,u=this.attributes;for(const d in u){const m=u[d],g=n(m,s);a.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const m=[],g=f[d];for(let x=0,p=g.length;x<p;x++){const S=g[x],M=n(S,s);m.push(M)}a.morphAttributes[d]=m}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const g=h[d];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(n[g]=m[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const m in s){const g=s[m];n.data.attributes[m]=g.toJSON(n.data)}const u={};let f=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],x=[];for(let p=0,S=g.length;p<S;p++){const M=g[p];x.push(M.toJSON(n.data))}x.length>0&&(u[m]=x,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const g in u){const x=u[g];this.setAttribute(g,x.clone(a))}const f=n.morphAttributes;for(const g in f){const x=[],p=f[g];for(let S=0,M=p.length;S<M;S++)x.push(p[S].clone(a));this.morphAttributes[g]=x}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let g=0,x=h.length;g<x;g++){const p=h[g];this.addGroup(p.start,p.count,p.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=n.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dv=new mn,Fr=new FE,$u=new Cp,hv=new ut,tc=new ut,ec=new ut,nc=new ut,Mh=new ut,ic=new ut,pv=new ut,ac=new ut;class ta extends $n{constructor(n=new hr,a=new fS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){ic.set(0,0,0);for(let m=0,g=f.length;m<g;m++){const x=d[m],p=f[m];x!==0&&(Mh.fromBufferAttribute(p,n),h?ic.addScaledVector(Mh,x):ic.addScaledVector(Mh.sub(a),x))}a.add(ic)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),$u.copy(s.boundingSphere),$u.applyMatrix4(f),Fr.copy(n.ray).recast(n.near),!($u.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere($u,hv)===null||Fr.origin.distanceToSquared(hv)>(n.far-n.near)**2))&&(dv.copy(f).invert(),Fr.copy(n.ray).applyMatrix4(dv),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Fr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,g=f.attributes.uv,x=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,b=S.length;T<b;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=U;D<V;D+=3){const B=d.getX(D),z=d.getX(D+1),F=d.getX(D+2);u=rc(this,v,n,s,g,x,p,B,z,F),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),b=Math.min(d.count,M.start+M.count);for(let y=T,v=b;y<v;y+=3){const L=d.getX(y),U=d.getX(y+1),D=d.getX(y+2);u=rc(this,h,n,s,g,x,p,L,U,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,b=S.length;T<b;T++){const y=S[T],v=h[y.materialIndex],L=Math.max(y.start,M.start),U=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=U;D<V;D+=3){const B=D,z=D+1,F=D+2;u=rc(this,v,n,s,g,x,p,B,z,F),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),b=Math.min(m.count,M.start+M.count);for(let y=T,v=b;y<v;y+=3){const L=y,U=y+1,D=y+2;u=rc(this,h,n,s,g,x,p,L,U,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function ZE(o,n,a,s,u,f,h,d){let m;if(n.side===Jn?m=s.intersectTriangle(h,f,u,!0,d):m=s.intersectTriangle(u,f,h,n.side===dr,d),m===null)return null;ac.copy(d),ac.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(ac);return g<a.near||g>a.far?null:{distance:g,point:ac.clone(),object:o}}function rc(o,n,a,s,u,f,h,d,m,g){o.getVertexPosition(d,tc),o.getVertexPosition(m,ec),o.getVertexPosition(g,nc);const x=ZE(o,n,a,s,tc,ec,nc,pv);if(x){const p=new ut;Oi.getBarycoord(pv,tc,ec,nc,p),u&&(x.uv=Oi.getInterpolatedAttribute(u,d,m,g,p,new qe)),f&&(x.uv1=Oi.getInterpolatedAttribute(f,d,m,g,p,new qe)),h&&(x.normal=Oi.getInterpolatedAttribute(h,d,m,g,p,new ut),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const S={a:d,b:m,c:g,normal:new ut,materialIndex:0};Oi.getNormal(tc,ec,nc,S.normal),x.face=S,x.barycoord=p}return x}class Sl extends hr{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const m=[],g=[],x=[],p=[];let S=0,M=0;T("z","y","x",-1,-1,s,a,n,h,f,0),T("z","y","x",1,-1,s,a,-n,h,f,1),T("x","z","y",1,1,n,s,a,u,h,2),T("x","z","y",1,-1,n,s,-a,u,h,3),T("x","y","z",1,-1,n,a,s,u,f,4),T("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(m),this.setAttribute("position",new Zr(g,3)),this.setAttribute("normal",new Zr(x,3)),this.setAttribute("uv",new Zr(p,2));function T(b,y,v,L,U,D,V,B,z,F,N){const C=D/z,P=V/F,st=D/2,nt=V/2,tt=B/2,it=z+1,H=F+1;let J=0,q=0;const St=new ut;for(let xt=0;xt<H;xt++){const kt=xt*P-nt;for(let ne=0;ne<it;ne++){const fe=ne*C-st;St[b]=fe*L,St[y]=kt*U,St[v]=tt,g.push(St.x,St.y,St.z),St[b]=0,St[y]=0,St[v]=B>0?1:-1,x.push(St.x,St.y,St.z),p.push(ne/z),p.push(1-xt/F),J+=1}}for(let xt=0;xt<F;xt++)for(let kt=0;kt<z;kt++){const ne=S+kt+it*xt,fe=S+kt+it*(xt+1),w=S+(kt+1)+it*(xt+1),W=S+(kt+1)+it*xt;m.push(ne,fe,W),m.push(fe,w,W),q+=6}d.addGroup(M,q,N),M+=q,S+=J}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Sl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function uo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function kn(o){const n={};for(let a=0;a<o.length;a++){const s=uo(o[a]);for(const u in s)n[u]=s[u]}return n}function jE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function pS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ue.workingColorSpace}const QE={clone:uo,merge:kn};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ra extends Ec{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=uo(n.uniforms),this.uniformsGroups=jE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class mS extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=Ea}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new ut,mv=new qe,gv=new qe;class Ti extends mS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=ml*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(or.x,or.y).multiplyScalar(-n/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(or.x,or.y).multiplyScalar(-n/or.z)}getViewSize(n,a){return this.getViewBounds(n,mv,gv),a.subVectors(gv,mv)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(fl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/m,a-=h.offsetY*s/g,u*=h.width/m,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Zs=-90,js=1;class $E extends $n{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ti(Zs,js,n,a);u.layers=this.layers,this.add(u);const f=new Ti(Zs,js,n,a);f.layers=this.layers,this.add(f);const h=new Ti(Zs,js,n,a);h.layers=this.layers,this.add(h);const d=new Ti(Zs,js,n,a);d.layers=this.layers,this.add(d);const m=new Ti(Zs,js,n,a);m.layers=this.layers,this.add(m);const g=new Ti(Zs,js,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,m]=a;for(const g of a)this.remove(g);if(n===Ea)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(n===xc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,g,x]=this.children,p=n.getRenderTarget(),S=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),T=n.xr.enabled;n.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,m),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=b,n.setRenderTarget(s,5,u),n.render(a,x),n.setRenderTarget(p,S,M),n.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class gS extends Yn{constructor(n,a,s,u,f,h,d,m,g,x){n=n!==void 0?n:[],a=a!==void 0?a:ao,super(n,a,s,u,f,h,d,m,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class tT extends Qr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new gS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:zi}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Sl(5,5,5),f=new Ra({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:cr});f.uniforms.tEquirect.value=a;const h=new ta(u,f),d=a.minFilter;return a.minFilter===ur&&(a.minFilter=zi),new $E(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class eT extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Aa,this.environmentIntensity=1,this.environmentRotation=new Aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class nT extends Bi{constructor(n,a,s,u=1){super(n,a,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(n){return super.copy(n),this.meshPerAttribute=n.meshPerAttribute,this}toJSON(){const n=super.toJSON();return n.meshPerAttribute=this.meshPerAttribute,n.isInstancedBufferAttribute=!0,n}}const Eh=new ut,iT=new ut,aT=new pe;class Xr{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Eh.subVectors(s,a).cross(iT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Eh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||aT.getNormalMatrix(n),u=this.coplanarPoint(Eh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Cp,sc=new ut;class _S{constructor(n=new Xr,a=new Xr,s=new Xr,u=new Xr,f=new Xr,h=new Xr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Ea){const s=this.planes,u=n.elements,f=u[0],h=u[1],d=u[2],m=u[3],g=u[4],x=u[5],p=u[6],S=u[7],M=u[8],T=u[9],b=u[10],y=u[11],v=u[12],L=u[13],U=u[14],D=u[15];if(s[0].setComponents(m-f,S-g,y-M,D-v).normalize(),s[1].setComponents(m+f,S+g,y+M,D+v).normalize(),s[2].setComponents(m+h,S+x,y+T,D+L).normalize(),s[3].setComponents(m-h,S-x,y-T,D-L).normalize(),s[4].setComponents(m-d,S-p,y-b,D-U).normalize(),a===Ea)s[5].setComponents(m+d,S+p,y+b,D+U).normalize();else if(a===xc)s[5].setComponents(d,p,b,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Hr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(n){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(sc.x=u.normal.x>0?n.max.x:n.min.x,sc.y=u.normal.y>0?n.max.y:n.min.y,sc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(sc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ul extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}class rT extends Yn{constructor(n,a,s,u,f,h,d,m,g){super(n,a,s,u,f,h,d,m,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vS extends Yn{constructor(n,a,s,u,f,h,d,m,g,x=eo){if(x!==eo&&x!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&x===eo&&(s=jr),s===void 0&&x===oo&&(s=so),super(null,u,f,h,d,m,x,s,g),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=d!==void 0?d:Ii,this.minFilter=m!==void 0?m:Ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class xl extends hr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),m=Math.floor(u),g=d+1,x=m+1,p=n/d,S=a/m,M=[],T=[],b=[],y=[];for(let v=0;v<x;v++){const L=v*S-h;for(let U=0;U<g;U++){const D=U*p-f;T.push(D,-L,0),b.push(0,0,1),y.push(U/d),y.push(1-v/m)}}for(let v=0;v<m;v++)for(let L=0;L<d;L++){const U=L+g*v,D=L+g*(v+1),V=L+1+g*(v+1),B=L+1+g*v;M.push(U,D,B),M.push(D,V,B)}this.setIndex(M),this.setAttribute("position",new Zr(T,3)),this.setAttribute("normal",new Zr(b,3)),this.setAttribute("uv",new Zr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new xl(n.width,n.height,n.widthSegments,n.heightSegments)}}class sT extends Ec{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class oT extends Ec{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class lT extends mS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,m=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=x*this.view.offsetY,m=d-x*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class uT extends hr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(n){return super.copy(n),this.instanceCount=n.instanceCount,this}toJSON(){const n=super.toJSON();return n.instanceCount=this.instanceCount,n.isInstancedBufferGeometry=!0,n}}class cT extends Ti{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n}}function _v(o,n,a,s){const u=fT(s);switch(a){case Jv:return o*n;case tS:return o*n;case eS:return o*n*2;case nS:return o*n/u.components*u.byteLength;case Tp:return o*n/u.components*u.byteLength;case iS:return o*n*2/u.components*u.byteLength;case bp:return o*n*2/u.components*u.byteLength;case $v:return o*n*3/u.components*u.byteLength;case Pi:return o*n*4/u.components*u.byteLength;case Ap:return o*n*4/u.components*u.byteLength;case fc:case dc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case hc:case pc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Wh:case jh:return Math.max(o,16)*Math.max(n,8)/4;case qh:case Zh:return Math.max(o,8)*Math.max(n,8)/2;case Qh:case Kh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case tp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case ep:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case np:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case rp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case sp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case lp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case up:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case cp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case fp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case dp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case mc:case hp:case pp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case aS:case mp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case gp:case _p:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function fT(o){switch(o){case ba:case jv:return{byteLength:1,components:1};case pl:case Qv:case gl:return{byteLength:2,components:1};case Mp:case Ep:return{byteLength:2,components:4};case jr:case yp:case Ma:return{byteLength:4,components:1};case Kv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function SS(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function dT(o){const n=new WeakMap;function a(d,m){const g=d.array,x=d.usage,p=g.byteLength,S=o.createBuffer();o.bindBuffer(m,S),o.bufferData(m,g,x),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,m,g){const x=m.array,p=m.updateRanges;if(o.bindBuffer(g,d),p.length===0)o.bufferSubData(g,0,x);else{p.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<p.length;M++){const T=p[S],b=p[M];b.start<=T.start+T.count+1?T.count=Math.max(T.count,b.start+b.count-T.start):(++S,p[S]=b)}p.length=S+1;for(let M=0,T=p.length;M<T;M++){const b=p[M];o.bufferSubData(g,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=n.get(d);m&&(o.deleteBuffer(m.buffer),n.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=n.get(d);(!x||x.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=n.get(d);if(g===void 0)n.set(d,a(d,m));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,m),g.version=d.version}}return{get:u,remove:f,update:h}}var hT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pT=`#ifdef USE_ALPHAHASH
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
#endif`,mT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_T=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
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
#endif`,xT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yT=`#ifdef USE_BATCHING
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
#endif`,MT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ET=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AT=`#ifdef USE_IRIDESCENCE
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
#endif`,RT=`#ifdef USE_BUMPMAP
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
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PT=`#define PI 3.141592653589793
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
} // validated`,IT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,BT=`vec3 transformedNormal = objectNormal;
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
#endif`,FT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XT="gl_FragColor = linearToOutputTexel( gl_FragColor );",kT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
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
#endif`,qT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,d1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,Sb=`#if DEPTH_PACKING == 3200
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
}`,xb=`#define DISTANCE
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
}`,yb=`#define DISTANCE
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,bb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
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
}`,Db=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Nb=`#define NORMAL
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
}`,Lb=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Bb=`#define TOON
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
}`,Fb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Xb=`uniform vec3 color;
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
}`,kb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:hT,alphahash_pars_fragment:pT,alphamap_fragment:mT,alphamap_pars_fragment:gT,alphatest_fragment:_T,alphatest_pars_fragment:vT,aomap_fragment:ST,aomap_pars_fragment:xT,batching_pars_vertex:yT,batching_vertex:MT,begin_vertex:ET,beginnormal_vertex:TT,bsdfs:bT,iridescence_fragment:AT,bumpmap_pars_fragment:RT,clipping_planes_fragment:CT,clipping_planes_pars_fragment:wT,clipping_planes_pars_vertex:DT,clipping_planes_vertex:UT,color_fragment:NT,color_pars_fragment:LT,color_pars_vertex:OT,color_vertex:zT,common:PT,cube_uv_reflection_fragment:IT,defaultnormal_vertex:BT,displacementmap_pars_vertex:FT,displacementmap_vertex:HT,emissivemap_fragment:GT,emissivemap_pars_fragment:VT,colorspace_fragment:XT,colorspace_pars_fragment:kT,envmap_fragment:YT,envmap_common_pars_fragment:qT,envmap_pars_fragment:WT,envmap_pars_vertex:ZT,envmap_physical_pars_fragment:r1,envmap_vertex:jT,fog_vertex:QT,fog_pars_vertex:KT,fog_fragment:JT,fog_pars_fragment:$T,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:a1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:u1,lights_physical_fragment:c1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:h1,lights_fragment_end:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:v1,map_fragment:S1,map_pars_fragment:x1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:T1,morphinstance_vertex:b1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:w1,normal_fragment_begin:D1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:L1,normal_vertex:O1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:F1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:X1,dithering_fragment:k1,dithering_pars_fragment:Y1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:K1,skinbase_vertex:J1,skinning_pars_vertex:$1,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:rb,transmission_fragment:sb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:ub,uv_vertex:cb,worldpos_vertex:fb,background_vert:db,background_frag:hb,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:_b,depth_vert:vb,depth_frag:Sb,distanceRGBA_vert:xb,distanceRGBA_frag:yb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:bb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Ub,meshnormal_vert:Nb,meshnormal_frag:Lb,meshphong_vert:Ob,meshphong_frag:zb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Bb,meshtoon_frag:Fb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:Xb,sprite_vert:kb,sprite_frag:Yb},Vt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:kn([Vt.points,Vt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:kn([Vt.common,Vt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:kn([Vt.sprite,Vt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:kn([Vt.lights,Vt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const oc={r:0,b:0,g:0},Gr=new Aa,qb=new mn;function Wb(o,n,a,s,u,f,h){const d=new Oe(0);let m=f===!0?0:1,g,x,p=null,S=0,M=null;function T(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?a:n).get(D)),D}function b(U){let D=!1;const V=T(U);V===null?v(d,m):V&&V.isColor&&(v(V,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,D){const V=T(D);V&&(V.isCubeTexture||V.mapping===Mc)?(x===void 0&&(x=new ta(new Sl(1,1,1),new Ra({name:"BackgroundCubeMaterial",uniforms:uo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(B,z,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(x)),Gr.copy(D.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),x.material.uniforms.envMap.value=V,x.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Gr)),x.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Fe,(p!==V||S!==V.version||M!==o.toneMapping)&&(x.material.needsUpdate=!0,p=V,S=V.version,M=o.toneMapping),x.layers.enableAll(),U.unshift(x,x.geometry,x.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new ta(new xl(2,2),new Ra({name:"BackgroundMaterial",uniforms:uo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Fe,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||S!==V.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=V,S=V.version,M=o.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function v(U,D){U.getRGB(oc,pS(o)),s.buffers.color.setClear(oc.r,oc.g,oc.b,D,h)}function L(){x!==void 0&&(x.geometry.dispose(),x.material.dispose()),g!==void 0&&(g.geometry.dispose(),g.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(U,D=1){d.set(U),m=D,v(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,v(d,m)},render:b,addToRenderList:y,dispose:L}}function Zb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=S(null);let f=u,h=!1;function d(C,P,st,nt,tt){let it=!1;const H=p(nt,st,P);f!==H&&(f=H,g(f.object)),it=M(C,nt,st,tt),it&&T(C,nt,st,tt),tt!==null&&n.update(tt,o.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,D(C,P,st,nt),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(tt).buffer))}function m(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function x(C){return o.deleteVertexArray(C)}function p(C,P,st){const nt=st.wireframe===!0;let tt=s[C.id];tt===void 0&&(tt={},s[C.id]=tt);let it=tt[P.id];it===void 0&&(it={},tt[P.id]=it);let H=it[nt];return H===void 0&&(H=S(m()),it[nt]=H),H}function S(C){const P=[],st=[],nt=[];for(let tt=0;tt<a;tt++)P[tt]=0,st[tt]=0,nt[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:st,attributeDivisors:nt,object:C,attributes:{},index:null}}function M(C,P,st,nt){const tt=f.attributes,it=P.attributes;let H=0;const J=st.getAttributes();for(const q in J)if(J[q].location>=0){const xt=tt[q];let kt=it[q];if(kt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(kt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(kt=C.instanceColor)),xt===void 0||xt.attribute!==kt||kt&&xt.data!==kt.data)return!0;H++}return f.attributesNum!==H||f.index!==nt}function T(C,P,st,nt){const tt={},it=P.attributes;let H=0;const J=st.getAttributes();for(const q in J)if(J[q].location>=0){let xt=it[q];xt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor));const kt={};kt.attribute=xt,xt&&xt.data&&(kt.data=xt.data),tt[q]=kt,H++}f.attributes=tt,f.attributesNum=H,f.index=nt}function b(){const C=f.newAttributes;for(let P=0,st=C.length;P<st;P++)C[P]=0}function y(C){v(C,0)}function v(C,P){const st=f.newAttributes,nt=f.enabledAttributes,tt=f.attributeDivisors;st[C]=1,nt[C]===0&&(o.enableVertexAttribArray(C),nt[C]=1),tt[C]!==P&&(o.vertexAttribDivisor(C,P),tt[C]=P)}function L(){const C=f.newAttributes,P=f.enabledAttributes;for(let st=0,nt=P.length;st<nt;st++)P[st]!==C[st]&&(o.disableVertexAttribArray(st),P[st]=0)}function U(C,P,st,nt,tt,it,H){H===!0?o.vertexAttribIPointer(C,P,st,tt,it):o.vertexAttribPointer(C,P,st,nt,tt,it)}function D(C,P,st,nt){b();const tt=nt.attributes,it=st.getAttributes(),H=P.defaultAttributeValues;for(const J in it){const q=it[J];if(q.location>=0){let St=tt[J];if(St===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const xt=St.normalized,kt=St.itemSize,ne=n.get(St);if(ne===void 0)continue;const fe=ne.buffer,w=ne.type,W=ne.bytesPerElement,gt=w===o.INT||w===o.UNSIGNED_INT||St.gpuType===yp;if(St.isInterleavedBufferAttribute){const ft=St.data,Dt=ft.stride,It=St.offset;if(ft.isInstancedInterleavedBuffer){for(let Xt=0;Xt<q.locationSize;Xt++)v(q.location+Xt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Xt=0;Xt<q.locationSize;Xt++)y(q.location+Xt);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let Xt=0;Xt<q.locationSize;Xt++)U(q.location+Xt,kt/q.locationSize,w,xt,Dt*W,(It+kt/q.locationSize*Xt)*W,gt)}else{if(St.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)v(q.location+ft,St.meshPerAttribute);C.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,fe);for(let ft=0;ft<q.locationSize;ft++)U(q.location+ft,kt/q.locationSize,w,xt,kt*W,kt/q.locationSize*ft*W,gt)}}else if(H!==void 0){const xt=H[J];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(q.location,xt);break;case 3:o.vertexAttrib3fv(q.location,xt);break;case 4:o.vertexAttrib4fv(q.location,xt);break;default:o.vertexAttrib1fv(q.location,xt)}}}}L()}function V(){F();for(const C in s){const P=s[C];for(const st in P){const nt=P[st];for(const tt in nt)x(nt[tt].object),delete nt[tt];delete P[st]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const P=s[C.id];for(const st in P){const nt=P[st];for(const tt in nt)x(nt[tt].object),delete nt[tt];delete P[st]}delete s[C.id]}function z(C){for(const P in s){const st=s[P];if(st[C.id]===void 0)continue;const nt=st[C.id];for(const tt in nt)x(nt[tt].object),delete nt[tt];delete st[C.id]}}function F(){N(),h=!0,f!==u&&(f=u,g(f.object))}function N(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:F,resetDefaultState:N,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:y,disableUnusedAttributes:L}}function jb(o,n,a){let s;function u(g){s=g}function f(g,x){o.drawArrays(s,g,x),a.update(x,s,1)}function h(g,x,p){p!==0&&(o.drawArraysInstanced(s,g,x,p),a.update(x,s,p))}function d(g,x,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,x,0,p);let M=0;for(let T=0;T<p;T++)M+=x[T];a.update(M,s,1)}function m(g,x,p,S){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<g.length;T++)h(g[T],x[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,x,0,S,0,p);let T=0;for(let b=0;b<p;b++)T+=x[b]*S[b];a.update(T,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Qb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const z=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Pi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const F=z===gl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(z!==ba&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ma&&!F)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const x=m(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const p=a.logarithmicDepthBuffer===!0,S=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=T>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:b,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:D,vertexTextures:V,maxSamples:B}}function Kb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Xr,d=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||s!==0||u;return u=S,s=p.length,M},this.beginShadows=function(){f=!0,x(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){a=x(p,S,0)},this.setState=function(p,S,M){const T=p.clippingPlanes,b=p.clipIntersection,y=p.clipShadows,v=o.get(p);if(!u||T===null||T.length===0||f&&!y)f?x(null):g();else{const L=f?0:s,U=L*4;let D=v.clippingState||null;m.value=D,D=x(T,S,U,M);for(let V=0;V!==U;++V)D[V]=a[V];v.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function g(){m.value!==a&&(m.value=a,m.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function x(p,S,M,T){const b=p!==null?p.length:0;let y=null;if(b!==0){if(y=m.value,T!==!0||y===null){const v=M+b*4,L=S.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<v)&&(y=new Float32Array(v));for(let U=0,D=M;U!==b;++U,D+=4)h.copy(p[U]).applyMatrix4(L,d),h.normal.toArray(y,D),y[D+3]=h.constant}m.value=y,m.needsUpdate=!0}return n.numPlanes=b,n.numIntersection=0,y}}function Jb(o){let n=new WeakMap;function a(h,d){return d===Vh?h.mapping=ao:d===Xh&&(h.mapping=ro),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vh||d===Xh)if(n.has(h)){const m=n.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const g=new tT(m.height);return g.fromEquirectangularTexture(o,h),n.set(h,g),h.addEventListener("dispose",u),a(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=n.get(d);m!==void 0&&(n.delete(d),m.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const $s=4,vv=[.125,.215,.35,.446,.526,.582],qr=20,Th=new lT,Sv=new Oe;let bh=null,Ah=0,Rh=0,Ch=!1;const kr=(1+Math.sqrt(5))/2,Qs=1/kr,xv=[new ut(-kr,Qs,0),new ut(kr,Qs,0),new ut(-Qs,0,kr),new ut(Qs,0,kr),new ut(0,kr,-Qs),new ut(0,kr,Qs),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)];class yv{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(bh,Ah,Rh),this._renderer.xr.enabled=Ch,n.scissorTest=!1,lc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===ao||n.mapping===ro?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:gl,format:Pi,colorSpace:lo,depthBuffer:!1},u=Mv(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mv(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$b(f)),this._blurMaterial=tA(f,n,a)}return u}_compileMaterial(n){const a=new ta(this._lodPlanes[0],n);this._renderer.compile(a,Th)}_sceneToCubeUV(n,a,s,u){const d=new Ti(90,1,a,s),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,p=x.autoClear,S=x.toneMapping;x.getClearColor(Sv),x.toneMapping=fr,x.autoClear=!1;const M=new fS({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),T=new ta(new Sl,M);let b=!1;const y=n.background;y?y.isColor&&(M.color.copy(y),n.background=null,b=!0):(M.color.copy(Sv),b=!0);for(let v=0;v<6;v++){const L=v%3;L===0?(d.up.set(0,m[v],0),d.lookAt(g[v],0,0)):L===1?(d.up.set(0,0,m[v]),d.lookAt(0,g[v],0)):(d.up.set(0,m[v],0),d.lookAt(0,0,g[v]));const U=this._cubeSize;lc(u,L*U,v>2?U:0,U,U),x.setRenderTarget(u),b&&x.render(T,d),x.render(n,d)}T.geometry.dispose(),T.material.dispose(),x.toneMapping=S,x.autoClear=p,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===ao||n.mapping===ro;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ev());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new ta(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const m=this._cubeSize;lc(a,0,0,3*m,2*m),s.setRenderTarget(a),s.render(h,Th)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=xv[(u-f-1)%xv.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const m=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,p=new ta(this._lodPlanes[u],g),S=g.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),b=f/T,y=isFinite(f)?1+Math.floor(x*b):qr;y>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${qr}`);const v=[];let L=0;for(let z=0;z<qr;++z){const F=z/b,N=Math.exp(-F*F/2);v.push(N),z===0?L+=N:z<y&&(L+=2*N)}for(let z=0;z<v.length;z++)v[z]=v[z]/L;S.envMap.value=n.texture,S.samples.value=y,S.weights.value=v,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:U}=this;S.dTheta.value=T,S.mipInt.value=U-s;const D=this._sizeLods[u],V=3*D*(u>U-$s?u-U+$s:0),B=4*(this._cubeSize-D);lc(a,V,B,3*D,2*D),m.setRenderTarget(a),m.render(p,Th)}}function $b(o){const n=[],a=[],s=[];let u=o;const f=o-$s+1+vv.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let m=1/d;h>o-$s?m=vv[h-o+$s-1]:h===0&&(m=0),s.push(m);const g=1/(d-2),x=-g,p=1+g,S=[x,x,p,x,p,p,x,x,p,p,x,p],M=6,T=6,b=3,y=2,v=1,L=new Float32Array(b*T*M),U=new Float32Array(y*T*M),D=new Float32Array(v*T*M);for(let B=0;B<M;B++){const z=B%3*2/3-1,F=B>2?0:-1,N=[z,F,0,z+2/3,F,0,z+2/3,F+1,0,z,F,0,z+2/3,F+1,0,z,F+1,0];L.set(N,b*T*B),U.set(S,y*T*B);const C=[B,B,B,B,B,B];D.set(C,v*T*B)}const V=new hr;V.setAttribute("position",new Bi(L,b)),V.setAttribute("uv",new Bi(U,y)),V.setAttribute("faceIndex",new Bi(D,v)),n.push(V),u>$s&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function Mv(o,n,a){const s=new Qr(o,n,a);return s.texture.mapping=Mc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function lc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function tA(o,n,a){const s=new Float32Array(qr),u=new ut(0,1,0);return new Ra({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:wp(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Ev(){return new Ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Tv(){return new Ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function wp(){return`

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
	`}function eA(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const m=d.mapping,g=m===Vh||m===Xh,x=m===ao||m===ro;if(g||x){let p=n.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return a===null&&(a=new yv(o)),p=g?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return g&&M&&M.height>0||x&&M&&u(M)?(a===null&&(a=new yv(o)),p=g?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let m=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&m++;return m===g}function f(d){const m=d.target;m.removeEventListener("dispose",f);const g=n.get(m);g!==void 0&&(n.delete(m),g.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function nA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Js("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function iA(o,n,a,s){const u={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&n.remove(S.index);for(const T in S.attributes)n.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(n.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function d(p,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,a.memory.geometries++),S}function m(p){const S=p.attributes;for(const M in S)n.update(S[M],o.ARRAY_BUFFER)}function g(p){const S=[],M=p.index,T=p.attributes.position;let b=0;if(M!==null){const L=M.array;b=M.version;for(let U=0,D=L.length;U<D;U+=3){const V=L[U+0],B=L[U+1],z=L[U+2];S.push(V,B,B,z,z,V)}}else if(T!==void 0){const L=T.array;b=T.version;for(let U=0,D=L.length/3-1;U<D;U+=3){const V=U+0,B=U+1,z=U+2;S.push(V,B,B,z,z,V)}}else return;const y=new(sS(S)?hS:dS)(S,1);y.version=b;const v=f.get(p);v&&n.remove(v),f.set(p,y)}function x(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:d,update:m,getWireframeAttribute:x}}function aA(o,n,a){let s;function u(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function m(S,M){o.drawElements(s,M,f,S*h),a.update(M,s,1)}function g(S,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,S*h,T),a.update(M,s,T))}function x(S,M,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,T);let y=0;for(let v=0;v<T;v++)y+=M[v];a.update(y,s,1)}function p(S,M,T,b){if(T===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<S.length;v++)g(S[v]/h,M[v],b[v]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,b,0,T);let v=0;for(let L=0;L<T;L++)v+=M[L]*b[L];a.update(v,s,1)}}this.setMode=u,this.setIndex=d,this.render=m,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=p}function rA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function sA(o,n,a){const s=new WeakMap,u=new on;function f(h,d,m){const g=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=x!==void 0?x.length:0;let S=s.get(d);if(S===void 0||S.count!==p){let C=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;T===!0&&(D=1),b===!0&&(D=2),y===!0&&(D=3);let V=d.attributes.position.count*D,B=1;V>n.maxTextureSize&&(B=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const z=new Float32Array(V*B*4*p),F=new lS(z,V,B,p);F.type=Ma,F.needsUpdate=!0;const N=D*4;for(let P=0;P<p;P++){const st=v[P],nt=L[P],tt=U[P],it=V*B*4*P;for(let H=0;H<st.count;H++){const J=H*N;T===!0&&(u.fromBufferAttribute(st,H),z[it+J+0]=u.x,z[it+J+1]=u.y,z[it+J+2]=u.z,z[it+J+3]=0),b===!0&&(u.fromBufferAttribute(nt,H),z[it+J+4]=u.x,z[it+J+5]=u.y,z[it+J+6]=u.z,z[it+J+7]=0),y===!0&&(u.fromBufferAttribute(tt,H),z[it+J+8]=u.x,z[it+J+9]=u.y,z[it+J+10]=u.z,z[it+J+11]=tt.itemSize===4?u.w:1)}}S={count:p,texture:F,size:new qe(V,B)},s.set(d,S),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let T=0;for(let y=0;y<g.length;y++)T+=g[y];const b=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",b),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",S.texture,a),m.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function oA(o,n,a,s){let u=new WeakMap;function f(m){const g=s.render.frame,x=m.geometry,p=n.get(m,x);if(u.get(p)!==g&&(n.update(p),u.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),u.get(m)!==g&&(a.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&a.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,g))),m.isSkinnedMesh){const S=m.skeleton;u.get(S)!==g&&(S.update(),u.set(S,g))}return p}function h(){u=new WeakMap}function d(m){const g=m.target;g.removeEventListener("dispose",d),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:h}}const xS=new Yn,bv=new vS(1,1),yS=new lS,MS=new IE,ES=new gS,Av=[],Rv=[],Cv=new Float32Array(16),wv=new Float32Array(9),Dv=new Float32Array(4);function ho(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=Av[u];if(f===void 0&&(f=new Float32Array(u),Av[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function Sn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function xn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Tc(o,n){let a=Rv[n];a===void 0&&(a=new Int32Array(n),Rv[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function lA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function uA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2fv(this.addr,n),xn(a,n)}}function cA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(Sn(a,n))return;o.uniform3fv(this.addr,n),xn(a,n)}}function fA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4fv(this.addr,n),xn(a,n)}}function dA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;Dv.set(s),o.uniformMatrix2fv(this.addr,!1,Dv),xn(a,s)}}function hA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;wv.set(s),o.uniformMatrix3fv(this.addr,!1,wv),xn(a,s)}}function pA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;Cv.set(s),o.uniformMatrix4fv(this.addr,!1,Cv),xn(a,s)}}function mA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function gA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2iv(this.addr,n),xn(a,n)}}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Sn(a,n))return;o.uniform3iv(this.addr,n),xn(a,n)}}function vA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4iv(this.addr,n),xn(a,n)}}function SA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2uiv(this.addr,n),xn(a,n)}}function yA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Sn(a,n))return;o.uniform3uiv(this.addr,n),xn(a,n)}}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4uiv(this.addr,n),xn(a,n)}}function EA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(bv.compareFunction=rS,f=bv):f=xS,a.setTexture2D(n||f,u)}function TA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||MS,u)}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||ES,u)}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||yS,u)}function RA(o){switch(o){case 5126:return lA;case 35664:return uA;case 35665:return cA;case 35666:return fA;case 35674:return dA;case 35675:return hA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return _A;case 35669:case 35673:return vA;case 5125:return SA;case 36294:return xA;case 36295:return yA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return EA;case 35679:case 36299:case 36307:return TA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return AA}}function CA(o,n){o.uniform1fv(this.addr,n)}function wA(o,n){const a=ho(n,this.size,2);o.uniform2fv(this.addr,a)}function DA(o,n){const a=ho(n,this.size,3);o.uniform3fv(this.addr,a)}function UA(o,n){const a=ho(n,this.size,4);o.uniform4fv(this.addr,a)}function NA(o,n){const a=ho(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function LA(o,n){const a=ho(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function OA(o,n){const a=ho(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function zA(o,n){o.uniform1iv(this.addr,n)}function PA(o,n){o.uniform2iv(this.addr,n)}function IA(o,n){o.uniform3iv(this.addr,n)}function BA(o,n){o.uniform4iv(this.addr,n)}function FA(o,n){o.uniform1uiv(this.addr,n)}function HA(o,n){o.uniform2uiv(this.addr,n)}function GA(o,n){o.uniform3uiv(this.addr,n)}function VA(o,n){o.uniform4uiv(this.addr,n)}function XA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||xS,f[h])}function kA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||MS,f[h])}function YA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||ES,f[h])}function qA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||yS,f[h])}function WA(o){switch(o){case 5126:return CA;case 35664:return wA;case 35665:return DA;case 35666:return UA;case 35674:return NA;case 35675:return LA;case 35676:return OA;case 5124:case 35670:return zA;case 35667:case 35671:return PA;case 35668:case 35672:return IA;case 35669:case 35673:return BA;case 5125:return FA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return XA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return qA}}class ZA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=RA(a.type)}}class jA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=WA(a.type)}}class QA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function Uv(o,n){o.seq.push(n),o.map[n.id]=n}function KA(o,n,a){const s=o.name,u=s.length;for(wh.lastIndex=0;;){const f=wh.exec(s),h=wh.lastIndex;let d=f[1];const m=f[2]==="]",g=f[3];if(m&&(d=d|0),g===void 0||g==="["&&h+2===u){Uv(a,g===void 0?new ZA(d,o,n):new jA(d,o,n));break}else{let p=a.map[d];p===void 0&&(p=new QA(d),Uv(a,p)),a=p}}}class gc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);KA(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(n,m.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function Nv(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const JA=37297;let $A=0;function tR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Lv=new pe;function eR(o){Ue._getMatrix(Lv,Ue.workingColorSpace,o);const n=`mat3( ${Lv.elements.map(a=>a.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Sc:return[n,"LinearTransferOETF"];case Fe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Ov(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+tR(o.getShaderSource(n),h)}else return u}function nR(o,n){const a=eR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function iR(o,n){let a;switch(n){case WM:a="Linear";break;case ZM:a="Reinhard";break;case jM:a="Cineon";break;case QM:a="ACESFilmic";break;case JM:a="AgX";break;case $M:a="Neutral";break;case KM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const uc=new ut;function aR(){Ue.getLuminanceCoefficients(uc);const o=uc.x.toFixed(4),n=uc.y.toFixed(4),a=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function sR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function oR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function cl(o){return o!==""}function zv(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Pv(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const lR=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(o){return o.replace(lR,cR)}const uR=new Map;function cR(o,n){let a=me[n];if(a===void 0){const s=uR.get(n);if(s!==void 0)a=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return vp(a)}const fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(o){return o.replace(fR,dR)}function dR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Bv(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function hR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===qv?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===AM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(n="SHADOWMAP_TYPE_VSM"),n}function pR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case ro:n="ENVMAP_TYPE_CUBE";break;case Mc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function mR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ro:n="ENVMAP_MODE_REFRACTION";break}return n}function gR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wv:n="ENVMAP_BLENDING_MULTIPLY";break;case YM:n="ENVMAP_BLENDING_MIX";break;case qM:n="ENVMAP_BLENDING_ADD";break}return n}function _R(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function vR(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const m=hR(a),g=pR(a),x=mR(a),p=gR(a),S=_R(a),M=rR(a),T=sR(f),b=u.createProgram();let y,v,L=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(cl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(cl).join(`
`),v.length>0&&(v+=`
`)):(y=[Bv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),v=[Bv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+x:"",a.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==fr?"#define TONE_MAPPING":"",a.toneMapping!==fr?me.tonemapping_pars_fragment:"",a.toneMapping!==fr?iR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,nR("linearToOutputTexel",a.outputColorSpace),aR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(cl).join(`
`)),h=vp(h),h=zv(h,a),h=Pv(h,a),d=vp(d),d=zv(d,a),d=Pv(d,a),h=Iv(h),d=Iv(d),a.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",a.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const U=L+y+h,D=L+v+d,V=Nv(u,u.VERTEX_SHADER,U),B=Nv(u,u.FRAGMENT_SHADER,D);u.attachShader(b,V),u.attachShader(b,B),a.index0AttributeName!==void 0?u.bindAttribLocation(b,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function z(P){if(o.debug.checkShaderErrors){const st=u.getProgramInfoLog(b).trim(),nt=u.getShaderInfoLog(V).trim(),tt=u.getShaderInfoLog(B).trim();let it=!0,H=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(it=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,V,B);else{const J=Ov(u,V,"vertex"),q=Ov(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+st+`
`+J+`
`+q)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(nt===""||tt==="")&&(H=!1);H&&(P.diagnostics={runnable:it,programLog:st,vertexShader:{log:nt,prefix:y},fragmentShader:{log:tt,prefix:v}})}u.deleteShader(V),u.deleteShader(B),F=new gc(u,b),N=oR(u,b)}let F;this.getUniforms=function(){return F===void 0&&z(this),F};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(b,JA)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=$A++,this.cacheKey=n,this.usedTimes=1,this.program=b,this.vertexShader=V,this.fragmentShader=B,this}let SR=0;class xR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new yR(n),a.set(n,s)),s}}class yR{constructor(n){this.id=SR++,this.code=n,this.usedTimes=0}}function MR(o,n,a,s,u,f,h){const d=new uS,m=new xR,g=new Set,x=[],p=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(N){return g.add(N),N===0?"uv":`uv${N}`}function y(N,C,P,st,nt){const tt=st.fog,it=nt.geometry,H=N.isMeshStandardMaterial?st.environment:null,J=(N.isMeshStandardMaterial?a:n).get(N.envMap||H),q=J&&J.mapping===Mc?J.image.height:null,St=T[N.type];N.precision!==null&&(M=u.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const xt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,kt=xt!==void 0?xt.length:0;let ne=0;it.morphAttributes.position!==void 0&&(ne=1),it.morphAttributes.normal!==void 0&&(ne=2),it.morphAttributes.color!==void 0&&(ne=3);let fe,w,W,gt;if(St){const ve=Ji[St];fe=ve.vertexShader,w=ve.fragmentShader}else fe=N.vertexShader,w=N.fragmentShader,m.update(N),W=m.getVertexShaderID(N),gt=m.getFragmentShaderID(N);const ft=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),It=nt.isInstancedMesh===!0,Xt=nt.isBatchedMesh===!0,Ct=!!N.map,Nt=!!N.matcap,Re=!!J,k=!!N.aoMap,an=!!N.lightMap,re=!!N.bumpMap,Jt=!!N.normalMap,Tt=!!N.displacementMap,_e=!!N.emissiveMap,Wt=!!N.metalnessMap,O=!!N.roughnessMap,A=N.anisotropy>0,at=N.clearcoat>0,vt=N.dispersion>0,yt=N.iridescence>0,_t=N.sheen>0,Qt=N.transmission>0,Ht=A&&!!N.anisotropyMap,Gt=at&&!!N.clearcoatMap,bt=at&&!!N.clearcoatNormalMap,dt=at&&!!N.clearcoatRoughnessMap,wt=yt&&!!N.iridescenceMap,Yt=yt&&!!N.iridescenceThicknessMap,Zt=_t&&!!N.sheenColorMap,Et=_t&&!!N.sheenRoughnessMap,$t=!!N.specularMap,Ot=!!N.specularColorMap,se=!!N.specularIntensityMap,G=Qt&&!!N.transmissionMap,At=Qt&&!!N.thicknessMap,ct=!!N.gradientMap,ht=!!N.alphaMap,Ut=N.alphaTest>0,zt=!!N.alphaHash,oe=!!N.extensions;let He=fr;N.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(He=o.toneMapping);const ln={shaderID:St,shaderType:N.type,shaderName:N.name,vertexShader:fe,fragmentShader:w,defines:N.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:Xt,batchingColor:Xt&&nt._colorsTexture!==null,instancing:It,instancingColor:It&&nt.instanceColor!==null,instancingMorph:It&&nt.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:lo,alphaToCoverage:!!N.alphaToCoverage,map:Ct,matcap:Nt,envMap:Re,envMapMode:Re&&J.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:an,bumpMap:re,normalMap:Jt,displacementMap:S&&Tt,emissiveMap:_e,normalMapObjectSpace:Jt&&N.normalMapType===aE,normalMapTangentSpace:Jt&&N.normalMapType===iE,metalnessMap:Wt,roughnessMap:O,anisotropy:A,anisotropyMap:Ht,clearcoat:at,clearcoatMap:Gt,clearcoatNormalMap:bt,clearcoatRoughnessMap:dt,dispersion:vt,iridescence:yt,iridescenceMap:wt,iridescenceThicknessMap:Yt,sheen:_t,sheenColorMap:Zt,sheenRoughnessMap:Et,specularMap:$t,specularColorMap:Ot,specularIntensityMap:se,transmission:Qt,transmissionMap:G,thicknessMap:At,gradientMap:ct,opaque:N.transparent===!1&&N.blending===to&&N.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ut,alphaHash:zt,combine:N.combine,mapUv:Ct&&b(N.map.channel),aoMapUv:k&&b(N.aoMap.channel),lightMapUv:an&&b(N.lightMap.channel),bumpMapUv:re&&b(N.bumpMap.channel),normalMapUv:Jt&&b(N.normalMap.channel),displacementMapUv:Tt&&b(N.displacementMap.channel),emissiveMapUv:_e&&b(N.emissiveMap.channel),metalnessMapUv:Wt&&b(N.metalnessMap.channel),roughnessMapUv:O&&b(N.roughnessMap.channel),anisotropyMapUv:Ht&&b(N.anisotropyMap.channel),clearcoatMapUv:Gt&&b(N.clearcoatMap.channel),clearcoatNormalMapUv:bt&&b(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&b(N.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&b(N.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&b(N.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&b(N.sheenColorMap.channel),sheenRoughnessMapUv:Et&&b(N.sheenRoughnessMap.channel),specularMapUv:$t&&b(N.specularMap.channel),specularColorMapUv:Ot&&b(N.specularColorMap.channel),specularIntensityMapUv:se&&b(N.specularIntensityMap.channel),transmissionMapUv:G&&b(N.transmissionMap.channel),thicknessMapUv:At&&b(N.thicknessMap.channel),alphaMapUv:ht&&b(N.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Jt||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!it.attributes.uv&&(Ct||ht),fog:!!tt,useFog:N.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Dt,skinning:nt.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:ne,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:He,decodeVideoTexture:Ct&&N.map.isVideoTexture===!0&&Ue.getTransfer(N.map.colorSpace)===Fe,decodeVideoTextureEmissive:_e&&N.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(N.emissiveMap.colorSpace)===Fe,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===$i,flipSided:N.side===Jn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:oe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&N.extensions.multiDraw===!0||Xt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return ln.vertexUv1s=g.has(1),ln.vertexUv2s=g.has(2),ln.vertexUv3s=g.has(3),g.clear(),ln}function v(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const P in N.defines)C.push(P),C.push(N.defines[P]);return N.isRawShaderMaterial===!1&&(L(C,N),U(C,N),C.push(o.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function L(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function U(N,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),N.push(d.mask)}function D(N){const C=T[N.type];let P;if(C){const st=Ji[C];P=QE.clone(st.uniforms)}else P=N.uniforms;return P}function V(N,C){let P;for(let st=0,nt=x.length;st<nt;st++){const tt=x[st];if(tt.cacheKey===C){P=tt,++P.usedTimes;break}}return P===void 0&&(P=new vR(o,C,N,f),x.push(P)),P}function B(N){if(--N.usedTimes===0){const C=x.indexOf(N);x[C]=x[x.length-1],x.pop(),N.destroy()}}function z(N){m.remove(N)}function F(){m.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:D,acquireProgram:V,releaseProgram:B,releaseShaderCache:z,programs:x,dispose:F}}function ER(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function TR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function Fv(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function Hv(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(p,S,M,T,b,y){let v=o[n];return v===void 0?(v={id:p.id,object:p,geometry:S,material:M,groupOrder:T,renderOrder:p.renderOrder,z:b,group:y},o[n]=v):(v.id=p.id,v.object=p,v.geometry=S,v.material=M,v.groupOrder=T,v.renderOrder=p.renderOrder,v.z=b,v.group=y),n++,v}function d(p,S,M,T,b,y){const v=h(p,S,M,T,b,y);M.transmission>0?s.push(v):M.transparent===!0?u.push(v):a.push(v)}function m(p,S,M,T,b,y){const v=h(p,S,M,T,b,y);M.transmission>0?s.unshift(v):M.transparent===!0?u.unshift(v):a.unshift(v)}function g(p,S){a.length>1&&a.sort(p||TR),s.length>1&&s.sort(S||Fv),u.length>1&&u.sort(S||Fv)}function x(){for(let p=n,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:m,finish:x,sort:g}}function bR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new Hv,o.set(s,[h])):u>=f.length?(h=new Hv,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function AR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new Oe};break;case"SpotLight":a={position:new ut,direction:new ut,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":a={color:new Oe,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function RR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let CR=0;function wR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function DR(o){const n=new AR,a=RR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ut);const u=new ut,f=new mn,h=new mn;function d(g){let x=0,p=0,S=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let M=0,T=0,b=0,y=0,v=0,L=0,U=0,D=0,V=0,B=0,z=0;g.sort(wR);for(let N=0,C=g.length;N<C;N++){const P=g[N],st=P.color,nt=P.intensity,tt=P.distance,it=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)x+=st.r*nt,p+=st.g*nt,S+=st.b*nt;else if(P.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(P.sh.coefficients[H],nt);z++}else if(P.isDirectionalLight){const H=n.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,q=a.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.directionalShadow[M]=q,s.directionalShadowMap[M]=it,s.directionalShadowMatrix[M]=P.shadow.matrix,L++}s.directional[M]=H,M++}else if(P.isSpotLight){const H=n.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(st).multiplyScalar(nt),H.distance=tt,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,s.spot[b]=H;const J=P.shadow;if(P.map&&(s.spotLightMap[V]=P.map,V++,J.updateMatrices(P),P.castShadow&&B++),s.spotLightMatrix[b]=J.matrix,P.castShadow){const q=a.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.spotShadow[b]=q,s.spotShadowMap[b]=it,D++}b++}else if(P.isRectAreaLight){const H=n.get(P);H.color.copy(st).multiplyScalar(nt),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),s.rectArea[y]=H,y++}else if(P.isPointLight){const H=n.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const J=P.shadow,q=a.get(P);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,s.pointShadow[T]=q,s.pointShadowMap[T]=it,s.pointShadowMatrix[T]=P.shadow.matrix,U++}s.point[T]=H,T++}else if(P.isHemisphereLight){const H=n.get(P);H.skyColor.copy(P.color).multiplyScalar(nt),H.groundColor.copy(P.groundColor).multiplyScalar(nt),s.hemi[v]=H,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=p,s.ambient[2]=S;const F=s.hash;(F.directionalLength!==M||F.pointLength!==T||F.spotLength!==b||F.rectAreaLength!==y||F.hemiLength!==v||F.numDirectionalShadows!==L||F.numPointShadows!==U||F.numSpotShadows!==D||F.numSpotMaps!==V||F.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=b,s.rectArea.length=y,s.point.length=T,s.hemi.length=v,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=D+V-B,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=z,F.directionalLength=M,F.pointLength=T,F.spotLength=b,F.rectAreaLength=y,F.hemiLength=v,F.numDirectionalShadows=L,F.numPointShadows=U,F.numSpotShadows=D,F.numSpotMaps=V,F.numLightProbes=z,s.version=CR++)}function m(g,x){let p=0,S=0,M=0,T=0,b=0;const y=x.matrixWorldInverse;for(let v=0,L=g.length;v<L;v++){const U=g[v];if(U.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(U.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const D=s.rectArea[T];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(U.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),S++}else if(U.isHemisphereLight){const D=s.hemi[b];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(y),b++}}}return{setup:d,setupView:m,state:s}}function Gv(o){const n=new DR(o),a=[],s=[];function u(x){g.camera=x,a.length=0,s.length=0}function f(x){a.push(x)}function h(x){s.push(x)}function d(){n.setup(a)}function m(x){n.setupView(a,x)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:m,pushLight:f,pushShadow:h}}function UR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new Gv(o),n.set(u,[d])):f>=h.length?(d=new Gv(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const NR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LR=`uniform sampler2D shadow_pass;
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
}`;function OR(o,n,a){let s=new _S;const u=new qe,f=new qe,h=new on,d=new sT({depthPacking:nE}),m=new oT,g={},x=a.maxTextureSize,p={[dr]:Jn,[Jn]:dr,[$i]:$i},S=new Ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:NR,fragmentShader:LR}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new hr;T.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ta(T,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qv;let v=this.type;this.render=function(B,z,F){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const N=o.getRenderTarget(),C=o.getActiveCubeFace(),P=o.getActiveMipmapLevel(),st=o.state;st.setBlending(cr),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const nt=v!==ya&&this.type===ya,tt=v===ya&&this.type!==ya;for(let it=0,H=B.length;it<H;it++){const J=B[it],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;u.copy(q.mapSize);const St=q.getFrameExtents();if(u.multiply(St),f.copy(q.mapSize),(u.x>x||u.y>x)&&(u.x>x&&(f.x=Math.floor(x/St.x),u.x=f.x*St.x,q.mapSize.x=f.x),u.y>x&&(f.y=Math.floor(x/St.y),u.y=f.y*St.y,q.mapSize.y=f.y)),q.map===null||nt===!0||tt===!0){const kt=this.type!==ya?{minFilter:Ii,magFilter:Ii}:{};q.map!==null&&q.map.dispose(),q.map=new Qr(u.x,u.y,kt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const xt=q.getViewportCount();for(let kt=0;kt<xt;kt++){const ne=q.getViewport(kt);h.set(f.x*ne.x,f.y*ne.y,f.x*ne.z,f.y*ne.w),st.viewport(h),q.updateMatrices(J,kt),s=q.getFrustum(),D(z,F,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===ya&&L(q,F),q.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(N,C,P)};function L(B,z){const F=n.update(b);S.defines.VSM_SAMPLES!==B.blurSamples&&(S.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Qr(u.x,u.y)),S.uniforms.shadow_pass.value=B.map.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(z,null,F,S,b,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(z,null,F,M,b,null)}function U(B,z,F,N){let C=null;const P=F.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(P!==void 0)C=P;else if(C=F.isPointLight===!0?m:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const st=C.uuid,nt=z.uuid;let tt=g[st];tt===void 0&&(tt={},g[st]=tt);let it=tt[nt];it===void 0&&(it=C.clone(),tt[nt]=it,z.addEventListener("dispose",V)),C=it}if(C.visible=z.visible,C.wireframe=z.wireframe,N===ya?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:p[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,F.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const st=o.properties.get(C);st.light=F}return C}function D(B,z,F,N,C){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===ya)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,B.matrixWorld);const nt=n.update(B),tt=B.material;if(Array.isArray(tt)){const it=nt.groups;for(let H=0,J=it.length;H<J;H++){const q=it[H],St=tt[q.materialIndex];if(St&&St.visible){const xt=U(B,St,N,C);B.onBeforeShadow(o,B,z,F,nt,xt,q),o.renderBufferDirect(F,null,nt,xt,B,q),B.onAfterShadow(o,B,z,F,nt,xt,q)}}}else if(tt.visible){const it=U(B,tt,N,C);B.onBeforeShadow(o,B,z,F,nt,it,null),o.renderBufferDirect(F,null,nt,it,B,null),B.onAfterShadow(o,B,z,F,nt,it,null)}}const st=B.children;for(let nt=0,tt=st.length;nt<tt;nt++)D(st[nt],z,F,N,C)}function V(B){B.target.removeEventListener("dispose",V);for(const F in g){const N=g[F],C=B.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const zR={[zh]:Ph,[Ih]:Hh,[Bh]:Gh,[io]:Fh,[Ph]:zh,[Hh]:Ih,[Gh]:Bh,[Fh]:io};function PR(o,n){function a(){let G=!1;const At=new on;let ct=null;const ht=new on(0,0,0,0);return{setMask:function(Ut){ct!==Ut&&!G&&(o.colorMask(Ut,Ut,Ut,Ut),ct=Ut)},setLocked:function(Ut){G=Ut},setClear:function(Ut,zt,oe,He,ln){ln===!0&&(Ut*=He,zt*=He,oe*=He),At.set(Ut,zt,oe,He),ht.equals(At)===!1&&(o.clearColor(Ut,zt,oe,He),ht.copy(At))},reset:function(){G=!1,ct=null,ht.set(-1,0,0,0)}}}function s(){let G=!1,At=!1,ct=null,ht=null,Ut=null;return{setReversed:function(zt){if(At!==zt){const oe=n.get("EXT_clip_control");At?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const He=Ut;Ut=null,this.setClear(He)}At=zt},getReversed:function(){return At},setTest:function(zt){zt?ft(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(zt){ct!==zt&&!G&&(o.depthMask(zt),ct=zt)},setFunc:function(zt){if(At&&(zt=zR[zt]),ht!==zt){switch(zt){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Ih:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case Bh:o.depthFunc(o.EQUAL);break;case Fh:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ht=zt}},setLocked:function(zt){G=zt},setClear:function(zt){Ut!==zt&&(At&&(zt=1-zt),o.clearDepth(zt),Ut=zt)},reset:function(){G=!1,ct=null,ht=null,Ut=null,At=!1}}}function u(){let G=!1,At=null,ct=null,ht=null,Ut=null,zt=null,oe=null,He=null,ln=null;return{setTest:function(ve){G||(ve?ft(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(ve){At!==ve&&!G&&(o.stencilMask(ve),At=ve)},setFunc:function(ve,Ge,rn){(ct!==ve||ht!==Ge||Ut!==rn)&&(o.stencilFunc(ve,Ge,rn),ct=ve,ht=Ge,Ut=rn)},setOp:function(ve,Ge,rn){(zt!==ve||oe!==Ge||He!==rn)&&(o.stencilOp(ve,Ge,rn),zt=ve,oe=Ge,He=rn)},setLocked:function(ve){G=ve},setClear:function(ve){ln!==ve&&(o.clearStencil(ve),ln=ve)},reset:function(){G=!1,At=null,ct=null,ht=null,Ut=null,zt=null,oe=null,He=null,ln=null}}}const f=new a,h=new s,d=new u,m=new WeakMap,g=new WeakMap;let x={},p={},S=new WeakMap,M=[],T=null,b=!1,y=null,v=null,L=null,U=null,D=null,V=null,B=null,z=new Oe(0,0,0),F=0,N=!1,C=null,P=null,st=null,nt=null,tt=null;const it=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=J>=2);let St=null,xt={};const kt=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),fe=new on().fromArray(kt),w=new on().fromArray(ne);function W(G,At,ct,ht){const Ut=new Uint8Array(4),zt=o.createTexture();o.bindTexture(G,zt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ct;oe++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,ht,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(At+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return zt}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(io),re(!1),Jt(q_),ft(o.CULL_FACE),k(cr);function ft(G){x[G]!==!0&&(o.enable(G),x[G]=!0)}function Dt(G){x[G]!==!1&&(o.disable(G),x[G]=!1)}function It(G,At){return p[G]!==At?(o.bindFramebuffer(G,At),p[G]=At,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=At),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Xt(G,At){let ct=M,ht=!1;if(G){ct=S.get(At),ct===void 0&&(ct=[],S.set(At,ct));const Ut=G.textures;if(ct.length!==Ut.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let zt=0,oe=Ut.length;zt<oe;zt++)ct[zt]=o.COLOR_ATTACHMENT0+zt;ct.length=Ut.length,ht=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,ht=!0);ht&&o.drawBuffers(ct)}function Ct(G){return T!==G?(o.useProgram(G),T=G,!0):!1}const Nt={[Yr]:o.FUNC_ADD,[CM]:o.FUNC_SUBTRACT,[wM]:o.FUNC_REVERSE_SUBTRACT};Nt[DM]=o.MIN,Nt[UM]=o.MAX;const Re={[NM]:o.ZERO,[LM]:o.ONE,[OM]:o.SRC_COLOR,[Lh]:o.SRC_ALPHA,[HM]:o.SRC_ALPHA_SATURATE,[BM]:o.DST_COLOR,[PM]:o.DST_ALPHA,[zM]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[FM]:o.ONE_MINUS_DST_COLOR,[IM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[VM]:o.ONE_MINUS_CONSTANT_COLOR,[XM]:o.CONSTANT_ALPHA,[kM]:o.ONE_MINUS_CONSTANT_ALPHA};function k(G,At,ct,ht,Ut,zt,oe,He,ln,ve){if(G===cr){b===!0&&(Dt(o.BLEND),b=!1);return}if(b===!1&&(ft(o.BLEND),b=!0),G!==RM){if(G!==y||ve!==N){if((v!==Yr||D!==Yr)&&(o.blendEquation(o.FUNC_ADD),v=Yr,D=Yr),ve)switch(G){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case W_:o.blendFunc(o.ONE,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case j_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case W_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case j_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,U=null,V=null,B=null,z.set(0,0,0),F=0,y=G,N=ve}return}Ut=Ut||At,zt=zt||ct,oe=oe||ht,(At!==v||Ut!==D)&&(o.blendEquationSeparate(Nt[At],Nt[Ut]),v=At,D=Ut),(ct!==L||ht!==U||zt!==V||oe!==B)&&(o.blendFuncSeparate(Re[ct],Re[ht],Re[zt],Re[oe]),L=ct,U=ht,V=zt,B=oe),(He.equals(z)===!1||ln!==F)&&(o.blendColor(He.r,He.g,He.b,ln),z.copy(He),F=ln),y=G,N=!1}function an(G,At){G.side===$i?Dt(o.CULL_FACE):ft(o.CULL_FACE);let ct=G.side===Jn;At&&(ct=!ct),re(ct),G.blending===to&&G.transparent===!1?k(cr):k(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const ht=G.stencilWrite;d.setTest(ht),ht&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),_e(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function Jt(G){G!==TM?(ft(o.CULL_FACE),G!==P&&(G===q_?o.cullFace(o.BACK):G===bM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),P=G}function Tt(G){G!==st&&(H&&o.lineWidth(G),st=G)}function _e(G,At,ct){G?(ft(o.POLYGON_OFFSET_FILL),(nt!==At||tt!==ct)&&(o.polygonOffset(At,ct),nt=At,tt=ct)):Dt(o.POLYGON_OFFSET_FILL)}function Wt(G){G?ft(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function O(G){G===void 0&&(G=o.TEXTURE0+it-1),St!==G&&(o.activeTexture(G),St=G)}function A(G,At,ct){ct===void 0&&(St===null?ct=o.TEXTURE0+it-1:ct=St);let ht=xt[ct];ht===void 0&&(ht={type:void 0,texture:void 0},xt[ct]=ht),(ht.type!==G||ht.texture!==At)&&(St!==ct&&(o.activeTexture(ct),St=ct),o.bindTexture(G,At||gt[G]),ht.type=G,ht.texture=At)}function at(){const G=xt[St];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function vt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(G){fe.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function Et(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function $t(G,At){let ct=g.get(At);ct===void 0&&(ct=new WeakMap,g.set(At,ct));let ht=ct.get(G);ht===void 0&&(ht=o.getUniformBlockIndex(At,G.name),ct.set(G,ht))}function Ot(G,At){const ht=g.get(At).get(G);m.get(At)!==ht&&(o.uniformBlockBinding(At,ht,G.__bindingPointIndex),m.set(At,ht))}function se(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),x={},St=null,xt={},p={},S=new WeakMap,M=[],T=null,b=!1,y=null,v=null,L=null,U=null,D=null,V=null,B=null,z=new Oe(0,0,0),F=0,N=!1,C=null,P=null,st=null,nt=null,tt=null,fe.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Dt,bindFramebuffer:It,drawBuffers:Xt,useProgram:Ct,setBlending:k,setMaterial:an,setFlipSided:re,setCullFace:Jt,setLineWidth:Tt,setPolygonOffset:_e,setScissorTest:Wt,activeTexture:O,bindTexture:A,unbindTexture:at,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:wt,texImage3D:Yt,updateUBOMapping:$t,uniformBlockBinding:Ot,texStorage2D:bt,texStorage3D:dt,texSubImage2D:_t,texSubImage3D:Qt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Gt,scissor:Zt,viewport:Et,reset:se}}function IR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new qe,x=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,A){return M?new OffscreenCanvas(O,A):yc("canvas")}function b(O,A,at){let vt=1;const yt=Wt(O);if((yt.width>at||yt.height>at)&&(vt=at/Math.max(yt.width,yt.height)),vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const _t=Math.floor(vt*yt.width),Qt=Math.floor(vt*yt.height);p===void 0&&(p=T(_t,Qt));const Ht=A?T(_t,Qt):p;return Ht.width=_t,Ht.height=Qt,Ht.getContext("2d").drawImage(O,0,0,_t,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+_t+"x"+Qt+")."),Ht}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function y(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,A,at,vt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _t=A;if(A===o.RED&&(at===o.FLOAT&&(_t=o.R32F),at===o.HALF_FLOAT&&(_t=o.R16F),at===o.UNSIGNED_BYTE&&(_t=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.R8UI),at===o.UNSIGNED_SHORT&&(_t=o.R16UI),at===o.UNSIGNED_INT&&(_t=o.R32UI),at===o.BYTE&&(_t=o.R8I),at===o.SHORT&&(_t=o.R16I),at===o.INT&&(_t=o.R32I)),A===o.RG&&(at===o.FLOAT&&(_t=o.RG32F),at===o.HALF_FLOAT&&(_t=o.RG16F),at===o.UNSIGNED_BYTE&&(_t=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RG8UI),at===o.UNSIGNED_SHORT&&(_t=o.RG16UI),at===o.UNSIGNED_INT&&(_t=o.RG32UI),at===o.BYTE&&(_t=o.RG8I),at===o.SHORT&&(_t=o.RG16I),at===o.INT&&(_t=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),at===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),at===o.UNSIGNED_INT&&(_t=o.RGB32UI),at===o.BYTE&&(_t=o.RGB8I),at===o.SHORT&&(_t=o.RGB16I),at===o.INT&&(_t=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),at===o.UNSIGNED_INT&&(_t=o.RGBA32UI),at===o.BYTE&&(_t=o.RGBA8I),at===o.SHORT&&(_t=o.RGBA16I),at===o.INT&&(_t=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),A===o.RGBA){const Qt=yt?Sc:Ue.getTransfer(vt);at===o.FLOAT&&(_t=o.RGBA32F),at===o.HALF_FLOAT&&(_t=o.RGBA16F),at===o.UNSIGNED_BYTE&&(_t=Qt===Fe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&n.get("EXT_color_buffer_float"),_t}function D(O,A){let at;return O?A===null||A===jr||A===so?at=o.DEPTH24_STENCIL8:A===Ma?at=o.DEPTH32F_STENCIL8:A===pl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jr||A===so?at=o.DEPTH_COMPONENT24:A===Ma?at=o.DEPTH_COMPONENT32F:A===pl&&(at=o.DEPTH_COMPONENT16),at}function V(O,A){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ii&&O.minFilter!==zi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function B(O){const A=O.target;A.removeEventListener("dispose",B),F(A),A.isVideoTexture&&x.delete(A)}function z(O){const A=O.target;A.removeEventListener("dispose",z),C(A)}function F(O){const A=s.get(O);if(A.__webglInit===void 0)return;const at=O.source,vt=S.get(at);if(vt){const yt=vt[A.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&N(O),Object.keys(vt).length===0&&S.delete(at)}s.remove(O)}function N(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const at=O.source,vt=S.get(at);delete vt[A.__cacheKey],h.memory.textures--}function C(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(A.__webglFramebuffer[vt]))for(let yt=0;yt<A.__webglFramebuffer[vt].length;yt++)o.deleteFramebuffer(A.__webglFramebuffer[vt][yt]);else o.deleteFramebuffer(A.__webglFramebuffer[vt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[vt])}else{if(Array.isArray(A.__webglFramebuffer))for(let vt=0;vt<A.__webglFramebuffer.length;vt++)o.deleteFramebuffer(A.__webglFramebuffer[vt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let vt=0;vt<A.__webglColorRenderbuffer.length;vt++)A.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[vt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=O.textures;for(let vt=0,yt=at.length;vt<yt;vt++){const _t=s.get(at[vt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),s.remove(at[vt])}s.remove(O)}let P=0;function st(){P=0}function nt(){const O=P;return O>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),P+=1,O}function tt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function it(O,A){const at=s.get(O);if(O.isVideoTexture&&Tt(O),O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){const vt=O.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(at,O,A);return}}a.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function H(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){w(at,O,A);return}a.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function J(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){w(at,O,A);return}a.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function q(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){W(at,O,A);return}a.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const St={[kh]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[Yh]:o.MIRRORED_REPEAT},xt={[Ii]:o.NEAREST,[tE]:o.NEAREST_MIPMAP_NEAREST,[Xu]:o.NEAREST_MIPMAP_LINEAR,[zi]:o.LINEAR,[ih]:o.LINEAR_MIPMAP_NEAREST,[ur]:o.LINEAR_MIPMAP_LINEAR},kt={[rE]:o.NEVER,[fE]:o.ALWAYS,[sE]:o.LESS,[rS]:o.LEQUAL,[oE]:o.EQUAL,[cE]:o.GEQUAL,[lE]:o.GREATER,[uE]:o.NOTEQUAL};function ne(O,A){if(A.type===Ma&&n.has("OES_texture_float_linear")===!1&&(A.magFilter===zi||A.magFilter===ih||A.magFilter===Xu||A.magFilter===ur||A.minFilter===zi||A.minFilter===ih||A.minFilter===Xu||A.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,St[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,St[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,St[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,kt[A.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ii||A.minFilter!==Xu&&A.minFilter!==ur||A.type===Ma&&n.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=n.get("EXT_texture_filter_anisotropic");o.texParameterf(O,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function fe(O,A){let at=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",B));const vt=A.source;let yt=S.get(vt);yt===void 0&&(yt={},S.set(vt,yt));const _t=tt(A);if(_t!==O.__cacheKey){yt[_t]===void 0&&(yt[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),yt[_t].usedTimes++;const Qt=yt[O.__cacheKey];Qt!==void 0&&(yt[O.__cacheKey].usedTimes--,Qt.usedTimes===0&&N(A)),O.__cacheKey=_t,O.__webglTexture=yt[_t].texture}return at}function w(O,A,at){let vt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=o.TEXTURE_3D);const yt=fe(O,A),_t=A.source;a.bindTexture(vt,O.__webglTexture,o.TEXTURE0+at);const Qt=s.get(_t);if(_t.version!==Qt.__version||yt===!0){a.activeTexture(o.TEXTURE0+at);const Ht=Ue.getPrimaries(Ue.workingColorSpace),Gt=A.colorSpace===lr?null:Ue.getPrimaries(A.colorSpace),bt=A.colorSpace===lr||Ht===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let dt=b(A.image,!1,u.maxTextureSize);dt=_e(A,dt);const wt=f.convert(A.format,A.colorSpace),Yt=f.convert(A.type);let Zt=U(A.internalFormat,wt,Yt,A.colorSpace,A.isVideoTexture);ne(vt,A);let Et;const $t=A.mipmaps,Ot=A.isVideoTexture!==!0,se=Qt.__version===void 0||yt===!0,G=_t.dataReady,At=V(A,dt);if(A.isDepthTexture)Zt=D(A.format===oo,A.type),se&&(Ot?a.texStorage2D(o.TEXTURE_2D,1,Zt,dt.width,dt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,dt.width,dt.height,0,wt,Yt,null));else if(A.isDataTexture)if($t.length>0){Ot&&se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,$t[0].width,$t[0].height);for(let ct=0,ht=$t.length;ct<ht;ct++)Et=$t[ct],Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,Et.width,Et.height,wt,Yt,Et.data):a.texImage2D(o.TEXTURE_2D,ct,Zt,Et.width,Et.height,0,wt,Yt,Et.data);A.generateMipmaps=!1}else Ot?(se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,dt.width,dt.height),G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,dt.width,dt.height,wt,Yt,dt.data)):a.texImage2D(o.TEXTURE_2D,0,Zt,dt.width,dt.height,0,wt,Yt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ot&&se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,At,Zt,$t[0].width,$t[0].height,dt.depth);for(let ct=0,ht=$t.length;ct<ht;ct++)if(Et=$t[ct],A.format!==Pi)if(wt!==null)if(Ot){if(G)if(A.layerUpdates.size>0){const Ut=_v(Et.width,Et.height,A.format,A.type);for(const zt of A.layerUpdates){const oe=Et.data.subarray(zt*Ut/Et.data.BYTES_PER_ELEMENT,(zt+1)*Ut/Et.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,zt,Et.width,Et.height,1,wt,oe)}A.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Et.width,Et.height,dt.depth,wt,Et.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,Zt,Et.width,Et.height,dt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?G&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Et.width,Et.height,dt.depth,wt,Yt,Et.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ct,Zt,Et.width,Et.height,dt.depth,0,wt,Yt,Et.data)}else{Ot&&se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,$t[0].width,$t[0].height);for(let ct=0,ht=$t.length;ct<ht;ct++)Et=$t[ct],A.format!==Pi?wt!==null?Ot?G&&a.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Et.width,Et.height,wt,Et.data):a.compressedTexImage2D(o.TEXTURE_2D,ct,Zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,Et.width,Et.height,wt,Yt,Et.data):a.texImage2D(o.TEXTURE_2D,ct,Zt,Et.width,Et.height,0,wt,Yt,Et.data)}else if(A.isDataArrayTexture)if(Ot){if(se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,At,Zt,dt.width,dt.height,dt.depth),G)if(A.layerUpdates.size>0){const ct=_v(dt.width,dt.height,A.format,A.type);for(const ht of A.layerUpdates){const Ut=dt.data.subarray(ht*ct/dt.data.BYTES_PER_ELEMENT,(ht+1)*ct/dt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,wt,Yt,Ut)}A.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,wt,Yt,dt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,dt.width,dt.height,dt.depth,0,wt,Yt,dt.data);else if(A.isData3DTexture)Ot?(se&&a.texStorage3D(o.TEXTURE_3D,At,Zt,dt.width,dt.height,dt.depth),G&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,wt,Yt,dt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,dt.width,dt.height,dt.depth,0,wt,Yt,dt.data);else if(A.isFramebufferTexture){if(se)if(Ot)a.texStorage2D(o.TEXTURE_2D,At,Zt,dt.width,dt.height);else{let ct=dt.width,ht=dt.height;for(let Ut=0;Ut<At;Ut++)a.texImage2D(o.TEXTURE_2D,Ut,Zt,ct,ht,0,wt,Yt,null),ct>>=1,ht>>=1}}else if($t.length>0){if(Ot&&se){const ct=Wt($t[0]);a.texStorage2D(o.TEXTURE_2D,At,Zt,ct.width,ct.height)}for(let ct=0,ht=$t.length;ct<ht;ct++)Et=$t[ct],Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ct,0,0,wt,Yt,Et):a.texImage2D(o.TEXTURE_2D,ct,Zt,wt,Yt,Et);A.generateMipmaps=!1}else if(Ot){if(se){const ct=Wt(dt);a.texStorage2D(o.TEXTURE_2D,At,Zt,ct.width,ct.height)}G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,wt,Yt,dt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,wt,Yt,dt);y(A)&&v(vt),Qt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function W(O,A,at){if(A.image.length!==6)return;const vt=fe(O,A),yt=A.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+at);const _t=s.get(yt);if(yt.version!==_t.__version||vt===!0){a.activeTexture(o.TEXTURE0+at);const Qt=Ue.getPrimaries(Ue.workingColorSpace),Ht=A.colorSpace===lr?null:Ue.getPrimaries(A.colorSpace),Gt=A.colorSpace===lr||Qt===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const bt=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,wt=[];for(let ht=0;ht<6;ht++)!bt&&!dt?wt[ht]=b(A.image[ht],!0,u.maxCubemapSize):wt[ht]=dt?A.image[ht].image:A.image[ht],wt[ht]=_e(A,wt[ht]);const Yt=wt[0],Zt=f.convert(A.format,A.colorSpace),Et=f.convert(A.type),$t=U(A.internalFormat,Zt,Et,A.colorSpace),Ot=A.isVideoTexture!==!0,se=_t.__version===void 0||vt===!0,G=yt.dataReady;let At=V(A,Yt);ne(o.TEXTURE_CUBE_MAP,A);let ct;if(bt){Ot&&se&&a.texStorage2D(o.TEXTURE_CUBE_MAP,At,$t,Yt.width,Yt.height);for(let ht=0;ht<6;ht++){ct=wt[ht].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){const zt=ct[Ut];A.format!==Pi?Zt!==null?Ot?G&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,zt.width,zt.height,Zt,zt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,$t,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,zt.width,zt.height,Zt,Et,zt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,$t,zt.width,zt.height,0,Zt,Et,zt.data)}}}else{if(ct=A.mipmaps,Ot&&se){ct.length>0&&At++;const ht=Wt(wt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,At,$t,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt[ht].width,wt[ht].height,Zt,Et,wt[ht].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,wt[ht].width,wt[ht].height,0,Zt,Et,wt[ht].data);for(let Ut=0;Ut<ct.length;Ut++){const oe=ct[Ut].image[ht].image;Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,oe.width,oe.height,Zt,Et,oe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,$t,oe.width,oe.height,0,Zt,Et,oe.data)}}else{Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Zt,Et,wt[ht]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,Zt,Et,wt[ht]);for(let Ut=0;Ut<ct.length;Ut++){const zt=ct[Ut];Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,Zt,Et,zt.image[ht]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,$t,Zt,Et,zt.image[ht])}}}y(A)&&v(o.TEXTURE_CUBE_MAP),_t.__version=yt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function gt(O,A,at,vt,yt,_t){const Qt=f.convert(at.format,at.colorSpace),Ht=f.convert(at.type),Gt=U(at.internalFormat,Qt,Ht,at.colorSpace),bt=s.get(A),dt=s.get(at);if(dt.__renderTarget=A,!bt.__hasExternalTextures){const wt=Math.max(1,A.width>>_t),Yt=Math.max(1,A.height>>_t);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,_t,Gt,wt,Yt,A.depth,0,Qt,Ht,null):a.texImage2D(yt,_t,Gt,wt,Yt,0,Qt,Ht,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,yt,dt.__webglTexture,0,re(A)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,yt,dt.__webglTexture,_t),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(O,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const vt=A.depthTexture,yt=vt&&vt.isDepthTexture?vt.type:null,_t=D(A.stencilBuffer,yt),Qt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=re(A);Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ht,_t,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ht,_t,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_t,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Qt,o.RENDERBUFFER,O)}else{const vt=A.textures;for(let yt=0;yt<vt.length;yt++){const _t=vt[yt],Qt=f.convert(_t.format,_t.colorSpace),Ht=f.convert(_t.type),Gt=U(_t.internalFormat,Qt,Ht,_t.colorSpace),bt=re(A);at&&Jt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt,Gt,A.width,A.height):Jt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt,Gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(A.depthTexture);vt.__renderTarget=A,(!vt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),it(A.depthTexture,0);const yt=vt.__webglTexture,_t=re(A);if(A.depthTexture.format===eo)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(A.depthTexture.format===oo)Jt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function It(O){const A=s.get(O),at=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const vt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){const yt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",yt)};vt.addEventListener("dispose",yt),A.__depthDisposeCallback=yt}A.__boundDepthTexture=vt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Dt(A.__webglFramebuffer,O)}else if(at){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=o.createRenderbuffer(),ft(A.__webglDepthbuffer[vt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,_t)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ft(A.__webglDepthbuffer,O,!1);else{const vt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,yt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(O,A,at){const vt=s.get(O);A!==void 0&&gt(vt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&It(O)}function Ct(O){const A=O.texture,at=s.get(O),vt=s.get(A);O.addEventListener("dispose",z);const yt=O.textures,_t=O.isWebGLCubeRenderTarget===!0,Qt=yt.length>1;if(Qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=A.version,h.memory.textures++),_t){at.__webglFramebuffer=[];for(let Ht=0;Ht<6;Ht++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Ht]=[];for(let Gt=0;Gt<A.mipmaps.length;Gt++)at.__webglFramebuffer[Ht][Gt]=o.createFramebuffer()}else at.__webglFramebuffer[Ht]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ht=0;Ht<A.mipmaps.length;Ht++)at.__webglFramebuffer[Ht]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Qt)for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const bt=s.get(yt[Ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Jt(O)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ht=0;Ht<yt.length;Ht++){const Gt=yt[Ht];at.__webglColorRenderbuffer[Ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ht]);const bt=f.convert(Gt.format,Gt.colorSpace),dt=f.convert(Gt.type),wt=U(Gt.internalFormat,bt,dt,Gt.colorSpace,O.isXRRenderTarget===!0),Yt=re(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,wt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(at.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){a.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ne(o.TEXTURE_CUBE_MAP,A);for(let Ht=0;Ht<6;Ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)gt(at.__webglFramebuffer[Ht][Gt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Gt);else gt(at.__webglFramebuffer[Ht],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0);y(A)&&v(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Qt){for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const bt=yt[Ht],dt=s.get(bt);a.bindTexture(o.TEXTURE_2D,dt.__webglTexture),ne(o.TEXTURE_2D,bt),gt(at.__webglFramebuffer,O,bt,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,0),y(bt)&&v(o.TEXTURE_2D)}a.unbindTexture()}else{let Ht=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ht,vt.__webglTexture),ne(Ht,A),A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)gt(at.__webglFramebuffer[Gt],O,A,o.COLOR_ATTACHMENT0,Ht,Gt);else gt(at.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ht,0);y(A)&&v(Ht),a.unbindTexture()}O.depthBuffer&&It(O)}function Nt(O){const A=O.textures;for(let at=0,vt=A.length;at<vt;at++){const yt=A[at];if(y(yt)){const _t=L(O),Qt=s.get(yt).__webglTexture;a.bindTexture(_t,Qt),v(_t),a.unbindTexture()}}}const Re=[],k=[];function an(O){if(O.samples>0){if(Jt(O)===!1){const A=O.textures,at=O.width,vt=O.height;let yt=o.COLOR_BUFFER_BIT;const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Qt=s.get(O),Ht=A.length>1;if(Ht)for(let Gt=0;Gt<A.length;Gt++)a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Gt=0;Gt<A.length;Gt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Gt]);const bt=s.get(A[Gt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,at,vt,0,0,at,vt,yt,o.NEAREST),m===!0&&(Re.length=0,k.length=0,Re.push(o.COLOR_ATTACHMENT0+Gt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Re.push(_t),k.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Re))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ht)for(let Gt=0;Gt<A.length;Gt++){a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Gt]);const bt=s.get(A[Gt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function re(O){return Math.min(u.maxSamples,O.samples)}function Jt(O){const A=s.get(O);return O.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Tt(O){const A=h.render.frame;x.get(O)!==A&&(x.set(O,A),O.update())}function _e(O,A){const at=O.colorSpace,vt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||at!==lo&&at!==lr&&(Ue.getTransfer(at)===Fe?(vt!==Pi||yt!==ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function Wt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(g.width=O.naturalWidth||O.width,g.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(g.width=O.displayWidth,g.height=O.displayHeight):(g.width=O.width,g.height=O.height),g}this.allocateTextureUnit=nt,this.resetTextureUnits=st,this.setTexture2D=it,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=Xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function BR(o,n){function a(s,u=lr){let f;const h=Ue.getTransfer(u);if(s===ba)return o.UNSIGNED_BYTE;if(s===Mp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Ep)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Kv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===jv)return o.BYTE;if(s===Qv)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===yp)return o.INT;if(s===jr)return o.UNSIGNED_INT;if(s===Ma)return o.FLOAT;if(s===gl)return o.HALF_FLOAT;if(s===Jv)return o.ALPHA;if(s===$v)return o.RGB;if(s===Pi)return o.RGBA;if(s===tS)return o.LUMINANCE;if(s===eS)return o.LUMINANCE_ALPHA;if(s===eo)return o.DEPTH_COMPONENT;if(s===oo)return o.DEPTH_STENCIL;if(s===nS)return o.RED;if(s===Tp)return o.RED_INTEGER;if(s===iS)return o.RG;if(s===bp)return o.RG_INTEGER;if(s===Ap)return o.RGBA_INTEGER;if(s===fc||s===dc||s===hc||s===pc)if(h===Fe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===fc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===fc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qh||s===Wh||s===Zh||s===jh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===qh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Zh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Qh||s===Kh||s===Jh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Qh||s===Kh)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Jh)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===dp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===$h)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ep)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===np)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ip)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ap)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===op)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===up)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===cp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===mc||s===hp||s===pp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===mc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===aS||s===mp||s===gp||s===_p)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===mc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_p)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===so?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const FR={type:"move"};class Dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ul,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ul,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ul,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,m=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){h=!0;for(const b of n.hand.values()){const y=a.getJointPose(b,s),v=this._getHandJoint(g,b);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const x=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],S=x.position.distanceTo(p.position),M=.02,T=.005;g.inputState.pinching&&S>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&S<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else m!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(FR)))}return d!==null&&(d.visible=u!==null),m!==null&&(m.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ul;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}const HR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GR=`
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

}`;class VR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const u=new Yn,f=n.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Ra({vertexShader:HR,fragmentShader:GR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ta(new xl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XR extends co{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",m=1,g=null,x=null,p=null,S=null,M=null,T=null;const b=new VR,y=a.getContextAttributes();let v=null,L=null;const U=[],D=[],V=new qe;let B=null;const z=new Ti;z.viewport=new on;const F=new Ti;F.viewport=new on;const N=[z,F],C=new cT;let P=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=U[w];return W===void 0&&(W=new Dh,U[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=U[w];return W===void 0&&(W=new Dh,U[w]=W),W.getGripSpace()},this.getHand=function(w){let W=U[w];return W===void 0&&(W=new Dh,U[w]=W),W.getHandSpace()};function nt(w){const W=D.indexOf(w.inputSource);if(W===-1)return;const gt=U[W];gt!==void 0&&(gt.update(w.inputSource,w.frame,g||h),gt.dispatchEvent({type:w.type,data:w.inputSource}))}function tt(){u.removeEventListener("select",nt),u.removeEventListener("selectstart",nt),u.removeEventListener("selectend",nt),u.removeEventListener("squeeze",nt),u.removeEventListener("squeezestart",nt),u.removeEventListener("squeezeend",nt),u.removeEventListener("end",tt),u.removeEventListener("inputsourceschange",it);for(let w=0;w<U.length;w++){const W=D[w];W!==null&&(D[w]=null,U[w].disconnect(W))}P=null,st=null,b.reset(),n.setRenderTarget(v),M=null,S=null,p=null,u=null,L=null,fe.stop(),s.isPresenting=!1,n.setPixelRatio(B),n.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(w){g=w},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(v=n.getRenderTarget(),u.addEventListener("select",nt),u.addEventListener("selectstart",nt),u.addEventListener("selectend",nt),u.addEventListener("squeeze",nt),u.addEventListener("squeezestart",nt),u.addEventListener("squeezeend",nt),u.addEventListener("end",tt),u.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await a.makeXRCompatible(),B=n.getPixelRatio(),n.getSize(V),u.enabledFeatures!==void 0&&u.enabledFeatures.includes("layers")){let gt=null,ft=null,Dt=null;y.depth&&(Dt=y.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,gt=y.stencil?oo:eo,ft=y.stencil?so:jr);const It={colorFormat:a.RGBA8,depthFormat:Dt,scaleFactor:f};p=new XRWebGLBinding(u,a),S=p.createProjectionLayer(It),u.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),L=new Qr(S.textureWidth,S.textureHeight,{format:Pi,type:ba,depthTexture:new vS(S.textureWidth,S.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:n.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,gt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Qr(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:ba,colorSpace:n.outputColorSpace,stencilBuffer:y.stencil})}L.isXRRenderTarget=!0,this.setFoveation(m),g=null,h=await u.requestReferenceSpace(d),fe.setContext(u),fe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function it(w){for(let W=0;W<w.removed.length;W++){const gt=w.removed[W],ft=D.indexOf(gt);ft>=0&&(D[ft]=null,U[ft].disconnect(gt))}for(let W=0;W<w.added.length;W++){const gt=w.added[W];let ft=D.indexOf(gt);if(ft===-1){for(let It=0;It<U.length;It++)if(It>=D.length){D.push(gt),ft=It;break}else if(D[It]===null){D[It]=gt,ft=It;break}if(ft===-1)break}const Dt=U[ft];Dt&&Dt.connect(gt)}}const H=new ut,J=new ut;function q(w,W,gt){H.setFromMatrixPosition(W.matrixWorld),J.setFromMatrixPosition(gt.matrixWorld);const ft=H.distanceTo(J),Dt=W.projectionMatrix.elements,It=gt.projectionMatrix.elements,Xt=Dt[14]/(Dt[10]-1),Ct=Dt[14]/(Dt[10]+1),Nt=(Dt[9]+1)/Dt[5],Re=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],an=(It[8]+1)/It[0],re=Xt*k,Jt=Xt*an,Tt=ft/(-k+an),_e=Tt*-k;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(_e),w.translateZ(Tt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Dt[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Wt=Xt+Tt,O=Ct+Tt,A=re-_e,at=Jt+(ft-_e),vt=Nt*Ct/O*Wt,yt=Re*Ct/O*Wt;w.projectionMatrix.makePerspective(A,at,vt,yt,Wt,O),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function St(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let W=w.near,gt=w.far;b.texture!==null&&(b.depthNear>0&&(W=b.depthNear),b.depthFar>0&&(gt=b.depthFar)),C.near=F.near=z.near=W,C.far=F.far=z.far=gt,(P!==C.near||st!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,st=C.far),z.layers.mask=w.layers.mask|2,F.layers.mask=w.layers.mask|4,C.layers.mask=z.layers.mask|F.layers.mask;const ft=w.parent,Dt=C.cameras;St(C,ft);for(let It=0;It<Dt.length;It++)St(Dt[It],ft);Dt.length===2?q(C,z,F):C.projectionMatrix.copy(z.projectionMatrix),xt(w,C,ft)};function xt(w,W,gt){gt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(gt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=ml*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(S===null&&M===null))return m},this.setFoveation=function(w){m=w,S!==null&&(S.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let kt=null;function ne(w,W){if(x=W.getViewerPose(g||h),T=W,x!==null){const gt=x.views;M!==null&&(n.setRenderTargetFramebuffer(L,M.framebuffer),n.setRenderTarget(L));let ft=!1;gt.length!==C.cameras.length&&(C.cameras.length=0,ft=!0);for(let It=0;It<gt.length;It++){const Xt=gt[It];let Ct=null;if(M!==null)Ct=M.getViewport(Xt);else{const Re=p.getViewSubImage(S,Xt);Ct=Re.viewport,It===0&&(n.setRenderTargetTextures(L,Re.colorTexture,S.ignoreDepthValues?void 0:Re.depthStencilTexture),n.setRenderTarget(L))}let Nt=N[It];Nt===void 0&&(Nt=new Ti,Nt.layers.enable(It),Nt.viewport=new on,N[It]=Nt),Nt.matrix.fromArray(Xt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Xt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),It===0&&(C.matrix.copy(Nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ft===!0&&C.cameras.push(Nt)}const Dt=u.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const It=p.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&b.init(n,It,u.renderState)}}for(let gt=0;gt<U.length;gt++){const ft=D[gt],Dt=U[gt];ft!==null&&Dt!==void 0&&Dt.update(ft,W,g||h)}kt&&kt(w,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),T=null}const fe=new SS;fe.setAnimationLoop(ne),this.setAnimationLoop=function(w){kt=w},this.dispose=function(){}}}const Vr=new Aa,kR=new mn;function YR(o,n){function a(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function s(y,v){v.color.getRGB(y.fogColor.value,pS(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function u(y,v,L,U,D){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(y,v):v.isMeshToonMaterial?(f(y,v),p(y,v)):v.isMeshPhongMaterial?(f(y,v),x(y,v)):v.isMeshStandardMaterial?(f(y,v),S(y,v),v.isMeshPhysicalMaterial&&M(y,v,D)):v.isMeshMatcapMaterial?(f(y,v),T(y,v)):v.isMeshDepthMaterial?f(y,v):v.isMeshDistanceMaterial?(f(y,v),b(y,v)):v.isMeshNormalMaterial?f(y,v):v.isLineBasicMaterial?(h(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?m(y,v,L,U):v.isSpriteMaterial?g(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,a(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,a(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Jn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,a(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Jn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,a(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,a(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,a(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const L=n.get(v),U=L.envMap,D=L.envMapRotation;U&&(y.envMap.value=U,Vr.copy(D),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),y.envMapRotation.value.setFromMatrix4(kR.makeRotationFromEuler(Vr)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,a(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,a(v.aoMap,y.aoMapTransform))}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,a(v.map,y.mapTransform))}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function m(y,v,L,U){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*L,y.scale.value=U*.5,v.map&&(y.map.value=v.map,a(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,a(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,a(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function x(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function p(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function S(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,a(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,a(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,L){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,a(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,a(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,a(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,a(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,a(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Jn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,a(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,a(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,a(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,a(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,a(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,a(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,a(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function b(y,v){const L=n.get(v).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function qR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,U){const D=U.program;s.uniformBlockBinding(L,D)}function g(L,U){let D=u[L.id];D===void 0&&(T(L),D=x(L),u[L.id]=D,L.addEventListener("dispose",y));const V=U.program;s.updateUBOMapping(L,V);const B=n.render.frame;f[L.id]!==B&&(S(L),f[L.id]=B)}function x(L){const U=p();L.__bindingPointIndex=U;const D=o.createBuffer(),V=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,D),D}function p(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(L){const U=u[L.id],D=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let B=0,z=D.length;B<z;B++){const F=Array.isArray(D[B])?D[B]:[D[B]];for(let N=0,C=F.length;N<C;N++){const P=F[N];if(M(P,B,N,V)===!0){const st=P.__offset,nt=Array.isArray(P.value)?P.value:[P.value];let tt=0;for(let it=0;it<nt.length;it++){const H=nt[it],J=b(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,o.bufferSubData(o.UNIFORM_BUFFER,st+tt,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,tt),tt+=J.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,st,P.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,U,D,V){const B=L.value,z=U+"_"+D;if(V[z]===void 0)return typeof B=="number"||typeof B=="boolean"?V[z]=B:V[z]=B.clone(),!0;{const F=V[z];if(typeof B=="number"||typeof B=="boolean"){if(F!==B)return V[z]=B,!0}else if(F.equals(B)===!1)return F.copy(B),!0}return!1}function T(L){const U=L.uniforms;let D=0;const V=16;for(let z=0,F=U.length;z<F;z++){const N=Array.isArray(U[z])?U[z]:[U[z]];for(let C=0,P=N.length;C<P;C++){const st=N[C],nt=Array.isArray(st.value)?st.value:[st.value];for(let tt=0,it=nt.length;tt<it;tt++){const H=nt[tt],J=b(H),q=D%V,St=q%J.boundary,xt=q+St;D+=St,xt!==0&&V-xt<J.storage&&(D+=V-xt),st.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=D,D+=J.storage}}}const B=D%V;return B>0&&(D+=V-B),L.__size=D,L.__cache={},this}function b(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),U}function y(L){const U=L.target;U.removeEventListener("dispose",y);const D=h.indexOf(U.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[U.id]),delete u[U.id],delete f[U.id]}function v(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:m,update:g,dispose:v}}class WR{constructor(n={}){const{canvas:a=CE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),b=new Int32Array(4);let y=null,v=null;const L=[],U=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=fr,this.toneMappingExposure=1;const D=this;let V=!1,B=0,z=0,F=null,N=-1,C=null;const P=new on,st=new on;let nt=null;const tt=new Oe(0);let it=0,H=a.width,J=a.height,q=1,St=null,xt=null;const kt=new on(0,0,H,J),ne=new on(0,0,H,J);let fe=!1;const w=new _S;let W=!1,gt=!1;this.transmissionResolutionScale=1;const ft=new mn,Dt=new mn,It=new ut,Xt=new on,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Re(){return F===null?q:1}let k=s;function an(R,Q){return a.getContext(R,Q)}try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${xp}`),a.addEventListener("webglcontextlost",ht,!1),a.addEventListener("webglcontextrestored",Ut,!1),a.addEventListener("webglcontextcreationerror",zt,!1),k===null){const Q="webgl2";if(k=an(Q,R),k===null)throw an(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Jt,Tt,_e,Wt,O,A,at,vt,yt,_t,Qt,Ht,Gt,bt,dt,wt,Yt,Zt,Et,$t,Ot,se,G;function At(){re=new nA(k),re.init(),Ot=new BR(k,re),Jt=new Qb(k,re,n,Ot),Tt=new PR(k,re),Jt.reverseDepthBuffer&&S&&Tt.buffers.depth.setReversed(!0),_e=new rA(k),Wt=new ER,O=new IR(k,re,Tt,Wt,Jt,Ot,_e),A=new Jb(D),at=new eA(D),vt=new dT(k),se=new Zb(k,vt),yt=new iA(k,vt,_e,se),_t=new oA(k,yt,vt,_e),Zt=new sA(k,Jt,O),dt=new Kb(Wt),Qt=new MR(D,A,at,re,Jt,se,dt),Ht=new YR(D,Wt),Gt=new bR,bt=new UR(re),Yt=new Wb(D,A,at,Tt,_t,M,m),wt=new OR(D,_t,Jt),G=new qR(k,_e,Jt,Tt),Et=new jb(k,re,_e),$t=new aA(k,re,_e),_e.programs=Qt.programs,D.capabilities=Jt,D.extensions=re,D.properties=Wt,D.renderLists=Gt,D.shadowMap=wt,D.state=Tt,D.info=_e}At();const ct=new XR(D,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(H,J,!1))},this.getSize=function(R){return R.set(H,J)},this.setSize=function(R,Q,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,J=Q,a.width=Math.floor(R*q),a.height=Math.floor(Q*q),ot===!0&&(a.style.width=R+"px",a.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(H*q,J*q).floor()},this.setDrawingBufferSize=function(R,Q,ot){H=R,J=Q,q=ot,a.width=Math.floor(R*ot),a.height=Math.floor(Q*ot),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,Q,ot,lt){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,Q,ot,lt),Tt.viewport(P.copy(kt).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,Q,ot,lt){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,Q,ot,lt),Tt.scissor(st.copy(ne).multiplyScalar(q).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){Tt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,Q=!0,ot=!0){let lt=0;if(R){let K=!1;if(F!==null){const Rt=F.texture.format;K=Rt===Ap||Rt===bp||Rt===Tp}if(K){const Rt=F.texture.type,Pt=Rt===ba||Rt===jr||Rt===pl||Rt===so||Rt===Mp||Rt===Ep,Lt=Yt.getClearColor(),Ft=Yt.getClearAlpha(),ie=Lt.r,le=Lt.g,ee=Lt.b;Pt?(T[0]=ie,T[1]=le,T[2]=ee,T[3]=Ft,k.clearBufferuiv(k.COLOR,0,T)):(b[0]=ie,b[1]=le,b[2]=ee,b[3]=Ft,k.clearBufferiv(k.COLOR,0,b))}else lt|=k.COLOR_BUFFER_BIT}Q&&(lt|=k.DEPTH_BUFFER_BIT),ot&&(lt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",ht,!1),a.removeEventListener("webglcontextrestored",Ut,!1),a.removeEventListener("webglcontextcreationerror",zt,!1),Yt.dispose(),Gt.dispose(),bt.dispose(),Wt.dispose(),A.dispose(),at.dispose(),_t.dispose(),se.dispose(),G.dispose(),Qt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",yn),ct.removeEventListener("sessionend",pr),ti.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const R=_e.autoReset,Q=wt.enabled,ot=wt.autoUpdate,lt=wt.needsUpdate,K=wt.type;At(),_e.autoReset=R,wt.enabled=Q,wt.autoUpdate=ot,wt.needsUpdate=lt,wt.type=K}function zt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const Q=R.target;Q.removeEventListener("dispose",oe),He(Q)}function He(R){ln(R),Wt.remove(R)}function ln(R){const Q=Wt.get(R).programs;Q!==void 0&&(Q.forEach(function(ot){Qt.releaseProgram(ot)}),R.isShaderMaterial&&Qt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ot,lt,K,Rt){Q===null&&(Q=Ct);const Pt=K.isMesh&&K.matrixWorld.determinant()<0,Lt=Ca(R,Q,ot,lt,K);Tt.setMaterial(lt,Pt);let Ft=ot.index,ie=1;if(lt.wireframe===!0){if(Ft=yt.getWireframeAttribute(ot),Ft===void 0)return;ie=2}const le=ot.drawRange,ee=ot.attributes.position;let Ae=le.start*ie,we=(le.start+le.count)*ie;Rt!==null&&(Ae=Math.max(Ae,Rt.start*ie),we=Math.min(we,(Rt.start+Rt.count)*ie)),Ft!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Ft.count)):ee!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,ee.count));const We=we-Ae;if(We<0||We===1/0)return;se.setup(K,lt,Lt,ot,Ft);let Xe,Se=Et;if(Ft!==null&&(Xe=vt.get(Ft),Se=$t,Se.setIndex(Xe)),K.isMesh)lt.wireframe===!0?(Tt.setLineWidth(lt.wireframeLinewidth*Re()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(K.isLine){let Kt=lt.linewidth;Kt===void 0&&(Kt=1),Tt.setLineWidth(Kt*Re()),K.isLineSegments?Se.setMode(k.LINES):K.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else K.isPoints?Se.setMode(k.POINTS):K.isSprite&&Se.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Se.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Kt=K._multiDrawStarts,Je=K._multiDrawCounts,Me=K._multiDrawCount,Mn=Ft?vt.get(Ft).bytesPerElement:1,Qe=Wt.get(lt).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Qe.setValue(k,"_gl_DrawID",zn),Se.render(Kt[zn]/Mn,Je[zn])}else if(K.isInstancedMesh)Se.renderInstances(Ae,We,K.count);else if(ot.isInstancedBufferGeometry){const Kt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Je=Math.min(ot.instanceCount,Kt);Se.renderInstances(Ae,We,Je)}else Se.render(Ae,We)};function ve(R,Q,ot){R.transparent===!0&&R.side===$i&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,hi(R,Q,ot),R.side=dr,R.needsUpdate=!0,hi(R,Q,ot),R.side=$i):hi(R,Q,ot)}this.compile=function(R,Q,ot=null){ot===null&&(ot=R),v=bt.get(ot),v.init(Q),U.push(v),ot.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),R!==ot&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights();const lt=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Pt=0;Pt<Rt.length;Pt++){const Lt=Rt[Pt];ve(Lt,ot,K),lt.add(Lt)}else ve(Rt,ot,K),lt.add(Rt)}),U.pop(),v=null,lt},this.compileAsync=function(R,Q,ot=null){const lt=this.compile(R,Q,ot);return new Promise(K=>{function Rt(){if(lt.forEach(function(Pt){Wt.get(Pt).currentProgram.isReady()&&lt.delete(Pt)}),lt.size===0){K(R);return}setTimeout(Rt,10)}re.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ge=null;function rn(R){Ge&&Ge(R)}function yn(){ti.stop()}function pr(){ti.start()}const ti=new SS;ti.setAnimationLoop(rn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(R){Ge=R,ct.setAnimationLoop(R),R===null?ti.stop():ti.start()},ct.addEventListener("sessionstart",yn),ct.addEventListener("sessionend",pr),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Q),Q=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,Q,F),v=bt.get(R,U.length),v.init(Q),U.push(v),Dt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),w.setFromProjectionMatrix(Dt),gt=this.localClippingEnabled,W=dt.init(this.clippingPlanes,gt),y=Gt.get(R,L.length),y.init(),L.push(y),ct.enabled===!0&&ct.isPresenting===!0){const Rt=D.xr.getDepthSensingMesh();Rt!==null&&di(Rt,Q,-1/0,D.sortObjects)}di(R,Q,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(St,xt),Nt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Nt&&Yt.addToRenderList(y,R),this.info.render.frame++,W===!0&&dt.beginShadows();const ot=v.state.shadowsArray;wt.render(ot,R,Q),W===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,K=y.transmissive;if(v.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if(K.length>0)for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++){const Ft=Rt[Pt];Ve(lt,K,R,Ft)}Nt&&Yt.render(R);for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++){const Ft=Rt[Pt];Ke(y,R,Ft,Ft.viewport)}}else K.length>0&&Ve(lt,K,R,Q),Nt&&Yt.render(R),Ke(y,R,Q);F!==null&&z===0&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(D,R,Q),se.resetDefaultState(),N=-1,C=null,U.pop(),U.length>0?(v=U[U.length-1],W===!0&&dt.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function di(R,Q,ot,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){lt&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Dt);const Pt=_t.update(R),Lt=R.material;Lt.visible&&y.push(R,Pt,Lt,ot,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const Pt=_t.update(R),Lt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Xt.copy(Pt.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(Dt)),Array.isArray(Lt)){const Ft=Pt.groups;for(let ie=0,le=Ft.length;ie<le;ie++){const ee=Ft[ie],Ae=Lt[ee.materialIndex];Ae&&Ae.visible&&y.push(R,Pt,Ae,ot,Xt.z,ee)}}else Lt.visible&&y.push(R,Pt,Lt,ot,Xt.z,null)}}const Rt=R.children;for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++)di(Rt[Pt],Q,ot,lt)}function Ke(R,Q,ot,lt){const K=R.opaque,Rt=R.transmissive,Pt=R.transparent;v.setupLightsView(ot),W===!0&&dt.setGlobalState(D.clippingPlanes,ot),lt&&Tt.viewport(P.copy(lt)),K.length>0&&gn(K,Q,ot),Rt.length>0&&gn(Rt,Q,ot),Pt.length>0&&gn(Pt,Q,ot),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ve(R,Q,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[lt.id]===void 0&&(v.state.transmissionRenderTarget[lt.id]=new Qr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?gl:ba,minFilter:ur,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Rt=v.state.transmissionRenderTarget[lt.id],Pt=lt.viewport||P;Rt.setSize(Pt.z*D.transmissionResolutionScale,Pt.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget();D.setRenderTarget(Rt),D.getClearColor(tt),it=D.getClearAlpha(),it<1&&D.setClearColor(16777215,.5),D.clear(),Nt&&Yt.render(ot);const Ft=D.toneMapping;D.toneMapping=fr;const ie=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),v.setupLightsView(lt),W===!0&&dt.setGlobalState(D.clippingPlanes,lt),gn(R,ot,lt),O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,Ae=Q.length;ee<Ae;ee++){const we=Q[ee],We=we.object,Xe=we.geometry,Se=we.material,Kt=we.group;if(Se.side===$i&&We.layers.test(lt.layers)){const Je=Se.side;Se.side=Jn,Se.needsUpdate=!0,ei(We,ot,lt,Xe,Se,Kt),Se.side=Je,Se.needsUpdate=!0,le=!0}}le===!0&&(O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Lt),D.setClearColor(tt,it),ie!==void 0&&(lt.viewport=ie),D.toneMapping=Ft}function gn(R,Q,ot){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let K=0,Rt=R.length;K<Rt;K++){const Pt=R[K],Lt=Pt.object,Ft=Pt.geometry,ie=lt===null?Pt.material:lt,le=Pt.group;Lt.layers.test(ot.layers)&&ei(Lt,Q,ot,Ft,ie,le)}}function ei(R,Q,ot,lt,K,Rt){R.onBeforeRender(D,Q,ot,lt,K,Rt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(D,Q,ot,lt,R,Rt),K.transparent===!0&&K.side===$i&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,D.renderBufferDirect(ot,Q,lt,K,R,Rt),K.side=dr,K.needsUpdate=!0,D.renderBufferDirect(ot,Q,lt,K,R,Rt),K.side=$i):D.renderBufferDirect(ot,Q,lt,K,R,Rt),R.onAfterRender(D,Q,ot,lt,K,Rt)}function hi(R,Q,ot){Q.isScene!==!0&&(Q=Ct);const lt=Wt.get(R),K=v.state.lights,Rt=v.state.shadowsArray,Pt=K.state.version,Lt=Qt.getParameters(R,K.state,Rt,Q,ot),Ft=Qt.getProgramCacheKey(Lt);let ie=lt.programs;lt.environment=R.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(R.isMeshStandardMaterial?at:A).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",oe),ie=new Map,lt.programs=ie);let le=ie.get(Ft);if(le!==void 0){if(lt.currentProgram===le&&lt.lightsStateVersion===Pt)return mr(R,Lt),le}else Lt.uniforms=Qt.getUniforms(R),R.onBeforeCompile(Lt,D),le=Qt.acquireProgram(Lt,Ft),ie.set(Ft,le),lt.uniforms=Lt.uniforms;const ee=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=dt.uniform),mr(R,Lt),lt.needsLights=po(R),lt.lightsStateVersion=Pt,lt.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),lt.currentProgram=le,lt.uniformsList=null,le}function Fi(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=gc.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function mr(R,Q){const ot=Wt.get(R);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function Ca(R,Q,ot,lt,K){Q.isScene!==!0&&(Q=Ct),O.resetTextureUnits();const Rt=Q.fog,Pt=lt.isMeshStandardMaterial?Q.environment:null,Lt=F===null?D.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:lo,Ft=(lt.isMeshStandardMaterial?at:A).get(lt.envMap||Pt),ie=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,le=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ee=!!ot.morphAttributes.position,Ae=!!ot.morphAttributes.normal,we=!!ot.morphAttributes.color;let We=fr;lt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(We=D.toneMapping);const Xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Se=Xe!==void 0?Xe.length:0,Kt=Wt.get(lt),Je=v.state.lights;if(W===!0&&(gt===!0||R!==C)){const Rn=R===C&&lt.id===N;dt.setState(lt,R,Rn)}let Me=!1;lt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||Kt.outputColorSpace!==Lt||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==Ft||lt.fog===!0&&Kt.fog!==Rt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==dt.numPlanes||Kt.numIntersection!==dt.numIntersection)||Kt.vertexAlphas!==ie||Kt.vertexTangents!==le||Kt.morphTargets!==ee||Kt.morphNormals!==Ae||Kt.morphColors!==we||Kt.toneMapping!==We||Kt.morphTargetsCount!==Se)&&(Me=!0):(Me=!0,Kt.__version=lt.version);let Mn=Kt.currentProgram;Me===!0&&(Mn=hi(lt,Q,K));let Qe=!1,zn=!1,wa=!1;const ke=Mn.getUniforms(),un=Kt.uniforms;if(Tt.useProgram(Mn.program)&&(Qe=!0,zn=!0,wa=!0),lt.id!==N&&(N=lt.id,zn=!0),Qe||C!==R){Tt.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),DE(ft),UE(ft),ke.setValue(k,"projectionMatrix",ft)):ke.setValue(k,"projectionMatrix",R.projectionMatrix),ke.setValue(k,"viewMatrix",R.matrixWorldInverse);const Cn=ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(k,It.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&ke.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ke.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,zn=!0,wa=!0)}if(K.isSkinnedMesh){ke.setOptional(k,K,"bindMatrix"),ke.setOptional(k,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),ke.setValue(k,"boneTexture",Rn.boneTexture,O))}K.isBatchedMesh&&(ke.setOptional(k,K,"batchingTexture"),ke.setValue(k,"batchingTexture",K._matricesTexture,O),ke.setOptional(k,K,"batchingIdTexture"),ke.setValue(k,"batchingIdTexture",K._indirectTexture,O),ke.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&ke.setValue(k,"batchingColorTexture",K._colorsTexture,O));const _n=ot.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Zt.update(K,ot,Mn),(zn||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,ke.setValue(k,"receiveShadow",K.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(un.envMap.value=Ft,un.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(un.envMapIntensity.value=Q.environmentIntensity),zn&&(ke.setValue(k,"toneMappingExposure",D.toneMappingExposure),Kt.needsLights&&yl(un,wa),Rt&&lt.fog===!0&&Ht.refreshFogUniforms(un,Rt),Ht.refreshMaterialUniforms(un,lt,q,J,v.state.transmissionRenderTarget[R.id]),gc.upload(k,Fi(Kt),un,O)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(gc.upload(k,Fi(Kt),un,O),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ke.setValue(k,"center",K.center),ke.setValue(k,"modelViewMatrix",K.modelViewMatrix),ke.setValue(k,"normalMatrix",K.normalMatrix),ke.setValue(k,"modelMatrix",K.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Rn=lt.uniformsGroups;for(let Cn=0,Kr=Rn.length;Cn<Kr;Cn++){const ea=Rn[Cn];G.update(ea,Mn),G.bind(ea,Mn)}}return Mn}function yl(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function po(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,Q,ot){Wt.get(R.texture).__webglTexture=Q,Wt.get(R.depthTexture).__webglTexture=ot;const lt=Wt.get(R);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ot===void 0,lt.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){const ot=Wt.get(R);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const gr=k.createFramebuffer();this.setRenderTarget=function(R,Q=0,ot=0){F=R,B=Q,z=ot;let lt=!0,K=null,Rt=!1,Pt=!1;if(R){const Ft=Wt.get(R);if(Ft.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(k.FRAMEBUFFER,null),lt=!1;else if(Ft.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Ft.__hasExternalTextures)O.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(Ft.__boundDepthTexture!==ee){if(ee!==null&&Wt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const ie=R.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Pt=!0);const le=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(le[Q])?K=le[Q][ot]:K=le[Q],Rt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?K=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(le)?K=le[ot]:K=le,P.copy(R.viewport),st.copy(R.scissor),nt=R.scissorTest}else P.copy(kt).multiplyScalar(q).floor(),st.copy(ne).multiplyScalar(q).floor(),nt=fe;if(ot!==0&&(K=gr),Tt.bindFramebuffer(k.FRAMEBUFFER,K)&&lt&&Tt.drawBuffers(R,K),Tt.viewport(P),Tt.scissor(st),Tt.setScissorTest(nt),Rt){const Ft=Wt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft.__webglTexture,ot)}else if(Pt){const Ft=Wt.get(R.texture),ie=Q;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,ot,ie)}else if(R!==null&&ot!==0){const Ft=Wt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,ot)}N=-1},this.readRenderTargetPixels=function(R,Q,ot,lt,K,Rt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt){Tt.bindFramebuffer(k.FRAMEBUFFER,Lt);try{const Ft=R.texture,ie=Ft.format,le=Ft.type;if(!Jt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&ot>=0&&ot<=R.height-K&&k.readPixels(Q,ot,lt,K,Ot.convert(ie),Ot.convert(le),Rt)}finally{const Ft=F!==null?Wt.get(F).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ot,lt,K,Rt,Pt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt){const Ft=R.texture,ie=Ft.format,le=Ft.type;if(!Jt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-lt&&ot>=0&&ot<=R.height-K){Tt.bindFramebuffer(k.FRAMEBUFFER,Lt);const ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,Rt.byteLength,k.STREAM_READ),k.readPixels(Q,ot,lt,K,Ot.convert(ie),Ot.convert(le),0);const Ae=F!==null?Wt.get(F).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,Ae);const we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wE(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Rt),k.deleteBuffer(ee),k.deleteSync(we),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,ot=0){R.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);const lt=Math.pow(2,-ot),K=Math.floor(R.image.width*lt),Rt=Math.floor(R.image.height*lt),Pt=Q!==null?Q.x:0,Lt=Q!==null?Q.y:0;O.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,Pt,Lt,K,Rt),Tt.unbindTexture()};const bc=k.createFramebuffer(),Ml=k.createFramebuffer();this.copyTextureToTexture=function(R,Q,ot=null,lt=null,K=0,Rt=null){R.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,R=arguments[1],Q=arguments[2],Rt=arguments[3]||0,ot=null),Rt===null&&(K!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=K,K=0):Rt=0);let Pt,Lt,Ft,ie,le,ee,Ae,we,We;const Xe=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ot!==null)Pt=ot.max.x-ot.min.x,Lt=ot.max.y-ot.min.y,Ft=ot.isBox3?ot.max.z-ot.min.z:1,ie=ot.min.x,le=ot.min.y,ee=ot.isBox3?ot.min.z:0;else{const _n=Math.pow(2,-K);Pt=Math.floor(Xe.width*_n),Lt=Math.floor(Xe.height*_n),R.isDataArrayTexture?Ft=Xe.depth:R.isData3DTexture?Ft=Math.floor(Xe.depth*_n):Ft=1,ie=0,le=0,ee=0}lt!==null?(Ae=lt.x,we=lt.y,We=lt.z):(Ae=0,we=0,We=0);const Se=Ot.convert(Q.format),Kt=Ot.convert(Q.type);let Je;Q.isData3DTexture?(O.setTexture3D(Q,0),Je=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(O.setTexture2DArray(Q,0),Je=k.TEXTURE_2D_ARRAY):(O.setTexture2D(Q,0),Je=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=k.getParameter(k.UNPACK_ROW_LENGTH),Mn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Qe=k.getParameter(k.UNPACK_SKIP_PIXELS),zn=k.getParameter(k.UNPACK_SKIP_ROWS),wa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ie),k.pixelStorei(k.UNPACK_SKIP_ROWS,le),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ee);const ke=R.isDataArrayTexture||R.isData3DTexture,un=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const _n=Wt.get(R),Rn=Wt.get(Q),Cn=Wt.get(_n.__renderTarget),Kr=Wt.get(Rn.__renderTarget);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let ea=0;ea<Ft;ea++)ke&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,K,ee+ea),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(Q).__webglTexture,Rt,We+ea)),k.blitFramebuffer(ie,le,Pt,Lt,Ae,we,Pt,Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Wt.has(R)){const _n=Wt.get(R),Rn=Wt.get(Q);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,bc),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ml);for(let Cn=0;Cn<Ft;Cn++)ke?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_n.__webglTexture,K,ee+Cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_n.__webglTexture,K),un?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,Rt,We+Cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,Rt),K!==0?k.blitFramebuffer(ie,le,Pt,Lt,Ae,we,Pt,Lt,k.COLOR_BUFFER_BIT,k.NEAREST):un?k.copyTexSubImage3D(Je,Rt,Ae,we,We+Cn,ie,le,Pt,Lt):k.copyTexSubImage2D(Je,Rt,Ae,we,ie,le,Pt,Lt);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Kt,Xe.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Xe.data):k.texSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Kt,Xe):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Pt,Lt,Se,Kt,Xe.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Xe.width,Xe.height,Se,Xe.data):k.texSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Pt,Lt,Se,Kt,Xe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Me),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),k.pixelStorei(k.UNPACK_SKIP_ROWS,zn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,wa),Rt===0&&Q.generateMipmaps&&k.generateMipmap(Je),Tt.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,ot=null,lt=null,K=0){return R.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,lt=arguments[1]||null,R=arguments[2],Q=arguments[3],K=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,ot,lt,K)},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),Tt.unbindTexture()},this.resetState=function(){B=0,z=0,F=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ue._getUnpackColorSpace()}}function ZR(o,n){const a=o.length;if(a===0)return[];const s=Math.PI*(3-Math.sqrt(5)),h=4*Math.PI*n*n*1.22/Math.max(a,24),d=Math.min(2.65,Math.max(.95,Math.sqrt(h))),m=new Array(a);for(let g=0;g<a;g+=1){const p=1-2*((g+.5)/a),S=Math.sqrt(Math.max(0,1-p*p)),M=s*g,T=Math.cos(M)*S,b=Math.sin(M)*S,y=Math.sin((g+1)*12.9898)*43758.5453,v=y-Math.floor(y),L=n*(1.0015+v*.004),U=Math.min(2.1,Math.max(.48,o[g]||1)),D=d*Math.sqrt(U),V=d/Math.sqrt(U);m[g]={x:T*L,y:p*L,z:b*L,planeWidth:D,planeHeight:V,surfaceRadius:L}}return m}const Vv=new Set(["11"]);function TS(o){return Number.isFinite(o.aspectRatio)&&o.aspectRatio>0?o.aspectRatio:1}function jR(o,n,a,s,u){var v,L;const f=o.length,h=u?[1.52,.72,1.02,.64,1.2]:[1.58,.72,1.04,.64,1.24],d=h.length,m=Array.from({length:f+1},()=>Array(d).fill(1/0)),g=Array.from({length:f+1},()=>Array(d).fill(-1)),x=Array.from({length:f+1},()=>Array(d).fill(-1)),p=Array.from({length:f+1},()=>Array(d).fill(s)),S=u?8:10,M=s*.38;m[0][0]=0;for(let U=0;U<f;U+=1)for(let D=0;D<d;D+=1){if(!Number.isFinite(m[U][D]))continue;const V=s*h[D],B=(D+1)%d;let z=0;for(let F=U;F<Math.min(f,U+S);F+=1){const N=Vv.has(o[F].month)&&((v=o[F-1])==null?void 0:v.month)!==o[F].month;if(F>U&&N)break;z+=TS(o[F]);const C=F-U+1,P=(n-a*(C-1))/z;if(P<M)break;if(Vv.has(o[U].month)&&((L=o[F+1])==null?void 0:L.month)===o[U].month)continue;const nt=Math.log(P/V);let tt=nt*nt;(P<s*.45||P>s*1.9)&&(tt+=.5);const it=m[U][D]+tt;it<m[F+1][B]&&(m[F+1][B]=it,g[F+1][B]=U,x[F+1][B]=D,p[F+1][B]=P)}}let T=0;for(let U=1;U<d;U+=1)m[f][U]<m[f][T]&&(T=U);const b=[];let y=f;for(;y>0;){const U=g[y][T],D=x[y][T];if(U<0||D<0){b.unshift({start:y-1,end:y,height:s}),y-=1,T=0;continue}b.unshift({start:U,end:y,height:p[y][T]}),y=U,T=D}return b}function _c(o,n){if(o.length===0)return{items:[],totalHeight:0};const a=Math.max(320,n),s=a<760,u=a>=1180?Math.min(112,Math.max(72,a*.065)):s?10:40,f=s?64:Math.max(144,u+60),h=s?72:f,d=Math.max(160,a-f-h),m=s?4:8,g=s?88:92,x=s?Math.min(190,Math.max(160,a*.47)):a>=1180?Math.min(340,Math.max(270,a*.22)):240,p=jR(o,d,m,x,s),S=[];let M=g;for(const T of p){let b=f;for(let y=T.start;y<T.end;y+=1){const v=o[y],L=T.height*TS(v),U=L/d;S.push({photo:v,x:b,y:M,width:L,height:T.height,tier:U>.55?"L":U<.24?"S":"M"}),b+=L+m}M+=T.height+m}return{items:S,totalHeight:M-m+(s?48:72)}}const Uh=5.2,Nh=1e3,QR=900,Ki=256,cc=16,KR=`
  attribute vec3 aStartPosition;
  attribute vec3 aEndPosition;
  attribute vec4 aStartQuaternion;
  attribute vec4 aEndQuaternion;
  attribute vec2 aStartScale;
  attribute vec2 aEndScale;
  attribute vec2 aSphereSize;
  attribute float aSurfaceRadius;
  attribute vec4 aAtlasUv;
  attribute float aDelay;

  uniform float uElapsed;
  uniform float uDuration;
  uniform float uMaxDelay;
  uniform float uMorphFrom;
  uniform float uMorphTo;

  varying vec2 vAtlasUv;
  varying float vViewDepth;

  vec3 rotateByQuaternion(vec3 value, vec4 quaternion) {
    return value + 2.0 * cross(quaternion.xyz, cross(quaternion.xyz, value) + quaternion.w * value);
  }

  void main() {
    float rawProgress = clamp(
      (uElapsed - aDelay) / max(1.0, uDuration - uMaxDelay),
      0.0,
      1.0
    );
    float progress = rawProgress < 0.5
      ? 4.0 * rawProgress * rawProgress * rawProgress
      : 1.0 - pow(-2.0 * rawProgress + 2.0, 3.0) / 2.0;

    float direction = dot(aStartQuaternion, aEndQuaternion) < 0.0 ? -1.0 : 1.0;
    vec4 rotation = normalize(mix(aStartQuaternion, aEndQuaternion * direction, progress));
    vec2 scale = mix(aStartScale, aEndScale, progress);
    float morph = mix(uMorphFrom, uMorphTo, progress);

    vec2 tangent = vec2(position.x, position.y) * aSphereSize / aSurfaceRadius;
    float angle = length(tangent);
    float sinOverAngle = angle > 0.000001 ? sin(angle) / angle : 1.0;
    vec3 curvedPosition = vec3(
      aSurfaceRadius * tangent.x * sinOverAngle,
      aSurfaceRadius * tangent.y * sinOverAngle,
      aSurfaceRadius * (cos(angle) - 1.0)
    );
    vec3 flatPosition = vec3(position.xy * aSphereSize, 0.0);
    vec3 localPosition = mix(curvedPosition, flatPosition, morph) * vec3(scale, 1.0);
    vec3 transformed = mix(aStartPosition, aEndPosition, progress)
      + rotateByQuaternion(localPosition, rotation);

    vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    vViewDepth = -viewPosition.z;
    vAtlasUv = aAtlasUv.xy + uv * aAtlasUv.zw;
  }
`,JR=`
  uniform sampler2D uAtlas;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec2 vAtlasUv;
  varying float vViewDepth;

  void main() {
    vec4 photo = texture2D(uAtlas, vAtlasUv);
    float fogAmount = smoothstep(uFogNear, uFogFar, vViewDepth);
    gl_FragColor = vec4(mix(photo.rgb, uFogColor, fogAmount), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Xv(o,n){const a=hl.degToRad(n)/2,s=Math.tan(a),u=6.9,f=7,h=u/s,d=f/(s*Math.max(.45,o));return Math.max(h,d)}function kv(o,n,a,s){const f=2*s.position.z*Math.tan(hl.degToRad(s.fov)/2)/Math.max(1,a),h=o.left+o.width/2,d=o.top+o.height/2;return{x:(h-n/2)*f,y:-(d-a/2)*f,w:Math.max(.05,o.width*f),h:Math.max(.05,o.height*f)}}function $R({photos:o,filteredPhotos:n,mode:a,onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d}){const m=Mt.useRef(null),g=Mt.useRef(a);g.current=a;const x=Mt.useRef({onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d});x.current={onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d};const p=Mt.useRef(n);p.current=n;const S=Mt.useRef(null);return Mt.useEffect(()=>{const M=m.current;if(!M)return;M.style.opacity="1",M.style.transform="scale(1)";const T=new eT;T.background=new Oe("#F5F4F0");const b=window.innerWidth,y=window.innerHeight,v=42,L=new Ti(v,b/Math.max(1,y),.1,100);L.position.set(0,0,Xv(b/Math.max(1,y),v));const U=new WR({antialias:!0,alpha:!1,powerPreference:"high-performance"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,b<760?1.5:2)),U.setSize(b,y),U.outputColorSpace=Kn,M.appendChild(U.domElement);const D=new ul;T.add(D);let V=[],B=null,z=null,F=null,N=!1,C=0,P=0,st=Nh,nt=0;const tt=new Set,it=window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=()=>{if(!B)return;const bt=L.position.z;B.material.uniforms.uFogNear.value=bt-.5,B.material.uniforms.uFogFar.value=bt+Uh*1.9},J=(bt,dt)=>{const wt=()=>{if(dt!==C)return;const Zt=_c(bt,window.innerWidth).items.filter(Et=>Et.y<window.innerHeight+240).slice(0,20);for(const Et of Zt){const $t=Et.photo.urls.wall;if(tt.has($t))continue;tt.add($t);const Ot=new Image;Ot.decoding="async",Ot.src=$t,Ot.decode().catch(()=>{})}};"requestIdleCallback"in window?window.requestIdleCallback(wt,{timeout:1200}):globalThis.setTimeout(wt,400)},q=()=>{B&&(D.remove(B),B.geometry.dispose(),B.material.dispose(),F==null||F.dispose(),B=null,F=null,z=null,V=[])},St=bt=>{C+=1;const dt=C;q();const wt=ZR(bt.map(di=>di.aspectRatio),Uh),Yt=bt.length,Zt=Math.max(1,Math.ceil(Yt/cc)),Et=document.createElement("canvas");Et.width=cc*Ki,Et.height=Zt*Ki;const $t=Et.getContext("2d");if(!$t)return;$t.fillStyle="#EAE8E1",$t.fillRect(0,0,Et.width,Et.height);const Ot=new rT(Et);Ot.colorSpace=Kn,Ot.minFilter=ur,Ot.magFilter=zi,F=Ot;const se=new xl(1,1,10,10),G=new uT;G.setIndex(se.getIndex()),G.setAttribute("position",se.getAttribute("position")),G.setAttribute("uv",se.getAttribute("uv")),G.instanceCount=Yt;const At=(di,Ke)=>{const Ve=new nT(new Float32Array(Yt*Ke),Ke);return G.setAttribute(di,Ve),Ve},ct=At("aStartPosition",3),ht=At("aEndPosition",3),Ut=At("aStartQuaternion",4),zt=At("aEndQuaternion",4),oe=At("aStartScale",2),He=At("aEndScale",2),ln=At("aSphereSize",2),ve=At("aSurfaceRadius",1),Ge=At("aAtlasUv",4),rn=At("aDelay",1);z={startPosition:ct,endPosition:ht,startQuaternion:Ut,endQuaternion:zt,startScale:oe,endScale:He,delay:rn};const yn=new Ra({vertexShader:KR,fragmentShader:JR,uniforms:{uElapsed:{value:0},uDuration:{value:Nh},uMaxDelay:{value:120},uMorphFrom:{value:0},uMorphTo:{value:0},uAtlas:{value:Ot},uFogColor:{value:new Oe("#F5F4F0")},uFogNear:{value:L.position.z-.5},uFogFar:{value:L.position.z+Uh*1.9}},side:$i,transparent:!1,depthWrite:!0,depthTest:!0}),pr=new ut,ti=new $n;V=bt.map((di,Ke)=>{const Ve=wt[Ke];ti.position.set(Ve.x,Ve.y,Ve.z),pr.set(Ve.x*2,Ve.y*2,Ve.z*2),ti.lookAt(pr);const gn=ti.quaternion.clone();ct.setXYZ(Ke,Ve.x,Ve.y,Ve.z),ht.setXYZ(Ke,Ve.x,Ve.y,Ve.z),Ut.setXYZW(Ke,gn.x,gn.y,gn.z,gn.w),zt.setXYZW(Ke,gn.x,gn.y,gn.z,gn.w),oe.setXY(Ke,1,1),He.setXY(Ke,1,1),ln.setXY(Ke,Ve.planeWidth,Ve.planeHeight),ve.setX(Ke,Ve.surfaceRadius),rn.setX(Ke,0);const ei=Ke%cc,hi=Math.floor(Ke/cc),Fi=(Ki-2)/Et.width,mr=(Ki-2)/Et.height;Ge.setXYZW(Ke,(ei*Ki+1)/Et.width,1-((hi+1)*Ki-1)/Et.height,Fi,mr);const Ca=new Image;return Ca.decoding="async",Ca.onload=()=>{dt===C&&($t.drawImage(Ca,ei*Ki,hi*Ki,Ki,Ki),N=!0)},Ca.src=di.urls.sphere,{photo:di,spherePoint:Ve,sphereQuat:gn}}),B=new ta(G,yn),B.frustumCulled=!1,D.add(B),H(),J(p.current,dt)};let xt=.08,kt=0,ne=0,fe=.0012,w=!1,W=null,gt=0,ft=0,Dt=0,It=0,Xt=0,Ct=performance.now(),Nt=0;const Re=()=>{if(z)for(const bt of Object.values(z))bt.needsUpdate=!0},k=()=>{if(g.current!=="sphere"||!B||!z)return;const bt=window.innerWidth,dt=window.innerHeight,wt=_c(p.current,bt),Yt=new Map;for(const Ot of wt.items)Yt.set(Ot.photo.id,Ot);const Zt=x.current.getVisibleWallRects(),Et=D.quaternion.clone().invert(),$t=new ut;for(let Ot=0;Ot<V.length;Ot+=1){const se=V[Ot],G=se.spherePoint,At=Yt.get(se.photo.id);z.startPosition.setXYZ(Ot,G.x,G.y,G.z),z.startQuaternion.setXYZW(Ot,se.sphereQuat.x,se.sphereQuat.y,se.sphereQuat.z,se.sphereQuat.w),z.startScale.setXY(Ot,1,1),z.endQuaternion.setXYZW(Ot,Et.x,Et.y,Et.z,Et.w);const ht=Zt.get(se.photo.id)??(At?{left:At.x,top:At.y,width:At.width,height:At.height}:{left:bt*.5-60,top:dt+600,width:120,height:120}),Ut=ht.top<dt+180&&ht.top+ht.height>-180,zt=kv(ht,bt,dt,L);$t.set(zt.x,zt.y,0).applyQuaternion(Et),z.endPosition.setXYZ(Ot,$t.x,$t.y,$t.z),z.endScale.setXY(Ot,zt.w/G.planeWidth,zt.h/G.planeHeight),z.delay.setX(Ot,Ut&&At?Math.min(120,Math.max(0,ht.top)/Math.max(1,dt)*110):40+Ot%7*12)}Re(),st=it?1:Nh,B.material.uniforms.uDuration.value=st,B.material.uniforms.uMaxDelay.value=120,B.material.uniforms.uMorphFrom.value=0,B.material.uniforms.uMorphTo.value=1,B.material.uniforms.uElapsed.value=0,P=performance.now(),g.current="unfolding",M.style.opacity="1",x.current.onWallFadeChange(0),x.current.onUnfold(),Jt()},an=()=>{if(g.current!=="folding"||!B||!z)return;const bt=window.innerWidth,dt=window.innerHeight,wt=x.current.getVisibleWallRects(),Yt=_c(p.current,bt),Zt=new Map;for(const Ot of Yt.items)Zt.set(Ot.photo.id,Ot);xt=.08,kt=0,ne=0,fe=.0012,D.rotation.set(xt,kt,0),D.updateMatrixWorld(!0);const Et=D.quaternion.clone().invert(),$t=new ut;for(let Ot=0;Ot<V.length;Ot+=1){const se=V[Ot],G=se.spherePoint,At=wt.get(se.photo.id),ct=Zt.get(se.photo.id),ht=At??(ct?{left:ct.x,top:ct.y-window.scrollY,width:ct.width,height:ct.height}:{left:bt*.5-60,top:dt+600,width:120,height:120}),Ut=kv(ht,bt,dt,L);$t.set(Ut.x,Ut.y,0).applyQuaternion(Et),z.startPosition.setXYZ(Ot,$t.x,$t.y,$t.z),z.startScale.setXY(Ot,Ut.w/G.planeWidth,Ut.h/G.planeHeight);const zt=ht.top<dt+180&&ht.top+ht.height>-180;z.delay.setX(Ot,zt?Math.min(110,Math.max(0,ht.top)/Math.max(1,dt)*90):40+Ot%7*10),z.startQuaternion.setXYZW(Ot,Et.x,Et.y,Et.z,Et.w),z.endPosition.setXYZ(Ot,G.x,G.y,G.z),z.endQuaternion.setXYZW(Ot,se.sphereQuat.x,se.sphereQuat.y,se.sphereQuat.z,se.sphereQuat.w),z.endScale.setXY(Ot,1,1)}Re(),st=it?1:QR,B.material.uniforms.uDuration.value=st,B.material.uniforms.uMaxDelay.value=110,B.material.uniforms.uMorphFrom.value=1,B.material.uniforms.uMorphTo.value=0,B.material.uniforms.uElapsed.value=0,P=performance.now(),M.style.opacity="1",Jt()},re=bt=>{const dt=g.current;if(dt==="wall"||!B){nt=0;return}const wt=hl.clamp((bt-Ct)/(1e3/60),.25,3);if(Ct=bt,dt==="sphere"){if(!w){const Yt=Math.pow(.93,wt);xt+=ne*wt,kt+=fe*wt,ne*=Yt,fe=fe*Yt+.0011*(1-Yt),xt=hl.clamp(xt,-.75,.75)}D.rotation.set(xt,kt,0),N&&F&&(F.needsUpdate=!0,N=!1)}else{const Yt=bt-P,Zt=Math.min(1,Yt/st);if(B.material.uniforms.uElapsed.value=Yt,dt==="unfolding"){const Et=Zt>.88?(Zt-.88)/.12:0;x.current.onWallFadeChange(Math.min(1,Et))}else if(dt==="folding"){const Et=Zt<.14?1-Zt/.14:0;x.current.onWallFadeChange(Math.max(0,Et))}if(Zt>=1){dt==="unfolding"?(x.current.onWallFadeChange(1),M.style.opacity="0",x.current.onUnfoldComplete()):dt==="folding"&&(x.current.onWallFadeChange(0),M.style.opacity="1",x.current.onFoldComplete()),nt=0;return}}U.render(T,L),nt=requestAnimationFrame(re)};function Jt(){Ct=performance.now(),nt||(nt=requestAnimationFrame(re))}S.current={startUnfold:k,startFold:an,resumeLoop:Jt,rebuildPhotos:St};const Tt=U.domElement,_e=()=>{var bt;W!==null&&((bt=Tt.hasPointerCapture)!=null&&bt.call(Tt,W))&&Tt.releasePointerCapture(W)},Wt=()=>{_e(),w=!1,W=null,gt=0},O=bt=>{var dt;g.current!=="sphere"||w||bt.button!==0||(w=!0,W=bt.pointerId,gt=0,ft=performance.now(),Dt=bt.clientX,It=bt.clientY,ne=0,fe=0,(dt=Tt.setPointerCapture)==null||dt.call(Tt,bt.pointerId))},A=bt=>{if(!w||bt.pointerId!==W||g.current!=="sphere")return;const dt=bt.clientX-Dt,wt=bt.clientY-It;gt+=Math.hypot(dt,wt),Dt=bt.clientX,It=bt.clientY,kt+=dt*.0055,xt=hl.clamp(xt+wt*.0045,-.75,.75),fe=dt*.0038,ne=wt*.003},at=bt=>{if(!w||bt.pointerId!==W)return;const dt=performance.now()-ft,wt=gt<=7&&dt<380;Wt(),g.current==="sphere"&&wt&&k()},vt=bt=>{!w||bt&&bt.pointerId!==W||Wt()},yt=()=>vt(null),_t=bt=>{if(g.current!=="sphere"||(bt.preventDefault(),bt.deltaY<=6))return;const dt=performance.now();dt-Nt>400&&(Nt=dt,k())},Qt=bt=>{g.current==="sphere"&&bt.touches.length===1&&(Xt=bt.touches[0].clientY)},Ht=bt=>{g.current==="sphere"&&bt.touches.length===1&&(bt.preventDefault(),Xt-bt.touches[0].clientY>46&&k())},Gt=()=>{const bt=window.innerWidth,dt=window.innerHeight,wt=bt/Math.max(1,dt);L.aspect=wt,L.position.z=Xv(wt,v),L.updateProjectionMatrix(),U.setPixelRatio(Math.min(window.devicePixelRatio||1,bt<760?1.5:2)),U.setSize(bt,dt),H(),g.current!=="wall"&&U.render(T,L)};return Tt.addEventListener("pointerdown",O),window.addEventListener("pointermove",A),window.addEventListener("pointerup",at),window.addEventListener("pointercancel",vt),Tt.addEventListener("lostpointercapture",vt),window.addEventListener("blur",yt),window.addEventListener("wheel",_t,{passive:!1}),Tt.addEventListener("touchstart",Qt,{passive:!0}),Tt.addEventListener("touchmove",Ht,{passive:!1}),window.addEventListener("resize",Gt),Jt(),()=>{C+=1,nt&&cancelAnimationFrame(nt),Wt(),Tt.removeEventListener("pointerdown",O),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",at),window.removeEventListener("pointercancel",vt),Tt.removeEventListener("lostpointercapture",vt),window.removeEventListener("blur",yt),window.removeEventListener("wheel",_t),Tt.removeEventListener("touchstart",Qt),Tt.removeEventListener("touchmove",Ht),window.removeEventListener("resize",Gt),q(),tt.clear(),U.dispose(),Tt.remove(),S.current=null}},[]),Mt.useEffect(()=>{var M;(M=S.current)==null||M.rebuildPhotos(o)},[o]),Mt.useEffect(()=>{var M,T;a==="folding"&&((M=S.current)==null||M.startFold()),a==="sphere"&&((T=S.current)==null||T.resumeLoop())},[a]),ce.jsx("div",{ref:m,className:"sphere-interaction",role:"button",tabIndex:a==="sphere"?0:-1,inert:a!=="sphere","aria-hidden":a!=="sphere","aria-label":"展开照片墙",onKeyDown:M=>{var T;a!=="sphere"||M.repeat||M.key!=="Enter"&&M.key!==" "||(M.preventDefault(),(T=S.current)==null||T.startUnfold())},style:{position:"fixed",inset:0,zIndex:a==="sphere"?10:5,pointerEvents:a==="sphere"?"auto":"none",transition:"none",cursor:a==="sphere"?"grab":"default"}})}function Yv(o,n,a,s,u){const f=[...n],h=Math.max(0,document.documentElement.scrollHeight-s);if(a<=0&&f.length>0)return f[0];if(h>0&&a>=h-1&&f.length>0)return f.at(-1);const d=a+s*.4;let m=1/0,g=[];for(const p of o){if(!n.has(p.photo.month))continue;const S=d<p.y?p.y-d:d>p.y+p.height?d-p.y-p.height:0;S<m-.5?(m=S,g=[p]):S<=m+.5&&g.push(p)}return g.length===0?null:(u===1?g.at(-1):g[0]).photo.month}const t2=Mt.forwardRef(function({photos:n,months:a,visible:s,interactive:u,zoomedPhotoId:f,onSelectPhoto:h,onRequestFold:d,onActiveMonthChange:m},g){const x=Mt.useRef(null),p=Mt.useRef(0),S=Mt.useRef(null),[M,T]=Mt.useState(()=>({width:typeof window<"u"?window.innerWidth:1440,height:typeof window<"u"?window.innerHeight:900})),[b,y]=Mt.useState(0),v=Mt.useRef(0),L=Mt.useRef(null),U=Mt.useRef(null),D=Mt.useRef(1),V=Mt.useRef(0);Mt.useEffect(()=>{const tt=()=>{T({width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",tt),()=>window.removeEventListener("resize",tt)},[]),Mt.useEffect(()=>{if(!s)return;let tt=0;const it=()=>{tt=0;const J=window.scrollY;J!==V.current&&(D.current=J>V.current?1:-1,V.current=J),y(J)},H=()=>{tt||(tt=requestAnimationFrame(it))};return y(window.scrollY),window.addEventListener("scroll",H,{passive:!0}),()=>{window.removeEventListener("scroll",H),tt&&cancelAnimationFrame(tt)}},[s]),Mt.useEffect(()=>{const tt=()=>{U.current=null},it=H=>{if(H.defaultPrevented||H.altKey||H.ctrlKey||H.metaKey)return;const J=H.target;J instanceof HTMLElement&&(J.isContentEditable||J.closest("input, textarea, select")||H.key===" "&&J.closest('button, [role="button"]'))||["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(H.key)&&tt()};return window.addEventListener("wheel",tt,{passive:!0}),window.addEventListener("pointerdown",tt,{passive:!0}),window.addEventListener("keydown",it),()=>{window.removeEventListener("wheel",tt),window.removeEventListener("pointerdown",tt),window.removeEventListener("keydown",it)}},[]),Mt.useEffect(()=>{if(!s)return;const tt=it=>{f||p.current<.95||(window.scrollY<=1&&it.deltaY<0?(v.current+=Math.abs(it.deltaY),L.current&&window.clearTimeout(L.current),L.current=window.setTimeout(()=>{v.current=0},260),v.current>240&&(v.current=0,d())):v.current=0)};return window.addEventListener("wheel",tt,{passive:!0}),()=>{window.removeEventListener("wheel",tt),L.current&&window.clearTimeout(L.current)}},[s,f,d]);const B=Mt.useMemo(()=>_c(n,M.width),[n,M.width]),z=1200,F=b-z,N=b+M.height+z,C=Mt.useMemo(()=>B.items.filter(tt=>tt.y+tt.height>=F&&tt.y<=N),[B.items,F,N]),P=Mt.useMemo(()=>new Set(a),[a]),st=Mt.useMemo(()=>{const tt=U.current;return tt&&P.has(tt)?tt:Yv(B.items,P,b,M.height,D.current)},[P,B.items,b,M.height]),nt=Mt.useRef(null);return Mt.useLayoutEffect(()=>{!s||!st||nt.current===st||(nt.current=st,m(st))},[st,m,s]),Mt.useImperativeHandle(g,()=>{const tt=it=>{p.current=it;const H=x.current;H&&(H.style.opacity=String(it),H.style.pointerEvents=it>.6?"auto":"none")};return{getMonthAtScroll(it,H){return Yv(B.items,P,it,window.innerHeight,H)},getMonthStops(){const it=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),H=a.flatMap(J=>{const q=B.items.find(xt=>xt.photo.month===J);if(!q)return[];const St=Math.min(it,Math.max(0,q.y+q.height/2-window.innerHeight*.4));return[{month:J,y:St}]});return H.length>1&&(H[H.length-1].y=it),H},scrollToMonth(it){const H=B.items.find(St=>St.photo.month===it);if(!H)return;U.current=it,nt.current=it,m(it);const J=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),q=Math.min(J,Math.max(0,H.y+H.height/2-window.innerHeight*.4));window.scrollTo({top:q,behavior:"smooth"})},getVisibleRects(){const it=new Map,H=x.current;return H&&H.querySelectorAll("[data-photo-id]").forEach(q=>{const St=q.dataset.photoId;if(!St)return;const xt=q.getBoundingClientRect();xt.bottom>-200&&xt.top<window.innerHeight+200&&it.set(St,xt)}),it},setOpacity(it){var H;(H=S.current)==null||H.cancel(),S.current=null,tt(it)},animateOpacity(it,H){var xt;const J=x.current;if(!J){p.current=it;return}(xt=S.current)==null||xt.cancel();const q=p.current;p.current=it,J.style.pointerEvents="none";const St=J.animate([{opacity:q},{opacity:it}],{duration:H,easing:"cubic-bezier(0.4, 0, 0.2, 1)",fill:"forwards"});S.current=St,St.onfinish=()=>{S.current===St&&(tt(it),S.current=null,St.cancel())}}}},[P,B,m]),Mt.useEffect(()=>()=>{var tt;return(tt=S.current)==null?void 0:tt.cancel()},[]),s?ce.jsx("main",{ref:x,inert:!u,"aria-hidden":!u,style:{position:"relative",zIndex:8,width:"100%",height:B.totalHeight,opacity:p.current,transition:"none",pointerEvents:p.current>.6?"auto":"none"},"aria-label":"2026 Photography Exhibition Wall",children:C.map(tt=>{const it=f===tt.photo.id;return ce.jsx("button",{type:"button","data-photo-id":tt.photo.id,className:"wall-photo-card","aria-label":`查看 ${tt.photo.month} 月照片`,onClick:H=>{const J=H.currentTarget.getBoundingClientRect();h({photo:tt.photo,sourceRect:{left:J.left,top:J.top,width:J.width,height:J.height}})},style:{left:tt.x,top:tt.y,width:tt.width,height:tt.height,opacity:it?0:1},children:ce.jsx("img",{src:tt.photo.urls.wall,alt:`${tt.photo.month} 月照片`,loading:tt.y<M.height+240?"eager":"lazy",decoding:"async",draggable:!1})},tt.photo.id)})}):null});function e2(){const[o,n]=Mt.useState(null),[a,s]=Mt.useState(null),[u,f]=Mt.useState("sphere"),[h,d]=Mt.useState(null),[m,g]=Mt.useState(null),[x,p]=Mt.useState(!1),S=Mt.useRef(null),M=Mt.useRef(null),T=Mt.useCallback(P=>{M.current=P},[]),b=Mt.useCallback(async()=>{const st=await fetch("./data/photos.json",{cache:"no-store"});if(!st.ok)throw new Error(`HTTP ${st.status}`);const nt=await st.json();n(nt),s(null)},[]);Mt.useEffect(()=>{b().catch(P=>{s(P instanceof Error?P.message:"无法加载作品列表")})},[b]),Mt.useEffect(()=>{},[b,o==null?void 0:o.mode]),Mt.useEffect(()=>{const P=document.documentElement,st=P.style.overflow;return u!=="wall"?P.style.overflow="hidden":P.style.overflow="",()=>{P.style.overflow=st}},[u]);const y=Mt.useCallback(()=>{var P;(P=M.current)==null||P.call(M),window.scrollTo({top:0,behavior:"instant"}),f("unfolding")},[]),v=Mt.useCallback((P,st)=>{var nt,tt;st!==void 0?(nt=S.current)==null||nt.animateOpacity(P,st):(tt=S.current)==null||tt.setOpacity(P)},[]),L=Mt.useCallback(()=>{var P;(P=S.current)==null||P.setOpacity(1),f("wall")},[]),U=Mt.useCallback(()=>{m||u==="wall"&&f("folding")},[u,m]),D=Mt.useCallback(()=>{var P;(P=S.current)==null||P.setOpacity(0),f("sphere"),window.scrollTo({top:0,behavior:"instant"})},[]),V=Mt.useCallback(()=>{var P;return((P=S.current)==null?void 0:P.getVisibleRects())??new Map},[]),B=Mt.useCallback(P=>{var st;(st=S.current)==null||st.scrollToMonth(P)},[]),z=Mt.useCallback(()=>{var P;return((P=S.current)==null?void 0:P.getMonthStops())??[]},[]),F=Mt.useCallback((P,st)=>{var nt;return((nt=S.current)==null?void 0:nt.getMonthAtScroll(P,st))??null},[]),N=Mt.useCallback(P=>{d(P)},[]),C=!1;return a?ce.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",color:"var(--muted)",fontSize:13,letterSpacing:"0.06em"},children:a}):ce.jsxs(ce.Fragment,{children:[o&&ce.jsx($R,{photos:o.photos,filteredPhotos:o.photos,mode:u,onUnfold:y,onUnfoldComplete:L,onFoldComplete:D,onWallFadeChange:v,getVisibleWallRects:V}),o&&ce.jsx(t2,{ref:S,photos:o.photos,months:o.months,visible:!0,interactive:u==="wall"&&!m,zoomedPhotoId:(m==null?void 0:m.photo.id)??null,onSelectPhoto:P=>g(P),onRequestFold:U,onActiveMonthChange:N}),o&&ce.jsx(EM,{mode:u,isLocal:C,months:o.months,activeMonth:h,onSelectMonth:B,getMonthStops:z,getMonthAtScroll:F,onFold:U,onOpenUpload:()=>p(!0),hasZoomedPhoto:!!m,registerMusicAutoPlay:T}),m&&ce.jsx(mM,{selection:m,onCloseComplete:()=>g(null)}),C]})}pM.createRoot(document.getElementById("root")).render(ce.jsx(Mt.StrictMode,{children:ce.jsx(e2,{})}));
