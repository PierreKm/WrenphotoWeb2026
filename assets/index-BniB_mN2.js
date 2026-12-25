(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var jd={exports:{}},rl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L_;function iM(){if(L_)return rl;L_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return rl.Fragment=n,rl.jsx=a,rl.jsxs=a,rl}var O_;function aM(){return O_||(O_=1,jd.exports=iM()),jd.exports}var ue=aM(),Qd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function rM(){if(z_)return le;z_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,_={};function L(w,W,pt){this.props=w,this.context=W,this.refs=_,this.updater=pt||T}L.prototype.isReactComponent={},L.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},L.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function N(){}N.prototype=L.prototype;function D(w,W,pt){this.props=w,this.context=W,this.refs=_,this.updater=pt||T}var V=D.prototype=new N;V.constructor=D,y(V,L.prototype),V.isPureReactComponent=!0;var H=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(w,W,pt){var ft=pt.ref;return{$$typeof:o,type:w,key:W,ref:ft!==void 0?ft:null,props:pt}}function z(w,W){return C(w.type,W,w.props)}function rt(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function it(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(pt){return W[pt]})}var tt=/\/+/g;function et(w,W){return typeof w=="object"&&w!==null&&w.key!=null?it(""+w.key):W.toString(36)}function G(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(P,P):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function J(w,W,pt,ft,Ct){var Pt=typeof w;(Pt==="undefined"||Pt==="boolean")&&(w=null);var kt=!1;if(w===null)kt=!0;else switch(Pt){case"bigint":case"string":case"number":kt=!0;break;case"object":switch(w.$$typeof){case o:case n:kt=!0;break;case S:return kt=w._init,J(kt(w._payload),W,pt,ft,Ct)}}if(kt)return Ct=Ct(w),kt=ft===""?"."+et(w,0):ft,H(Ct)?(pt="",kt!=null&&(pt=kt.replace(tt,"$&/")+"/"),J(Ct,W,pt,"",function(Ae){return Ae})):Ct!=null&&(rt(Ct)&&(Ct=z(Ct,pt+(Ct.key==null||w&&w.key===Ct.key?"":(""+Ct.key).replace(tt,"$&/")+"/")+kt)),W.push(Ct)),1;kt=0;var wt=ft===""?".":ft+":";if(H(w))for(var Ut=0;Ut<w.length;Ut++)ft=w[Ut],Pt=wt+et(ft,Ut),kt+=J(ft,W,pt,Pt,Ct);else if(Ut=b(w),typeof Ut=="function")for(w=Ut.call(w),Ut=0;!(ft=w.next()).done;)ft=ft.value,Pt=wt+et(ft,Ut++),kt+=J(ft,W,pt,Pt,Ct);else if(Pt==="object"){if(typeof w.then=="function")return J(G(w),W,pt,ft,Ct);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return kt}function q(w,W,pt){if(w==null)return w;var ft=[],Ct=0;return J(w,ft,"","",function(Pt){return W.call(pt,Pt,Ct++)}),ft}function St(w){if(w._status===-1){var W=w._result,pt=W();pt.then(function(ft){(w._status===0||w._status===-1)&&(w._status=1,w._result=ft,pt.status===void 0&&(pt.status="fulfilled",pt.value=ft))},function(ft){(w._status===0||w._status===-1)&&(w._status=2,w._result=ft,pt.status===void 0&&(pt.status="rejected",pt.reason=ft))}),w._status===-1&&(w._status=0,w._result=pt)}if(w._status===1)return w._result.default;throw w._result}var xt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Wt(w){var W=B.T,pt={};pt.types=W!==null?W.types:null,B.T=pt;try{var ft=w(),Ct=B.S;Ct!==null&&Ct(pt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(P,xt)}catch(Pt){xt(Pt)}finally{W!==null&&pt.types!==null&&(W.types=pt.types),B.T=W}}function $t(w){var W=B.T;if(W!==null){var pt=W.types;pt===null?W.types=[w]:pt.indexOf(w)===-1&&pt.push(w)}else Wt($t.bind(null,w))}var de={map:q,forEach:function(w,W,pt){q(w,function(){W.apply(this,arguments)},pt)},count:function(w){var W=0;return q(w,function(){W++}),W},toArray:function(w){return q(w,function(W){return W})||[]},only:function(w){if(!rt(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return le.Activity=p,le.Children=de,le.Component=L,le.Fragment=a,le.Profiler=u,le.PureComponent=D,le.StrictMode=s,le.Suspense=m,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,le.__COMPILER_RUNTIME={__proto__:null,c:function(w){return B.H.useMemoCache(w)}},le.addTransitionType=$t,le.cache=function(w){return function(){return w.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(w,W,pt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ft=y({},w.props),Ct=w.key;if(W!=null)for(Pt in W.key!==void 0&&(Ct=""+W.key),W)!U.call(W,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&W.ref===void 0||(ft[Pt]=W[Pt]);var Pt=arguments.length-2;if(Pt===1)ft.children=pt;else if(1<Pt){for(var kt=Array(Pt),wt=0;wt<Pt;wt++)kt[wt]=arguments[wt+2];ft.children=kt}return C(w.type,Ct,ft)},le.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},le.createElement=function(w,W,pt){var ft,Ct={},Pt=null;if(W!=null)for(ft in W.key!==void 0&&(Pt=""+W.key),W)U.call(W,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Ct[ft]=W[ft]);var kt=arguments.length-2;if(kt===1)Ct.children=pt;else if(1<kt){for(var wt=Array(kt),Ut=0;Ut<kt;Ut++)wt[Ut]=arguments[Ut+2];Ct.children=wt}if(w&&w.defaultProps)for(ft in kt=w.defaultProps,kt)Ct[ft]===void 0&&(Ct[ft]=kt[ft]);return C(w,Pt,Ct)},le.createRef=function(){return{current:null}},le.forwardRef=function(w){return{$$typeof:d,render:w}},le.isValidElement=rt,le.lazy=function(w){return{$$typeof:S,_payload:{_status:-1,_result:w},_init:St}},le.memo=function(w,W){return{$$typeof:v,type:w,compare:W===void 0?null:W}},le.startTransition=Wt,le.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},le.use=function(w){return B.H.use(w)},le.useActionState=function(w,W,pt){return B.H.useActionState(w,W,pt)},le.useCallback=function(w,W){return B.H.useCallback(w,W)},le.useContext=function(w){return B.H.useContext(w)},le.useDebugValue=function(){},le.useDeferredValue=function(w,W){return B.H.useDeferredValue(w,W)},le.useEffect=function(w,W){return B.H.useEffect(w,W)},le.useEffectEvent=function(w){return B.H.useEffectEvent(w)},le.useId=function(){return B.H.useId()},le.useImperativeHandle=function(w,W,pt){return B.H.useImperativeHandle(w,W,pt)},le.useInsertionEffect=function(w,W){return B.H.useInsertionEffect(w,W)},le.useLayoutEffect=function(w,W){return B.H.useLayoutEffect(w,W)},le.useMemo=function(w,W){return B.H.useMemo(w,W)},le.useOptimistic=function(w,W){return B.H.useOptimistic(w,W)},le.useReducer=function(w,W,pt){return B.H.useReducer(w,W,pt)},le.useRef=function(w){return B.H.useRef(w)},le.useState=function(w){return B.H.useState(w)},le.useSyncExternalStore=function(w,W,pt){return B.H.useSyncExternalStore(w,W,pt)},le.useTransition=function(){return B.H.useTransition()},le.version="19.3.1",le}var P_;function _p(){return P_||(P_=1,Qd.exports=rM()),Qd.exports}var Mt=_p(),Kd={exports:{}},sl={},Jd={exports:{}},$d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function sM(){return I_||(I_=1,(function(o){function n(G,J){var q=G.length;G.push(J);t:for(;0<q;){var St=q-1>>>1,xt=G[St];if(0<u(xt,J))G[St]=J,G[q]=xt,q=St;else break t}}function a(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var J=G[0],q=G.pop();if(q!==J){G[0]=q;t:for(var St=0,xt=G.length,Wt=xt>>>1;St<Wt;){var $t=2*(St+1)-1,de=G[$t],w=$t+1,W=G[w];if(0>u(de,q))w<xt&&0>u(W,de)?(G[St]=W,G[w]=q,St=w):(G[St]=de,G[$t]=q,St=$t);else if(w<xt&&0>u(W,q))G[St]=W,G[w]=q,St=w;else break t}}return J}function u(G,J){var q=G.sortIndex-J.sortIndex;return q!==0?q:G.id-J.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],v=[],S=1,p=null,x=3,M=!1,b=!1,T=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(G){for(var J=a(v);J!==null;){if(J.callback===null)s(v);else if(J.startTime<=G)s(v),J.sortIndex=J.expirationTime,n(m,J);else break;J=a(v)}}function V(G){if(T=!1,D(G),!b)if(a(m)!==null)b=!0,H||(H=!0,rt());else{var J=a(v);J!==null&&et(V,J.startTime-G)}}var H=!1,P=-1,B=5,U=-1;function C(){return y?!0:!(o.unstable_now()-U<B)}function z(){if(y=!1,H){var G=o.unstable_now();U=G;var J=!0;try{t:{b=!1,T&&(T=!1,L(P),P=-1),M=!0;var q=x;try{e:{for(D(G),p=a(m);p!==null&&!(p.expirationTime>G&&C());){var St=p.callback;if(typeof St=="function"){p.callback=null,x=p.priorityLevel;var xt=St(p.expirationTime<=G);if(G=o.unstable_now(),typeof xt=="function"){p.callback=xt,D(G),J=!0;break e}p===a(m)&&s(m),D(G)}else s(m);p=a(m)}if(p!==null)J=!0;else{var Wt=a(v);Wt!==null&&et(V,Wt.startTime-G),J=!1}}break t}finally{p=null,x=q,M=!1}J=void 0}}finally{J?rt():H=!1}}}var rt;if(typeof N=="function")rt=function(){N(z)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,tt=it.port2;it.port1.onmessage=z,rt=function(){tt.postMessage(null)}}else rt=function(){_(z,0)};function et(G,J){P=_(function(){G(o.unstable_now())},J)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(G){switch(x){case 1:case 2:case 3:var J=3;break;default:J=x}var q=x;x=J;try{return G()}finally{x=q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(G,J){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var q=x;x=G;try{return J()}finally{x=q}},o.unstable_scheduleCallback=function(G,J,q){var St=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?St+q:St):q=St,G){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=q+xt,G={id:S++,callback:J,priorityLevel:G,startTime:q,expirationTime:xt,sortIndex:-1},q>St?(G.sortIndex=q,n(v,G),a(m)===null&&G===a(v)&&(T?(L(P),P=-1):T=!0,et(V,q-St))):(G.sortIndex=xt,n(m,G),b||M||(b=!0,H||(H=!0,rt()))),G},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(G){var J=x;return function(){var q=x;x=J;try{return G.apply(this,arguments)}finally{x=q}}}})($d)),$d}var B_;function oM(){return B_||(B_=1,Jd.exports=sM()),Jd.exports}var th={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function lM(){if(F_)return On;F_=1;var o=_p();function n(S){var p="https://react.dev/errors/"+S;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+S+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:S,containerInfo:p,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(S,p){if(S==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(S){return{$$typeof:f,_reason:S}},On.createPortal=function(S,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return d(S,p,null,x)},On.flushSync=function(S){var p=m.T,x=s.p;try{if(m.T=null,s.p=2,S)return S()}finally{m.T=p,s.p=x,s.d.f()}},On.preconnect=function(S,p){typeof S=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(S,p))},On.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},On.preinit=function(S,p){if(typeof S=="string"&&p&&typeof p.as=="string"){var x=p.as,M=v(x,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,T=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(S,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:T}):x==="script"&&s.d.X(S,{crossOrigin:M,integrity:b,fetchPriority:T,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(S,p){if(typeof S=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=v(p.as,p.crossOrigin);s.d.M(S,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(S)},On.preload=function(S,p){if(typeof S=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=v(x,p.crossOrigin);s.d.L(S,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(S,p){if(typeof S=="string")if(p){var x=v(p.as,p.crossOrigin);s.d.m(S,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(S)},On.requestFormReset=function(S){s.d.r(S)},On.unstable_batchedUpdates=function(S,p){return S(p)},On.useFormState=function(S,p,x){return m.H.useFormState(S,p,x)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var H_;function uM(){if(H_)return th.exports;H_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),th.exports=lM(),th.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function cM(){if(G_)return sl;G_=1;var o=oM(),n=_p(),a=uM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function v(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return m(l),t;if(c===r)return m(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function S(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=S(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||T(e,t,i.child,{foundSelf:!1}),e}function T(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&T(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var _=null,L=null;function N(t,e,i){return t===i?!0:t===e?(_=t,!0):!1}function D(t,e,i){return t===i?(L=t,!1):t===e?(L!==null&&(_=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var P=Object.assign,B=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),tt=Symbol.for("react.consumer"),et=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Wt=Symbol.for("react.activity"),$t=Symbol.for("react.legacy_hidden"),de=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),pt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case it:return"Profiler";case rt:return"StrictMode";case J:return"Suspense";case q:return"SuspenseList";case Wt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case et:return t.displayName||"Context";case tt:return(t._context.displayName||"Context")+".Consumer";case G:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:Pt(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return Pt(t(e))}catch{}}return null}var kt=Array.isArray,wt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ut=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae={pending:!1,data:null,method:null,action:null},k=[],en=-1;function re(t){return{current:t}}function ee(t){0>en||(t.current=k[en],k[en]=null,en--)}function Nt(t,e){en++,k[en]=t.current,t.current=e}var he=re(null),Ft=re(null),O=re(null),A=re(null);function at(t,e){switch(Nt(O,e),Nt(Ft,t),Nt(he,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?V0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=V0(e),t=X0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ee(he),Nt(he,t)}function vt(){ee(he),ee(Ft),ee(O)}function yt(t){var e=t.memoizedState;e!==null&&(Ps._currentValue=e.memoizedState,Nt(A,t)),e=he.current;var i=X0(e,t.type);e!==i&&(Nt(Ft,t),Nt(he,i))}function mt(t){Ft.current===t&&(ee(he),ee(Ft)),A.current===t&&(ee(A),Ps._currentValue=Ae)}var jt,Ht;function Gt(t){if(jt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);jt=e&&e[1]||"",Ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Ht}var me=!1;function At(t,e){if(!t||me)return"";me=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(It){var Y=It}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(It){Y=It}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(It){Y=It}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(It){if(It&&Y&&typeof It.stack=="string")return[It.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var I=g.split(`
`),j=E.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===j.length)for(r=I.length-1,l=j.length-1;1<=r&&0<=l&&I[r]!==j[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==j[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==j[l]){var st=`
`+I[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{me=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Gt(i):""}function _t(t,e){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==e&&e!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return At(t.type,!1);case 11:return At(t.type.render,!1);case 1:return At(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function Tt(t){try{var e="",i=null;do e+=_t(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Xt=Object.prototype.hasOwnProperty,Ot=o.unstable_scheduleCallback,te=o.unstable_cancelCallback,Yt=o.unstable_shouldYield,ie=o.unstable_requestPaint,F=o.unstable_now,Et=o.unstable_getCurrentPriorityLevel,lt=o.unstable_ImmediatePriority,dt=o.unstable_UserBlockingPriority,Dt=o.unstable_NormalPriority,Rt=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,Ce=o.log,sn=o.unstable_setDisableYieldValue,ve=null,Fe=null;function on(t){if(typeof Ce=="function"&&sn(t),Fe&&typeof Fe.setStrictMode=="function")try{Fe.setStrictMode(ve,t)}catch{}}var _n=Math.clz32?Math.clz32:gr,Kr=Math.log,Ai=Math.LN2;function gr(t){return t>>>=0,t===0?32:31-(Kr(t)/Ai|0)|0}var Gi=256,na=262144,hi=4194304;function ei(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ni(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=ei(r):(g&=E,g!==0?l=ei(g):i||(i=E&~t,i!==0&&(l=ei(i))))):(E=r&~c,E!==0?l=ei(E):g!==0?l=ei(g):i||(i=r&~t,i!==0&&(l=ei(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function nn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function je(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-_n(i),l=1<<r;e|=t[r],i&=~l}return e}function Qe(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zn(){var t=hi;return hi<<=1,(hi&62914560)===0&&(hi=4194304),t}function pi(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function ia(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function go(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(i=g&~i;0<i;){var st=31-_n(i),gt=1<<st;E[st]=0,I[st]=-1;var Y=j[st];if(Y!==null)for(j[st]=null,st=0;st<Y.length;st++){var nt=Y[st];nt!==null&&(nt.lane&=-536870913)}i&=~gt}r!==0&&Jr(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function Jr(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-_n(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function R(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-_n(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:ot(i),(i&(t.suspendedLanes|e))!==0?0:i}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Ut.p;return t!==0?t:(t=window.event,t===void 0?32:A_(t.type))}function bt(t,e){var i=Ut.p;try{return Ut.p=t,e()}finally{Ut.p=i}}var zt=Math.random().toString(36).slice(2),Lt="__reactFiber$"+zt,Bt="__reactProps$"+zt,ae="__reactContainer$"+zt,oe="__reactEvents$"+zt,ne="__reactListeners$"+zt,Re="__reactHandles$"+zt,De="__reactResources$"+zt,qe="__reactMarker$"+zt,Ve="__reactLoad$"+zt;function Se(t){delete t[Lt],delete t[Bt],delete t[ne],delete t[Re]}function Kt(t){var e;if(e=t[Lt])return e;for(var i=t.parentNode;i;){if(e=i[ae]||i[Lt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=s_(t);t!==null;){if(i=t[Lt])return i;t=s_(t)}return e}t=i,i=t.parentNode}return null}function Je(t){if(t=t[Lt]||t[ae]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Me(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Mn(t){var e=t[De];return e||(e=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ke(t){t[qe]=!0}function Pn(t){t[Ve]=void 0}var Ua=new Set,Xe={};function cn(t,e){vn(t,e),vn(t+"Capture",e)}function vn(t,e){for(Xe[t]=e,t=0;t<e.length;t++)Ua.add(e[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},$r={};function aa(t){return Xt.call($r,t)?!0:Xt.call(Cn,t)?!1:Rn.test(t)?$r[t]=!0:(Cn[t]=!0,!1)}var Ue=!1;function Cp(){var t=Ue;return Ue=!1,t}function El(t,e,i){if(aa(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Tl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function ra(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ES(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Tc(t){if(!t._valueTracker){var e=wp(t)?"checked":"value";t._valueTracker=ES(t,e,""+t[e])}}function Dp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=wp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var TS=/[\n"\\]/g;function mi(t){return t.replace(TS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function bc(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ii(e)):t.value!==""+ii(e)&&(t.value=""+ii(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?Ac(t,ii(t.value)):Ac(t,ii(e)):i!=null?Ac(t,ii(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ii(E):t.removeAttribute("name")}function Up(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Tc(t);return}i=i!=null?""+ii(i):"",e=e!=null?""+ii(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Tc(t)}function Ac(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ts(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ii(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Np(t,e,i){if(e!=null&&(e=""+ii(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+ii(i):""}function Lp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(kt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=ii(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Tc(t)}function es(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var bS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Op(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||bS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function zp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Op(t,l,r),Ue=!0)}else for(var c in e)e.hasOwnProperty(c)&&Op(t,c,e[c])}function Rc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var AS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),RS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return RS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Cc=null;function wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ns=null,is=null;function Pp(t){var e=Je(t);if(e&&(t=e.stateNode)){var i=t[Bt]||null;t:switch(t=e.stateNode,e.type){case"input":if(bc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+mi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Bt]||null;if(!l)throw Error(s(90));bc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Dp(r)}break t;case"textarea":Np(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&ts(t,!!i.multiple,e,!1)}}}var Dc=!1;function Ip(t,e,i){if(Dc)return t(e,i);Dc=!0;try{var r=t(e);return r}finally{if(Dc=!1,(ns!==null||is!==null)&&(bu(),ns&&(e=ns,t=is,is=ns=null,Pp(e),t)))for(e=0;e<t.length;e++)Pp(t[e])}}function _o(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Bt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uc=!1;if(sa)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Uc=!1}var Na=null,Nc=null,Al=null;function Bp(){if(Al)return Al;var t,e=Nc,i=e.length,r,l="value"in Na?Na.value:Na.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return Al=l.slice(t,1<r?1-r:void 0)}function Rl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cl(){return!0}function Fp(){return!1}function Hn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Cl:Fp,this.isPropagationStopped=Fp,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),e}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wl=Hn(La),So=P({},La,{view:0,detail:0}),CS=Hn(So),Lc,Oc,xo,Dl=P({},So,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xo&&(xo&&t.type==="mousemove"?(Lc=t.screenX-xo.screenX,Oc=t.screenY-xo.screenY):Oc=Lc=0,xo=t),Lc)},movementY:function(t){return"movementY"in t?t.movementY:Oc}}),Hp=Hn(Dl),wS=P({},Dl,{dataTransfer:0}),DS=Hn(wS),US=P({},So,{relatedTarget:0}),zc=Hn(US),NS=P({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=Hn(NS),OS=P({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zS=Hn(OS),PS=P({},La,{data:0}),Gp=Hn(PS),IS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},BS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},FS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function HS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=FS[t])?!!e[t]:!1}function Pc(){return HS}var GS=P({},So,{key:function(t){if(t.key){var e=IS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Rl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?BS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pc,charCode:function(t){return t.type==="keypress"?Rl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),VS=Hn(GS),XS=P({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vp=Hn(XS),kS=P({},La,{submitter:0}),YS=Hn(kS),qS=P({},So,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pc}),WS=Hn(qS),ZS=P({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),jS=Hn(ZS),QS=P({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),KS=Hn(QS),JS=P({},La,{newState:0,oldState:0,source:0}),$S=Hn(JS),tx=[9,13,27,32],Ic=sa&&"CompositionEvent"in window,yo=null;sa&&"documentMode"in document&&(yo=document.documentMode);var ex=sa&&"TextEvent"in window&&!yo,Xp=sa&&(!Ic||yo&&8<yo&&11>=yo),kp=" ",Yp=!1;function qp(t,e){switch(t){case"keyup":return tx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function nx(t,e){switch(t){case"compositionend":return Wp(e);case"keypress":return e.which!==32?null:(Yp=!0,kp);case"textInput":return t=e.data,t===kp&&Yp?null:t;default:return null}}function ix(t,e){if(as)return t==="compositionend"||!Ic&&qp(t,e)?(t=Bp(),Al=Nc=Na=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xp&&e.locale!=="ko"?null:e.data;default:return null}}var ax={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ax[t.type]:e==="textarea"}function jp(t,e,i,r){ns?is?is.push(r):is=[r]:ns=r,e=Uu(e,"onChange"),0<e.length&&(i=new wl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var Mo=null,Eo=null;function rx(t){P0(t,0)}function Ul(t){var e=Me(t);if(Dp(e))return t}function Qp(t,e){if(t==="change")return e}var Kp=!1;if(sa){var Bc;if(sa){var Fc="oninput"in document;if(!Fc){var Jp=document.createElement("div");Jp.setAttribute("oninput","return;"),Fc=typeof Jp.oninput=="function"}Bc=Fc}else Bc=!1;Kp=Bc&&(!document.documentMode||9<document.documentMode)}function $p(){Mo&&(Mo.detachEvent("onpropertychange",tm),Eo=Mo=null)}function tm(t){if(t.propertyName==="value"&&Ul(Eo)){var e=[];jp(e,Eo,t,wc(t)),Ip(rx,e)}}function sx(t,e,i){t==="focusin"?($p(),Mo=e,Eo=i,Mo.attachEvent("onpropertychange",tm)):t==="focusout"&&$p()}function ox(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ul(Eo)}function lx(t,e){if(t==="click")return Ul(e)}function ux(t,e){if(t==="input"||t==="change")return Ul(e)}function cx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ai=typeof Object.is=="function"?Object.is:cx;function To(t,e){if(ai(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Xt.call(e,l)||!ai(t[l],e[l]))return!1}return!0}function Hc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function nm(t,e){var i=em(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=em(i)}}function im(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?im(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function am(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Hc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Hc(t.document)}return e}function Gc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var fx=sa&&"documentMode"in document&&11>=document.documentMode,rs=null,Vc=null,bo=null,Xc=!1;function rm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Xc||rs==null||rs!==Hc(r)||(r=rs,"selectionStart"in r&&Gc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),bo&&To(bo,r)||(bo=r,r=Uu(Vc,"onSelect"),0<r.length&&(e=new wl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=rs)))}function _r(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ss={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},kc={},sm={};sa&&(sm=document.createElement("div").style,"AnimationEvent"in window||(delete ss.animationend.animation,delete ss.animationiteration.animation,delete ss.animationstart.animation),"TransitionEvent"in window||delete ss.transitionend.transition);function vr(t){if(kc[t])return kc[t];if(!ss[t])return t;var e=ss[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in sm)return kc[t]=e[i];return t}var om=vr("animationend"),lm=vr("animationiteration"),um=vr("animationstart"),dx=vr("transitionrun"),hx=vr("transitionstart"),px=vr("transitioncancel"),cm=vr("transitionend"),fm=new Map,Yc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yc.push("scrollEnd");function Ri(t,e){fm.set(t,e),cn(e,[t])}var mx=0;function oa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ui.identifierPrefix;var i=mx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function dm(t){if(t==null||typeof t=="string")return t;var e=null,i=As;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function la(t,e){return t=dm(t),e=dm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Nl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},gi=[],os=0,qc=0;function Ll(){for(var t=os,e=qc=os=0;e<t;){var i=gi[e];gi[e++]=null;var r=gi[e];gi[e++]=null;var l=gi[e];gi[e++]=null;var c=gi[e];if(gi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&hm(i,l,c)}}function Ol(t,e,i,r){gi[os++]=t,gi[os++]=e,gi[os++]=i,gi[os++]=r,qc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Wc(t,e,i,r){return Ol(t,e,i,r),zl(t)}function Sr(t,e){return Ol(t,null,null,e),zl(t)}function hm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-_n(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function zl(t){if(50<Wo)throw Wo=0,Tu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ls={};function gx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,e,i,r){return new gx(t,e,i,r)}function Zc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,e){var i=t.alternate;return i===null?(i=Wn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function pm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Pl(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")Zc(r)&&(g=1);else if(typeof r=="string")g=ky(t,i,he.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Wt:return t=Wn(31,i,e,l),t.elementType=Wt,t.lanes=c,t;case z:return xr(i.children,l,c,e);case rt:g=8,l|=24;break;case it:return t=Wn(12,i,e,l|2),t.elementType=it,t.lanes=c,t;case J:return t=Wn(13,i,e,l),t.elementType=J,t.lanes=c,t;case q:return t=Wn(19,i,e,l),t.elementType=q,t.lanes=c,t;case $t:case w:return t=l|32,t=Wn(30,i,e,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case et:g=10;break t;case tt:g=9;break t;case G:g=11;break t;case St:g=14;break t;case xt:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Wn(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function xr(t,e,i,r){return t=Wn(7,t,r,e),t.lanes=i,t}function jc(t,e,i){return t=Wn(6,t,null,e),t.lanes=i,t}function mm(t){var e=Wn(18,null,null,0);return e.stateNode=t,e}function Qc(t,e,i){return e=Wn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var gm=new WeakMap;function _i(t,e){if(typeof t=="object"&&t!==null){var i=gm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Tt(e)},gm.set(t,e),e)}return{value:t,source:e,stack:Tt(e)}}var us=[],cs=0,Il=null,Ao=0,vi=[],Si=0,Oa=null,Xi=1,ki="";function ca(t,e){us[cs++]=Ao,us[cs++]=Il,Il=t,Ao=e}function _m(t,e,i){vi[Si++]=Xi,vi[Si++]=ki,vi[Si++]=Oa,Oa=t;var r=Xi;t=ki;var l=32-_n(r)-1;r&=~(1<<l),i+=1;var c=32-_n(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Xi=1<<32-_n(e)+l|i<<l|r,ki=c+t}else Xi=1<<c|i<<l|r,ki=t}function Bl(t){t.return!==null&&(ca(t,1),_m(t,1,0))}function Kc(t){for(;t===Il;)Il=us[--cs],us[cs]=null,Ao=us[--cs],us[cs]=null;for(;t===Oa;)Oa=vi[--Si],vi[Si]=null,ki=vi[--Si],vi[Si]=null,Xi=vi[--Si],vi[Si]=null}function vm(t,e){vi[Si++]=Xi,vi[Si++]=ki,vi[Si++]=Oa,Xi=e.id,ki=e.overflow,Oa=t}var En=null,We=null,_e=!1,za=null,xi=!1,Jc=Error(s(519));function Pa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(_i(e,t)),Jc}function Sm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Lt]=t,e[Bt]=r,i){case"dialog":ye("cancel",e),ye("close",e);break;case"iframe":case"object":case"embed":ye("load",e);break;case"video":case"audio":for(i=0;i<jo.length;i++)ye(jo[i],e);break;case"source":ye("error",e);break;case"img":case"image":case"link":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"input":ye("invalid",e),Up(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",e);break;case"textarea":ye("invalid",e),Lp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||H0(e.textContent,i)?(r.popover!=null&&(ye("beforetoggle",e),ye("toggle",e)),r.onScroll!=null&&ye("scroll",e),r.onScrollEnd!=null&&ye("scrollend",e),r.onClick!=null&&(e.onclick=Vi),e=!0):e=!1,e||Pa(t,!0)}function Fl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:En=En.return}}function fs(t){if(t!==En)return!1;if(!_e)return Fl(t),_e=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||wd(t.type,t.memoizedProps)),i=!i),i&&We&&Pa(t),Fl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=r_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=r_(t)}else e===27?(e=We,Ja(t.type)?(t=Bd,Bd=null,We=t):We=e):We=En?Mi(t.stateNode.nextSibling):null;return!0}function yr(){We=En=null,_e=!1}function $c(){var t=za;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),za=null),t}function Ro(t){za===null?za=[t]:za.push(t)}var tf=re(null),Mr=null,fa=null;function Ia(t,e,i){Nt(tf,e._currentValue),e._currentValue=i}function da(t){t._currentValue=tf.current,ee(tf)}function Hl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function ef(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var I=0;I<e.length;I++)if(E.context===e[I]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Hl(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Hl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Hl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Er(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;ai(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===A.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ps):t=[Ps])}l=l.return}return t!==null&&ef(e,t,i,r),e.flags|=262144,t!==null}function Gl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return xm(Mr,t)}function Vl(t,e){return Mr===null&&Tr(t),xm(t,e)}function xm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},fa===null){if(t===null)throw Error(s(308));fa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else fa=fa.next=e;return i}var _x=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},vx=o.unstable_scheduleCallback,Sx=o.unstable_NormalPriority,fn={$$typeof:et,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nf(){return{controller:new _x,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&vx(Sx,function(){t.controller.abort()})}function ym(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var wo=null;function xx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Do=null,af=0,br=0,ds=null;function yx(t,e){if(Do===null){var i=Do=[];af=0,br=xd(),ds={status:"pending",value:void 0,then:function(r){i.push(r)}}}return af++,e.then(Mm,Mm),e}function Mm(){if(--af===0&&(wo=null,Do!==null)){ds!==null&&(ds.status="fulfilled");var t=Do;Do=null,br=0,ds=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Mx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Em=wt.S;wt.S=function(t,e){if(m0=F(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&yx(t,e),wo!==null)for(var i=Ds;i!==null;)ym(i,wo),i=i.next;if(i=t.types,i!==null){for(var r=Ds;r!==null;)ym(r,i),r=r.next;if(br!==0){r=wo,r===null&&(r=wo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Em!==null&&Em(t,e)};var Ar=re(null);function rf(){var t=Ar.current;return t!==null?t:ke.pooledCache}function Xl(t,e){e===null?Nt(Ar,Ar.current):Nt(Ar,e.pool)}function Tm(){var t=rf();return t===null?null:{parent:fn._currentValue,pool:t}}var hs=Error(s(460)),sf=Error(s(474)),kl=Error(s(542)),Yl={then:function(){}};function bm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Am(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Vi,Vi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Cm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Vi,Vi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Cm(t),t}throw Cr=e,hs}}function Rr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cr=i,hs):i}}var Cr=null;function Rm(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function Cm(t){if(t===hs||t===kl)throw Error(s(483))}var ps=null,Uo=0;function ql(t){var e=Uo;return Uo+=1,ps===null&&(ps=[]),Am(ps,t,e)}function Ba(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Wl(t,e){throw e.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function wm(t){function e(Z,X){if(t){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function i(Z,X){if(!t)return null;for(;X!==null;)e(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key===null?X.set(Z.index,Z):X.set(Z.key,Z),Z=Z.sibling;return X}function l(Z,X){return Z=ua(Z,X),Z.index=0,Z.sibling=null,Z}function c(Z,X,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=2,X):$):(Z.flags|=134217730,X)):(Z.flags|=1048576,X)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,X,$,ht){return X===null||X.tag!==6?(X=jc($,Z.mode,ht),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function I(Z,X,$,ht){var qt=$.type;return qt===z?(Z=st(Z,X,$.props.children,ht,$.key),Ba(Z,$),Z):X!==null&&(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type)?(X=l(X,$.props),Ba(X,$),X.return=Z,X):(X=Pl($.type,$.key,$.props,null,Z.mode,ht),Ba(X,$),X.return=Z,X)}function j(Z,X,$,ht){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=Qc($,Z.mode,ht),X.return=Z,X):(X=l(X,$.children||[]),X.return=Z,X)}function st(Z,X,$,ht,qt){return X===null||X.tag!==7?(X=xr($,Z.mode,ht,qt),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function gt(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=jc(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return $=Pl(X.type,X.key,X.props,null,Z.mode,$),Ba($,X),$.return=Z,$;case C:return X=Qc(X,Z.mode,$),X.return=Z,X;case xt:return X=Rr(X),gt(Z,X,$)}if(kt(X)||ft(X))return X=xr(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return gt(Z,ql(X),$);if(X.$$typeof===et)return gt(Z,Vl(Z,X),$);Wl(Z,X)}return null}function Y(Z,X,$,ht){var qt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:E(Z,X,""+$,ht);if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return $.key===qt?I(Z,X,$,ht):null;case C:return $.key===qt?j(Z,X,$,ht):null;case xt:return $=Rr($),Y(Z,X,$,ht)}if(kt($)||ft($))return qt!==null?null:st(Z,X,$,ht,null);if(typeof $.then=="function")return Y(Z,X,ql($),ht);if($.$$typeof===et)return Y(Z,X,Vl(Z,$),ht);Wl(Z,$)}return null}function nt(Z,X,$,ht,qt){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return Z=Z.get($)||null,E(X,Z,""+ht,qt);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case U:return Z=Z.get(ht.key===null?$:ht.key)||null,I(X,Z,ht,qt);case C:return Z=Z.get(ht.key===null?$:ht.key)||null,j(X,Z,ht,qt);case xt:return ht=Rr(ht),nt(Z,X,$,ht,qt)}if(kt(ht)||ft(ht))return Z=Z.get($)||null,st(X,Z,ht,qt,null);if(typeof ht.then=="function")return nt(Z,X,$,ql(ht),qt);if(ht.$$typeof===et)return nt(Z,X,$,Vl(X,ht),qt);Wl(X,ht)}return null}function It(Z,X,$,ht){for(var qt=null,Te=null,Jt=X,se=X=0,pn=null;Jt!==null&&se<$.length;se++){Jt.index>se?(pn=Jt,Jt=null):pn=Jt.sibling;var we=Y(Z,Jt,$[se],ht);if(we===null){Jt===null&&(Jt=pn);break}t&&Jt&&we.alternate===null&&e(Z,Jt),X=c(we,X,se),Te===null?qt=we:Te.sibling=we,Te=we,Jt=pn}if(se===$.length)return i(Z,Jt),_e&&ca(Z,se),qt;if(Jt===null){for(;se<$.length;se++)Jt=gt(Z,$[se],ht),Jt!==null&&(X=c(Jt,X,se),Te===null?qt=Jt:Te.sibling=Jt,Te=Jt);return _e&&ca(Z,se),qt}for(Jt=r(Jt);se<$.length;se++)pn=nt(Jt,Z,se,$[se],ht),pn!==null&&(t&&(we=pn.alternate,we!==null&&Jt.delete(we.key===null?se:we.key)),X=c(pn,X,se),Te===null?qt=pn:Te.sibling=pn,Te=pn);return t&&Jt.forEach(function(ir){return e(Z,ir)}),_e&&ca(Z,se),qt}function Zt(Z,X,$,ht){if($==null)throw Error(s(151));for(var qt=null,Te=null,Jt=X,se=X=0,pn=null,we=$.next();Jt!==null&&!we.done;se++,we=$.next()){Jt.index>se?(pn=Jt,Jt=null):pn=Jt.sibling;var ir=Y(Z,Jt,we.value,ht);if(ir===null){Jt===null&&(Jt=pn);break}t&&Jt&&ir.alternate===null&&e(Z,Jt),X=c(ir,X,se),Te===null?qt=ir:Te.sibling=ir,Te=ir,Jt=pn}if(we.done)return i(Z,Jt),_e&&ca(Z,se),qt;if(Jt===null){for(;!we.done;se++,we=$.next())we=gt(Z,we.value,ht),we!==null&&(X=c(we,X,se),Te===null?qt=we:Te.sibling=we,Te=we);return _e&&ca(Z,se),qt}for(Jt=r(Jt);!we.done;se++,we=$.next())we=nt(Jt,Z,se,we.value,ht),we!==null&&(t&&(pn=we.alternate,pn!==null&&Jt.delete(pn.key===null?se:pn.key)),X=c(we,X,se),Te===null?qt=we:Te.sibling=we,Te=we);return t&&Jt.forEach(function(nM){return e(Z,nM)}),_e&&ca(Z,se),qt}function fe(Z,X,$,ht){if(typeof $=="object"&&$!==null&&$.type===z&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case U:t:{for(var qt=$.key;X!==null;){if(X.key===qt){if(qt=$.type,qt===z){if(X.tag===7){i(Z,X.sibling),ht=l(X,$.props.children),Ba(ht,$),ht.return=Z,Z=ht;break t}}else if(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type){i(Z,X.sibling),ht=l(X,$.props),Ba(ht,$),ht.return=Z,Z=ht;break t}i(Z,X);break}else e(Z,X);X=X.sibling}$.type===z?(ht=xr($.props.children,Z.mode,ht,$.key),Ba(ht,$),ht.return=Z,Z=ht):(ht=Pl($.type,$.key,$.props,null,Z.mode,ht),Ba(ht,$),ht.return=Z,Z=ht)}return g(Z);case C:t:{for(qt=$.key;X!==null;){if(X.key===qt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){i(Z,X.sibling),ht=l(X,$.children||[]),ht.return=Z,Z=ht;break t}else{i(Z,X);break}else e(Z,X);X=X.sibling}ht=Qc($,Z.mode,ht),ht.return=Z,Z=ht}return g(Z);case xt:return $=Rr($),fe(Z,X,$,ht)}if(kt($))return It(Z,X,$,ht);if(ft($)){if(qt=ft($),typeof qt!="function")throw Error(s(150));return $=qt.call($),Zt(Z,X,$,ht)}if(typeof $.then=="function")return fe(Z,X,ql($),ht);if($.$$typeof===et)return fe(Z,X,Vl(Z,$),ht);Wl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(i(Z,X.sibling),ht=l(X,$),ht.return=Z,Z=ht):(i(Z,X),ht=jc($,Z.mode,ht),ht.return=Z,Z=ht),g(Z)):i(Z,X)}return function(Z,X,$,ht){try{Uo=0;var qt=fe(Z,X,$,ht);return ps=null,qt}catch(Jt){if(Jt===hs||Jt===kl)throw Jt;var Te=Wn(29,Jt,null,Z.mode);return Te.lanes=ht,Te.return=Z,Te}finally{}}}var wr=wm(!0),Dm=wm(!1),Fa=!1;function of(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=zl(t),hm(t,null,i),e}return Ol(t,r,e,i),zl(t)}function No(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}function uf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var cf=!1;function Lo(){if(cf){var t=ds;if(t!==null)throw t}}function Oo(t,e,i,r){cf=!1;var l=t.updateQueue;Fa=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,j=I.next;I.next=null,g===null?c=j:g.next=j,g=I;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==g&&(E===null?st.firstBaseUpdate=j:E.next=j,st.lastBaseUpdate=I))}if(c!==null){var gt=l.baseState;g=0,st=j=I=null,E=c;do{var Y=E.lane&-536870913,nt=Y!==E.lane;if(nt?(Ee&Y)===Y:(r&Y)===Y){Y!==0&&Y===br&&(cf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,Zt=E;Y=e;var fe=i;switch(Zt.tag){case 1:if(It=Zt.payload,typeof It=="function"){gt=It.call(fe,gt,Y);break t}gt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Zt.payload,Y=typeof It=="function"?It.call(fe,gt,Y):It,Y==null)break t;gt=P({},gt,Y);break t;case 2:Fa=!0}}Y=E.callback,Y!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=l.callbacks,nt===null?l.callbacks=[Y]:nt.push(Y))}else nt={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(j=st=nt,I=gt):st=st.next=nt,g|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,l.lastBaseUpdate=nt,l.shared.pending=null}}while(!0);st===null&&(I=gt),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),Za|=g,t.lanes=g,t.memoizedState=gt}}function Um(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Nm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Um(i[t],e)}var Va=re(null),Zl=re(0);function Lm(t,e){t=_a,Nt(Zl,t),Nt(Va,e),_a=t|e.baseLanes}function ff(){Nt(Zl,_a),Nt(Va,Va.current)}function df(){_a=Zl.current,ee(Va),ee(Zl)}var Dn=re(null),In=null;function Xa(t){var e=t.alternate;Nt(Un,Un.current&1),Nt(Dn,t),In===null&&(e===null||Va.current!==null||e.memoizedState!==null)&&(In=t)}function hf(t){Nt(Un,Un.current),Nt(Dn,t),In===null&&(In=t)}function Om(t){t.tag===22?(Nt(Un,Un.current),Nt(Dn,t),In===null&&(In=t)):ka()}function ka(){Nt(Un,Un.current),Nt(Dn,Dn.current)}function ri(t){ee(Dn),In===t&&(In=null),ee(Un)}var Un=re(0);function zo(t,e){Nt(Dn,Dn.current),Nt(Un,e)}function pf(t){ee(Un),ee(Dn),In===t&&(In=null)}function jl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Pd(i)||Id(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ha=0,ce=null,He=null,dn=null,Ql=!1,ms=!1,Dr=!1,Kl=0,Po=0,gs=null,Ex=0;function an(){throw Error(s(321))}function mf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ai(t[i],e[i]))return!1;return!0}function gf(t,e,i,r,l,c){return ha=c,ce=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,wt.H=t===null||t.memoizedState===null?_g:vg,Dr=!1,c=i(r,l),Dr=!1,ms&&(c=Pm(e,i,r,l)),zm(t),c}function zm(t){wt.H=au;var e=He!==null&&He.next!==null;if(ha=0,dn=He=ce=null,Ql=!1,Po=0,gs=null,e)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&Gl(t)&&(hn=!0))}function Pm(t,e,i,r){ce=t;var l=0;do{if(ms&&(gs=null),Po=0,ms=!1,25<=l)throw Error(s(301));if(l+=1,dn=He=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}wt.H=Ux,c=e(i,r)}while(ms);return c}function Tx(){var t=wt.H,e=t.useState()[0];return e=typeof e.then=="function"?Io(e):e,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(ce.flags|=1024),e}function _f(){var t=Kl!==0;return Kl=0,t}function vf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Sf(t){if(Ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ql=!1}ha=0,dn=He=ce=null,ms=!1,Po=Kl=0,gs=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?ce.memoizedState=dn=t:dn=dn.next=t,dn}function ln(){if(He===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var e=dn===null?ce.memoizedState:dn.next;if(e!==null)dn=e,He=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},dn===null?ce.memoizedState=dn=t:dn=dn.next=t}return dn}function Jl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Io(t){var e=Po;return Po+=1,gs===null&&(gs=[]),t=Am(gs,t,e),e=ce,(dn===null?e.memoizedState:dn.next)===null&&(e=e.alternate,wt.H=e===null||e.memoizedState===null?_g:vg),t}function $l(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Io(t);if(t.$$typeof===W)return;if(t.$$typeof===et)return wn(t)}throw Error(s(438,String(t)))}function xf(t){var e=null,i=ce.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Jl(),ce.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=de;return e.index++,i}function pa(t,e){return typeof e=="function"?e(t):e}function tu(t){var e=ln();return yf(e,He,t)}function yf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,I=null,j=e,st=!1;do{var gt=j.lane&-536870913;if(gt!==j.lane?(Ee&gt)===gt:(ha&gt)===gt){var Y=j.revertLane;if(Y===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),gt===br&&(st=!0);else if((ha&Y)===Y){j=j.next,Y===br&&(st=!0);continue}else gt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=gt,g=c):I=I.next=gt,ce.lanes|=Y,Za|=Y;gt=j.action,Dr&&i(c,gt),c=j.hasEagerState?j.eagerState:i(c,gt)}else Y={lane:gt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(E=I=Y,g=c):I=I.next=Y,ce.lanes|=gt,Za|=gt;j=j.next}while(j!==null&&j!==e);if(I===null?g=c:I.next=E,!ai(c,t.memoizedState)&&(hn=!0,st&&(i=ds,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=I,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Mf(t){var e=ln(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ai(c,e.memoizedState)||(hn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Im(t,e,i){var r=ce,l=ln(),c=_e;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!ai((He||l).memoizedState,i);if(g&&(l.memoizedState=i,hn=!0),l=l.queue,bf(Hm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||dn!==null&&(dn.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},Fm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(ha&127)!==0||Bm(r,e,i)}return i}function Bm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=ce.updateQueue,e===null?(e=Jl(),ce.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Fm(t,e,i,r){e.value=i,e.getSnapshot=r,Gm(e)&&Vm(t)}function Hm(t,e,i){return i(function(){Gm(e)&&Vm(t)})}function Gm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ai(t,i)}catch{return!0}}function Vm(t){var e=Sr(t,2);e!==null&&Kn(e,t,2)}function Ef(t){var e=Gn();if(typeof t=="function"){var i=t;if(t=i(),Dr){on(!0);try{i()}finally{on(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},e}function Xm(t,e,i,r){return t.baseState=i,yf(t,He,typeof r=="function"?r:pa)}function bx(t,e,i,r,l){if(iu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};wt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,km(e,c)):(c.next=i.next,e.pending=i.next=c)}}function km(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=wt.T,g={};g.types=c!==null?c.types:null,wt.T=g;try{var E=i(l,r),I=wt.S;I!==null&&I(g,E),Ym(t,e,E)}catch(j){Tf(t,e,j)}finally{c!==null&&g.types!==null&&(c.types=g.types),wt.T=c}}else try{c=i(l,r),Ym(t,e,c)}catch(j){Tf(t,e,j)}}function Ym(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){qm(t,e,r)},function(r){return Tf(t,e,r)}):qm(t,e,i)}function qm(t,e,i){e.status="fulfilled",e.value=i,Wm(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,km(t,i)))}function Tf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,Wm(e),e=e.next;while(e!==r)}t.action=null}function Wm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Zm(t,e){return e}function jm(t,e){if(_e){var i=ke.formState;if(i!==null){t:{var r=ce;if(_e){if(We){e:{for(var l=We,c=xi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){We=Mi(l.nextSibling),r=l.data==="F!";break t}}Pa(r)}r=!1}r&&(e=i[0])}}return i=Gn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zm,lastRenderedState:e},i.queue=r,i=pg.bind(null,ce,r),r.dispatch=i,r=Ef(!1),c=Df.bind(null,ce,!1,r.queue),r=Gn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=bx.bind(null,ce,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Qm(t){var e=ln();return Km(e,He,t)}function Km(t,e,i){if(e=yf(t,e,Zm)[0],t=tu(pa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Io(e)}catch(g){throw g===hs?kl:g}else r=e;e=ln();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(ce.flags|=2048,_s(9,{destroy:void 0},Ax.bind(null,l,i),null)),[r,c,t]}function Ax(t,e){t.action=e}function Jm(t){var e=ln(),i=He;if(i!==null)return Km(e,i,t);ln(),e=e.memoizedState,i=ln();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function _s(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=ce.updateQueue,e===null&&(e=Jl(),ce.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function $m(){return ln().memoizedState}function eu(t,e,i,r){var l=Gn();ce.flags|=t,l.memoizedState=_s(1|e,{destroy:void 0},i,r===void 0?null:r)}function nu(t,e,i,r){var l=ln();r=r===void 0?null:r;var c=l.memoizedState.inst;He!==null&&r!==null&&mf(r,He.memoizedState.deps)?l.memoizedState=_s(e,c,i,r):(ce.flags|=t,l.memoizedState=_s(1|e,c,i,r))}function tg(t,e){eu(8390656,8,t,e)}function bf(t,e){nu(2048,8,t,e)}function Rx(t){ce.flags|=4;var e=ce.updateQueue;if(e===null)e=Jl(),ce.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function eg(t){var e=ln().memoizedState;return Rx({ref:e,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ng(t,e){return nu(4,2,t,e)}function ig(t,e){return nu(4,4,t,e)}function ag(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function rg(t,e,i){i=i!=null?i.concat([t]):null,nu(4,4,ag.bind(null,e,t),i)}function Af(){}function sg(t,e){var i=ln();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&mf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function og(t,e){var i=ln();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&mf(e,r[1]))return r[0];if(r=t(),Dr){on(!0);try{t()}finally{on(!1)}}return i.memoizedState=[r,e],r}function Rf(t,e,i){return i===void 0||(ha&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=_0(),ce.lanes|=t,Za|=t,i)}function lg(t,e,i,r){return ai(i,e)?i:Va.current!==null?(t=Rf(t,i,r),ai(t,e)||(hn=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Ee&261930)===0?(hn=!0,t.memoizedState=i):(t=_0(),ce.lanes|=t,Za|=t,e)}function ug(t,e,i,r,l){var c=Ut.p;Ut.p=c!==0&&8>c?c:8;var g=wt.T,E={};E.types=g!==null?g.types:null,wt.T=E,Df(t,!1,e,i);try{var I=l(),j=wt.S;if(j!==null&&j(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var st=Mx(I,r);Bo(t,e,st,ui(t))}else Bo(t,e,r,ui(t))}catch(gt){Bo(t,e,{then:function(){},status:"rejected",reason:gt},ui())}finally{Ut.p=c,g!==null&&E.types!==null&&(g.types=E.types),wt.T=g}}function Cx(){}function Cf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=cg(t).queue;ug(t,l,e,Ae,i===null?Cx:function(){return fg(t),i(r)})}function cg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ae,baseState:Ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:Ae},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function fg(t){var e=cg(t);e.next===null&&(e=t.alternate.memoizedState),Bo(t,e.next.queue,{},ui())}function wf(){return wn(Ps)}function dg(){return ln().memoizedState}function hg(){return ln().memoizedState}function wx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ui();t=Ha(i);var r=Ga(e,t,i);r!==null&&(Kn(r,e,i),No(r,e,i)),e={cache:nf()},t.payload=e;return}e=e.return}}function Dx(t,e,i){var r=ui();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},iu(t)?mg(e,i):(i=Wc(t,e,i,r),i!==null&&(Kn(i,t,r),gg(i,e,r)))}function pg(t,e,i){var r=ui();Bo(t,e,i,r)}function Bo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(iu(t))mg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,ai(E,g))return Ol(t,e,l,0),ke===null&&Ll(),!1}catch{}finally{}if(i=Wc(t,e,l,r),i!==null)return Kn(i,t,r),gg(i,e,r),!0}return!1}function Df(t,e,i,r){if(r={lane:2,revertLane:xd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},iu(t)){if(e)throw Error(s(479))}else e=Wc(t,i,r,2),e!==null&&Kn(e,t,2)}function iu(t){var e=t.alternate;return t===ce||e!==null&&e===ce}function mg(t,e){ms=Ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function gg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,R(t,i)}}var au={readContext:wn,use:$l,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},_g={readContext:wn,use:$l,useCallback:function(t,e){return Gn().memoizedState=[t,e===void 0?null:e],t},useContext:wn,useEffect:tg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,eu(4194308,4,ag.bind(null,e,t),i)},useLayoutEffect:function(t,e){return eu(4194308,4,t,e)},useInsertionEffect:function(t,e){eu(4,2,t,e)},useMemo:function(t,e){var i=Gn();e=e===void 0?null:e;var r=t();if(Dr){on(!0);try{t()}finally{on(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Gn();if(i!==void 0){var l=i(e);if(Dr){on(!0);try{i(e)}finally{on(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Dx.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var e=Gn();return t={current:t},e.memoizedState=t},useState:function(t){t=Ef(t);var e=t.queue,i=pg.bind(null,ce,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Af,useDeferredValue:function(t,e){var i=Gn();return Rf(i,t,e)},useTransition:function(){var t=Ef(!1);return t=ug.bind(null,ce,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=ce,l=Gn();if(_e){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),ke===null)throw Error(s(349));(Ee&127)!==0||Bm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,tg(Hm.bind(null,r,c,t),[t]),r.flags|=2048,_s(9,{destroy:void 0},Fm.bind(null,r,c,i,e),null),i},useId:function(){var t=Gn(),e=ke.identifierPrefix;if(_e){var i=ki,r=Xi;i=(r&~(1<<32-_n(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Kl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Ex++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:wf,useFormState:jm,useActionState:jm,useOptimistic:function(t){var e=Gn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Df.bind(null,ce,!0,i),i.dispatch=e,[t,e]},useMemoCache:xf,useCacheRefresh:function(){return Gn().memoizedState=wx.bind(null,ce)},useEffectEvent:function(t){var e=Gn(),i={impl:t};return e.memoizedState=i,function(){if((Le&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},vg={readContext:wn,use:$l,useCallback:sg,useContext:wn,useEffect:bf,useImperativeHandle:rg,useInsertionEffect:ng,useLayoutEffect:ig,useMemo:og,useReducer:tu,useRef:$m,useState:function(){return tu(pa)},useDebugValue:Af,useDeferredValue:function(t,e){var i=ln();return lg(i,He.memoizedState,t,e)},useTransition:function(){var t=tu(pa)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:Io(t),e]},useSyncExternalStore:Im,useId:dg,useHostTransitionStatus:wf,useFormState:Qm,useActionState:Qm,useOptimistic:function(t,e){var i=ln();return Xm(i,He,t,e)},useMemoCache:xf,useCacheRefresh:hg,useEffectEvent:eg},Ux={readContext:wn,use:$l,useCallback:sg,useContext:wn,useEffect:bf,useImperativeHandle:rg,useInsertionEffect:ng,useLayoutEffect:ig,useMemo:og,useReducer:Mf,useRef:$m,useState:function(){return Mf(pa)},useDebugValue:Af,useDeferredValue:function(t,e){var i=ln();return He===null?Rf(i,t,e):lg(i,He.memoizedState,t,e)},useTransition:function(){var t=Mf(pa)[0],e=ln().memoizedState;return[typeof t=="boolean"?t:Io(t),e]},useSyncExternalStore:Im,useId:dg,useHostTransitionStatus:wf,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var i=ln();return He!==null?Xm(i,He,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:xf,useCacheRefresh:hg,useEffectEvent:eg};function Uf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:P({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Nf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ui(),l=Ha(r);l.payload=e,i!=null&&(l.callback=i),e=Ga(t,l,r),e!==null&&(Kn(e,t,r),No(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ui(),l=Ha(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ga(t,l,r),e!==null&&(Kn(e,t,r),No(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ui(),r=Ha(i);r.tag=2,e!=null&&(r.callback=e),e=Ga(t,r,i),e!==null&&(Kn(e,t,i),No(e,t,i))}};function Sg(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!To(i,r)||!To(l,c):!0}function xg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Nf.enqueueReplaceState(e,e.state,null)}function Ur(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function yg(t){Nl(t)}function Mg(t){console.error(t)}function Eg(t){Nl(t)}function ru(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Tg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Lf(t,e,i){return i=Ha(i),i.tag=3,i.payload={element:null},i.callback=function(){ru(t,e)},i}function bg(t){return t=Ha(t),t.tag=3,t}function Ag(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Tg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Tg(e,i,r),typeof l!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Nx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Er(e,i,l,!0),i=Dn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return In===null?Au():i.alternate===null&&rn===0&&(rn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),_d(t,r,l)),!1;case 22:return i.flags|=65536,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),_d(t,r,l)),!1}throw Error(s(435,i.tag))}return _d(t,r,l),Au(),!1}if(_e)return e=Dn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Jc&&(t=Error(s(422),{cause:r}),Ro(_i(t,i)))):(r!==Jc&&(e=Error(s(423),{cause:r}),Ro(_i(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=_i(r,i),l=Lf(t.stateNode,r,l),uf(t,l),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=_i(c,i),qo===null?qo=[c]:qo.push(c),rn!==4&&(rn=2),e===null)return!0;r=_i(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Lf(i.stateNode,r,t),uf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ja===null||!ja.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=bg(l),Ag(l,t,i,r),uf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Of=Error(s(461)),hn=!1;function Sn(t,e,i,r){e.child=t===null?Dm(e,null,i,r):wr(e,t.child,i,r)}function Rg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Tr(e),r=gf(t,e,i,g,c,l),E=_f(),t!==null&&!hn?(vf(t,e,l),ma(t,e,l)):(_e&&E&&Bl(e),e.flags|=1,Sn(t,e,r,l),e.child)}function Cg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Zc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,wg(t,e,c,r,l)):(t=Pl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Vf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:To,i(g,r)&&t.ref===e.ref)return ma(t,e,l)}return e.flags|=1,t=ua(c,r),t.ref=e.ref,t.return=e,e.child=t}function wg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(To(c,r)&&t.ref===e.ref)if(hn=!1,e.pendingProps=r=c,Vf(t,l))(t.flags&131072)!==0&&(hn=!0);else return e.lanes=t.lanes,ma(t,e,l)}return zf(t,e,i,r,l)}function Dg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Ug(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xl(e,c!==null?c.cachePool:null),c!==null?Lm(e,c):ff(),Om(e);else return r=e.lanes=536870912,Ug(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Xl(e,c.cachePool),Lm(e,c),ka(),e.memoizedState=null):(t!==null&&Xl(e,null),ff(),ka());return Sn(t,e,l,i),e.child}function Fo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Ug(t,e,i,r,l){var c=rf();return c=c===null?null:{parent:fn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Xl(e,null),ff(),Om(e),t!==null&&Er(t,e,r,!0),e.childLanes=l,null}function su(t,e){return e=ou({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ng(t,e,i){return wr(e,t.child,null,i),t=su(e,e.pendingProps),t.flags|=2,ri(e),e.memoizedState=null,t}function Lx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=su(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Fo(null,t);if(hf(e),(t=We)?(t=a_(t,xi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},i=mm(t),i.return=e,e.child=i,En=e,We=null)):t=null,t===null)throw Pa(e);return e.lanes=536870912,null}return su(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(hf(e),l)if(e.flags&256)e.flags&=-257,e=Ng(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(hn||Er(t,e,i,!1),l=(i&t.childLanes)!==0,hn||l){if(Va.current===null){if(r=ke,r!==null&&(g=Q(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,Sr(t,g),Kn(r,t,g),Of;Au()}e=Ng(t,e,i)}else t=c.treeContext,We=Mi(g.nextSibling),En=e,_e=!0,za=null,xi=!1,t!==null&&vm(e,t),e=su(e,r),e.flags|=134221824;return e}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function vs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function zf(t,e,i,r,l){return Tr(e),i=gf(t,e,i,r,void 0,l),r=_f(),t!==null&&!hn?(vf(t,e,l),ma(t,e,l)):(_e&&r&&Bl(e),e.flags|=1,Sn(t,e,i,l),e.child)}function Lg(t,e,i,r,l,c){return Tr(e),e.updateQueue=null,i=Pm(e,r,i,l),zm(t),r=_f(),t!==null&&!hn?(vf(t,e,c),ma(t,e,c)):(_e&&r&&Bl(e),e.flags|=1,Sn(t,e,i,c),e.child)}function Og(t,e,i,r,l){if(Tr(e),e.stateNode===null){var c=ls,g=i.contextType;typeof g=="object"&&g!==null&&(c=wn(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Nf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},of(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?wn(g):ls,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Uf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Nf.enqueueReplaceState(c,c.state,null),Oo(e,r,c,l),Lo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,I=Ur(i,E);c.props=I;var j=c.context,st=i.contextType;g=ls,typeof st=="object"&&st!==null&&(g=wn(st));var gt=i.getDerivedStateFromProps;st=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==g)&&xg(e,c,r,g),Fa=!1;var Y=e.memoizedState;c.state=Y,Oo(e,r,c,l),Lo(),j=e.memoizedState,E||Y!==j||Fa?(typeof gt=="function"&&(Uf(e,i,gt,r),j=e.memoizedState),(I=Fa||Sg(e,i,I,r,Y,j,g))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=j),c.props=r,c.state=j,c.context=g,r=I):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,lf(t,e),g=e.memoizedProps,st=Ur(i,g),c.props=st,gt=e.pendingProps,Y=c.context,j=i.contextType,I=ls,typeof j=="object"&&j!==null&&(I=wn(j)),E=i.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==gt||Y!==I)&&xg(e,c,r,I),Fa=!1,Y=e.memoizedState,c.state=Y,Oo(e,r,c,l),Lo();var nt=e.memoizedState;g!==gt||Y!==nt||Fa||t!==null&&t.dependencies!==null&&Gl(t.dependencies)?(typeof E=="function"&&(Uf(e,i,E,r),nt=e.memoizedState),(st=Fa||Sg(e,i,st,r,Y,nt,I)||t!==null&&t.dependencies!==null&&Gl(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,nt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,nt,I)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=nt),c.props=r,c.state=nt,c.context=I,r=st):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,vs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=wr(e,t.child,null,l),e.child=wr(e,null,i,l)):Sn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ma(t,e,l),t}function zg(t,e,i,r){return yr(),e.flags|=256,Sn(t,e,i,r),e.child}var Pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function If(t){return{baseLanes:t,cachePool:Tm()}}function Bf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=li),t}function Pg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(_e){if(l?Xa(e):ka(),(t=We)?(t=a_(t,xi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},i=mm(t),i.return=e,e.child=i,En=e,We=null)):t=null,t===null)throw Pa(e);return Id(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(ka(),l=e.mode,c=ou({mode:"hidden",children:c},l),r=xr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=If(i),r.childLanes=Bf(t,g,i),e.memoizedState=Pf,Fo(null,r)):(Xa(e),Ff(e,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return Ox(t,e,c,g,r,I,E,i)}return l?(ka(),l=r.fallback,c=e.mode,E=t.child,I=E.sibling,r=ua(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=ua(I,l):(l=xr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Fo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=If(i):(c=l.cachePool,c!==null?(E=fn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Tm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Bf(t,g,i),e.memoizedState=Pf,Fo(t.child,r)):(Xa(e),i=t.child,t=i.sibling,i=ua(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function Ff(t,e){return e=ou({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ou(t,e){return t=Wn(22,t,null,e),t.lanes=0,t}function lu(t,e,i){return wr(e,t.child,null,i),t=Ff(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ox(t,e,i,r,l,c,g,E){if(i)return e.flags&256?(Xa(e),e.flags&=-257,lu(t,e,E)):e.memoizedState!==null?(ka(),e.child=t.child,e.flags|=128,null):(ka(),c=l.fallback,g=e.mode,l=ou({mode:"visible",children:l.children},g),c=xr(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,wr(e,t.child,null,E),l=e.child,l.memoizedState=If(E),l.childLanes=Bf(t,r,E),e.memoizedState=Pf,Fo(null,l));if(Xa(e),Id(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Ro({value:l,source:null,stack:null})),lu(t,e,E)}if(hn||Er(t,e,E,!1),r=(E&t.childLanes)!==0,hn||r){if(Va.current!==null)return lu(t,e,E);if(r=ke,r!==null&&(l=Q(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,Sr(t,l),Kn(r,t,l),Of;return Pd(c)||Au(),lu(t,e,E)}return Pd(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,We=Mi(c.nextSibling),En=e,_e=!0,za=null,xi=!1,t!==null&&vm(e,t),e=Ff(e,l.children),e.flags|=134221824,e)}function Ig(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Hl(t.return,e,i)}function Bg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&jl(i)===null&&(e=t),t=t.sibling}return e}function uu(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Hf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Gf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Un.current;if(e.flags&128)return zo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,zo(e,g),l==="backwards"&&t!==null?(Hf(t),Sn(t,e,r,i),Hf(t)):Sn(t,e,r,i),r=_e?Ao:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ig(t,i,e);else if(t.tag===19)Ig(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Bg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Hf(e)),uu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&jl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}uu(e,!0,i,null,c,r);break;case"together":uu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Bg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),uu(e,!1,l,i,c,r)}return e.child}function Fg(t,e,i){var r=e.pendingProps;return Ia(e,e.type,r.value),Sn(t,e,r.children,i),e.child}function ma(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Za|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Er(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ua(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ua(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Vf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Gl(t)))}function zx(t,e,i){switch(e.tag){case 3:at(e,e.stateNode.containerInfo),Ia(e,fn,t.memoizedState.cache),yr();break;case 27:case 5:yt(e);break;case 4:at(e,e.stateNode.containerInfo);break;case 10:Ia(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,hf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(e),e.flags|=128,null;r=Er(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Pg(t,e,i):(Xa(e),t=ma(t,e,i),t!==null?t.sibling:null)}Xa(e);break;case 19:if(e.flags&128)return Gf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Er(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Gf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),zo(e,Un.current),r)break;return null;case 22:return e.lanes=0,Dg(t,e,i,e.pendingProps);case 24:Ia(e,fn,t.memoizedState.cache)}return ma(t,e,i)}function Hg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)hn=!0;else{if(!Vf(t,i)&&(e.flags&128)===0)return hn=!1,zx(t,e,i);hn=(t.flags&131072)!==0}else hn=!1,_e&&(e.flags&1048576)!==0&&_m(e,Ao,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Rr(e.elementType),e.type=t,typeof t=="function")Zc(t)?(r=Ur(t,r),e.tag=1,e=Og(null,e,t,r,i)):(e.tag=0,e=zf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===G){e.tag=11,e=Rg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Cg(null,e,t,r,i);break t}else if(l===et){e.tag=10,e.type=t,e=Fg(null,e,i);break t}}throw e=Pt(t)||t,Error(s(306,e,""))}}return e;case 0:return zf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ur(r,e.pendingProps),Og(t,e,r,l,i);case 3:t:{if(at(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,lf(t,e),Oo(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Ia(e,fn,r),r!==c.cache&&ef(e,[fn],i,!0),Lo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=zg(t,e,r,i);break t}else if(r!==l){l=_i(Error(s(424)),e),Ro(l),e=zg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=Mi(t.firstChild),En=e,_e=!0,za=null,xi=!0,i=Dm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(yr(),r===l){e=ma(t,e,i);break t}Sn(t,e,r,i)}e=e.child}return e;case 26:return vs(t,e),t===null?(i=f_(e.type,null,e.pendingProps,null))?e.memoizedState=i:_e||(e.stateNode=k0(e.type,e.pendingProps,O.current,e)):e.memoizedState=f_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return yt(e),t===null&&_e&&(r=e.stateNode=o_(e.type,e.pendingProps,O.current),En=e,xi=!0,l=We,Ja(e.type)?(Bd=l,We=Mi(r.firstChild)):We=l),Sn(t,e,e.pendingProps.children,i),vs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&_e&&((l=r=We)&&(r=wy(r,e.type,e.pendingProps,xi),r!==null?(e.stateNode=r,En=e,We=Mi(r.firstChild),xi=!1,l=!0):l=!1),l||Pa(e)),yt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,wd(l,c)?r=null:g!==null&&wd(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=gf(t,e,Tx,null,null,i),Ps._currentValue=l),vs(t,e),Sn(t,e,r,i),e.child;case 6:return t===null&&_e&&((t=i=We)&&(i=Dy(i,e.pendingProps,xi),i!==null?(e.stateNode=i,En=e,We=null,t=!0):t=!1),t||Pa(e)),null;case 13:return Pg(t,e,i);case 4:return at(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=wr(e,null,r,i):Sn(t,e,r,i),e.child;case 11:return Rg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,vs(t,e),Sn(t,e,r,i),e.child;case 8:return Sn(t,e,e.pendingProps.children,i),e.child;case 12:return Sn(t,e,e.pendingProps.children,i),e.child;case 10:return Fg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Tr(e),l=wn(l),r=r(l),e.flags|=1,Sn(t,e,r,i),e.child;case 14:return Cg(t,e,e.type,e.pendingProps,i);case 15:return wg(t,e,e.type,e.pendingProps,i);case 19:return Gf(t,e,i);case 31:return Lx(t,e,i);case 22:return Dg(t,e,i,e.pendingProps);case 24:return Tr(e),r=wn(fn),t===null?(l=rf(),l===null&&(l=ke,c=nf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},of(e),Ia(e,fn,l)):((t.lanes&i)!==0&&(lf(t,e),Oo(e,null,null,i),Lo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ia(e,fn,r)):(r=c.cache,Ia(e,fn,r),r!==l.cache&&ef(e,[fn],i,!0))),Sn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:_e&&Bl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:vs(t,e),Sn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ga(t){t.flags|=4}function Xf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?m_(e,r):m_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(y0())t.flags|=8192;else throw Cr=Yl,sf}else t.flags&=-16777217}function Gg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!g_(e))if(y0())t.flags|=8192;else throw Cr=Yl,sf}function cu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?zn():536870912,t.lanes|=e,Es|=e)}function Ho(t,e){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ze(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Px(t,e,i){var r=e.pendingProps;switch(Kc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(e),null;case 1:return Ze(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),da(fn),vt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(fs(e)?ga(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,$c())),Ze(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ga(e),c!==null?(Ze(e),Gg(e,c)):(Ze(e),Xf(e,l,null,r,i))):c?c!==t.memoizedState?(ga(e),Ze(e),Gg(e,c)):(Ze(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(e),Ze(e),Xf(e,l,t,r,i)),null;case 27:if(mt(e),i=O.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ga(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ze(e),e.subtreeFlags&=-33554433,null}t=he.current,fs(e)?Sm(e):(t=o_(l,r,i),e.stateNode=t,ga(e))}return Ze(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ga(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ze(e),e.subtreeFlags&=-33554433,null}if(c=he.current,fs(e))Sm(e);else{var g=Ko(O.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Lt]=e,c[Bt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(Ln(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(e)}}return Ze(e),e.subtreeFlags&=-33554433,Xf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ga(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=O.current,fs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=En,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Lt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||H0(t.nodeValue,i)),t||Pa(e,!0)}else t=Ko(t).createTextNode(r),t[Lt]=e,e.stateNode=t}return Ze(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=fs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ze(e),t=!1}else i=$c(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ri(e),e):(ri(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ze(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=fs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ze(e),l=!1}else l=$c(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ri(e),e):(ri(e),null)}return ri(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),cu(e,e.updateQueue),Ze(e),null);case 4:return vt(),t===null&&Td(e.stateNode.containerInfo),e.flags|=67108864,Ze(e),null;case 10:return da(e.type),Ze(e),null;case 19:if(pf(e),r=e.memoizedState,r===null)return Ze(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Ho(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=jl(t),c!==null){for(e.flags|=128,Ho(r,!1),t=c.updateQueue,e.updateQueue=t,cu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)pm(i,t),i=i.sibling;return zo(e,Un.current&1|2),_e&&ca(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&F()>Mu&&(e.flags|=128,l=!0,Ho(r,!1),e.lanes=4194304)}else{if(!l)if(t=jl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,cu(e,t),Ho(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!_e)return Ze(e),null}else 2*F()-r.renderingStartTime>Mu&&i!==536870912&&(e.flags|=128,l=!0,Ho(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=F(),t.sibling=null,c=Un.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||_e?zo(e,c):(i=c,Nt(Dn,e),Nt(Un,i),In===null&&(In=e)),_e&&ca(e,r.treeForkCount),t}return Ze(e),null;case 22:case 23:return ri(e),df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ze(e),e.subtreeFlags&6&&(e.flags|=8192)):Ze(e),i=e.updateQueue,i!==null&&cu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&ee(Ar),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),da(fn),Ze(e),null;case 25:return null;case 30:return e.flags|=33554432,Ze(e),null}throw Error(s(156,e.tag))}function Ix(t,e){switch(Kc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return da(fn),vt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(ri(e),e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ri(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return vt(),null;case 10:return da(e.type),null;case 22:case 23:return ri(e),df(),t!==null&&ee(Ar),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return da(fn),null;case 25:return null;default:return null}}function Vg(t,e){switch(Kc(e),e.tag){case 3:da(fn),vt();break;case 26:case 27:case 5:mt(e);break;case 4:vt();break;case 31:e.memoizedState!==null&&ri(e);break;case 13:ri(e);break;case 19:pf(e);break;case 10:da(e.type);break;case 22:case 23:ri(e),df(),t!==null&&ee(Ar);break;case 24:da(fn)}}function Go(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Ie(e,e.return,E)}}function Ya(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var I=i,j=E;try{j()}catch(st){Ie(l,I,st)}}}r=r.next}while(r!==c)}}catch(st){Ie(e,e.return,st)}}function Xg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Nm(e,i)}catch(r){Ie(t,t.return,r)}}}function kg(t,e,i){i.props=Ur(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ie(t,e,r)}}function Yi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=K0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new ci(t);p(t.child,!1,Ry,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Ie(t,e,E)}}function Nn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ie(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ie(t,e,l)}else i.current=null}function fu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)i_(t.stateNode,e[i])}function Yg(t){for(var e=t.return;e!==null&&(Yf(e)&&i_(t.stateNode,e.stateNode),!kf(e));)e=e.return}function Vo(t){for(var e=t.return;e!==null&&(Yf(e)&&Cy(t.stateNode,e.stateNode),!kf(e));)e=e.return}function kf(t){return t.tag===5||t.tag===3||t.tag===27}function Yf(t){return t&&t.tag===7&&t.stateNode!==null}function qf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ie(t,t.return,l)}}function Wf(t,e,i){try{var r=t.stateNode;uy(r,t.type,i,e),r[Bt]=e}catch(l){Ie(t,t.return,l)}}function qg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function Zf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||qg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Vi)),fu(t,r),Ue=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Ja(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(jf(t,e,i,r),t=t.sibling;t!==null;)jf(t,e,i,r),t=t.sibling}function du(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),fu(t,r),Ue=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Ja(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(du(t,e,i,r),t=t.sibling;t!==null;)du(t,e,i,r),t=t.sibling}function Wg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Ln(e,r,i),e[Lt]=t,e[Bt]=i}catch(c){Ie(t,t.return,c)}}var hu=!1,si=null;function Zg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(hu=!0)}var qi=null;function jg(){var t=qi;return qi=null,t}var Zn=0;function Ss(t,e,i,r,l){return Zn=0,Qg(t.child,e,i,r,l)}function Qg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Nd(g);r.push(E),E.view&&(c=!0)}else c||Nd(g).view&&(c=!0);hu=!0,j0(g,Zn===0?e:e+"_"+Zn,i),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Qg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Wi(t,e){for(;t!==null;)t.tag===5?Q0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Wi(t.child,e)),t=t.sibling}function pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=la(e.default,e.share),e!=="none"&&(Ss(t,i,e,null,!1)||Wi(t.child,!1))}t=t.sibling}}function Qf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=oa(r,i),c=la(r.default,i.paired?r.share:r.enter);c!=="none"?Ss(t,l,c,null,!1)?(pu(t),i.paired||e||Rs(t,r.onEnter)):Wi(t.child,!1):pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Qf(t,e),t=t.sibling;else pu(t)}function Kf(t){if(si!==null&&si.size!==0){var e=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=la(i.default,i.share);if(c!=="none"&&(Ss(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Rs(t,i.onShare)):Wi(t.child,!1)),e.delete(r),e.size===0)break}}}Kf(t)}t=t.sibling}}}function Jf(t){if(t.tag===30){var e=t.memoizedProps,i=oa(e,t.stateNode),r=si!==null?si.get(i):void 0,l=la(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(Ss(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,si.delete(i),Rs(t,e.onShare)):Rs(t,e.onExit):Wi(t.child,!1)),si!==null&&Kf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jf(t),t=t.sibling;else si!==null&&Kf(t)}function Kg(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=oa(e,t.stateNode);e=la(e.default,e.update),t.flags&=-5,e!=="none"&&Ss(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Kg(t);t=t.sibling}}function $f(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Wi(t.child,!1))}$f(t)}t=t.sibling}}function mu(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),$f(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mu(t),t=t.sibling;else $f(t)}function Jg(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Jg(t),t=t.sibling}function td(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var I=e.stateNode;if(c!==null&&Zn<c.length){var j=c[Zn],st=Nd(I);(j.view||st.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(st.clip)gt=!0;else{gt=j.rect;var Y=st.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),st.abs?st=!j.abs:(j=j.rect,st=st.rect,st=j.height!==st.height||j.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&j0(I,Zn===0?i:i+"_"+Zn,l),E&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(I,Zn===0?r:r+"_"+Zn,e.memoizedProps)),Zn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:td(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function $g(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=oa(i,r),c=la(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Zn=0,l=td(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&Rs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}var Tn=!1,Oe=!1,Zi=!1,ed=!1,t0=typeof WeakSet=="function"?WeakSet:Set,bn=null,ji=!1,Xo=!1,gu=!1,nd=!1;function Bx(t,e,i){if(t=t.containerInfo,Rd=Is,t=am(t),Gc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,I=-1,j=-1,st=0,gt=0,Y=t,nt=null;e:for(;;){for(var It;Y!==r||c!==0&&Y.nodeType!==3||(I=E+c),Y!==g||l!==0&&Y.nodeType!==3||(j=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(It=Y.firstChild)!==null;)nt=Y,Y=It;for(;;){if(Y===t)break e;if(nt===r&&++st===c&&(I=E),nt===g&&++gt===l&&(j=E),(It=Y.nextSibling)!==null)break;Y=nt,nt=Y.parentNode}Y=It}r=I===-1||j===-1?null:{start:I,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Cd={focusedElem:t,selectionRange:r},Is=!1,i=(i&335544064)===i,bn=e,e=i?9270:1024;bn!==null;){if(t=bn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Jf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Zg(t),_u(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Jf(r),_u(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Zg(t),_u(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,bn=r):(i&&Kg(t),_u(i))}}si=null}function _u(t){for(;bn!==null;){var e=bn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Ur(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ie(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)zd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":zd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=oa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=la(l.default,l.update),l!=="none"&&Ss(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,bn=r;break}bn=e.return}}function e0(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Qi(t,i),r&4&&Go(5,i);break;case 1:if(Qi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Ie(i,i.return,g)}else{var l=Ur(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ie(i,i.return,g)}}r&64&&Xg(i),r&512&&Yi(i,i.return);break;case 3:if(Qi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Nm(t,e)}catch(g){Ie(i,i.return,g)}}break;case 27:e===null&&r&4&&Wg(i);case 26:case 5:Qi(t,i),e===null&&r&4&&qf(i),r&512&&Yi(i,i.return);break;case 12:Qi(t,i);break;case 31:Qi(t,i),r&4&&r0(t,i);break;case 13:Qi(t,i),r&4&&s0(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Qx.bind(null,i),Uy(t,i))));break;case 22:if(r=i.memoizedState!==null||Tn,!r){var c=e!==null&&e.memoizedState!==null||Oe;e=Tn,l=Oe,Tn=r,(Oe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Di(t,i,r)):Qi(t,i),Tn=e,Oe=l}break;case 30:Qi(t,i),r&512&&Yi(i,i.return);break;case 7:r&512&&Yi(i,i.return);default:Qi(t,i)}}function id(t,e){for(t=t.child;t!==null;)n0(t,e),t=t.sibling}function n0(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){Ie(t,t.return,I)}ad(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ue=!0}catch(I){Ie(t,t.return,I)}break;case 18:try{var E=t.stateNode;e?Z0(E,!0):Z0(t.stateNode,!1)}catch(I){Ie(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&id(t,e);break;default:id(t,e)}}function ad(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:n0(i,r);break t;case 22:i.memoizedState===null&&ad(i,r);break t;default:ad(i,r)}}t=t.sibling}}function i0(t){var e=t.alternate;e!==null&&(t.alternate=null,i0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Se(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,jn=!1;function Ci(t,e,i){for(i=i.child;i!==null;)a0(t,e,i),i=i.sibling}function a0(t,e,i){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(ve,i)}catch{}switch(i.tag){case 26:Oe||Nn(i,e),Ci(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Oe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Oe||Nn(i,e),Vo(i);var r=$e,l=jn;Ja(i.type)&&($e=i.stateNode,jn=!1),Ci(t,e,i),l_(i.stateNode,i.type,i.memoizedProps),$e=r,jn=l;break;case 5:Oe||Nn(i,e),Vo(i);case 6:if(i.tag===6&&Vo(i),r=$e,l=jn,$e=null,Ci(t,e,i),$e=r,jn=l,$e!==null)if(jn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),Ue=!0}catch(c){Ie(i,e,c)}else try{$e.removeChild(i.stateNode),Ue=!0}catch(c){Ie(i,e,c)}break;case 18:$e!==null&&(jn?(t=$e,W0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Bs(t)):W0($e,i.stateNode));break;case 4:r=$e,l=jn,$e=i.stateNode.containerInfo,jn=!0,Ci(t,e,i),$e=r,jn=l;break;case 0:case 11:case 14:case 15:Ya(2,i,e),Oe||Ya(4,i,e),Ci(t,e,i);break;case 1:Oe||(Nn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&kg(i,e,r)),Ci(t,e,i);break;case 21:Ci(t,e,i);break;case 22:Oe=(r=Oe)||i.memoizedState!==null,Ci(t,e,i),Oe=r;break;case 30:Nn(i,e),Ci(t,e,i);break;case 7:Oe||Nn(i,e),Ci(t,e,i);break;default:Ci(t,e,i)}}function r0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Bs(t)}catch(i){Ie(e,e.return,i)}}}function s0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Bs(t)}catch(i){Ie(e,e.return,i)}}function Fx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new t0),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new t0),e;default:throw Error(s(435,t.tag))}}function vu(t,e){var i=Fx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=Kx.bind(null,t,r);r.then(l,l)}})}function Vn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(Ja(I.type)){$e=I.stateNode,jn=!1;break t}break;case 5:$e=I.stateNode,jn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,jn=!0;break t}I=I.return}if($e===null)throw Error(s(160));a0(g,E,c),$e=null,jn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)o0(e,t,i),e=e.sibling}var wi=null;function o0(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Vn(e,t,i),Xn(t),l&4&&(Ya(3,t,t.return),Go(3,t),Ya(5,t,t.return));break;case 1:Vn(e,t,i),Xn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&64&&Tn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=wi,Vn(e,t,i),Xn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Tn)t.stateNode=k0(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[qe]||r[Lt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Ln(r,e,i),r[Lt]=t,Ke(r),e=r;break t;case"link":if(c=p_("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;case"meta":if(c=p_("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Lt]=t,Ke(r),e=r}t.stateNode=e}else Tn||Vd(c,t.type,t.stateNode);else t.stateNode=h_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Oe||e.parentNode.removeChild(e)):l.count--,i===null?Tn||Vd(c,t.type,t.stateNode):h_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(e,t,i),Xn(t),l&512&&(Oe||r===null||Nn(r,r.return)),r!==null&&l&4&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Zi,Zi=!1,Vn(e,t,i),Zi=c,Xn(t),l&512&&(Oe||r===null||Nn(r,r.return)),t.flags&32){e=t.stateNode;try{es(e,""),Ue=!0}catch(st){Ie(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Wf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(ed=!0);break;case 6:if(Vn(e,t,i),Xn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ue=!0}catch(st){Ie(t,t.return,st)}}break;case 3:if(Ue=!1,Lu=null,c=wi,wi=Jo(e.containerInfo),Vn(e,t,i),wi=c,Xn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Bs(e.containerInfo)}catch(st){Ie(t,t.return,st)}ed&&(ed=!1,l0(t)),Ue=!1;break;case 4:l=Zi,Zi=Tn,r=Cp(),c=wi,wi=Jo(t.stateNode.containerInfo),Vn(e,t,i),Xn(t),wi=c,Ue&&Xo&&(gu=!0),Ue=r,Zi=l;break;case 12:Vn(e,t,i),Xn(t);break;case 31:Vn(e,t,i),Xn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 13:Vn(e,t,i),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(yu=F()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Tn,I=Oe,j=Zi;Tn=E||c,Zi=j||c,Oe=I||g,Vn(e,t,i),Oe=I,Zi=j,Tn=E,Xn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||Tn||Oe||(e=g||Oe,i=Tn,r=Oe,Tn=c||Tn,Oe=e,qa(t,2),Tn=i,Oe=r),!c&&Zi||id(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,vu(t,i))));break;case 19:Vn(e,t,i),Xn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 30:l&512&&(Oe||r===null||Nn(r,r.return)),l=Cp(),c=Xo,g=(i&335544064)===i,E=t.memoizedProps,Xo=g&&la(E.default,E.update)!=="none",Vn(e,t,i),Xn(t),g&&r!==null&&Ue&&(t.flags|=4),Xo=c,Ue=l;break;case 21:break;case 7:l&512&&(Oe||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(e,t,i),Xn(t)}}function Xn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(qg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Yf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(kf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,I=Zf(t);du(t,I,E,g);break;case 5:var j=i.stateNode;i.flags&32&&(es(j,""),i.flags&=-33);var st=Zf(t);du(t,st,j,g);break;case 3:case 4:var gt=i.stateNode.containerInfo,Y=Zf(t);jf(t,Y,gt,g);break;default:throw Error(s(161))}}catch(nt){Ie(t,t.return,nt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function l0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;l0(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Is=!0,e.reset(),Is=!1),t=t.sibling}}function xs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)u0(e,t),e=e.sibling;else $g(e)}function u0(t,e){var i=t.alternate;if(i===null)Qf(t,!1);else switch(t.tag){case 3:if(nd=ji=!1,jg(),xs(e,t),!ji&&!gu){if(t=qi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];Q0(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nd=!0}qi=null;break;case 5:xs(e,t);break;case 4:r=ji,ji=!1,xs(e,t),ji&&(gu=!0),ji=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Qf(t,!1):xs(e,t));break;case 30:r=ji,l=jg(),ji=!1,xs(e,t),ji&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=oa(c,g),g=oa(i.memoizedProps,g);var E=la(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Zn=0,e=td(t,i,e,g,E,c,!0),Zn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Rs(t,t.memoizedProps.onUpdate),qi=l):l!==null&&(l.push.apply(l,qi),qi=l),ji=(t.flags&32)!==0?!0:r;break;default:xs(e,t)}}function Qi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)e0(t,e.alternate,e),e=e.sibling}function qa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ya(4,i,i.return),qa(i,r);break;case 1:Nn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&kg(i,i.return,l),qa(i,r);break;case 27:(r&2)!==0&&l_(i.stateNode,i.type,i.memoizedProps);case 5:Nn(i,i.return),i.tag!==5&&i.tag!==27||Vo(i),qa(i,r);break;case 6:Vo(i);break;case 26:Nn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),qa(i,r);break;case 22:i.memoizedState===null&&qa(i,r);break;case 30:Nn(i,i.return),qa(i,r);break;case 7:Nn(i,i.return);default:qa(i,r)}t=t.sibling}}function Di(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Di(l,c,i),Go(4,c);break;case 1:if(Di(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ie(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var I=r.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Um(j[l],I)}catch(st){Ie(r,r.return,st)}}E&&g&64&&Xg(c),Yi(c,c.return);break;case 27:(i&2)!==0&&Wg(c);case 5:c.tag!==5&&c.tag!==27||Yg(c),Di(l,c,i),E&&r===null&&g&4&&qf(c),Yi(c,c.return);break;case 6:Yg(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Tn||Vd(Jo(I.ownerDocument),c.type,I),Di(l,c,i),E&&r===null&&g&4&&qf(c),Yi(c,c.return);break;case 12:Di(l,c,i);break;case 31:Di(l,c,i),E&&g&4&&r0(l,c);break;case 13:Di(l,c,i),E&&g&4&&s0(l,c);break;case 22:c.memoizedState===null&&Di(l,c,i),Yi(c,c.return);break;case 30:Di(l,c,i),Yi(c,c.return);break;case 7:Yi(c,c.return);default:Di(l,c,i)}e=e.sibling}}function rd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Co(i))}function sd(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Co(t))}function yi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)c0(t,e,i,r),e=e.sibling;else l&&Jg(e)}function c0(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&mu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:yi(t,e,i,r),c&2048&&Go(9,e);break;case 1:yi(t,e,i,r);break;case 3:yi(t,e,i,r),l&&nd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Co(c)));break;case 12:if(c&2048){yi(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Ie(e,e.return,j)}}else yi(t,e,i,r);break;case 31:yi(t,e,i,r);break;case 13:yi(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&mu(E),g._visibility&2?yi(t,e,i,r):ko(t,e)):(l&&E!==null&&E.memoizedState!==null&&mu(e),g._visibility&2?yi(t,e,i,r):(g._visibility|=2,ys(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&rd(E,e);break;case 24:yi(t,e,i,r),c&2048&&sd(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Wi(c.child,!0),Wi(e.child,!0))),yi(t,e,i,r);break;default:yi(t,e,i,r)}}function ys(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,I=r,j=g.flags;switch(g.tag){case 0:case 11:case 15:ys(c,g,E,I,l),Go(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?ys(c,g,E,I,l):ko(c,g):(st._visibility|=2,ys(c,g,E,I,l)),l&&j&2048&&rd(g.alternate,g);break;case 24:ys(c,g,E,I,l),l&&j&2048&&sd(g.alternate,g);break;default:ys(c,g,E,I,l)}e=e.sibling}}function ko(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:ko(i,r),l&2048&&rd(r.alternate,r);break;case 24:ko(i,r),l&2048&&sd(r.alternate,r);break;default:ko(i,r)}e=e.sibling}}var Nr=8192;function Lr(t,e,i){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)f0(t,e,i),t=t.sibling}function f0(t,e,i){switch(t.tag){case 26:Lr(t,e,i),t.flags&Nr&&(t.memoizedState!==null?Yy(i,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&v_(i,t)));break;case 5:Lr(t,e,i),t.flags&Nr&&(t=t.stateNode,(e&335544128)===e&&v_(i,t));break;case 3:case 4:var r=wi;wi=Jo(t.stateNode.containerInfo),Lr(t,e,i),wi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Lr(t,e,i),Nr=r):Lr(t,e,i));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(r,l)}Lr(t,e,i);break;default:Lr(t,e,i)}}function d0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Yo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,p0(r,t)}d0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)h0(t),t=t.sibling}function h0(t){switch(t.tag){case 0:case 11:case 15:Yo(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Yo(t);break;case 12:Yo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Su(t)):Yo(t);break;default:Yo(t)}}function Su(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,p0(r,t)}d0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ya(8,e,e.return),Su(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Su(e));break;default:Su(e)}t=t.sibling}}function p0(t,e){for(;bn!==null;){var i=bn;switch(i.tag){case 0:case 11:case 15:Ya(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Co(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,bn=r;else t:for(i=t;bn!==null;){r=bn;var l=r.sibling,c=r.return;if(i0(r),r===i){bn=null;break t}if(l!==null){l.return=c,bn=l;break t}bn=c}}}var Hx={getCacheForType:function(t){var e=wn(fn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return wn(fn).controller.signal}},Gx=typeof WeakMap=="function"?WeakMap:Map,Le=0,ke=null,xe=null,Ee=0,Pe=0,oi=null,Wa=!1,Ms=!1,od=!1,_a=0,rn=0,Za=0,Or=0,xu=0,li=0,Es=0,qo=null,Qn=null,ld=!1,yu=0,m0=0,Mu=1/0,Eu=null,ja=null,tn=0,Ui=null,zr=null,Ki=0,ud=0,cd=null,g0=null,Ts=null,bs=null,As=null,Wo=0,Tu=null;function ui(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:wt.T!==null?xd():K()}function _0(){if(li===0)if((Ee&536870912)===0||_e){var t=na;na<<=1,(na&3932160)===0&&(na=262144),li=t}else li=536870912;return t=Dn.current,t!==null&&(t.flags|=32),li}function Rs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=K0(oa(t.memoizedProps,i))),bs===null&&(bs=[]),bs.push(e.bind(null,r))}}function Kn(t,e,i){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Qa(t,Ee,li,!1)),ia(t,i),((Le&2)===0||t!==ke)&&(t===ke&&((Le&2)===0&&(Or|=i),rn===4&&Qa(t,Ee,li,!1)),Ji(t))}function v0(t,e,i){if((Le&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||nn(t,e),l=r?kx(t,e):dd(t,e,!0),c=r;do{if(l===0){Ms&&!r&&Qa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Vx(i)){l=dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=qo;var I=E.current.memoizedState.isDehydrated;if(I&&(Cs(E,g).flags|=256),g=dd(E,g,!1),g!==2&&g!==6){if(od&&!I){E.errorRecoveryDisabledLanes|=c,Or|=c,l=4;break t}c=Qn,Qn=l,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Cs(t,0),Qa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Qa(r,e,li,!Wa);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=yu+300-F(),10<l)){if(Qa(r,e,li,!Wa),ni(r,0,!0)!==0)break t;Ki=e,r.timeoutHandle=Ud(S0.bind(null,r,i,Qn,Eu,ld,e,li,Or,Es,Wa,c,"Throttled",-0,0),l);break t}S0(r,i,Qn,Eu,ld,e,li,Or,Es,Wa,c,null,-0,0)}}break}while(!0);Ji(t)}function S0(t,e,i,r,l,c,g,E,I,j,st,gt,Y,nt){t.timeoutHandle=-1;var It=e.subtreeFlags,Zt=(c&335544064)===c;if(gt=null,(Zt||It&8192||(It&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},si=null,f0(e,c,gt),Zt&&(It=gt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(It.count++,It.waitingForViewTransition=!0,It=el.bind(It),Zt.finished.then(It,It))),It=(c&62914560)===c?yu-F():(c&4194048)===c?m0-F():0,It=qy(gt,It),It!==null)){Ki=c,t.cancelPendingCommit=It(R0.bind(null,t,e,c,i,r,l,g,E,I,j,st,gt,null,Y,nt)),Qa(t,c,g,!j);return}R0(t,e,c,i,r,l,g,E,I,j,st,gt)}function Vx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ai(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qa(t,e,i,r){e=je(t,e),e&=~xu,e&=~Or,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-_n(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&Jr(t,i,e)}function bu(){return(Le&6)===0?(Zo(0),!1):!0}function fd(){if(xe!==null){if(Pe===0)var t=xe.return;else t=xe,fa=Mr=null,Sf(t),ps=null,Uo=0,t=xe;for(;t!==null;)Vg(t.alternate,t),t=t.return;xe=null}}function Cs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,dy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Ki=0,fd(),ke=t,xe=i=ua(t.current,null),Ee=e,Pe=0,oi=null,Wa=!1,Ms=nn(t,e),od=!1,Es=li=xu=Or=Za=rn=0,Qn=qo=null,ld=!1,_a=je(t,e),Ll(),i}function x0(t,e){ce=null,wt.H=au,e===hs||e===kl?(e=Rm(),Pe=3):e===sf?(e=Rm(),Pe=4):Pe=e===Of?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,oi=e,xe===null&&(rn=1,ru(t,_i(e,t.current)))}function y0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?In===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===In:!1}function M0(){var t=wt.H;return wt.H=au,t===null?au:t}function E0(){var t=wt.A;return wt.A=Hx,t}function Au(){rn=4,Wa||(Ee&4194048)!==Ee&&Dn.current!==null||(Ms=!0),(Za&134217727)===0&&(Or&134217727)===0||ke===null||Qa(ke,Ee,li,!1)}function dd(t,e,i){var r=Le;Le|=2;var l=M0(),c=E0();(ke!==t||Ee!==e)&&(Eu=null,Cs(t,e)),e=!1;var g=rn;t:do try{if(Pe!==0&&xe!==null){var E=xe,I=oi;switch(Pe){case 8:fd(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(e=!0);var j=Pe;if(Pe=0,oi=null,ws(t,E,I,j),i&&Ms){g=0;break t}break;default:j=Pe,Pe=0,oi=null,ws(t,E,I,j)}}Xx(),g=rn;break}catch(st){x0(t,st)}while(!0);return e&&t.shellSuspendCounter++,fa=Mr=null,Le=r,wt.H=l,wt.A=c,xe===null&&(ke=null,Ee=0,Ll()),g}function Xx(){for(;xe!==null;)T0(xe)}function kx(t,e){var i=Le;Le|=2;var r=M0(),l=E0();ke!==t||Ee!==e?(Eu=null,Mu=F()+500,Cs(t,e)):Ms=nn(t,e);t:do try{if(Pe!==0&&xe!==null){e=xe;var c=oi;e:switch(Pe){case 1:Pe=0,oi=null,ws(t,e,c,1);break;case 2:case 9:if(bm(c)){Pe=0,oi=null,b0(e);break}e=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Ji(t)},c.then(e,e);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:bm(c)?(Pe=0,oi=null,b0(e)):(Pe=0,oi=null,ws(t,e,c,7));break;case 5:var g=null;switch(xe.tag){case 26:g=xe.memoizedState;case 5:case 27:var E=xe;if(g?g_(g):E.stateNode.complete){Pe=0,oi=null;var I=E.sibling;if(I!==null)xe=I;else{var j=E.return;j!==null?(xe=j,Ru(j)):xe=null}break e}}Pe=0,oi=null,ws(t,e,c,5);break;case 6:Pe=0,oi=null,ws(t,e,c,6);break;case 8:fd(),rn=6;break t;default:throw Error(s(462))}}Yx();break}catch(st){x0(t,st)}while(!0);return fa=Mr=null,wt.H=r,wt.A=l,Le=i,xe!==null?0:(ke=null,Ee=0,Ll(),rn)}function Yx(){for(;xe!==null&&!Yt();)T0(xe)}function T0(t){var e=Hg(t.alternate,t,_a);t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function b0(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Lg(i,e,e.pendingProps,e.type,void 0,Ee);break;case 11:e=Lg(i,e,e.pendingProps,e.type.render,e.ref,Ee);break;case 5:Sf(e);var r=e;r===En&&(_e?(Fl(r),r.tag===5&&r.stateNode!=null&&(We=r.stateNode)):(Fl(r),_e=!0));default:Vg(i,e),e=xe=pm(e,_a),e=Hg(i,e,_a)}t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function ws(t,e,i,r){fa=Mr=null,Sf(e),ps=null,Uo=0;var l=e.return;try{if(Nx(t,l,e,i,Ee)){rn=1,ru(t,_i(i,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;rn=1,ru(t,_i(i,t.current)),xe=null;return}e.flags&32768?(_e||r===1?t=!0:Ms||(Ee&536870912)!==0?t=!1:(Wa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),A0(e,t)):Ru(e)}function Ru(t){var e=t;do{if((e.flags&32768)!==0){A0(e,Wa);return}t=e.return;var i=Px(e.alternate,e,_a);if(i!==null){xe=i;return}if(e=e.sibling,e!==null){xe=e;return}xe=e=t}while(e!==null);rn===0&&(rn=5)}function A0(t,e){do{var i=Ix(t.alternate,t);if(i!==null){i.flags&=32767,xe=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){xe=t;return}xe=t=i}while(t!==null);rn=6,xe=null}function R0(t,e,i,r,l,c,g,E,I,j,st,gt){t.cancelPendingCommit=null;do Cu();while(tn!==0);if((Le&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===ke&&(xe=ke=null,Ee=0),zr=e,Ui=t,Ki=i,cd=l,g0=r,qx(t,e,i,g,E,I,gt)}}function qx(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(ud=E,E|=qc,go(t,i,E,r,l,c),bs=null,(i&335544064)===i?(As=xx(t),r=10262):(As=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Jx(Dt,function(){return gd(),null})):(t.callbackNode=null,t.callbackPriority=0),hu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null,l=Ut.p,Ut.p=2,c=Le,Le|=4;try{Bx(t,e,i)}finally{Le=c,Ut.p=l,wt.T=r}}tn=1,hu?Ts=vy(g,t.containerInfo,As,hd,pd,Zx,md,gd,Wx):(hd(),pd(),md())}function Wx(t){if(tn!==0){var e=Ui.onRecoverableError;e(t,{componentStack:null})}}function Zx(){tn===3&&(tn=0,u0(zr,Ui),tn=4)}function hd(){if(tn===1){tn=0;var t=Ui,e=zr,i=Ki,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null;var l=Ut.p;Ut.p=2;var c=Le;Le|=4;try{Xo=gu=!1,o0(e,t,i),i=Cd;var g=am(t.containerInfo),E=i.focusedElem,I=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&im(E.ownerDocument.documentElement,E)){if(I!==null&&Gc(E)){var j=I.start,st=I.end;if(st===void 0&&(st=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(st,E.value.length);else{var gt=E.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var nt=Y.getSelection(),It=E.textContent.length,Zt=Math.min(I.start,It),fe=I.end===void 0?Zt:Math.min(I.end,It);!nt.extend&&Zt>fe&&(g=fe,fe=Zt,Zt=g);var Z=nm(E,Zt),X=nm(E,fe);if(Z&&X&&(nt.rangeCount!==1||nt.anchorNode!==Z.node||nt.anchorOffset!==Z.offset||nt.focusNode!==X.node||nt.focusOffset!==X.offset)){var $=gt.createRange();$.setStart(Z.node,Z.offset),nt.removeAllRanges(),Zt>fe?(nt.addRange($),nt.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),nt.addRange($))}}}}for(gt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var ht=gt[E];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Is=!!Rd,Cd=Rd=null}finally{Le=c,Ut.p=l,wt.T=r}}t.current=e,tn=2}}function pd(){if(tn===2){tn=0;var t=Ui,e=zr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=wt.T,wt.T=null;var r=Ut.p;Ut.p=2;var l=Le;Le|=4;try{e0(t,e.alternate,e)}finally{Le=l,Ut.p=r,wt.T=i}}tn=3}}function md(){if(tn===4||tn===3){tn=0;var t=Ts;Ts=null,ie();var e=Ui,i=zr,r=Ki,l=g0,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?tn=5:(tn=0,zr=Ui=null,C0(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ja=null),ut(r),i=i.stateNode,Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(ve,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=wt.T,c=Ut.p,Ut.p=2,wt.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var I=l[E];g(I.value,{componentStack:I.stack})}}finally{wt.T=i,Ut.p=c}}if(l=bs,g=As,As=null,l!==null&&(bs=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)i=(0,l[I])(g),i!==void 0&&t.finished.finally(i);(Ki&3)!==0&&Cu(),Ji(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Tu?Wo++:(Wo=0,Tu=e):(Wo=0,Tu=null),Zo(0)}}function C0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Co(e)))}function Cu(){return Ts!==null&&(Ts.skipTransition(),Ts=null),hd(),pd(),md(),gd()}function gd(){if(tn!==5)return!1;var t=Ui,e=ud;ud=0;var i=ut(Ki),r=wt.T,l=Ut.p;try{Ut.p=32>i?32:i,wt.T=null,i=cd,cd=null;var c=Ui,g=Ki;if(tn=0,zr=Ui=null,Ki=0,(Le&6)!==0)throw Error(s(331));var E=Le;if(Le|=4,h0(c.current),c0(c,c.current,g,i),Le=E,Zo(0,!1),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(ve,c)}catch{}return!0}finally{Ut.p=l,wt.T=r,C0(t,e)}}function w0(t,e,i){e=_i(i,e),e=Lf(t.stateNode,e,2),t=Ga(t,e,2),t!==null&&(ia(t,2),Ji(t))}function Ie(t,e,i){if(t.tag===3)w0(t,t,i);else for(;e!==null;){if(e.tag===3){w0(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=_i(i,t),i=bg(2),r=Ga(e,i,2),r!==null&&(Ag(i,r,e,t),ia(r,2),Ji(r));break}}e=e.return}}function _d(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Gx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(od=!0,l.add(i),t=jx.bind(null,t,e,i),e.then(t,t))}function jx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,ke===t&&(Ee&i)===i&&((rn===4||rn===3&&(Ee&62914560)===Ee&&300>F()-yu)&&(Le&2)===0?Cs(t,0):xu|=i,Es===Ee&&(Es=0)),Ji(t)}function D0(t,e){e===0&&(e=zn()),t=Sr(t,e),t!==null&&(ia(t,e),Ji(t))}function Qx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),D0(t,i)}function Kx(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),D0(t,i)}function Jx(t,e){return Ot(t,e)}var Ds=null,Us=null,vd=!1,wu=!1,Sd=!1,Ka=0;function Ji(t){t!==Us&&t.next===null&&(Us===null?Ds=Us=t:Us=Us.next=t),wu=!0,vd||(vd=!0,ty())}function Zo(t,e){if(!Sd&&wu){Sd=!0;do for(var i=!1,r=Ds;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-_n(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,O0(r,c))}else c=Ee,c=ni(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||nn(r,c)||(i=!0,O0(r,c));r=r.next}while(i);Sd=!1}}function $x(){U0()}function U0(){wu=vd=!1;var t=0;Ka!==0&&fy()&&(t=Ka);for(var e=F(),i=null,r=Ds;r!==null;){var l=r.next,c=N0(r,e);c===0?(r.next=null,i===null?Ds=l:i.next=l,l===null&&(Us=i)):(i=r,(t!==0||(c&3)!==0)&&(wu=!0)),r=l}tn!==0&&tn!==5||Zo(t),Ka!==0&&(Ka=0)}function N0(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-_n(c),E=1<<g,I=l[g];I===-1?((E&i)===0||(E&r)!==0)&&(l[g]=Qe(E,e)):I<=e&&(t.expiredLanes|=E),c&=~E}if(e=ke,i=Ee,i=ni(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&te(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||nn(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&te(r),ut(i)){case 2:case 8:i=dt;break;case 32:i=Dt;break;case 268435456:i=Qt;break;default:i=Dt}return r=L0.bind(null,t),i=Ot(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&te(r),t.callbackPriority=2,t.callbackNode=null,2}function L0(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Cu()&&t.callbackNode!==i)return null;var r=Ee;return r=ni(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(v0(t,r,e),N0(t,F()),t.callbackNode!=null&&t.callbackNode===i?L0.bind(null,t):null)}function O0(t,e){if(Cu())return null;v0(t,e,!0)}function ty(){hy(function(){(Le&6)!==0?Ot(lt,$x):U0()})}function xd(){if(Ka===0){var t=br;t===0&&(t=Gi,Gi<<=1,(Gi&261888)===0&&(Gi=256)),Ka=t}return Ka}function z0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function ey(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=z0((l[Bt]||null).action),g=r.submitter;g&&(e=(e=g[Bt]||null)?z0(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new wl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ka!==0){var I=new FormData(l,g);Cf(i,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(l,g),Cf(i,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var yd=0;yd<Yc.length;yd++){var Md=Yc[yd],ny=Md.toLowerCase(),iy=Md[0].toUpperCase()+Md.slice(1);Ri(ny,"on"+iy)}Ri(om,"onAnimationEnd"),Ri(lm,"onAnimationIteration"),Ri(um,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(dx,"onTransitionRun"),Ri(hx,"onTransitionStart"),Ri(px,"onTransitionCancel"),Ri(cm,"onTransitionEnd"),vn("onMouseEnter",["mouseout","mouseover"]),vn("onMouseLeave",["mouseout","mouseover"]),vn("onPointerEnter",["pointerout","pointerover"]),vn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ay=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function P0(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],I=E.instance,j=E.currentTarget;if(E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(st){Nl(st)}l.currentTarget=null,c=I}else for(g=0;g<r.length;g++){if(E=r[g],I=E.instance,j=E.currentTarget,E=E.listener,I!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(st){Nl(st)}l.currentTarget=null,c=I}}}}function ye(t,e){var i=e[oe];i===void 0&&(i=e[oe]=new Set);var r=t+"__bubble";i.has(r)||(I0(e,t,2,!1),i.add(r))}function Ed(t,e,i){var r=0;e&&(r|=4),I0(i,t,r,e)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Td(t){if(!t[Du]){t[Du]=!0,Ua.forEach(function(i){i!=="selectionchange"&&(ay.has(i)||Ed(i,!1,t),Ed(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Du]||(e[Du]=!0,Ed("selectionchange",!1,e))}}function I0(t,e,i,r){switch(A_(e)){case 2:var l=Qy;break;case 8:l=Ky;break;default:l=kd}i=l.bind(null,e,i,t),l=void 0,!Uc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function bd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Kt(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Ip(function(){var j=c,st=wc(i),gt=[];t:{var Y=fm.get(t);if(Y!==void 0){var nt=wl,It=t;switch(t){case"keypress":if(Rl(i)===0)break t;case"keydown":case"keyup":nt=VS;break;case"focusin":It="focus",nt=zc;break;case"focusout":It="blur",nt=zc;break;case"beforeblur":case"afterblur":nt=zc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Hp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=DS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=WS;break;case om:case lm:case um:nt=LS;break;case cm:nt=jS;break;case"scroll":case"scrollend":nt=CS;break;case"wheel":nt=KS;break;case"copy":case"cut":case"paste":nt=zS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Vp;break;case"submit":nt=YS;break;case"toggle":case"beforetoggle":nt=$S}var Zt=(e&4)!==0,fe=!Zt&&(t==="scroll"||t==="scrollend"),Z=Zt?Y!==null?Y+"Capture":null:Y;Zt=[];for(var X=j,$;X!==null;){var ht=X;if($=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||$===null||Z===null||(ht=_o(X,Z),ht!=null&&Zt.push(Qo(X,ht,$))),fe)break;X=X.return}0<Zt.length&&(Y=new nt(Y,It,null,i,st),gt.push({event:Y,listeners:Zt}))}}if((e&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",nt&&i!==Cc&&(It=i.relatedTarget||i.fromElement)&&(Kt(It)||It[ae]))break t;(Y||nt)&&(It=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,Y?(nt=i.relatedTarget||i.toElement,Y=j,nt=nt?Kt(nt):null,nt!==null&&(fe=f(nt),Zt=nt.tag,nt!==fe||Zt!==5&&Zt!==27&&Zt!==6)&&(nt=null)):(Y=null,nt=j),Y!==nt&&(Zt=Hp,ht="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Vp,ht="onPointerLeave",Z="onPointerEnter",X="pointer"),fe=Y==null?It:Me(Y),$=nt==null?It:Me(nt),It=new Zt(ht,X+"leave",Y,i,st),It.target=fe,It.relatedTarget=$,ht=null,Kt(st)===j&&(Zt=new Zt(Z,X+"enter",nt,i,st),Zt.target=$,Zt.relatedTarget=fe,ht=Zt),fe=ht,Zt=Y&&nt?H(Y,nt,ry):null,Y!==null&&B0(gt,It,Y,Zt,!1),nt!==null&&fe!==null&&B0(gt,fe,nt,Zt,!0)))}t:{if(Y=j?Me(j):window,nt=Y.nodeName&&Y.nodeName.toLowerCase(),nt==="select"||nt==="input"&&Y.type==="file")var qt=Qp;else if(Zp(Y))if(Kp)qt=ux;else{qt=ox;var Te=sx}else nt=Y.nodeName,!nt||nt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&Rc(j.elementType)&&(qt=Qp):qt=lx;if(qt&&(qt=qt(t,j))){jp(gt,qt,i,st);break t}Te&&Te(t,Y,j)}switch(Te=j?Me(j):window,t){case"focusin":(Zp(Te)||Te.contentEditable==="true")&&(rs=Te,Vc=j,bo=null);break;case"focusout":bo=Vc=rs=null;break;case"mousedown":Xc=!0;break;case"contextmenu":case"mouseup":case"dragend":Xc=!1,rm(gt,i,st);break;case"selectionchange":if(fx)break;case"keydown":case"keyup":rm(gt,i,st)}var Jt;if(Ic)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else as?qp(t,i)&&(se="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(se="onCompositionStart");se&&(Xp&&i.locale!=="ko"&&(as||se!=="onCompositionStart"?se==="onCompositionEnd"&&as&&(Jt=Bp()):(Na=st,Nc="value"in Na?Na.value:Na.textContent,as=!0)),Te=Uu(j,se),0<Te.length&&(se=new Gp(se,t,null,i,st),gt.push({event:se,listeners:Te}),Jt?se.data=Jt:(Jt=Wp(i),Jt!==null&&(se.data=Jt)))),(Jt=ex?nx(t,i):ix(t,i))&&(se=Uu(j,"onBeforeInput"),0<se.length&&(Te=new Gp("onBeforeInput","beforeinput",null,i,st),gt.push({event:Te,listeners:se}),Te.data=Jt)),ey(gt,t,j,i,st)}P0(gt,e)})}function Qo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Uu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=_o(t,i),l!=null&&r.unshift(Qo(t,l,c)),l=_o(t,e),l!=null&&r.push(Qo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ry(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function B0(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,I=E.alternate,j=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||j===null||(I=j,l?(j=_o(i,c),j!=null&&g.unshift(Qo(i,j,I))):l||(j=_o(i,c),j!=null&&g.push(Qo(i,j,I)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var sy=/\r\n?/g,oy=/\u0000|\uFFFD/g;function F0(t){return(typeof t=="string"?t:""+t).replace(sy,`
`).replace(oy,"")}function H0(t,e){return e=F0(e),F0(t)===e}function Be(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||es(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&es(t,""+r);else return;break;case"className":Tl(t,"class",r);break;case"tabIndex":Tl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tl(t,i,r);break;case"style":zp(t,r,c);return;case"data":if(e!=="object"){Tl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Be(t,e,"name",l.name,l,null),Be(t,e,"formEncType",l.formEncType,l,null),Be(t,e,"formMethod",l.formMethod,l,null),Be(t,e,"formTarget",l.formTarget,l,null)):(Be(t,e,"encType",l.encType,l,null),Be(t,e,"method",l.method,l,null),Be(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Vi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),El(t,"popover",r);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":El(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=AS.get(i)||i,El(t,i,r);else return}Ue=!0}function Ad(t,e,i,r,l,c){switch(i){case"style":zp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")es(t,r);else if(typeof r=="number"||typeof r=="bigint")es(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Bt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ue=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):El(t,i,r)}return}Ue=!0}function Ln(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Be(t,e,c,g,i,null)}}l&&Be(t,e,"srcSet",i.srcSet,i,null),r&&Be(t,e,"src",i.src,i,null);return;case"input":ye("invalid",t);var E=c=g=l=null,I=null,j=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":g=st;break;case"checked":I=st;break;case"defaultChecked":j=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Be(t,e,r,st,i,null)}}Up(t,c,E,I,j,g,l,!1);return;case"select":ye("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Be(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?ts(t,!!r,e,!1):i!=null&&ts(t,!!r,i,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Be(t,e,g,E,i,null)}Lp(t,r,l,c);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(r=i[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,e,I,r,i,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<jo.length;r++)ye(jo[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in i)if(i.hasOwnProperty(j)&&(r=i[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Be(t,e,j,r,i,null)}return;default:if(Rc(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&Ad(t,e,st,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Be(t,e,E,r,i,null))}var ly={};function uy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,I=null,j=null,st=null;for(nt in i){var gt=i[nt];if(i.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":I=gt;default:r.hasOwnProperty(nt)||Be(t,e,nt,null,r,gt)}}for(var Y in r){var nt=r[Y];if(gt=i[Y],r.hasOwnProperty(Y)&&(nt!=null||gt!=null))switch(Y){case"type":nt!==gt&&(Ue=!0),c=nt;break;case"name":nt!==gt&&(Ue=!0),l=nt;break;case"checked":nt!==gt&&(Ue=!0),j=nt;break;case"defaultChecked":nt!==gt&&(Ue=!0),st=nt;break;case"value":nt!==gt&&(Ue=!0),g=nt;break;case"defaultValue":nt!==gt&&(Ue=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,e));break;default:nt!==gt&&Be(t,e,Y,nt,r,gt)}}bc(t,g,E,I,j,st,c,l);return;case"select":nt=g=E=Y=null;for(c in i)if(I=i[c],i.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":nt=I;default:r.hasOwnProperty(c)||Be(t,e,c,null,r,I)}for(l in r)if(c=r[l],I=i[l],r.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(Ue=!0),Y=c;break;case"defaultValue":c!==I&&(Ue=!0),E=c;break;case"multiple":c!==I&&(Ue=!0),g=c;default:c!==I&&Be(t,e,l,c,r,I)}e=E,i=g,r=nt,Y!=null?ts(t,!!i,Y,!1):!!r!=!!i&&(e!=null?ts(t,!!i,e,!0):ts(t,!!i,i?[]:"",!1));return;case"textarea":nt=Y=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Ue=!0),Y=l;break;case"defaultValue":l!==c&&(Ue=!0),nt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Be(t,e,g,l,r,c)}Np(t,Y,nt);return;case"option":for(var It in i)if(Y=i[It],i.hasOwnProperty(It)&&Y!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Be(t,e,It,null,r,Y)}for(I in r)if(Y=r[I],nt=i[I],r.hasOwnProperty(I)&&Y!==nt&&(Y!=null||nt!=null))switch(I){case"selected":Y!==nt&&(Ue=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Be(t,e,I,Y,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in i)Y=i[Zt],i.hasOwnProperty(Zt)&&Y!=null&&!r.hasOwnProperty(Zt)&&Be(t,e,Zt,null,r,Y);for(j in r)if(Y=r[j],nt=i[j],r.hasOwnProperty(j)&&Y!==nt&&(Y!=null||nt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,e));break;default:Be(t,e,j,Y,r,nt)}return;default:if(Rc(e)){for(var fe in i)Y=i[fe],i.hasOwnProperty(fe)&&Y!==void 0&&!r.hasOwnProperty(fe)&&Ad(t,e,fe,void 0,r,Y);for(st in r)Y=r[st],nt=i[st],!r.hasOwnProperty(st)||Y===nt||Y===void 0&&nt===void 0||Ad(t,e,st,Y,r,nt);return}}for(var Z in i)Y=i[Z],i.hasOwnProperty(Z)&&Y!=null&&!r.hasOwnProperty(Z)&&Be(t,e,Z,null,r,Y);for(gt in r)Y=r[gt],nt=i[gt],!r.hasOwnProperty(gt)||Y===nt||Y==null&&nt==null||Be(t,e,gt,Y,r,nt)}function G0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&G0(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var I=i[r],j=I.startTime;if(j>E)break;var st=I.transferSize,gt=I.initiatorType;st&&G0(gt)&&(I=I.responseEnd,g+=st*(I<E?1:(E-j)/(I-j)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rd=null,Cd=null;function Ko(t){return t.nodeType===9?t:t.ownerDocument}function V0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function X0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function k0(t,e,i,r){return i=Ko(i).createElement(t),i[Lt]=r,i[Bt]=e,Ln(i,t,e),Ke(i),i}function wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dd=null;function fy(){var t=window.event;return t&&t.type==="popstate"?t===Dd?!1:(Dd=t,!0):(Dd=null,!1)}var Ud=typeof setTimeout=="function"?setTimeout:void 0,dy=typeof clearTimeout=="function"?clearTimeout:void 0,Y0=typeof Promise=="function"?Promise:void 0,q0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ud,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Y0<"u"?function(t){return Y0.resolve(null).then(t).catch(py)}:Ud;function py(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function W0(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Bs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Fd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Fd(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[qe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&Fd(t.ownerDocument.body);i=l}while(i);Bs(e)}function Z0(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function j0(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function Q0(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function my(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Nd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return my(e,i,t)}function gy(t){return t.documentElement.clientHeight}function _y(t){this.addEventListener("load",t),this.addEventListener("error",t)}function vy(t,e,i,r,l,c,g,E,I){var j=e.nodeType===9?e:e.ownerDocument;try{var st=j.startViewTransition({update:function(){var Y=j.defaultView,nt=Y.navigation&&Y.navigation.transition,It=j.fonts.status;r();var Zt=[];if(It==="loaded"&&(gy(j),j.fonts.status==="loading"&&Zt.push(j.fonts.ready)),It=Zt.length,t!==null)for(var fe=t.suspenseyImages,Z=0,X=0;X<fe.length;X++){var $=fe[X];if(!$.complete){var ht=$.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<Y.innerHeight&&ht.left<Y.innerWidth){if(Z+=__($),Z>Ou){Zt.length=It;break}$=new Promise(_y.bind($)),Zt.push($)}}}if(0<Zt.length)return Y=Promise.race([Promise.all(Zt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(nt?Promise.allSettled([nt.finished,Y]):Y).then(c,c);if(l(),nt)return nt.finished.then(c,c);c()},types:i});j.__reactViewTransition=st;var gt=[];return st.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),nt=0;nt<Y.length;nt++){var It=Y[nt],Zt=It.effect,fe=Zt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){gt.push(It),It=Zt.getKeyframes();for(var Z=fe=void 0,X=!0,$=0;$<It.length;$++){var ht=It[$],qt=ht.width;if(fe===void 0)fe=qt;else if(fe!==qt){X=!1;break}if(qt=ht.height,Z===void 0)Z=qt;else if(Z!==qt){X=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}X&&fe!==void 0&&Z!==void 0&&(Zt.setKeyframes(It),X=getComputedStyle(Zt.target,Zt.pseudoElement),X.width!==fe||X.height!==Z)&&(X=It[0],X.width=fe,X.height=Z,X=It[It.length-1],X.width=fe,X.height=Z,Zt.setKeyframes(It))}}g()},function(Y){j.__reactViewTransition===st&&(j.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&I(Y)}finally{r(),l(),g()}}),st.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();j.__reactViewTransition===st&&(j.__reactViewTransition=null),E()}),st}catch{return r(),l(),g(),null}}function Pr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Pr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:P({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Pr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function K0(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if($0(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(I){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,I):e.handleEvent(I)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ns(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Sy,t,E,r)}this._eventListeners=c}};function Sy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ci.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=$0(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ns(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,xy,t,i,l),r.splice(e,1),c!==null&&c()}};function xy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ns(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function J0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function $0(t,e,i,r){if(t.length===0)return-1;r=J0(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&J0(c.optionsOrUseCapture)===r)return l}return-1}ci.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ns(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ci.prototype.focus=function(t){p(this._fragmentFiber.child,!0,t_,t,void 0,void 0)};function t_(t,e){return t.tag===6?!1:(t=y(t),Ny(t,e))}ci.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Ld,e,void 0,void 0);for(var i=e.length-1;0<=i&&!t_(e[i],t);i--);};function Ld(t,e){return e.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Ko(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,yy,t,void 0,void 0))};function yy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,My,t,void 0,void 0)};function My(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Ey,t,void 0,void 0);for(var i=e=0;i<Ni.length;i++){var r=Ni[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ni[e++]=r}Ni.length=e}};function Ey(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ni=[],Od=!1;function Ty(t,e,i){Ni.push({fragmentInstance:t,observer:e,instance:i}),Od||(Od=!0,Ly(function(){Od=!1;var r=Ni;Ni=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,by,t,void 0,void 0),t};function by(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Ld,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ay(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ay(t,e,i,r,l){var c=Kt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=H(i,c,V),e===null?e=!1:(p(e,!0,N,c,i),c=_,_=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=H(r,c,V),e===null?e=!1:(p(e,!0,D,c,r),c=_,L=_=null,e=c!==null)),e):!1}function e_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Ld,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),e_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),e_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ry(t,e){return t=y(t),n_(t,e),!1}function n_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function i_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<Ni.length;E++){var I=Ni[E];(I.fragmentInstance!==e||I.observer!==c||I.instance!==t)&&(Ni[g++]=I)}Ni.length=g,c.observe(t)}),n_(t,e))}function Cy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ns(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ty(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function zd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":zd(i),Se(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function wy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function Dy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Mi(t.nextSibling),t===null))return null;return t}function a_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Mi(t.nextSibling),t===null))return null;return t}function Pd(t){return t.data==="$?"||t.data==="$~"}function Id(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Uy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Mi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Bd=null;function r_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Mi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function s_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Ny(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Ly(t){q0(function(){q0(function(e){return t(e)})})}function o_(t,e,i){switch(e=Ko(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function l_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Be(t,e,r,null,ly,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Se(t)}function Fd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Se(t)}var Ei=new Map,u_=new Set;function Jo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var va=Ut.d;Ut.d={f:Oy,r:zy,D:Py,C:Iy,L:By,m:Fy,X:Gy,S:Hy,M:Vy};function Oy(){var t=va.f(),e=bu();return t||e}function zy(t){var e=Je(t);e!==null&&e.tag===5&&e.type==="form"?fg(e):va.r(t)}var Ls=typeof document>"u"?null:document;function c_(t,e,i){var r=Ls;if(r&&typeof e=="string"&&e){var l=mi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),u_.has(l)||(u_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Ln(e,"link",t),Ke(e),r.head.appendChild(e)))}}function Py(t){va.D(t),c_("dns-prefetch",t,null)}function Iy(t,e){va.C(t,e),c_("preconnect",t,e)}function By(t,e,i){va.L(t,e,i);var r=Ls;if(r&&t&&e){var l='link[rel="preload"][as="'+mi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+mi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+mi(i.imageSizes)+'"]')):l+='[href="'+mi(t)+'"]';var c=l;switch(e){case"style":c=Os(t);break;case"script":c=zs(t)}if(!(Ei.has(c)||(t=P({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Ei.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector($o(c))||e==="script"&&r.querySelector(tl(c))))){var g=r.createElement("link");Ln(g,"link",t),e==="style"&&(g[Ve]=!0,g.onload=g.onerror=function(){Pn(g)}),Ke(g),r.head.appendChild(g)}}}function Fy(t,e){va.m(t,e);var i=Ls;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+mi(r)+'"][href="'+mi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zs(t)}if(!Ei.has(c)&&(t=P({rel:"modulepreload",href:t},e),Ei.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(tl(c)))return}r=i.createElement("link"),Ln(r,"link",t),Ke(r),i.head.appendChild(r)}}}function Hy(t,e,i){va.S(t,e,i);var r=Ls;if(r&&t){var l=Mn(r).hoistableStyles,c=Os(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector($o(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Ei.get(c))&&Hd(t,i);var I=g=r.createElement("link");Ke(I),Ln(I,"link",t),I._p=new Promise(function(j,st){I.onload=j,I.onerror=st}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Nu(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function Gy(t,e){va.X(t,e);var i=Ls;if(i&&t){var r=Mn(i).hoistableScripts,l=zs(t),c=r.get(l);c||(c=i.querySelector(tl(l)),c||(t=P({src:t,async:!0},e),(e=Ei.get(l))&&Gd(t,e),c=i.createElement("script"),Ke(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Vy(t,e){va.M(t,e);var i=Ls;if(i&&t){var r=Mn(i).hoistableScripts,l=zs(t),c=r.get(l);c||(c=i.querySelector(tl(l)),c||(t=P({src:t,async:!0,type:"module"},e),(e=Ei.get(l))&&Gd(t,e),c=i.createElement("script"),Ke(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function f_(t,e,i,r){var l=(l=O.current)?Jo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Os(i.href),e=Mn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Os(i.href);var c=Mn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector($o(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ei.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ei.set(t,c)),Xy(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=zs(i),e=Mn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Os(t){return'href="'+mi(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function d_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function Xy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ve]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Ve]=!0,e.onload=e.onerror=Pn.bind(null,e),Ln(e,"link",i),Ke(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function zs(t){return'[src="'+mi(t)+'"]'}function tl(t){return"script[async]"+t}function h_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+mi(i.href)+'"]');if(r)return e.instance=r,Ke(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ke(r),Ln(r,"style",l),Nu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Os(i.href);var c=t.querySelector($o(l));if(c)return e.state.loading|=4,e.instance=c,Ke(c),c;r=d_(i),(l=Ei.get(l))&&Hd(r,l),c=(t.ownerDocument||t).createElement("link"),Ke(c);var g=c;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Ln(c,"link",r),e.state.loading|=4,Nu(c,i.precedence,t),e.instance=c;case"script":return c=zs(i.src),(l=t.querySelector(tl(c)))?(e.instance=l,Ke(l),l):(r=i,(l=Ei.get(c))&&(r=P({},i),Gd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ke(l),Ln(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Nu(r,i.precedence,t));return e.instance}function Nu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Hd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Gd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Lu=null;function p_(t,e,i){if(Lu===null){var r=new Map,l=Lu=new Map;l.set(i,r)}else l=Lu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[qe]||c[Lt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function Vd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function ky(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function m_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function g_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function __(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function v_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=__(e),t.suspenseyImages.push(e)),t=Wy.bind(t),e.decode().then(t,t))}function Yy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Os(r.href),c=e.querySelector($o(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=el.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ke(c);return}c=e.ownerDocument||e,r=d_(r),(l=Ei.get(l))&&Hd(r,l),c=c.createElement("link"),Ke(c);var g=c;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Ln(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=el.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ou=0;function qy(t,e){return t.stylesheets&&t.count===0&&Pu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ou===0&&(Ou=62500*cy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ou?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function S_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Pu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function el(){this.count--,S_(this)}function Wy(){this.imgCount--,S_(this)}var zu=null;function Pu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zu=new Map,e.forEach(Zy,t),zu=null,el.call(t))}function Zy(t,e){if(!(e.state.loading&4)){var i=zu.get(t);if(i)var r=i.get(null);else{i=new Map,zu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=el.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ps={$$typeof:et,Provider:null,Consumer:null,_currentValue:Ae,_currentValue2:Ae,_threadCount:0};function jy(t,e,i,r,l,c,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pi(0),this.hiddenUpdates=pi(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function x_(t,e,i,r,l,c,g,E,I,j,st,gt){return t=new jy(t,e,i,g,I,j,st,gt,E),e=1,c===!0&&(e|=24),c=Wn(3,null,null,e),t.current=c,c.stateNode=t,e=nf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},of(c),t}function y_(t){return t?(t=ls,t):ls}function M_(t,e,i,r,l,c){l=y_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ha(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ga(t,r,e),i!==null&&(Kn(i,t,e),No(i,t,e))}function E_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Xd(t,e){E_(t,e),(t=t.alternate)&&E_(t,e)}function T_(t){if(t.tag===13||t.tag===31){var e=Sr(t,67108864);e!==null&&Kn(e,t,67108864),Xd(t,67108864)}}function b_(t){if(t.tag===13||t.tag===31){var e=ui();e=ot(e);var i=Sr(t,e);i!==null&&Kn(i,t,e),Xd(t,e)}}var Is=!0;function Qy(t,e,i,r){var l=wt.T;wt.T=null;var c=Ut.p;try{Ut.p=2,kd(t,e,i,r)}finally{Ut.p=c,wt.T=l}}function Ky(t,e,i,r){var l=wt.T;wt.T=null;var c=Ut.p;try{Ut.p=8,kd(t,e,i,r)}finally{Ut.p=c,wt.T=l}}function kd(t,e,i,r){if(Is){var l=Yd(r);if(l===null)bd(t,e,r,Iu,i),R_(t,r);else if($y(l,t,e,i,r))r.stopPropagation();else if(R_(t,r),e&4&&-1<Jy.indexOf(t)){for(;l!==null;){var c=Je(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=ei(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-_n(g);E.entanglements[1]|=I,g&=~I}Ji(c),(Le&6)===0&&(Mu=F()+500,Zo(0))}}break;case 31:case 13:E=Sr(c,2),E!==null&&Kn(E,c,2),bu(),Xd(c,2)}if(c=Yd(r),c===null&&bd(t,e,r,Iu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else bd(t,e,r,null,i)}}function Yd(t){return t=wc(t),qd(t)}var Iu=null;function qd(t){if(Iu=null,t=Kt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Iu=t,null}function A_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case lt:return 2;case dt:return 8;case Dt:case Rt:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var Wd=!1,$a=null,tr=null,er=null,nl=new Map,il=new Map,nr=[],Jy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R_(t,e){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":nl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(e.pointerId)}}function al(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Je(e),e!==null&&T_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function $y(t,e,i,r,l){switch(e){case"focusin":return $a=al($a,t,e,i,r,l),!0;case"dragenter":return tr=al(tr,t,e,i,r,l),!0;case"mouseover":return er=al(er,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return nl.set(c,al(nl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,il.set(c,al(il.get(c)||null,t,e,i,r,l)),!0}return!1}function C_(t){var e=Kt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,bt(t.priority,function(){b_(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,bt(t.priority,function(){b_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Yd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Cc=r,i.target.dispatchEvent(r),Cc=null}else return e=Je(i),e!==null&&T_(e),t.blockedOn=i,!1;e.shift()}return!0}function w_(t,e,i){Bu(t)&&i.delete(e)}function tM(){Wd=!1,$a!==null&&Bu($a)&&($a=null),tr!==null&&Bu(tr)&&(tr=null),er!==null&&Bu(er)&&(er=null),nl.forEach(w_),il.forEach(w_)}function Fu(t,e){t.blockedOn===e&&(t.blockedOn=null,Wd||(Wd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,tM)))}var Hu=null;function D_(t){Hu!==t&&(Hu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Hu===t&&(Hu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(qd(r||i)===null)continue;break}var c=Je(i);c!==null&&(t.splice(e,3),e-=3,Cf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Bs(t){function e(I){return Fu(I,t)}$a!==null&&Fu($a,t),tr!==null&&Fu(tr,t),er!==null&&Fu(er,t),nl.forEach(e),il.forEach(e);for(var i=0;i<nr.length;i++){var r=nr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<nr.length&&(i=nr[0],i.blockedOn===null);)C_(i),i.blockedOn===null&&nr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[Bt]||null;if(typeof c=="function")g||D_(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Bt]||null)E=g.formAction;else if(qd(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),D_(i)}}}function U_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Zd(t){this._internalRoot=t}Gu.prototype.render=Zd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ui();M_(i,r,t,e,null,null)},Gu.prototype.unmount=Zd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;M_(t.current,2,null,t,null,null),bu(),e[ae]=null}};function Gu(t){this._internalRoot=t}Gu.prototype.unstable_scheduleHydration=function(t){if(t){var e=K();t={blockedOn:null,target:t,priority:e};for(var i=0;i<nr.length&&e!==0&&e<nr[i].priority;i++);nr.splice(i,0,t),i===0&&C_(t)}};var N_=n.version;if(N_!=="19.3.1")throw Error(s(527,N_,"19.3.1"));Ut.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(e),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var eM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vu.isDisabled&&Vu.supportsFiber)try{ve=Vu.inject(eM),Fe=Vu}catch{}}return sl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=yg,c=Mg,g=Eg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=x_(t,1,!1,null,null,i,r,null,l,c,g,U_),t[ae]=e.current,Td(t),new Zd(e)},sl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=yg,g=Mg,E=Eg,I=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),e=x_(t,1,!0,e,i??null,r,l,I,c,g,E,U_),e.context=y_(null),i=e.current,r=ui(),r=ot(r),l=Ha(r),l.callback=null,Ga(i,l,r),i=r,e.current.lanes=i,ia(e,i),Ji(e),t[ae]=e.current,Td(t),new Gu(e)},sl.version="19.3.1",sl}var V_;function fM(){if(V_)return Kd.exports;V_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Kd.exports=cM(),Kd.exports}var dM=fM();function X_(o){const n=window.innerWidth,a=window.innerHeight,s=n<760,u=s?n-24:n*.86,f=a*(s?.82:.84),h=Math.max(.25,o||1);let d=u,m=d/h;return m>f&&(m=f,d=m*h),{left:(n-d)/2,top:(a-m)/2,width:d,height:m}}function hM({selection:o,onCloseComplete:n}){const{photo:a,sourceRect:s}=o,u=Mt.useRef(null),f=Mt.useRef(null),h=Mt.useRef(null),d=Mt.useRef(null),m=Mt.useRef(document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:null),v=Mt.useRef(!1),[S,p]=Mt.useState(!1),[x,M]=Mt.useState(()=>X_(a.aspectRatio));Mt.useEffect(()=>{const T=()=>{v.current||M(X_(a.aspectRatio))};return window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[a.aspectRatio]),Mt.useEffect(()=>{let T=!0;p(!1);const y=new Image;return y.src=a.urls.full,y.onload=()=>{T&&p(!0)},()=>{T=!1}},[a.urls.full]),Mt.useEffect(()=>{const T=u.current,y=f.current;if(!T||!y)return;const _=s.left-x.left,L=s.top-x.top,N=s.width/Math.max(1,x.width),D=s.height/Math.max(1,x.height);T.style.transition="none",T.style.transformOrigin="top left",T.style.transform=`translate3d(${_}px, ${L}px, 0) scale(${N}, ${D})`,T.style.boxShadow="0 6px 18px -8px rgba(20, 18, 15, 0.08)",y.style.opacity="0";let V=0;const H=requestAnimationFrame(()=>{V=requestAnimationFrame(()=>{T.style.transition="transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms cubic-bezier(0.22, 1, 0.36, 1)",T.style.transform="translate3d(0px, 0px, 0) scale(1, 1)",T.style.boxShadow="0 36px 96px -18px rgba(0, 0, 0, 0.55)",y.style.transition="opacity 360ms ease",y.style.opacity="1"})});return()=>{cancelAnimationFrame(H),cancelAnimationFrame(V)}},[a.id]);const b=Mt.useCallback(()=>{if(v.current)return;v.current=!0;const T=u.current,y=f.current;if(!T||!y){n();return}const _=document.querySelector(`[data-photo-id="${a.id}"]`),L=_?_.getBoundingClientRect():s,N=L.left-x.left,D=L.top-x.top,V=L.width/Math.max(1,x.width),H=L.height/Math.max(1,x.height);T.style.transition="transform 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease",T.style.transformOrigin="top left",T.style.transform=`translate3d(${N}px, ${D}px, 0) scale(${V}, ${H})`,T.style.boxShadow="0 4px 12px -6px rgba(20, 18, 15, 0.06)",y.style.transition="opacity 320ms ease",y.style.opacity="0",d.current=window.setTimeout(()=>{d.current=null,n()},365)},[n,a.id,s,x]);return Mt.useEffect(()=>{const T=_=>{var L;_.key==="Escape"?(_.preventDefault(),b()):_.key==="Tab"&&(_.preventDefault(),(L=h.current)==null||L.focus({preventScroll:!0}))},y=_=>{_.preventDefault()};return window.addEventListener("keydown",T),window.addEventListener("wheel",y,{passive:!1}),window.addEventListener("touchmove",y,{passive:!1}),()=>{window.removeEventListener("keydown",T),window.removeEventListener("wheel",y),window.removeEventListener("touchmove",y)}},[b]),Mt.useEffect(()=>{var T;return(T=h.current)==null||T.focus({preventScroll:!0}),()=>{d.current!==null&&window.clearTimeout(d.current);const y=m.current,_=y!=null&&y.isConnected?y:document.querySelector(`[data-photo-id="${a.id}"]`);_==null||_.focus({preventScroll:!0})}},[a.id]),ue.jsxs("div",{onClick:b,style:{position:"fixed",inset:0,zIndex:50,cursor:"zoom-out"},"aria-modal":"true","aria-label":`${a.month} 月照片预览`,role:"dialog",children:[ue.jsx("div",{ref:f,style:{position:"absolute",inset:0,backgroundColor:"rgba(18, 17, 15, 0.76)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)"}}),ue.jsxs("div",{ref:u,style:{position:"absolute",left:x.left,top:x.top,width:x.width,height:x.height,backgroundColor:"var(--surface)",overflow:"hidden",willChange:"transform"},children:[ue.jsx("img",{src:a.urls.wall,alt:"",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",userSelect:"none"}}),ue.jsx("img",{src:a.urls.full,alt:`${a.month} 月照片`,draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",opacity:S?1:0,transition:"opacity 220ms ease",userSelect:"none"}})]}),ue.jsx("button",{ref:h,type:"button",autoFocus:!0,"aria-label":"关闭照片预览",title:"关闭照片预览",onClick:T=>{T.stopPropagation(),b()},style:{position:"absolute",top:"calc(env(safe-area-inset-top, 0px) + 14px)",right:14,zIndex:2,width:44,height:44,display:"grid",placeItems:"center",borderRadius:"50%",border:"1px solid rgba(245, 244, 240, 0.24)",backgroundColor:"rgba(26, 25, 24, 0.42)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",color:"#F5F4F0"},children:ue.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:ue.jsx("path",{d:"M4 4L14 14M14 4L4 14",stroke:"currentColor",strokeWidth:"1.2"})})})]})}const pM=3;function _c(o,n,a){return Math.min(a,Math.max(n,o))}function mM(o,n){if(n.length<=1||o<=n[0].y)return 0;for(let a=0;a<n.length-1;a+=1){const s=n[a],u=n[a+1];if(u.y<=s.y||o>u.y)continue;const f=(o-s.y)/(u.y-s.y);return _c((a+f)/(n.length-1),0,1)}return 1}function gM(o,n){if(n.length===0)return 0;if(n.length===1)return n[0].y;const a=_c(o,0,1)*(n.length-1),s=Math.min(n.length-2,Math.floor(a)),u=a-s,f=n[s],h=n[s+1];return f.y+(h.y-f.y)*u}function _M(o,n,a){const[s,u]=Mt.useState(!1),[f,h]=Mt.useState(null),d=Mt.useRef(null),m=Mt.useRef(!1),v=Mt.useCallback(y=>{if(!o||y.button!==0)return;const _=y.currentTarget,L=_.closest("nav"),N=n();if(!L||N.length<2)return;window.scrollTo({top:window.scrollY,behavior:"auto"});const D=L.getBoundingClientRect(),V=_.getBoundingClientRect(),H=V.top+V.height/2,P=Math.min(0,D.top+V.height/2-H),B=Math.max(0,D.bottom-V.height/2-H),U=mM(window.scrollY,N),C=V.left+V.width/2,z=Math.max(V.width,V.height);d.current={pointerId:y.pointerId,startY:y.clientY,startProgress:U,stops:N,minOffset:P,maxOffset:B,upRatio:P<0?U/-P:0,downRatio:B>0?(1-U)/B:0,centerX:C,startCenterY:H,size:z,moved:!1},_.setPointerCapture(y.pointerId),h({centerX:C,centerY:H,size:z,month:null}),u(!0)},[o,n]),S=Mt.useCallback(y=>{const _=d.current;if(!_||_.pointerId!==y.pointerId)return;const L=y.clientY-_.startY;if(!_.moved&&Math.abs(L)<pM)return;y.preventDefault(),_.moved=!0;const N=_c(L,_.minOffset,_.maxOffset),D=N>=0?_.downRatio:_.upRatio,V=_c(_.startProgress+N*D,0,1),H=D>0?(V-_.startProgress)/D:0,P=gM(V,_.stops),B=window.scrollY;window.scrollTo({top:P,behavior:"auto"});const U=window.scrollY,C=U>=B?1:-1;h({centerX:_.centerX,centerY:_.startCenterY+H,size:_.size,month:a(U,C)})},[a]),p=Mt.useCallback(y=>{const _=d.current;!_||y&&_.pointerId!==y.pointerId||(d.current=null,u(!1),h(null),_.moved&&(m.current=!0,window.setTimeout(()=>{m.current=!1},140)))},[]),x=Mt.useCallback(y=>p(y),[p]),M=Mt.useCallback(y=>p(y),[p]),b=Mt.useCallback(()=>p(null),[p]),T=Mt.useCallback(()=>m.current?(m.current=!1,!0):!1,[]);return Mt.useEffect(()=>{const y=()=>M(null);return window.addEventListener("pointermove",S,{passive:!1}),window.addEventListener("pointerup",x),window.addEventListener("pointercancel",M),window.addEventListener("blur",y),()=>{window.removeEventListener("pointermove",S),window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",M),window.removeEventListener("blur",y)}},[M,S,x]),Mt.useEffect(()=>{o||b()},[b,o]),Mt.useEffect(()=>{if(!o)return;const y=()=>{var _;(_=d.current)!=null&&_.moved&&b()};return window.addEventListener("wheel",y,{passive:!0}),()=>window.removeEventListener("wheel",y)},[b,o]),Mt.useEffect(()=>()=>{d.current=null},[]),{dragging:s,position:f,cancel:b,onPointerDown:v,onPointerMove:S,onPointerUp:x,onPointerCancel:M,consumeClickSuppression:T}}const vM="./music/blood-orange-essex-honey.mp3",SM=15e3;function xM(){const o=Mt.useRef(null),n=Mt.useRef(null),a=Mt.useRef(null),s=Mt.useRef(!1),u=Mt.useRef(async()=>{}),[f,h]=Mt.useState(!1),[d,m]=Mt.useState(!1),[v,S]=Mt.useState(null),p=Mt.useCallback(()=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),S(null)},[]),x=Mt.useCallback((_,L=!1)=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),S(_),L||(n.current=window.setTimeout(()=>{S(null),n.current=null},3200))},[]),M=Mt.useCallback(()=>{var _;(_=a.current)==null||_.call(a)},[]),b=Mt.useCallback(()=>{M();const _=()=>{M(),u.current(!1)},L=()=>{document.removeEventListener("pointerdown",_,!0),document.removeEventListener("keydown",_,!0),a.current===L&&(a.current=null)};document.addEventListener("pointerdown",_,!0),document.addEventListener("keydown",_,!0),a.current=L},[M]);Mt.useEffect(()=>{let _=!0;const L=new Audio(vM);L.loop=!0,L.preload="none",o.current=L;const N=()=>{_&&(h(!0),p(),M())},D=()=>{_&&h(!1)},V=()=>{_&&(s.current=!1,m(!1),h(!1),x("音乐加载失败，请点击播放按钮重试"))};return L.addEventListener("play",N),L.addEventListener("pause",D),L.addEventListener("error",V),()=>{_=!1,L.pause(),L.removeEventListener("play",N),L.removeEventListener("pause",D),L.removeEventListener("error",V),o.current=null}},[M,p,x]),Mt.useEffect(()=>()=>{n.current!==null&&window.clearTimeout(n.current),M()},[M]);const T=Mt.useCallback(async(_=!1)=>{const L=o.current;if(!L||!L.paused||s.current)return;s.current=!0,m(!0),p(),M();let N=null;try{L.error&&L.load(),await Promise.race([L.play(),new Promise((D,V)=>{N=window.setTimeout(()=>{V(new DOMException("Audio playback timed out","TimeoutError"))},SM)})])}catch(D){const V=D instanceof DOMException?D.name:"",H=V==="NotAllowedError";H&&_?(b(),x("点击页面任意位置开启音乐",!0)):V==="TimeoutError"?(L.pause(),L.load(),x("音乐加载超时，请再点一次播放")):x(H?"浏览器暂未允许播放，请再点一次":"音乐暂时无法播放，请点击播放按钮重试")}finally{N!==null&&window.clearTimeout(N),s.current=!1,m(!1)}},[b,M,p,x]);u.current=T;const y=Mt.useCallback(async()=>{const _=o.current;if(_&&!_.paused){_.pause();return}await T()},[T]);return{isPlaying:f,isLoading:d,notice:v,play:T,toggle:y}}function yM({mode:o,isLocal:n,months:a,activeMonth:s,onSelectMonth:u,getMonthStops:f,getMonthAtScroll:h,onFold:d,onOpenUpload:m,hasZoomedPhoto:v,registerMusicAutoPlay:S}){const p=o==="wall",x=o==="sphere",[M,b]=Mt.useState(()=>window.matchMedia("(max-width: 759px)").matches),T=_M(p&&!v,f,h),y=xM(),_=T.position?T.position.month??s:null;return Mt.useEffect(()=>(S(()=>y.play(!0)),()=>S(null)),[y.play,S]),Mt.useEffect(()=>{const L=window.matchMedia("(max-width: 759px)"),N=()=>b(L.matches);return L.addEventListener("change",N),()=>L.removeEventListener("change",N)},[]),ue.jsxs(ue.Fragment,{children:[ue.jsx("div",{inert:!p||v,"aria-hidden":!p||v,style:{position:"fixed",display:M?"none":"block",top:M?"calc(env(safe-area-inset-top, 0px) + 12px)":28,left:M?12:"clamp(22px, 4vw, 56px)",zIndex:30,pointerEvents:p&&!v?"auto":"none",opacity:p&&!v?1:0,transform:p?"translateY(0)":"translateY(-6px)",transition:"opacity 360ms ease, transform 360ms ease"},children:ue.jsx("button",{type:"button",onClick:d,title:"收拢回球体","aria-label":"收拢回球体",style:{minWidth:44,minHeight:44,fontFamily:"var(--font-serif)",fontSize:M?20:"clamp(22px, 2.2vw, 28px)",fontWeight:300,letterSpacing:M?"0.16em":"0.2em",color:"var(--ink)",lineHeight:1,textAlign:"left",padding:0},children:"2026"})}),ue.jsxs("div",{inert:v||!x&&!p,"aria-hidden":v||!x&&!p,style:{position:"fixed",top:M?"calc(env(safe-area-inset-top, 0px) + 12px)":26,right:M?12:"clamp(22px, 4vw, 56px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:M?8:10,opacity:v?0:1,pointerEvents:v?"none":"auto",transition:"opacity 260ms ease"},children:[p&&ue.jsx("button",{type:"button",onClick:d,title:"收拢回球体","aria-label":"收拢回球体",style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:"1px solid var(--hairline)",backgroundColor:"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",transition:"border-color 220ms ease, transform 220ms ease"},children:ue.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[ue.jsx("circle",{cx:"8",cy:"8",r:"5.5",stroke:"currentColor",strokeWidth:"1"}),ue.jsx("ellipse",{cx:"8",cy:"8",rx:"7",ry:"2.4",transform:"rotate(-18 8 8)",stroke:"currentColor",strokeWidth:"0.85",strokeOpacity:"0.6"})]})}),(x||p)&&ue.jsx("button",{type:"button","data-music-control":!0,"data-playing":y.isPlaying?"true":"false",onClick:()=>void y.toggle(),disabled:y.isLoading,title:y.isPlaying?"暂停音乐":"播放音乐","aria-label":y.isPlaying?"暂停音乐":"播放音乐","aria-pressed":y.isPlaying,style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:y.isPlaying?"1px solid rgba(26, 25, 24, 0.2)":"1px solid var(--hairline)",backgroundColor:y.isPlaying?"rgba(234, 232, 225, 0.94)":"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",color:"var(--ink)",opacity:y.isLoading?.55:1,cursor:y.isLoading?"wait":"pointer",transition:"border-color 220ms ease, background-color 220ms ease, opacity 220ms ease"},children:ue.jsx("svg",{width:"15",height:"15",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:y.isPlaying?ue.jsx("path",{d:"M5.25 3.5V12.5M10.75 3.5V12.5",stroke:"currentColor",strokeWidth:"1.4"}):ue.jsx("path",{d:"M5.25 3.4L12 8L5.25 12.6V3.4Z",fill:"currentColor"})})}),n&&(x||p)&&ue.jsx("button",{type:"button",onClick:m,title:"添加新照片","aria-label":"添加新照片",style:{width:M?44:34,height:M?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:"1px solid var(--hairline)",backgroundColor:"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",color:"var(--ink)",transition:"border-color 220ms ease, transform 220ms ease"},children:ue.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:ue.jsx("path",{d:"M7 1.5V12.5M1.5 7H12.5",stroke:"currentColor",strokeWidth:"1.05"})})}),y.notice&&(x||p)&&ue.jsx("span",{role:"status",style:{position:"absolute",top:"calc(100% + 10px)",right:0,width:"max-content",maxWidth:"min(270px, calc(100vw - 32px))",padding:"8px 12px",border:"1px solid var(--hairline)",borderRadius:6,backgroundColor:"rgba(245, 244, 240, 0.96)",color:"var(--ink)",fontSize:12,lineHeight:1.5,textAlign:"right",pointerEvents:"none"},children:y.notice})]}),ue.jsx("div",{style:{position:"fixed",bottom:M?"calc(env(safe-area-inset-bottom, 0px) + 22px)":26,left:"50%",transform:"translateX(-50%)",zIndex:20,pointerEvents:"none",opacity:x?1:0,transition:"opacity 300ms ease"},children:ue.jsx("span",{className:"whisper-cue",style:{display:"block",fontSize:12,letterSpacing:M?"0.12em":"0.24em",textTransform:"uppercase",color:M?"var(--ink)":"var(--muted)",fontWeight:M?400:300,whiteSpace:"nowrap"},children:M?"轻触或上滑展开":"click or scroll"})}),ue.jsx("nav",{inert:!p||v,"aria-hidden":!p||v,"aria-label":"月份导航",style:{position:"fixed",top:M?"50svh":"50%",left:M?6:"clamp(18px, 4vw, 52px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:M?0:4,padding:M?"2px":"10px 6px",borderRadius:999,border:"1px solid rgba(26, 25, 24, 0.18)",backgroundColor:"rgba(234, 232, 225, 0.98)",boxShadow:"0 4px 18px rgba(45, 40, 32, 0.10)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",opacity:p&&!v?1:0,transform:p?"translateY(-50%)":"translateY(calc(-50% + 8px))",pointerEvents:p&&!v?"auto":"none",transition:"opacity 360ms ease, transform 360ms ease",maxHeight:M?"calc(100svh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))":"calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))",overflowX:"hidden",overflowY:"hidden"},children:a.map(L=>{const N=s===L,D=N&&!T.dragging;return ue.jsx("button",{type:"button","data-month":L,"aria-current":N?"location":void 0,title:N?"按住拖动以滚动页面":`跳转到 ${L} 月`,onPointerDown:V=>{N&&T.onPointerDown(V)},onClick:()=>{T.consumeClickSuppression()||(T.cancel(),u(L))},style:{flexShrink:0,cursor:T.dragging&&N?"grabbing":N?"grab":"pointer",touchAction:N?"none":"auto",userSelect:"none",display:"grid",placeItems:"center",width:M?44:32,height:M?44:32,padding:0,border:0,borderRadius:"50%",background:D?"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)":"transparent",boxShadow:D?"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)":"none",backdropFilter:D?"blur(5px) saturate(108%) contrast(104%)":"none",WebkitBackdropFilter:D?"blur(5px) saturate(108%) contrast(104%)":"none",transform:D?`scale(${M?1.04:1.16})`:"scale(1)",fontSize:M?12:11,letterSpacing:"0.1em",color:N?"var(--ink)":"#625E58",opacity:T.dragging&&N?0:1,fontWeight:400,transition:T.dragging?"none":"color 200ms ease, background 200ms ease, box-shadow 200ms ease, transform 220ms ease"},children:L},L)})}),p&&!v&&T.position&&_&&ue.jsx("div",{"aria-hidden":"true","data-lens-drag":!0,style:{position:"fixed",left:T.position.centerX,top:T.position.centerY,zIndex:31,width:T.position.size,height:T.position.size,transform:"translate(-50%, -50%)",display:"grid",placeItems:"center",borderRadius:"50%",background:"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)",boxShadow:"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)",backdropFilter:"blur(5px) saturate(108%) contrast(104%)",WebkitBackdropFilter:"blur(5px) saturate(108%) contrast(104%)",color:"var(--ink)",fontSize:M?12:11,letterSpacing:"0.1em",lineHeight:1,userSelect:"none",pointerEvents:"none"},children:_})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vp="172",MM=0,k_=1,EM=2,kv=1,TM=2,Ta=3,pr=0,$n=1,ta=2,dr=0,no=1,Y_=2,q_=3,W_=4,bM=5,Yr=100,AM=101,RM=102,CM=103,wM=104,DM=200,UM=201,NM=202,LM=203,Uh=204,Nh=205,OM=206,zM=207,PM=208,IM=209,BM=210,FM=211,HM=212,GM=213,VM=214,Lh=0,Oh=1,zh=2,ro=3,Ph=4,Ih=5,Bh=6,Fh=7,Yv=0,XM=1,kM=2,hr=0,YM=1,qM=2,WM=3,ZM=4,jM=5,QM=6,KM=7,qv=300,so=301,oo=302,Hh=303,Gh=304,yc=306,Vh=1e3,Wr=1001,Xh=1002,Fi=1003,JM=1004,Xu=1005,Ii=1006,eh=1007,fr=1008,Ca=1009,Wv=1010,Zv=1011,gl=1012,Sp=1013,jr=1014,ba=1015,vl=1016,xp=1017,yp=1018,lo=1020,jv=35902,Qv=1021,Kv=1022,Bi=1023,Jv=1024,$v=1025,io=1026,uo=1027,tS=1028,Mp=1029,eS=1030,Ep=1031,Tp=1033,cc=33776,fc=33777,dc=33778,hc=33779,kh=35840,Yh=35841,qh=35842,Wh=35843,Zh=36196,jh=37492,Qh=37496,Kh=37808,Jh=37809,$h=37810,tp=37811,ep=37812,np=37813,ip=37814,ap=37815,rp=37816,sp=37817,op=37818,lp=37819,up=37820,cp=37821,pc=36492,fp=36494,dp=36495,nS=36283,hp=36284,pp=36285,mp=36286,$M=3200,tE=3201,eE=0,nE=1,cr="",Jn="srgb",co="srgb-linear",vc="linear",Ge="srgb",Fs=7680,Z_=519,iE=512,aE=513,rE=514,iS=515,sE=516,oE=517,lE=518,uE=519,j_=35044,Q_="300 es",Aa=2e3,Sc=2001;class ho{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){if(this._listeners===void 0)return!1;const s=this._listeners;return s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){if(this._listeners===void 0)return;const u=this._listeners[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const s=this._listeners[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let K_=1234567;const hl=Math.PI/180,_l=180/Math.PI;function po(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[n&255]+Bn[n>>8&255]+"-"+Bn[n>>16&15|64]+Bn[n>>24&255]+"-"+Bn[a&63|128]+Bn[a>>8&255]+"-"+Bn[a>>16&255]+Bn[a>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function be(o,n,a){return Math.max(n,Math.min(a,o))}function bp(o,n){return(o%n+n)%n}function cE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function fE(o,n,a){return o!==n?(a-o)/(n-o):0}function pl(o,n,a){return(1-a)*o+a*n}function dE(o,n,a,s){return pl(o,n,1-Math.exp(-a*s))}function hE(o,n=1){return n-Math.abs(bp(o,n*2)-n)}function pE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function mE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function gE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function _E(o,n){return o+Math.random()*(n-o)}function vE(o){return o*(.5-Math.random())}function SE(o){o!==void 0&&(K_=o);let n=K_+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function xE(o){return o*hl}function yE(o){return o*_l}function ME(o){return(o&o-1)===0&&o!==0}function EE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function TE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function bE(o,n,a,s,u){const f=Math.cos,h=Math.sin,d=f(a/2),m=h(a/2),v=f((n+s)/2),S=h((n+s)/2),p=f((n-s)/2),x=h((n-s)/2),M=f((s-n)/2),b=h((s-n)/2);switch(u){case"XYX":o.set(d*S,m*p,m*x,d*v);break;case"YZY":o.set(m*x,d*S,m*p,d*v);break;case"ZXZ":o.set(m*p,m*x,d*S,d*v);break;case"XZX":o.set(d*S,m*b,m*M,d*v);break;case"YXY":o.set(m*M,d*S,m*b,d*v);break;case"ZYZ":o.set(m*b,m*M,d*S,d*v);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function $s(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function kn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ml={DEG2RAD:hl,RAD2DEG:_l,generateUUID:po,clamp:be,euclideanModulo:bp,mapLinear:cE,inverseLerp:fE,lerp:pl,damp:dE,pingpong:hE,smoothstep:pE,smootherstep:mE,randInt:gE,randFloat:_E,randFloatSpread:vE,seededRandom:SE,degToRad:xE,radToDeg:yE,isPowerOfTwo:ME,ceilPowerOfTwo:EE,floorPowerOfTwo:TE,setQuaternionFromProperEuler:bE,normalize:kn,denormalize:$s};class Ye{constructor(n=0,a=0){Ye.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(n,a,s,u,f,h,d,m,v){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,v)}set(n,a,s,u,f,h,d,m,v){const S=this.elements;return S[0]=n,S[1]=u,S[2]=d,S[3]=a,S[4]=f,S[5]=m,S[6]=s,S[7]=h,S[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],m=s[6],v=s[1],S=s[4],p=s[7],x=s[2],M=s[5],b=s[8],T=u[0],y=u[3],_=u[6],L=u[1],N=u[4],D=u[7],V=u[2],H=u[5],P=u[8];return f[0]=h*T+d*L+m*V,f[3]=h*y+d*N+m*H,f[6]=h*_+d*D+m*P,f[1]=v*T+S*L+p*V,f[4]=v*y+S*N+p*H,f[7]=v*_+S*D+p*P,f[2]=x*T+M*L+b*V,f[5]=x*y+M*N+b*H,f[8]=x*_+M*D+b*P,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],v=n[7],S=n[8];return a*h*S-a*d*v-s*f*S+s*d*m+u*f*v-u*h*m}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],v=n[7],S=n[8],p=S*h-d*v,x=d*m-S*f,M=v*f-h*m,b=a*p+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return n[0]=p*T,n[1]=(u*v-S*s)*T,n[2]=(d*s-u*h)*T,n[3]=x*T,n[4]=(S*a-u*m)*T,n[5]=(u*f-d*a)*T,n[6]=M*T,n[7]=(s*m-v*a)*T,n[8]=(h*a-s*f)*T,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const m=Math.cos(f),v=Math.sin(f);return this.set(s*m,s*v,-s*(m*h+v*d)+h+n,-u*v,u*m,-u*(-v*h+m*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(nh.makeScale(n,a)),this}rotate(n){return this.premultiply(nh.makeRotation(-n)),this}translate(n,a){return this.premultiply(nh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const nh=new pe;function aS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function AE(){const o=xc("canvas");return o.style.display="block",o}const J_={};function to(o){o in J_||(J_[o]=!0,console.warn(o))}function RE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function CE(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function wE(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const $_=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tv=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function DE(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ge&&(u.r=Ra(u.r),u.g=Ra(u.g),u.b=Ra(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(u.r=ao(u.r),u.g=ao(u.g),u.b=ao(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===cr?vc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[co]:{primaries:n,whitePoint:s,transfer:vc,toXYZ:$_,fromXYZ:tv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:n,whitePoint:s,transfer:Ge,toXYZ:$_,fromXYZ:tv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),o}const Ne=DE();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hs;class UE{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{Hs===void 0&&(Hs=xc("canvas")),Hs.width=n.width,Hs.height=n.height;const s=Hs.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=Hs}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",n),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=xc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ra(a[s]/255)*255):a[s]=Ra(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let NE=0;class rS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=po(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(ih(u[h].image)):f.push(ih(u[h]))}else f=ih(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function ih(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?UE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let LE=0;class qn extends ho{constructor(n=qn.DEFAULT_IMAGE,a=qn.DEFAULT_MAPPING,s=Wr,u=Wr,f=Ii,h=fr,d=Bi,m=Ca,v=qn.DEFAULT_ANISOTROPY,S=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=po(),this.name="",this.source=new rS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==qv)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Vh:n.x=n.x-Math.floor(n.x);break;case Wr:n.x=n.x<0?0:1;break;case Xh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Vh:n.y=n.y-Math.floor(n.y);break;case Wr:n.y=n.y<0?0:1;break;case Xh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=qv;qn.DEFAULT_ANISOTROPY=1;class un{constructor(n=0,a=0,s=0,u=1){un.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const m=n.elements,v=m[0],S=m[4],p=m[8],x=m[1],M=m[5],b=m[9],T=m[2],y=m[6],_=m[10];if(Math.abs(S-x)<.01&&Math.abs(p-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(S+x)<.1&&Math.abs(p+T)<.1&&Math.abs(b+y)<.1&&Math.abs(v+M+_-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const N=(v+1)/2,D=(M+1)/2,V=(_+1)/2,H=(S+x)/4,P=(p+T)/4,B=(b+y)/4;return N>D&&N>V?N<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(N),u=H/s,f=P/s):D>V?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=H/u,f=B/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=P/f,u=B/f),this.set(s,u,f,a),this}let L=Math.sqrt((y-b)*(y-b)+(p-T)*(p-T)+(x-S)*(x-S));return Math.abs(L)<.001&&(L=1),this.x=(y-b)/L,this.y=(p-T)/L,this.z=(x-S)/L,this.w=Math.acos((v+M+_-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this.w=be(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this.w=be(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class OE extends ho{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new un(0,0,n,a),this.scissorTest=!1,this.viewport=new un(0,0,n,a);const u={width:n,height:a,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new qn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let s=0,u=n.textures.length;s<u;s++)this.textures[s]=n.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const a=Object.assign({},n.texture.image);return this.texture.source=new rS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends OE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class sS extends qn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class zE extends qn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let m=s[u+0],v=s[u+1],S=s[u+2],p=s[u+3];const x=f[h+0],M=f[h+1],b=f[h+2],T=f[h+3];if(d===0){n[a+0]=m,n[a+1]=v,n[a+2]=S,n[a+3]=p;return}if(d===1){n[a+0]=x,n[a+1]=M,n[a+2]=b,n[a+3]=T;return}if(p!==T||m!==x||v!==M||S!==b){let y=1-d;const _=m*x+v*M+S*b+p*T,L=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const V=Math.sqrt(N),H=Math.atan2(V,_*L);y=Math.sin(y*H)/V,d=Math.sin(d*H)/V}const D=d*L;if(m=m*y+x*D,v=v*y+M*D,S=S*y+b*D,p=p*y+T*D,y===1-d){const V=1/Math.sqrt(m*m+v*v+S*S+p*p);m*=V,v*=V,S*=V,p*=V}}n[a]=m,n[a+1]=v,n[a+2]=S,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],m=s[u+1],v=s[u+2],S=s[u+3],p=f[h],x=f[h+1],M=f[h+2],b=f[h+3];return n[a]=d*b+S*p+m*M-v*x,n[a+1]=m*b+S*x+v*p-d*M,n[a+2]=v*b+S*M+d*x-m*p,n[a+3]=S*b-d*p-m*x-v*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,m=Math.sin,v=d(s/2),S=d(u/2),p=d(f/2),x=m(s/2),M=m(u/2),b=m(f/2);switch(h){case"XYZ":this._x=x*S*p+v*M*b,this._y=v*M*p-x*S*b,this._z=v*S*b+x*M*p,this._w=v*S*p-x*M*b;break;case"YXZ":this._x=x*S*p+v*M*b,this._y=v*M*p-x*S*b,this._z=v*S*b-x*M*p,this._w=v*S*p+x*M*b;break;case"ZXY":this._x=x*S*p-v*M*b,this._y=v*M*p+x*S*b,this._z=v*S*b+x*M*p,this._w=v*S*p-x*M*b;break;case"ZYX":this._x=x*S*p-v*M*b,this._y=v*M*p+x*S*b,this._z=v*S*b-x*M*p,this._w=v*S*p+x*M*b;break;case"YZX":this._x=x*S*p+v*M*b,this._y=v*M*p+x*S*b,this._z=v*S*b-x*M*p,this._w=v*S*p-x*M*b;break;case"XZY":this._x=x*S*p-v*M*b,this._y=v*M*p-x*S*b,this._z=v*S*b+x*M*p,this._w=v*S*p+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],m=a[9],v=a[2],S=a[6],p=a[10],x=s+d+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(S-m)*M,this._y=(f-v)*M,this._z=(h-u)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(S-m)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+v)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-v)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(m+S)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-u)/M,this._x=(f+v)/M,this._y=(m+S)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(be(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,m=a._y,v=a._z,S=a._w;return this._x=s*S+h*d+u*v-f*m,this._y=u*S+h*m+f*d-s*v,this._z=f*S+h*v+s*m-u*d,this._w=h*S-s*d-u*m-f*v,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const v=Math.sqrt(m),S=Math.atan2(v,d),p=Math.sin((1-a)*S)/v,x=Math.sin(a*S)/v;return this._w=h*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ct{constructor(n=0,a=0,s=0){ct.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(ev.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(ev.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,m=n.w,v=2*(h*u-d*s),S=2*(d*a-f*u),p=2*(f*s-h*a);return this.x=a+m*v+h*p-d*S,this.y=s+m*S+d*v-f*p,this.z=u+m*p+f*S-h*v,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,m=a.z;return this.x=u*m-f*d,this.y=f*h-s*m,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return ah.copy(this).projectOnVector(n),this.sub(ah)}reflect(n){return this.sub(ah.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ah=new ct,ev=new Sl;class xl{constructor(n=new ct(1/0,1/0,1/0),a=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Li.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Li.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Li.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Li):Li.fromBufferAttribute(f,h),Li.applyMatrix4(n.matrixWorld),this.expandByPoint(Li);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),ku.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ku.copy(s.boundingBox)),ku.applyMatrix4(n.matrixWorld),this.union(ku)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Li),Li.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(ol),Yu.subVectors(this.max,ol),Gs.subVectors(n.a,ol),Vs.subVectors(n.b,ol),Xs.subVectors(n.c,ol),ar.subVectors(Vs,Gs),rr.subVectors(Xs,Vs),Ir.subVectors(Gs,Xs);let a=[0,-ar.z,ar.y,0,-rr.z,rr.y,0,-Ir.z,Ir.y,ar.z,0,-ar.x,rr.z,0,-rr.x,Ir.z,0,-Ir.x,-ar.y,ar.x,0,-rr.y,rr.x,0,-Ir.y,Ir.x,0];return!rh(a,Gs,Vs,Xs,Yu)||(a=[1,0,0,0,1,0,0,0,1],!rh(a,Gs,Vs,Xs,Yu))?!1:(qu.crossVectors(ar,rr),a=[qu.x,qu.y,qu.z],rh(a,Gs,Vs,Xs,Yu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Li).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Li).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Sa),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const Sa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Li=new ct,ku=new xl,Gs=new ct,Vs=new ct,Xs=new ct,ar=new ct,rr=new ct,Ir=new ct,ol=new ct,Yu=new ct,qu=new ct,Br=new ct;function rh(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Br.fromArray(o,f);const d=u.x*Math.abs(Br.x)+u.y*Math.abs(Br.y)+u.z*Math.abs(Br.z),m=n.dot(Br),v=a.dot(Br),S=s.dot(Br);if(Math.max(-Math.max(m,v,S),Math.min(m,v,S))>d)return!1}return!0}const PE=new xl,ll=new ct,sh=new ct;class Ap{constructor(n=new ct,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):PE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;ll.subVectors(n,this.center);const a=ll.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(ll,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(sh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(ll.copy(n.center).add(sh)),this.expandByPoint(ll.copy(n.center).sub(sh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new ct,oh=new ct,Wu=new ct,sr=new ct,lh=new ct,Zu=new ct,uh=new ct;class IE{constructor(n=new ct,a=new ct(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,xa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=xa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(xa.copy(this.origin).addScaledVector(this.direction,a),xa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){oh.copy(n).add(a).multiplyScalar(.5),Wu.copy(a).sub(n).normalize(),sr.copy(this.origin).sub(oh);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Wu),d=sr.dot(this.direction),m=-sr.dot(Wu),v=sr.lengthSq(),S=Math.abs(1-h*h);let p,x,M,b;if(S>0)if(p=h*m-d,x=h*d-m,b=f*S,p>=0)if(x>=-b)if(x<=b){const T=1/S;p*=T,x*=T,M=p*(p+h*x+2*d)+x*(h*p+x+2*m)+v}else x=f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+v;else x=-f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+v;else x<=-b?(p=Math.max(0,-(-h*f+d)),x=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+v):x<=b?(p=0,x=Math.min(Math.max(-f,-m),f),M=x*(x+2*m)+v):(p=Math.max(0,-(h*f+d)),x=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+v);else x=h>0?-f:f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(oh).addScaledVector(Wu,x),M}intersectSphere(n,a){xa.subVectors(n.center,this.origin);const s=xa.dot(this.direction),u=xa.dot(xa)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,m;const v=1/this.direction.x,S=1/this.direction.y,p=1/this.direction.z,x=this.origin;return v>=0?(s=(n.min.x-x.x)*v,u=(n.max.x-x.x)*v):(s=(n.max.x-x.x)*v,u=(n.min.x-x.x)*v),S>=0?(f=(n.min.y-x.y)*S,h=(n.max.y-x.y)*S):(f=(n.max.y-x.y)*S,h=(n.min.y-x.y)*S),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(n.min.z-x.z)*p,m=(n.max.z-x.z)*p):(d=(n.max.z-x.z)*p,m=(n.min.z-x.z)*p),s>m||d>u)||((d>s||s!==s)&&(s=d),(m<u||u!==u)&&(u=m),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,xa)!==null}intersectTriangle(n,a,s,u,f){lh.subVectors(a,n),Zu.subVectors(s,n),uh.crossVectors(lh,Zu);let h=this.direction.dot(uh),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;sr.subVectors(this.origin,n);const m=d*this.direction.dot(Zu.crossVectors(sr,Zu));if(m<0)return null;const v=d*this.direction.dot(lh.cross(sr));if(v<0||m+v>h)return null;const S=-d*sr.dot(uh);return S<0?null:this.at(S/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gn{constructor(n,a,s,u,f,h,d,m,v,S,p,x,M,b,T,y){gn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,v,S,p,x,M,b,T,y)}set(n,a,s,u,f,h,d,m,v,S,p,x,M,b,T,y){const _=this.elements;return _[0]=n,_[4]=a,_[8]=s,_[12]=u,_[1]=f,_[5]=h,_[9]=d,_[13]=m,_[2]=v,_[6]=S,_[10]=p,_[14]=x,_[3]=M,_[7]=b,_[11]=T,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/ks.setFromMatrixColumn(n,0).length(),f=1/ks.setFromMatrixColumn(n,1).length(),h=1/ks.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(u),v=Math.sin(u),S=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=h*S,M=h*p,b=d*S,T=d*p;a[0]=m*S,a[4]=-m*p,a[8]=v,a[1]=M+b*v,a[5]=x-T*v,a[9]=-d*m,a[2]=T-x*v,a[6]=b+M*v,a[10]=h*m}else if(n.order==="YXZ"){const x=m*S,M=m*p,b=v*S,T=v*p;a[0]=x+T*d,a[4]=b*d-M,a[8]=h*v,a[1]=h*p,a[5]=h*S,a[9]=-d,a[2]=M*d-b,a[6]=T+x*d,a[10]=h*m}else if(n.order==="ZXY"){const x=m*S,M=m*p,b=v*S,T=v*p;a[0]=x-T*d,a[4]=-h*p,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*S,a[9]=T-x*d,a[2]=-h*v,a[6]=d,a[10]=h*m}else if(n.order==="ZYX"){const x=h*S,M=h*p,b=d*S,T=d*p;a[0]=m*S,a[4]=b*v-M,a[8]=x*v+T,a[1]=m*p,a[5]=T*v+x,a[9]=M*v-b,a[2]=-v,a[6]=d*m,a[10]=h*m}else if(n.order==="YZX"){const x=h*m,M=h*v,b=d*m,T=d*v;a[0]=m*S,a[4]=T-x*p,a[8]=b*p+M,a[1]=p,a[5]=h*S,a[9]=-d*S,a[2]=-v*S,a[6]=M*p+b,a[10]=x-T*p}else if(n.order==="XZY"){const x=h*m,M=h*v,b=d*m,T=d*v;a[0]=m*S,a[4]=-p,a[8]=v*S,a[1]=x*p+T,a[5]=h*S,a[9]=M*p-b,a[2]=b*p-M,a[6]=d*S,a[10]=T*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(BE,n,FE)}lookAt(n,a,s){const u=this.elements;return fi.subVectors(n,a),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),or.crossVectors(s,fi),or.lengthSq()===0&&(Math.abs(s.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),or.crossVectors(s,fi)),or.normalize(),ju.crossVectors(fi,or),u[0]=or.x,u[4]=ju.x,u[8]=fi.x,u[1]=or.y,u[5]=ju.y,u[9]=fi.y,u[2]=or.z,u[6]=ju.z,u[10]=fi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],m=s[8],v=s[12],S=s[1],p=s[5],x=s[9],M=s[13],b=s[2],T=s[6],y=s[10],_=s[14],L=s[3],N=s[7],D=s[11],V=s[15],H=u[0],P=u[4],B=u[8],U=u[12],C=u[1],z=u[5],rt=u[9],it=u[13],tt=u[2],et=u[6],G=u[10],J=u[14],q=u[3],St=u[7],xt=u[11],Wt=u[15];return f[0]=h*H+d*C+m*tt+v*q,f[4]=h*P+d*z+m*et+v*St,f[8]=h*B+d*rt+m*G+v*xt,f[12]=h*U+d*it+m*J+v*Wt,f[1]=S*H+p*C+x*tt+M*q,f[5]=S*P+p*z+x*et+M*St,f[9]=S*B+p*rt+x*G+M*xt,f[13]=S*U+p*it+x*J+M*Wt,f[2]=b*H+T*C+y*tt+_*q,f[6]=b*P+T*z+y*et+_*St,f[10]=b*B+T*rt+y*G+_*xt,f[14]=b*U+T*it+y*J+_*Wt,f[3]=L*H+N*C+D*tt+V*q,f[7]=L*P+N*z+D*et+V*St,f[11]=L*B+N*rt+D*G+V*xt,f[15]=L*U+N*it+D*J+V*Wt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],m=n[9],v=n[13],S=n[2],p=n[6],x=n[10],M=n[14],b=n[3],T=n[7],y=n[11],_=n[15];return b*(+f*m*p-u*v*p-f*d*x+s*v*x+u*d*M-s*m*M)+T*(+a*m*M-a*v*x+f*h*x-u*h*M+u*v*S-f*m*S)+y*(+a*v*p-a*d*M-f*h*p+s*h*M+f*d*S-s*v*S)+_*(-u*d*S-a*m*p+a*d*x+u*h*p-s*h*x+s*m*S)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],v=n[7],S=n[8],p=n[9],x=n[10],M=n[11],b=n[12],T=n[13],y=n[14],_=n[15],L=p*y*v-T*x*v+T*m*M-d*y*M-p*m*_+d*x*_,N=b*x*v-S*y*v-b*m*M+h*y*M+S*m*_-h*x*_,D=S*T*v-b*p*v+b*d*M-h*T*M-S*d*_+h*p*_,V=b*p*m-S*T*m-b*d*x+h*T*x+S*d*y-h*p*y,H=a*L+s*N+u*D+f*V;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/H;return n[0]=L*P,n[1]=(T*x*f-p*y*f-T*u*M+s*y*M+p*u*_-s*x*_)*P,n[2]=(d*y*f-T*m*f+T*u*v-s*y*v-d*u*_+s*m*_)*P,n[3]=(p*m*f-d*x*f-p*u*v+s*x*v+d*u*M-s*m*M)*P,n[4]=N*P,n[5]=(S*y*f-b*x*f+b*u*M-a*y*M-S*u*_+a*x*_)*P,n[6]=(b*m*f-h*y*f-b*u*v+a*y*v+h*u*_-a*m*_)*P,n[7]=(h*x*f-S*m*f+S*u*v-a*x*v-h*u*M+a*m*M)*P,n[8]=D*P,n[9]=(b*p*f-S*T*f-b*s*M+a*T*M+S*s*_-a*p*_)*P,n[10]=(h*T*f-b*d*f+b*s*v-a*T*v-h*s*_+a*d*_)*P,n[11]=(S*d*f-h*p*f-S*s*v+a*p*v+h*s*M-a*d*M)*P,n[12]=V*P,n[13]=(S*T*u-b*p*u+b*s*x-a*T*x-S*s*y+a*p*y)*P,n[14]=(b*d*u-h*T*u-b*s*m+a*T*m+h*s*y-a*d*y)*P,n[15]=(h*p*u-S*d*u+S*s*m-a*p*m-h*s*x+a*d*x)*P,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,m=n.z,v=f*h,S=f*d;return this.set(v*h+s,v*d-u*m,v*m+u*d,0,v*d+u*m,S*d+s,S*m-u*h,0,v*m-u*d,S*m+u*h,f*m*m+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,m=a._w,v=f+f,S=h+h,p=d+d,x=f*v,M=f*S,b=f*p,T=h*S,y=h*p,_=d*p,L=m*v,N=m*S,D=m*p,V=s.x,H=s.y,P=s.z;return u[0]=(1-(T+_))*V,u[1]=(M+D)*V,u[2]=(b-N)*V,u[3]=0,u[4]=(M-D)*H,u[5]=(1-(x+_))*H,u[6]=(y+L)*H,u[7]=0,u[8]=(b+N)*P,u[9]=(y-L)*P,u[10]=(1-(x+T))*P,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=ks.set(u[0],u[1],u[2]).length();const h=ks.set(u[4],u[5],u[6]).length(),d=ks.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Oi.copy(this);const v=1/f,S=1/h,p=1/d;return Oi.elements[0]*=v,Oi.elements[1]*=v,Oi.elements[2]*=v,Oi.elements[4]*=S,Oi.elements[5]*=S,Oi.elements[6]*=S,Oi.elements[8]*=p,Oi.elements[9]*=p,Oi.elements[10]*=p,a.setFromRotationMatrix(Oi),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Aa){const m=this.elements,v=2*f/(a-n),S=2*f/(s-u),p=(a+n)/(a-n),x=(s+u)/(s-u);let M,b;if(d===Aa)M=-(h+f)/(h-f),b=-2*h*f/(h-f);else if(d===Sc)M=-h/(h-f),b=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=S,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Aa){const m=this.elements,v=1/(a-n),S=1/(s-u),p=1/(h-f),x=(a+n)*v,M=(s+u)*S;let b,T;if(d===Aa)b=(h+f)*p,T=-2*p;else if(d===Sc)b=f*p,T=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*v,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*S,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=T,m[14]=-b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const ks=new ct,Oi=new gn,BE=new ct(0,0,0),FE=new ct(1,1,1),or=new ct,ju=new ct,fi=new ct,nv=new gn,iv=new Sl;class wa{constructor(n=0,a=0,s=0,u=wa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],m=u[1],v=u[5],S=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-be(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,v)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,v),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-S,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return nv.makeRotationFromQuaternion(n),this.setFromRotationMatrix(nv,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return iv.setFromEuler(this),this.setFromQuaternion(iv,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wa.DEFAULT_ORDER="XYZ";class oS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let HE=0;const av=new ct,Ys=new Sl,ya=new gn,Qu=new ct,ul=new ct,GE=new ct,VE=new Sl,rv=new ct(1,0,0),sv=new ct(0,1,0),ov=new ct(0,0,1),lv={type:"added"},XE={type:"removed"},qs={type:"childadded",child:null},ch={type:"childremoved",child:null};class ti extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ti.DEFAULT_UP.clone();const n=new ct,a=new wa,s=new Sl,u=new ct(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new gn},normalMatrix:{value:new pe}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=ti.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Ys.setFromAxisAngle(n,a),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(n,a){return Ys.setFromAxisAngle(n,a),this.quaternion.premultiply(Ys),this}rotateX(n){return this.rotateOnAxis(rv,n)}rotateY(n){return this.rotateOnAxis(sv,n)}rotateZ(n){return this.rotateOnAxis(ov,n)}translateOnAxis(n,a){return av.copy(n).applyQuaternion(this.quaternion),this.position.add(av.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(rv,n)}translateY(n){return this.translateOnAxis(sv,n)}translateZ(n){return this.translateOnAxis(ov,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Qu.copy(n):Qu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(ul,Qu,this.up):ya.lookAt(Qu,ul,this.up),this.quaternion.setFromRotationMatrix(ya),u&&(ya.extractRotation(u.matrixWorld),Ys.setFromRotationMatrix(ya),this.quaternion.premultiply(Ys.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(lv),qs.child=n,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(XE),ch.child=n,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),ya.multiply(n.parent.matrixWorld)),n.applyMatrix4(ya),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(lv),qs.child=n,this.dispatchEvent(qs),qs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,n,GE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,VE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(n)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let v=0,S=m.length;v<S;v++){const p=m[v];f(n.shapes,p)}else f(n.shapes,m)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,v=this.material.length;m<v;m++)d.push(f(n.materials,this.material[m]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];u.animations.push(f(n.animations,m))}}if(a){const d=h(n.geometries),m=h(n.materials),v=h(n.textures),S=h(n.images),p=h(n.shapes),x=h(n.skeletons),M=h(n.animations),b=h(n.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),v.length>0&&(s.textures=v),S.length>0&&(s.images=S),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const m=[];for(const v in d){const S=d[v];delete S.metadata,m.push(S)}return m}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}ti.DEFAULT_UP=new ct(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new ct,Ma=new ct,fh=new ct,Ea=new ct,Ws=new ct,Zs=new ct,uv=new ct,dh=new ct,hh=new ct,ph=new ct,mh=new un,gh=new un,_h=new un;class Pi{constructor(n=new ct,a=new ct,s=new ct){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),zi.subVectors(n,a),u.cross(zi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){zi.subVectors(u,a),Ma.subVectors(s,a),fh.subVectors(n,a);const h=zi.dot(zi),d=zi.dot(Ma),m=zi.dot(fh),v=Ma.dot(Ma),S=Ma.dot(fh),p=h*v-d*d;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(v*m-d*S)*x,b=(h*S-d*m)*x;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(n,a,s,u,f,h,d,m){return this.getBarycoord(n,a,s,u,Ea)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ea.x),m.addScaledVector(h,Ea.y),m.addScaledVector(d,Ea.z),m)}static getInterpolatedAttribute(n,a,s,u,f,h){return mh.setScalar(0),gh.setScalar(0),_h.setScalar(0),mh.fromBufferAttribute(n,a),gh.fromBufferAttribute(n,s),_h.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(mh,f.x),h.addScaledVector(gh,f.y),h.addScaledVector(_h,f.z),h}static isFrontFacing(n,a,s,u){return zi.subVectors(s,a),Ma.subVectors(n,a),zi.cross(Ma).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return zi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),zi.cross(Ma).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Pi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Pi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Pi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Pi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Pi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Ws.subVectors(u,s),Zs.subVectors(f,s),dh.subVectors(n,s);const m=Ws.dot(dh),v=Zs.dot(dh);if(m<=0&&v<=0)return a.copy(s);hh.subVectors(n,u);const S=Ws.dot(hh),p=Zs.dot(hh);if(S>=0&&p<=S)return a.copy(u);const x=m*p-S*v;if(x<=0&&m>=0&&S<=0)return h=m/(m-S),a.copy(s).addScaledVector(Ws,h);ph.subVectors(n,f);const M=Ws.dot(ph),b=Zs.dot(ph);if(b>=0&&M<=b)return a.copy(f);const T=M*v-m*b;if(T<=0&&v>=0&&b<=0)return d=v/(v-b),a.copy(s).addScaledVector(Zs,d);const y=S*b-M*p;if(y<=0&&p-S>=0&&M-b>=0)return uv.subVectors(f,u),d=(p-S)/(p-S+(M-b)),a.copy(u).addScaledVector(uv,d);const _=1/(y+T+x);return h=T*_,d=x*_,a.copy(s).addScaledVector(Ws,h).addScaledVector(Zs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const lS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},Ku={h:0,s:0,l:0};function vh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class ze{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Jn){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ne.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=Ne.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ne.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=Ne.workingColorSpace){if(n=bp(n,1),a=be(a,0,1),s=be(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=vh(h,f,n+1/3),this.g=vh(h,f,n),this.b=vh(h,f,n-1/3)}return Ne.toWorkingColorSpace(this,u),this}setStyle(n,a=Jn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Jn){const s=lS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ra(n.r),this.g=Ra(n.g),this.b=Ra(n.b),this}copyLinearToSRGB(n){return this.r=ao(n.r),this.g=ao(n.g),this.b=ao(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Jn){return Ne.fromWorkingColorSpace(Fn.copy(this),n),Math.round(be(Fn.r*255,0,255))*65536+Math.round(be(Fn.g*255,0,255))*256+Math.round(be(Fn.b*255,0,255))}getHexString(n=Jn){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Fn.copy(this),a);const s=Fn.r,u=Fn.g,f=Fn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let m,v;const S=(d+h)/2;if(d===h)m=0,v=0;else{const p=h-d;switch(v=S<=.5?p/(h+d):p/(2-h-d),h){case s:m=(u-f)/p+(u<f?6:0);break;case u:m=(f-s)/p+2;break;case f:m=(s-u)/p+4;break}m/=6}return n.h=m,n.s=v,n.l=S,n}getRGB(n,a=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Fn.copy(this),a),n.r=Fn.r,n.g=Fn.g,n.b=Fn.b,n}getStyle(n=Jn){Ne.fromWorkingColorSpace(Fn.copy(this),n);const a=Fn.r,s=Fn.g,u=Fn.b;return n!==Jn?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(lr),this.setHSL(lr.h+n,lr.s+a,lr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(lr),n.getHSL(Ku);const s=pl(lr.h,Ku.h,a),u=pl(lr.s,Ku.s,a),f=pl(lr.l,Ku.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new ze;ze.NAMES=lS;let kE=0;class Mc extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=po(),this.name="",this.type="Material",this.blending=no,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Nh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(s.blending=this.blending),this.side!==pr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Uh&&(s.blendSrc=this.blendSrc),this.blendDst!==Nh&&(s.blendDst=this.blendDst),this.blendEquation!==Yr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Z_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class uS extends Mc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.combine=Yv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const mn=new ct,Ju=new Ye;class Hi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=j_,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ju.fromBufferAttribute(this,a),Ju.applyMatrix3(n),this.setXY(a,Ju.x,Ju.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyMatrix3(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyMatrix4(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.applyNormalMatrix(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)mn.fromBufferAttribute(this,a),mn.transformDirection(n),this.setXYZ(a,mn.x,mn.y,mn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=$s(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=kn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=$s(a,this.array)),a}setX(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=$s(a,this.array)),a}setY(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=$s(a,this.array)),a}setZ(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=$s(a,this.array)),a}setW(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array),f=kn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==j_&&(n.usage=this.usage),n}}class cS extends Hi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class fS extends Hi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Zr extends Hi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let YE=0;const Ti=new gn,Sh=new ti,js=new ct,di=new xl,cl=new xl,An=new ct;class mr extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(aS(n)?fS:cS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new pe().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ti.makeRotationFromQuaternion(n),this.applyMatrix4(Ti),this}rotateX(n){return Ti.makeRotationX(n),this.applyMatrix4(Ti),this}rotateY(n){return Ti.makeRotationY(n),this.applyMatrix4(Ti),this}rotateZ(n){return Ti.makeRotationZ(n),this.applyMatrix4(Ti),this}translate(n,a,s){return Ti.makeTranslation(n,a,s),this.applyMatrix4(Ti),this}scale(n,a,s){return Ti.makeScale(n,a,s),this.applyMatrix4(Ti),this}lookAt(n){return Sh.lookAt(n),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];di.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ap);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(n){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];cl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(di.min,cl.min),di.expandByPoint(An),An.addVectors(di.max,cl.max),di.expandByPoint(An)):(di.expandByPoint(cl.min),di.expandByPoint(cl.max))}di.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)An.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(An));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],m=this.morphTargetsRelative;for(let v=0,S=d.count;v<S;v++)An.fromBufferAttribute(d,v),m&&(js.fromBufferAttribute(n,v),An.add(js)),u=Math.max(u,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let B=0;B<s.count;B++)d[B]=new ct,m[B]=new ct;const v=new ct,S=new ct,p=new ct,x=new Ye,M=new Ye,b=new Ye,T=new ct,y=new ct;function _(B,U,C){v.fromBufferAttribute(s,B),S.fromBufferAttribute(s,U),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,B),M.fromBufferAttribute(f,U),b.fromBufferAttribute(f,C),S.sub(v),p.sub(v),M.sub(x),b.sub(x);const z=1/(M.x*b.y-b.x*M.y);isFinite(z)&&(T.copy(S).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(z),y.copy(p).multiplyScalar(M.x).addScaledVector(S,-b.x).multiplyScalar(z),d[B].add(T),d[U].add(T),d[C].add(T),m[B].add(y),m[U].add(y),m[C].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:n.count}]);for(let B=0,U=L.length;B<U;++B){const C=L[B],z=C.start,rt=C.count;for(let it=z,tt=z+rt;it<tt;it+=3)_(n.getX(it+0),n.getX(it+1),n.getX(it+2))}const N=new ct,D=new ct,V=new ct,H=new ct;function P(B){V.fromBufferAttribute(u,B),H.copy(V);const U=d[B];N.copy(U),N.sub(V.multiplyScalar(V.dot(U))).normalize(),D.crossVectors(H,U);const z=D.dot(m[B])<0?-1:1;h.setXYZW(B,N.x,N.y,N.z,z)}for(let B=0,U=L.length;B<U;++B){const C=L[B],z=C.start,rt=C.count;for(let it=z,tt=z+rt;it<tt;it+=3)P(n.getX(it+0)),P(n.getX(it+1)),P(n.getX(it+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Hi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new ct,f=new ct,h=new ct,d=new ct,m=new ct,v=new ct,S=new ct,p=new ct;if(n)for(let x=0,M=n.count;x<M;x+=3){const b=n.getX(x+0),T=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,T),h.fromBufferAttribute(a,y),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,T),v.fromBufferAttribute(s,y),d.add(S),m.add(S),v.add(S),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(T,m.x,m.y,m.z),s.setXYZ(y,v.x,v.y,v.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),s.setXYZ(x+0,S.x,S.y,S.z),s.setXYZ(x+1,S.x,S.y,S.z),s.setXYZ(x+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)An.fromBufferAttribute(n,a),An.normalize(),n.setXYZ(a,An.x,An.y,An.z)}toNonIndexed(){function n(d,m){const v=d.array,S=d.itemSize,p=d.normalized,x=new v.constructor(m.length*S);let M=0,b=0;for(let T=0,y=m.length;T<y;T++){d.isInterleavedBufferAttribute?M=m[T]*d.data.stride+d.offset:M=m[T]*S;for(let _=0;_<S;_++)x[b++]=v[M++]}return new Hi(x,S,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new mr,s=this.index.array,u=this.attributes;for(const d in u){const m=u[d],v=n(m,s);a.setAttribute(d,v)}const f=this.morphAttributes;for(const d in f){const m=[],v=f[d];for(let S=0,p=v.length;S<p;S++){const x=v[S],M=n(x,s);m.push(M)}a.morphAttributes[d]=m}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const v=h[d];a.addGroup(v.start,v.count,v.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const v in m)m[v]!==void 0&&(n[v]=m[v]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const m in s){const v=s[m];n.data.attributes[m]=v.toJSON(n.data)}const u={};let f=!1;for(const m in this.morphAttributes){const v=this.morphAttributes[m],S=[];for(let p=0,x=v.length;p<x;p++){const M=v[p];S.push(M.toJSON(n.data))}S.length>0&&(u[m]=S,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const v in u){const S=u[v];this.setAttribute(v,S.clone(a))}const f=n.morphAttributes;for(const v in f){const S=[],p=f[v];for(let x=0,M=p.length;x<M;x++)S.push(p[x].clone(a));this.morphAttributes[v]=S}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let v=0,S=h.length;v<S;v++){const p=h[v];this.addGroup(p.start,p.count,p.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=n.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cv=new gn,Fr=new IE,$u=new Ap,fv=new ct,tc=new ct,ec=new ct,nc=new ct,xh=new ct,ic=new ct,dv=new ct,ac=new ct;class ea extends ti{constructor(n=new mr,a=new uS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){ic.set(0,0,0);for(let m=0,v=f.length;m<v;m++){const S=d[m],p=f[m];S!==0&&(xh.fromBufferAttribute(p,n),h?ic.addScaledVector(xh,S):ic.addScaledVector(xh.sub(a),S))}a.add(ic)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),$u.copy(s.boundingSphere),$u.applyMatrix4(f),Fr.copy(n.ray).recast(n.near),!($u.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere($u,fv)===null||Fr.origin.distanceToSquared(fv)>(n.far-n.near)**2))&&(cv.copy(f).invert(),Fr.copy(n.ray).applyMatrix4(cv),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Fr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,v=f.attributes.uv,S=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,T=x.length;b<T;b++){const y=x[b],_=h[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=N;D<V;D+=3){const H=d.getX(D),P=d.getX(D+1),B=d.getX(D+2);u=rc(this,_,n,s,v,S,p,H,P,B),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let y=b,_=T;y<_;y+=3){const L=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);u=rc(this,h,n,s,v,S,p,L,N,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,T=x.length;b<T;b++){const y=x[b],_=h[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=N;D<V;D+=3){const H=D,P=D+1,B=D+2;u=rc(this,_,n,s,v,S,p,H,P,B),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),T=Math.min(m.count,M.start+M.count);for(let y=b,_=T;y<_;y+=3){const L=y,N=y+1,D=y+2;u=rc(this,h,n,s,v,S,p,L,N,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function qE(o,n,a,s,u,f,h,d){let m;if(n.side===$n?m=s.intersectTriangle(h,f,u,!0,d):m=s.intersectTriangle(u,f,h,n.side===pr,d),m===null)return null;ac.copy(d),ac.applyMatrix4(o.matrixWorld);const v=a.ray.origin.distanceTo(ac);return v<a.near||v>a.far?null:{distance:v,point:ac.clone(),object:o}}function rc(o,n,a,s,u,f,h,d,m,v){o.getVertexPosition(d,tc),o.getVertexPosition(m,ec),o.getVertexPosition(v,nc);const S=qE(o,n,a,s,tc,ec,nc,dv);if(S){const p=new ct;Pi.getBarycoord(dv,tc,ec,nc,p),u&&(S.uv=Pi.getInterpolatedAttribute(u,d,m,v,p,new Ye)),f&&(S.uv1=Pi.getInterpolatedAttribute(f,d,m,v,p,new Ye)),h&&(S.normal=Pi.getInterpolatedAttribute(h,d,m,v,p,new ct),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const x={a:d,b:m,c:v,normal:new ct,materialIndex:0};Pi.getNormal(tc,ec,nc,x.normal),S.face=x,S.barycoord=p}return S}class yl extends mr{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const m=[],v=[],S=[],p=[];let x=0,M=0;b("z","y","x",-1,-1,s,a,n,h,f,0),b("z","y","x",1,-1,s,a,-n,h,f,1),b("x","z","y",1,1,n,s,a,u,h,2),b("x","z","y",1,-1,n,s,-a,u,h,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(m),this.setAttribute("position",new Zr(v,3)),this.setAttribute("normal",new Zr(S,3)),this.setAttribute("uv",new Zr(p,2));function b(T,y,_,L,N,D,V,H,P,B,U){const C=D/P,z=V/B,rt=D/2,it=V/2,tt=H/2,et=P+1,G=B+1;let J=0,q=0;const St=new ct;for(let xt=0;xt<G;xt++){const Wt=xt*z-it;for(let $t=0;$t<et;$t++){const de=$t*C-rt;St[T]=de*L,St[y]=Wt*N,St[_]=tt,v.push(St.x,St.y,St.z),St[T]=0,St[y]=0,St[_]=H>0?1:-1,S.push(St.x,St.y,St.z),p.push($t/P),p.push(1-xt/B),J+=1}}for(let xt=0;xt<B;xt++)for(let Wt=0;Wt<P;Wt++){const $t=x+Wt+et*xt,de=x+Wt+et*(xt+1),w=x+(Wt+1)+et*(xt+1),W=x+(Wt+1)+et*xt;m.push($t,de,W),m.push(de,w,W),q+=6}d.addGroup(M,q,U),M+=q,x+=J}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new yl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function fo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Yn(o){const n={};for(let a=0;a<o.length;a++){const s=fo(o[a]);for(const u in s)n[u]=s[u]}return n}function WE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function dS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ne.workingColorSpace}const ZE={clone:fo,merge:Yn};var jE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Da extends Mc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=fo(n.uniforms),this.uniformsGroups=WE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class hS extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=Aa}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ur=new ct,hv=new Ye,pv=new Ye;class bi extends hS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=_l*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ur.x,ur.y).multiplyScalar(-n/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ur.x,ur.y).multiplyScalar(-n/ur.z)}getViewSize(n,a){return this.getViewBounds(n,hv,pv),a.subVectors(pv,hv)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(hl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,v=h.fullHeight;f+=h.offsetX*u/m,a-=h.offsetY*s/v,u*=h.width/m,s*=h.height/v}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Qs=-90,Ks=1;class KE extends ti{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new bi(Qs,Ks,n,a);u.layers=this.layers,this.add(u);const f=new bi(Qs,Ks,n,a);f.layers=this.layers,this.add(f);const h=new bi(Qs,Ks,n,a);h.layers=this.layers,this.add(h);const d=new bi(Qs,Ks,n,a);d.layers=this.layers,this.add(d);const m=new bi(Qs,Ks,n,a);m.layers=this.layers,this.add(m);const v=new bi(Qs,Ks,n,a);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,m]=a;for(const v of a)this.remove(v);if(n===Aa)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(n===Sc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const v of a)this.add(v),v.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,v,S]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,m),n.setRenderTarget(s,4,u),n.render(a,v),s.texture.generateMipmaps=T,n.setRenderTarget(s,5,u),n.render(a,S),n.setRenderTarget(p,x,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class pS extends qn{constructor(n,a,s,u,f,h,d,m,v,S){n=n!==void 0?n:[],a=a!==void 0?a:so,super(n,a,s,u,f,h,d,m,v,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class JE extends Qr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new pS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Ii}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new yl(5,5,5),f=new Da({name:"CubemapFromEquirect",uniforms:fo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:dr});f.uniforms.tEquirect.value=a;const h=new ea(u,f),d=a.minFilter;return a.minFilter===fr&&(a.minFilter=Ii),new KE(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class $E extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wa,this.environmentIntensity=1,this.environmentRotation=new wa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class tT extends Hi{constructor(n,a,s,u=1){super(n,a,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(n){return super.copy(n),this.meshPerAttribute=n.meshPerAttribute,this}toJSON(){const n=super.toJSON();return n.meshPerAttribute=this.meshPerAttribute,n.isInstancedBufferAttribute=!0,n}}const yh=new ct,eT=new ct,nT=new pe;class Xr{constructor(n=new ct(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=yh.subVectors(s,a).cross(eT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(yh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||nT.getNormalMatrix(n),u=this.coplanarPoint(yh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Ap,sc=new ct;class mS{constructor(n=new Xr,a=new Xr,s=new Xr,u=new Xr,f=new Xr,h=new Xr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Aa){const s=this.planes,u=n.elements,f=u[0],h=u[1],d=u[2],m=u[3],v=u[4],S=u[5],p=u[6],x=u[7],M=u[8],b=u[9],T=u[10],y=u[11],_=u[12],L=u[13],N=u[14],D=u[15];if(s[0].setComponents(m-f,x-v,y-M,D-_).normalize(),s[1].setComponents(m+f,x+v,y+M,D+_).normalize(),s[2].setComponents(m+h,x+S,y+b,D+L).normalize(),s[3].setComponents(m-h,x-S,y-b,D-L).normalize(),s[4].setComponents(m-d,x-p,y-T,D-N).normalize(),a===Aa)s[5].setComponents(m+d,x+p,y+T,D+N).normalize();else if(a===Sc)s[5].setComponents(d,p,T,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Hr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(n){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(sc.x=u.normal.x>0?n.max.x:n.min.x,sc.y=u.normal.y>0?n.max.y:n.min.y,sc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(sc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fl extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}}class iT extends qn{constructor(n,a,s,u,f,h,d,m,v){super(n,a,s,u,f,h,d,m,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gS extends qn{constructor(n,a,s,u,f,h,d,m,v,S=io){if(S!==io&&S!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&S===io&&(s=jr),s===void 0&&S===uo&&(s=lo),super(null,u,f,h,d,m,S,s,v),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=d!==void 0?d:Fi,this.minFilter=m!==void 0?m:Fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ml extends mr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),m=Math.floor(u),v=d+1,S=m+1,p=n/d,x=a/m,M=[],b=[],T=[],y=[];for(let _=0;_<S;_++){const L=_*x-h;for(let N=0;N<v;N++){const D=N*p-f;b.push(D,-L,0),T.push(0,0,1),y.push(N/d),y.push(1-_/m)}}for(let _=0;_<m;_++)for(let L=0;L<d;L++){const N=L+v*_,D=L+v*(_+1),V=L+1+v*(_+1),H=L+1+v*_;M.push(N,D,H),M.push(D,V,H)}this.setIndex(M),this.setAttribute("position",new Zr(b,3)),this.setAttribute("normal",new Zr(T,3)),this.setAttribute("uv",new Zr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ml(n.width,n.height,n.widthSegments,n.heightSegments)}}class aT extends Mc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class rT extends Mc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class sT extends hS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,m=u-a;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=v*this.view.offsetX,h=f+v*this.view.width,d-=S*this.view.offsetY,m=d-S*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class oT extends mr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(n){return super.copy(n),this.instanceCount=n.instanceCount,this}toJSON(){const n=super.toJSON();return n.instanceCount=this.instanceCount,n.isInstancedBufferGeometry=!0,n}}class lT extends bi{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n}}function mv(o,n,a,s){const u=uT(s);switch(a){case Qv:return o*n;case Jv:return o*n;case $v:return o*n*2;case tS:return o*n/u.components*u.byteLength;case Mp:return o*n/u.components*u.byteLength;case eS:return o*n*2/u.components*u.byteLength;case Ep:return o*n*2/u.components*u.byteLength;case Kv:return o*n*3/u.components*u.byteLength;case Bi:return o*n*4/u.components*u.byteLength;case Tp:return o*n*4/u.components*u.byteLength;case cc:case fc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case dc:case hc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Yh:case Wh:return Math.max(o,16)*Math.max(n,8)/4;case kh:case qh:return Math.max(o,8)*Math.max(n,8)/2;case Zh:case jh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Qh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Kh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Jh:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case $h:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case ep:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case np:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case rp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case sp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case lp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case up:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case cp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case pc:case fp:case dp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case nS:case hp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case pp:case mp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function uT(o){switch(o){case Ca:case Wv:return{byteLength:1,components:1};case gl:case Zv:case vl:return{byteLength:2,components:1};case xp:case yp:return{byteLength:2,components:4};case jr:case Sp:case ba:return{byteLength:4,components:1};case jv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _S(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function cT(o){const n=new WeakMap;function a(d,m){const v=d.array,S=d.usage,p=v.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,v,S),d.onUploadCallback();let M;if(v instanceof Float32Array)M=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)M=o.SHORT;else if(v instanceof Uint32Array)M=o.UNSIGNED_INT;else if(v instanceof Int32Array)M=o.INT;else if(v instanceof Int8Array)M=o.BYTE;else if(v instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:M,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,m,v){const S=m.array,p=m.updateRanges;if(o.bindBuffer(v,d),p.length===0)o.bufferSubData(v,0,S);else{p.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<p.length;M++){const b=p[x],T=p[M];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,p[x]=T)}p.length=x+1;for(let M=0,b=p.length;M<b;M++){const T=p[M];o.bufferSubData(v,T.start*S.BYTES_PER_ELEMENT,S,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=n.get(d);m&&(o.deleteBuffer(m.buffer),n.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=n.get(d);(!S||S.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=n.get(d);if(v===void 0)n.set(d,a(d,m));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,d,m),v.version=d.version}}return{get:u,remove:f,update:h}}var fT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dT=`#ifdef USE_ALPHAHASH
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
#endif`,hT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_T=`#ifdef USE_AOMAP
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
#endif`,vT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ST=`#ifdef USE_BATCHING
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
#endif`,xT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ET=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TT=`#ifdef USE_IRIDESCENCE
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
#endif`,bT=`#ifdef USE_BUMPMAP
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
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,UT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,NT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,OT=`#define PI 3.141592653589793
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
} // validated`,zT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,PT=`vec3 transformedNormal = objectNormal;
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
#endif`,IT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GT="gl_FragColor = linearToOutputTexel( gl_FragColor );",VT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,YT=`#ifdef USE_ENVMAP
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
#endif`,qT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JT=`#ifdef USE_GRADIENTMAP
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
}`,$T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fb=`uniform sampler2D t2D;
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,Sb=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,Ab=`#define LAMBERT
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
}`,Rb=`#define LAMBERT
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
}`,Cb=`#define MATCAP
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
}`,wb=`#define MATCAP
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
}`,Db=`#define NORMAL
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
}`,Ub=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Lb=`#define PHONG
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
}`,Ob=`#define STANDARD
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
}`,zb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Ib=`#define TOON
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
}`,Bb=`uniform float size;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Gb=`uniform vec3 color;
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
}`,Vb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:fT,alphahash_pars_fragment:dT,alphamap_fragment:hT,alphamap_pars_fragment:pT,alphatest_fragment:mT,alphatest_pars_fragment:gT,aomap_fragment:_T,aomap_pars_fragment:vT,batching_pars_vertex:ST,batching_vertex:xT,begin_vertex:yT,beginnormal_vertex:MT,bsdfs:ET,iridescence_fragment:TT,bumpmap_pars_fragment:bT,clipping_planes_fragment:AT,clipping_planes_pars_fragment:RT,clipping_planes_pars_vertex:CT,clipping_planes_vertex:wT,color_fragment:DT,color_pars_fragment:UT,color_pars_vertex:NT,color_vertex:LT,common:OT,cube_uv_reflection_fragment:zT,defaultnormal_vertex:PT,displacementmap_pars_vertex:IT,displacementmap_vertex:BT,emissivemap_fragment:FT,emissivemap_pars_fragment:HT,colorspace_fragment:GT,colorspace_pars_fragment:VT,envmap_fragment:XT,envmap_common_pars_fragment:kT,envmap_pars_fragment:YT,envmap_pars_vertex:qT,envmap_physical_pars_fragment:i1,envmap_vertex:WT,fog_vertex:ZT,fog_pars_vertex:jT,fog_fragment:QT,fog_pars_fragment:KT,gradientmap_pars_fragment:JT,lightmap_pars_fragment:$T,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:r1,lights_phong_fragment:s1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:u1,lights_fragment_begin:c1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:S1,map_particle_pars_fragment:x1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:M1,morphinstance_vertex:E1,morphcolor_vertex:T1,morphnormal_vertex:b1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:w1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:I1,opaque_fragment:B1,packing:F1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:X1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:W1,shadowmap_vertex:Z1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:K1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:tb,specularmap_pars_fragment:eb,tonemapping_fragment:nb,tonemapping_pars_fragment:ib,transmission_fragment:ab,transmission_pars_fragment:rb,uv_pars_fragment:sb,uv_pars_vertex:ob,uv_vertex:lb,worldpos_vertex:ub,background_vert:cb,background_frag:fb,backgroundCube_vert:db,backgroundCube_frag:hb,cube_vert:pb,cube_frag:mb,depth_vert:gb,depth_frag:_b,distanceRGBA_vert:vb,distanceRGBA_frag:Sb,equirect_vert:xb,equirect_frag:yb,linedashed_vert:Mb,linedashed_frag:Eb,meshbasic_vert:Tb,meshbasic_frag:bb,meshlambert_vert:Ab,meshlambert_frag:Rb,meshmatcap_vert:Cb,meshmatcap_frag:wb,meshnormal_vert:Db,meshnormal_frag:Ub,meshphong_vert:Nb,meshphong_frag:Lb,meshphysical_vert:Ob,meshphysical_frag:zb,meshtoon_vert:Pb,meshtoon_frag:Ib,points_vert:Bb,points_frag:Fb,shadow_vert:Hb,shadow_frag:Gb,sprite_vert:Vb,sprite_frag:Xb},Vt={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ze(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Yn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Yn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ze(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Yn([Vt.points,Vt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Yn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Yn([Vt.common,Vt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Yn([Vt.sprite,Vt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Yn([Vt.common,Vt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Yn([Vt.lights,Vt.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const oc={r:0,b:0,g:0},Gr=new wa,kb=new gn;function Yb(o,n,a,s,u,f,h){const d=new ze(0);let m=f===!0?0:1,v,S,p=null,x=0,M=null;function b(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?a:n).get(D)),D}function T(N){let D=!1;const V=b(N);V===null?_(d,m):V&&V.isColor&&(_(V,1),D=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const V=b(D);V&&(V.isCubeTexture||V.mapping===yc)?(S===void 0&&(S=new ea(new yl(1,1,1),new Da({name:"BackgroundCubeMaterial",uniforms:fo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(H,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(S)),Gr.copy(D.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),S.material.uniforms.envMap.value=V,S.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(Gr)),S.material.toneMapped=Ne.getTransfer(V.colorSpace)!==Ge,(p!==V||x!==V.version||M!==o.toneMapping)&&(S.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),S.layers.enableAll(),N.unshift(S,S.geometry,S.material,0,0,null)):V&&V.isTexture&&(v===void 0&&(v=new ea(new Ml(2,2),new Da({name:"BackgroundMaterial",uniforms:fo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(v)),v.material.uniforms.t2D.value=V,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.toneMapped=Ne.getTransfer(V.colorSpace)!==Ge,V.matrixAutoUpdate===!0&&V.updateMatrix(),v.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||x!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null))}function _(N,D){N.getRGB(oc,dS(o)),s.buffers.color.setClear(oc.r,oc.g,oc.b,D,h)}function L(){S!==void 0&&(S.geometry.dispose(),S.material.dispose()),v!==void 0&&(v.geometry.dispose(),v.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),m=D,_(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,_(d,m)},render:T,addToRenderList:y,dispose:L}}function qb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(C,z,rt,it,tt){let et=!1;const G=p(it,rt,z);f!==G&&(f=G,v(f.object)),et=M(C,it,rt,tt),et&&b(C,it,rt,tt),tt!==null&&n.update(tt,o.ELEMENT_ARRAY_BUFFER),(et||h)&&(h=!1,D(C,z,rt,it),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(tt).buffer))}function m(){return o.createVertexArray()}function v(C){return o.bindVertexArray(C)}function S(C){return o.deleteVertexArray(C)}function p(C,z,rt){const it=rt.wireframe===!0;let tt=s[C.id];tt===void 0&&(tt={},s[C.id]=tt);let et=tt[z.id];et===void 0&&(et={},tt[z.id]=et);let G=et[it];return G===void 0&&(G=x(m()),et[it]=G),G}function x(C){const z=[],rt=[],it=[];for(let tt=0;tt<a;tt++)z[tt]=0,rt[tt]=0,it[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:rt,attributeDivisors:it,object:C,attributes:{},index:null}}function M(C,z,rt,it){const tt=f.attributes,et=z.attributes;let G=0;const J=rt.getAttributes();for(const q in J)if(J[q].location>=0){const xt=tt[q];let Wt=et[q];if(Wt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Wt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Wt=C.instanceColor)),xt===void 0||xt.attribute!==Wt||Wt&&xt.data!==Wt.data)return!0;G++}return f.attributesNum!==G||f.index!==it}function b(C,z,rt,it){const tt={},et=z.attributes;let G=0;const J=rt.getAttributes();for(const q in J)if(J[q].location>=0){let xt=et[q];xt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor));const Wt={};Wt.attribute=xt,xt&&xt.data&&(Wt.data=xt.data),tt[q]=Wt,G++}f.attributes=tt,f.attributesNum=G,f.index=it}function T(){const C=f.newAttributes;for(let z=0,rt=C.length;z<rt;z++)C[z]=0}function y(C){_(C,0)}function _(C,z){const rt=f.newAttributes,it=f.enabledAttributes,tt=f.attributeDivisors;rt[C]=1,it[C]===0&&(o.enableVertexAttribArray(C),it[C]=1),tt[C]!==z&&(o.vertexAttribDivisor(C,z),tt[C]=z)}function L(){const C=f.newAttributes,z=f.enabledAttributes;for(let rt=0,it=z.length;rt<it;rt++)z[rt]!==C[rt]&&(o.disableVertexAttribArray(rt),z[rt]=0)}function N(C,z,rt,it,tt,et,G){G===!0?o.vertexAttribIPointer(C,z,rt,tt,et):o.vertexAttribPointer(C,z,rt,it,tt,et)}function D(C,z,rt,it){T();const tt=it.attributes,et=rt.getAttributes(),G=z.defaultAttributeValues;for(const J in et){const q=et[J];if(q.location>=0){let St=tt[J];if(St===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const xt=St.normalized,Wt=St.itemSize,$t=n.get(St);if($t===void 0)continue;const de=$t.buffer,w=$t.type,W=$t.bytesPerElement,pt=w===o.INT||w===o.UNSIGNED_INT||St.gpuType===Sp;if(St.isInterleavedBufferAttribute){const ft=St.data,Ct=ft.stride,Pt=St.offset;if(ft.isInstancedInterleavedBuffer){for(let kt=0;kt<q.locationSize;kt++)_(q.location+kt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let kt=0;kt<q.locationSize;kt++)y(q.location+kt);o.bindBuffer(o.ARRAY_BUFFER,de);for(let kt=0;kt<q.locationSize;kt++)N(q.location+kt,Wt/q.locationSize,w,xt,Ct*W,(Pt+Wt/q.locationSize*kt)*W,pt)}else{if(St.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)_(q.location+ft,St.meshPerAttribute);C.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,de);for(let ft=0;ft<q.locationSize;ft++)N(q.location+ft,Wt/q.locationSize,w,xt,Wt*W,Wt/q.locationSize*ft*W,pt)}}else if(G!==void 0){const xt=G[J];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(q.location,xt);break;case 3:o.vertexAttrib3fv(q.location,xt);break;case 4:o.vertexAttrib4fv(q.location,xt);break;default:o.vertexAttrib1fv(q.location,xt)}}}}L()}function V(){B();for(const C in s){const z=s[C];for(const rt in z){const it=z[rt];for(const tt in it)S(it[tt].object),delete it[tt];delete z[rt]}delete s[C]}}function H(C){if(s[C.id]===void 0)return;const z=s[C.id];for(const rt in z){const it=z[rt];for(const tt in it)S(it[tt].object),delete it[tt];delete z[rt]}delete s[C.id]}function P(C){for(const z in s){const rt=s[z];if(rt[C.id]===void 0)continue;const it=rt[C.id];for(const tt in it)S(it[tt].object),delete it[tt];delete rt[C.id]}}function B(){U(),h=!0,f!==u&&(f=u,v(f.object))}function U(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:B,resetDefaultState:U,dispose:V,releaseStatesOfGeometry:H,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:y,disableUnusedAttributes:L}}function Wb(o,n,a){let s;function u(v){s=v}function f(v,S){o.drawArrays(s,v,S),a.update(S,s,1)}function h(v,S,p){p!==0&&(o.drawArraysInstanced(s,v,S,p),a.update(S,s,p))}function d(v,S,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,S,0,p);let M=0;for(let b=0;b<p;b++)M+=S[b];a.update(M,s,1)}function m(v,S,p,x){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<v.length;b++)h(v[b],S[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,v,0,S,0,x,0,p);let b=0;for(let T=0;T<p;T++)b+=S[T]*x[T];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Zb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Bi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const B=P===vl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==Ca&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ba&&!B)}function m(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=a.precision!==void 0?a.precision:"highp";const S=m(v);S!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",S,"instead."),v=S);const p=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:p,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:V,maxSamples:H}}function jb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Xr,d=new pe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=S(p,x,0)},this.setState=function(p,x,M){const b=p.clippingPlanes,T=p.clipIntersection,y=p.clipShadows,_=o.get(p);if(!u||b===null||b.length===0||f&&!y)f?S(null):v();else{const L=f?0:s,N=L*4;let D=_.clippingState||null;m.value=D,D=S(b,x,N,M);for(let V=0;V!==N;++V)D[V]=a[V];_.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function v(){m.value!==a&&(m.value=a,m.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function S(p,x,M,b){const T=p!==null?p.length:0;let y=null;if(T!==0){if(y=m.value,b!==!0||y===null){const _=M+T*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<_)&&(y=new Float32Array(_));for(let N=0,D=M;N!==T;++N,D+=4)h.copy(p[N]).applyMatrix4(L,d),h.normal.toArray(y,D),y[D+3]=h.constant}m.value=y,m.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,y}}function Qb(o){let n=new WeakMap;function a(h,d){return d===Hh?h.mapping=so:d===Gh&&(h.mapping=oo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Hh||d===Gh)if(n.has(h)){const m=n.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new JE(m.height);return v.fromEquirectangularTexture(o,h),n.set(h,v),h.addEventListener("dispose",u),a(v.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=n.get(d);m!==void 0&&(n.delete(d),m.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const eo=4,gv=[.125,.215,.35,.446,.526,.582],qr=20,Mh=new sT,_v=new ze;let Eh=null,Th=0,bh=0,Ah=!1;const kr=(1+Math.sqrt(5))/2,Js=1/kr,vv=[new ct(-kr,Js,0),new ct(kr,Js,0),new ct(-Js,0,kr),new ct(Js,0,kr),new ct(0,kr,-Js),new ct(0,kr,Js),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)];class Sv{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Eh,Th,bh),this._renderer.xr.enabled=Ah,n.scissorTest=!1,lc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===so||n.mapping===oo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Eh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:vl,format:Bi,colorSpace:co,depthBuffer:!1},u=xv(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xv(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kb(f)),this._blurMaterial=Jb(f,n,a)}return u}_compileMaterial(n){const a=new ea(this._lodPlanes[0],n);this._renderer.compile(a,Mh)}_sceneToCubeUV(n,a,s,u){const d=new bi(90,1,a,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],S=this._renderer,p=S.autoClear,x=S.toneMapping;S.getClearColor(_v),S.toneMapping=hr,S.autoClear=!1;const M=new uS({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),b=new ea(new yl,M);let T=!1;const y=n.background;y?y.isColor&&(M.color.copy(y),n.background=null,T=!0):(M.color.copy(_v),T=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,m[_],0),d.lookAt(v[_],0,0)):L===1?(d.up.set(0,0,m[_]),d.lookAt(0,v[_],0)):(d.up.set(0,m[_],0),d.lookAt(0,0,v[_]));const N=this._cubeSize;lc(u,L*N,_>2?N:0,N,N),S.setRenderTarget(u),T&&S.render(b,d),S.render(n,d)}b.geometry.dispose(),b.material.dispose(),S.toneMapping=x,S.autoClear=p,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===so||n.mapping===oo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mv()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yv());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new ea(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const m=this._cubeSize;lc(a,0,0,3*m,2*m),s.setRenderTarget(a),s.render(h,Mh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=vv[(u-f-1)%vv.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const m=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const S=3,p=new ea(this._lodPlanes[u],v),x=v.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),T=f/b,y=isFinite(f)?1+Math.floor(S*T):qr;y>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${qr}`);const _=[];let L=0;for(let P=0;P<qr;++P){const B=P/T,U=Math.exp(-B*B/2);_.push(U),P===0?L+=U:P<y&&(L+=2*U)}for(let P=0;P<_.length;P++)_[P]=_[P]/L;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=b,x.mipInt.value=N-s;const D=this._sizeLods[u],V=3*D*(u>N-eo?u-N+eo:0),H=4*(this._cubeSize-D);lc(a,V,H,3*D,2*D),m.setRenderTarget(a),m.render(p,Mh)}}function Kb(o){const n=[],a=[],s=[];let u=o;const f=o-eo+1+gv.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let m=1/d;h>o-eo?m=gv[h-o+eo-1]:h===0&&(m=0),s.push(m);const v=1/(d-2),S=-v,p=1+v,x=[S,S,p,S,p,p,S,S,p,p,S,p],M=6,b=6,T=3,y=2,_=1,L=new Float32Array(T*b*M),N=new Float32Array(y*b*M),D=new Float32Array(_*b*M);for(let H=0;H<M;H++){const P=H%3*2/3-1,B=H>2?0:-1,U=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];L.set(U,T*b*H),N.set(x,y*b*H);const C=[H,H,H,H,H,H];D.set(C,_*b*H)}const V=new mr;V.setAttribute("position",new Hi(L,T)),V.setAttribute("uv",new Hi(N,y)),V.setAttribute("faceIndex",new Hi(D,_)),n.push(V),u>eo&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function xv(o,n,a){const s=new Qr(o,n,a);return s.texture.mapping=yc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function lc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function Jb(o,n,a){const s=new Float32Array(qr),u=new ct(0,1,0);return new Da({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Rp(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function yv(){return new Da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rp(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Mv(){return new Da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Rp(){return`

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
	`}function $b(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const m=d.mapping,v=m===Hh||m===Gh,S=m===so||m===oo;if(v||S){let p=n.get(d);const x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new Sv(o)),p=v?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return v&&M&&M.height>0||S&&M&&u(M)?(a===null&&(a=new Sv(o)),p=v?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let m=0;const v=6;for(let S=0;S<v;S++)d[S]!==void 0&&m++;return m===v}function f(d){const m=d.target;m.removeEventListener("dispose",f);const v=n.get(m);v!==void 0&&(n.delete(m),v.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function tA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&to("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function eA(o,n,a,s){const u={},f=new WeakMap;function h(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(p,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,a.memory.geometries++),x}function m(p){const x=p.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function v(p){const x=[],M=p.index,b=p.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let N=0,D=L.length;N<D;N+=3){const V=L[N+0],H=L[N+1],P=L[N+2];x.push(V,H,H,P,P,V)}}else if(b!==void 0){const L=b.array;T=b.version;for(let N=0,D=L.length/3-1;N<D;N+=3){const V=N+0,H=N+1,P=N+2;x.push(V,H,H,P,P,V)}}else return;const y=new(aS(x)?fS:cS)(x,1);y.version=T;const _=f.get(p);_&&n.remove(_),f.set(p,y)}function S(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&v(p)}else v(p);return f.get(p)}return{get:d,update:m,getWireframeAttribute:S}}function nA(o,n,a){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function m(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function v(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*h,b),a.update(M,s,b))}function S(x,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let _=0;_<b;_++)y+=M[_];a.update(y,s,1)}function p(x,M,b,T){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)v(x[_]/h,M[_],T[_]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,T,0,b);let _=0;for(let L=0;L<b;L++)_+=M[L]*T[L];a.update(_,s,1)}}this.setMode=u,this.setIndex=d,this.render=m,this.renderInstances=v,this.renderMultiDraw=S,this.renderMultiDrawInstances=p}function iA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function aA(o,n,a){const s=new WeakMap,u=new un;function f(h,d,m){const v=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=S!==void 0?S.length:0;let x=s.get(d);if(x===void 0||x.count!==p){let C=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;b===!0&&(D=1),T===!0&&(D=2),y===!0&&(D=3);let V=d.attributes.position.count*D,H=1;V>n.maxTextureSize&&(H=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const P=new Float32Array(V*H*4*p),B=new sS(P,V,H,p);B.type=ba,B.needsUpdate=!0;const U=D*4;for(let z=0;z<p;z++){const rt=_[z],it=L[z],tt=N[z],et=V*H*4*z;for(let G=0;G<rt.count;G++){const J=G*U;b===!0&&(u.fromBufferAttribute(rt,G),P[et+J+0]=u.x,P[et+J+1]=u.y,P[et+J+2]=u.z,P[et+J+3]=0),T===!0&&(u.fromBufferAttribute(it,G),P[et+J+4]=u.x,P[et+J+5]=u.y,P[et+J+6]=u.z,P[et+J+7]=0),y===!0&&(u.fromBufferAttribute(tt,G),P[et+J+8]=u.x,P[et+J+9]=u.y,P[et+J+10]=u.z,P[et+J+11]=tt.itemSize===4?u.w:1)}}x={count:p,texture:B,size:new Ye(V,H)},s.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let y=0;y<v.length;y++)b+=v[y];const T=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",T),m.getUniforms().setValue(o,"morphTargetInfluences",v)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function rA(o,n,a,s){let u=new WeakMap;function f(m){const v=s.render.frame,S=m.geometry,p=n.get(m,S);if(u.get(p)!==v&&(n.update(p),u.set(p,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),u.get(m)!==v&&(a.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&a.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,v))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==v&&(x.update(),u.set(x,v))}return p}function h(){u=new WeakMap}function d(m){const v=m.target;v.removeEventListener("dispose",d),a.remove(v.instanceMatrix),v.instanceColor!==null&&a.remove(v.instanceColor)}return{update:f,dispose:h}}const vS=new qn,Ev=new gS(1,1),SS=new sS,xS=new zE,yS=new pS,Tv=[],bv=[],Av=new Float32Array(16),Rv=new Float32Array(9),Cv=new Float32Array(4);function mo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=Tv[u];if(f===void 0&&(f=new Float32Array(u),Tv[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function xn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function yn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Ec(o,n){let a=bv[n];a===void 0&&(a=new Int32Array(n),bv[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function sA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function oA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2fv(this.addr,n),yn(a,n)}}function lA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(xn(a,n))return;o.uniform3fv(this.addr,n),yn(a,n)}}function uA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4fv(this.addr,n),yn(a,n)}}function cA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),yn(a,n)}else{if(xn(a,s))return;Cv.set(s),o.uniformMatrix2fv(this.addr,!1,Cv),yn(a,s)}}function fA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),yn(a,n)}else{if(xn(a,s))return;Rv.set(s),o.uniformMatrix3fv(this.addr,!1,Rv),yn(a,s)}}function dA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),yn(a,n)}else{if(xn(a,s))return;Av.set(s),o.uniformMatrix4fv(this.addr,!1,Av),yn(a,s)}}function hA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function pA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2iv(this.addr,n),yn(a,n)}}function mA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3iv(this.addr,n),yn(a,n)}}function gA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4iv(this.addr,n),yn(a,n)}}function _A(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function vA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2uiv(this.addr,n),yn(a,n)}}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3uiv(this.addr,n),yn(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4uiv(this.addr,n),yn(a,n)}}function yA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Ev.compareFunction=iS,f=Ev):f=vS,a.setTexture2D(n||f,u)}function MA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||xS,u)}function EA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||yS,u)}function TA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||SS,u)}function bA(o){switch(o){case 5126:return sA;case 35664:return oA;case 35665:return lA;case 35666:return uA;case 35674:return cA;case 35675:return fA;case 35676:return dA;case 5124:case 35670:return hA;case 35667:case 35671:return pA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return _A;case 36294:return vA;case 36295:return SA;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return yA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return EA;case 36289:case 36303:case 36311:case 36292:return TA}}function AA(o,n){o.uniform1fv(this.addr,n)}function RA(o,n){const a=mo(n,this.size,2);o.uniform2fv(this.addr,a)}function CA(o,n){const a=mo(n,this.size,3);o.uniform3fv(this.addr,a)}function wA(o,n){const a=mo(n,this.size,4);o.uniform4fv(this.addr,a)}function DA(o,n){const a=mo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function UA(o,n){const a=mo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function NA(o,n){const a=mo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function LA(o,n){o.uniform1iv(this.addr,n)}function OA(o,n){o.uniform2iv(this.addr,n)}function zA(o,n){o.uniform3iv(this.addr,n)}function PA(o,n){o.uniform4iv(this.addr,n)}function IA(o,n){o.uniform1uiv(this.addr,n)}function BA(o,n){o.uniform2uiv(this.addr,n)}function FA(o,n){o.uniform3uiv(this.addr,n)}function HA(o,n){o.uniform4uiv(this.addr,n)}function GA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||vS,f[h])}function VA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||xS,f[h])}function XA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||yS,f[h])}function kA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||SS,f[h])}function YA(o){switch(o){case 5126:return AA;case 35664:return RA;case 35665:return CA;case 35666:return wA;case 35674:return DA;case 35675:return UA;case 35676:return NA;case 5124:case 35670:return LA;case 35667:case 35671:return OA;case 35668:case 35672:return zA;case 35669:case 35673:return PA;case 5125:return IA;case 36294:return BA;case 36295:return FA;case 36296:return HA;case 35678:case 36198:case 36298:case 36306:case 35682:return GA;case 35679:case 36299:case 36307:return VA;case 35680:case 36300:case 36308:case 36293:return XA;case 36289:case 36303:case 36311:case 36292:return kA}}class qA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=bA(a.type)}}class WA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=YA(a.type)}}class ZA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const Rh=/(\w+)(\])?(\[|\.)?/g;function wv(o,n){o.seq.push(n),o.map[n.id]=n}function jA(o,n,a){const s=o.name,u=s.length;for(Rh.lastIndex=0;;){const f=Rh.exec(s),h=Rh.lastIndex;let d=f[1];const m=f[2]==="]",v=f[3];if(m&&(d=d|0),v===void 0||v==="["&&h+2===u){wv(a,v===void 0?new qA(d,o,n):new WA(d,o,n));break}else{let p=a.map[d];p===void 0&&(p=new ZA(d),wv(a,p)),a=p}}}class mc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);jA(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(n,m.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function Dv(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const QA=37297;let KA=0;function JA(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Uv=new pe;function $A(o){Ne._getMatrix(Uv,Ne.workingColorSpace,o);const n=`mat3( ${Uv.elements.map(a=>a.toFixed(4))} )`;switch(Ne.getTransfer(o)){case vc:return[n,"LinearTransferOETF"];case Ge:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Nv(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+JA(o.getShaderSource(n),h)}else return u}function tR(o,n){const a=$A(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function eR(o,n){let a;switch(n){case YM:a="Linear";break;case qM:a="Reinhard";break;case WM:a="Cineon";break;case ZM:a="ACESFilmic";break;case QM:a="AgX";break;case KM:a="Neutral";break;case jM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const uc=new ct;function nR(){Ne.getLuminanceCoefficients(uc);const o=uc.x.toFixed(4),n=uc.y.toFixed(4),a=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function aR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function rR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function dl(o){return o!==""}function Lv(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ov(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const sR=/^[ \t]*#include +<([\w\d./]+)>/gm;function gp(o){return o.replace(sR,lR)}const oR=new Map;function lR(o,n){let a=ge[n];if(a===void 0){const s=oR.get(n);if(s!==void 0)a=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return gp(a)}const uR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zv(o){return o.replace(uR,cR)}function cR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Pv(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function fR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===kv?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===TM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(n="SHADOWMAP_TYPE_VSM"),n}function dR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case so:case oo:n="ENVMAP_TYPE_CUBE";break;case yc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function hR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case oo:n="ENVMAP_MODE_REFRACTION";break}return n}function pR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Yv:n="ENVMAP_BLENDING_MULTIPLY";break;case XM:n="ENVMAP_BLENDING_MIX";break;case kM:n="ENVMAP_BLENDING_ADD";break}return n}function mR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function gR(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const m=fR(a),v=dR(a),S=hR(a),p=pR(a),x=mR(a),M=iR(a),b=aR(f),T=u.createProgram();let y,_,L=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(dl).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(dl).join(`
`),_.length>0&&(_+=`
`)):(y=[Pv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+S:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),_=[Pv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.envMap?"#define "+S:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==hr?"#define TONE_MAPPING":"",a.toneMapping!==hr?ge.tonemapping_pars_fragment:"",a.toneMapping!==hr?eR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,tR("linearToOutputTexel",a.outputColorSpace),nR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(dl).join(`
`)),h=gp(h),h=Lv(h,a),h=Ov(h,a),d=gp(d),d=Lv(d,a),d=Ov(d,a),h=zv(h),d=zv(d),a.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",a.glslVersion===Q_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Q_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=L+y+h,D=L+_+d,V=Dv(u,u.VERTEX_SHADER,N),H=Dv(u,u.FRAGMENT_SHADER,D);u.attachShader(T,V),u.attachShader(T,H),a.index0AttributeName!==void 0?u.bindAttribLocation(T,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(T,0,"position"),u.linkProgram(T);function P(z){if(o.debug.checkShaderErrors){const rt=u.getProgramInfoLog(T).trim(),it=u.getShaderInfoLog(V).trim(),tt=u.getShaderInfoLog(H).trim();let et=!0,G=!0;if(u.getProgramParameter(T,u.LINK_STATUS)===!1)if(et=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,T,V,H);else{const J=Nv(u,V,"vertex"),q=Nv(u,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(T,u.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+rt+`
`+J+`
`+q)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(it===""||tt==="")&&(G=!1);G&&(z.diagnostics={runnable:et,programLog:rt,vertexShader:{log:it,prefix:y},fragmentShader:{log:tt,prefix:_}})}u.deleteShader(V),u.deleteShader(H),B=new mc(u,T),U=rR(u,T)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let U;this.getAttributes=function(){return U===void 0&&P(this),U};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(T,QA)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(T),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=KA++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=H,this}let _R=0;class vR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new SR(n),a.set(n,s)),s}}class SR{constructor(n){this.id=_R++,this.code=n,this.usedTimes=0}}function xR(o,n,a,s,u,f,h){const d=new oS,m=new vR,v=new Set,S=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(U){return v.add(U),U===0?"uv":`uv${U}`}function y(U,C,z,rt,it){const tt=rt.fog,et=it.geometry,G=U.isMeshStandardMaterial?rt.environment:null,J=(U.isMeshStandardMaterial?a:n).get(U.envMap||G),q=J&&J.mapping===yc?J.image.height:null,St=b[U.type];U.precision!==null&&(M=u.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const xt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Wt=xt!==void 0?xt.length:0;let $t=0;et.morphAttributes.position!==void 0&&($t=1),et.morphAttributes.normal!==void 0&&($t=2),et.morphAttributes.color!==void 0&&($t=3);let de,w,W,pt;if(St){const ve=$i[St];de=ve.vertexShader,w=ve.fragmentShader}else de=U.vertexShader,w=U.fragmentShader,m.update(U),W=m.getVertexShaderID(U),pt=m.getFragmentShaderID(U);const ft=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Pt=it.isInstancedMesh===!0,kt=it.isBatchedMesh===!0,wt=!!U.map,Ut=!!U.matcap,Ae=!!J,k=!!U.aoMap,en=!!U.lightMap,re=!!U.bumpMap,ee=!!U.normalMap,Nt=!!U.displacementMap,he=!!U.emissiveMap,Ft=!!U.metalnessMap,O=!!U.roughnessMap,A=U.anisotropy>0,at=U.clearcoat>0,vt=U.dispersion>0,yt=U.iridescence>0,mt=U.sheen>0,jt=U.transmission>0,Ht=A&&!!U.anisotropyMap,Gt=at&&!!U.clearcoatMap,me=at&&!!U.clearcoatNormalMap,At=at&&!!U.clearcoatRoughnessMap,_t=yt&&!!U.iridescenceMap,Tt=yt&&!!U.iridescenceThicknessMap,Xt=mt&&!!U.sheenColorMap,Ot=mt&&!!U.sheenRoughnessMap,te=!!U.specularMap,Yt=!!U.specularColorMap,ie=!!U.specularIntensityMap,F=jt&&!!U.transmissionMap,Et=jt&&!!U.thicknessMap,lt=!!U.gradientMap,dt=!!U.alphaMap,Dt=U.alphaTest>0,Rt=!!U.alphaHash,Qt=!!U.extensions;let Ce=hr;U.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ce=o.toneMapping);const sn={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:de,fragmentShader:w,defines:U.defines,customVertexShaderID:W,customFragmentShaderID:pt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:kt,batchingColor:kt&&it._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&it.instanceColor!==null,instancingMorph:Pt&&it.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:co,alphaToCoverage:!!U.alphaToCoverage,map:wt,matcap:Ut,envMap:Ae,envMapMode:Ae&&J.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:en,bumpMap:re,normalMap:ee,displacementMap:x&&Nt,emissiveMap:he,normalMapObjectSpace:ee&&U.normalMapType===nE,normalMapTangentSpace:ee&&U.normalMapType===eE,metalnessMap:Ft,roughnessMap:O,anisotropy:A,anisotropyMap:Ht,clearcoat:at,clearcoatMap:Gt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:vt,iridescence:yt,iridescenceMap:_t,iridescenceThicknessMap:Tt,sheen:mt,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:te,specularColorMap:Yt,specularIntensityMap:ie,transmission:jt,transmissionMap:F,thicknessMap:Et,gradientMap:lt,opaque:U.transparent===!1&&U.blending===no&&U.alphaToCoverage===!1,alphaMap:dt,alphaTest:Dt,alphaHash:Rt,combine:U.combine,mapUv:wt&&T(U.map.channel),aoMapUv:k&&T(U.aoMap.channel),lightMapUv:en&&T(U.lightMap.channel),bumpMapUv:re&&T(U.bumpMap.channel),normalMapUv:ee&&T(U.normalMap.channel),displacementMapUv:Nt&&T(U.displacementMap.channel),emissiveMapUv:he&&T(U.emissiveMap.channel),metalnessMapUv:Ft&&T(U.metalnessMap.channel),roughnessMapUv:O&&T(U.roughnessMap.channel),anisotropyMapUv:Ht&&T(U.anisotropyMap.channel),clearcoatMapUv:Gt&&T(U.clearcoatMap.channel),clearcoatNormalMapUv:me&&T(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&T(U.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&T(U.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&T(U.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&T(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(U.sheenRoughnessMap.channel),specularMapUv:te&&T(U.specularMap.channel),specularColorMapUv:Yt&&T(U.specularColorMap.channel),specularIntensityMapUv:ie&&T(U.specularIntensityMap.channel),transmissionMapUv:F&&T(U.transmissionMap.channel),thicknessMapUv:Et&&T(U.thicknessMap.channel),alphaMapUv:dt&&T(U.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(ee||A),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!et.attributes.uv&&(wt||dt),fog:!!tt,useFog:U.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Ct,skinning:it.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:$t,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ce,decodeVideoTexture:wt&&U.map.isVideoTexture===!0&&Ne.getTransfer(U.map.colorSpace)===Ge,decodeVideoTextureEmissive:he&&U.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(U.emissiveMap.colorSpace)===Ge,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===ta,flipSided:U.side===$n,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:Qt&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&U.extensions.multiDraw===!0||kt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return sn.vertexUv1s=v.has(1),sn.vertexUv2s=v.has(2),sn.vertexUv3s=v.has(3),v.clear(),sn}function _(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const z in U.defines)C.push(z),C.push(U.defines[z]);return U.isRawShaderMaterial===!1&&(L(C,U),N(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function L(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function N(U,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const C=b[U.type];let z;if(C){const rt=$i[C];z=ZE.clone(rt.uniforms)}else z=U.uniforms;return z}function V(U,C){let z;for(let rt=0,it=S.length;rt<it;rt++){const tt=S[rt];if(tt.cacheKey===C){z=tt,++z.usedTimes;break}}return z===void 0&&(z=new gR(o,C,U,f),S.push(z)),z}function H(U){if(--U.usedTimes===0){const C=S.indexOf(U);S[C]=S[S.length-1],S.pop(),U.destroy()}}function P(U){m.remove(U)}function B(){m.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:V,releaseProgram:H,releaseShaderCache:P,programs:S,dispose:B}}function yR(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function MR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function Iv(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function Bv(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(p,x,M,b,T,y){let _=o[n];return _===void 0?(_={id:p.id,object:p,geometry:x,material:M,groupOrder:b,renderOrder:p.renderOrder,z:T,group:y},o[n]=_):(_.id=p.id,_.object=p,_.geometry=x,_.material=M,_.groupOrder=b,_.renderOrder=p.renderOrder,_.z=T,_.group=y),n++,_}function d(p,x,M,b,T,y){const _=h(p,x,M,b,T,y);M.transmission>0?s.push(_):M.transparent===!0?u.push(_):a.push(_)}function m(p,x,M,b,T,y){const _=h(p,x,M,b,T,y);M.transmission>0?s.unshift(_):M.transparent===!0?u.unshift(_):a.unshift(_)}function v(p,x){a.length>1&&a.sort(p||MR),s.length>1&&s.sort(x||Iv),u.length>1&&u.sort(x||Iv)}function S(){for(let p=n,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:m,finish:S,sort:v}}function ER(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new Bv,o.set(s,[h])):u>=f.length?(h=new Bv,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function TR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ct,color:new ze};break;case"SpotLight":a={position:new ct,direction:new ct,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ct,color:new ze,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ct,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":a={color:new ze,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[n.id]=a,a}}}function bR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let AR=0;function RR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function CR(o){const n=new TR,a=bR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new ct);const u=new ct,f=new gn,h=new gn;function d(v){let S=0,p=0,x=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,b=0,T=0,y=0,_=0,L=0,N=0,D=0,V=0,H=0,P=0;v.sort(RR);for(let U=0,C=v.length;U<C;U++){const z=v[U],rt=z.color,it=z.intensity,tt=z.distance,et=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)S+=rt.r*it,p+=rt.g*it,x+=rt.b*it;else if(z.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(z.sh.coefficients[G],it);P++}else if(z.isDirectionalLight){const G=n.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const J=z.shadow,q=a.get(z);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.directionalShadow[M]=q,s.directionalShadowMap[M]=et,s.directionalShadowMatrix[M]=z.shadow.matrix,L++}s.directional[M]=G,M++}else if(z.isSpotLight){const G=n.get(z);G.position.setFromMatrixPosition(z.matrixWorld),G.color.copy(rt).multiplyScalar(it),G.distance=tt,G.coneCos=Math.cos(z.angle),G.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),G.decay=z.decay,s.spot[T]=G;const J=z.shadow;if(z.map&&(s.spotLightMap[V]=z.map,V++,J.updateMatrices(z),z.castShadow&&H++),s.spotLightMatrix[T]=J.matrix,z.castShadow){const q=a.get(z);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.spotShadow[T]=q,s.spotShadowMap[T]=et,D++}T++}else if(z.isRectAreaLight){const G=n.get(z);G.color.copy(rt).multiplyScalar(it),G.halfWidth.set(z.width*.5,0,0),G.halfHeight.set(0,z.height*.5,0),s.rectArea[y]=G,y++}else if(z.isPointLight){const G=n.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),G.distance=z.distance,G.decay=z.decay,z.castShadow){const J=z.shadow,q=a.get(z);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,s.pointShadow[b]=q,s.pointShadowMap[b]=et,s.pointShadowMatrix[b]=z.shadow.matrix,N++}s.point[b]=G,b++}else if(z.isHemisphereLight){const G=n.get(z);G.skyColor.copy(z.color).multiplyScalar(it),G.groundColor.copy(z.groundColor).multiplyScalar(it),s.hemi[_]=G,_++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=p,s.ambient[2]=x;const B=s.hash;(B.directionalLength!==M||B.pointLength!==b||B.spotLength!==T||B.rectAreaLength!==y||B.hemiLength!==_||B.numDirectionalShadows!==L||B.numPointShadows!==N||B.numSpotShadows!==D||B.numSpotMaps!==V||B.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=y,s.point.length=b,s.hemi.length=_,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+V-H,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=P,B.directionalLength=M,B.pointLength=b,B.spotLength=T,B.rectAreaLength=y,B.hemiLength=_,B.numDirectionalShadows=L,B.numPointShadows=N,B.numSpotShadows=D,B.numSpotMaps=V,B.numLightProbes=P,s.version=AR++)}function m(v,S){let p=0,x=0,M=0,b=0,T=0;const y=S.matrixWorldInverse;for(let _=0,L=v.length;_<L;_++){const N=v[_];if(N.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(N.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),b++}else if(N.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),x++}else if(N.isHemisphereLight){const D=s.hemi[T];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),T++}}}return{setup:d,setupView:m,state:s}}function Fv(o){const n=new CR(o),a=[],s=[];function u(S){v.camera=S,a.length=0,s.length=0}function f(S){a.push(S)}function h(S){s.push(S)}function d(){n.setup(a)}function m(S){n.setupView(a,S)}const v={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:v,setupLights:d,setupLightsView:m,pushLight:f,pushShadow:h}}function wR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new Fv(o),n.set(u,[d])):f>=h.length?(d=new Fv(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const DR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UR=`uniform sampler2D shadow_pass;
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
}`;function NR(o,n,a){let s=new mS;const u=new Ye,f=new Ye,h=new un,d=new aT({depthPacking:tE}),m=new rT,v={},S=a.maxTextureSize,p={[pr]:$n,[$n]:pr,[ta]:ta},x=new Da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:DR,fragmentShader:UR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new mr;b.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ea(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kv;let _=this.type;this.render=function(H,P,B){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||H.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(dr),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const it=_!==Ta&&this.type===Ta,tt=_===Ta&&this.type!==Ta;for(let et=0,G=H.length;et<G;et++){const J=H[et],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;u.copy(q.mapSize);const St=q.getFrameExtents();if(u.multiply(St),f.copy(q.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/St.x),u.x=f.x*St.x,q.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/St.y),u.y=f.y*St.y,q.mapSize.y=f.y)),q.map===null||it===!0||tt===!0){const Wt=this.type!==Ta?{minFilter:Fi,magFilter:Fi}:{};q.map!==null&&q.map.dispose(),q.map=new Qr(u.x,u.y,Wt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const xt=q.getViewportCount();for(let Wt=0;Wt<xt;Wt++){const $t=q.getViewport(Wt);h.set(f.x*$t.x,f.y*$t.y,f.x*$t.z,f.y*$t.w),rt.viewport(h),q.updateMatrices(J,Wt),s=q.getFrustum(),D(P,B,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===Ta&&L(q,B),q.needsUpdate=!1}_=this.type,y.needsUpdate=!1,o.setRenderTarget(U,C,z)};function L(H,P){const B=n.update(T);x.defines.VSM_SAMPLES!==H.blurSamples&&(x.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Qr(u.x,u.y)),x.uniforms.shadow_pass.value=H.map.texture,x.uniforms.resolution.value=H.mapSize,x.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(P,null,B,x,T,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(P,null,B,M,T,null)}function N(H,P,B,U){let C=null;const z=B.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(z!==void 0)C=z;else if(C=B.isPointLight===!0?m:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const rt=C.uuid,it=P.uuid;let tt=v[rt];tt===void 0&&(tt={},v[rt]=tt);let et=tt[it];et===void 0&&(et=C.clone(),tt[it]=et,P.addEventListener("dispose",V)),C=et}if(C.visible=P.visible,C.wireframe=P.wireframe,U===Ta?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const rt=o.properties.get(C);rt.light=B}return C}function D(H,P,B,U,C){if(H.visible===!1)return;if(H.layers.test(P.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&C===Ta)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,H.matrixWorld);const it=n.update(H),tt=H.material;if(Array.isArray(tt)){const et=it.groups;for(let G=0,J=et.length;G<J;G++){const q=et[G],St=tt[q.materialIndex];if(St&&St.visible){const xt=N(H,St,U,C);H.onBeforeShadow(o,H,P,B,it,xt,q),o.renderBufferDirect(B,null,it,xt,H,q),H.onAfterShadow(o,H,P,B,it,xt,q)}}}else if(tt.visible){const et=N(H,tt,U,C);H.onBeforeShadow(o,H,P,B,it,et,null),o.renderBufferDirect(B,null,it,et,H,null),H.onAfterShadow(o,H,P,B,it,et,null)}}const rt=H.children;for(let it=0,tt=rt.length;it<tt;it++)D(rt[it],P,B,U,C)}function V(H){H.target.removeEventListener("dispose",V);for(const B in v){const U=v[B],C=H.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const LR={[Lh]:Oh,[zh]:Bh,[Ph]:Fh,[ro]:Ih,[Oh]:Lh,[Bh]:zh,[Fh]:Ph,[Ih]:ro};function OR(o,n){function a(){let F=!1;const Et=new un;let lt=null;const dt=new un(0,0,0,0);return{setMask:function(Dt){lt!==Dt&&!F&&(o.colorMask(Dt,Dt,Dt,Dt),lt=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Rt,Qt,Ce,sn){sn===!0&&(Dt*=Ce,Rt*=Ce,Qt*=Ce),Et.set(Dt,Rt,Qt,Ce),dt.equals(Et)===!1&&(o.clearColor(Dt,Rt,Qt,Ce),dt.copy(Et))},reset:function(){F=!1,lt=null,dt.set(-1,0,0,0)}}}function s(){let F=!1,Et=!1,lt=null,dt=null,Dt=null;return{setReversed:function(Rt){if(Et!==Rt){const Qt=n.get("EXT_clip_control");Et?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Dt;Dt=null,this.setClear(Ce)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?ft(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(Rt){lt!==Rt&&!F&&(o.depthMask(Rt),lt=Rt)},setFunc:function(Rt){if(Et&&(Rt=LR[Rt]),dt!==Rt){switch(Rt){case Lh:o.depthFunc(o.NEVER);break;case Oh:o.depthFunc(o.ALWAYS);break;case zh:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case Ph:o.depthFunc(o.EQUAL);break;case Ih:o.depthFunc(o.GEQUAL);break;case Bh:o.depthFunc(o.GREATER);break;case Fh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}dt=Rt}},setLocked:function(Rt){F=Rt},setClear:function(Rt){Dt!==Rt&&(Et&&(Rt=1-Rt),o.clearDepth(Rt),Dt=Rt)},reset:function(){F=!1,lt=null,dt=null,Dt=null,Et=!1}}}function u(){let F=!1,Et=null,lt=null,dt=null,Dt=null,Rt=null,Qt=null,Ce=null,sn=null;return{setTest:function(ve){F||(ve?ft(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(ve){Et!==ve&&!F&&(o.stencilMask(ve),Et=ve)},setFunc:function(ve,Fe,on){(lt!==ve||dt!==Fe||Dt!==on)&&(o.stencilFunc(ve,Fe,on),lt=ve,dt=Fe,Dt=on)},setOp:function(ve,Fe,on){(Rt!==ve||Qt!==Fe||Ce!==on)&&(o.stencilOp(ve,Fe,on),Rt=ve,Qt=Fe,Ce=on)},setLocked:function(ve){F=ve},setClear:function(ve){sn!==ve&&(o.clearStencil(ve),sn=ve)},reset:function(){F=!1,Et=null,lt=null,dt=null,Dt=null,Rt=null,Qt=null,Ce=null,sn=null}}}const f=new a,h=new s,d=new u,m=new WeakMap,v=new WeakMap;let S={},p={},x=new WeakMap,M=[],b=null,T=!1,y=null,_=null,L=null,N=null,D=null,V=null,H=null,P=new ze(0,0,0),B=0,U=!1,C=null,z=null,rt=null,it=null,tt=null;const et=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let St=null,xt={};const Wt=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),de=new un().fromArray(Wt),w=new un().fromArray($t);function W(F,Et,lt,dt){const Dt=new Uint8Array(4),Rt=o.createTexture();o.bindTexture(F,Rt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<lt;Qt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Et,0,o.RGBA,1,1,dt,0,o.RGBA,o.UNSIGNED_BYTE,Dt):o.texImage2D(Et+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Dt);return Rt}const pt={};pt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(ro),re(!1),ee(k_),ft(o.CULL_FACE),k(dr);function ft(F){S[F]!==!0&&(o.enable(F),S[F]=!0)}function Ct(F){S[F]!==!1&&(o.disable(F),S[F]=!1)}function Pt(F,Et){return p[F]!==Et?(o.bindFramebuffer(F,Et),p[F]=Et,F===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Et),F===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Et),!0):!1}function kt(F,Et){let lt=M,dt=!1;if(F){lt=x.get(Et),lt===void 0&&(lt=[],x.set(Et,lt));const Dt=F.textures;if(lt.length!==Dt.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let Rt=0,Qt=Dt.length;Rt<Qt;Rt++)lt[Rt]=o.COLOR_ATTACHMENT0+Rt;lt.length=Dt.length,dt=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,dt=!0);dt&&o.drawBuffers(lt)}function wt(F){return b!==F?(o.useProgram(F),b=F,!0):!1}const Ut={[Yr]:o.FUNC_ADD,[AM]:o.FUNC_SUBTRACT,[RM]:o.FUNC_REVERSE_SUBTRACT};Ut[CM]=o.MIN,Ut[wM]=o.MAX;const Ae={[DM]:o.ZERO,[UM]:o.ONE,[NM]:o.SRC_COLOR,[Uh]:o.SRC_ALPHA,[BM]:o.SRC_ALPHA_SATURATE,[PM]:o.DST_COLOR,[OM]:o.DST_ALPHA,[LM]:o.ONE_MINUS_SRC_COLOR,[Nh]:o.ONE_MINUS_SRC_ALPHA,[IM]:o.ONE_MINUS_DST_COLOR,[zM]:o.ONE_MINUS_DST_ALPHA,[FM]:o.CONSTANT_COLOR,[HM]:o.ONE_MINUS_CONSTANT_COLOR,[GM]:o.CONSTANT_ALPHA,[VM]:o.ONE_MINUS_CONSTANT_ALPHA};function k(F,Et,lt,dt,Dt,Rt,Qt,Ce,sn,ve){if(F===dr){T===!0&&(Ct(o.BLEND),T=!1);return}if(T===!1&&(ft(o.BLEND),T=!0),F!==bM){if(F!==y||ve!==U){if((_!==Yr||D!==Yr)&&(o.blendEquation(o.FUNC_ADD),_=Yr,D=Yr),ve)switch(F){case no:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Y_:o.blendFunc(o.ONE,o.ONE);break;case q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case W_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case no:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Y_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case q_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case W_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}L=null,N=null,V=null,H=null,P.set(0,0,0),B=0,y=F,U=ve}return}Dt=Dt||Et,Rt=Rt||lt,Qt=Qt||dt,(Et!==_||Dt!==D)&&(o.blendEquationSeparate(Ut[Et],Ut[Dt]),_=Et,D=Dt),(lt!==L||dt!==N||Rt!==V||Qt!==H)&&(o.blendFuncSeparate(Ae[lt],Ae[dt],Ae[Rt],Ae[Qt]),L=lt,N=dt,V=Rt,H=Qt),(Ce.equals(P)===!1||sn!==B)&&(o.blendColor(Ce.r,Ce.g,Ce.b,sn),P.copy(Ce),B=sn),y=F,U=!1}function en(F,Et){F.side===ta?Ct(o.CULL_FACE):ft(o.CULL_FACE);let lt=F.side===$n;Et&&(lt=!lt),re(lt),F.blending===no&&F.transparent===!1?k(dr):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const dt=F.stencilWrite;d.setTest(dt),dt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){C!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),C=F)}function ee(F){F!==MM?(ft(o.CULL_FACE),F!==z&&(F===k_?o.cullFace(o.BACK):F===EM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),z=F}function Nt(F){F!==rt&&(G&&o.lineWidth(F),rt=F)}function he(F,Et,lt){F?(ft(o.POLYGON_OFFSET_FILL),(it!==Et||tt!==lt)&&(o.polygonOffset(Et,lt),it=Et,tt=lt)):Ct(o.POLYGON_OFFSET_FILL)}function Ft(F){F?ft(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function O(F){F===void 0&&(F=o.TEXTURE0+et-1),St!==F&&(o.activeTexture(F),St=F)}function A(F,Et,lt){lt===void 0&&(St===null?lt=o.TEXTURE0+et-1:lt=St);let dt=xt[lt];dt===void 0&&(dt={type:void 0,texture:void 0},xt[lt]=dt),(dt.type!==F||dt.texture!==Et)&&(St!==lt&&(o.activeTexture(lt),St=lt),o.bindTexture(F,Et||pt[F]),dt.type=F,dt.texture=Et)}function at(){const F=xt[St];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function vt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{o.texStorage2D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{o.texImage2D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{o.texImage3D.apply(o,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(F){de.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),de.copy(F))}function Ot(F){w.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),w.copy(F))}function te(F,Et){let lt=v.get(Et);lt===void 0&&(lt=new WeakMap,v.set(Et,lt));let dt=lt.get(F);dt===void 0&&(dt=o.getUniformBlockIndex(Et,F.name),lt.set(F,dt))}function Yt(F,Et){const dt=v.get(Et).get(F);m.get(Et)!==dt&&(o.uniformBlockBinding(Et,dt,F.__bindingPointIndex),m.set(Et,dt))}function ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},St=null,xt={},p={},x=new WeakMap,M=[],b=null,T=!1,y=null,_=null,L=null,N=null,D=null,V=null,H=null,P=new ze(0,0,0),B=0,U=!1,C=null,z=null,rt=null,it=null,tt=null,de.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Ct,bindFramebuffer:Pt,drawBuffers:kt,useProgram:wt,setBlending:k,setMaterial:en,setFlipSided:re,setCullFace:ee,setLineWidth:Nt,setPolygonOffset:he,setScissorTest:Ft,activeTexture:O,bindTexture:A,unbindTexture:at,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:_t,texImage3D:Tt,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:me,texStorage3D:At,texSubImage2D:mt,texSubImage3D:jt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Gt,scissor:Xt,viewport:Ot,reset:ie}}function zR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Ye,S=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,A){return M?new OffscreenCanvas(O,A):xc("canvas")}function T(O,A,at){let vt=1;const yt=Ft(O);if((yt.width>at||yt.height>at)&&(vt=at/Math.max(yt.width,yt.height)),vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(vt*yt.width),jt=Math.floor(vt*yt.height);p===void 0&&(p=b(mt,jt));const Ht=A?b(mt,jt):p;return Ht.width=mt,Ht.height=jt,Ht.getContext("2d").drawImage(O,0,0,mt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+jt+")."),Ht}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function y(O){return O.generateMipmaps}function _(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,A,at,vt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=A;if(A===o.RED&&(at===o.FLOAT&&(mt=o.R32F),at===o.HALF_FLOAT&&(mt=o.R16F),at===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.R8UI),at===o.UNSIGNED_SHORT&&(mt=o.R16UI),at===o.UNSIGNED_INT&&(mt=o.R32UI),at===o.BYTE&&(mt=o.R8I),at===o.SHORT&&(mt=o.R16I),at===o.INT&&(mt=o.R32I)),A===o.RG&&(at===o.FLOAT&&(mt=o.RG32F),at===o.HALF_FLOAT&&(mt=o.RG16F),at===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RG8UI),at===o.UNSIGNED_SHORT&&(mt=o.RG16UI),at===o.UNSIGNED_INT&&(mt=o.RG32UI),at===o.BYTE&&(mt=o.RG8I),at===o.SHORT&&(mt=o.RG16I),at===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),at===o.UNSIGNED_INT&&(mt=o.RGB32UI),at===o.BYTE&&(mt=o.RGB8I),at===o.SHORT&&(mt=o.RGB16I),at===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),at===o.UNSIGNED_INT&&(mt=o.RGBA32UI),at===o.BYTE&&(mt=o.RGBA8I),at===o.SHORT&&(mt=o.RGBA16I),at===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const jt=yt?vc:Ne.getTransfer(vt);at===o.FLOAT&&(mt=o.RGBA32F),at===o.HALF_FLOAT&&(mt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(mt=jt===Ge?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),mt}function D(O,A){let at;return O?A===null||A===jr||A===lo?at=o.DEPTH24_STENCIL8:A===ba?at=o.DEPTH32F_STENCIL8:A===gl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jr||A===lo?at=o.DEPTH_COMPONENT24:A===ba?at=o.DEPTH_COMPONENT32F:A===gl&&(at=o.DEPTH_COMPONENT16),at}function V(O,A){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Fi&&O.minFilter!==Ii?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function H(O){const A=O.target;A.removeEventListener("dispose",H),B(A),A.isVideoTexture&&S.delete(A)}function P(O){const A=O.target;A.removeEventListener("dispose",P),C(A)}function B(O){const A=s.get(O);if(A.__webglInit===void 0)return;const at=O.source,vt=x.get(at);if(vt){const yt=vt[A.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&U(O),Object.keys(vt).length===0&&x.delete(at)}s.remove(O)}function U(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const at=O.source,vt=x.get(at);delete vt[A.__cacheKey],h.memory.textures--}function C(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(A.__webglFramebuffer[vt]))for(let yt=0;yt<A.__webglFramebuffer[vt].length;yt++)o.deleteFramebuffer(A.__webglFramebuffer[vt][yt]);else o.deleteFramebuffer(A.__webglFramebuffer[vt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[vt])}else{if(Array.isArray(A.__webglFramebuffer))for(let vt=0;vt<A.__webglFramebuffer.length;vt++)o.deleteFramebuffer(A.__webglFramebuffer[vt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let vt=0;vt<A.__webglColorRenderbuffer.length;vt++)A.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[vt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=O.textures;for(let vt=0,yt=at.length;vt<yt;vt++){const mt=s.get(at[vt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),s.remove(at[vt])}s.remove(O)}let z=0;function rt(){z=0}function it(){const O=z;return O>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),z+=1,O}function tt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function et(O,A){const at=s.get(O);if(O.isVideoTexture&&Nt(O),O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){const vt=O.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(at,O,A);return}}a.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function G(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){w(at,O,A);return}a.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function J(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){w(at,O,A);return}a.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function q(O,A){const at=s.get(O);if(O.version>0&&at.__version!==O.version){W(at,O,A);return}a.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const St={[Vh]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[Xh]:o.MIRRORED_REPEAT},xt={[Fi]:o.NEAREST,[JM]:o.NEAREST_MIPMAP_NEAREST,[Xu]:o.NEAREST_MIPMAP_LINEAR,[Ii]:o.LINEAR,[eh]:o.LINEAR_MIPMAP_NEAREST,[fr]:o.LINEAR_MIPMAP_LINEAR},Wt={[iE]:o.NEVER,[uE]:o.ALWAYS,[aE]:o.LESS,[iS]:o.LEQUAL,[rE]:o.EQUAL,[lE]:o.GEQUAL,[sE]:o.GREATER,[oE]:o.NOTEQUAL};function $t(O,A){if(A.type===ba&&n.has("OES_texture_float_linear")===!1&&(A.magFilter===Ii||A.magFilter===eh||A.magFilter===Xu||A.magFilter===fr||A.minFilter===Ii||A.minFilter===eh||A.minFilter===Xu||A.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,St[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,St[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,St[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fi||A.minFilter!==Xu&&A.minFilter!==fr||A.type===ba&&n.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=n.get("EXT_texture_filter_anisotropic");o.texParameterf(O,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function de(O,A){let at=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",H));const vt=A.source;let yt=x.get(vt);yt===void 0&&(yt={},x.set(vt,yt));const mt=tt(A);if(mt!==O.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),yt[mt].usedTimes++;const jt=yt[O.__cacheKey];jt!==void 0&&(yt[O.__cacheKey].usedTimes--,jt.usedTimes===0&&U(A)),O.__cacheKey=mt,O.__webglTexture=yt[mt].texture}return at}function w(O,A,at){let vt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=o.TEXTURE_3D);const yt=de(O,A),mt=A.source;a.bindTexture(vt,O.__webglTexture,o.TEXTURE0+at);const jt=s.get(mt);if(mt.version!==jt.__version||yt===!0){a.activeTexture(o.TEXTURE0+at);const Ht=Ne.getPrimaries(Ne.workingColorSpace),Gt=A.colorSpace===cr?null:Ne.getPrimaries(A.colorSpace),me=A.colorSpace===cr||Ht===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=T(A.image,!1,u.maxTextureSize);At=he(A,At);const _t=f.convert(A.format,A.colorSpace),Tt=f.convert(A.type);let Xt=N(A.internalFormat,_t,Tt,A.colorSpace,A.isVideoTexture);$t(vt,A);let Ot;const te=A.mipmaps,Yt=A.isVideoTexture!==!0,ie=jt.__version===void 0||yt===!0,F=mt.dataReady,Et=V(A,At);if(A.isDepthTexture)Xt=D(A.format===uo,A.type),ie&&(Yt?a.texStorage2D(o.TEXTURE_2D,1,Xt,At.width,At.height):a.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,_t,Tt,null));else if(A.isDataTexture)if(te.length>0){Yt&&ie&&a.texStorage2D(o.TEXTURE_2D,Et,Xt,te[0].width,te[0].height);for(let lt=0,dt=te.length;lt<dt;lt++)Ot=te[lt],Yt?F&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,_t,Tt,Ot.data):a.texImage2D(o.TEXTURE_2D,lt,Xt,Ot.width,Ot.height,0,_t,Tt,Ot.data);A.generateMipmaps=!1}else Yt?(ie&&a.texStorage2D(o.TEXTURE_2D,Et,Xt,At.width,At.height),F&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,_t,Tt,At.data)):a.texImage2D(o.TEXTURE_2D,0,Xt,At.width,At.height,0,_t,Tt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Yt&&ie&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Et,Xt,te[0].width,te[0].height,At.depth);for(let lt=0,dt=te.length;lt<dt;lt++)if(Ot=te[lt],A.format!==Bi)if(_t!==null)if(Yt){if(F)if(A.layerUpdates.size>0){const Dt=mv(Ot.width,Ot.height,A.format,A.type);for(const Rt of A.layerUpdates){const Qt=Ot.data.subarray(Rt*Dt/Ot.data.BYTES_PER_ELEMENT,(Rt+1)*Dt/Ot.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,Rt,Ot.width,Ot.height,1,_t,Qt)}A.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,_t,Ot.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,Xt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?F&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,_t,Tt,Ot.data):a.texImage3D(o.TEXTURE_2D_ARRAY,lt,Xt,Ot.width,Ot.height,At.depth,0,_t,Tt,Ot.data)}else{Yt&&ie&&a.texStorage2D(o.TEXTURE_2D,Et,Xt,te[0].width,te[0].height);for(let lt=0,dt=te.length;lt<dt;lt++)Ot=te[lt],A.format!==Bi?_t!==null?Yt?F&&a.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,_t,Ot.data):a.compressedTexImage2D(o.TEXTURE_2D,lt,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?F&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,_t,Tt,Ot.data):a.texImage2D(o.TEXTURE_2D,lt,Xt,Ot.width,Ot.height,0,_t,Tt,Ot.data)}else if(A.isDataArrayTexture)if(Yt){if(ie&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Et,Xt,At.width,At.height,At.depth),F)if(A.layerUpdates.size>0){const lt=mv(At.width,At.height,A.format,A.type);for(const dt of A.layerUpdates){const Dt=At.data.subarray(dt*lt/At.data.BYTES_PER_ELEMENT,(dt+1)*lt/At.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,dt,At.width,At.height,1,_t,Tt,Dt)}A.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,_t,Tt,At.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Xt,At.width,At.height,At.depth,0,_t,Tt,At.data);else if(A.isData3DTexture)Yt?(ie&&a.texStorage3D(o.TEXTURE_3D,Et,Xt,At.width,At.height,At.depth),F&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,_t,Tt,At.data)):a.texImage3D(o.TEXTURE_3D,0,Xt,At.width,At.height,At.depth,0,_t,Tt,At.data);else if(A.isFramebufferTexture){if(ie)if(Yt)a.texStorage2D(o.TEXTURE_2D,Et,Xt,At.width,At.height);else{let lt=At.width,dt=At.height;for(let Dt=0;Dt<Et;Dt++)a.texImage2D(o.TEXTURE_2D,Dt,Xt,lt,dt,0,_t,Tt,null),lt>>=1,dt>>=1}}else if(te.length>0){if(Yt&&ie){const lt=Ft(te[0]);a.texStorage2D(o.TEXTURE_2D,Et,Xt,lt.width,lt.height)}for(let lt=0,dt=te.length;lt<dt;lt++)Ot=te[lt],Yt?F&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,_t,Tt,Ot):a.texImage2D(o.TEXTURE_2D,lt,Xt,_t,Tt,Ot);A.generateMipmaps=!1}else if(Yt){if(ie){const lt=Ft(At);a.texStorage2D(o.TEXTURE_2D,Et,Xt,lt.width,lt.height)}F&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,_t,Tt,At)}else a.texImage2D(o.TEXTURE_2D,0,Xt,_t,Tt,At);y(A)&&_(vt),jt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function W(O,A,at){if(A.image.length!==6)return;const vt=de(O,A),yt=A.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+at);const mt=s.get(yt);if(yt.version!==mt.__version||vt===!0){a.activeTexture(o.TEXTURE0+at);const jt=Ne.getPrimaries(Ne.workingColorSpace),Ht=A.colorSpace===cr?null:Ne.getPrimaries(A.colorSpace),Gt=A.colorSpace===cr||jt===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,_t=[];for(let dt=0;dt<6;dt++)!me&&!At?_t[dt]=T(A.image[dt],!0,u.maxCubemapSize):_t[dt]=At?A.image[dt].image:A.image[dt],_t[dt]=he(A,_t[dt]);const Tt=_t[0],Xt=f.convert(A.format,A.colorSpace),Ot=f.convert(A.type),te=N(A.internalFormat,Xt,Ot,A.colorSpace),Yt=A.isVideoTexture!==!0,ie=mt.__version===void 0||vt===!0,F=yt.dataReady;let Et=V(A,Tt);$t(o.TEXTURE_CUBE_MAP,A);let lt;if(me){Yt&&ie&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Et,te,Tt.width,Tt.height);for(let dt=0;dt<6;dt++){lt=_t[dt].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){const Rt=lt[Dt];A.format!==Bi?Xt!==null?Yt?F&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,Rt.width,Rt.height,Xt,Rt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,te,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?F&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,0,0,Rt.width,Rt.height,Xt,Ot,Rt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt,te,Rt.width,Rt.height,0,Xt,Ot,Rt.data)}}}else{if(lt=A.mipmaps,Yt&&ie){lt.length>0&&Et++;const dt=Ft(_t[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Et,te,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(At){Yt?F&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,_t[dt].width,_t[dt].height,Xt,Ot,_t[dt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,_t[dt].width,_t[dt].height,0,Xt,Ot,_t[dt].data);for(let Dt=0;Dt<lt.length;Dt++){const Qt=lt[Dt].image[dt].image;Yt?F&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,Qt.width,Qt.height,Xt,Ot,Qt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,te,Qt.width,Qt.height,0,Xt,Ot,Qt.data)}}else{Yt?F&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Xt,Ot,_t[dt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,te,Xt,Ot,_t[dt]);for(let Dt=0;Dt<lt.length;Dt++){const Rt=lt[Dt];Yt?F&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,0,0,Xt,Ot,Rt.image[dt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Dt+1,te,Xt,Ot,Rt.image[dt])}}}y(A)&&_(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function pt(O,A,at,vt,yt,mt){const jt=f.convert(at.format,at.colorSpace),Ht=f.convert(at.type),Gt=N(at.internalFormat,jt,Ht,at.colorSpace),me=s.get(A),At=s.get(at);if(At.__renderTarget=A,!me.__hasExternalTextures){const _t=Math.max(1,A.width>>mt),Tt=Math.max(1,A.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,mt,Gt,_t,Tt,A.depth,0,jt,Ht,null):a.texImage2D(yt,mt,Gt,_t,Tt,0,jt,Ht,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),ee(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,yt,At.__webglTexture,0,re(A)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,yt,At.__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(O,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const vt=A.depthTexture,yt=vt&&vt.isDepthTexture?vt.type:null,mt=D(A.stencilBuffer,yt),jt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=re(A);ee(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ht,mt,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ht,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,O)}else{const vt=A.textures;for(let yt=0;yt<vt.length;yt++){const mt=vt[yt],jt=f.convert(mt.format,mt.colorSpace),Ht=f.convert(mt.type),Gt=N(mt.internalFormat,jt,Ht,mt.colorSpace),me=re(A);at&&ee(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,me,Gt,A.width,A.height):ee(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,me,Gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(A.depthTexture);vt.__renderTarget=A,(!vt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),et(A.depthTexture,0);const yt=vt.__webglTexture,mt=re(A);if(A.depthTexture.format===io)ee(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(A.depthTexture.format===uo)ee(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Pt(O){const A=s.get(O),at=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const vt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){const yt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",yt)};vt.addEventListener("dispose",yt),A.__depthDisposeCallback=yt}A.__boundDepthTexture=vt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,O)}else if(at){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=o.createRenderbuffer(),ft(A.__webglDepthbuffer[vt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ft(A.__webglDepthbuffer,O,!1);else{const vt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,yt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(O,A,at){const vt=s.get(O);A!==void 0&&pt(vt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Pt(O)}function wt(O){const A=O.texture,at=s.get(O),vt=s.get(A);O.addEventListener("dispose",P);const yt=O.textures,mt=O.isWebGLCubeRenderTarget===!0,jt=yt.length>1;if(jt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=A.version,h.memory.textures++),mt){at.__webglFramebuffer=[];for(let Ht=0;Ht<6;Ht++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Ht]=[];for(let Gt=0;Gt<A.mipmaps.length;Gt++)at.__webglFramebuffer[Ht][Gt]=o.createFramebuffer()}else at.__webglFramebuffer[Ht]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ht=0;Ht<A.mipmaps.length;Ht++)at.__webglFramebuffer[Ht]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const me=s.get(yt[Ht]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&ee(O)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ht=0;Ht<yt.length;Ht++){const Gt=yt[Ht];at.__webglColorRenderbuffer[Ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ht]);const me=f.convert(Gt.format,Gt.colorSpace),At=f.convert(Gt.type),_t=N(Gt.internalFormat,me,At,Gt.colorSpace,O.isXRRenderTarget===!0),Tt=re(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Tt,_t,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(at.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){a.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),$t(o.TEXTURE_CUBE_MAP,A);for(let Ht=0;Ht<6;Ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)pt(at.__webglFramebuffer[Ht][Gt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Gt);else pt(at.__webglFramebuffer[Ht],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0);y(A)&&_(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(jt){for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const me=yt[Ht],At=s.get(me);a.bindTexture(o.TEXTURE_2D,At.__webglTexture),$t(o.TEXTURE_2D,me),pt(at.__webglFramebuffer,O,me,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,0),y(me)&&_(o.TEXTURE_2D)}a.unbindTexture()}else{let Ht=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ht,vt.__webglTexture),$t(Ht,A),A.mipmaps&&A.mipmaps.length>0)for(let Gt=0;Gt<A.mipmaps.length;Gt++)pt(at.__webglFramebuffer[Gt],O,A,o.COLOR_ATTACHMENT0,Ht,Gt);else pt(at.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ht,0);y(A)&&_(Ht),a.unbindTexture()}O.depthBuffer&&Pt(O)}function Ut(O){const A=O.textures;for(let at=0,vt=A.length;at<vt;at++){const yt=A[at];if(y(yt)){const mt=L(O),jt=s.get(yt).__webglTexture;a.bindTexture(mt,jt),_(mt),a.unbindTexture()}}}const Ae=[],k=[];function en(O){if(O.samples>0){if(ee(O)===!1){const A=O.textures,at=O.width,vt=O.height;let yt=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(O),Ht=A.length>1;if(Ht)for(let Gt=0;Gt<A.length;Gt++)a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Gt=0;Gt<A.length;Gt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Gt]);const me=s.get(A[Gt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,me,0)}o.blitFramebuffer(0,0,at,vt,0,0,at,vt,yt,o.NEAREST),m===!0&&(Ae.length=0,k.length=0,Ae.push(o.COLOR_ATTACHMENT0+Gt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ae.push(mt),k.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ae))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ht)for(let Gt=0;Gt<A.length;Gt++){a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Gt]);const me=s.get(A[Gt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,me,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function re(O){return Math.min(u.maxSamples,O.samples)}function ee(O){const A=s.get(O);return O.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(O){const A=h.render.frame;S.get(O)!==A&&(S.set(O,A),O.update())}function he(O,A){const at=O.colorSpace,vt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||at!==co&&at!==cr&&(Ne.getTransfer(at)===Ge?(vt!==Bi||yt!==Ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function Ft(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(v.width=O.naturalWidth||O.width,v.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(v.width=O.displayWidth,v.height=O.displayHeight):(v.width=O.width,v.height=O.height),v}this.allocateTextureUnit=it,this.resetTextureUnits=rt,this.setTexture2D=et,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=kt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ee}function PR(o,n){function a(s,u=cr){let f;const h=Ne.getTransfer(u);if(s===Ca)return o.UNSIGNED_BYTE;if(s===xp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===yp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===jv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Wv)return o.BYTE;if(s===Zv)return o.SHORT;if(s===gl)return o.UNSIGNED_SHORT;if(s===Sp)return o.INT;if(s===jr)return o.UNSIGNED_INT;if(s===ba)return o.FLOAT;if(s===vl)return o.HALF_FLOAT;if(s===Qv)return o.ALPHA;if(s===Kv)return o.RGB;if(s===Bi)return o.RGBA;if(s===Jv)return o.LUMINANCE;if(s===$v)return o.LUMINANCE_ALPHA;if(s===io)return o.DEPTH_COMPONENT;if(s===uo)return o.DEPTH_STENCIL;if(s===tS)return o.RED;if(s===Mp)return o.RED_INTEGER;if(s===eS)return o.RG;if(s===Ep)return o.RG_INTEGER;if(s===Tp)return o.RGBA_INTEGER;if(s===cc||s===fc||s===dc||s===hc)if(h===Ge)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===cc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===cc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===fc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kh||s===Yh||s===qh||s===Wh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===kh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===qh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Zh||s===jh||s===Qh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Zh||s===jh)return h===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Qh)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kh||s===Jh||s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Kh)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jh)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===$h)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===tp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ep)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===np)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ip)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ap)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===op)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===lp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===up)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cp)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pc||s===fp||s===dp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===pc)return h===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===fp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===nS||s===hp||s===pp||s===mp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===pc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===mp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===lo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const IR={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,m=this._grip,v=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(v&&n.hand){h=!0;for(const T of n.hand.values()){const y=a.getJointPose(T,s),_=this._getHandJoint(v,T);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const S=v.joints["index-finger-tip"],p=v.joints["thumb-tip"],x=S.position.distanceTo(p.position),M=.02,b=.005;v.inputState.pinching&&x>M+b?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!v.inputState.pinching&&x<=M-b&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else m!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(IR)))}return d!==null&&(d.visible=u!==null),m!==null&&(m.visible=f!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new fl;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}const BR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FR=`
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

}`;class HR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const u=new qn,f=n.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Da({vertexShader:BR,fragmentShader:FR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ea(new Ml(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GR extends ho{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",m=1,v=null,S=null,p=null,x=null,M=null,b=null;const T=new HR,y=a.getContextAttributes();let _=null,L=null;const N=[],D=[],V=new Ye;let H=null;const P=new bi;P.viewport=new un;const B=new bi;B.viewport=new un;const U=[P,B],C=new lT;let z=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=N[w];return W===void 0&&(W=new Ch,N[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=N[w];return W===void 0&&(W=new Ch,N[w]=W),W.getGripSpace()},this.getHand=function(w){let W=N[w];return W===void 0&&(W=new Ch,N[w]=W),W.getHandSpace()};function it(w){const W=D.indexOf(w.inputSource);if(W===-1)return;const pt=N[W];pt!==void 0&&(pt.update(w.inputSource,w.frame,v||h),pt.dispatchEvent({type:w.type,data:w.inputSource}))}function tt(){u.removeEventListener("select",it),u.removeEventListener("selectstart",it),u.removeEventListener("selectend",it),u.removeEventListener("squeeze",it),u.removeEventListener("squeezestart",it),u.removeEventListener("squeezeend",it),u.removeEventListener("end",tt),u.removeEventListener("inputsourceschange",et);for(let w=0;w<N.length;w++){const W=D[w];W!==null&&(D[w]=null,N[w].disconnect(W))}z=null,rt=null,T.reset(),n.setRenderTarget(_),M=null,x=null,p=null,u=null,L=null,de.stop(),s.isPresenting=!1,n.setPixelRatio(H),n.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(w){v=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(_=n.getRenderTarget(),u.addEventListener("select",it),u.addEventListener("selectstart",it),u.addEventListener("selectend",it),u.addEventListener("squeeze",it),u.addEventListener("squeezestart",it),u.addEventListener("squeezeend",it),u.addEventListener("end",tt),u.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await a.makeXRCompatible(),H=n.getPixelRatio(),n.getSize(V),u.enabledFeatures!==void 0&&u.enabledFeatures.includes("layers")){let pt=null,ft=null,Ct=null;y.depth&&(Ct=y.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,pt=y.stencil?uo:io,ft=y.stencil?lo:jr);const Pt={colorFormat:a.RGBA8,depthFormat:Ct,scaleFactor:f};p=new XRWebGLBinding(u,a),x=p.createProjectionLayer(Pt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),L=new Qr(x.textureWidth,x.textureHeight,{format:Bi,type:Ca,depthTexture:new gS(x.textureWidth,x.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:n.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,pt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Qr(M.framebufferWidth,M.framebufferHeight,{format:Bi,type:Ca,colorSpace:n.outputColorSpace,stencilBuffer:y.stencil})}L.isXRRenderTarget=!0,this.setFoveation(m),v=null,h=await u.requestReferenceSpace(d),de.setContext(u),de.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function et(w){for(let W=0;W<w.removed.length;W++){const pt=w.removed[W],ft=D.indexOf(pt);ft>=0&&(D[ft]=null,N[ft].disconnect(pt))}for(let W=0;W<w.added.length;W++){const pt=w.added[W];let ft=D.indexOf(pt);if(ft===-1){for(let Pt=0;Pt<N.length;Pt++)if(Pt>=D.length){D.push(pt),ft=Pt;break}else if(D[Pt]===null){D[Pt]=pt,ft=Pt;break}if(ft===-1)break}const Ct=N[ft];Ct&&Ct.connect(pt)}}const G=new ct,J=new ct;function q(w,W,pt){G.setFromMatrixPosition(W.matrixWorld),J.setFromMatrixPosition(pt.matrixWorld);const ft=G.distanceTo(J),Ct=W.projectionMatrix.elements,Pt=pt.projectionMatrix.elements,kt=Ct[14]/(Ct[10]-1),wt=Ct[14]/(Ct[10]+1),Ut=(Ct[9]+1)/Ct[5],Ae=(Ct[9]-1)/Ct[5],k=(Ct[8]-1)/Ct[0],en=(Pt[8]+1)/Pt[0],re=kt*k,ee=kt*en,Nt=ft/(-k+en),he=Nt*-k;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(he),w.translateZ(Nt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Ct[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Ft=kt+Nt,O=wt+Nt,A=re-he,at=ee+(ft-he),vt=Ut*wt/O*Ft,yt=Ae*wt/O*Ft;w.projectionMatrix.makePerspective(A,at,vt,yt,Ft,O),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function St(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let W=w.near,pt=w.far;T.texture!==null&&(T.depthNear>0&&(W=T.depthNear),T.depthFar>0&&(pt=T.depthFar)),C.near=B.near=P.near=W,C.far=B.far=P.far=pt,(z!==C.near||rt!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,rt=C.far),P.layers.mask=w.layers.mask|2,B.layers.mask=w.layers.mask|4,C.layers.mask=P.layers.mask|B.layers.mask;const ft=w.parent,Ct=C.cameras;St(C,ft);for(let Pt=0;Pt<Ct.length;Pt++)St(Ct[Pt],ft);Ct.length===2?q(C,P,B):C.projectionMatrix.copy(P.projectionMatrix),xt(w,C,ft)};function xt(w,W,pt){pt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(pt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=_l*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(w){m=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(C)};let Wt=null;function $t(w,W){if(S=W.getViewerPose(v||h),b=W,S!==null){const pt=S.views;M!==null&&(n.setRenderTargetFramebuffer(L,M.framebuffer),n.setRenderTarget(L));let ft=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,ft=!0);for(let Pt=0;Pt<pt.length;Pt++){const kt=pt[Pt];let wt=null;if(M!==null)wt=M.getViewport(kt);else{const Ae=p.getViewSubImage(x,kt);wt=Ae.viewport,Pt===0&&(n.setRenderTargetTextures(L,Ae.colorTexture,x.ignoreDepthValues?void 0:Ae.depthStencilTexture),n.setRenderTarget(L))}let Ut=U[Pt];Ut===void 0&&(Ut=new bi,Ut.layers.enable(Pt),Ut.viewport=new un,U[Pt]=Ut),Ut.matrix.fromArray(kt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(kt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(wt.x,wt.y,wt.width,wt.height),Pt===0&&(C.matrix.copy(Ut.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ft===!0&&C.cameras.push(Ut)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Pt=p.getDepthInformation(pt[0]);Pt&&Pt.isValid&&Pt.texture&&T.init(n,Pt,u.renderState)}}for(let pt=0;pt<N.length;pt++){const ft=D[pt],Ct=N[pt];ft!==null&&Ct!==void 0&&Ct.update(ft,W,v||h)}Wt&&Wt(w,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),b=null}const de=new _S;de.setAnimationLoop($t),this.setAnimationLoop=function(w){Wt=w},this.dispose=function(){}}}const Vr=new wa,VR=new gn;function XR(o,n){function a(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function s(y,_){_.color.getRGB(y.fogColor.value,dS(o)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function u(y,_,L,N,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(y,_):_.isMeshToonMaterial?(f(y,_),p(y,_)):_.isMeshPhongMaterial?(f(y,_),S(y,_)):_.isMeshStandardMaterial?(f(y,_),x(y,_),_.isMeshPhysicalMaterial&&M(y,_,D)):_.isMeshMatcapMaterial?(f(y,_),b(y,_)):_.isMeshDepthMaterial?f(y,_):_.isMeshDistanceMaterial?(f(y,_),T(y,_)):_.isMeshNormalMaterial?f(y,_):_.isLineBasicMaterial?(h(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?m(y,_,L,N):_.isSpriteMaterial?v(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,a(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,a(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,a(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===$n&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,a(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===$n&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,a(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,a(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,a(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const L=n.get(_),N=L.envMap,D=L.envMapRotation;N&&(y.envMap.value=N,Vr.copy(D),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),y.envMapRotation.value.setFromMatrix4(VR.makeRotationFromEuler(Vr)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,a(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,a(_.aoMap,y.aoMapTransform))}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,a(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function m(y,_,L,N){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*L,y.scale.value=N*.5,_.map&&(y.map.value=_.map,a(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,a(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function v(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,a(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,a(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function S(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function p(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,a(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,a(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,L){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,a(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,a(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,a(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,a(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,a(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===$n&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,a(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,a(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,a(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,a(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,a(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,a(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,a(_.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,_){_.matcap&&(y.matcap.value=_.matcap)}function T(y,_){const L=n.get(_).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function kR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,N){const D=N.program;s.uniformBlockBinding(L,D)}function v(L,N){let D=u[L.id];D===void 0&&(b(L),D=S(L),u[L.id]=D,L.addEventListener("dispose",y));const V=N.program;s.updateUBOMapping(L,V);const H=n.render.frame;f[L.id]!==H&&(x(L),f[L.id]=H)}function S(L){const N=p();L.__bindingPointIndex=N;const D=o.createBuffer(),V=L.__size,H=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function p(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=u[L.id],D=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let H=0,P=D.length;H<P;H++){const B=Array.isArray(D[H])?D[H]:[D[H]];for(let U=0,C=B.length;U<C;U++){const z=B[U];if(M(z,H,U,V)===!0){const rt=z.__offset,it=Array.isArray(z.value)?z.value:[z.value];let tt=0;for(let et=0;et<it.length;et++){const G=it[et],J=T(G);typeof G=="number"||typeof G=="boolean"?(z.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,rt+tt,z.__data)):G.isMatrix3?(z.__data[0]=G.elements[0],z.__data[1]=G.elements[1],z.__data[2]=G.elements[2],z.__data[3]=0,z.__data[4]=G.elements[3],z.__data[5]=G.elements[4],z.__data[6]=G.elements[5],z.__data[7]=0,z.__data[8]=G.elements[6],z.__data[9]=G.elements[7],z.__data[10]=G.elements[8],z.__data[11]=0):(G.toArray(z.__data,tt),tt+=J.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,N,D,V){const H=L.value,P=N+"_"+D;if(V[P]===void 0)return typeof H=="number"||typeof H=="boolean"?V[P]=H:V[P]=H.clone(),!0;{const B=V[P];if(typeof H=="number"||typeof H=="boolean"){if(B!==H)return V[P]=H,!0}else if(B.equals(H)===!1)return B.copy(H),!0}return!1}function b(L){const N=L.uniforms;let D=0;const V=16;for(let P=0,B=N.length;P<B;P++){const U=Array.isArray(N[P])?N[P]:[N[P]];for(let C=0,z=U.length;C<z;C++){const rt=U[C],it=Array.isArray(rt.value)?rt.value:[rt.value];for(let tt=0,et=it.length;tt<et;tt++){const G=it[tt],J=T(G),q=D%V,St=q%J.boundary,xt=q+St;D+=St,xt!==0&&V-xt<J.storage&&(D+=V-xt),rt.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=D,D+=J.storage}}}const H=D%V;return H>0&&(D+=V-H),L.__size=D,L.__cache={},this}function T(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function y(L){const N=L.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[N.id]),delete u[N.id],delete f[N.id]}function _(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:m,update:v,dispose:_}}class YR{constructor(n={}){const{canvas:a=AE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:v=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),T=new Int32Array(4);let y=null,_=null;const L=[],N=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=hr,this.toneMappingExposure=1;const D=this;let V=!1,H=0,P=0,B=null,U=-1,C=null;const z=new un,rt=new un;let it=null;const tt=new ze(0);let et=0,G=a.width,J=a.height,q=1,St=null,xt=null;const Wt=new un(0,0,G,J),$t=new un(0,0,G,J);let de=!1;const w=new mS;let W=!1,pt=!1;this.transmissionResolutionScale=1;const ft=new gn,Ct=new gn,Pt=new ct,kt=new un,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function Ae(){return B===null?q:1}let k=s;function en(R,Q){return a.getContext(R,Q)}try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:v,powerPreference:S,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${vp}`),a.addEventListener("webglcontextlost",dt,!1),a.addEventListener("webglcontextrestored",Dt,!1),a.addEventListener("webglcontextcreationerror",Rt,!1),k===null){const Q="webgl2";if(k=en(Q,R),k===null)throw en(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,ee,Nt,he,Ft,O,A,at,vt,yt,mt,jt,Ht,Gt,me,At,_t,Tt,Xt,Ot,te,Yt,ie,F;function Et(){re=new tA(k),re.init(),Yt=new PR(k,re),ee=new Zb(k,re,n,Yt),Nt=new OR(k,re),ee.reverseDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),he=new iA(k),Ft=new yR,O=new zR(k,re,Nt,Ft,ee,Yt,he),A=new Qb(D),at=new $b(D),vt=new cT(k),ie=new qb(k,vt),yt=new eA(k,vt,he,ie),mt=new rA(k,yt,vt,he),Xt=new aA(k,ee,O),At=new jb(Ft),jt=new xR(D,A,at,re,ee,ie,At),Ht=new XR(D,Ft),Gt=new ER,me=new wR(re),Tt=new Yb(D,A,at,Nt,mt,M,m),_t=new NR(D,mt,ee),F=new kR(k,he,ee,Nt),Ot=new Wb(k,re,he),te=new nA(k,re,he),he.programs=jt.programs,D.capabilities=ee,D.extensions=re,D.properties=Ft,D.renderLists=Gt,D.shadowMap=_t,D.state=Nt,D.info=he}Et();const lt=new GR(D,k);this.xr=lt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(G,J,!1))},this.getSize=function(R){return R.set(G,J)},this.setSize=function(R,Q,ot=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,J=Q,a.width=Math.floor(R*q),a.height=Math.floor(Q*q),ot===!0&&(a.style.width=R+"px",a.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(G*q,J*q).floor()},this.setDrawingBufferSize=function(R,Q,ot){G=R,J=Q,q=ot,a.width=Math.floor(R*ot),a.height=Math.floor(Q*ot),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(Wt)},this.setViewport=function(R,Q,ot,ut){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,Q,ot,ut),Nt.viewport(z.copy(Wt).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy($t)},this.setScissor=function(R,Q,ot,ut){R.isVector4?$t.set(R.x,R.y,R.z,R.w):$t.set(R,Q,ot,ut),Nt.scissor(rt.copy($t).multiplyScalar(q).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Nt.setScissorTest(de=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(R=!0,Q=!0,ot=!0){let ut=0;if(R){let K=!1;if(B!==null){const bt=B.texture.format;K=bt===Tp||bt===Ep||bt===Mp}if(K){const bt=B.texture.type,zt=bt===Ca||bt===jr||bt===gl||bt===lo||bt===xp||bt===yp,Lt=Tt.getClearColor(),Bt=Tt.getClearAlpha(),ae=Lt.r,oe=Lt.g,ne=Lt.b;zt?(b[0]=ae,b[1]=oe,b[2]=ne,b[3]=Bt,k.clearBufferuiv(k.COLOR,0,b)):(T[0]=ae,T[1]=oe,T[2]=ne,T[3]=Bt,k.clearBufferiv(k.COLOR,0,T))}else ut|=k.COLOR_BUFFER_BIT}Q&&(ut|=k.DEPTH_BUFFER_BIT),ot&&(ut|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",dt,!1),a.removeEventListener("webglcontextrestored",Dt,!1),a.removeEventListener("webglcontextcreationerror",Rt,!1),Tt.dispose(),Gt.dispose(),me.dispose(),Ft.dispose(),A.dispose(),at.dispose(),mt.dispose(),ie.dispose(),F.dispose(),jt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",_n),lt.removeEventListener("sessionend",Kr),Ai.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const R=he.autoReset,Q=_t.enabled,ot=_t.autoUpdate,ut=_t.needsUpdate,K=_t.type;Et(),he.autoReset=R,_t.enabled=Q,_t.autoUpdate=ot,_t.needsUpdate=ut,_t.type=K}function Rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qt(R){const Q=R.target;Q.removeEventListener("dispose",Qt),Ce(Q)}function Ce(R){sn(R),Ft.remove(R)}function sn(R){const Q=Ft.get(R).programs;Q!==void 0&&(Q.forEach(function(ot){jt.releaseProgram(ot)}),R.isShaderMaterial&&jt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,ot,ut,K,bt){Q===null&&(Q=wt);const zt=K.isMesh&&K.matrixWorld.determinant()<0,Lt=Qe(R,Q,ot,ut,K);Nt.setMaterial(ut,zt);let Bt=ot.index,ae=1;if(ut.wireframe===!0){if(Bt=yt.getWireframeAttribute(ot),Bt===void 0)return;ae=2}const oe=ot.drawRange,ne=ot.attributes.position;let Re=oe.start*ae,De=(oe.start+oe.count)*ae;bt!==null&&(Re=Math.max(Re,bt.start*ae),De=Math.min(De,(bt.start+bt.count)*ae)),Bt!==null?(Re=Math.max(Re,0),De=Math.min(De,Bt.count)):ne!=null&&(Re=Math.max(Re,0),De=Math.min(De,ne.count));const qe=De-Re;if(qe<0||qe===1/0)return;ie.setup(K,ut,Lt,ot,Bt);let Ve,Se=Ot;if(Bt!==null&&(Ve=vt.get(Bt),Se=te,Se.setIndex(Ve)),K.isMesh)ut.wireframe===!0?(Nt.setLineWidth(ut.wireframeLinewidth*Ae()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(K.isLine){let Kt=ut.linewidth;Kt===void 0&&(Kt=1),Nt.setLineWidth(Kt*Ae()),K.isLineSegments?Se.setMode(k.LINES):K.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else K.isPoints?Se.setMode(k.POINTS):K.isSprite&&Se.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Se.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Kt=K._multiDrawStarts,Je=K._multiDrawCounts,Me=K._multiDrawCount,Mn=Bt?vt.get(Bt).bytesPerElement:1,Ke=Ft.get(ut).currentProgram.getUniforms();for(let Pn=0;Pn<Me;Pn++)Ke.setValue(k,"_gl_DrawID",Pn),Se.render(Kt[Pn]/Mn,Je[Pn])}else if(K.isInstancedMesh)Se.renderInstances(Re,qe,K.count);else if(ot.isInstancedBufferGeometry){const Kt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Je=Math.min(ot.instanceCount,Kt);Se.renderInstances(Re,qe,Je)}else Se.render(Re,qe)};function ve(R,Q,ot){R.transparent===!0&&R.side===ta&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,ni(R,Q,ot),R.side=pr,R.needsUpdate=!0,ni(R,Q,ot),R.side=ta):ni(R,Q,ot)}this.compile=function(R,Q,ot=null){ot===null&&(ot=R),_=me.get(ot),_.init(Q),N.push(_),ot.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),R!==ot&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights();const ut=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const bt=K.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){const Lt=bt[zt];ve(Lt,ot,K),ut.add(Lt)}else ve(bt,ot,K),ut.add(bt)}),N.pop(),_=null,ut},this.compileAsync=function(R,Q,ot=null){const ut=this.compile(R,Q,ot);return new Promise(K=>{function bt(){if(ut.forEach(function(zt){Ft.get(zt).currentProgram.isReady()&&ut.delete(zt)}),ut.size===0){K(R);return}setTimeout(bt,10)}re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Fe=null;function on(R){Fe&&Fe(R)}function _n(){Ai.stop()}function Kr(){Ai.start()}const Ai=new _S;Ai.setAnimationLoop(on),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){Fe=R,lt.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},lt.addEventListener("sessionstart",_n),lt.addEventListener("sessionend",Kr),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Q),Q=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,Q,B),_=me.get(R,N.length),_.init(Q),N.push(_),Ct.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),w.setFromProjectionMatrix(Ct),pt=this.localClippingEnabled,W=At.init(this.clippingPlanes,pt),y=Gt.get(R,L.length),y.init(),L.push(y),lt.enabled===!0&&lt.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&gr(bt,Q,-1/0,D.sortObjects)}gr(R,Q,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(St,xt),Ut=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ut&&Tt.addToRenderList(y,R),this.info.render.frame++,W===!0&&At.beginShadows();const ot=_.state.shadowsArray;_t.render(ot,R,Q),W===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=y.opaque,K=y.transmissive;if(_.setupLights(),Q.isArrayCamera){const bt=Q.cameras;if(K.length>0)for(let zt=0,Lt=bt.length;zt<Lt;zt++){const Bt=bt[zt];na(ut,K,R,Bt)}Ut&&Tt.render(R);for(let zt=0,Lt=bt.length;zt<Lt;zt++){const Bt=bt[zt];Gi(y,R,Bt,Bt.viewport)}}else K.length>0&&na(ut,K,R,Q),Ut&&Tt.render(R),Gi(y,R,Q);B!==null&&P===0&&(O.updateMultisampleRenderTarget(B),O.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(D,R,Q),ie.resetDefaultState(),U=-1,C=null,N.pop(),N.length>0?(_=N[N.length-1],W===!0&&At.setGlobalState(D.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function gr(R,Q,ot,ut){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){ut&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);const zt=mt.update(R),Lt=R.material;Lt.visible&&y.push(R,zt,Lt,ot,kt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const zt=mt.update(R),Lt=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),kt.copy(zt.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(Lt)){const Bt=zt.groups;for(let ae=0,oe=Bt.length;ae<oe;ae++){const ne=Bt[ae],Re=Lt[ne.materialIndex];Re&&Re.visible&&y.push(R,zt,Re,ot,kt.z,ne)}}else Lt.visible&&y.push(R,zt,Lt,ot,kt.z,null)}}const bt=R.children;for(let zt=0,Lt=bt.length;zt<Lt;zt++)gr(bt[zt],Q,ot,ut)}function Gi(R,Q,ot,ut){const K=R.opaque,bt=R.transmissive,zt=R.transparent;_.setupLightsView(ot),W===!0&&At.setGlobalState(D.clippingPlanes,ot),ut&&Nt.viewport(z.copy(ut)),K.length>0&&hi(K,Q,ot),bt.length>0&&hi(bt,Q,ot),zt.length>0&&hi(zt,Q,ot),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function na(R,Q,ot,ut){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ut.id]===void 0&&(_.state.transmissionRenderTarget[ut.id]=new Qr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?vl:Ca,minFilter:fr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const bt=_.state.transmissionRenderTarget[ut.id],zt=ut.viewport||z;bt.setSize(zt.z*D.transmissionResolutionScale,zt.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget();D.setRenderTarget(bt),D.getClearColor(tt),et=D.getClearAlpha(),et<1&&D.setClearColor(16777215,.5),D.clear(),Ut&&Tt.render(ot);const Bt=D.toneMapping;D.toneMapping=hr;const ae=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),_.setupLightsView(ut),W===!0&&At.setGlobalState(D.clippingPlanes,ut),hi(R,ot,ut),O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt),re.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ne=0,Re=Q.length;ne<Re;ne++){const De=Q[ne],qe=De.object,Ve=De.geometry,Se=De.material,Kt=De.group;if(Se.side===ta&&qe.layers.test(ut.layers)){const Je=Se.side;Se.side=$n,Se.needsUpdate=!0,ei(qe,ot,ut,Ve,Se,Kt),Se.side=Je,Se.needsUpdate=!0,oe=!0}}oe===!0&&(O.updateMultisampleRenderTarget(bt),O.updateRenderTargetMipmap(bt))}D.setRenderTarget(Lt),D.setClearColor(tt,et),ae!==void 0&&(ut.viewport=ae),D.toneMapping=Bt}function hi(R,Q,ot){const ut=Q.isScene===!0?Q.overrideMaterial:null;for(let K=0,bt=R.length;K<bt;K++){const zt=R[K],Lt=zt.object,Bt=zt.geometry,ae=ut===null?zt.material:ut,oe=zt.group;Lt.layers.test(ot.layers)&&ei(Lt,Q,ot,Bt,ae,oe)}}function ei(R,Q,ot,ut,K,bt){R.onBeforeRender(D,Q,ot,ut,K,bt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(D,Q,ot,ut,R,bt),K.transparent===!0&&K.side===ta&&K.forceSinglePass===!1?(K.side=$n,K.needsUpdate=!0,D.renderBufferDirect(ot,Q,ut,K,R,bt),K.side=pr,K.needsUpdate=!0,D.renderBufferDirect(ot,Q,ut,K,R,bt),K.side=ta):D.renderBufferDirect(ot,Q,ut,K,R,bt),R.onAfterRender(D,Q,ot,ut,K,bt)}function ni(R,Q,ot){Q.isScene!==!0&&(Q=wt);const ut=Ft.get(R),K=_.state.lights,bt=_.state.shadowsArray,zt=K.state.version,Lt=jt.getParameters(R,K.state,bt,Q,ot),Bt=jt.getProgramCacheKey(Lt);let ae=ut.programs;ut.environment=R.isMeshStandardMaterial?Q.environment:null,ut.fog=Q.fog,ut.envMap=(R.isMeshStandardMaterial?at:A).get(R.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,ae===void 0&&(R.addEventListener("dispose",Qt),ae=new Map,ut.programs=ae);let oe=ae.get(Bt);if(oe!==void 0){if(ut.currentProgram===oe&&ut.lightsStateVersion===zt)return je(R,Lt),oe}else Lt.uniforms=jt.getUniforms(R),R.onBeforeCompile(Lt,D),oe=jt.acquireProgram(Lt,Bt),ae.set(Bt,oe),ut.uniforms=Lt.uniforms;const ne=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=At.uniform),je(R,Lt),ut.needsLights=pi(R),ut.lightsStateVersion=zt,ut.needsLights&&(ne.ambientLightColor.value=K.state.ambient,ne.lightProbe.value=K.state.probe,ne.directionalLights.value=K.state.directional,ne.directionalLightShadows.value=K.state.directionalShadow,ne.spotLights.value=K.state.spot,ne.spotLightShadows.value=K.state.spotShadow,ne.rectAreaLights.value=K.state.rectArea,ne.ltc_1.value=K.state.rectAreaLTC1,ne.ltc_2.value=K.state.rectAreaLTC2,ne.pointLights.value=K.state.point,ne.pointLightShadows.value=K.state.pointShadow,ne.hemisphereLights.value=K.state.hemi,ne.directionalShadowMap.value=K.state.directionalShadowMap,ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ne.spotShadowMap.value=K.state.spotShadowMap,ne.spotLightMatrix.value=K.state.spotLightMatrix,ne.spotLightMap.value=K.state.spotLightMap,ne.pointShadowMap.value=K.state.pointShadowMap,ne.pointShadowMatrix.value=K.state.pointShadowMatrix),ut.currentProgram=oe,ut.uniformsList=null,oe}function nn(R){if(R.uniformsList===null){const Q=R.currentProgram.getUniforms();R.uniformsList=mc.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function je(R,Q){const ot=Ft.get(R);ot.outputColorSpace=Q.outputColorSpace,ot.batching=Q.batching,ot.batchingColor=Q.batchingColor,ot.instancing=Q.instancing,ot.instancingColor=Q.instancingColor,ot.instancingMorph=Q.instancingMorph,ot.skinning=Q.skinning,ot.morphTargets=Q.morphTargets,ot.morphNormals=Q.morphNormals,ot.morphColors=Q.morphColors,ot.morphTargetsCount=Q.morphTargetsCount,ot.numClippingPlanes=Q.numClippingPlanes,ot.numIntersection=Q.numClipIntersection,ot.vertexAlphas=Q.vertexAlphas,ot.vertexTangents=Q.vertexTangents,ot.toneMapping=Q.toneMapping}function Qe(R,Q,ot,ut,K){Q.isScene!==!0&&(Q=wt),O.resetTextureUnits();const bt=Q.fog,zt=ut.isMeshStandardMaterial?Q.environment:null,Lt=B===null?D.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:co,Bt=(ut.isMeshStandardMaterial?at:A).get(ut.envMap||zt),ae=ut.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ne=!!ot.morphAttributes.position,Re=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color;let qe=hr;ut.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(qe=D.toneMapping);const Ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Se=Ve!==void 0?Ve.length:0,Kt=Ft.get(ut),Je=_.state.lights;if(W===!0&&(pt===!0||R!==C)){const Rn=R===C&&ut.id===U;At.setState(ut,R,Rn)}let Me=!1;ut.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||Kt.outputColorSpace!==Lt||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==Bt||ut.fog===!0&&Kt.fog!==bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==At.numPlanes||Kt.numIntersection!==At.numIntersection)||Kt.vertexAlphas!==ae||Kt.vertexTangents!==oe||Kt.morphTargets!==ne||Kt.morphNormals!==Re||Kt.morphColors!==De||Kt.toneMapping!==qe||Kt.morphTargetsCount!==Se)&&(Me=!0):(Me=!0,Kt.__version=ut.version);let Mn=Kt.currentProgram;Me===!0&&(Mn=ni(ut,Q,K));let Ke=!1,Pn=!1,Ua=!1;const Xe=Mn.getUniforms(),cn=Kt.uniforms;if(Nt.useProgram(Mn.program)&&(Ke=!0,Pn=!0,Ua=!0),ut.id!==U&&(U=ut.id,Pn=!0),Ke||C!==R){Nt.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),CE(ft),wE(ft),Xe.setValue(k,"projectionMatrix",ft)):Xe.setValue(k,"projectionMatrix",R.projectionMatrix),Xe.setValue(k,"viewMatrix",R.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(k,Pt.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Xe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Xe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,Pn=!0,Ua=!0)}if(K.isSkinnedMesh){Xe.setOptional(k,K,"bindMatrix"),Xe.setOptional(k,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(k,"boneTexture",Rn.boneTexture,O))}K.isBatchedMesh&&(Xe.setOptional(k,K,"batchingTexture"),Xe.setValue(k,"batchingTexture",K._matricesTexture,O),Xe.setOptional(k,K,"batchingIdTexture"),Xe.setValue(k,"batchingIdTexture",K._indirectTexture,O),Xe.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Xe.setValue(k,"batchingColorTexture",K._colorsTexture,O));const vn=ot.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Xt.update(K,ot,Mn),(Pn||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,Xe.setValue(k,"receiveShadow",K.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(cn.envMap.value=Bt,cn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&Q.environment!==null&&(cn.envMapIntensity.value=Q.environmentIntensity),Pn&&(Xe.setValue(k,"toneMappingExposure",D.toneMappingExposure),Kt.needsLights&&zn(cn,Ua),bt&&ut.fog===!0&&Ht.refreshFogUniforms(cn,bt),Ht.refreshMaterialUniforms(cn,ut,q,J,_.state.transmissionRenderTarget[R.id]),mc.upload(k,nn(Kt),cn,O)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(mc.upload(k,nn(Kt),cn,O),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Xe.setValue(k,"center",K.center),Xe.setValue(k,"modelViewMatrix",K.modelViewMatrix),Xe.setValue(k,"normalMatrix",K.normalMatrix),Xe.setValue(k,"modelMatrix",K.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Rn=ut.uniformsGroups;for(let Cn=0,$r=Rn.length;Cn<$r;Cn++){const aa=Rn[Cn];F.update(aa,Mn),F.bind(aa,Mn)}}return Mn}function zn(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function pi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,Q,ot){Ft.get(R.texture).__webglTexture=Q,Ft.get(R.depthTexture).__webglTexture=ot;const ut=Ft.get(R);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=ot===void 0,ut.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Q){const ot=Ft.get(R);ot.__webglFramebuffer=Q,ot.__useDefaultFramebuffer=Q===void 0};const ia=k.createFramebuffer();this.setRenderTarget=function(R,Q=0,ot=0){B=R,H=Q,P=ot;let ut=!0,K=null,bt=!1,zt=!1;if(R){const Bt=Ft.get(R);if(Bt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(k.FRAMEBUFFER,null),ut=!1;else if(Bt.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Bt.__hasExternalTextures)O.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ne=R.depthTexture;if(Bt.__boundDepthTexture!==ne){if(ne!==null&&Ft.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const ae=R.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(zt=!0);const oe=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(oe[Q])?K=oe[Q][ot]:K=oe[Q],bt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?K=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(oe)?K=oe[ot]:K=oe,z.copy(R.viewport),rt.copy(R.scissor),it=R.scissorTest}else z.copy(Wt).multiplyScalar(q).floor(),rt.copy($t).multiplyScalar(q).floor(),it=de;if(ot!==0&&(K=ia),Nt.bindFramebuffer(k.FRAMEBUFFER,K)&&ut&&Nt.drawBuffers(R,K),Nt.viewport(z),Nt.scissor(rt),Nt.setScissorTest(it),bt){const Bt=Ft.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Bt.__webglTexture,ot)}else if(zt){const Bt=Ft.get(R.texture),ae=Q;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,ot,ae)}else if(R!==null&&ot!==0){const Bt=Ft.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,ot)}U=-1},this.readRenderTargetPixels=function(R,Q,ot,ut,K,bt,zt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Lt){Nt.bindFramebuffer(k.FRAMEBUFFER,Lt);try{const Bt=R.texture,ae=Bt.format,oe=Bt.type;if(!ee.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-ut&&ot>=0&&ot<=R.height-K&&k.readPixels(Q,ot,ut,K,Yt.convert(ae),Yt.convert(oe),bt)}finally{const Bt=B!==null?Ft.get(B).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,Q,ot,ut,K,bt,zt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Lt){const Bt=R.texture,ae=Bt.format,oe=Bt.type;if(!ee.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=R.width-ut&&ot>=0&&ot<=R.height-K){Nt.bindFramebuffer(k.FRAMEBUFFER,Lt);const ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(Q,ot,ut,K,Yt.convert(ae),Yt.convert(oe),0);const Re=B!==null?Ft.get(B).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,Re);const De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await RE(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer(ne),k.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Q=null,ot=0){R.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1]);const ut=Math.pow(2,-ot),K=Math.floor(R.image.width*ut),bt=Math.floor(R.image.height*ut),zt=Q!==null?Q.x:0,Lt=Q!==null?Q.y:0;O.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,zt,Lt,K,bt),Nt.unbindTexture()};const go=k.createFramebuffer(),Jr=k.createFramebuffer();this.copyTextureToTexture=function(R,Q,ot=null,ut=null,K=0,bt=null){R.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,R=arguments[1],Q=arguments[2],bt=arguments[3]||0,ot=null),bt===null&&(K!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let zt,Lt,Bt,ae,oe,ne,Re,De,qe;const Ve=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(ot!==null)zt=ot.max.x-ot.min.x,Lt=ot.max.y-ot.min.y,Bt=ot.isBox3?ot.max.z-ot.min.z:1,ae=ot.min.x,oe=ot.min.y,ne=ot.isBox3?ot.min.z:0;else{const vn=Math.pow(2,-K);zt=Math.floor(Ve.width*vn),Lt=Math.floor(Ve.height*vn),R.isDataArrayTexture?Bt=Ve.depth:R.isData3DTexture?Bt=Math.floor(Ve.depth*vn):Bt=1,ae=0,oe=0,ne=0}ut!==null?(Re=ut.x,De=ut.y,qe=ut.z):(Re=0,De=0,qe=0);const Se=Yt.convert(Q.format),Kt=Yt.convert(Q.type);let Je;Q.isData3DTexture?(O.setTexture3D(Q,0),Je=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(O.setTexture2DArray(Q,0),Je=k.TEXTURE_2D_ARRAY):(O.setTexture2D(Q,0),Je=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=k.getParameter(k.UNPACK_ROW_LENGTH),Mn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ke=k.getParameter(k.UNPACK_SKIP_PIXELS),Pn=k.getParameter(k.UNPACK_SKIP_ROWS),Ua=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ve.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ve.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ae),k.pixelStorei(k.UNPACK_SKIP_ROWS,oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ne);const Xe=R.isDataArrayTexture||R.isData3DTexture,cn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){const vn=Ft.get(R),Rn=Ft.get(Q),Cn=Ft.get(vn.__renderTarget),$r=Ft.get(Rn.__renderTarget);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let aa=0;aa<Bt;aa++)Xe&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,K,ne+aa),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(Q).__webglTexture,bt,qe+aa)),k.blitFramebuffer(ae,oe,zt,Lt,Re,De,zt,Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Ft.has(R)){const vn=Ft.get(R),Rn=Ft.get(Q);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,go),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jr);for(let Cn=0;Cn<Bt;Cn++)Xe?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vn.__webglTexture,K,ne+Cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vn.__webglTexture,K),cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,bt,qe+Cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,bt),K!==0?k.blitFramebuffer(ae,oe,zt,Lt,Re,De,zt,Lt,k.COLOR_BUFFER_BIT,k.NEAREST):cn?k.copyTexSubImage3D(Je,bt,Re,De,qe+Cn,ae,oe,zt,Lt):k.copyTexSubImage2D(Je,bt,Re,De,ae,oe,zt,Lt);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Je,bt,Re,De,qe,zt,Lt,Bt,Se,Kt,Ve.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,bt,Re,De,qe,zt,Lt,Bt,Se,Ve.data):k.texSubImage3D(Je,bt,Re,De,qe,zt,Lt,Bt,Se,Kt,Ve):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Re,De,zt,Lt,Se,Kt,Ve.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Re,De,Ve.width,Ve.height,Se,Ve.data):k.texSubImage2D(k.TEXTURE_2D,bt,Re,De,zt,Lt,Se,Kt,Ve);k.pixelStorei(k.UNPACK_ROW_LENGTH,Me),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ua),bt===0&&Q.generateMipmaps&&k.generateMipmap(Je),Nt.unbindTexture()},this.copyTextureToTexture3D=function(R,Q,ot=null,ut=null,K=0){return R.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ut=arguments[1]||null,R=arguments[2],Q=arguments[3],K=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Q,ot,ut,K)},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),Nt.unbindTexture()},this.resetState=function(){H=0,P=0,B=null,Nt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ne._getUnpackColorSpace()}}function qR(o,n){const a=o.length;if(a===0)return[];const s=Math.PI*(3-Math.sqrt(5)),h=4*Math.PI*n*n*1.22/Math.max(a,24),d=Math.min(2.65,Math.max(.95,Math.sqrt(h))),m=new Array(a);for(let v=0;v<a;v+=1){const p=1-2*((v+.5)/a),x=Math.sqrt(Math.max(0,1-p*p)),M=s*v,b=Math.cos(M)*x,T=Math.sin(M)*x,y=Math.sin((v+1)*12.9898)*43758.5453,_=y-Math.floor(y),L=n*(1.0015+_*.004),N=Math.min(2.1,Math.max(.48,o[v]||1)),D=d*Math.sqrt(N),V=d/Math.sqrt(N);m[v]={x:b*L,y:p*L,z:T*L,planeWidth:D,planeHeight:V,surfaceRadius:L}}return m}const Hv=new Set(["11"]);function MS(o){return Number.isFinite(o.aspectRatio)&&o.aspectRatio>0?o.aspectRatio:1}function WR(o,n,a,s,u){var _,L;const f=o.length,h=u?[1.52,.72,1.02,.64,1.2]:[1.58,.72,1.04,.64,1.24],d=h.length,m=Array.from({length:f+1},()=>Array(d).fill(1/0)),v=Array.from({length:f+1},()=>Array(d).fill(-1)),S=Array.from({length:f+1},()=>Array(d).fill(-1)),p=Array.from({length:f+1},()=>Array(d).fill(s)),x=u?8:10,M=s*.38;m[0][0]=0;for(let N=0;N<f;N+=1)for(let D=0;D<d;D+=1){if(!Number.isFinite(m[N][D]))continue;const V=s*h[D],H=(D+1)%d;let P=0;for(let B=N;B<Math.min(f,N+x);B+=1){const U=Hv.has(o[B].month)&&((_=o[B-1])==null?void 0:_.month)!==o[B].month;if(B>N&&U)break;P+=MS(o[B]);const C=B-N+1,z=(n-a*(C-1))/P;if(z<M)break;if(Hv.has(o[N].month)&&((L=o[B+1])==null?void 0:L.month)===o[N].month)continue;const it=Math.log(z/V);let tt=it*it;(z<s*.45||z>s*1.9)&&(tt+=.5);const et=m[N][D]+tt;et<m[B+1][H]&&(m[B+1][H]=et,v[B+1][H]=N,S[B+1][H]=D,p[B+1][H]=z)}}let b=0;for(let N=1;N<d;N+=1)m[f][N]<m[f][b]&&(b=N);const T=[];let y=f;for(;y>0;){const N=v[y][b],D=S[y][b];if(N<0||D<0){T.unshift({start:y-1,end:y,height:s}),y-=1,b=0;continue}T.unshift({start:N,end:y,height:p[y][b]}),y=N,b=D}return T}function gc(o,n){if(o.length===0)return{items:[],totalHeight:0};const a=Math.max(320,n),s=a<760,u=a>=1180?Math.min(112,Math.max(72,a*.065)):s?10:40,f=s?64:Math.max(144,u+60),h=s?72:f,d=Math.max(160,a-f-h),m=s?4:8,v=s?88:92,S=s?Math.min(190,Math.max(160,a*.47)):a>=1180?Math.min(340,Math.max(270,a*.22)):240,p=WR(o,d,m,S,s),x=[];let M=v;for(const b of p){let T=f;for(let y=b.start;y<b.end;y+=1){const _=o[y],L=b.height*MS(_),N=L/d;x.push({photo:_,x:T,y:M,width:L,height:b.height,tier:N>.55?"L":N<.24?"S":"M"}),T+=L+m}M+=b.height+m}return{items:x,totalHeight:M-m+(s?48:72)}}const wh=5.2,Dh=1e3,ZR=900,jR=256,QR=16,KR=`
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
`;function Gv(o,n){const a=ml.degToRad(n)/2,s=Math.tan(a),u=6.9,f=7,h=u/s,d=f/(s*Math.max(.45,o));return Math.max(h,d)}function Vv(o,n,a,s){const f=2*s.position.z*Math.tan(ml.degToRad(s.fov)/2)/Math.max(1,a),h=o.left+o.width/2,d=o.top+o.height/2;return{x:(h-n/2)*f,y:-(d-a/2)*f,w:Math.max(.05,o.width*f),h:Math.max(.05,o.height*f)}}function $R({photos:o,filteredPhotos:n,sphereAtlas:a,mode:s,onUnfold:u,onUnfoldComplete:f,onFoldComplete:h,onWallFadeChange:d,getVisibleWallRects:m}){const v=Mt.useRef(null),S=Mt.useRef(s);S.current=s;const p=Mt.useRef({onUnfold:u,onUnfoldComplete:f,onFoldComplete:h,onWallFadeChange:d,getVisibleWallRects:m});p.current={onUnfold:u,onUnfoldComplete:f,onFoldComplete:h,onWallFadeChange:d,getVisibleWallRects:m};const x=Mt.useRef(n);x.current=n;const M=Mt.useRef(a);M.current=a;const b=Mt.useRef(null);return Mt.useEffect(()=>{const T=v.current;if(!T)return;T.style.opacity="1",T.style.transform="scale(1)";const y=new $E;y.background=new ze("#F5F4F0");const _=window.innerWidth,L=window.innerHeight,N=42,D=new bi(N,_/Math.max(1,L),.1,100);D.position.set(0,0,Gv(_/Math.max(1,L),N));const V=new YR({antialias:!0,alpha:!1,powerPreference:"high-performance"});V.setPixelRatio(Math.min(window.devicePixelRatio||1,_<760?1.5:2)),V.setSize(_,L),V.outputColorSpace=Jn,T.appendChild(V.domElement);const H=new fl;y.add(H);let P=[],B=null,U=null,C=null,z=!1,rt=0,it=0,tt=Dh,et=0;const G=new Set,J=window.matchMedia("(prefers-reduced-motion: reduce)").matches,q=()=>{if(!B)return;const _t=D.position.z;B.material.uniforms.uFogNear.value=_t-.5,B.material.uniforms.uFogFar.value=_t+wh*1.9},St=(_t,Tt)=>{const Xt=()=>{if(Tt!==rt)return;const te=gc(_t,window.innerWidth).items.filter(Yt=>Yt.y<window.innerHeight+240).slice(0,20);for(const Yt of te){const ie=Yt.photo.urls.wall;if(G.has(ie))continue;G.add(ie);const F=new Image;F.decoding="async",F.src=ie,F.decode().catch(()=>{})}};"requestIdleCallback"in window?window.requestIdleCallback(Xt,{timeout:1200}):globalThis.setTimeout(Xt,400)},xt=()=>{B&&(H.remove(B),B.geometry.dispose(),B.material.dispose(),C==null||C.dispose(),B=null,C=null,U=null,P=[])},Wt=(_t,Tt)=>{rt+=1;const Xt=rt;xt();const Ot=qR(_t.map(nn=>nn.aspectRatio),wh),te=_t.length,Yt=(Tt==null?void 0:Tt.columns)??QR,ie=(Tt==null?void 0:Tt.tileSize)??jR,F=(Tt==null?void 0:Tt.rows)??Math.max(1,Math.ceil(te/Yt)),Et=document.createElement("canvas");Et.width=Yt*ie,Et.height=F*ie;const lt=Et.getContext("2d");if(!lt)return;lt.fillStyle="#EAE8E1",lt.fillRect(0,0,Et.width,Et.height);const dt=new iT(Et);dt.colorSpace=Jn,dt.minFilter=fr,dt.magFilter=Ii,C=dt;const Dt=new Ml(1,1,10,10),Rt=new oT;Rt.setIndex(Dt.getIndex()),Rt.setAttribute("position",Dt.getAttribute("position")),Rt.setAttribute("uv",Dt.getAttribute("uv")),Rt.instanceCount=te;const Qt=(nn,je)=>{const Qe=new tT(new Float32Array(te*je),je);return Rt.setAttribute(nn,Qe),Qe},Ce=Qt("aStartPosition",3),sn=Qt("aEndPosition",3),ve=Qt("aStartQuaternion",4),Fe=Qt("aEndQuaternion",4),on=Qt("aStartScale",2),_n=Qt("aEndScale",2),Kr=Qt("aSphereSize",2),Ai=Qt("aSurfaceRadius",1),gr=Qt("aAtlasUv",4),Gi=Qt("aDelay",1);U={startPosition:Ce,endPosition:sn,startQuaternion:ve,endQuaternion:Fe,startScale:on,endScale:_n,delay:Gi};const na=new Da({vertexShader:KR,fragmentShader:JR,uniforms:{uElapsed:{value:0},uDuration:{value:Dh},uMaxDelay:{value:120},uMorphFrom:{value:0},uMorphTo:{value:0},uAtlas:{value:dt},uFogColor:{value:new ze("#F5F4F0")},uFogNear:{value:D.position.z-.5},uFogFar:{value:D.position.z+wh*1.9}},side:ta,transparent:!1,depthWrite:!0,depthTest:!0}),hi=()=>{P.forEach((nn,je)=>{const Qe=je%Yt,zn=Math.floor(je/Yt),pi=new Image;pi.decoding="async",pi.onload=()=>{Xt===rt&&(lt.drawImage(pi,Qe*ie,zn*ie,ie,ie),z=!0)},pi.src=nn.photo.urls.sphere})},ei=new ct,ni=new ti;if(P=_t.map((nn,je)=>{const Qe=Ot[je];ni.position.set(Qe.x,Qe.y,Qe.z),ei.set(Qe.x*2,Qe.y*2,Qe.z*2),ni.lookAt(ei);const zn=ni.quaternion.clone();Ce.setXYZ(je,Qe.x,Qe.y,Qe.z),sn.setXYZ(je,Qe.x,Qe.y,Qe.z),ve.setXYZW(je,zn.x,zn.y,zn.z,zn.w),Fe.setXYZW(je,zn.x,zn.y,zn.z,zn.w),on.setXY(je,1,1),_n.setXY(je,1,1),Kr.setXY(je,Qe.planeWidth,Qe.planeHeight),Ai.setX(je,Qe.surfaceRadius),Gi.setX(je,0);const pi=je%Yt,ia=Math.floor(je/Yt),go=(ie-2)/Et.width,Jr=(ie-2)/Et.height;return gr.setXYZW(je,(pi*ie+1)/Et.width,1-((ia+1)*ie-1)/Et.height,go,Jr),{photo:nn,spherePoint:Qe,sphereQuat:zn}}),Tt!=null&&Tt.url){const nn=new Image;nn.decoding="async",nn.onload=()=>{Xt===rt&&(lt.drawImage(nn,0,0,Et.width,Et.height),z=!0)},nn.onerror=()=>{Xt===rt&&hi()},nn.src=Tt.url}else hi();B=new ea(Rt,na),B.frustumCulled=!1,H.add(B),q(),St(x.current,Xt)};let $t=.08,de=0,w=0,W=.0012,pt=!1,ft=null,Ct=0,Pt=0,kt=0,wt=0,Ut=0,Ae=performance.now(),k=0;const en=()=>{if(U)for(const _t of Object.values(U))_t.needsUpdate=!0},re=()=>{if(S.current!=="sphere"||!B||!U)return;const _t=window.innerWidth,Tt=window.innerHeight,Xt=gc(x.current,_t),Ot=new Map;for(const F of Xt.items)Ot.set(F.photo.id,F);const te=p.current.getVisibleWallRects(),Yt=H.quaternion.clone().invert(),ie=new ct;for(let F=0;F<P.length;F+=1){const Et=P[F],lt=Et.spherePoint,dt=Ot.get(Et.photo.id);U.startPosition.setXYZ(F,lt.x,lt.y,lt.z),U.startQuaternion.setXYZW(F,Et.sphereQuat.x,Et.sphereQuat.y,Et.sphereQuat.z,Et.sphereQuat.w),U.startScale.setXY(F,1,1),U.endQuaternion.setXYZW(F,Yt.x,Yt.y,Yt.z,Yt.w);const Rt=te.get(Et.photo.id)??(dt?{left:dt.x,top:dt.y,width:dt.width,height:dt.height}:{left:_t*.5-60,top:Tt+600,width:120,height:120}),Qt=Rt.top<Tt+180&&Rt.top+Rt.height>-180,Ce=Vv(Rt,_t,Tt,D);ie.set(Ce.x,Ce.y,0).applyQuaternion(Yt),U.endPosition.setXYZ(F,ie.x,ie.y,ie.z),U.endScale.setXY(F,Ce.w/lt.planeWidth,Ce.h/lt.planeHeight),U.delay.setX(F,Qt&&dt?Math.min(120,Math.max(0,Rt.top)/Math.max(1,Tt)*110):40+F%7*12)}en(),tt=J?1:Dh,B.material.uniforms.uDuration.value=tt,B.material.uniforms.uMaxDelay.value=120,B.material.uniforms.uMorphFrom.value=0,B.material.uniforms.uMorphTo.value=1,B.material.uniforms.uElapsed.value=0,it=performance.now(),S.current="unfolding",T.style.opacity="1",p.current.onWallFadeChange(0),p.current.onUnfold(),he()},ee=()=>{if(S.current!=="folding"||!B||!U)return;const _t=window.innerWidth,Tt=window.innerHeight,Xt=p.current.getVisibleWallRects(),Ot=gc(x.current,_t),te=new Map;for(const F of Ot.items)te.set(F.photo.id,F);$t=.08,de=0,w=0,W=.0012,H.rotation.set($t,de,0),H.updateMatrixWorld(!0);const Yt=H.quaternion.clone().invert(),ie=new ct;for(let F=0;F<P.length;F+=1){const Et=P[F],lt=Et.spherePoint,dt=Xt.get(Et.photo.id),Dt=te.get(Et.photo.id),Rt=dt??(Dt?{left:Dt.x,top:Dt.y-window.scrollY,width:Dt.width,height:Dt.height}:{left:_t*.5-60,top:Tt+600,width:120,height:120}),Qt=Vv(Rt,_t,Tt,D);ie.set(Qt.x,Qt.y,0).applyQuaternion(Yt),U.startPosition.setXYZ(F,ie.x,ie.y,ie.z),U.startScale.setXY(F,Qt.w/lt.planeWidth,Qt.h/lt.planeHeight);const Ce=Rt.top<Tt+180&&Rt.top+Rt.height>-180;U.delay.setX(F,Ce?Math.min(110,Math.max(0,Rt.top)/Math.max(1,Tt)*90):40+F%7*10),U.startQuaternion.setXYZW(F,Yt.x,Yt.y,Yt.z,Yt.w),U.endPosition.setXYZ(F,lt.x,lt.y,lt.z),U.endQuaternion.setXYZW(F,Et.sphereQuat.x,Et.sphereQuat.y,Et.sphereQuat.z,Et.sphereQuat.w),U.endScale.setXY(F,1,1)}en(),tt=J?1:ZR,B.material.uniforms.uDuration.value=tt,B.material.uniforms.uMaxDelay.value=110,B.material.uniforms.uMorphFrom.value=1,B.material.uniforms.uMorphTo.value=0,B.material.uniforms.uElapsed.value=0,it=performance.now(),T.style.opacity="1",he()},Nt=_t=>{const Tt=S.current;if(Tt==="wall"||!B){et=0;return}const Xt=ml.clamp((_t-Ae)/(1e3/60),.25,3);if(Ae=_t,Tt==="sphere"){if(!pt){const Ot=Math.pow(.93,Xt);$t+=w*Xt,de+=W*Xt,w*=Ot,W=W*Ot+.0011*(1-Ot),$t=ml.clamp($t,-.75,.75)}H.rotation.set($t,de,0),z&&C&&(C.needsUpdate=!0,z=!1)}else{const Ot=_t-it,te=Math.min(1,Ot/tt);if(B.material.uniforms.uElapsed.value=Ot,Tt==="unfolding"){const Yt=te>.88?(te-.88)/.12:0;p.current.onWallFadeChange(Math.min(1,Yt))}else if(Tt==="folding"){const Yt=te<.14?1-te/.14:0;p.current.onWallFadeChange(Math.max(0,Yt))}if(te>=1){Tt==="unfolding"?(p.current.onWallFadeChange(1),T.style.opacity="0",p.current.onUnfoldComplete()):Tt==="folding"&&(p.current.onWallFadeChange(0),T.style.opacity="1",p.current.onFoldComplete()),et=0;return}}V.render(y,D),et=requestAnimationFrame(Nt)};function he(){Ae=performance.now(),et||(et=requestAnimationFrame(Nt))}b.current={startUnfold:re,startFold:ee,resumeLoop:he,rebuildPhotos:Wt};const Ft=V.domElement,O=()=>{var _t;ft!==null&&((_t=Ft.hasPointerCapture)!=null&&_t.call(Ft,ft))&&Ft.releasePointerCapture(ft)},A=()=>{O(),pt=!1,ft=null,Ct=0},at=_t=>{var Tt;S.current!=="sphere"||pt||_t.button!==0||(pt=!0,ft=_t.pointerId,Ct=0,Pt=performance.now(),kt=_t.clientX,wt=_t.clientY,w=0,W=0,(Tt=Ft.setPointerCapture)==null||Tt.call(Ft,_t.pointerId))},vt=_t=>{if(!pt||_t.pointerId!==ft||S.current!=="sphere")return;const Tt=_t.clientX-kt,Xt=_t.clientY-wt;Ct+=Math.hypot(Tt,Xt),kt=_t.clientX,wt=_t.clientY,de+=Tt*.0055,$t=ml.clamp($t+Xt*.0045,-.75,.75),W=Tt*.0038,w=Xt*.003},yt=_t=>{if(!pt||_t.pointerId!==ft)return;const Tt=performance.now()-Pt,Xt=Ct<=7&&Tt<380;A(),S.current==="sphere"&&Xt&&re()},mt=_t=>{!pt||_t&&_t.pointerId!==ft||A()},jt=()=>mt(null),Ht=_t=>{if(S.current!=="sphere"||(_t.preventDefault(),_t.deltaY<=6))return;const Tt=performance.now();Tt-k>400&&(k=Tt,re())},Gt=_t=>{S.current==="sphere"&&_t.touches.length===1&&(Ut=_t.touches[0].clientY)},me=_t=>{S.current==="sphere"&&_t.touches.length===1&&(_t.preventDefault(),Ut-_t.touches[0].clientY>46&&re())},At=()=>{const _t=window.innerWidth,Tt=window.innerHeight,Xt=_t/Math.max(1,Tt);D.aspect=Xt,D.position.z=Gv(Xt,N),D.updateProjectionMatrix(),V.setPixelRatio(Math.min(window.devicePixelRatio||1,_t<760?1.5:2)),V.setSize(_t,Tt),q(),S.current!=="wall"&&V.render(y,D)};return Ft.addEventListener("pointerdown",at),window.addEventListener("pointermove",vt),window.addEventListener("pointerup",yt),window.addEventListener("pointercancel",mt),Ft.addEventListener("lostpointercapture",mt),window.addEventListener("blur",jt),window.addEventListener("wheel",Ht,{passive:!1}),Ft.addEventListener("touchstart",Gt,{passive:!0}),Ft.addEventListener("touchmove",me,{passive:!1}),window.addEventListener("resize",At),he(),()=>{rt+=1,et&&cancelAnimationFrame(et),A(),Ft.removeEventListener("pointerdown",at),window.removeEventListener("pointermove",vt),window.removeEventListener("pointerup",yt),window.removeEventListener("pointercancel",mt),Ft.removeEventListener("lostpointercapture",mt),window.removeEventListener("blur",jt),window.removeEventListener("wheel",Ht),Ft.removeEventListener("touchstart",Gt),Ft.removeEventListener("touchmove",me),window.removeEventListener("resize",At),xt(),G.clear(),V.dispose(),Ft.remove(),b.current=null}},[]),Mt.useEffect(()=>{var T;(T=b.current)==null||T.rebuildPhotos(o,M.current)},[o,a==null?void 0:a.url]),Mt.useEffect(()=>{var T,y;s==="folding"&&((T=b.current)==null||T.startFold()),s==="sphere"&&((y=b.current)==null||y.resumeLoop())},[s]),ue.jsx("div",{ref:v,className:"sphere-interaction",role:"button",tabIndex:s==="sphere"?0:-1,inert:s!=="sphere","aria-hidden":s!=="sphere","aria-label":"展开照片墙",onKeyDown:T=>{var y;s!=="sphere"||T.repeat||T.key!=="Enter"&&T.key!==" "||(T.preventDefault(),(y=b.current)==null||y.startUnfold())},style:{position:"fixed",inset:0,zIndex:s==="sphere"?10:5,pointerEvents:s==="sphere"?"auto":"none",transition:"none",cursor:s==="sphere"?"grab":"default"}})}function Xv(o,n,a,s,u){const f=[...n],h=Math.max(0,document.documentElement.scrollHeight-s);if(a<=0&&f.length>0)return f[0];if(h>0&&a>=h-1&&f.length>0)return f.at(-1);const d=a+s*.4;let m=1/0,v=[];for(const p of o){if(!n.has(p.photo.month))continue;const x=d<p.y?p.y-d:d>p.y+p.height?d-p.y-p.height:0;x<m-.5?(m=x,v=[p]):x<=m+.5&&v.push(p)}return v.length===0?null:(u===1?v.at(-1):v[0]).photo.month}const t2=Mt.forwardRef(function({photos:n,months:a,visible:s,interactive:u,zoomedPhotoId:f,onSelectPhoto:h,onRequestFold:d,onActiveMonthChange:m},v){const S=Mt.useRef(null),p=Mt.useRef(0),x=Mt.useRef(null),[M,b]=Mt.useState(()=>({width:typeof window<"u"?window.innerWidth:1440,height:typeof window<"u"?window.innerHeight:900})),[T,y]=Mt.useState(0),_=Mt.useRef(0),L=Mt.useRef(null),N=Mt.useRef(null),D=Mt.useRef(1),V=Mt.useRef(0);Mt.useEffect(()=>{const tt=()=>{b({width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",tt),()=>window.removeEventListener("resize",tt)},[]),Mt.useEffect(()=>{if(!s)return;let tt=0;const et=()=>{tt=0;const J=window.scrollY;J!==V.current&&(D.current=J>V.current?1:-1,V.current=J),y(J)},G=()=>{tt||(tt=requestAnimationFrame(et))};return y(window.scrollY),window.addEventListener("scroll",G,{passive:!0}),()=>{window.removeEventListener("scroll",G),tt&&cancelAnimationFrame(tt)}},[s]),Mt.useEffect(()=>{const tt=()=>{N.current=null},et=G=>{if(G.defaultPrevented||G.altKey||G.ctrlKey||G.metaKey)return;const J=G.target;J instanceof HTMLElement&&(J.isContentEditable||J.closest("input, textarea, select")||G.key===" "&&J.closest('button, [role="button"]'))||["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(G.key)&&tt()};return window.addEventListener("wheel",tt,{passive:!0}),window.addEventListener("pointerdown",tt,{passive:!0}),window.addEventListener("keydown",et),()=>{window.removeEventListener("wheel",tt),window.removeEventListener("pointerdown",tt),window.removeEventListener("keydown",et)}},[]),Mt.useEffect(()=>{if(!s)return;const tt=et=>{f||p.current<.95||(window.scrollY<=1&&et.deltaY<0?(_.current+=Math.abs(et.deltaY),L.current&&window.clearTimeout(L.current),L.current=window.setTimeout(()=>{_.current=0},260),_.current>240&&(_.current=0,d())):_.current=0)};return window.addEventListener("wheel",tt,{passive:!0}),()=>{window.removeEventListener("wheel",tt),L.current&&window.clearTimeout(L.current)}},[s,f,d]);const H=Mt.useMemo(()=>gc(n,M.width),[n,M.width]),P=1200,B=T-P,U=T+M.height+P,C=Mt.useMemo(()=>H.items.filter(tt=>tt.y+tt.height>=B&&tt.y<=U),[H.items,B,U]),z=Mt.useMemo(()=>new Set(a),[a]),rt=Mt.useMemo(()=>{const tt=N.current;return tt&&z.has(tt)?tt:Xv(H.items,z,T,M.height,D.current)},[z,H.items,T,M.height]),it=Mt.useRef(null);return Mt.useLayoutEffect(()=>{!s||!rt||it.current===rt||(it.current=rt,m(rt))},[rt,m,s]),Mt.useImperativeHandle(v,()=>{const tt=et=>{p.current=et;const G=S.current;G&&(G.style.opacity=String(et),G.style.pointerEvents=et>.6?"auto":"none")};return{getMonthAtScroll(et,G){return Xv(H.items,z,et,window.innerHeight,G)},getMonthStops(){const et=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),G=a.flatMap(J=>{const q=H.items.find(xt=>xt.photo.month===J);if(!q)return[];const St=Math.min(et,Math.max(0,q.y+q.height/2-window.innerHeight*.4));return[{month:J,y:St}]});return G.length>1&&(G[G.length-1].y=et),G},scrollToMonth(et){const G=H.items.find(St=>St.photo.month===et);if(!G)return;N.current=et,it.current=et,m(et);const J=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),q=Math.min(J,Math.max(0,G.y+G.height/2-window.innerHeight*.4));window.scrollTo({top:q,behavior:"smooth"})},getVisibleRects(){const et=new Map,G=S.current;return G&&G.querySelectorAll("[data-photo-id]").forEach(q=>{const St=q.dataset.photoId;if(!St)return;const xt=q.getBoundingClientRect();xt.bottom>-200&&xt.top<window.innerHeight+200&&et.set(St,xt)}),et},setOpacity(et){var G;(G=x.current)==null||G.cancel(),x.current=null,tt(et)},animateOpacity(et,G){var xt;const J=S.current;if(!J){p.current=et;return}(xt=x.current)==null||xt.cancel();const q=p.current;p.current=et,J.style.pointerEvents="none";const St=J.animate([{opacity:q},{opacity:et}],{duration:G,easing:"cubic-bezier(0.4, 0, 0.2, 1)",fill:"forwards"});x.current=St,St.onfinish=()=>{x.current===St&&(tt(et),x.current=null,St.cancel())}}}},[z,H,m]),Mt.useEffect(()=>()=>{var tt;return(tt=x.current)==null?void 0:tt.cancel()},[]),s?ue.jsx("main",{ref:S,inert:!u,"aria-hidden":!u,style:{position:"relative",zIndex:8,width:"100%",height:H.totalHeight,opacity:p.current,transition:"none",pointerEvents:p.current>.6?"auto":"none"},"aria-label":"2026 Photography Exhibition Wall",children:C.map(tt=>{const et=f===tt.photo.id;return ue.jsx("button",{type:"button","data-photo-id":tt.photo.id,className:"wall-photo-card","aria-label":`查看 ${tt.photo.month} 月照片`,onClick:G=>{const J=G.currentTarget.getBoundingClientRect();h({photo:tt.photo,sourceRect:{left:J.left,top:J.top,width:J.width,height:J.height}})},style:{left:tt.x,top:tt.y,width:tt.width,height:tt.height,opacity:et?0:1},children:ue.jsx("img",{src:tt.photo.urls.wall,alt:`${tt.photo.month} 月照片`,loading:tt.y<M.height+240?"eager":"lazy",decoding:"async",draggable:!1})},tt.photo.id)})}):null});function e2(){const[o,n]=Mt.useState(null),[a,s]=Mt.useState(null),[u,f]=Mt.useState("sphere"),[h,d]=Mt.useState(null),[m,v]=Mt.useState(null),[S,p]=Mt.useState(!1),x=Mt.useRef(null),M=Mt.useRef(null),b=Mt.useCallback(z=>{M.current=z},[]),T=Mt.useCallback(async()=>{const rt=await fetch("./data/photos.json",{cache:"no-store"});if(!rt.ok)throw new Error(`HTTP ${rt.status}`);const it=await rt.json();n(it),s(null)},[]);Mt.useEffect(()=>{T().catch(z=>{s(z instanceof Error?z.message:"无法加载作品列表")})},[T]),Mt.useEffect(()=>{},[T,o==null?void 0:o.mode]),Mt.useEffect(()=>{const z=document.documentElement,rt=z.style.overflow;return u!=="wall"?z.style.overflow="hidden":z.style.overflow="",()=>{z.style.overflow=rt}},[u]);const y=Mt.useCallback(()=>{var z;(z=M.current)==null||z.call(M),window.scrollTo({top:0,behavior:"instant"}),f("unfolding")},[]),_=Mt.useCallback((z,rt)=>{var it,tt;rt!==void 0?(it=x.current)==null||it.animateOpacity(z,rt):(tt=x.current)==null||tt.setOpacity(z)},[]),L=Mt.useCallback(()=>{var z;(z=x.current)==null||z.setOpacity(1),f("wall")},[]),N=Mt.useCallback(()=>{m||u==="wall"&&f("folding")},[u,m]),D=Mt.useCallback(()=>{var z;(z=x.current)==null||z.setOpacity(0),f("sphere"),window.scrollTo({top:0,behavior:"instant"})},[]),V=Mt.useCallback(()=>{var z;return((z=x.current)==null?void 0:z.getVisibleRects())??new Map},[]),H=Mt.useCallback(z=>{var rt;(rt=x.current)==null||rt.scrollToMonth(z)},[]),P=Mt.useCallback(()=>{var z;return((z=x.current)==null?void 0:z.getMonthStops())??[]},[]),B=Mt.useCallback((z,rt)=>{var it;return((it=x.current)==null?void 0:it.getMonthAtScroll(z,rt))??null},[]),U=Mt.useCallback(z=>{d(z)},[]),C=!1;return a?ue.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",color:"var(--muted)",fontSize:13,letterSpacing:"0.06em"},children:a}):ue.jsxs(ue.Fragment,{children:[o&&ue.jsx($R,{photos:o.photos,filteredPhotos:o.photos,sphereAtlas:o.sphereAtlas,mode:u,onUnfold:y,onUnfoldComplete:L,onFoldComplete:D,onWallFadeChange:_,getVisibleWallRects:V}),o&&ue.jsx(t2,{ref:x,photos:o.photos,months:o.months,visible:!0,interactive:u==="wall"&&!m,zoomedPhotoId:(m==null?void 0:m.photo.id)??null,onSelectPhoto:z=>v(z),onRequestFold:N,onActiveMonthChange:U}),o&&ue.jsx(yM,{mode:u,isLocal:C,months:o.months,activeMonth:h,onSelectMonth:H,getMonthStops:P,getMonthAtScroll:B,onFold:N,onOpenUpload:()=>p(!0),hasZoomedPhoto:!!m,registerMusicAutoPlay:b}),m&&ue.jsx(hM,{selection:m,onCloseComplete:()=>v(null)}),C]})}dM.createRoot(document.getElementById("root")).render(ue.jsx(Mt.StrictMode,{children:ue.jsx(e2,{})}));
